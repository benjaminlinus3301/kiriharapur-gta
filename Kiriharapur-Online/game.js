import { pose, steps, resetGesture, actions } from "./gestures.js";
import { social } from "./social.js";
import {
  orient,
  width as gameWidth,
  height as gameHeight,
  px,
  py,
  icons,
} from "./display.js";
import { villageLanes, additions, lanes, atStage } from "./lanes.js";
import { sitPose, picnic } from "./leisure.js";
import { drawRailMap, villageMap } from "./atlas.js";
import {
  market,
  merchants,
  stalls,
  closestStall,
  refreshments,
} from "./market.js";
import {
  parking,
  streetLife,
  footprint,
  nearestRide,
  contains,
} from "./street.js";
import { landmarks, floorAt, atGarage } from "./landmarks.js";
import { setupProfile, dress } from "./profile.js";
import { fleet, mount, roll, ridePose } from "./vehicles.js";
import {
  barriers,
  Motion,
  contact,
  effects as effectsForCar,
} from "./drive.js";
import { joystick } from "./touch.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { villageAir } from "./atmosphere.js";
import { district, destinations } from "./district.js";
import { villageGames } from "./games.js";
import { railway, trackBlocked, trainState } from "./railway.js";
const trees = [];
let hd = !globalThis.villageLaunch?.lite;
import * as T from "three";
const $ = (id) => document.getElementById(id),
  scene = new T.Scene(),
  camera = new T.PerspectiveCamera(60, 1, 0.08, 350),
  renderer = new T.WebGLRenderer({
    alpha: true,
    antialias: hd && !touchMode() && innerWidth > 700,
    powerPreference: hd ? "default" : "low-power",
  });
const canvas = renderer.domElement;
canvas.id = "world";
document.body.append(canvas);
icons();
function resize() {
  orient();
  renderer.setPixelRatio(
    Math.min(
      devicePixelRatio,
      hd ? (touchMode() ? 1.5 : 2) : 1,
      Math.sqrt(
        (hd ? (touchMode() ? 1750000 : 2600000) : 1050000) /
          (innerWidth * innerHeight),
      ),
    ),
  );
  renderer.setSize(gameWidth(), gameHeight());
  camera.aspect = gameWidth() / gameHeight();
  camera.fov = camera.aspect < 0.65 ? 71 : camera.aspect < 1 ? 65 : 60;
  camera.updateProjectionMatrix();
}
resize();
$("quality").onclick = () => {
  hd = !hd;
  $("quality").textContent = hd ? "HD" : "Lite";
  renderer.shadowMap.enabled = hd;
  resize();
};
onresize = () => {
  resize();
  if (panel.open) atlas.resize();
  updateTouch();
  clearControls();
};
const V = T.Vector3,
  pi = Math.PI,
  { sin, cos, hypot } = Math;
scene.background = new T.Color("#ffebbc");
scene.fog = new T.FogExp2(0xffe3b7, 0.013);
let sun = new T.DirectionalLight(0xffe2b0, 2.3),
  ambient = new T.HemisphereLight(0xfffaff, 0xf0bf9a, 1.7);
scene.add(sun, sun.target, ambient);
$("quality").textContent = hd ? "HD" : "Lite";
renderer.shadowMap.enabled = hd;
renderer.shadowMap.type = T.PCFShadowMap;
sun.castShadow = true;
Object.assign(sun.shadow.camera, {
  left: -34,
  right: 34,
  top: 34,
  bottom: -34,
  near: 1,
  far: 140,
});
const shadowSize = touchMode() ? 1024 : 2048;
sun.shadow.mapSize.set(shadowSize, shadowSize);
sun.shadow.normalBias = 0.035;
const sky = new T.Mesh(
  new T.SphereGeometry(260, 32, 24),
  new T.ShaderMaterial({
    side: T.BackSide,
    uniforms: { day: { value: 1 } },
    vertexShader:
      "varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: "void main(){gl_FragColor=vec4(1.);}",
  }),
);
scene.add(sky);
let seed = 391;
const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647,
  pick = (a) => a[Math.floor(R() * a.length)];
const geo = [
    new T.BoxGeometry(),
    new T.CylinderGeometry(0.5, 0.5, 1, 14),
    new T.DodecahedronGeometry(0.5),
    new T.CylinderGeometry(0.05, 0.5, 1, 8),
  ],
  batches = geo.map(() => []),
  solid = [],
  lamps = [];
const rounded = new RoundedBoxGeometry(1, 1, 1, 2, 0.15);
function obj(k, c, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0, parent) {
  let o = parent
    ? new T.Mesh(
        k === 0 ? rounded : geo[k],
        new T.MeshStandardMaterial({ color: c }),
      )
    : new T.Object3D();
  o.position.set(x, y, z);
  o.scale.set(w, h, d);
  o.rotation.set(rx, ry, rz);
  o.updateMatrix();
  if (parent) {
    o.castShadow = true;
    parent.add(o);
  } else batches[k].push([o.matrix, c]);
  return o;
}
const box = (...a) => obj(0, ...a),
  cyl = (...a) => obj(1, ...a),
  ball = (...a) => obj(2, ...a);
const cream = 0xffefd0,
  iron = 0x344146,
  red = 0xc94628,
  teal = 0x197d7c,
  cloth = [red, teal, 0xffc440, 0xff6996, cream, 0x4547ad];
function sign(txt, x, y, z, w, angle = 0) {
  let a = document.createElement("canvas");
  a.width = 768;
  a.height = 144;
  let c = a.getContext("2d");
  c.fillStyle = "#15483e";
  c.fillRect(0, 0, 768, 144);
  c.strokeStyle = "#ffdd83";
  c.lineWidth = 6;
  c.strokeRect(8, 8, 752, 128);
  c.font = "bold 66px Arial";
  c.textAlign = "center";
  c.fillStyle = "#fff2cf";
  c.fillText(txt, 384, 96, 710);
  let tex = new T.CanvasTexture(a);
  tex.colorSpace = T.SRGBColorSpace;
  let m = new T.Mesh(
    new T.PlaneGeometry(w, w * 0.1875),
    new T.MeshBasicMaterial({ map: tex, side: T.DoubleSide }),
  );
  m.position.set(x, y, z);
  m.rotation.y = angle;
  scene.add(m);
}
const wallMaps = [0, 1, 2].map((type) => {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const g = c.getContext("2d");
  g.fillStyle = "#e7dac9";
  g.fillRect(0, 0, 1024, 512);
  for (let j = 0; j < 32; j++)
    for (let i = -1; i < 29; i++) {
      let a = i * 36 + (j % 2) * 18,
        b = j * 16;
      g.fillStyle = pick(["#c58060", "#b97053", "#d89779", "#b07054"]);
      g.fillRect(a, b, 34, 14);
      if (
        type !== 0 &&
        (b < 398 + 40 * sin(a * 0.015) + R() * 52 || type === 2)
      ) {
        g.fillStyle = "#f8f6f0";
        g.fillRect(a, b, 36, 16);
      }
    }
  for (let i = 0; i < 64000; i++) {
    g.fillStyle = "rgba(68,44,29," + R() * 0.18 + ")";
    g.fillRect(R() * 1024, R() * 512, 1 + R() * 3, 1 + R() * 2);
  }
  for (let i = 0; i < 150; i++) {
    g.fillStyle = "#3523100b";
    g.fillRect(R() * 1024, 0, R() * 19, R() * 125);
  }
  let m = new T.CanvasTexture(c);
  m.colorSpace = T.SRGBColorSpace;
  m.anisotropy = 4;
  return m;
});
function house(x, z, angle, name, i) {
  let h =
      i === 1 ||
      (z === -21 && x === 12) ||
      (z === -9 && x === -9) ||
      (z === 20 && x < 0)
        ? 6.6
        : 3.6,
    c = pick([0xd39777, 0xf9d282, 0xe9dbca, 0xbadbd4, 0xf2bfa9, 0xc47354]);
  let q = cos(angle),
    s = sin(angle),
    X = (u, v) => x + q * u + s * v,
    Z = (u, v) => z - s * u + q * v;
  function b(c, u, y, v, w, H, d) {
    box(c, X(u, v), y, Z(u, v), w, H, d, 0, angle);
  }
  // Brick courses, peeling limewash and plaster surrounds from the roof photographs.
  const wall = new T.Mesh(
    new T.BoxGeometry(8.015, h, 8.015),
    new T.MeshLambertMaterial({
      map: wallMaps[Math.abs(Math.round(x + z)) % 3],
      color: c,
    }),
  );
  wall.position.set(x, h / 2, z);
  wall.rotation.y = angle;
  wall.receiveShadow = true;
  const open = i === 0 || i === 5;
  if (!open) scene.add(wall);
  if (i !== 3) {
    b(cream, 0, h + 0.86, 3.94, 8.2, 0.12, 0.28);
    for (let j of [-1, 1]) {
      b(cream, j * 3.84, h * 0.5, 4.06, 0.26, h, 0.19);
      for (let v of [-2, 2]) {
        b(iron, j * 4.04, 1.95, v, 0.1, 1.4, 1.32);
        b(cream, j * 4.23, 2.74, v, 0.62, 0.15, 1.8);
        for (let k = -2; k <= 2; k++)
          b(teal, j * 4.105, 1.95, v + k * 0.21, 0.04, 1.4, 0.055);
      }
      b(cream, j * 0.92, 1.26, 4.13, 0.14, 2.55, 0.19);
      if (!open)
        for (let f = 0; f < 4; f++)
          b(0x255e57, j * 0.34, 0.4 + f * 0.51, 4.16, 0.56, 0.39, 0.04);
      if (!open) b(0xf0b257, j * 0.1, 1.17, 4.21, 0.05, 0.24, 0.08);
    }
    for (let j = -8; j <= 8; j++)
      b(0x9b7254, j * 0.44, h + 0.22, 4.04, 0.42, 0.18, 0.1);
    if (x < 0 && i !== 1) {
      b(0xaba7a1, 1.65, h + 1.08, -1.25, 3.2, 2, 2.5);
      for (let k = 0; k < 24; k++)
        b(
          k % 2 ? 0x646869 : 0x93928a,
          k * 0.16 - 0.17,
          h + 2.12,
          -1.25,
          0.16,
          0.1,
          3,
        );
      b(iron, 1.6, h + 1, 0.02, 1, 1.96, 0.07);
    }
    if (i === 0 || i === 2) {
      b(iron, -3, h + 2.2, -1, 0.05, 4.4, 0.05);
      b(0xf09c1b, -2.2, h + 4, -1, 1.6, 0.7, 0.04);
      for (let j = 0; j < 5; j++) {
        let a = -3 + j * 1.5;
        b(iron, a, h + 0.88, 4.06, 0.04, 0.28, 0.04);
        b(0xba6543, a, h + 1, 4.06, 0.38, 0.34, 0.38);
        b(0x68a042, a, h + 1.3, 4.06, 0.45, 0.4, 0.44);
      }
    }
  }

  if (h > 5) {
    b(cream, 0, 3.54, 4.52, 8.4, 0.18, 1.6);
    for (let a of [-1, 1]) {
      b(cream, a * 3.82, 5.08, 5.15, 0.26, 3, 0.26);
      b(cream, a * 3.82, 1.79, 5.15, 0.3, 3.44, 0.3);
      b(iron, a * 2, 5, 4.09, 1.37, 1.39, 0.12);
      for (let k = 0; k < 6; k++)
        b(cream, a * 2 - 0.55 + k * 0.22, 5, 4.17, 0.048, 1.37, 0.04);
    }
    b(cream, 0, h, 4.73, 8.42, 0.21, 1.81);
    b(teal, 0, 4.51, 5.15, 7.9, 0.08, 0.085);
    for (let a = -15; a <= 15; a++)
      b(teal, a * 0.25, 4.05, 5.15, 0.05, 0.92, 0.05);
    for (let j = 0; j < 6; j++)
      b(cloth[j], j * 0.86 - 2.5, 4.11, 5.27, 0.77, 1.03, 0.046);
  }
  if (open) {
    // Both doors face east. Wall segments leave a real passage through the shell.
    function partition(tint, u, v, w, d, h = 3.62) {
      b(tint, u, h * 0.5, v, w, h, d);
      solid.push([X(u, v), Z(u, v), d / 2, w / 2]);
    }
    partition(c, 0, -3.9, 8, 0.2);
    b(cream, 0, 0.024, 0, 8, 0.11, 8);
    b(0x934626, 0, 0.09, -0.43, 3.45, 0.024, 4.71);
    b(0xeda850, 0, 0.105, -0.43, 2.47, 0.013, 3.76);
    for (let j of [-1, 1]) {
      partition(c, j * 3.92, 0, 0.22, 8);
      partition(c, j * 2.51, 3.93, 3.03, 0.18);
      partition(teal, j * 1.03, 3.15, 0.11, 1.52, 2.41);
      b(0xf5a951, j * 1.14, 1.26, 2.57, 0.12, 0.13, 0.09);
      if (i === 5) {
        partition(0x6c3926, j * 3.33, -0.38, 0.58, 5.73, 2.3);
        for (let level = 0; level < 4; level++)
          for (let q = 0; q < 29; q++) {
            b(
              cloth[(q * 3 + level + Math.floor(q / 3)) % 6],
              j * 2.99,
              0.31 + level * 0.55,
              q * 0.19 - 3,
              0.22,
              0.38 + (q % 3) * 0.044,
              0.169,
            );
          }
      } else {
        partition(0x8b542b, 2.64 * j, -1.5, 1.48, 3.78, 0.48);
        b(j > 0 ? teal : red, 2.64 * j, 0.52, -1.5, 1.45, 0.12, 3.73);
        b(cream, 2.64 * j, 0.69, -2.82, 1.21, 0.22, 0.64);
      }
    }
    b(c, 0, 3.04, 3.93, 2.2, 1.14, 0.18);
    sign(
      i === 5 ? "Larsiya • पुस्तकालय" : "घर  •  Warsu",
      x - 3.75,
      2.19,
      z,
      4.4,
      angle,
    );
  } else {
    solid.push([x, z, 4.2, 4.2]);
    b(c, 0, h / 2, 0, 8, h, 8);
    b(0x906953, 0, 0.24, 0, 8.1, 0.48, 8.1);
  }
  b(cream, 0, h, 0, 8.5, 0.22, 8.5);
  for (let j of [-1, 1]) {
    b(c, 0, h + 0.43, j * 3.94, 8, 0.76, 0.17);
    b(c, j * 3.94, h + 0.43, 0, 0.17, 0.76, 8);
    lamps.push([X(j * 2.55, 4.067), 1.75, Z(j * 2.55, 4.067), angle]);
    b(iron, j * 2.55, 1.75, 4.02, 1.56, 1.48, 0.08);
    b(cream, j * 2.55, 2.56, 4.25, 1.95, 0.12, 0.69);
    for (let f = -0.6; f < 0.7; f += 0.3)
      b(0x927859, j * 2.55 + f, 1.75, 4.09, 0.045, 1.46, 0.05);
    if (h > 4) b(teal, j * 2, 5, 4.02, 1.6, 1.6, 0.08);
  }
  if (!open) {
    b(0x583f32, 0, 1.23, 4.03, 1.65, 2.46, 0.12);
    b(teal, 0, 1.18, 4.11, 1.39, 2.36, 0.07);
    b(cream, 0, 0.13, 4.33, 2.5, 0.26, 0.72);
  }
  if (name) sign(name, X(0, 4.26), 3.05, Z(0, 4.26), 5.3, angle);
  if (i === 2) {
    for (let j = 0; j < 14; j++)
      b(j % 2 ? cream : red, j * 0.49 - 3.2, 2.55, 4.8, 0.49, 0.14, 1.7);
    for (let j = 0; j < 24; j++)
      b(pick(cloth), R() * 6 - 3, 2.22, 5.4, 0.17, 0.37, 0.13);
  }
  if (i === 3) {
    obj(3, 0xff7516, x, h + 3, z, 8.27, 6.48, 8.27);
    for (let j = 0; j < 7; j++)
      cyl(
        0xe7a728,
        x,
        h + 6.29 + j * 0.158,
        z,
        0.67 - j * 0.079,
        0.18,
        0.67 - j * 0.079,
      );
    cyl(iron, x, h + 8, z, 0.054, 2.4, 0.054);
    b(0xffc120, 0.69, h + 8.72, 0, 1.38, 0.78, 0.038);
    return;
  }
  if (i === 1) {
    for (let j of [-2, 2])
      for (let l of [-2, 2]) b(cream, j, h + 1.4, l, 0.32, 2.8, 0.32);
    b(red, 0, h + 2.8, 0, 5, 0.28, 5);
  } else {
    let a = X(-2.4, 1.6),
      f = Z(-2.4, 1.6);
    cyl(cream, a, h + 1, f, 1.55, 1.85, 1.55);
    for (let j = 0; j < 6; j++)
      cyl(0xe0d9c9, a, h + 0.35 + j * 0.29, f, 1.62, 0.07, 1.62);
    cyl(iron, a, h + 2, f, 0.78, 0.13, 0.78);
    for (let j of [-2, 2]) b(iron, j, h + 1, 3.4, 0.05, 2, 0.05);
    b(iron, 0, h + 1.85, 3.4, 4, 0.03, 0.03);
    for (let j = 0; j < 5; j++)
      b(pick(cloth), j * 0.74 - 1.5, h + 1.42, 3.4, 0.65, 0.91, 0.045);
    ball(0xbab7ad, X(2, 1), h + 1.2, Z(2, 1), 1.5, 0.24, 1.5, 0.9);
    b(iron, 2, h + 0.6, 1, 0.07, 1.3, 0.07);
  }
}
function tree(x, z) {
  let h = 4.4 + R() * 4;
  if (
    (z >= 71 && z <= 141 && x >= -36 && x <= 131) ||
    (z > 114 && z < 132) ||
    Math.abs(x + 87) < 9 ||
    (x < -50 && z < -40 && z > -55 && x > -123) ||
    (x < -36 && Math.abs(z + 32) < 5) ||
    (x <= -50 && z === -38)
  )
    return;
  trees.push([x, z, h]);
  cyl(0x775537, x, h * 0.38, z, 0.51, h * 0.76, 0.51);
  for (let j = 0; j < 13; j++) {
    let a = R() * 6.28,
      r = R() * h * 0.43;
    ball(
      pick([0x64922f, 0x427937, 0x93ad36, 0x477e27, 0x81a82f]),
      x + r * sin(a),
      h - r * 0.55 + R(),
      z + r * cos(a),
      3 + R(),
      3,
      3,
      R(),
      a,
    );
  }
}
box(0xacb55d, 0, -0.23, 0, 510, 0.38, 510);
for (let i = -7; i <= 7; i++)
  for (let j = -7; j <= 7; j++) {
    let x = i * 24,
      z = j * 24;
    if (Math.abs(x) < 50 && Math.abs(z) < 60) continue;
    box(
      pick([0x93ac37, 0x76a447, 0xd4b144, 0x599334]),
      x,
      -0.04,
      z,
      23.5,
      0.08,
      23.5,
    );
    for (let k = -11; k <= 11; k += 3)
      box(0x889733, x + k, 0.017, z, 0.12, 0.04, 23);
    if (
      R() < 0.83 &&
      !(x + 11 > 38 && x + 11 < 133 && z + 10 > -104 && z + 10 < 28)
    )
      tree(x + 11, z + 10);
  }
