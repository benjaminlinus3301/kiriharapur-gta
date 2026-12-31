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
  setAttribute() {},
  style: { setProperty() {} },
  children: [],
  play: async () => {},
  firstElementChild: { style: {} },
  setPointerCapture() {},
  getBoundingClientRect() {
    return { width: 100, height: 100, left: 0, top: 0 };
  },
  classList: { add() {}, remove() {}, toggle() {} },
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
    addEventListener() {},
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
  localStorage: {
    getItem(k) {
      return this[k];
    },
    setItem(k, v) {
      this[k] = v;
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
  .replace(
    /import \{ online \} from .+?;/,
    "let connections=0;const online=()=>{connections++}",
  );
code += `
let now=0
function advance(n){while(n--)frame(now+=50)}
advance(2)
assert(profile.active);assert.equal(connections,0)
$('customize').onclick()
$('nick').value="Sona"
$('palette').children[0].children[1].children[2].onclick()
$('palette').children[3].children[1].children[1].onclick()
advance(1);assert.equal(connections,0);$('startGame').onclick()
assert.equal(profile.name,"Sona");assert(hero.outfit.cap.visible);assert.equal(hero.look,"20010")
assert.equal(connections,1);assert(!profile.active);assert.equal(JSON.parse(localStorage["kiriharapur-player-v1"]).style,"20010")
$('profileBtn').onclick();$('startGame').onclick();assert.equal(connections,1)
console.log("Passed home, customization, delayed connection, resume")
advance(2)
assert.equal($('act').textContent,'Drive')
act();advance(3);assert(drive);act()
x=0;z=5;yaw=0;const press=(id,x,y)=>({clientX:x,clientY:y,pointerId:id,preventDefault(){}})
let left=$("moveStick"),right=$("viewStick")
for(let [w,h] of [[320,568],[390,844],[844,390],[768,1024],[1180,820],[1440,900]]){
 innerWidth=w;innerHeight=h;onresize()
 assert.equal(camera.aspect,w/h)
 let y0=yaw,z0=z;left.onpointerdown(press(1,50,10));right.onpointerdown(press(2,93,50))
 left.onpointermove(press(2,10,50));assert(moveStick.y>.99&&moveStick.x===0)
 advance(3);assert(yaw>y0&&z<z0)
 left.onpointerup(press(1,50,0));assert.equal(moveStick.y,0);assert(viewStick.x>0)
 right.onpointercancel(press(2,91,60));assert.equal(viewStick.x,0)
 right.onpointerdown(press(2,91,60));onresize();assert.equal(viewStick.id,null)
 x=0;z=5;yaw=0
}
for(let i=0;i<fleet.length;i++){
 openGarage();previewCar(i);advance(1)
 assert.equal(showCar.userData.model,i);choose();advance(1);assert(drive&&!garage.open);assert.equal(variant,i)
 const bounds=new T.Box3().setFromObject(car)
 assert(bounds.max.y>(fleet[i].bike?1.1:1.31)&&bounds.max.y<(i===6?2.8:2.7));assert.equal(hero.visible,!!fleet[i].bike);assert.equal(!!hero.riding,!!fleet[i].bike);assert.equal($("horn").textContent,fleet[i].bike?"Bell":"Horn");$("horn").onclick()
 assert(bounds.max.z-bounds.min.z>=fleet[i].length-.04)
 left.onpointerdown(press(10,50,11));advance(4);assert(motion.v>0)
 left.onpointercancel(press(10,50,11))
 brakeHeld=true;advance(6);assert.equal(motion.v,0);brakeHeld=false
 keys.s=1;advance(4);assert(motion.v<0);keys={};act();assert(!drive)
}
openGarage();previewCar(8);trial();assert.equal(checkpoint,0);assert(drive)
for(let [u,v] of course){x=u;z=v;advance(1)}
assert.equal(checkpoint,-1);assert(!marker.visible);act()
console.log("Passed timed village loop")
for(let [kind,block] of [['stone',[0,-8,6,.5,'stone']],['wood',[0,-8,.19,.19,'wood']],['metal',[0,-8,.23,.23,'metal']],['soft',[0,-8,.31,.31,'soft',.3]]]){
 let m=new Motion(),q={x:0,z:0,yaw:0},collision
 m.v=37
 for(let i=0;i<10&&!collision;i++)q=m.step(q.x,q.z,q.yaw,1,0,1,false,.07,[block],[],(a,b,k,n)=>collision=k)
 assert.equal(collision,kind);assert(m.v<0&&m.shock>0);assert(q.z>-6)
 assert(kind==='soft'?m.damage===0:m.damage>0)
}
assert.equal(contact(50,-51,0,1,obstacles).kind,'water')
assert.equal(contact(143,0,0,0,obstacles).kind,'edge')
car.position.set(0,.08,-27);car.rotation.y=0;motion.reset();setDriving(true);keys.w=1
const initial=impactCount
for(let i=0;i<60&&impactCount===initial;i++)advance(1)
assert(impactCount>initial);assert.equal(latestImpact.kind,'stone');assert(motion.damage>0)
keys={};act();advance(1);assert(!drive)
console.log('Passed 6 aspect ratios, independent multitouch, all eleven models, acceleration, braking, reverse, hard/soft collisions, water, limits and damage.')
jump();advance(4);assert(height>0);advance(18);assert.equal(height,0)
menu();panel.children.find(o=>o.textContent==="Paintball range").onclick()
advance(3);assert(armed);fire();assert(points>0);assert.equal(ammo,11)
for(let j of [1,3,0,4]){yaw=Math.atan2((j-2)*3.1-.1,14);pitch=-.04;advance(6);fire()}
assert(targets.every(o=>!o.visible));assert(best>0)
reload();advance(44);assert.equal(ammo,12);assert(targets.every(o=>o.visible))
arm(false);$('clock').onclick();advance(1);assert(night)
receive(new Map([['test',{name:'Ravi',x:2,z:3,height:0,score:0,yaw:0,color:123,armed:true,aim:0}]]));advance(2);assert.equal(remotes.size,1)
for(let model=0;model<fleet.length;model++){
 receive(new Map([["test",{name:"Ravi",x:10,z:3,height:0,score:0,yaw:0,color:123,armed:false,aim:0,drive:true,model,speed:4,steer:.3,impactCount:model,impact:{x:10,z:1,n:.5,kind:'metal'}}]]))
 advance(2);let other=remotes.get("test");assert.equal(other.vehicle.userData.model,model);assert(other.vehicle.visible&&other.body.visible===!!fleet[model].bike)
}
remove("test")
console.log('Passed driving, jumping, target hits, timed round, reload, night and remote avatars.')
`;
const out = esbuild.buildSync({
  stdin: { contents: code, resolveDir: process.cwd() },
  platform: "node",
  bundle: true,
  write: false,
});
new Function("assert", out.outputFiles[0].text)(assert);
