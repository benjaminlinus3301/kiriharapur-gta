import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { villageAir } from "./atmosphere.js";
import { district, destinations } from "./district.js";
const trees = [];
let hd = true;
import * as T from "three";
const $ = (id) => document.getElementById(id),
  scene = new T.Scene(),
  camera = new T.PerspectiveCamera(60, 1, 0.08, 350),
  renderer = new T.WebGLRenderer({ antialias: innerWidth > 700 });
const canvas = renderer.domElement;
canvas.id = "world";
document.body.append(canvas);
function resize() {
  renderer.setPixelRatio(Math.min(devicePixelRatio, hd ? 2 : 1));
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
}
resize();
$("quality").onclick = () => {
  hd = !hd;
  $("quality").textContent = hd ? "HD" : "Lite";
  renderer.shadowMap.enabled = hd;
  resize();
};
onresize = resize;
const V = T.Vector3,
  pi = Math.PI,
  { sin, cos, hypot } = Math;
scene.background = new T.Color("#ffebbc");
scene.fog = new T.FogExp2(0xffe3b7, 0.013);
let sun = new T.DirectionalLight(0xffe2b0, 2.3),
  ambient = new T.HemisphereLight(0xfffaff, 0xf0bf9a, 1.7);
scene.add(sun, sun.target, ambient);
renderer.shadowMap.enabled = true;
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
sun.shadow.mapSize.set(2048, 2048);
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
      (z === -21 && x === 9) ||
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
  scene.add(wall);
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
      for (let f = 0; f < 4; f++)
        b(0x255e57, j * 0.34, 0.4 + f * 0.51, 4.16, 0.56, 0.39, 0.04);
      b(0xf0b257, j * 0.1, 1.17, 4.21, 0.05, 0.24, 0.08);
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
  solid.push([x, z, 4.2, 4.2]);
  b(c, 0, h / 2, 0, 8, h, 8);
  b(0x906953, 0, 0.24, 0, 8.1, 0.48, 8.1);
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
  b(0x583f32, 0, 1.23, 4.03, 1.65, 2.46, 0.12);
  b(teal, 0, 1.18, 4.11, 1.39, 2.36, 0.07);
  b(cream, 0, 0.13, 4.33, 2.5, 0.26, 0.72);
  if (name) sign(name, X(0, 4.26), 3.05, Z(0, 4.26), 5.3, angle);
  if (i === 2) {
    for (let j = 0; j < 14; j++)
      b(j % 2 ? cream : red, j * 0.49 - 3.2, 2.55, 4.8, 0.49, 0.14, 1.7);
    for (let j = 0; j < 24; j++)
      b(pick(cloth), R() * 6 - 3, 2.22, 5.4, 0.17, 0.37, 0.13);
  }
  if (i === 3) {
    for (let j = 0; j < 6; j++)
      b(
        j % 2 ? cream : 0xff9631,
        0,
        h + j * 0.48,
        0,
        6 - j * 0.75,
        0.55,
        6 - j * 0.75,
      );
    obj(3, 0xff9623, x, h + 4, z, 2.6, 3, 2.6);
    cyl(iron, x, h + 5.9, z, 0.06, 2, 0.06);
    b(red, 0.62, h + 6.5, 0, 1.23, 0.65, 0.05);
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
    if (R() < 0.83) tree(x + 11, z + 10);
  }