const roads = [
  [0, 78, 110, 78],
  [82, 62, 82, 78],
  [55, 78, 55, 85],
  [-30, -32, -127, -32],
  [58, 32, 82, 32],
  [82, 32, 82, 62],
  [82, 62, 60, 62],
  [0, 0, 0, 107],
  [0, 0, 0, -32],
  [0, -32, 26, -32],
  [26, -32, 26, -86],
  [26, -86, 78, -86],
  [-30, -32, 0, -32],
  [-30, -32, -30, 32],
  [-72, 32, 85, 32],
  [26, -86, -70, -59],
  [26, -86, 97, -108],
  [26, -32, 26, 32],
];
for (let [a, b, c, d] of roads) {
  let l = hypot(c - a, d - b),
    r = Math.atan2(c - a, d - b);
  box(0xd5b17c, (a + c) / 2, 0.025, (b + d) / 2, 10, 0.04, l + 8, 0, r);
  box(0xe6c592, (a + c) / 2, 0.05, (b + d) / 2, 6.3, 0.035, l + 6, 0, r);
}
const stops = [
  [0, 6, "Home", "दादी", "का हो बबुआ, आ गइलऽ? रसोई में आम पना रखल बा।"],
  [
    -30,
    -21,
    "Samrat Bhavan",
    "मीरा",
    "अरे, नमस्ते! चलो तालाब तक दौड़ लगाएँ। देखऽ, के पहिले पहुँचे ला!",
  ],
  [
    0,
    -9,
    "Deepu Maurya Kirana",
    "दीपू",
    "का हाल बा? लो, संतरे वाली बर्फ़। जल्दी खा लो, पिघल जाएगी!",
  ],
  [
    66,
    -86,
    "Palm Mandir",
    "रानी",
    "राम राम! याद बा? घंटी बजे तक हम यहीं लहरें गिनते थे।",
  ],
  [
    57,
    13,
    "Banyan Field",
    "गोलू",
    "का हो दोस्त, बरगद से पुल तक दौड़ लगइबऽ? ट्रॉफ़ी दबा के देखऽ!",
  ],
  [
    0,
    97,
    "Larsiya Library",
    "रवि",
    "नमस्ते! तोहार कॉमिक सँभाल के रखले बानी। नीम का पत्ता अभी भी है।",
  ],
  [
    -60,
    32,
    "Mango grove",
    "सोनू",
    "अरे भइया, कइसन बाड़ऽ? कच्चा आम और काला नमक खाओगे?",
  ],
];
house(-9, 6, pi / 2, "Warsu’s Home", 0);
house(-39, -21, pi / 2, stops[1][2], 1);
house(9, -9, -pi / 2, stops[2][2], 2);
house(66, -95, 0, stops[3][2], 3);
house(-9, 97, pi / 2, stops[5][2], 5);
for (let a of [-1, 1])
  for (let z of [-21, -9, 6, 20, 46])
    if (!((a === -1 && z === 6) || (a === 1 && z === -9)))
      house(a === 1 && z === -21 ? 12 : a * 9, z, (-a * pi) / 2);
for (let z of [-21, -8, 7, 20]) {
  house(35, z, -pi / 2);
  if (z !== -21) house(-39, z, pi / 2);
}
for (let x of [-24, 14, 27]) house(x, 42, pi);
for (let x of [-15, 16]) house(x, -42, 0);
for (let z of [-27, -15, -1, 13, 26, 39, 56])
  for (let a of [-1, 1]) tree(a * (5.5 + R()), z);
for (let i = 0; i < 15; i++) tree(-50 - R() * 24, 5 + R() * 19);
for (let j = 2; j < 9; j++) {
  let z = j * 14 - 57;
  cyl(0x88796a, -4.4, 3.6, z, 0.21, 7.2, 0.21);
  box(iron, -4.4, 6.9, z, 1.6, 0.12, 0.13);
  for (let a of [-5, -4])
    for (let k = 0; k < 8; k++)
      box(
        iron,
        a,
        6.95 - 0.59 * sin(((k + 0.5) * pi) / 8),
        z + (k + 0.5) * 1.75,
        0.035,
        0.035,
        1.78,
        0.134 * cos(((k + 0.5) * pi) / 8),
      );
}
for (let i = 0; i < 3000; i++) {
  let a = R() * 160 - 80,
    b = R() * 160 - 80;
  if (
    (a > 40 && b < 28) ||
    (a < -13 && a > -26 && b > -4 && b < 14) ||
    (b < -36 && a < 9 && b > -54) ||
    roads.some(([x, z, u, v]) =>
      Math.abs(x - u) < 1 ? Math.abs(a - x) < 5 : Math.abs(b - z) < 5,
    )
  )
    continue;
  obj(3, 0x869e37, a, 0.14, b, 0.15, 0.16 + R() * 0.34, 0.14, 0, 0, R() - 0.5);
}
cyl(0x409eaf, 50, 0.09, -65, 32, 0.1, 29);
solid.push([50, -65, 13, 12]);
sign("Mango Grove", -60, 2.1, 26, 6);
for (let x of [-60])
  for (let a of [-2, 2]) box(iron, x + a, 0.9, 26, 0.12, 1.8, 0.12);
// Training circle, village charpoys, street lanterns, and strings of festival bunting.
cyl(0xc0804b, 17, 0.075, 16, 10, 0.13, 10);
cyl(0xe9b979, 17, 0.14, 16, 8.7, 0.06, 8.7);
sign("Akhara", 17, 2.7, 11, 5);
for (let i of [-1, 1]) box(iron, 17 + i * 2, 0.99, 11, 0.13, 2.65, 0.13);
for (let [a, b] of [
  [-3.6, 1],
  [3.65, -13],
  [-3.7, -23],
]) {
  for (let u of [-0.48, 0.48])
    for (let v of [-1, 1]) cyl(0x723b23, a + u, 0.32, b + v, 0.11, 0.64, 0.11);
  for (let j = 0; j < 24; j++)
    box(
      j % 3 ? 0xe0a65b : 0x993831,
      a,
      0.52,
      b + j * 0.085 - 1,
      1.1,
      0.1,
      0.082,
    );
}
for (let z of [-18, -3, 12, 25]) {
  for (let i = 0; i < 36; i++) {
    let a = i / 36,
      h = 5.45 - sin(a * pi) * 0.94;
    box(iron, 10 * a - 5, h, z, 0.3, 0.023, 0.026, 0, 0, -0.29 * cos(a * pi));
    if (i % 2 === 0)
      obj(
        3,
        cloth[(i / 2) % 6],
        10 * a - 5,
        h - 0.23,
        z,
        0.38,
        0.48,
        0.034,
        0,
        0,
        pi,
      );
  }
  box(iron, -4.04, 5.7, z, 0.88, 0.09, 0.1);
  cyl(iron, -3.72, 5.49, z, 0.05, 0.46, 0.05);
  let lamp = new T.Mesh(geo[2], new T.MeshBasicMaterial({ color: 0xffec96 }));
  lamp.position.set(-3.72, 5.15, z);
  lamp.scale.set(0.38, 0.52, 0.38);
  scene.add(lamp);
}
const stars = new T.BufferGeometry(),
  starVertices = [];
