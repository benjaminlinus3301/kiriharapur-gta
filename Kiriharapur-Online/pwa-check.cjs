// Run against the files that actually ship, at both supported hosting paths.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const read = (f) => fs.readFileSync(f, "utf8");
const page = read("index.html");
assert(Buffer.byteLength(page) < 160000, "Keep startup small");
assert(page.includes('id="worldPreload"') && page.includes('id="launcher"'));
assert(!page.includes("base64,") && !page.includes("WORLD_VERSION"));
const app = JSON.parse(read("manifest.webmanifest"));
const script = page.match(/<script id="installation">([\s\S]*?)<\/script>/)[1];
assert.equal(script, read("install.js"));
assert(page.includes('rel="manifest" href="./manifest.webmanifest"'));
assert.equal(app.display, "standalone");
assert.equal(app.orientation, "landscape");
assert(app.name && app.short_name);
assert(!app.prefer_related_applications);
for (const field of ["id", "start_url", "scope"])
  assert.equal(app[field], "./");
for (const [purpose, side] of [
  ["any", 192],
  ["any", 512],
  ["maskable", 512],
  ["apple", 180],
]) {
  const file =
    purpose === "apple"
      ? "icons/apple-touch-icon.png"
      : app.icons.find(
          (i) => i.purpose === purpose && i.sizes === side + "x" + side,
        ).src;
  const b = fs.readFileSync(file);
  assert.equal(b.toString("ascii", 1, 4), "PNG");
  assert.deepEqual([b.readUInt32BE(16), b.readUInt32BE(20)], [side, side]);
}

async function testCache(path) {
  const scope = "https://example.org" + path;
  const prefix = "kiriharapur:" + path + ":";
  const unrelated = "kiriharapur:/different/:old";
  const names = new Set([prefix + "old", unrelated]);
  const data = new Map(),
    on = {};
  let waiting,
    claimed,
    current,
    network,
    requests = 0;
  const cache = {
    async addAll(reqs) {
      for (const req of reqs) {
        assert(req.url.startsWith(scope));
        assert.equal(req.cache, "reload");
        const file = req.url.slice(scope.length) || "index.html";
        data.set(req.url, new Response(fs.readFileSync(file)));
      }
    },
    async put(url, response) {
      data.set(url, response);
    },
    async match(url) {
      return data.get(url)?.clone();
    },
  };
  vm.runInNewContext(read("sw.js"), {
    URL,
    Request,
    Response,
    AbortSignal,
    self: {
      registration: { scope },
      addEventListener: (k, f) => (on[k] = f),
      skipWaiting: () => (waiting = true),
      clients: { claim: () => (claimed = true) },
    },
    caches: {
      async open(name) {
        current = name;
        names.add(name);
        return cache;
      },
      async keys() {
        return [...names];
      },
      async delete(n) {
        return names.delete(n);
      },
    },
    async fetch() {
      requests++;
      if (!network) throw new Error("Offline");
      return network.clone();
    },
  });
  for (const k of ["install", "activate"]) {
    let p;
    on[k]({ waitUntil: (f) => (p = f) });
    assert(p);
    await p;
  }
  assert(waiting && claimed && current.startsWith(prefix));
  assert.deepEqual(names, new Set([current, unrelated]));
  assert.equal(data.size, 13);
  function go(file, mode = "navigate", method = "GET", headers = {}) {
    let result;
    const request = {
      url: new URL(file, scope).href,
      headers: new Headers(headers),
      method,
      mode,
    };
    on.fetch({ request, respondWith: (r) => (result = r) });
    return result;
  }
  for (const f of ["", "?v=3", "index.html?next=1#room=0123456789AB"]) {
    assert((await (await go(f)).text()) === page);
  }
  for (const f of [
    "admin.html",
    "radio-manager.html",
    "songs.json?refresh=321",
    "dance.mp3?radio=21",
    "custom.mp3",
    "https://www.youtube.com/embed/id",
    "/elsewhere/",
    "game.js",
  ])
    assert.equal(go(f), undefined);
  assert.equal(go("", "navigate", "POST"), undefined);
  assert.equal(
    (await (await go("manifest.webmanifest", "cors")).json()).name,
    app.name,
  );
  for (const icon of app.icons)
    assert.equal(
      (await (await go(icon.src, "no-cors")).arrayBuffer()).byteLength,
      fs.statSync(icon.src).size,
    );
  for (const file of [
    "lane.webp",
    "logo.webp",
    "summer.mp3",
    "dance.mp3",
    "covers/dhol.svg",
    "covers/summer.svg",
    "village.js",
  ]) {
    const res = await go(file + "?v=2027", "no-cors");
    assert(Buffer.from(await res.arrayBuffer()).equals(fs.readFileSync(file)));
  }
  const audio = fs.readFileSync("summer.mp3");
  for (const [range, start, end] of [
    ["bytes=0-2", 0, 3],
    ["bytes=-4", audio.length - 4, audio.length],
    ["bytes=81-", 81, audio.length],
  ]) {
    const res = await go("summer.mp3", "no-cors", "GET", { range });
    assert.equal(res.status, 206);
    assert(
      Buffer.from(await res.arrayBuffer()).equals(audio.subarray(start, end)),
    );
  }
  assert.equal(
    (await go("summer.mp3", "no-cors", "GET", { range: "bytes=9800000-" }))
      .status,
    416,
  );
  network = new Response("stale server");
  assert((await (await go("?v=4")).text()) === page);
  assert.equal(requests, 0, "A cached launch should never wait on the network");
  data.delete(scope);
  network = new Response("restored");
  assert.equal(await (await go("")).text(), "restored");
  network = null;
  assert.equal((await go("index.html")).status, 503);
  assert.equal(requests, 2);
  let result, work;
  const message = {
    data: "restore-village",
    source: { url: scope + "admin.html" },
    ports: [
      {
        postMessage(msg) {
          result = msg;
        },
      },
    ],
    waitUntil(p) {
      work = p;
    },
  };
  on.message(message);
  assert.equal(work, undefined);
  message.source.url = scope + "repair.html";
  on.message(message);
  await work;
  assert.equal(result, "ready");
  assert((await (await go("")).text()) === page);
  assert.equal(go("repair.html"), undefined);
}