const roads = [
  [-30, -32, -65, -32],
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
  [-96, 32, 85, 32],
  [26, -86, -86, -41],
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
  [
    0,
    6,
    "Home",
    "Dadi",
    "Leave the washing up till sunset, Warsu. There’s aam panna in the kitchen.",
  ],
  [
    -30,
    -21,
    "Samrat Bhavan",
    "Meera",
    "Race you to the temple pond! Take the lane heading northeast.",
  ],
  [
    0,
    -9,
    "Deepu Maurya Kirana",
    "Deepu",
    "Here, an orange ice pop. Eat it before it melts!",
  ],
  [
    66,
    -86,
    "Gaytri Temple",
    "Rani",
    "We used to count the ripples here until the evening bell.",
  ],
  [58, 32, "Cricket ground", "Golu", "Six! Straight into the mustard field."],
  [
    0,
    97,
    "Larsiya Library",
    "Ravi",
    "I saved your favourite comic. The old neem leaf is still inside.",
  ],
  [
    -60,
    32,
    "Mango grove",
    "Sonu",
    "Green mango and black salt. Remember our summer holidays?",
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
      house(a * 9, z, (-a * pi) / 2);
for (let z of [-21, -8, 7, 20]) {
  house(35, z, -pi / 2);
  if (z !== -21) house(-39, z, pi / 2);
}
for (let x of [-24, 14, 27]) house(x, 42, pi);
for (let x of [-15, 16]) house(x, -42, 0);
for (let z of [-27, -15, -1, 13, 26, 39, 56])
  for (let a of [-1, 1]) tree(a * (5.5 + R()), z);
for (let i = 0; i < 15; i++) tree(-50 - R() * 24, 5 + R() * 19);
for (let j = 0; j < 9; j++) {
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
    roads.some(([x, z, u, v]) =>
      Math.abs(x - u) < 1 ? Math.abs(a - x) < 5 : Math.abs(b - z) < 5,
    )
  )
    continue;
  obj(3, 0x869e37, a, 0.14, b, 0.15, 0.16 + R() * 0.34, 0.14, 0, 0, R() - 0.5);
}
cyl(0x409eaf, 50, 0.09, -65, 32, 0.1, 29);
solid.push([50, -65, 13, 12]);
cyl(0x88ad49, 58, 0.075, 9, 41, 0.08, 41);
box(0xdaba7d, 58, 0.13, 9, 4, 0.08, 21);
for (let z of [0, 18])
  for (let x of [57.7, 58, 58.3]) cyl(cream, x, 0.7, z, 0.08, 1.2, 0.08);
sign("Cricket Ground", 58, 2.1, 26, 6);
sign("Mango Grove", -60, 2.1, 26, 6);
for (let x of [58, -60])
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
const air = villageAir({ scene, sky, roads, trees, box, ball, cyl, lamps });
for (let [k, list] of batches.entries()) {
  let m = new T.InstancedMesh(geo[k], new T.MeshLambertMaterial(), list.length);
  list.forEach(([matrix, c], i) => {
    m.setMatrixAt(i, matrix);
    m.setColorAt(i, new T.Color(c));
  });
  m.castShadow = m.receiveShadow = true;
  scene.add(m);
}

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
  p.position.set(x - 2, 0.08, z);
  p.rotation.y = -2;
  return p;
});
const car = new T.Group();
scene.add(car);
car.position.set(2, 0.08, 2);
function auto(c, x, y, z, w, h, d) {
  box(c, x, y, z, w, h, d, 0, 0, 0, car);
}
auto(teal, 0, 0.68, 0, 1.92, 0.72, 3.74);
auto(0x253b46, 0, 1.34, 0.25, 1.75, 0.72, 2.18);
auto(cream, 0, 1.75, 0.25, 1.88, 0.14, 2.35);
for (let i of [-1, 1]) {
  for (let j of [-1, 1]) {
    cyl(0x202124, i * 0.94, 0.38, j * 1.2, 0.81, 0.27, 0.81, 0, 0, pi / 2, car);
    cyl(
      0xb1bdb9,
      i * 1.085,
      0.38,
      j * 1.2,
      0.42,
      0.03,
      0.42,
      0,
      0,
      pi / 2,
      car,
    );
    auto(teal, i * 0.85, 1.35, j * 1.07 + 0.25, 0.1, 0.77, 0.1);
  }
  auto(cream, i * 0.64, 0.8, -1.89, 0.42, 0.23, 0.1);
  auto(red, i * 0.7, 0.8, 1.89, 0.33, 0.25, 0.1);
  auto(iron, 0, 0.38, i * 1.9, 2, 0.17, 0.15);
}
auto(cream, 0, 0.713, 1.895, 0.64, 0.196, 0.04);
auto(iron, 0, 1.02, 1.91, 0.425, 0.052, 0.04);
for (let j of [-1, 1]) {
  auto(teal, j * 0.86, 1.35, 0.13, 0.09, 0.74, 0.1);
  auto(iron, j * 1.06, 1.28, -0.69, 0.29, 0.17, 0.21);
  auto(0xffb536, j * 0.69, 0.93, 1.91, 0.33, 0.061, 0.075);
  auto(cream, j * 0.969, 0.83, -0.06, 0.028, 0.063, 3.41);
  auto(iron, j * 0.58, 1.845, 0.24, 0.072, 0.08, 2.26);
  auto(iron, 0, 1.876, 0.3 + j * 0.868, 1.42, 0.065, 0.092);
}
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
  bat = false,
  score = 0,
  night = false,
  done = new Set(),
  run = false,
  until = 0,
  line = "",
  drag,
  started = false;