for (let i = 0; i < 1200; i++) {
  let a = R() * 2 * pi,
    r = R() * 1.4;
  starVertices.push(180 * sin(a) * cos(r), 180 * sin(r), 180 * cos(a) * cos(r));
}
stars.setAttribute("position", new T.Float32BufferAttribute(starVertices, 3));
const starlight = new T.Points(
  stars,
  new T.PointsMaterial({ size: 0.52, fog: false }),
);
scene.add(starlight);

district({ box, cyl, ball, sign, solid, obj, iron, cream, teal, red, pi });
market({ box, cyl, ball, obj, solid, sign, cream, teal, red, iron });
const west = landmarks({
  scene,
  box,
  cyl,
  ball,
  sign,
  solid,
  tree,
  cream,
  iron,
  teal,
  red,
});
const partyLights = villageLanes({
  scene,
  box,
  cyl,
  ball,
  obj,
  solid,
  tree,
  trees,
  wallMaps,
});
const railStep = railway({ scene, box, cyl, ball, solid, tree, lamps, trees });
let trainTime = 0,
  trainStatus = railStep(0, 0, 0, hd),
  railPass = null;
const air = villageAir({ scene, sky, roads, trees, box, ball, cyl, lamps });
// Frustum-cull street details in neighbourhoods. Large terrain pieces
// have their own persistent batch to keep crossings and the horizon intact.
const scenery = [],
  villageMaterial = new T.MeshLambertMaterial();
for (const [k, list] of batches.entries()) {
  const regions = new Map();
  for (const item of list) {
    const e = item[0].elements;
    const u = Math.round(e[12] / 48),
      v = Math.round(e[14] / 48);
    const id =
      Math.max(
        Math.abs(e[0]),
        Math.abs(e[2]),
        Math.abs(e[8]),
        Math.abs(e[10]),
      ) > 22
        ? "terrain"
        : u + "," + v;
    if (!regions.has(id)) regions.set(id, { u: u * 48, v: v * 48, items: [] });
    regions.get(id).items.push(item);
  }
  for (const [id, { u, v, items }] of regions) {
    const mesh = new T.InstancedMesh(geo[k], villageMaterial, items.length);
    items.forEach(([matrix, color], i) => {
      mesh.setMatrixAt(i, matrix);
      mesh.setColorAt(i, new T.Color(color));
    });
    mesh.castShadow = mesh.receiveShadow = true;
    scene.add(mesh);
    if (id !== "terrain") scenery.push({ u, v, mesh });
  }
}
const grasses = scene.children.filter((o) => o.userData.grass);
function person(color) {
  let p = new T.Group();
  scene.add(p);
  function part(k, c, x, y, z, w, h, d, parent = p) {
    return obj(k, c, x, y, z, w, h, d, 0, 0, 0, parent);
  }
  let skin = 0xa85934;
  part(0, color, 0, 1.12, 0, 0.54, 0.68, 0.33);
  part(1, skin, 0, 1.48, 0, 0.21, 0.21, 0.21);
  part(2, skin, 0, 1.7, 0, 0.46, 0.52, 0.46);
  part(2, 0x291e1a, 0, 1.86, 0.02, 0.51, 0.34, 0.51);
  part(2, 0x291e1a, 0, 1.77, 0.125, 0.49, 0.34, 0.32);
  part(1, 0xffde94, 0, 1.425, 0, 0.33, 0.067, 0.34);
  for (let i of [-1, 1]) {
    part(2, skin, 0.201 * i, 1.69, 0, 0.091, 0.13, 0.091);
    for (let j = 0; j < 4; j++)
      part(
        2,
        0x261e1e,
        i * (j * 0.049 + 0.021),
        1.91 - j * 0.011,
        -0.1 + j * 0.04,
        0.176,
        0.133,
        0.238,
      );
  }
  let limbs = [];
  for (let i of [-1, 1]) {
    part(0, iron, i * 0.09, 1.69, -0.203, 0.042, 0.041, 0.028);
    let l = new T.Group(),
      a = new T.Group();
    p.add(l, a);
    limbs.push(l, a);
    l.position.set(i * 0.144, 0.85, 0);
    a.position.set(i * 0.344, 1.39, 0);
    part(0, 0x253958, 0, -0.35, 0, 0.225, 0.72, 0.25, l);
    part(0, cream, 0, -0.69, -0.05, 0.236, 0.16, 0.39, l);
    part(0, color, 0, -0.118, 0, 0.16, 0.3, 0.27, a);
    part(1, cream, 0, -0.22, 0, 0.187, 0.05, 0.254, a);
    part(2, skin, 0, -0.656, 0, 0.17, 0.196, 0.177, a);
    part(0, 0x284156, 0, -0.646, -0.057, 0.255, 0.13, 0.391, l);
    part(1, skin, 0, -0.46, 0, 0.143, 0.43, 0.16, a);
  }
  const cap = new T.Group(),
    wrap = new T.Group(),
    shades = new T.Group();
  p.add(cap, wrap, shades);
  part(2, color, 0, 1.955, 0, 0.59, 0.327, 0.605, cap);
  part(0, 0x203c45, 0, 1.883, -0.241, 0.51, 0.05, 0.355, cap);
  part(1, 0xffcf71, 0, 2.118, 0, 0.077, 0.034, 0.077, cap);
  for (let j = 0; j < 5; j++) {
    const fold = part(
      2,
      [0xee8e23, 0xffc84d, 0xe56821][j % 3],
      0,
      1.884 + j * 0.054,
      0.015,
      0.625 - j * 0.018,
      0.226,
      0.605,
      wrap,
    );
    fold.rotation.z = j % 2 ? 0.13 : -0.11;
  }
  for (let i of [-1, 1]) {
    part(0, iron, i * 0.11, 1.695, -0.222, 0.194, 0.119, 0.04, shades).name =
      "frame";
    part(0, 0x152534, i * 0.11, 1.695, -0.245, 0.159, 0.087, 0.023, shades);
    part(0, 0x54707f, i * 0.095, 1.718, -0.26, 0.068, 0.012, 0.007, shades);
    part(0, iron, i * 0.195, 1.727, -0.123, 0.025, 0.018, 0.2, shades).name =
      "frame";
    part(
      0,
      0x35211b,
      i * 0.091,
      1.763,
      -0.204,
      0.083,
      0.016,
      0.021,
    ).rotation.z = i * 0.09;
    part(2, 0xfff6dd, i * 0.089, 1.705, -0.219, 0.014, 0.014, 0.014);
    part(0, cream, i * 0.164, 1.225, -0.173, 0.094, 0.082, 0.024);
  }
  part(0, iron, 0, 1.716, -0.231, 0.095, 0.025, 0.025, shades).name = "frame";
  part(2, 0xb96542, 0, 1.653, -0.211, 0.062, 0.065, 0.056);
  part(0, 0x6a3728, 0, 1.596, -0.183, 0.097, 0.018, 0.018);
  for (let i of [-1, 1])
    part(
      0,
      0x703a2c,
      i * 0.058,
      1.609,
      -0.179,
      0.041,
      0.018,
      0.019,
    ).rotation.z = i * 0.48;
  p.outfit = {
    cap,
    wrap,
    shades,
    shirt: [p.children[0], limbs[1].children[0], limbs[3].children[0]],
    legs: [limbs[0].children[0], limbs[2].children[0]],
    shoes: [limbs[0].children[2], limbs[2].children[2]],
  };
  p.limbs = limbs;
  dress(p, "00000", color);

  p.walk = (v) =>
    limbs.forEach((l, i) => (l.rotation.x = [1, -1, -1, 1][i] * v));
  p.punch = (v) => {
    if (v > 0) limbs[3].rotation.x = v * 1.65;
  };
  return p;
}
const hero = person(0xda3520);
box(0x233d48, 0, 1.17, 0.22, 0.43, 0.54, 0.21, 0, 0, 0, hero);
box(0xb3793f, 0, 1.09, 0.33, 0.35, 0.24, 0.06, 0, 0, 0, hero);
for (let i of [-1, 1]) {
  box(0x704628, i * 0.194, 1.215, 0.16, 0.064, 0.514, 0.22, 0, 0, 0, hero);
  box(0xf6c89d, i * 0.11, 1.09, 0.363, 0.03, 0.12, 0.032, 0, 0, 0, hero);
}
box(0xf9cd74, 0, 1.329, 0.326, 0.134, 0.079, 0.025, 0, 0, 0, hero);
const villagers = stops.map(([x, z], i) => {
  let p = person(cloth[(i + 2) % 6]);
  p.position.set(x - (i === 1 || i === 6 ? 3.75 : 2), 0.08, z);
  p.rotation.y = -2;
  return p;
});
const beam = new T.SpotLight(0xffe3b1, 0, 19, 0.52, 0.55, 1.4);
scene.add(beam, beam.target);
const light = new T.PointLight(0xffcb78, 0, 20);
scene.add(light);
let x = 0,
  z = 5,
  yaw = 0,
  pitch = 0.244,
  hour = 16,
  t = 0,
  drive = false,
  keys = {},
  near = 0,
  night = false,
  done = new Set(),
  run = false,
  until = 0,
  line = "",
  drag,
  started = false;
const garage = $("garage"),
  fx = effectsForCar(scene),
  motion = new Motion(),
  obstacles = [
    ...barriers(solid, trees),
    west.garageBoundary,
    west.templeBoundary,
    [0, 123, 160, 7.2, "metal"],
    [53, 111, 73, 5, "stone"],
    [53, 135, 73, 6, "stone"],
    [56.5, 96, 31.5, 11.6, "stone"],
    [-20.5, 2, 5.38, 5.6, "stone"],
  ];
const sellers = merchants(person),
  snacks = refreshments(hero);
const parked = parking(scene),
  villageTraffic = streetLife(scene, person);
let car = new T.Group();
scene.add(car);
car.position.set(1.58, 0.08, 2);
let variant = 0,
  choice = 0,
  lookAngle = 0,
  lookHold = 0,
  walking = false,
  avatarYaw = 0,
  impactCount = 0,
  latestImpact = null;
let brakeHeld = false,
  muted = false,
  garageTime = 0;
mount(car, variant);
const stage = new T.Scene(),
  showCar = new T.Group(),
  studioCamera = new T.PerspectiveCamera(36, 1, 0.05, 90);
stage.background = new T.Color(0x10232b);
stage.add(new T.HemisphereLight(0xfff6e7, 0x7d9eaf, 2.2), showCar);
for (let [x, y, z, c] of [
  [-5, 6, -3, 0xffe1b7],
  [4, 3, 4, 0xd0efff],
]) {
  let l = new T.DirectionalLight(c, 2.28);
  l.position.set(x, y, z);
  stage.add(l);
}
const pedestal = new T.Mesh(
  new T.CylinderGeometry(3.12, 3.2, 0.22, 72),
  new T.MeshStandardMaterial({ color: 0x2b4147 }),
);
pedestal.position.y = -0.11;
stage.add(pedestal);
const stripe = new T.Mesh(
  new T.TorusGeometry(3.04, 0.018, 8, 80),
  new T.MeshBasicMaterial({ color: 0xffc865 }),
);
stripe.rotation.x = pi / 2;
stage.add(stripe);
function previewCar(i) {
  choice = i;
  mount(showCar, i);
  garageTime = 0;
  const spec = fleet[i];
  $("carName").textContent = spec.name;
  $("carInfo").textContent =
    spec.type + "  ·  " + Math.round(spec.top * 3.6) + " km/h";
  $("choose").textContent = (spec.bike ? "Ride " : "Drive ") + spec.name;
  showCar.scale.setScalar(spec.bike ? 1.68 : 1);
  $("carNumber").textContent =
    i +
    1 +
    " / " +
    fleet.length +
    " · " +
    (spec.bike ? "Show cars" : "Show cycles");
}
$("carNumber").onclick = () => previewCar(fleet[choice].bike ? 0 : 8);
function renderGarage(dt) {
  garageTime += dt;
  showCar.rotation.y = (fleet[choice].bike ? 1.88 : 2.44) + garageTime * 0.31;
  const aspect = camera.aspect;
  studioCamera.aspect = aspect;
  studioCamera.updateProjectionMatrix();
  studioCamera.position.set(0, 3.55, Math.max(8.9, 8.7 / aspect));
  studioCamera.lookAt(0, 0.8, 0);
  renderer.render(stage, studioCamera);
}
const course = [
  [0, 12],
  [0, -9],
  [0, -30],
  [22, -32],
  [26, -9],
  [26, 17],
  [26, 31],
  [4, 32],
  [0, 24],
];
const marker = new T.Group();
const gate = new T.Mesh(
  new T.TorusGeometry(3.5, 0.128, 8, 54),
  new T.MeshBasicMaterial({ color: 0xffc444, fog: false }),
);
const zone = new T.Mesh(
  new T.RingGeometry(3.2, 3.5, 44),
  new T.MeshBasicMaterial({ color: 0xffeb9d, side: T.DoubleSide }),
);
zone.rotation.x = -pi / 2;
marker.add(gate, zone);
scene.add(marker);
marker.visible = false;
let checkpoint = -1,
  trialStart = 0;
