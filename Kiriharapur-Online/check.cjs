// Headless logic test using Three's real geometry, matrices and raycaster without a GPU.
const fs = require("fs"),
  esbuild = require("esbuild"),
  assert = require("node:assert/strict");
const dom = new Map(),
  markup = fs.readFileSync("shell.html", "utf8");
const ctx = new Proxy(
  {
    createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }),
    createRadialGradient: () => ({ addColorStop() {} }),
  },
  { get: (o, k) => o[k] ?? (() => {}) },
);
const element = () => ({
  children: [],
  play: async () => {},
  classList: { toggle() {} },
  append(...buttons) {
    this.children.push(...buttons);
  },
  getContext() {
    return ctx;
  },
  showModal() {
    this.open = true;
  },
  close() {
    this.open = false;
  },
});
Object.assign(global, {
  document: {
    body: element(),
    getElementById(id) {
      assert(markup.includes('id="' + id + '"'), id);
      if (!dom.has(id)) dom.set(id, element());
      return dom.get(id);
    },
    createElement: element,
    querySelectorAll() {
      return [];
    },
  },
  innerWidth: 1366,
  innerHeight: 768,
  devicePixelRatio: 1,
  requestAnimationFrame() {},
  onresize: null,
  onkeydown: null,
  onkeyup: null,
  onblur: null,
});
let code = fs
  .readFileSync("game.js", "utf8")
  .replace(
    /new T.WebGLRenderer\(\{[^}]*\}\)/,
    "({domElement:{},setPixelRatio(){},setSize(){},shadowMap:{},render(s,c){s.updateMatrixWorld(true);c.updateMatrixWorld(true)}})",
  )
  .replace(/import \{ online \} from .+?;/, "const online=()=>{}");
code += `
let now=0
function advance(n){while(n--)frame(now+=50)}
advance(2)
assert.equal($('act').textContent,'Drive')
act();advance(3);assert(drive);act()
jump();advance(4);assert(height>0);advance(18);assert.equal(height,0)
menu();panel.children.find(o=>o.textContent==="Paintball range").onclick()
advance(3);assert(armed);fire();assert(points>0);assert.equal(ammo,11)
for(let j of [1,3,0,4]){yaw=Math.atan2((j-2)*3.1-.1,14);pitch=-.04;advance(6);fire()}
assert(targets.every(o=>!o.visible));assert(best>0)
reload();advance(44);assert.equal(ammo,12);assert(targets.every(o=>o.visible))
arm(false);$('clock').onclick();advance(1);assert(night)
receive(new Map([['test',{name:'Ravi',x:2,z:3,height:0,score:0,yaw:0,color:123,armed:true,aim:0}]]));advance(2);assert.equal(remotes.size,1);remove("test")
console.log('Passed driving, jumping, target hits, timed round, reload, night and remote avatars.')
`;
const out = esbuild.buildSync({
  stdin: { contents: code, resolveDir: process.cwd() },
  platform: "node",
  bundle: true,
  write: false,
});
new Function("assert", out.outputFiles[0].text)(assert);