function elements() {
  const nodes = {};
  return (id) =>
    (nodes[id] ??= {
      hidden: true,
      open: false,
      value: "",
      showModal() {
        this.open = true;
      },
      close() {
        this.open = false;
      },
      classList: {
        add() {},
        remove() {},
        contains() {
          return false;
        },
      },
    });
}
async function installUI(userAgent, standalone = false, available = true) {
  const el = elements(),
    on = {};
  const reg = { scope: "https://example.org/kiriharapur-gta/" };
  let registered;
  vm.runInNewContext(script, {
    navigator: {
      userAgent,
      onLine: true,
      serviceWorker: {
        async register(file, options) {
          registered = [file, options.scope, options.updateViaCache];
          if (!available) throw Error("blocked");
          return reg;
        },
        ready: Promise.resolve(reg),
      },
    },
    document: { getElementById: el },
    window: {
      isSecureContext: true,
      matchMedia: () => ({ matches: standalone }),
      addEventListener: (k, f) => (on[k] = f),
    },
  });
  await new Promise(setImmediate);
  assert.deepEqual(registered, ["./sw.js", "./", "none"]);
  assert.equal(
    el("offlineBadge").textContent,
    available ? "Solo ready offline" : "Offline save unavailable",
  );
  assert.equal(el("installGame").hidden, standalone);
  return { on, el };
}
async function testPrompt() {
  const { on, el } = await installUI("Android");
  await el("installGame").onclick();
  assert(el("installPanel").open);
  assert.match(el("installSteps").textContent, /Add to Home screen → Install/);
  let shown = 0,
    prevented = 0;
  const defer = (outcome) =>
    on.beforeinstallprompt({
      preventDefault() {
        prevented++;
      },
      async prompt() {
        shown++;
      },
      userChoice: Promise.resolve({ outcome }),
    });
  defer("dismissed");
  assert.equal(shown, 0);
  assert(!el("nativeInstall").hidden);
  await el("nativeInstall").onclick();
  assert(!el("installPanel").open && !el("installGame").hidden);
  defer("accepted");
  await el("installGame").onclick();
  assert.equal(shown, 2);
  assert.equal(prevented, 2);
  assert(el("installGame").hidden);
  const ios = await installUI("iPhone");
  assert.match(ios.el("installSteps").textContent, /Safari/);
  const desktop = await installUI("Linux", false, false);
  desktop.on.appinstalled();
  assert(desktop.el("installGame").hidden);
  await installUI("Android", true);
}

