// Simulate three independent clients, running the real radio, social and room
// modules with in-memory Peer connections and a controlled audio clock.
const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  vm = require("node:vm");
const { EventEmitter } = require("node:events");
const bundle = require("esbuild").buildSync({
  stdin: {
    contents:
      'export {online} from "./online.js";export {social} from "./social.js";export * from "./playlist.js";',
    resolveDir: process.cwd(),
  },
  platform: "node",
  format: "cjs",
  bundle: true,
  external: ["peerjs"],
  write: false,
}).outputFiles[0].text;
const first = JSON.parse(fs.readFileSync("songs.json"));
const home = "https://benjaminlinus3301.github.io/kiriharapur-gta/";
const third = {
  id: "monsoon",
  title: "सावन",
  file: "My Music/rain 2.mp3",
  artist: "Rani",
  version: "2",
};
const tracks = [...first, third];
function element() {
  return {
    value: "",
    children: [],
    hidden: true,
    style: {},
    paused: true,
    duration: 20,
    currentTime: 0,
    pause() {
      this.paused = true;
    },
    play() {
      this.paused = false;
      return Promise.resolve();
    },
    load() {},
    append(...children) {
      this.children.push(...children);
    },
    replaceChildren(...children) {
      this.children = children;
    },
    classList: { add() {}, remove() {}, toggle() {} },
    setAttribute(k, v) {
      this[k] = v;
    },
    removeAttribute(k) {
      delete this[k];
    },
    showModal() {
      this.open = true;
    },
    close() {
      this.open = false;
    },
    remove() {},
    click() {
      this.onclick?.();
    },
  };
}
let now = 20000,
  peers = new Map(),
  timers = [],
  requests = [],
  clientNo = 0;