function pointToGate() {
  const [a, b] = course[checkpoint],
    [u, v] = course[checkpoint - 1] || [0, 24];
  marker.position.set(a, 0.22, b);
  marker.rotation.y = Math.atan2(a - u, b - v);
}
function trial() {
  begin();
  let list = traffic();
  const start = [24, 26, 22, 20].find(
    (z) => !contact(0, z, 0, choice, obstacles, list),
  );
  if (start === undefined) {
    $("carInfo").textContent = "Start line busy. Try again.";
    return;
  }
  if (armed) arm(false);
  variant = choice;
  mount(car, variant);
  motion.reset();
  car.rotation.set(0, 0, 0);
  car.position.set(0, 0.09, start);
  setDriving(true);
  garage.close();
  checkpoint = 0;
  trialStart = t;
  marker.visible = true;
  pointToGate();
  say("Village loop • Follow the golden gates");
}
$("trial").onclick = trial;
function lap() {
  if (checkpoint < 0) return;
  const elapsed = t - trialStart,
    dist = hypot(x - marker.position.x, z - marker.position.z);
  if (dist < 3.5) {
    checkpoint++;
    if (checkpoint === course.length) {
      let key = "kiriharapur-best-" + variant,
        best = elapsed;
      try {
        best = Math.min(elapsed, Number(localStorage.getItem(key)) || Infinity);
        localStorage.setItem(key, String(best));
      } catch {}
      say(
        "Finish • " +
          elapsed.toFixed(1) +
          " s · Best " +
          best.toFixed(1) +
          " s",
      );
      marker.visible = false;
      checkpoint = -1;
      return;
    }
    pointToGate();
  }
  $("goal").textContent =
    "Gate " +
    (checkpoint + 1) +
    " / " +
    course.length +
    " · " +
    elapsed.toFixed(1) +
    " s";
  if (t >= until)
    $("tip").textContent =
      "Golden gate · " +
      Math.round(hypot(x - marker.position.x, z - marker.position.z)) +
      " m";
}

// Passenger position and camera follow the same rendered vehicle as other players.
let pendingRide = null,
  ticket = 0,
  trip = 0,
  riding = null,
  myId = "",
  mySeat = 0,
  occupancy = 1,
  sentAt = 0;
let injuredUntil = 0,
  immuneUntil = 0,
  stumble = 0;
const seatLimit = (model) => (fleet[model]?.bike ? 2 : 4);
function candidate() {
  if (drive || riding || height > 0.2) return;
  let best = 4,
    result;
  for (const [id, { state: s }] of remotes) {
    if (!s.drive || Math.abs(s.speed) > 1.45) continue;
    const d = hypot(x - s.x, z - s.z);
    if (d < best) {
      best = d;
      result = { id, s, full: s.occupancy >= seatLimit(s.model) };
    }
  }
  return result;
}
function boardRide({ id, s, full }) {
  if (full) {
    say("Vehicle full");
    return;
  }
  if (pendingRide) return;
  if (armed) arm(false);
  stand(true);
  clearControls();
  gesture = null;
  pendingRide = id;
  ticket++;
  sentAt = t;
  say("Joining " + s.name + "…");
}
function disembark(note) {
  pendingRide = null;
  if (!riding) return;
  const d = remotes.get(riding)?.state;
  const angle = d?.yaw ?? yaw;
  const ox = d?.x ?? x,
    oz = d?.z ?? z;
  const rects = [...traffic(), footprint(car), ...obstacles];
  const side = mySeat === 3 ? 1 : -1;
  outer: for (let radius of [1.92, 2.45, 3.34, 4.2, 5.2, 6.6, 8.2]) {
    for (let j of [0, 4, 1, 7, 3, 5, 2, 6]) {
      let a = angle + (pi * j) / 4,
        u = ox + side * cos(a) * radius,
        v = oz + side * sin(a) * radius;
      if (absBound(u, v) && !rects.some((r) => contains(r, u, v, 0.29))) {
        x = u;
        z = v;
        break outer;
      }
    }
  }
  riding = null;
  mySeat = 0;
  gesture = null;
  lookAngle = 0;
  avatarYaw = yaw = angle;
  hero.visible = true;
  clearControls();
  height = velocity = 0;
  pitch = 0.22;
  immuneUntil = t + 1.65;
  document.body.classList.remove("riding");
  $("rideBadge").hidden = true;
  for (const key of ["jump", "hit", "gun", "run"]) $(key).hidden = false;
  if (note) say(note);
}
function seatsChanged(self, id) {
  if (!id) return;
  myId = id;
  occupancy = self?.occupancy || 1;
  if (
    riding &&
    (!remotes.get(riding)?.state.drive || self?.riding !== riding)
  ) {
    disembark("Ride ended");
    return;
  }
  if (!pendingRide || self?.ticket !== ticket || self.request !== pendingRide)
    return;
  if (!self.riding) {
    pendingRide = null;
    say("No seat available · wait for a stop");
    return;
  }
  if (riding) return;
  const d = remotes.get(self.riding)?.state;
  if (!d?.drive) return;
  riding = self.riding;
  mySeat = self.seat;
  if (armed) arm(false);
  stand(true);
  gesture = null;
  hero.visible = false;
  clearControls();
  height = velocity = 0;
  lookAngle = 0;
  arrivalFocus = 0;
  pitch = 0.23;
  x = d.x;
  z = d.z;
  yaw = d.yaw;
  document.body.classList.add("riding");
  for (const key of ["jump", "hit", "gun", "run"]) $(key).hidden = true;
  say("Riding with " + d.name + " · Look around freely");
}
function passengerModels() {
  const seats = new Map();
  for (const [id, r] of remotes) {
    if (r.state.riding) seats.set(id, [r.body, r.state.riding, r.state.seat]);
  }
  if (riding) seats.set(myId, [hero, riding, mySeat]);
  function cabin(v, driver, model) {
    if (fleet[model]?.bike) return;
    const used = [...seats.values()]
      .filter((s) => s[1] === driver)
      .map((s) => s[2]);
    if (!!v.userData.cabin !== !!used.length) mount(v, model, !!used.length);
    if (used.length)
      for (let n = 1; n <= 3; n++)
        v.getObjectByName("seat" + n).visible = used.includes(n);
  }
  if (drive) cabin(car, myId, variant);
  for (const [id, r] of remotes)
    if (r.state.drive) cabin(r.vehicle, id, r.state.model);
  for (const [id, [body, d, seat]] of seats) {
    const v = d === myId ? car : remotes.get(d)?.vehicle;
    body.visible = false;
    if (!v) continue;
    if (fleet[v.userData.model]?.bike) {
      body.visible = true;
      body.position.copy(v.position);
      body.rotation.set(0, v.rotation.y, 0);
      body.translateZ(0.715);
      body.position.y += 0.043;
      body.walk(0);
      for (const j of [0, 2]) {
        body.limbs[j].rotation.x = 0.61;
        body.limbs[j + 1].rotation.x = 1.23;
      }
    }
    const tag = remotes.get(id)?.tag;
    if (tag) {
      tag.position.copy(v.position);
      tag.position.y += 3.12 + 0.43 * seat;
    }
  }
}
function struck(s) {
  const h = s.impact;
  if (
    !h ||
    h.kind !== "soft" ||
    !myId ||
    h.target !== myId ||
    riding ||
    drive ||
    height > 1.15 ||
    t < immuneUntil ||
    hypot(x - h.x, z - h.z) > 3.75 ||
    hypot(x - s.x, z - s.z) > 5.35
  )
    return;
  if (armed) arm(false);
  stand(true);
  gesture = null;
  clearControls();
  immuneUntil = t + 1.85;
  stumble = 0.61;
  injuredUntil = t + 6;
  health = Math.max(0, health - (h.n > 0.71 ? 2 : 1));
  let dx = x - s.x,
    dz = z - s.z,
    k = hypot(dx, dz) || 1;
  const u = dx / k,
    v = dz / k;
  const walls = [...obstacles, footprint(car), ...traffic()];
  for (let i = 0; i < 5 + 10 * h.n; i++) {
    const a = x + u * 0.118,
      b = z + v * 0.118;
    if (!absBound(a, b) || walls.some((r) => contains(r, a, b, 0.23))) break;
    x = a;
    z = b;
  }
  velocity = 2.1 + 2.6 * h.n;
  $("impact").classList.remove("flash");
  void $("impact").offsetWidth;
  $("impact").classList.add("flash");
  say(s.name + " · Vehicle hit! " + health + "/3 hearts");
  if (!health) {
    travel(0, 5, 0);
    health = 3;
    say("Back at home · Health restored");
  }
}
function riderHud() {
  const d = remotes.get(riding)?.state;
  const label = $("rideBadge"),
    w = $("wound");
  label.hidden = !d && !(drive && occupancy > 1);
  if (!label.hidden)
    label.textContent =
      (d ? "Passenger · " + d.name : "Driver") +
      " · " +
      (d?.occupancy || occupancy) +
      "/" +
      seatLimit(d?.model ?? variant) +
      " seats";
  w.hidden = t > injuredUntil || !!riding || drive || health >= 3;
  if (!w.hidden)
    w.textContent =
      "♥".repeat(health) + "♡".repeat(3 - health) + " · Eat to recover";
}

function openGarage() {
  if (riding || pendingRide || railPass) {
    say("Exit your ride first");
    return;
  }
  clearControls();
  fx.update(0, false, 0, variant);
  previewCar(variant);
  garage.showModal();
  $("choose").focus?.();
}
$("garageBtn").onclick = openGarage;
$("previous").onclick = () =>
  previewCar((choice + fleet.length - 1) % fleet.length);
$("next").onclick = () => previewCar((choice + 1) % fleet.length);
$("cancelGarage").onclick = () => garage.close();
$("sound").onclick = () => {
  muted = !muted;
  fx.mute(muted);
  $("sound").textContent = muted ? "Vehicle sounds off" : "Vehicle sounds on";
};
function traffic(includeTraffic = true) {
  const active = parked.map(footprint);
  if (includeTraffic)
    for (const d of villageTraffic.drivers) active.push(footprint(d.vehicle));
  for (let [id, { state: s }] of remotes) {
    if (s.riding) continue;
    if (s.drive) {
      const spec = fleet[s.model] || fleet[0];
      active.push([s.x, s.z, spec.width / 2, spec.length / 2, "metal", s.yaw]);
    } else if (s.height < 1.2)
      active.push([s.x, s.z, 0.27, 0.27, "soft", 0, id]);
  }
  for (let npc of [...villagers, ...sellers, coach])
    active.push([npc.position.x, npc.position.z, 0.31, 0.31, "soft"]);
  return active;
}
function setDriving(value) {
  if (value) challenges.cancel();
  if (!value && car.userData.cabin) mount(car, variant, false);
  if (value) trip++;
  occupancy = 1;
  pendingRide = null;
  stand(true);
  drive = value;
  arrivalFocus = 0;
  hero.visible = !value || !!fleet[variant].bike;
  ridePose(hero, car, false);
  checkpoint = -1;
  marker.visible = false;
  lookAngle = lookHold = 0;
  motion.v = motion.steer = motion.shock = motion.delay = 0;
  brakeHeld = false;
  pitch = 0.244;
  clearControls();
  document.body.classList.toggle("driving", value);
  $("dash").hidden = $("brake").hidden = $("horn").hidden = !value;
  $("horn").textContent = fleet[variant].bike ? "Bell" : "Horn";
  for (let id of ["jump", "hit", "gun", "run"]) $(id).hidden = value;
  $("moveLabel").textContent = value
    ? fleet[variant].bike
      ? "Ride"
      : "Drive"
    : "Move";
  if (value) {
    fx.wake();
    height = velocity = 0;

    armed = false;
    hero.weapon.visible = false;
    x = car.position.x;
    z = car.position.z;
    yaw = -car.rotation.y;
  } else {
    fx.update(0, false, 0, variant);
    car.rotation.x = car.rotation.z = 0;
  }
}
function exitVehicle() {
  let sx = sin(yaw),
    cx = cos(yaw);
  for (let [side, back] of [
    [1.83, 0],
    [-1.83, 0],
    [0, 3.19],
    [0, -3.19],
    [2.2, 1],
    [-2.2, 1],
  ]) {
    const a = x + cx * side - sx * back,
      b = z + sx * side + cx * back;
    if (
      absBound(a, b) &&
      !traffic().some((r) => contains(r, a, b, 0.31)) &&
      !obstacles.some(
        ([u, v, w, d]) =>
          Math.abs(a - u) < w + 0.31 && Math.abs(b - v) < d + 0.31,
      )
    ) {
      setDriving(false);
      x = a;
      z = b;
      return;
    }
  }
  say("Move to an open spot to exit");
}
function absBound(a, b) {
  return (
    Math.abs(a) < 143 &&
    Math.abs(b) < 145 &&
    hypot((a - 50) / 16, (b + 65) / 14.5) > 1
  );
}
function choose() {
  begin();
  let nearby = traffic(),
    found = false,
    heading = drive ? yaw : -car.rotation.y;
  const free = (a, b, r) =>
    !contact(a, b, r, choice, obstacles, nearby) &&
    !(
      Math.abs(a + 9) < 4.27 &&
      (Math.abs(b - 6) < 4.27 || Math.abs(b - 97) < 4.27)
    );
  if (!drive && atGarage(x, z)) {
    // The workshop delivers at street level, even when the player stands upstairs.
    heading = Math.PI;
    for (let [u, v] of [
      [0, -23],
      [0, -18],
      [0, -12],
      [10, -32],
      [-12, -32],
    ]) {
      const r = u === 0 ? Math.PI : (Math.sign(u) * Math.PI) / 2;
      if (free(u, v, r)) {
        heading = r;
        car.position.set(u, 0.09, v);
        found = true;
        break;
      }
    }
  } else if (
    (drive || hypot(x - car.position.x, z - car.position.z) < 4) &&
    free(car.position.x, car.position.z, heading)
  )
    found = true;
  else {
    for (let d of [0, 2.5, 4, 7, 11])
      for (let i = 0; i < 8 && !found; i++) {
        let a = x + d * sin((i * pi) / 4),
          b = z - d * cos((i * pi) / 4);
        for (let r of [yaw, 0, pi / 2]) {
          if (free(a, b, r)) {
            car.position.set(a, 0.08, b);
            heading = r;
            found = true;
            break;
          }
        }
      }
  }
  if (!found) {
    $("carInfo").textContent = "No room here. Move to a wider road.";
    return;
  }
  if (armed) arm(false);
  variant = choice;
  mount(car, variant);
  car.rotation.set(0, -heading, 0);
  motion.reset();
  setDriving(true);
  garage.close();
  say(fleet[variant].name + " • Ready to drive");
}
$("choose").onclick = choose;
$("horn").onclick = () => {
  if (drive) fx.horn(fleet[variant].bike);
};
$("brake").onpointerdown = (e) => {
  $("brake").setPointerCapture(e.pointerId);
  brakeHeld = true;
};
$("brake").onlostpointercapture =
  $("brake").onpointercancel =
  $("brake").onpointerup =
    () => (brakeHeld = false);