function testSolo() {
  const code = require("esbuild").buildSync({
    entryPoints: ["online.js"],
    bundle: true,
    write: false,
    format: "cjs",
    external: ["peerjs"],
  }).outputFiles[0].text;
  for (const hash of ["", "#room=123456ABCDEF"]) {
    const el = elements(),
      on = {},
      context = {
        URL,
        navigator: { onLine: false },
        module: { exports: {} },
        location: { hash },
        document: { addEventListener() {} },
        addEventListener: (k, f) => (on[k] = f),
        setInterval() {},
        clearTimeout,
        require: () => ({
          Peer: class {
            constructor() {
              assert.fail("Started networking offline");
            }
          },
        }),
      };
    vm.runInNewContext(code, context);
    context.module.exports.online(
      () => ({}),
      () => {},
      () => {},
      () => {},
      { node: el },
    );
    assert.equal(el("status").textContent, "Solo play · Offline");
    assert(el("mic").hidden);
    context.navigator.onLine = true;
    on.online();
    assert.match(el("status").textContent, /Back online/);
  }
}

// Smoke-test the actual bundled launcher without a browser or GPU.
function boot(url, standalone) {
  const el = elements(),
    events = {},
    frames = [],
    timers = new Map();
  const preload = page.match(/id="worldPreload"[^>]*href="([^"]+)"/)[1];
  el("worldPreload").href = new URL(preload, url).href;
  const scripts = [];
  const global = {
    document: {
      getElementById: el,
      body: {
        append(script) {
          scripts.push(script);
        },
        classList: { remove() {}, toggle() {} },
      },
      createElement: () => ({}),
    },
    location: {
      href: url,
      replace(path) {
        this.href = path;
      },
    },
    matchMedia: (name) => ({
      matches: name.includes("standalone") && standalone,
    }),
    navigator: { deviceMemory: 8 },
    innerWidth: 844,
    innerHeight: 390,
    setTimeout(fn, delay) {
      timers.set(delay, fn);
      return delay;
    },
    clearTimeout(delay) {
      timers.delete(delay);
    },
    requestAnimationFrame(fn) {
      frames.push(fn);
    },
    addEventListener(name, fn) {
      events[name] = fn;
    },
    removeEventListener(name) {
      delete events[name];
    },
    URL,
  };
  global.window = global;
  el("world").addEventListener = global.addEventListener;
  for (const id of ["startGame", "customize", "nick"]) {
    el(id).disabled = page.includes('id="' + id + '" disabled');
  }
  vm.runInNewContext(
    page.match(/<script id="launcher">([\s\S]*?)<\/script>/)[1],
    global,
  );
  assert.equal(scripts.length, 0, "Renderer cannot block title at startup");
  assert(el("startGame").disabled);
  if (standalone) timers.get(350)();
  frames.shift()();
  frames.shift()();
  assert.equal(scripts.length, 1);
  assert(scripts[0].src.includes("/kiriharapur-gta/village.js?v="));
  return { el, events, global, timers, scripts };
}
function testStartup() {
  const url = "https://example.org/kiriharapur-gta/#room=111111111111";
  const a = boot(url, true);
  assert(a.global.villageLaunch.lite);
  a.timers.get(20000)();
  assert(a.el("launchHelp").open);
  a.global.villageLaunch.ready();
  assert(!a.el("launchHelp").open && !a.el("startGame").disabled);
  a.events.webglcontextlost();
  assert(a.el("launchHelp").open);
  a.events.webglcontextrestored();
  assert(!a.el("launchHelp").open);
  const b = boot(url, false);
  assert(!b.global.villageLaunch.lite);
  b.events.error({ message: "WebGL context unavailable" });
  assert.match(b.el("launchReason").textContent, /WebGL/);
  b.el("lighterLaunch").onclick();
  assert.equal(new URL(b.global.location.href).hash, new URL(url).hash);
  assert(boot(b.global.location.href, false).global.villageLaunch.lite);
  const c = boot(url, false);
  c.scripts[0].onerror();
  assert(c.el("launchHelp").open);
  new vm.Script(read("repair.html").match(/<script>([\s\S]*?)<\/script>/)[1]);
  new vm.Script(read("village.js"));
  console.log(
    "Passed first paint scheduling, standalone Lite startup, delayed boot, missing bundle, graphics loss and retry.",
  );
}

(async () => {
  testStartup();
  await testCache("/");
  await testCache("/kiriharapur-gta/");
  await testPrompt();
  testSolo();
  console.log(
    "Passed app metadata, icons, offline cache and updates at both hosting paths, install prompts and solo startup.",
  );
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
