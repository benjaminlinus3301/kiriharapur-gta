// Headless logic test using Three's real geometry, matrices and raycaster without a GPU.
const fs = require("fs"),
  esbuild = require("esbuild"),
  assert = require("node:assert/strict");
const dom = new Map(),
  markup = fs.readFileSync("shell.html", "utf8");
const markupIds = [...markup.matchAll(/\bid="([^"]+)"/g)].map(
  (match) => match[1],
);
assert.equal(
  new Set(markupIds).size,
  markupIds.length,
  "Every control needs a unique ID",
);
// Exercise the peer decoder with valid, malformed and older game snapshots.
const networkSource = fs.readFileSync("online.js", "utf8");
const startClean = networkSource.indexOf("function clean(");
const endClean = networkSource.indexOf("function valid(", startClean);
const decodePlayer = new Function(
  networkSource.slice(startClean, endClean) + ";return clean;",
)();
assert.deepEqual(
  decodePlayer({ games: [12560, 0, 4900], sprint: [5678, 13000, 0, 0] }).sprint,
  [5678, 13000, 0, 0],
);
assert.deepEqual(
  decodePlayer({ games: [12002, 999999, -4] }).games,
  [12002, 0, 0],
);
assert.deepEqual(decodePlayer({}).games, [0, 0, 0]);
assert.equal(decodePlayer({ sprint: [5678, 21000, 13, 0] }).sprint, null);
assert.equal(decodePlayer({ train: true, z: 8 }).train, false);
assert.equal(decodePlayer({ train: true, z: 118.3 }).train, true);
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
  pause() {
    this.paused = true;
  },
  play: async function () {
    this.paused = false;
  },
  currentTime: 0,
  duration: 64,
  firstElementChild: { style: {} },
  setPointerCapture() {},
  getBoundingClientRect() {
    return { width: 100, height: 100, left: 0, top: 0 };
  },
  classList: { add() {}, remove() {}, toggle() {} },
  append(...buttons) {
    this.children.push(...buttons);
  },
  replaceChildren(...nodes) {
    this.children = nodes;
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
car.position.set(0,.08,-57);car.rotation.y=Math.PI;motion.reset();setDriving(true);keys.w=1
const initial=impactCount
for(let i=0;i<60&&impactCount===initial;i++)advance(1)
assert(impactCount>initial);assert.equal(latestImpact.kind,'stone');assert(motion.damage>0)
keys={};act();advance(1);assert(!drive)
console.log('Passed 6 aspect ratios, independent multitouch, all eleven models, acceleration, braking, reverse, hard/soft collisions, water, limits and damage.')
jump();advance(4);assert(height>0);advance(18);assert.equal(height,0)
visit("Paintball range")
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
function visit(n){
  menu();
  const opt=$("landmark").children.find(o=>o.textContent===n);assert(opt,n);
  $("landmark").value=opt.value;$("landmark").onchange();assert.equal($("placeLabel").textContent,n);
  $("goPlace").onclick();assert(!panel.open);
  advance(1)
}
function walk(a,steps){
  yaw=a;keys.w=1;advance(steps);keys={}
}
assert.equal(parked.length,6)
for(let g of [...parked]){
  let [a,b,w,d,kind,r]=footprint(g)
  const k=g.userData.model
  const collision=contact(a,b,r,k,obstacles)
  assert(!collision,fleet[k].name+" parked inside "+JSON.stringify(collision))
  travel(a-Math.cos(r)*(w+.67),b-Math.sin(r)*(w+.67),r)
  advance(1);act();advance(1)
  assert(drive&&variant===k&&car===g,"Roadside pickup "+k)
  act();assert(!drive)
}
console.log('Passed roadside parking and pickup for 3 cars and 3 bikes')
for(let d of villageTraffic.drivers){
  if(d.rider)assert(d.rider.riding);
  else assert(d.vehicle.getObjectByName('driver'))
}
// Sample both lanes along all four turns, past every counter and parked vehicle.
for(const {route,vehicle} of villageTraffic.drivers){
  for(let i=0;i<500;i++){
    const a=route.sample(i/500),b=route.sample(i/500+.001);
    assert.equal(contact(a.x,a.y,Math.atan2(b.x-a.x,a.y-b.y),vehicle.userData.model,obstacles,parked.map(footprint)),null,"Traffic lane blocked near "+a.toArray());
  }
}
const starts=villageTraffic.snapshot()
for(let j=0;j<140;j++)villageTraffic.step(.05,parked.map(footprint))
villageTraffic.snapshot().forEach(([f,v],i)=>assert(Math.abs(starts[i][0]-f)>.035,"Driver stopped "+i))
const roadUser=villageTraffic.drivers[0]
villageTraffic.sync([[.04,5],[.53,4],[.27,4],[.73,5]])
villageTraffic.step(0,[])
villageTraffic.sync(null)
const pos=roadUser.vehicle.position.clone()
for(let i=0;i<40;i++)villageTraffic.step(.05,[[pos.x+7,pos.z,.32,.32,'soft']])
assert(roadUser.vehicle.position.x<pos.x+5&&roadUser.v<.3)
console.log('Passed NPC wheel and rider setup, movement, sync and pedestrian stop')
visit('Hero Garage')
for(const w of [390,1440]){
  innerWidth=w;innerHeight=w===390?844:900;onresize();advance(1)
  for(let y of [.1,17.61]){
    const v=new V(0,y,-38.8).project(camera)
    assert(Math.abs(v.y)<1,'Offscreen showroom '+JSON.stringify(v))
  }
}
for(let side of [-1,1]){
  travel(8.39*side,-35.4,0)
  walk(0,12);walk(-side*pi/2,32)
  assert(floorAt(x,z)>1.55,"Stair "+side+" "+x+" "+z)
  walk(0,27);
  assert(z< -42&&hero.position.y>1.6,"Showroom entry "+z)
  act();assert(garage.open);previewCar(side===1?6:9);choose();advance(1)
  assert(drive&&z>=-32&&car.position.y<.2&&!garage.open,"Delivery")
  act()
}
console.log("Passed showroom framing, both stairways, indoor browsing and street delivery")
for(const [n,i] of [["पप्पू पान भंडार",0],["Chai junction",1],["Samosa & jalebi",2],["Fruit cart",4],["Jalebi",3]]){
  if(i===3)travel(-25,-34.8,0);else visit(n)
  advance(38);health=1;
  assert.equal(closestStall(x,z),i,n);act();advance(2)
  assert.equal(health,3,n)
  assert(snacks.boost(t)&&line.includes(stalls[i].name),n+" "+line)
}
assert.equal(snacks.balance(),45)
console.log("Passed Pappu, chai, fruit, jalebi and samosa interactions")
for(const b of [6,97]){
  travel(-3,b,-pi/2)
  walk(-pi/2,29);assert(x< -8,"Room entrance "+b+" "+x)
  walk(pi/2,29);assert(x> -4)
}
visit("DPS Kiriharapur");walk(0,65)
assert(z< -44,"School gate "+x+" "+z)
visit('Gayatri Temple');walk(0,67)
assert(z< -43,"Temple entrance "+x+" "+z)
assert.equal(contact(-87,-20,0,0,obstacles).kind,"water")
for(let k=0;k<fleet.length;k++)for(let a=-99;a<=-76;a+=.5)
  assert.equal(contact(a,-32,-pi/2,k,obstacles),null,"Bridge blocked at "+a)
visit("River bridge");walk(-pi/2,120);assert(x< -98)
travel(-77,-18,-pi/2);walk(-pi/2,20);assert(x> -79)
console.log("Passed home, library, DPS, dargah, river bank and bridge access for all models")

// Player can sit, rotate the view independently and eat anywhere.
travel(0,18,0);advance(42)
const standingY=hero.position.y
$("rest").onclick();advance(10)
assert(seated&&sitAmount===1);assert(hero.position.y<standingY-.6)
assert(hero.restLegs[0][0].visible&&!hero.limbs[0].visible)
const facing=hero.rotation.y;look(1.6,0);advance(1);assert.equal(hero.rotation.y,facing)
for(let i=0;i<stalls.length;i++){
  $("food").onclick();assert(bag.panel.open)
  const b=$("snackItems").children[i];assert(!b.disabled)
  health=1;b.onclick();assert(!bag.panel.open)
  advance(12);assert.equal(health,3);assert(seated&&hero.bentArm[0].visible);assert.equal(snacks.phase(t)[0],i)
  advance(26);assert(!hero.bentArm[0].visible&&hero.limbs[3].visible);assert.equal(snacks.phase(t),null)
}
$("food").onclick();assert($("snackItems").children.every(o=>o.disabled));$("bagClose").onclick()
$("rest").onclick();advance(10);assert(!seated&&sitAmount===0&&hero.limbs[0].visible)
assert.equal(hero.position.y,standingY)
onkeydown({key:"c"});advance(10);assert(seated)
keys.w=1;advance(12);assert(!seated&&sitAmount===0);keys={}
visit('पप्पू पान भंडार');onkeydown({key:"b"});assert(!$("packSnack").hidden)
const pocket=snacks.balance()
$("packSnack").onclick();assert.equal(snacks.balance(),pocket-5);assert(!$("snackItems").children[0].disabled);$("bagClose").onclick()
receive(new Map([["visitor",{name:"Ravi",x:2,z:3,height:0,score:0,yaw:0,color:123,sit:1,meal:[3,.4],drive:false,aim:0}]]))
advance(6)
const otherPlayer=remotes.get("visitor").body
assert(otherPlayer.restLegs[1][0].visible&&otherPlayer.bentArm[0].visible)
remove("visitor")
console.log("Passed sitting, standing, orbit, eating all five snacks, packing paan, controls and remote gestures")
// Touch-select the temple marker on the real projection, then travel and walk up the steps.
const board=$("atlas");board.getBoundingClientRect=()=>({left:0,top:0,width:1080,height:615})
menu();const s0=564/253,u=540+(-109+10)*s0,v=307.5-63*s0;
board.onpointerdown(press(21,u,v));board.onpointerup(press(21,u,v))
assert.equal($("placeLabel").textContent,"Gayatri Temple")
$("atlasPlus").onclick();$("atlasMinus").onclick()
$("atlasMe").onclick();$("atlasAll").onclick()
board.onpointerdown(press(22,u,v));board.onpointerup(press(22,u,v));$("goPlace").onclick()
advance(1);assert.equal(x,-109);walk(0,68);assert(0.89<floorAt(x,z)&&z< -43)
walk(0,40);assert(z> -46.5,"Cannot walk through the idol")
visit("DPS Kiriharapur");walk(0,95);assert(z< -50,"Reach the classroom")
assert.equal(mapEntries.length,28)
for(const opt of $("landmark").children){visit(opt.textContent)}
visit("Sayed Baba Dargah")
walk(yaw,57);assert(z<6,"Walk directly in from dargah arrival "+x+" "+z)
walk(0,36);assert(z>2.7,"Cannot walk through the enclosure")
travel(-18.46,10,0);walk(0,24);assert(z<6.3,"Second dargah door")
visit("Banyan Field");act();assert(done.has(4),"Golu's memory")
travel(60,9,0);walk(0,43);assert(z>2.5,"Banyan trunk blocks player")
visit("Party Square");assert.equal($("act").textContent,"Screen")
act();assert($("cinema").open)
const submit={preventDefault(){}}
$("videoUrl").value="https://notyoutube.test/watch?v=TEST_ONLY01"
$("videoForm").onsubmit(submit)
assert(!$("bigScreen").children.length)
$("videoUrl").value="https://youtu.be/TEST_ONLY01?test=1"
$("videoForm").onsubmit(submit)
assert(!socialUI.busy);advance(2)
assert(!$("bigScreen").hidden);assert($("bigScreen").style.transform.startsWith("matrix3d("))
const oldTransform=$("bigScreen").style.transform;yaw+=.08;advance(2);assert.notEqual(oldTransform,$("bigScreen").style.transform)
assert($("bigScreen").children[0].src.startsWith("https://www.youtube-nocookie.com/embed/TEST_ONLY01?playsinline=1&rel=0"))
assert($("bigScreen").children[0].src.includes('autoplay=1&mute=1'))
assert($("bigScreen").children[0].allow.includes("autoplay"))
socialUI.leaveScreen();$("cinema").onclose()
assert(!socialUI.busy)
socialUI.channel.suggest({name:'A',body:'TEST_ONLY02',revision:2,elapsed:26.1})
advance(3);assert(!$('bigScreen').hidden)
assert($('bigScreen').children[0].src.includes("start=26"))
const stageNode=$('bigScreen').children[0]
socialUI.channel.suggest({name:'A',body:'TEST_ONLY02',revision:2,elapsed:27})
advance(2);assert.equal($('bigScreen').children[0],stageNode)
act();$('stopVideo').onclick();advance(3);assert(!socialUI.watching)
act();$('watch').onclick(); advance(3)
assert($("bigScreen").children[0].src.includes('/TEST_ONLY02?'))
visit("Home");assert(!socialUI.watching)
visit("Party Square");advance(2);assert(socialUI.watching)
socialUI.channel.suggest({name:"A",body:"off",revision:3})
assert(!socialUI.watching)
act();$("songList").children[0].onclick();$("closeCinema").onclick();advance(1)
assert.equal(socialUI.track,"Dhol Night")
visit("Home");advance(2);assert.equal(socialUI.track,"Dhol Night")
socialUI.channel.tune("dance",23.2,"Ravi");assert(Math.abs(bg.currentTime-23.2)<.05)
$("music").onclick();assert(bg.paused);socialUI.channel.tune("summer",2,"Ravi");assert(bg.paused);$("music").onclick();assert(!bg.paused)
for(let n=0;n<5;n++){
 onkeydown({key:"q"});assert(moves.open);$("moves").children[n].onclick();advance(10)
 assert(gesture&&hero.handRig.visible&&hero.bubble.visible);assert.equal(gesture[0],n)
}
keys.w=1;advance(2);keys={};assert(!gesture&&!hero.handRig.visible&&!hero.bubble.visible)
assert(stops.every(s=>/[अ-ह]/u.test(s[4])))
console.log("Stage follows camera, shared track and drift correction, mute, five gestures and NPC replies passed")
onkeydown({key:"t",preventDefault(){}});assert($("conversation").open)
onkeydown({key:"w"});onkeydown({key:"g"});assert(!keys.w&&!armed)
let msg;socialUI.channel.bind((k,s)=>{msg=[k,s];return true})
$("chatInput").value=" Where is Golu? ";$("chatForm").onsubmit(submit)
assert.deepEqual(msg,['chat','Where is Golu?'])
socialUI.channel.message({body:"<i>hello</i>",name:"Warsu",mine:false})
assert.equal($('chatLog').children[0].children[1],'<i>hello</i>')
$("closeChat").onclick()
console.log("Passed both dargah entrances, banyan collision, automatic stage playback, re-entry and opt-out, chat and key isolation")
// Exercise passenger camera, seat rendering, dismount and local impact response.
travel(0,14,0);advance(1)
const actor={name:"Neha",x:1.9,z:14,yaw:0,height:0,drive:true,model:2,trip:1,score:0,speed:0,color:0xdda331,impactCount:0}
let currentMe={occupancy:1}
function networkTick(info=actor){
 receive(new Map([['d',info]]),null,currentMe,'me')
 advance(4)
}
networkTick()
assert.equal($('act').textContent,'Join ride')
act();assert.equal(pendingRide,'d')
currentMe={request:'d',ticket,riding:'d',seat:2}
networkTick({...actor,occupancy:2});assert.equal(riding,'d')
assert(!hero.visible&&!drive&&remotes.get('d').vehicle.getObjectByName("seat2").visible)
networkTick({...actor,z:11,speed:8,occupancy:2})
assert(Math.abs(z-remotes.get('d').vehicle.position.z)<.001)
let before=lookAngle;look(.4,0);assert(lookAngle>before)
assert.equal($('act').textContent,'Exit')
act();assert(!riding&&hero.visible)
currentMe={}
travel(0,14,0);networkTick({...actor,model:9})
act();currentMe={request:'d',ticket,riding:'d',seat:1}
networkTick({...actor,model:9,occupancy:2});assert(hero.visible&&riding)
receive(new Map(),null,{},'me');advance(2)
assert(!riding&&!pendingRide&&hero.visible)
travel(0,14,0);advance(40)
health=3;currentMe={}
const col={...actor,x:0,z:16.8,model:1}
networkTick(col)
const impact={target:"me",x:0,z:14.8,n:.86,kind:'soft'}
networkTick({...col,impactCount:1,impact})
assert(health===1&&stumble>0&&height>0&&z<14,"Player knockback and damage")
networkTick({...col,impactCount:2,impact})
assert.equal(health,1,'Cooldown')
advance(41);travel(0,14,0)
networkTick({...col,impactCount:3,impact:{...impact,target:'elsewhere'}})
assert.equal(health,1,'Only the struck player takes damage')
networkTick({...col,impactCount:4,impact})
assert(health===3&&Math.abs(z-5)<1,'Recovered at home')
let hitId
const detector=new Motion()
detector.v=16
detector.step(0,0,0,1,0,1,false,.07,[],[[0,-3,.27,.27,"soft",0,"neha"]],(a,b,k,n,id)=>hitId=id)
assert.equal(hitId,"neha")
receive(new Map(),null,{},'me')
console.log("Passed car & cycle passengers, camera, exit, disconnect, hit targeting, damage, cooldown and recovery")

Object.defineProperty(globalThis,'navigator',{value:{maxTouchPoints:5},configurable:true})
for(const [w,h] of [[390,844],[768,1024],[1024,768],[844,390]]){
 innerWidth=w;innerHeight=h;onresize();assert.equal(camera.aspect,Math.max(w,h)/Math.min(w,h))
 const rotated=w<h
 left.onpointerdown(rotated?press(51,90,50):press(51,50,10))
 right.onpointerdown(rotated?press(52,50,91):press(52,91,50))
 assert(moveStick.y>.99 && viewStick.x>.99 && Math.abs(moveStick.x)<.01)
 clearControls()
 if(rotated){
  board.getBoundingClientRect=()=>({left:0,top:0,width:w,height:h})
  const scale=Math.min((h-54)/252,(w-51)/253)
  const pick=press(71,w/2+63*scale,h/2-99*scale)
  menu();board.onpointerdown(pick);board.onpointerup(pick)
  assert.equal($('placeLabel').textContent,'Gayatri Temple')
  panel.close()
 }
}
console.log("Passed rotated phone and tablet view, both sticks, map pick and native landscape")
console.log("Passed all 28 destinations, tap-to-select map, zoom, new classroom and temple floor")
// Follow each course using the same per-frame motion and collision code as a player.
const wallTime=Date.now;
let clockTime=6;
Date.now=()=>clockTime*1000;
assert.equal(trainState(0).waiting,true)
assert.equal(trainState(16).waiting,false)
assert(trainState(20).lead>trainState(19).lead)
assert(trainState(52).lead<trainState(55).lead)
assert.equal(trainState(56).lead,75)
run=false;
travel(55,79,pi);
walk(pi,191)
assert(z>115.5 && z<116,"Open hall / track boundary "+z)
assert.equal($("act").textContent,"Board")
act();advance(1);assert(railPass&&!hero.visible)
const trainStart=x;
clockTime=19;advance(2);assert(x>trainStart+10 && z===118.3);
clockTime=23;advance(2);assert(!railPass && hero.visible && x>100 && z<116)
visit("Platform 1");assert(!railPass);act();assert(!railPass,"No boarding in motion")
clockTime=61;advance(1);act();assert(railPass);act();advance(1);assert(!railPass&&z<116&&hero.visible)
Date.now=wallTime
console.log("Passed station entrance, platform edge, local timetable, boarding, moving ride and exit")
const finishGate=(a,b)=>{
  for(let j=0; j<88 && Math.hypot(x-a,z-b)>.4 && challenges.active; j++) {
   walk(Math.atan2(a-x,z-b),1)
  }
  assert(!challenges.active||Math.hypot(x-a,z-b)<.47,"Course blocked at "+[x,z]+" to "+[a,b])
}
let startCash=snacks.balance()
$('games').onclick();assert(challenges.busy);$('dashRace').onclick()
run=true;
for(const point of [[54,17],[54,7],[53,0],[55,-4],[62,-4],[69,-2],[69,6],[77,6],[85.5,6]])finishGate(...point)
assert(!challenges.active && challenges.busy && challenges.scores[0]>0 && snacks.balance()>startCash)
$('again').onclick();advance(2);assert(challenges.active);$('endRun').onclick();assert(!challenges.active)
onkeydown({key:"k"});assert(challenges.busy);$('parcel').onclick()
for(const point of [[55,89],[55,99],[55,112.5],[46,112.5],[39,111],[31,111],[31,123],[31,135],[39,135],[46,133.5],[55,133.5]]) {
 finishGate(...point)
 if(point[1]===123)assert.equal(floorAt(x,z),7.56)
}
assert(!challenges.active && challenges.scores[1]>0 && challenges.busy)
console.log("Passed both runs from start to finish including stairs, footbridge, guidance, replay and payouts")
$('catch').onclick();advance(1);assert(challenges.fishing)
const fisherX=x;walk(1,2);assert.equal(x,fisherX)
act();advance(1);assert($("objective").textContent.includes("Miss"))
for(let j=0;j<400 && challenges.fishing;j++){
 advance(1);
 let pos=parseFloat($("needle").style.left),lo=parseFloat($("sweet").style.left);
 if(pos>=lo&&pos<=lo+parseFloat($("sweet").style.width))act()
}
assert(challenges.scores[2]>2000 && challenges.busy && !challenges.active);
assert.deepEqual(JSON.parse(localStorage.getItem("kiriharapur-games-v1")),challenges.scores)
$('dismissFest').onclick()
remotes.set("p2",{state:{name:"Rani",games:[3000,0,0]}})
$('games').onclick();assert($('leader0').textContent.includes("Rani"));remotes.delete("p2")
$('catch').onclick()
for(let i=0;i<31;i++)challenges.frame(1,x,z,yaw)
assert(challenges.busy&&$("resultHeadline").textContent.includes("Time"))
$('again').onclick();visit("Footbridge");assert(!challenges.active && floorAt(x,z)===7.56)
console.log("Passed fishing feedback, five catches, miss penalty, timer, room leader, save and fast-travel cancellation")
assert(!hero.visible&&camera.position.y>9&&camera.position.y<10)
let serverMillis=100000
Date.now=()=>serverMillis
const sprintRival={x:57,z:24,score:0,games:[0,0,0],name:"Rani",yaw:0,height:0,hour:10,color:0xcca332,style:"20310"}
receive(new Map([["sprintRival",sprintRival]]))
$("games").onclick();assert(!$("roomSprint").hidden)
$("roomSprint").onclick();assert(challenges.waiting)
const sprintInitial=challenges.sprint()
assert(sprintInitial[1]===15000)
const beginning=z;walk(0,4);assert(z===beginning,"Start held until countdown ends")
$("endRun").onclick();assert.equal(challenges.sprint(),null)
sprintRival.sprint=[10004500,3500,0,0]
challenges.room()
$("games").onclick();assert($("roomSprint").textContent.includes("Join Rani"))
$("roomSprint").onclick();serverMillis+=3100
assert(challenges.waiting);advance(1);assert($("objective").textContent.includes("2 ready"))
serverMillis+=500;sprintRival.sprint=[10004500,0,1,0]
assert(!challenges.waiting)
walk(0,3);assert(z<beginning)
assert($("tip").textContent.includes("2 / 2"))
serverMillis+=11000
for(const point of [[54,17],[54,7],[53,0],[55,-4],[62,-4],[69,-2],[69,6],[77,6],[85.5,6]]){
 challenges.frame(.05,...point,0)
}
assert.deepEqual(challenges.sprint(),[10004500,0,9,11100])
assert(challenges.busy && $("heat").textContent.includes("You  11.10 s"))
sprintRival.sprint=[10004500,0,9,10200];challenges.room()
assert($("heat").textContent.includes("1. Rani"))
$("dismissFest").onclick();serverMillis+=61000
assert.equal(challenges.sprint(),null)
Date.now=wallTime;remove("sprintRival")
console.log("Passed room race hosting, join, countdown, shared gates, placement and expiry")


`;
const out = esbuild.buildSync({
  stdin: { contents: code, resolveDir: process.cwd() },
  platform: "node",
  bundle: true,
  write: false,
});
new Function("assert", out.outputFiles[0].text)(assert);
