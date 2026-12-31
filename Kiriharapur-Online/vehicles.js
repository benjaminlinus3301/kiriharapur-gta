import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

// All measurements in metres. Vehicle fronts point towards negative Z.
export const fleet = [
  {
    name: "Savera",
    type: "Classic sedan",
    paint: 0xf2a51d,
    top: 24,
    power: 7.6,
    steer: 1.89,
    length: 4.28,
    width: 1.82,
    r: 0.354,
    axle: 1.34,
  },
  {
    name: "Baaz GT",
    type: "Sport coupé",
    paint: 0xdb292c,
    top: 38,
    power: 12.8,
    steer: 2.25,
    length: 4.38,
    width: 1.98,
    r: 0.345,
    axle: 1.36,
  },
  {
    name: "Pahadi",
    type: "Trail 4×4",
    paint: 0x167963,
    top: 21,
    power: 8.6,
    steer: 2.1,
    length: 4.09,
    width: 2.01,
    r: 0.458,
    axle: 1.3,
  },
  {
    name: "Neel",
    type: "Farm pickup",
    paint: 0x2684bf,
    top: 19,
    power: 6.6,
    steer: 1.65,
    length: 4.88,
    width: 1.92,
    r: 0.412,
    axle: 1.56,
  },
];
const pi = Math.PI,
  ink = 0x111a22,
  rubber = 0x19191e,
  silver = 0xb8c9cd,
  white = 0xfff3cd,
  glass = 0x243f51;
const prototypes = new Map();
const cube = new T.BoxGeometry(),
  soft = new RoundedBoxGeometry(1, 1, 1, 2, 0.16),
  drum = new T.CylinderGeometry(0.5, 0.5, 1, 24);