function crash(a, b, kind, amount, target) {
  impactCount++;
  latestImpact = { x: a, z: b, kind, n: amount, target };
  fx.burst(a, b, kind, amount);
  $("impact").classList.remove("flash");
  void $("impact").offsetWidth;
  $("impact").classList.add("flash");
  say(
    kind === "soft"
      ? "Emergency stop"
      : kind === "water"
        ? "Water’s edge"
        : kind === "edge"
          ? "Village boundary"
          : "Impact • " + Math.round(100 - motion.damage) + "% condition",
  );
}
function carLights() {
  const v = fleet[variant];
  beam.intensity = drive && night ? 155 : 0;
  if (!beam.intensity) return;
  beam.position.set(
    x + sin(yaw) * v.length * 0.52,
    1.11,
    z - cos(yaw) * v.length * 0.52,
  );
  beam.target.position.set(x + sin(yaw) * 10, 0.06, z - cos(yaw) * 10);
}
function updateDash() {
  const v = Math.round(Math.abs(motion.v) * 3.6);
  $("speed").textContent = v;
  $("gear").textContent = motion.v < -0.2 ? "R" : v ? "D" : "N";
  $("make").textContent = fleet[variant].name;
  $("health").value = 100 - motion.damage;
  $("health").classList.toggle("worn", motion.damage >= 50);
  $("condition").textContent = 100 - motion.damage + "%";
  $("health").title = Math.ceil(100 - motion.damage) + "% condition";
}
function look(dx, dy) {
  arrivalFocus = 0;
  if (drive || riding) {
    lookAngle += dx;
    lookHold = 1.1;
  } else yaw += dx;
  pitch = T.MathUtils.clamp(
    pitch + dy,
    armed ? -0.65 : 0.05,
    armed ? 0.59 : 1.05,
  );
}
function clearControls() {
  keys = {};
  drag = null;
  moveStick.reset();
  viewStick.reset();
  brakeHeld = false;
  walking = false;
}
function touchMode() {
  return (
    !!globalThis.matchMedia?.("(any-pointer:coarse), (max-width:920px)")
      .matches || globalThis.navigator?.maxTouchPoints > 0
  );
}
const moveStick = joystick($("moveStick"), begin),
  viewStick = joystick($("viewStick"), begin);
function updateTouch() {
  document.body.classList.toggle("touch", touchMode());
}
updateTouch();

const bg = $("bg");
bg.volume = 0.42;
function play() {
  bg.play().catch(() => {
    $("music").textContent = "♫ Tap";
  });
}
function begin() {
  if (!started) {
    fx.wake();
    started = true;
    play();
  }
}
bg.onplay = () => ($("music").textContent = "♫ On");
bg.onpause = () => ($("music").textContent = "♫ Off");
$("music").onclick = () => {
  started = true;
  socialUI.toggle();
};
$("clock").onclick = () => (hour = night ? 10 : 22);
$("run").onclick = () => {
  run = !run;
  $("run").textContent = run ? "Slow" : "Run";
};
function say(s) {
  line = s;
  until = t + 5;
}
// Seated players can look around and use the food bag without turning their body.
let seated = false,
  sitAmount = 0;
const bag = picnic({
  stalls,
  snacks,
  closest: () => closestStall(x, z),
  use(i) {
    if (!snacks.serve(i, t, say, true)) return false;
    health = 3;
    return true;
  },
});
function stand(reset = false) {
  seated = false;
  if (reset) sitAmount = 0;
  $("rest").textContent = "Sit";
  $("rest").setAttribute("aria-pressed", "false");
}
function rest() {
  if (railPass || challenges.fishing) return;
  if (drive || riding || pendingRide || height || velocity > 0) return;
  if (seated) {
    stand();
    return;
  }
  if (armed) arm(false);
  clearControls();
  arrivalFocus = 0;
  seated = true;
  $("rest").textContent = "Stand";
  $("rest").setAttribute("aria-pressed", "true");
}
function openBag() {
  if (railPass || challenges.fishing) return;
  if (drive || riding || pendingRide || height) return;
  if (armed) arm(false);
  clearControls();
  bag.open();
}
$("rest").onclick = rest;
$("food").onclick = openBag;
// The local stops alongside Platform 1. A short train ride uses the same
// timetable as the station and brings the player back to the platform.
function atPlatform() {
  return (
    !drive &&
    !riding &&
    !pendingRide &&
    z >= 108 &&
    z <= 115.85 &&
    x >= 46 &&
    x <= 69
  );
}
function doorsOpen(status) {
  return status.waiting && status.seconds > 0.6 && status.seconds <= 15.5;
}
function trainAction() {
  if (railPass) {
    leaveTrain();
    return true;
  }
  if (!atPlatform()) return false;
  const now = Date.now() / 1000,
    status = trainState(now);
  if (!doorsOpen(status)) {
    say(
      !status.waiting
        ? "Next local in " + Math.ceil(status.seconds) + " s"
        : "Wait for the doors",
    );
    return true;
  }
  stand(true);
  arm(false);
  clearControls();
  gesture = null;
  railPass = { exit: now + status.seconds + 6.4, origin: x };
  hero.visible = false;
  height = velocity = 0;
  document.body.classList.add("onTrain");
  return true;
}
function leaveTrain(atEnd = false) {
  const a = atEnd ? 116 : railPass.origin;
  travel(a, 113.6, pi);
  say(atEnd ? "End of the ride · Platform 1" : "Back on Platform 1");
}
function act() {
  begin();
  if (challenges.active) {
    challenges.use();
    return;
  }
  if (trainAction()) return;
  if (!drive && !riding && !pendingRide && hypot(x - 85.5, z - 6) < 3.5) {
    challenges.show();
    return;
  }
  if (riding || pendingRide) {
    disembark("Left the vehicle");
    return;
  }
  const ride = candidate();
  if (ride) {
    boardRide(ride);
    return;
  }
  if (armed) arm(false);
  if (height > 0) return;
  if (drive) {
    exitVehicle();
    return;
  }
  if (atStage(x, z) && !nearestRide([car, ...parked], x, z)) {
    socialUI.showScreen();
    return;
  }
  const stall = closestStall(x, z);
  if (stall >= 0) {
    if (snacks.serve(stall, t, say)) health = 3;
    return;
  }
  if (atGarage(x, z)) {
    openGarage();
    return;
  }
  const vehicle = nearestRide([car, ...parked], x, z);
  if (vehicle) {
    if (vehicle !== car) {
      const i = parked.indexOf(vehicle);
      car.userData.damage = motion.damage;
      parked[i] = car;
      car = vehicle;
      variant = car.userData.model;
      motion.reset();
      motion.damage = car.userData.damage || 0;
    }
    if (
      contact(
        car.position.x,
        car.position.z,
        -car.rotation.y,
        variant,
        obstacles,
        traffic(),
      )
    ) {
      choice = variant;
      choose();
    } else setDriving(true);
    return;
  }
  if (near < 0) {
    menu();
    return;
  }
  done.add(near);
  say(stops[near][3] + " • " + stops[near][4]);
}
$("act").onclick = act;
const panel = $("places");
let arrivalFocus = 0;
function travel(a, b, r, focus = 0) {
  challenges.cancel();
  if (railPass) {
    railPass = null;
    document.body.classList.remove("onTrain");
  }
  if (armed) arm(false);
  disembark();
  socialUI.leaveScreen();
  gesture = null;
  setDriving(false);
  arrivalFocus = focus;
  height = velocity = 0;
  const rides = [
    car,
    ...parked,
    ...villageTraffic.drivers.map((d) => d.vehicle),
  ].map(footprint);
  // A parked vehicle might occupy the normal arrival spot.
  outer: for (const dist of [0, 1, 2, 3, 4, 5]) {
    for (let j = 0; j < 8; j++) {
      let u = a + sin((j * pi) / 4) * dist,
        v = b + cos((j * pi) / 4) * dist;
      if (
        solid.some((o) => contains(o, u, v, 0.3)) ||
        rides.some((o) => contains(o, u, v, 0.32))
      )
        continue;
      x = u;
      z = v;
      break outer;
    }
  }
  yaw = avatarYaw = r;
  pitch = 0.16;
  until = 0;
  panel.close();
}
const mapEntries = destinations.map(([a, b, name, r], i) => ({
  name,
  action() {
    travel(a, b, r, i === 0 ? 3.29 : i === 7 ? 3.39 : i === 5 ? 1.58 : 0);
    if (i === 1 || i === 2) pitch = 0.338;
    if (i === 0) say("Hero Garage • Approach the steps to choose a vehicle");
    if (name === "Paintball range") {
      arm(true);
      pitch = 0.01;
      say("Hit all five • Drag to aim, tap or press F to fire");
    }
  },
}));
mapEntries.push({
  name: "Akhara",
  action() {
    travel(17, 17, 0);
    say("F to punch • Space to dodge the counter");
  },
});
stops.forEach(([a, b, name], i) =>
  mapEntries.push({
    name,
    action: () =>
      i === 4
        ? travel(a - 2, b + 5, 0.26, 2.33)
        : travel(a, b + 1, i === 0 || i === 5 ? -pi / 2 : -0.42),
  }),
);
for (const [name, a, b, r, lift] of additions)
  mapEntries.push({ name, action: () => travel(a, b, r, lift) });
