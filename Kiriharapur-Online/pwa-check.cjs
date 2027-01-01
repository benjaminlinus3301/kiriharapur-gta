// Run against the files that actually ship, at both supported hosting paths.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const read = (f) => fs.readFileSync(f, "utf8");
const page = read("index.html");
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
  let waiting, claimed, current, network;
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
  assert.equal(data.size, 6);
  function go(file, mode = "navigate", method = "GET") {
    let result;
    const request = {
      url: new URL(file, scope).href,
      headers: new Headers(),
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
  network = new Response("updated", {
    headers: { "Content-Type": "text/html" },
  });
  assert.equal(await (await go("?v=4")).text(), "updated");
  network = new Response("down", { status: 503 });
  assert.equal(await (await go("")).text(), "updated");
  network = null;
  assert.equal(await (await go("index.html")).text(), "updated");
  assert.equal(data.size, 6);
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

(async () => {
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