function paintGroup() {
  const parts = [];
  function add(
    shape,
    c,
    x = 0,
    y = 0,
    z = 0,
    w = 1,
    h = 1,
    d = 1,
    rx = 0,
    ry = 0,
    rz = 0,
  ) {
    let g = shape.index ? shape.toNonIndexed() : shape.clone();
    g.deleteAttribute("uv");
    g.scale(w, h, d);
    g.applyMatrix4(
      new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, ry, rz)),
    );
    g.translate(x, y, z);
    const tint = new T.Color(c),
      colors = new Float32Array(3 * g.attributes.position.count);
    for (let i = 0; i < colors.length; i += 3) tint.toArray(colors, i);
    g.setAttribute("color", new T.BufferAttribute(colors, 3));
    parts.push(g);
  }
  function merge() {
    const mesh = new T.Mesh(
      mergeGeometries(parts),
      new T.MeshPhongMaterial({
        vertexColors: true,
        specular: 0x474745,
        shininess: 42,
        side: T.DoubleSide,
      }),
    );
    mesh.castShadow = mesh.receiveShadow = true;
    return mesh;
  }
  return { add, merge };
}
// Loft rounded rectangular horizontal cross sections. Each ring defines the
// belt line, wheel shoulders, windscreen rake or roof radius independently.
function shell(rows) {
  const pos = [],
    idx = [],
    n = 24;
  rows.forEach(([y, w, front, back, r], level) => {
    for (let k = 0; k < n; k++) {
      let q = Math.floor(k / 6),
        a = ((q + (k % 6) / 5) * pi) / 2;
      pos.push(
        (q === 0 || q === 3 ? 1 : -1) * (w - r) + r * Math.cos(a),
        y,
        (q < 2 ? back - r : front + r) + r * Math.sin(a),
      );
      let i = level * n + k,
        j = level * n + ((k + 1) % n);
      if (level) idx.push(i - n, i, j, j, j - n, i - n);
    }
  });
  const top = (rows.length - 1) * n;
  for (let i = 1; i < n - 1; i++)
    idx.push(top, top + i + 1, top + i, 0, i, i + 1);
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
function tyre(radius, sport, offroad) {
  let { add, merge } = paintGroup(),
    r = radius,
    w = offroad ? 0.34 : 0.268;
  add(drum, rubber, 0, 0, 0, 2 * r, w, 2 * r, 0, 0, pi / 2);
  const rim = sport ? 0.76 : offroad ? 0.51 : 0.62;
  for (let s of [-1, 1]) {
    add(
      drum,
      silver,
      s * w * 0.498,
      0,
      0,
      r * rim * 2,
      0.03,
      r * rim * 2,
      0,
      0,
      pi / 2,
    );
    add(
      drum,
      ink,
      s * (w * 0.5 + 0.015),
      0,
      0,
      r * rim * 1.83,
      0.014,
      r * rim * 1.83,
      0,
      0,
      pi / 2,
    );
    for (let j = 0; j < 8; j++) {
      let t = (j * pi) / 4;
      add(
        cube,
        silver,
        s * (w * 0.5 + 0.025),
        r * rim * 0.51 * Math.cos(t),
        r * rim * 0.51 * Math.sin(t),
        0.025,
        r * rim * 0.86,
        sport ? 0.037 : 0.055,
        t,
      );
    }
    add(
      drum,
      offroad ? ink : silver,
      s * (w * 0.5 + 0.035),
      0,
      0,
      r * 0.44,
      0.05,
      r * 0.44,
      0,
      0,
      pi / 2,
    );
  }
  if (offroad)
    for (let i = 0; i < 24; i++) {
      let a = (2 * pi * i) / 24;
      add(
        cube,
        rubber,
        0,
        r * Math.cos(a),
        r * Math.sin(a),
        w * 1.025,
        0.039,
        0.084,
        a,
      );
    }
  return merge();
}
function carModel(k) {
  const spec = fleet[k],
    { paint: c, r, axle } = spec,
    W = spec.width / 2,
    L = spec.length / 2;
  const sport = k === 1,
    trail = k === 2,
    truck = k === 3,
    classic = k === 0;
  const { add, merge } = paintGroup(),
    b = (...a) => add(cube, ...a),
    round = (...a) => add(soft, ...a);
  const belt = [1.01, 0.853, 1.27, 1.205][k],
    roof = [1.59, 1.32, 1.978, 1.898][k];
  const front = [-1.13, -1.28, -0.96, -1.44][k],
    rear = [1.455, 1.54, 1.82, 0.32][k];
  const A = front + [0.46, 0.83, 0.17, 0.42][k],
    B = rear - [0.41, 0.9, 0.13, 0.1][k],
    width = W - (trail ? 0.129 : 0.188),
    base = W - 0.074;
  add(
    shell([
      [r * 0.71, W - 0.13, -L + 0.12, L - 0.12, 0.18],
      [r + 0.058, W - 0.014, -L, L, 0.174],
      [belt - 0.205, W, -L + 0.013, L - 0.008, 0.19],
      [belt - 0.056, W - 0.025, -L + (sport ? 0.34 : 0.08), L - 0.06, 0.22],
      [belt, W - 0.098, -L + (sport ? 0.65 : 0.17), L - 0.15, 0.22],
    ]),
    c,
  );
  add(
    shell([
      [belt - 0.025, base, front, rear, 0.128],
      [roof - 0.09, width, A, B, 0.15],
    ]),
    glass,
  );
  add(
    shell([
      [roof - 0.11, width + 0.034, A - 0.035, B + 0.045, 0.138],
      [roof - 0.058, width + 0.04, A - 0.045, B + 0.053, 0.145],
      [roof, width - 0.077, A + 0.06, B - 0.073, 0.16],
    ]),
    classic || trail ? white : c,
  );
  for (let side of [-1, 1]) {
    // Door posts follow the sloping cabin.
    for (let [z0, z1, bar] of [
      [front + 0.05, A + 0.018, 0.076],
      [rear - 0.047, B - 0.025, 0.099],
      [(front + rear) * 0.5, (A + B) * 0.5, 0.083],
    ]) {
      let line = new T.Vector3(
        (width - base) * side,
        roof - belt - 0.063,
        z1 - z0,
      );
      let rot = new T.Euler().setFromQuaternion(
        new T.Quaternion().setFromUnitVectors(
          new T.Vector3(0, 1, 0),
          line.clone().normalize(),
        ),
      );
      b(
        z0 === (front + rear) * 0.5 ? ink : c,
        side * (width + base) * 0.5,
        (roof + belt - 0.063) / 2,
        (z0 + z1) * 0.5,
        0.066,
        line.length(),
        bar,
        rot.x,
        rot.y,
        rot.z,
      );
    }
    b(
      classic ? silver : ink,
      side * (W - 0.048),
      belt - 0.025,
      0,
      0.046,
      0.058,
      2 * L - 0.62,
    );
    b(
      trail ? ink : silver,
      side * (W - 0.018),
      r + 0.052,
      0,
      0.069,
      0.077,
      axle * 2 - 0.79,
    );
    round(
      ink,
      side * (W + 0.034),
      belt + 0.105,
      front + 0.21,
      0.26,
      0.135,
      0.165,
    );
    b(
      silver,
      side * (W + 0.042),
      belt + 0.11,
      front + 0.296,
      0.188,
      0.078,
      0.012,
    );
    for (let a of truck || sport ? [rear - 0.26] : [0.014, rear - 0.33])
      round(
        classic ? silver : ink,
        side * W,
        belt - 0.19,
        a,
        0.049,
        0.056,
        0.193,
      );
    for (let i of [-1, 1]) {
      let arc = new T.TorusGeometry(
        r + 0.018,
        trail ? 0.065 : 0.038,
        6,
        20,
        pi,
      );
      add(
        arc,
        trail ? ink : c,
        side * (W + 0.01),
        r,
        axle * i,
        1,
        1,
        1,
        0,
        pi / 2,
      );
    }
    b(
      trail || sport ? ink : silver,
      0,
      r + 0.094,
      side * (L + 0.032),
      W * 2 + 0.025,
      0.158,
      0.158,
    );
    b(ink, side * 0.57, 0.32, L + 0.101, 0.214, 0.081, 0.116);
    if (trail || classic) {
      add(
        drum,
        silver,
        side * W * 0.7,
        belt - 0.237,
        -L,
        0.323,
        0.095,
        0.323,
        pi / 2,
      );
      add(
        drum,
        0xffebb0,
        side * W * 0.7,
        belt - 0.237,
        -L - 0.062,
        0.257,
        0.036,
        0.257,
        pi / 2,
      );
    } else {
      round(
        white,
        side * W * 0.642,
        belt - 0.235,
        -L - 0.018,
        0.504,
        0.119,
        0.066,
      );
      b(
        0xff9617,
        side * W * 0.843,
        belt - 0.24,
        -L - 0.053,
        0.092,
        0.102,
        0.03,
      );
    }
    if (sport) {
      b(ink, side * 0.652, 1.025, L - 0.23, 0.066, 0.354, 0.125);
      b(ink, side * 0.866, 1.18, L - 0.22, 0.053, 0.157, 0.406);
      for (let j = 0; j < 3; j++)
        b(
          ink,
          side * 0.42,
          belt + 0.005,
          -1.49 - j * 0.073,
          0.245,
          0.015,
          0.031,
        );
    }
    if (trail) {
      b(ink, side * 0.613, roof + 0.082, 0.44, 0.053, 0.075, 2.32);
      b(ink, side * 0.99, 0.583, 0, 0.161, 0.092, 1.642);
      for (let j = 0; j < 4; j++)
        b(ink, 0, roof + 0.079, -0.48 + j * 0.622, 1.31, 0.058, 0.049);
    }
    if (truck) {
      b(c, side * (W - 0.094), belt + 0.074, 1.35, 0.129, 0.258, 1.954);
      for (let j = 0; j < 2; j++)
        b(
          0xaa6337,
          side * (W - 0.12),
          belt + 0.288 + j * 0.165,
          1.35,
          0.067,
          0.132,
          1.993,
        );
      for (let z of [0.44, 1.38, 2.24])
        b(ironColor, side * (W - 0.078), belt + 0.284, z, 0.068, 0.616, 0.072);
    }
  }
  if (sport) b(ink, 0, 1.166, L - 0.21, 1.767, 0.068, 0.309);
  if (truck) {
    b(0x593c29, 0, belt + 0.017, 1.37, 1.63, 0.045, 2);
    for (let i = -5; i <= 5; i++)
      b(0xb48452, i * 0.142, belt + 0.058, 1.355, 0.129, 0.042, 1.94);
    b(c, 0, belt + 0.083, L - 0.085, 1.764, 0.245, 0.111);
  }
  if (classic) {
    round(silver, 0, 1.012, 1.771, 1.464, 0.045, 0.046);
    for (let s of [-1, 1]) round(c, s * 0.73, 0.84, 1.845, 0.251, 0.446, 0.42);
  }
  const grille = trail ? 0.945 : 1.043;
  b(ink, 0, belt - 0.249, -L - 0.024, grille, 0.302, 0.07);
  for (let i = -4; i <= 4; i++)
    b(
      silver,
      i * grille * 0.103,
      belt - 0.241,
      -L - 0.068,
      0.034,
      0.248,
      0.025,
    );
  const plateX = trail ? -0.55 : 0;
  b(ink, plateX, r + 0.34, L + 0.005, 0.54, 0.185, 0.054);
  b(0xffe7a9, plateX, r + 0.34, L + 0.037, 0.502, 0.141, 0.021);
  for (let i = -5; i <= 5; i++)
    if (i !== 0)
      b(
        ink,
        plateX + i * 0.039,
        r + 0.34,
        L + 0.052,
        i % 2 ? 0.024 : 0.014,
        0.082,
        0.009,
      );
  const group = new T.Group(),
    body = merge();
  group.add(body);
  const wheel = tyre(r, sport, trail);
  for (let s of [-1, 1])
    for (let q of [-1, 1]) {
      let tyreMesh = wheel.clone();
      tyreMesh.position.set(s * (W - 0.054), r, q * axle);
      tyreMesh.name = q < 0 ? "front" : "rear";
      group.add(tyreMesh);
    }
  if (trail) {
    let spare = wheel.clone();
    spare.position.set(0.159, 1.157, L + 0.147);
    spare.rotation.y = pi / 2;
    group.add(spare);
  }
  const lamps = new T.MeshBasicMaterial({ color: 0xb01e1c });
  for (let s of [-1, 1]) {
    const light = new T.Mesh(soft, lamps);
    light.name = "tail";
    light.position.set(s * (W - 0.235), belt - 0.254, L + 0.036);
    light.scale.set(
      sport ? 0.513 : classic ? 0.174 : 0.234,
      sport ? 0.093 : 0.219,
      0.069,
    );
    group.add(light);
  }
  return group;
}
const ironColor = 0x35464d;
export function mount(container, k) {
  if (!prototypes.has(k)) prototypes.set(k, carModel(k));
  container.children.forEach((o) => {
    if (o.name === "tail") o.material.dispose();
  });
  container.clear();
  const clone = prototypes.get(k).clone();
  for (let part of [...clone.children]) {
    if (part.name === "tail") part.material = part.material.clone();
    container.add(part);
  }
  container.userData.model = k;
}
export function roll(group, speed, steer, dt, brake) {
  let r = fleet[group.userData.model]?.r || 0.35;
  for (let p of group.children) {
    if (p.name === "front" || p.name === "rear") {
      p.rotation.order = "YXZ";
      p.rotation.x -= (speed * dt) / r;
      if (p.name === "front") p.rotation.y = -steer * 0.41;
    }
    if (p.name === "tail") p.material.color.setHex(brake ? 0xff5837 : 0x951a20);
  }
}