const atlas = villageMap({
  roads,
  trees,
  solid,
  entries: mapEntries,
  state: () => ({ x, z, yaw, remotes, done, train: trainStatus.lead }),
});
function menu() {
  clearControls();
  if (armed) arm(false);

  atlas.show();
}
$("menu").onclick = $("map").onclick = menu;
onkeydown = (e) => {
  if (
    profile.active ||
    socialUI.busy ||
    challenges.busy ||
    moves.open ||
    e.isComposing
  )
    return;
  if (bag.panel.open) {
    if (e.key.toLowerCase() === "b" && !e.repeat) bag.panel.close();
    return;
  }
  if (garage.open) {
    if (e.key === "ArrowRight") $("next").onclick();
    if (e.key === "ArrowLeft") $("previous").onclick();
    if (e.key === "Enter" && document.activeElement?.tagName !== "BUTTON") {
      e.preventDefault();
      choose();
    }
    return;
  }
  if (panel.open) {
    if (e.key.toLowerCase() === "m" && !e.repeat) panel.close();
    return;
  }
  if ($("lobby").open) return;
  begin();
  let k = e.key.toLowerCase();
  if (k === " ") {
    e.preventDefault();
    if (drive) keys[" "] = 1;
    else if (!e.repeat) jump();
    return;
  }
  keys[k] = 1;
  if (!e.repeat) {
    if (k === "t") {
      e.preventDefault();
      socialUI.openChat();
      return;
    }
    if (k === "k") challenges.show();
    if (k === "q") $("emote").onclick();
    if (k === "h" && drive) $("horn").onclick();
    if (k === "c") rest();
    if (k === "b") openBag();
    if (k === "v") openGarage();
    if (k === "g") arm(!armed);
    if (k === "r") reload();
    if (k === "f") armed ? fire() : strike();
    if (k === "e") act();
    if (k === "m") menu();
    if (k === "n") $("clock").click();
  }
};
onkeyup = (e) => (keys[e.key.toLowerCase()] = 0);
onblur = () => {
  clearControls();
  fx.update(0, false, 0, variant);
};
document.addEventListener("visibilitychange", () => {
  if (document.hidden) onblur();
});
canvas.onpointerdown = (e) => {
  if (drag) return;
  begin();
  drag = [px(e), py(e), px(e), py(e), e.pointerId];
  canvas.setPointerCapture(e.pointerId);
};
canvas.onpointermove = (e) => {
  if (drag && e.pointerId === drag[4]) {
    look((px(e) - drag[0]) * 0.007, (py(e) - drag[1]) * 0.005);
    drag[0] = px(e);
    drag[1] = py(e);
  }
};
canvas.onpointerup = (e) => {
  if (drag && drag[4] === e.pointerId) {
    if (armed && hypot(px(e) - drag[2], py(e) - drag[3]) < 6) fire();
    drag = null;
  }
};
canvas.onlostpointercapture = canvas.onpointercancel = (e) => {
  if (drag && drag[4] === e.pointerId) drag = null;
};
function map() {
  let c = $("map").getContext("2d");
  c.fillStyle = "#899e60";
  c.fillRect(0, 0, 320, 320);
  c.save();
  c.translate(160, 160);
  c.rotate(-yaw - (drive ? lookAngle : 0));
  c.scale(2, 2);
  c.translate(-x, -z);
  c.fillStyle = "#469998";
  c.beginPath();
  c.fillRect(-95, -182, 16, 364);
  c.arc(50, -65, 15, 0, 7);
  c.fill();
  for (let [a, b, u, v] of roads) {
    c.beginPath();
    c.moveTo(a, b);
    c.lineTo(u, v);
    c.lineWidth = 7;
    c.strokeStyle = "#f6dda7";
    c.stroke();
  }
  for (const p of lanes) {
    c.beginPath();
    c.moveTo(p[0], p[1]);
    for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
    c.lineWidth = 3.5;
    c.strokeStyle = "#ebc597";
    c.stroke();
  }
  drawRailMap(c, trainStatus.lead);
  for (let [a, b, w, d] of solid) {
    if ((a === 50 && b === -65) || (a === -87 && d > 25)) continue;
    c.fillStyle = "#ad7151";
    c.fillRect(a - w, b - d, w * 2, d * 2);
  }
  c.fillStyle = "#ffe58d";
  for (const g of parked) {
    const u = g.position.x,
      v = g.position.z;
    c.fillStyle = fleet[g.userData.model].bike ? "#3a4C59" : "#db4836";
    c.fillRect(u - 1.65, v - 1.65, 3.3, 3.3);
  }
  for (let d of villageTraffic.drivers) {
    c.fillStyle = "#243337";
    c.beginPath();
    c.arc(d.vehicle.position.x, d.vehicle.position.z, 1.5, 0, pi * 2);
    c.fill();
  }
  for (let [a, b] of [...destinations, ...additions.map((a) => a.slice(5))]) {
    c.fillStyle = "#f7faf6";
    c.fillRect(a - 2.7, b - 2.7, 5.4, 5.4);
  }
  stops.forEach(([a, b], i) => {
    c.beginPath();
    c.arc(a, b, 4, 0, 7);
    c.fillStyle = done.has(i) ? "#ffffff" : "#ffb419";
    c.fill();
    c.strokeStyle = "#583920";
    c.lineWidth = 1;
    c.stroke();
  });
  for (let { state: s } of remotes.values()) {
    c.beginPath();
    c.arc(s.x, s.z, 3.4, 0, pi * 2);
    c.fillStyle = "#52edff";
    c.fill();
    c.strokeStyle = "#153331";
    c.lineWidth = 1;
    c.stroke();
  }
  challenges.paint(c, x, z);
  if (checkpoint >= 0) {
    c.beginPath();
    c.moveTo(x, z);
    c.lineTo(marker.position.x, marker.position.z);
    c.strokeStyle = "#ffe250";
    c.lineWidth = 2;
    c.stroke();
    c.beginPath();
    c.arc(marker.position.x, marker.position.z, 6, 0, 2 * pi);
    c.fillStyle = "#ff9932";
    c.fill();
    c.strokeStyle = "white";
    c.stroke();
  }
  if (!drive) {
    c.fillStyle = "#ec6946";
    c.fillRect(car.position.x - 2, car.position.z - 2, 4, 4);
  }
  c.restore();
  c.beginPath();
  c.moveTo(160, 141);
  c.lineTo(147, 176);
  c.lineTo(160, 170);
  c.lineTo(173, 176);
  c.closePath();
  c.fillStyle = "#172f31";
  c.fill();
}
import { online } from "./online.js";
let height = 0,
  velocity = 0,
  punch = 0,
  attack = -1,
  hint = "",
  health = 3,
  hits = 0,
  counter = 0,
  round = 0,
  fruit = 0;
const coach = person(0x3d4bbe);
coach.position.set(17, 0.18, 15.55);
const mangoes = Array.from({ length: 8 }, (_, i) => {
  let p = new T.Group();
  scene.add(p);
  ball(0xffad14, 0, 0, 0, 0.58, 0.76, 0.54, 0, 0, 0.36, p);
  ball(0x388a2e, 0.2, 0.39, 0, 0.45, 0.14, 0.25, 0, 0, 0.6, p);
  p.position.set(-60 + sin(i * 2.4) * 7, 1, 24 - i * 2.2);
  return p;
});
let armed = false,
  shots = 0,
  points = 0,
  ammo = 12,
  reloadAt = 0,
  lastFire = -1,
  lastHit = -1,
  roundStart = 0,
  best = 0;
const targets = [],
  effects = [],
  marks = [];
function blaster(parent) {
  let gun = new T.Group();
  parent.add(gun);
  gun.position.set(0.32, 1.31, -0.64);
  box(0x22323c, 0, -0.035, -0.14, 0.18, 0.19, 0.66, 0, 0, 0, gun);
  box(0xfe7835, 0, 0.012, -0.26, 0.185, 0.146, 0.45, 0, 0, 0, gun);
  cyl(iron, 0, 0, -0.6, 0.105, 0.43, 0.105, pi / 2, 0, 0, gun);
  cyl(0xffab15, 0, 0, -0.81, 0.124, 0.1, 0.124, pi / 2, 0, 0, gun);
  cyl(iron, 0, 0.144, -0.22, 0.085, 0.27, 0.085, 0, 0, 0, gun);
  ball(0x1b333c, 0, 0.27, -0.22, 0.27, 0.22, 0.41, 0, 0, 0, gun);
  box(0x00cfad, 0, 0.29, -0.22, 0.269, 0.055, 0.25, 0, 0, 0, gun);
  gun.visible = false;
  parent.weapon = gun;
}
blaster(hero);
for (let j = 0; j < 5; j++) {
  let p = new T.Group();
  scene.add(p);
  p.position.set(60 + (j - 2) * 3.1, 2.28, 48);
  for (let i = 0; i < 5; i++)
    cyl(
      i % 2 ? cream : 0xd93829,
      0,
      0,
      0.025 * i,
      2.14 - i * 0.423,
      0.05,
      2.14 - i * 0.423,
      pi / 2,
      0,
      0,
      p,
    );
  targets.push(p);
}
function arm(value) {
  if (value && (railPass || challenges.fishing)) return;
  if (value) stand(true);
  if (drive || riding || pendingRide) {
    if (value) say("Step out of the car first");
    value = false;
  }
  armed = value;
  hero.weapon.visible = value;
  $("reticle").hidden = $("ammo").hidden = $("reload").hidden = !value;
  $("gun").textContent = value ? "Holster" : "Paint gun";
  $("hit").textContent = value ? "Fire" : "Punch";
  if (value) {
    pitch = 0.09;
    say("Aim with drag • Fire with F or tap the view");
  } else pitch = 0.26;
}
function reload() {
  if (armed && ammo < 12 && !reloadAt) reloadAt = t + 1.15;
}
function splat(from, to, local) {
  let line = new T.Line(
    new T.BufferGeometry().setFromPoints([from, to]),
    new T.LineBasicMaterial({ color: 0x79ffed, transparent: true }),
  );
  scene.add(line);
  effects.push({ line, death: t + 0.14 });
  if (local && from.distanceTo(to) < 53) {
    let m = new T.Mesh(
      geo[2],
      new T.MeshBasicMaterial({
        color: [0xff4c83, 0x14e4c2, 0xffbe28][shots % 3],
      }),
    );
    m.scale.setScalar(0.27);
    m.position.copy(to);
    scene.add(m);
    marks.push(m);
    if (marks.length > 30) {
      let old = marks.shift();
      scene.remove(old);
      old.material.dispose();
    }
  }
}
function fire() {
  if (!armed || reloadAt || t - lastFire < 0.19) return;
  if (!ammo) {
    reload();
    return;
  }
  begin();
  lastFire = t;
  shots++;
  ammo--;
  let ray = new T.Raycaster();
  ray.setFromCamera({ x: 0, y: 0 }, camera);
  let from = hero.weapon.localToWorld(new V(0, 0, -0.87)),
    limit = ray.ray.origin.distanceTo(from) + 54;
  const point = new V(),
    obstacle = new T.Box3();
  for (let [a, b, w, d] of solid) {
    obstacle.min.set(a - w, 0, b - d);
    obstacle.max.set(a + w, 5, b + d);
    if (ray.ray.intersectBox(obstacle, point))
      limit = Math.min(limit, point.distanceTo(ray.ray.origin));
  }
  if (ray.ray.direction.y < 0)
    limit = Math.min(limit, (ray.ray.origin.y - 0.11) / -ray.ray.direction.y);
  let result = ray.intersectObjects(
    targets.filter((m) => m.visible),
    true,
  )[0];
  if (result && result.distance < limit) {
    let target = result.object.parent;
    if (targets.every((o) => o.visible)) roundStart = t;
    let value = result.point.distanceTo(target.position) < 0.39 ? 30 : 10;
    points += value;
    target.visible = false;
    lastHit = t;
    limit = result.distance;
    say(value === 30 ? "Bullseye  +30" : "Target hit  +10");
    if (targets.every((o) => !o.visible)) {
      let elapsed = +(t - roundStart).toFixed(1);
      best = best ? Math.min(best, elapsed) : elapsed;
      say("All five • " + elapsed + "s • Best " + best + "s");
    }
  }
  splat(from, ray.ray.at(limit, new V()), true);
  if (!ammo) reload();
}
function weapons() {
  if (reloadAt && t >= reloadAt) {
    ammo = 12;
    reloadAt = 0;
  }
  if (armed) {
    hero.punch(0.95);
    hero.weapon.rotation.x = -(pitch - 0.04) + Math.max(0, 0.16 - t + lastFire);
    $("ammo").textContent =
      (reloadAt ? "Reloading…" : ammo + " / 12") + "   ·   " + points + " pts";
    $("reticle").classList.toggle("on", t - lastHit < 0.28);
  }
  if (t - lastHit > 2 && targets.every((o) => !o.visible)) {
    targets.forEach((o) => (o.visible = true));
    for (let m of marks) {
      scene.remove(m);
      m.material.dispose();
    }
    marks.length = 0;
  }
  for (let i = effects.length - 1; i >= 0; i--) {
    let { line, death } = effects[i];
    line.material.opacity = (death - t) / 0.14;
    if (t > death) {
      scene.remove(line);
      line.geometry.dispose();
      line.material.dispose();
      effects.splice(i, 1);
    }
  }
}
$("gun").onclick = () => arm(!armed);
$("reload").onclick = reload;