const bg = $("bg");
bg.volume = 0.42;
function play() {
  bg.play().catch(() => {});
}
function begin() {
  if (!started) {
    started = true;
    play();
  }
}
bg.onplay = () => ($("music").textContent = "♫ On");
bg.onpause = () => ($("music").textContent = "♫ Off");
$("music").onclick = () => {
  started = true;
  bg.paused ? play() : bg.pause();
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
function act() {
  begin();
  if (armed) arm(false);
  if (height > 0) return;
  if (bat) {
    bat = false;
    if (Math.abs(sin(t * 3)) < 0.32) {
      done.add(4);
      score += 6;
      say("Golu • " + stops[4][4] + "  " + score + " runs");
    } else say("Bowled! Try again.");
    return;
  }
  if (drive) {
    drive = false;
    x += 2 * cos(yaw);
    z += 2 * sin(yaw);
    hero.visible = true;
    return;
  }
  if (hypot(car.position.x - x, car.position.z - z) < 3.9) {
    drive = true;
    hero.visible = false;
    x = car.position.x;
    z = car.position.z;
    yaw = -car.rotation.y;
    return;
  }
  if (near < 0) {
    menu();
    return;
  }
  if (near === 4) {
    bat = true;
    return;
  }
  done.add(near);
  say(stops[near][3] + " • " + stops[near][4]);
}
$("act").onclick = act;
const panel = $("places");
function menu() {
  keys = {};
  if (armed) arm(false);
  bat = false;
  panel.innerHTML = "<h2>Village map · Travel</h2>";
  stops.forEach(([a, b, n], i) => {
    let btn = document.createElement("button");
    btn.textContent =
      (done.has(i) ? "✓ " : "") +
      n +
      "   ·   " +
      Math.round(hypot(a - x, b - z)) +
      " m";
    btn.onclick = () => {
      drive = false;
      hero.visible = true;
      x = a;
      z = b + 1;
      yaw = i === 4 ? 0 : -0.42;
      until = 0;
      panel.close();
    };
    panel.append(btn);
  });
  let btn = document.createElement("button");
  btn.textContent = "Back to game";
  btn.onclick = () => panel.close();
  const gym = document.createElement("button");
  gym.textContent = "Akhara · Sparring practice";
  gym.onclick = () => {
    drive = false;
    hero.visible = true;
    x = 17;
    z = 17;
    yaw = 0;
    panel.close();
    say("F to punch • Space to dodge the counter");
  };
  panel.append(gym);
  destinations.forEach(([a, b, n, r]) => {
    const place = document.createElement("button");
    place.textContent = n;
    place.onclick = () => {
      drive = false;
      hero.visible = true;
      x = a;
      z = b;
      yaw = r;
      pitch = 0.16;
      panel.close();
      until = 0;
      if (n === "Paintball range") {
        arm(true);
        pitch = 0.01;
        say("Hit all five • Drag to aim, tap or press F to fire");
      }
    };
    panel.append(place);
  });
  panel.append(btn);
  panel.showModal();
}
$("menu").onclick = $("map").onclick = menu;
onkeydown = (e) => {
  if (panel.open || $("lobby").open) return;
  begin();
  let k = e.key.toLowerCase();
  if (k === " ") {
    e.preventDefault();
    if (!e.repeat) jump();
    return;
  }
  keys[k] = 1;
  if (!e.repeat) {
    if (k === "g") arm(!armed);
    if (k === "r") reload();
    if (k === "f") armed ? fire() : strike();
    if (k === "e") act();
    if (k === "m") menu();
    if (k === "n") $("clock").click();
  }
};
onkeyup = (e) => (keys[e.key.toLowerCase()] = 0);
onblur = () => (keys = {});
for (let b of document.querySelectorAll("[data-k]")) {
  b.onpointerdown = (e) => {
    begin();
    b.setPointerCapture(e.pointerId);
    keys[b.dataset.k] = 1;
  };
  b.onlostpointercapture = () => (keys[b.dataset.k] = 0);
}
canvas.onpointerdown = (e) => {
  begin();
  drag = [e.clientX, e.clientY, e.clientX, e.clientY];
  canvas.setPointerCapture(e.pointerId);
};
canvas.onpointermove = (e) => {
  if (drag) {
    yaw += (e.clientX - drag[0]) * 0.007;
    pitch = T.MathUtils.clamp(
      pitch + (e.clientY - drag[1]) * 0.005,
      armed ? -0.65 : 0.05,
      armed ? 0.59 : 1.15,
    );
    drag[0] = e.clientX;
    drag[1] = e.clientY;
  }
};
canvas.onpointerup = (e) => {
  if (armed && drag && hypot(e.clientX - drag[2], e.clientY - drag[3]) < 6)
    fire();
};
canvas.onlostpointercapture = () => (drag = null);
function map() {
  let c = $("map").getContext("2d");
  c.fillStyle = "#899e60";
  c.fillRect(0, 0, 320, 320);
  c.save();
  c.translate(160, 160);
  c.rotate(-yaw);
  c.scale(2, 2);
  c.translate(-x, -z);
  c.fillStyle = "#469998";
  c.beginPath();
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
  for (let [a, b, w, d] of solid) {
    if (a === 50 && b === -65) continue;
    c.fillStyle = "#ad7151";
    c.fillRect(a - w, b - d, w * 2, d * 2);
  }
  for (let [a, b] of destinations) {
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
  if (drive || bat) {
    if (value) say("Step out of the car or finish batting first");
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
  begin();
  if (!drive && !bat && !height) velocity = 7;
}
function strike() {
  begin();
  if (drive || bat || t - attack < 0.44) return;
  attack = t;
  if (
    t >= round &&
    hypot(x - 17, z - 15.55) < 2.25 &&
    sin(yaw) * (17 - x) - cos(yaw) * (15.55 - z) > 0.12
  ) {
    hits++;
    if (hits >= 5) {
      say("Akhara champion! Five clean hits.");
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
  if (!drive && hypot(x - 17, z - 15.55) < 4.8 && round < t) {
    counter += dt;
    hint =
      "Akhara • " +
      hits +
      "/5 hits • " +
      health +
      " hearts • " +
      (counter > 1.38 ? "Jump now!" : "Face trainer and punch");
    coach.punch(counter > 1.75 ? 1 : 0.34);
    if (counter > 2) {
      counter = 0;
      if (height < 0.45 && hypot(x - 17, z - 15.55) < 2.6 && !--health) {
        say("Trainer wins • Try again");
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
      hypot(x - m.position.x, z - m.position.z) < 1.65
    ) {
      m.visible = false;
      fruit++;
      say(
        fruit === 8
          ? "Basket full! All eight mangoes collected."
          : "Mangoes • " + fruit + " / 8",
      );
    }
  });
  if (hypot(x + 60, z - 22) < 19)
    hint = "Collect golden mangoes • " + fruit + " / 8";
  for (let { body, vehicle, tag, state: s } of remotes.values()) {
    body.visible = !s.drive;
    vehicle.visible = !!s.drive;
    let p = s.drive ? vehicle : body;
    p.position.lerp(new V(s.x, 0.09 + s.height, s.z), Math.min(1, dt * 15));
    p.rotation.y = -s.yaw;
    body.walk(s.walk ? sin(t * 11) * 0.55 : 0);
    body.punch(s.armed ? 0.95 : +s.punch || 0);
    body.weapon.visible = s.armed;
    body.weapon.rotation.x = -s.aim;
    tag.position.copy(p.position);
    tag.position.y += 2.42;
  }
}
function shirt(p, c) {
  p.children[0].material.color.setHex(c);
  for (let l of p.children)
    if (l.isGroup && l.children[0].geometry === rounded && l.position.y > 1)
      l.children[0].material.color.setHex(c);
}
$("shirt").onchange = () => shirt(hero, +$("shirt").value);
const remotes = new Map();
function remove(id) {
  let r = remotes.get(id);
  scene.remove(r.body, r.vehicle, r.tag);
  r.tag.material.map.dispose();
  r.tag.material.dispose();
  r.body.traverse((o) => o.material?.dispose());
  remotes.delete(id);
}
function receive(players, owner) {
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
        vehicle = car.clone(),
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
      remotes.set(id, { body, vehicle, tag, c });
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
    shirt(r.body, s.color);
    r.state = s;
  }
}
online(
  () => ({
    x,
    z,
    yaw,
    height,
    hour,
    score,
    armed,
    shot: shots,
    aim: pitch,
    points,
    drive,
    punch,
    walk: !!(keys.w || keys.s || keys.arrowup || keys.arrowdown),
    name: $("nick").value.trim().slice(0, 16) || "Warsu",
    color: +$("shirt").value,
  }),
  receive,
  () => {
    for (let id of remotes.keys()) remove(id);
  },
  say,
);

let last = 0;
function frame(now) {
  let dt = Math.min(0.07, (now - last) / 1000);
  last = now;
  requestAnimationFrame(frame);
  if (panel.open || $("lobby").open) {
    keys = {};
    return;
  }
  t += dt;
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
  if (!bat) {
    yaw += turn * dt * (drive ? 1.56 : 2.15);
    let speed = f * (drive ? 15 : 4) * (keys.shift || run ? 1.7 : 1),
      a = x + sin(yaw) * speed * dt,
      b = z - cos(yaw) * speed * dt;
    if (
      Math.abs(a) < 143 &&
      Math.abs(b) < 145 &&
      !solid.some(
        ([u, v, w, d]) =>
          Math.abs(a - u) < w + (drive ? 1.7 : 0.26) &&
          Math.abs(b - v) < d + (drive ? 1.7 : 0.26),
      )
    ) {
      x = a;
      z = b;
    }
  }
  let p = drive ? car : hero;
  updateActivities(dt);
  p.position.set(x, 0.09 + height, z);
  p.rotation.y = -yaw;
  hero.walk(f && !bat ? sin(t * 11) * 0.58 : 0);
  hero.punch(punch);
  weapons();
  air(t, day, hd);
  villagers.forEach((p, i) => {
    p.position.z = stops[i][1] + sin(t * 0.8 + i) * 1.65;
    p.walk(0.24 * sin(t * 5));
    p.rotation.y = Math.atan2(p.position.x - x, p.position.z - z);
  });
  near = stops.findIndex(([a, b]) => hypot(a - x, b - z) < 6);
  let dist = drive ? 8 : armed ? 3.4 : 5.3;
  for (let i = 0.6; i < dist; i += 0.2)
    if (
      solid.some(
        ([a, b, w, d]) =>
          Math.abs(x - i * sin(yaw) - a) < w + 0.12 &&
          Math.abs(z + i * cos(yaw) - b) < d + 0.12,
      )
    ) {
      dist = i;
      break;
    }
  camera.position.set(
    x - dist * sin(yaw),
    1.55 + height * 0.65 + pitch * dist,
    z + dist * cos(yaw),
  );
  camera.lookAt(x + sin(yaw) * 2, 1.28 + height * 0.65, z - cos(yaw) * 2);
  if (armed) {
    camera.position.set(
      x - dist * sin(yaw) + 0.67 * cos(yaw),
      Math.max(0.4, 1.69 + height + pitch * dist),
      z + dist * cos(yaw) + 0.67 * sin(yaw),
    );
    camera.lookAt(
      x + sin(yaw) * 12,
      1.69 + height - 12 * pitch,
      z - cos(yaw) * 12,
    );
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
  $("act").textContent = bat
    ? "Hit!"
    : drive
      ? "Exit car"
      : hypot(car.position.x - x, car.position.z - z) < 3.9
        ? "Drive"
        : near < 0
          ? "Travel"
          : near === 4
            ? "Bat"
            : "Talk · " + stops[near][3];
  $("tip").textContent = bat
    ? "Hit on green   " + (Math.abs(sin(t * 3)) < 0.32 ? "🟢 NOW" : "🔴 Wait")
    : t < until
      ? line
      : innerWidth < 800
        ? "Drag to turn • Hold ▲ to move"
        : "W S Move  ·  A D Turn  ·  Drag to look  ·  M Map";
  if (t > until && !bat && hint) $("tip").textContent = hint;
  if (armed && t > until)
    $("tip").textContent =
      innerWidth < 800
        ? "Drag to aim · Tap to fire"
        : "Drag to aim · Tap or F to fire · R to reload";
  if (!armed && hypot(x + 5.8, z + 28) < 3.7 && t > until)
    $("tip").textContent = "Chai junction · Map opens the new range";
  map();
  renderer.render(scene, camera);
}
requestAnimationFrame(frame);