class Link extends EventEmitter {
  constructor(peer) {
    super();
    Object.assign(this, {
      peer,
      open: true,
      dataChannel: { bufferedAmount: 0 },
    });
  }
  send(packet) {
    this.partner.emit("data", structuredClone(packet));
  }
  close() {
    this.open = false;
  }
}
class Peer extends EventEmitter {
  constructor(id) {
    super();
    this.id = id || "visitor" + ++clientNo;
    if (peers.has(this.id))
      queueMicrotask(() => this.emit("error", { type: "unavailable-id" }));
    else {
      peers.set(this.id, this);
      queueMicrotask(() => this.emit("open"));
    }
  }
  connect(id) {
    const c = new Link(id),
      h = new Link(this.id);
    c.partner = h;
    h.partner = c;
    peers.get(id).emit("connection", h);
    queueMicrotask(() => c.emit("open"));
    return c;
  }
  destroy() {}
}
const flush = () => new Promise((resolve) => setImmediate(resolve));
function step(ms = 100) {
  now += ms;
  for (let f of timers) f();
}
function environment(library = tracks, base = home) {
  const els = new Map(),
    $ = (id) => {
      if (!els.has(id)) els.set(id, element());
      return els.get(id);
    };
  const state = { library, base, $, els };
  const sandbox = {
    console,
    URL,
    crypto: require("node:crypto").webcrypto,
    TextEncoder,
    Blob,
    queueMicrotask,
    module: { exports: {} },
    require: (name) => {
      assert.equal(name, "peerjs");
      return { Peer };
    },
    document: {
      body: element(),
      getElementById: $,
      createElement: element,
      addEventListener() {},
      hidden: false,
    },
    performance: { now: () => now },
    location: new URL(base),
    Date: { now: () => now },
    setInterval: (f) => timers.push(f),
    setTimeout() {},
    clearTimeout() {},
    addEventListener() {},
    navigator: { onLine: true },
    window: { addEventListener() {} },
    localStorage: {
      getItem() {
        return null;
      },
      setItem() {},
    },
    async fetch(url) {
      requests.push(String(url));
      return { ok: true, json: async () => structuredClone(state.library) };
    },
  };
  state.env = sandbox;
  return state;
}
async function client(name, library, base) {
  const state = environment(library, base),
    { env, $ } = state;
  vm.runInNewContext(bundle, env);
  const api = env.module.exports,
    bg = $("bg"),
    noop = () => {};
  const ui = api.social({
    clear: noop,
    notify: noop,
    quiet: noop,
    faceScreen: noop,
    bg,
    play: () => bg.play(),
  });
  const person = {
    name,
    x: 105,
    z: 15,
    height: 0,
    yaw: 0,
    score: 0,
    color: 1,
    hour: 14,
  };
  api.online(() => person, noop, noop, noop, { node: $, channel: ui.channel });
  await flush();
  step();
  await flush();
  return { ...state, state, bg, api, ui, person };
}
async function editor() {
  const { env, $ } = environment(first);
  let saved = null;
  const src = fs
    .readFileSync("radio-manager.html", "utf8")
    .split("<script>")[1]
    .split("</script>")[0];
  env.URL = class extends URL {
    static createObjectURL(b) {
      if (b instanceof Blob) saved = b;
      return "blob:test";
    }
  };
  vm.runInNewContext(src, env);
  await flush();
  const rows = () => $("tracks").children;
  assert.equal(rows().length, first.length);
  $("files").onchange({ target: { files: [{ name: "naya geet.mp3" }] } });
  let item = rows().at(-1);
  const title = item.children[1].children[0].children[0];
  title.value = "नया गीत";
  title.oninput();
  let imageInput = item.children[0].children.at(-1);
  imageInput.files = [{ name: "geet.jpg" }];
  imageInput.onchange();
  rows().at(-1).children[2].children[1].onclick();
  $("export").onclick();
  const json = JSON.parse(await saved.text());
  assert.equal(json.length, first.length + 1);
  assert.equal(json.at(-2).title, "नया गीत");
  assert.equal(json.at(-2).cover, "geet.jpg");
  assert(json.at(-2).version);
  assert.equal(json.at(-2).file, "naya geet.mp3");
  $("files").onchange({ target: { files: [{ name: first[0].file }] } });
  $("export").onclick();
  const changed = JSON.parse(await saved.text());
  assert.equal(changed.length, json.length);
  assert(changed[0].version);
  rows()[0].children[2].children.at(-1).onclick();
  assert.equal(rows().length, first.length);
  console.log(
    "Passed browser-side draft import, MP3 addition/replacement, artwork, rename, reorder, removal and download.",
  );
}
(async () => {
  await editor();
  const host = await client("A", first),
    guest = await client(
      "B",
      tracks,
      "https://kiriharapur-summer-online.saltyhibiscus256.chatgpt.site/",
    );
  const { playlist, mediaURL } = host.api;
  assert(requests.every((url) => url.startsWith(home + "songs.json?refresh=")));
  assert.equal(mediaURL(third), home + "My%20Music/rain%202.mp3?radio=2");
  for (const file of [
    "../bad.mp3",
    "https://example.org/show.mp3",
    "x%2f.mp3",
    "file.mp3?url=1",
    "foo.html",
    "//bad.mp3",
  ]) {
    assert.throws(() => playlist([{ ...third, file }]));
  }
  assert.throws(() => playlist([third, third]));
  assert.throws(() => playlist([{ ...third, id: "off" }]));
  host.state.library = tracks;
  guest.$("songList").children.at(-1).onclick();
  await flush();
  assert.equal(host.ui.track, third.title);
  assert.equal(guest.ui.track, third.title);
  assert.equal(host.bg.src, guest.bg.src);
  assert(!guest.bg.paused);
  step(4350);
  const late = await client("C", tracks);
  assert.equal(late.ui.track, third.title);
  assert(late.bg.currentTime > 4);
  guest.ui.toggle();
  assert(guest.bg.paused);
  host.$("radioNext").onclick();
  assert.equal(late.ui.track, first[0].title);
  assert.equal(host.ui.track, guest.ui.track);
  assert(guest.bg.paused);
  step(1500);
  late.$("radioPrevious").onclick();
  assert.equal(guest.ui.track, third.title);
  step(1500);
  guest.$("radioShuffle").onclick();
  assert.notEqual(host.ui.track, third.title);
  assert.equal(guest.ui.track, late.ui.track);
  assert.equal(host.$("radioShuffle")["aria-pressed"], "true");
  const before = late.ui.track;
  for (let i = 0; i < 21; i++) step(1000);
  assert.notEqual(host.ui.track, before);
  assert.equal(host.ui.track, late.ui.track);
  assert.equal(host.ui.track, guest.ui.track);
  host.ui.toggle();
  assert(host.bg.paused);
  const mutedTrack = host.ui.track;
  for (let i = 0; i < 21; i++) step(1000);
  assert.notEqual(host.ui.track, mutedTrack);
  assert(host.bg.paused);
  assert.equal(guest.ui.track, late.ui.track);
  guest.person.x = 0;
  step(1600);
  guest.$("radioPlay").onclick();
  assert(host.ui.track, "Off-stage request must not stop the music");
  host.$("radioPlay").onclick();
  assert(!host.ui.track && !late.ui.track && !guest.ui.track);
  // Same ID and filename, but this time the guest has a replacement MP3.
  const replaced = tracks.map((s, i) =>
    i === 0 ? { ...s, version: "take2" } : s,
  );
  for (const c of [host, guest, late]) c.state.library = replaced;
  guest.person.x = 105;
  await guest.ui.channel.radio.refresh(true);
  step(3500);
  guest.$("songList").children[0].onclick();
  await flush();
  await flush();
  for (const c of [host, guest, late])
    assert.equal(c.bg.src, home + first[0].file + "?radio=take2");
  host.bg.onerror();
  step(1800);
  assert.equal(host.ui.track, first[1].title);
  assert.equal(host.ui.track, late.ui.track);
  host.bg.onerror();
  step(1800);
  assert.equal(guest.ui.track, third.title);
  host.bg.onerror();
  step(1800);
  assert(
    !host.ui.track && !late.ui.track && !guest.ui.track,
    "Broken files should not spin forever",
  );
  const library = Array.from({ length: 513 }, (_, i) => ({
    ...third,
    id: "slot_" + i,
    title: "Title " + i,
  }));
  host.state.library = library;
  await host.ui.channel.radio.refresh(true);
  assert.equal(host.$("songCount").textContent, "513 tracks");
  host.$("songSearch").value = "Title 512";
  host.$("songSearch").oninput();
  assert.equal(host.$("songList").children.length, 1);
  host.state.library = [{ id: "off" }];
  await host.ui.channel.radio.refresh(true);
  assert(host.ui.channel.radio.has("slot_512"));
  console.log(
    "Passed shared catalogue, invalid paths, live update, three clients, late join, controls, automatic progression, error recovery, mute and stage-only broadcast.",
  );
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