function jump() {
  if (railPass || challenges.fishing) return;
  begin();
  if (!drive && !riding && !pendingRide && !height) {
    stand(true);
    velocity = 7;
  }
}
function strike() {
  if (railPass || challenges.fishing) return;
  begin();
  if (drive || riding || pendingRide || t - attack < 0.44) return;
  stand(true);
  attack = t;
  if (
    t >= round &&
    hypot(x - 17, z - 15.55) < 2.25 &&
    sin(yaw) * (17 - x) - cos(yaw) * (15.55 - z) > 0.12
  ) {
    hits++;
    if (hits >= 5) {
      say("शाबाश पहलवान! पाँचों दाँव सही लगलें!");
      round = t + 5;
      health = 3;
      hits = 0;
      counter = 0;
    }
  }
}
$("jump").onclick = jump;
$("hit").onclick = () => (armed ? fire() : strike());
function updateActivities(dt) {
  velocity -= 18 * dt;
  height = Math.max(0, height + velocity * dt);
  if (!height) velocity = 0;
  punch = Math.max(0, 1 - Math.abs(t - attack - 0.16) * 6);
  starlight.visible = night;
  starlight.position.set(x, 0, z);
  hint = "";
  coach.rotation.y = Math.atan2(17 - x, 15.55 - z);
  coach.walk(0);
  coach.rotation.z = round > t ? 0.5 : 0;
  if (!drive && !riding && hypot(x - 17, z - 15.55) < 4.8 && round < t) {
    counter += dt;
    hint =
      "का हो पहलवान!  " +
      hits +
      "/5 दाँव • " +
      health +
      " जान • " +
      (counter > 1.38 ? "अब कूदो!" : "सामने आके दाँव लगावऽ!");
    coach.punch(counter > 1.75 ? 1 : 0.34);
    if (counter > 2) {
      counter = 0;
      if (height < 0.45 && hypot(x - 17, z - 15.55) < 2.6 && !--health) {
        say("का हो पहलवान, एक बार और आज़माओ!");
        hits = 0;
        health = 3;
        round = t + 4;
      }
    }
  }
  mangoes.forEach((m, i) => {
    m.position.y = 1 + 0.14 * sin(t * 3 + i);
    m.rotation.y = t * 2;
    if (
      m.visible &&
      !drive &&
      !riding &&
      hypot(x - m.position.x, z - m.position.z) < 1.65
    ) {
      m.visible = false;
      fruit++;
      snacks.earn();
      bag.addMango();
      say(
        fruit === 8
          ? "Basket full! All eight mangoes collected."
          : "Mangoes • " + fruit + " / 8",
      );
    }
  });
  if (hypot(x + 60, z - 22) < 19)
    hint = "Collect golden mangoes • " + fruit + " / 8";
  for (let { body, vehicle, tag, meal, state: s } of remotes.values()) {
    resetGesture(body);
    body.rotation.z = 0.41 * (s.hurt || 0);
    if (
      s.riding ||
      s.train ||
      (s.sprint && !s.drive && hypot(x - s.x, z - s.z) < 0.73)
    ) {
      tag.visible = false;
      body.visible = false;
      vehicle.visible = false;
      ridePose(body, vehicle, false);
      sitPose(body, 0);
      meal.present(null);
      continue;
    }
    tag.visible = true;
    body.visible = !s.drive || !!fleet[s.model]?.bike;
    vehicle.visible = !!s.drive;
    if (s.drive) roll(vehicle, s.speed || 0, s.steer || 0, dt, s.braking);
    let p = s.drive ? vehicle : body;
    p.position.lerp(
      new V(s.x, 0.09 + s.height - 0.67 * (s.sit || 0), s.z),
      Math.min(1, dt * 15),
    );
    p.rotation.y = -s.yaw;
    body.walk(s.walk ? sin(t * 11) * 0.55 : 0);
    body.punch(s.armed ? 0.95 : +s.punch || 0);
    body.weapon.visible = s.armed;
    body.weapon.rotation.x = -s.aim;
    ridePose(body, vehicle, s.drive);
    sitPose(body, s.drive ? 0 : s.sit || 0);
    meal.present(s.drive ? null : s.meal);
    if (!s.drive && !s.walk && !s.armed && !s.meal && !s.sit)
      pose(body, s.gesture);
    tag.position.copy(p.position);
    tag.position.y += s.drive ? 3.07 : s.gesture ? 3.21 : 2.5;
  }
}
const remotes = new Map();
function remove(id) {
  let r = remotes.get(id);
  scene.remove(r.body, r.vehicle, r.tag);
  for (let o of r.vehicle.children) if (o.name === "tail") o.material.dispose();
  r.tag.material.map.dispose();
  r.body.bubble?.material.map.dispose();
  r.tag.material.dispose();
  r.body.traverse((o) => o.material?.dispose());
  remotes.delete(id);
}
function receive(players, owner, self, idLocal) {
  villageTraffic.sync(owner?.drivers);
  if (owner) {
    hour = owner.hour;
    if (!remotes.size && hypot(owner.x - x, owner.z - z) < 1.5) {
      const spots = [
        [-1.55, 1.5],
        [1.6, 1.5],
        [-1.55, 3.5],
        [1.6, 3.5],
        [0, 5],
        [-2, 5.7],
        [2, 5.7],
      ];
      let [dx, dz] =
        spots.find(([dx, dz]) =>
          [...players.values()].every(
            (p) => hypot(p.x - x - dx, p.z - z - dz) > 1,
          ),
        ) || spots[0];
      if (!drive && hypot(x, z - 5) < 2) {
        x += dx;
        z += dz;
      }
    }
  }
  for (let id of remotes.keys()) if (!players.has(id)) remove(id);
  for (let [id, s] of players) {
    if (!remotes.has(id)) {
      let body = person(s.color),
        vehicle = new T.Group(),
        c = document.createElement("canvas");
      c.width = 384;
      c.height = 64;
      let tex = new T.CanvasTexture(c);
      tex.colorSpace = T.SRGBColorSpace;
      let tag = new T.Sprite(new T.SpriteMaterial({ map: tex }));
      tag.scale.set(2.7, 0.45, 1);
      blaster(body);
      scene.add(tag, vehicle);
      body.position.set(s.x, 0.09, s.z);
      remotes.set(id, { body, vehicle, tag, c, meal: refreshments(body) });
    }
    let r = remotes.get(id);
    if (r.state?.name !== s.name || r.state?.score !== s.score) {
      let g = r.c.getContext("2d");
      g.fillStyle = "#153635";
      g.fillRect(0, 0, 384, 64);
      g.fillStyle = "#ffe4a4";
      g.font = "bold 36px Arial";
      g.textAlign = "center";
      g.fillText(s.name + " · " + s.score, 192, 45, 370);
      r.tag.material.map.needsUpdate = true;
    }
    if (r.state && s.shot !== r.state.shot && s.armed) {
      let from = new V(s.x, 1.42 + s.height, s.z);
      splat(
        from,
        from
          .clone()
          .addScaledVector(new V(sin(s.yaw), -s.aim, -cos(s.yaw)), 19),
        false,
      );
    }
    if (s.drive && r.vehicle.userData.model !== (s.model || 0))
      mount(r.vehicle, s.model || 0);
    if (s.drive && !r.state?.drive) r.vehicle.position.set(s.x, 0.09, s.z);
    if (
      s.drive &&
      r.state &&
      s.impactCount !== r.state.impactCount &&
      s.impact
    ) {
      let hit = s.impact;
      struck(s);
      fx.burst(hit.x, hit.z, hit.kind, hit.n, false);
    }
    dress(r.body, s.style, s.color);
    r.state = s;
  }
  seatsChanged(self, idLocal);
  challenges.room();
}
let gesture = null;
const moves = actions({
  clear: clearControls,
  notify: say,
  start(id) {
    if (id < 0) {
      gesture = null;
      return;
    }
    if (drive || riding || pendingRide || height || snacks.phase(t)) {
      say("Stand on foot with empty hands to emote");
      return;
    }
    stand(true);
    if (armed) arm(false);
    gesture = [id, 0];
    avatarYaw = yaw + pi;
  },
});
const socialUI = social({
  faceScreen() {
    yaw = avatarYaw = Math.atan2(105 - x, z - 7.13);
    pitch = 0.03;
    arrivalFocus = 1.8;
  },

  clear: clearControls,
  bg,
  play,
  notify: say,
  quiet: () => fx.update(0, false, 0, variant),
});
const challenges = villageGames({
  scene,
  hero,
  remotes,
  travel,
  clearControls,
  earn: snacks.earn,
  say,
});
function connectGame() {
  begin();
  online(
    () => ({
      x,
      z,
      yaw: drive ? yaw : avatarYaw,
      model: variant,
      speed: motion.v,
      drivers: villageTraffic.snapshot(),
      request: pendingRide,
      ticket,
      trip,
      hurt: Math.min(1, stumble * 1.65),
      sit: sitAmount,
      meal: snacks.phase(t),
      gesture,
      steer: motion.steer,
      braking: motion.brake,
      impactCount,
      impact: latestImpact,
      height: height + (drive ? 0 : floorAt(x, z)),
      hour,
      score: done.size,
      games: challenges.scores,
      sprint: challenges.sprint(),
      train: !!railPass,
      armed,
      shot: shots,
      aim: pitch,
      points,
      drive,
      punch,
      walk: walking,
      name: profile.name,
      style: hero.look,
      color: hero.children[0].material.color.getHex(),
    }),
    receive,
    () => {
      villageTraffic.sync(null);
      disembark();
      myId = "";
      occupancy = 1;
      for (let id of remotes.keys()) remove(id);
      challenges.room();
    },
    say,
    { channel: socialUI.channel },
  );
}
const profile = setupProfile({
  person,
  renderer,
  hero,
  enter: connectGame,
  clear: clearControls,
  quiet: () => fx.update(0, false, 0, variant),
});
let last = 0,
  firstPaint = true;
function frame(now) {
  let dt = Math.min(0.07, (now - last) / 1000);
  last = now;
  requestAnimationFrame(frame);
  if (profile.active) {
    socialUI.leaveScreen();
    profile.draw(dt);
    if (firstPaint) {
      firstPaint = false;
      globalThis.villageLaunch?.ready();
    }
    return;
  }
  if (garage.open) {
    socialUI.leaveScreen();
    renderGarage(dt);
    return;
  }
  if (
    panel.open ||
    challenges.busy ||
    bag.panel.open ||
    $("lobby").open ||
    moves.open ||
    socialUI.busy
  ) {
    clearControls();
    fx.update(0, false, 0, variant);
    return;
  }
  t += dt;
  trainTime = Date.now() / 1000;
  const wasWaiting = trainStatus.waiting;
  trainStatus = railStep(trainTime, x, z, hd);
  if (
    wasWaiting &&
    !trainStatus.waiting &&
    trainStatus.seconds > 39 &&
    hypot(x - 72, z - 118) < 44
  )
    fx.horn(false, true);
  if (!riding && pendingRide && t - sentAt > 3) {
    pendingRide = null;
    say("No response from the driver");
  }
  if (riding && !remotes.get(riding)?.state.drive) disembark("Ride ended");
  stumble = Math.max(0, stumble - dt);
  hour = (hour + dt / 25) % 24;
  let day = T.MathUtils.smoothstep(sin(((hour - 6) * pi) / 12), -0.18, 0.23);
  night = day < 0.5;
  sky.material.uniforms.day.value = day;
  ambient.intensity = 0.42 + day * 1.36;
  sun.intensity = 0.16 + day * 2.18;
  scene.fog.color.set(0x233357).lerp(new T.Color(0xffebc9), day);
  light.intensity = (1 - day) * 68;
  light.position.set(x, 4, z - 2);
  let turn = (keys.d || keys.arrowright || 0) - (keys.a || keys.arrowleft || 0),
    f = (keys.w || keys.arrowup || 0) - (keys.s || keys.arrowdown || 0);
  const mx = moveStick.x,
    my = moveStick.y;
  if (viewStick.x || viewStick.y)
    look(viewStick.x * dt * (armed ? 1.35 : 2.45), -viewStick.y * dt * 0.88);
  walking = false;
  const streetBlocks = traffic(false);
  streetBlocks.push(footprint(car));
  if (!drive && !riding) streetBlocks.push([x, z, 0.32, 0.32, "soft"]);
  villageTraffic.step(dt, streetBlocks);
  // Skip the detailed traffic meshes beyond the fog. Simulate them everywhere.
  const range = hd ? 104 : 64;
  for (const { u, v, mesh } of scenery)
    mesh.visible = hypot(u - x, v - z) < (hd ? 184 : 137);
  for (const grass of grasses)
    grass.visible =
      hd &&
      hypot(grass.userData.grass[0] - x, grass.userData.grass[1] - z) < 64;

  for (let g of parked)
    g.visible = hypot(x - g.position.x, z - g.position.z) < range;
  car.visible = true;
  for (const { vehicle, rider } of villageTraffic.drivers) {
    vehicle.visible =
      hypot(x - vehicle.position.x, z - vehicle.position.z) < range;
    if (rider) rider.visible = vehicle.visible;
  }
  if (seated && hypot(mx, f + my) > 0.05) stand();
  sitAmount = T.MathUtils.clamp(
    sitAmount + (seated ? 1 : -1) * dt * 2.66,
    0,
    1,
  );
  if (riding) {
    const v = remotes.get(riding).vehicle;
    x = v.position.x;
    z = v.position.z;
    yaw = avatarYaw = -v.rotation.y;
    lookAngle += turn * dt * 1.94;
  } else if (railPass) {
    if (trainTime >= railPass.exit || trainStatus.lead < 74) leaveTrain(true);
    else {
      x = trainStatus.lead - 18.35;
      z = 118.3;
      yaw = avatarYaw = pi / 2;
    }
  } else if (
    pendingRide ||
    challenges.fishing ||
    challenges.waiting ||
    stumble > 0.24
  ) {
    walking = false;
  } else if (drive) {
    let steer = T.MathUtils.clamp(turn + mx, -1, 1),
      gas = T.MathUtils.clamp(f + my, -1, 1);
    let next = motion.step(
      x,
      z,
      yaw,
      variant,
      steer,
      gas,
      brakeHeld || !!keys[" "],
      dt,
      obstacles,
      traffic(),
      crash,
    );
    x = next.x;
    z = next.z;
    yaw = next.yaw;
    lookHold -= dt;
    if (
      lookHold <= 0 &&
      !drag &&
      viewStick.id === null &&
      Math.abs(motion.v) > 0.12
    )
      lookAngle =
        Math.atan2(sin(lookAngle), cos(lookAngle)) * Math.exp(-4 * dt);
    roll(car, motion.v, motion.steer, dt, motion.brake || motion.delay > 0);
    car.rotation.order = "YXZ";
    car.rotation.z =
      (0.043 * motion.steer * motion.v) / fleet[variant].top +
      0.04 * motion.shock * sin(t * 54);
    car.rotation.x =
      motion.shock * 0.091 * sin(t * 47) + (motion.brake ? 0.032 : 0);
    updateDash();
  } else {
    yaw += turn * dt * 2.15;
    let forward = f + my,
      amount = hypot(mx, forward),
      speed =
        (4 * (keys.shift || run ? (snacks.boost(t) ? 2.04 : 1.7) : 1) * dt) /
        Math.max(1, amount);
    let a = x + (sin(yaw) * forward + cos(yaw) * mx) * speed,
      b = z + (-cos(yaw) * forward + sin(yaw) * mx) * speed;
    if (amount > 0.03 && sitAmount === 0) {
      walking = true;
      // A sprint tick may cross two narrow railway steps.
      const rides = [
        car,
        ...parked,
        ...villageTraffic.drivers.map((d) => d.vehicle),
      ].map(footprint);
      const canWalk = (u, v) =>
        absBound(u, v) &&
        !trackBlocked(u, v) &&
        Math.abs(floorAt(u, v) - floorAt(x, z)) < (v >= 109 ? 0.41 : 0.37) &&
        !solid.some((rect) => contains(rect, u, v, 0.243)) &&
        !rides.some((rect) => contains(rect, u, v, 0.19));
      if (canWalk(a, z)) x = a;
      if (canWalk(x, b)) z = b;
    }
    if (!seated && (!gesture || walking))
      avatarYaw =
        yaw +
        (!armed && moveStick.id !== null && amount > 0.05
          ? Math.atan2(mx, forward)
          : 0);
  }
  carLights();
  fx.update(dt, drive, motion.v, variant);
  resetGesture(hero);
  let p = drive ? car : hero;
  updateActivities(dt);
  if (riding) {
    const v = remotes.get(riding).vehicle;
    x = v.position.x;
    z = v.position.z;
    yaw = avatarYaw = -v.rotation.y;
  }
  const floor = drive || riding ? 0 : floorAt(x, z);
  p.position.set(x, 0.09 + height + floor - 0.67 * sitAmount, z);
  p.rotation.y = drive ? -yaw : -avatarYaw;
  hero.rotation.z = stumble * 0.78;
  hero.walk(walking ? sin(t * 11) * 0.58 : 0);
  hero.punch(punch);
  sitPose(hero, sitAmount);
  hero.limbs[3].rotation.y = 0;
  snacks.update(t, drive || !!riding || armed || !!punch);
  sellers.forEach((seller, i) => {
    const d = hypot(x - seller.position.x, z - seller.position.z);
    seller.visible = d < range;
    seller.rotation.y =
      d < 5
        ? Math.PI +
          Math.atan2(
            x - seller.position.x,
            Math.max(0.5, z - seller.position.z),
          )
        : pi;
    seller.limbs[3].rotation.x = 0.79 + 0.24 * sin(t * 2.75 + i * 2);
    seller.limbs[1].rotation.x = 1.13 + 0.13 * cos(t * 2.45 + i * 2);
  });
  if (gesture) {
    gesture[1] += dt;
    if (
      walking ||
      punch ||
      height ||
      seated ||
      drive ||
      armed ||
      snacks.phase(t) ||
      gesture[1] >= steps[gesture[0]][2]
    )
      gesture = null;
    else pose(hero, gesture);
  }
  ridePose(hero, car, drive);
  passengerModels();
  weapons();
  air(t, day, hd);
  partyLights(t, x, z, socialUI.track);
  west.lamp.userData.dargah.visible =
    Math.abs(x + 20.5) < 19 && Math.abs(z - 2) < 17;
  west.lamp.visible = Math.abs(x + 109) < 25 && Math.abs(z + 46) < 25;
  if (Math.abs(x + 87) < (hd ? 88 : 60)) west.flow(t);
  villagers.forEach((p, i) => {
    p.visible = hypot(x - p.position.x, z - p.position.z) < range;
    p.position.z = stops[i][1] + sin(t * 0.8 + i) * 1.65;
    p.walk(0.24 * sin(t * 5));
    p.rotation.y = Math.atan2(p.position.x - x, p.position.z - z);
  });
  near = stops.findIndex(([a, b]) => hypot(a - x, b - z) < 6);
  const view = yaw + (drive || riding ? lookAngle : 0);
  let dist =
    drive || riding ? (camera.aspect < 0.7 ? 8.8 : 7.65) : armed ? 3.4 : 5.3;
  if (x < -99 && !drive && !armed) dist += arrivalFocus * 0.85;
  for (let i = 0.6; i < dist; i += 0.2)
    if (
      solid.some(
        ([a, b, w, d, kind]) =>
          kind !== "water" &&
          kind !== "metal" &&
          Math.abs(x - i * sin(view) - a) < w + 0.12 &&
          Math.abs(z + i * cos(view) - b) < d + 0.12,
      )
    ) {
      dist = i;
      break;
    }
  camera.position.set(
    x - dist * sin(view),
    (drive || riding ? 2.04 : 1.55) +
      floor +
      height * 0.65 +
      pitch * dist +
      (drive || riding ? Math.max(0, 4 - dist) * 0.78 : 0),
    z + dist * cos(view),
  );
  const inside =
    !drive &&
    ((x < -4.6 &&
      x > -13.1 &&
      (Math.abs(z - 6) < 4.2 || Math.abs(z - 97) < 4.2)) ||
      (Math.abs(x + 20.5) < 5.43 && Math.abs(z - 2) < 5.6) ||
      floor > 1.2 ||
      (z >= 92 && z < 107 && x >= 29 && x <= 89) ||
      (Math.abs(x + 64) < 12 && z < -37 && z > -54) ||
      (Math.abs(x + 109) < 8.2 && z < -37.5 && z > -53.3));
  // A third-person camera should not end up inside a passing coach.
  if (z > 106 && z < 140 && floor < 1 && !drive) {
    camera.position.z =
      z < 123
        ? Math.min(115.9, camera.position.z)
        : Math.max(130.1, camera.position.z);
  }
  if (inside) camera.position.y = Math.min(camera.position.y, 3.14 + floor);
  if (sitAmount) camera.position.y -= 0.34 * sitAmount;
  if (walking || turn || armed) arrivalFocus *= Math.exp(-dt * 5.5);
  if (arrivalFocus < 0.001) arrivalFocus = 0;
  camera.lookAt(
    x + sin(view) * (2 - 2 * sitAmount),
    arrivalFocus + floor + 1.28 + height * 0.65 - 0.58 * sitAmount,
    z - cos(view) * (2 - 2 * sitAmount),
  );
  if (
    drive &&
    motion.shock &&
    !globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  ) {
    camera.position.x += sin(t * 141) * 0.138 * motion.shock;
    camera.position.y += cos(t * 104) * 0.13 * motion.shock;
  }
  if (armed) {
    camera.position.set(
      x - dist * sin(yaw) + 0.67 * cos(yaw),
      floor +
        Math.max(
          0.4,
          Math.min(inside ? 3.14 : 12, 1.69 + height + pitch * dist),
        ),
      z + dist * cos(yaw) + 0.67 * sin(yaw),
    );
    camera.lookAt(
      x + sin(yaw) * 12,
      floor + 1.69 + height - 12 * pitch,
      z - cos(yaw) * 12,
    );
  }
  // Keep the viewing angle clear of the avatar, including on short phone screens.
  if (socialUI.watching && !drive && !armed) {
    camera.position.y += 1.74;
    camera.lookAt(
      x + sin(view) * 2,
      3.86 + height - pitch * 6,
      z - cos(view) * 2,
    );
  }
  // Keep the view inside the covered stairs as the floor rises under the
  // player. Looking out from the deck also clears the beams behind them.
  const onBridge =
    !drive &&
    !riding &&
    !railPass &&
    x >= 29.2 &&
    x < 46.7 &&
    ((x <= 32.8 && z >= 109.2 && z <= 136.8) ||
      Math.abs(z - 111) <= 1.8 ||
      Math.abs(z - 135) <= 1.8);
  if (!drive && !riding) hero.visible = !railPass && !onBridge;
  if (onBridge) {
    const eye = floor + 1.78 + Math.min(height, 0.68) - sitAmount * 0.63;
    const slope = x > 32.8 && x < 45.4 ? -0.49 * sin(view) : 0;
    camera.position.set(x, eye, z);
    camera.lookAt(x + sin(view), eye + slope + 0.085 - pitch, z - cos(view));
  }
  if (railPass) {
    camera.position.set(x - 7.5, 4.19, 124.64);
    camera.lookAt(x + 4.1, 2.46, 118.3);
  } else if (challenges.fishing) {
    camera.position.set(87.09, 3.56, 7.23);
    camera.lookAt(85.67, 1, 2.42);
  }
  sky.position.copy(camera.position);
  sun.position.set(x - 39, 31 + day * 10, z - 22);
  sun.target.position.set(x, 0, z);
  $("clock").textContent =
    (night ? "☾ " : "☀ ") +
    String(Math.floor(hour)).padStart(2, "0") +
    ":" +
    String(Math.floor(hour * 60) % 60).padStart(2, "0");
  $("goal").textContent =
    done.size === 7
      ? "All seven memories found"
      : "✦  Summer memories   " + done.size + " / 7";
  const stall = closestStall(x, z);
  const vehicle = nearestRide([car, ...parked], x, z);
  const workshop = atGarage(x, z);
  $("act").textContent = drive
    ? fleet[variant].bike
      ? "Dismount"
      : "Exit car"
    : atStage(x, z) && !vehicle
      ? "Screen"
      : stall >= 0
        ? stalls[stall].action
        : workshop
          ? "Browse"
          : vehicle
            ? fleet[vehicle.userData.model].bike
              ? "Ride"
              : "Drive"
            : near < 0
              ? "Travel"
              : "बात · " + stops[near][3];
  $("tip").textContent =
    t < until
      ? line
      : touchMode()
        ? "Left stick moves · Right stick looks"
        : "W S Move  ·  A D Turn  ·  Drag to look  ·  M Map";
  if (t > until && hint) $("tip").textContent = hint;
  if (armed && t > until)
    $("tip").textContent = touchMode()
      ? "Drag to aim · Tap to fire"
      : "Drag to aim · Tap or F to fire · R to reload";
  if (!drive && !armed && t >= until) {
    const ui = $("tip");
    if (seated) ui.textContent = "Seated · Look around or open Food";
    else if (atStage(x, z) && !vehicle)
      ui.textContent = "Party Square · Choose a song or video";
    else if (stall >= 0)
      ui.textContent =
        stalls[stall].host +
        " • " +
        stalls[stall].name +
        (stall === 0 ? " · Wallet ₹" + snacks.balance() : "");
    else if (workshop) ui.textContent = "Hero Garage • Browse all 11 models";
    else if (vehicle)
      ui.textContent =
        fleet[vehicle.userData.model].name +
        " • " +
        fleet[vehicle.userData.model].type;
    else if (Math.abs(x) < 9 && z < -20 && z > -35)
      ui.textContent = "Hero Garage • Walk up either side staircase";
  }
  if (drive && t > until)
    $("tip").textContent =
      motion.damage >= 50
        ? "Low condition · Select a vehicle in Garage to repair"
        : touchMode()
          ? "Left stick drives · Right stick looks"
          : "W S Drive · A D Steer · Space Brake · V Garage";
  const ride = candidate();
  if (ride || pendingRide || riding) {
    $("act").textContent = riding
      ? "Exit"
      : pendingRide
        ? "Cancel"
        : ride.full
          ? "Full"
          : "Join ride";
    if (t > until)
      $("tip").textContent = riding
        ? "Passenger · Drag to look · Exit to get out"
        : pendingRide
          ? "Waiting for a seat"
          : ride.s.name +
            " · " +
            (ride.s.occupancy || 1) +
            "/" +
            seatLimit(ride.s.model) +
            " seats";
  }
  riderHud();
  lap();
  if (railPass) {
    $("act").textContent = "Exit";
    $("tip").textContent = trainStatus.waiting
      ? "All aboard · Leaving in " + Math.ceil(trainStatus.seconds) + " s"
      : "Kiriharapur Local · Enjoy the ride";
  } else if (atPlatform()) {
    const ready = doorsOpen(trainStatus);
    $("act").textContent = ready ? "Board" : "Train";
    if (ready || t >= until)
      $("tip").textContent = ready
        ? "Board now · Leaves in " + Math.ceil(trainStatus.seconds) + " s"
        : trainStatus.waiting
          ? "Platform 1 · Stand clear of the doors"
          : "Platform 1 · Local in " + Math.ceil(trainStatus.seconds) + " s";
  } else if (
    !drive &&
    !riding &&
    !pendingRide &&
    hypot(x - 85.5, z - 6) < 3.5
  ) {
    $("act").textContent = "Games";
    if (t >= until) $("tip").textContent = "Canal Bridge · Open Games to fish";
  } else if (
    t >= until &&
    !drive &&
    !riding &&
    !armed &&
    near < 0 &&
    !hint &&
    !vehicle &&
    !workshop &&
    !seated &&
    hypot(x - 55, z - 86) < 15
  ) {
    $("tip").textContent = "Ticket hall ahead · Try Parcel Express in Games";
  }
  if (
    t < 10 &&
    t > until &&
    !drive &&
    !riding &&
    !armed &&
    !walking &&
    hypot(x, z - 5) < 1.2
  ) {
    $("tip").textContent = touchMode()
      ? "Tap the trophy to race, deliver parcels or fish"
      : "K · Village games     M · Visit the railway station";
  }
  challenges.frame(dt, x, z, yaw);
  map();
  renderer.render(scene, camera);
  socialUI.project(camera, atStage(x, z));
}
requestAnimationFrame(frame);
