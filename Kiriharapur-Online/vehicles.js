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
  {
    name: "Tara",
    type: "City hatchback",
    paint: 0xaacf42,
    top: 27,
    power: 9.6,
    steer: 2.55,
    length: 3.54,
    width: 1.68,
    r: 0.319,
    axle: 1.12,
  },
  {
    name: "Noor",
    type: "Touring wagon",
    paint: 0x85154e,
    top: 29,
    power: 9.2,
    steer: 1.9,
    length: 4.66,
    width: 1.84,
    r: 0.356,
    axle: 1.46,
  },
  {
    name: "Jalsa",
    type: "Festival van",
    paint: 0xff7742,
    top: 19,
    power: 6.8,
    steer: 1.79,
    length: 4.78,
    width: 2.03,
    r: 0.395,
    axle: 1.52,
  },
  {
    name: "Raat",
    type: "Midnight racer",
    paint: 0x23213e,
    top: 43,
    power: 14,
    steer: 2.12,
    length: 4.58,
    width: 2.12,
    r: 0.37,
    axle: 1.42,
  },
  {
    name: "Aam",
    type: "Market cycle",
    paint: 0x29b59d,
    top: 6.6,
    power: 3.2,
    steer: 2.18,
    length: 1.81,
    width: 0.64,
    r: 0.35,
    axle: 0.56,
    bike: true,
  },
  {
    name: "Pawan",
    type: "Mountain bike",
    paint: 0xeb4a26,
    top: 10.5,
    power: 4.4,
    steer: 2.53,
    length: 1.89,
    width: 0.64,
    r: 0.376,
    axle: 0.574,
    bike: true,
  },
  {
    name: "Bijli",
    type: "BMX cycle",
    paint: 0xffbf25,
    top: 8,
    power: 5,
    steer: 3.05,
    length: 1.54,
    width: 0.64,
    r: 0.277,
    axle: 0.5,
    bike: true,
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
function carModel(k, driven = false) {
  const spec = fleet[k],
    { paint: c, r, axle } = spec,
    W = spec.width / 2,
    L = spec.length / 2;
  const sport = k === 1 || k === 7,
    trail = k === 2,
    truck = k === 3,
    classic = k === 0;
  const { add, merge } = paintGroup(),
    b = (...a) => add(cube, ...a),
    round = (...a) => add(soft, ...a);
  const belt = [1.01, 0.853, 1.27, 1.205, 1.02, 1.08, 1.24, 0.898][k],
    roof = [1.59, 1.32, 1.978, 1.898, 1.57, 1.65, 2.25, 1.34][k];
  const front = [-1.13, -1.28, -0.96, -1.44, -1.14, -1.19, -1.99, -1.57][k],
    rear = [1.455, 1.54, 1.82, 0.32, 1.65, 2.16, 2.26, 1.27][k];
  const A = front + [0.46, 0.83, 0.17, 0.42, 0.49, 0.52, 0.29, 0.85][k],
    B = rear - [0.41, 0.9, 0.13, 0.1, 0.22, 0.28, 0.09, 0.53][k],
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
  const panes = paintGroup();
  (driven ? panes.add : add)(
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
  if (k === 6 || k === 5) {
    for (let side of [-1, 1]) {
      for (let q of [-0.67, 0.75, 1.39])
        b(
          white,
          side * (base + width) * 0.5,
          (roof + belt) / 2,
          q,
          0.093,
          roof - belt,
          0.076,
          0,
          0,
          side * 0.13,
        );
      b(silver, side * (W + 0.01), belt - 0.29, 0, 0.026, 0.08, L * 1.82);
    }
    for (let j of [-1, 1])
      b(ink, 0, roof + 0.04, j * 0.72 + 0.14, width * 1.96, 0.072, 0.123);
    if (k === 6) {
      round(white, 0, roof + 0.24, 0.02, 1.27, 0.369, 2.17);
      for (let i = -3; i <= 3; i++)
        b(ink, i * 0.16, roof + 0.253, -1.07, 0.08, 0.12, 0.021);
      for (let j of [-1, 1])
        b(white, j * 0.41, 1.46, L - 0.06, 0.16, 0.058, 0.074);
    } else {
      round(0x9d6131, -0.36, roof + 0.24, 0.15, 0.61, 0.37, 1.69);
      round(0xfad271, 0.36, roof + 0.24, 0.12, 0.66, 0.36, 1.45);
      for (let j of [-1, 1])
        b(ink, 0, roof + 0.428, j * 0.46, 1.46, 0.04, 0.073);
    }
  }
  if (k === 4) {
    round(ink, 0, roof - 0.03, B + 0.138, 1.35, 0.079, 0.29);
    b(white, 0, belt - 0.233, -L - 0.07, 0.149, 0.141, 0.027);
  }
  if (k === 7) {
    for (let side of [-1, 1]) {
      b(
        0x63e5e5,
        side * 0.197,
        roof + 0.007,
        (A + B) / 2,
        0.16,
        0.025,
        B - A - 0.09,
      );
      b(0x63e5e5, side * 0.197, belt + 0.008, 1.69, 0.16, 0.025, 0.836);
      b(0x63e5e5, side * W, r + 0.083, 0, 0.084, 0.087, 2.05);
    }
    round(ink, 0, 0.257, -L, 2.09, 0.092, 0.27);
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
  // Right hand drive. The driver sits behind transparent glazing in NPC vehicles.
  if (driven) {
    const pane = panes.merge();
    Object.assign(pane.material, {
      transparent: true,
      opacity: 0.25,
      depthWrite: false,
    });
    pane.castShadow = false;
    group.add(pane);
    const cab = paintGroup(),
      head = new T.SphereGeometry(0.5, 12, 9),
      skin = 0xc07a4f;
    let y = roof - 0.344,
      z = Math.max(A + 0.24, -0.26);
    cab.add(soft, 0x122932, 0.38, y - 0.33, z + 0.18, 0.49, 0.75, 0.16);
    cab.add(
      soft,
      k === 2 ? 0xffb53c : 0xe95946,
      0.38,
      y - 0.408,
      z,
      0.48,
      0.53,
      0.36,
    );
    cab.add(head, skin, 0.38, y, z, 0.341, 0.394, 0.347);
    cab.add(head, 0x291d1b, 0.38, y + 0.128, z + 0.017, 0.355, 0.216, 0.356);
    for (let j of [-1, 1]) {
      cab.add(
        head,
        ink,
        0.38 + j * 0.076,
        y + 0.01,
        z - 0.156,
        0.037,
        0.043,
        0.023,
      );
      cab.add(
        soft,
        skin,
        0.38 + j * 0.205,
        y - 0.287,
        z - 0.23,
        0.094,
        0.114,
        0.452,
        -0.23,
      );
    }
    cab.add(
      new T.TorusGeometry(0.199, 0.024, 6, 21),
      ink,
      0.38,
      y - 0.32,
      z - 0.44,
      1,
      1,
      1,
      -0.37,
    );
    const driver = cab.merge();
    driver.name = "driver";
    group.add(driver);
    // Four-place cabin. Use the same low-poly seating scale as the driver.
    for (let n = 1; n < 4; n++) {
      const seat = paintGroup(),
        x = n === 3 ? 0.35 : -0.35;
      const row = n === 1 ? z : Math.min(z + 0.77, B - 0.15);
      seat.add(soft, 0x122932, x, y - 0.33, row + 0.16, 0.47, 0.66, 0.13);
      seat.add(
        soft,
        [0, 0x27a7ec, 0x46bd68, 0xffba28][n],
        x,
        y - 0.385,
        row,
        0.42,
        0.43,
        0.31,
      );
      seat.add(head, skin, x, y, row, 0.325, 0.37, 0.342);
      seat.add(head, 0x211914, x, y + 0.12, row + 0.02, 0.345, 0.21, 0.36);
      for (const side of [-1, 1])
        seat.add(
          head,
          ink,
          x + side * 0.075,
          y + 0.018,
          row - 0.15,
          0.04,
          0.046,
          0.029,
        );
      const person = seat.merge();
      person.name = "seat" + n;
      person.visible = false;
      group.add(person);
    }
  }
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
function bicycle(k) {
  const { paint: c, r, axle } = fleet[k],
    rough = k === 9,
    bmx = k === 10;
  const { add, merge } = paintGroup();
  function tube(color, a, b, radius = 0.022) {
    const v = new T.Vector3(...b).sub(new T.Vector3(...a));
    const e = new T.Euler().setFromQuaternion(
      new T.Quaternion().setFromUnitVectors(
        new T.Vector3(0, 1, 0),
        v.clone().normalize(),
      ),
    );
    add(
      drum,
      color,
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2,
      (a[2] + b[2]) / 2,
      radius * 2,
      v.length(),
      radius * 2,
      e.x,
      e.y,
      e.z,
    );
  }
  const seat = [0, 0.94, 0.18],
    rear = [0, r, axle],
    hub = [0, 0.35, 0.02],
    front = [0, r, -axle],
    neck = [0, 0.92, -0.39];
  tube(c, seat, hub, 0.032);
  tube(c, hub, neck, 0.039);
  tube(c, [0, bmx ? 0.68 : 0.82, 0.14], neck, 0.033);
  tube(c, neck, [0, 0.69, -0.46], 0.043);
  for (let a of [-1, 1]) {
    const R = [a * 0.057, r, axle],
      F = [a * 0.057, r, -axle];
    tube(c, R, seat);
    tube(c, R, hub);
    tube(silver, F, neck, 0.026);
    tube(rough ? 0x292f2b : c, F, [a * 0.042, 0.66, -0.456], 0.034);
    tube(ink, [a * 0.135, 0.96, -0.38], [a * 0.24, 1.14, -0.39]);
  }
  tube(silver, neck, [0, 1.14, -0.39], 0.025);
  tube(silver, [-0.36, 1.14, -0.39], [0.36, 1.14, -0.39], 0.018);
  add(soft, ink, 0, 0.974, 0.176, 0.255, 0.083, 0.293);
  for (let a of [-1, 1]) {
    add(soft, ink, a * 0.303, 1.14, -0.39, 0.158, 0.05, 0.05);
    tube(ink, [a * 0.235, 1.12, -0.39], [a * 0.34, 1.11, -0.46], 0.013);
  }
  add(drum, ink, 0, 0.35, 0.02, 0.234, 0.078, 0.234, 0, 0, pi / 2);
  tube(ink, [0.064, r + 0.045, axle], [0.064, 0.45, 0.02], 0.011);
  tube(ink, [0.064, r - 0.045, axle], [0.064, 0.25, 0.02], 0.011);
  if (k === 8) {
    add(soft, 0x9b582c, 0, 0.952, -0.631, 0.45, 0.265, 0.282);
    for (let i = 0; i < 5; i++)
      add(cube, 0xe2ac61, 0, 0.839 + i * 0.055, -0.631, 0.459, 0.024, 0.294);
    for (let i = 0; i < 7; i++)
      add(
        new T.IcosahedronGeometry(0.063, 1),
        i % 2 ? 0xffb724 : 0xffd845,
        0.062 * (i - 3),
        1.098,
        -0.628 + 0.05 * Math.sin(i * 3),
      );
    add(cube, ink, 0, 0.811, 0.57, 0.298, 0.032, 0.53);
    for (let s of [-1, 1])
      tube(silver, [s * 0.068, r, 0.57], [s * 0.129, 0.81, 0.685], 0.014);
  }
  if (rough) {
    add(drum, white, 0, 0.562, 0.047, 0.102, 0.216, 0.102, 0.23);
    add(drum, 0x3882e6, 0, 0.679, 0.068, 0.071, 0.052, 0.071);
  }
  if (bmx)
    for (let a of [-1, 1])
      add(drum, silver, 0, r, a * axle, 0.062, 0.37, 0.062, 0, 0, pi / 2);
  const wheel = paintGroup(),
    crank = paintGroup();
  wheel.add(
    new T.TorusGeometry(r - 0.038, rough ? 0.044 : 0.034, 8, 40),
    rubber,
    0,
    0,
    0,
    1,
    1,
    1,
    0,
    pi / 2,
  );
  wheel.add(
    new T.TorusGeometry(r - 0.077, 0.014, 6, 36),
    bmx ? mangoYellow : silver,
    0,
    0,
    0,
    1,
    1,
    1,
    0,
    pi / 2,
  );
  for (let i = 0; i < 10; i++)
    wheel.add(
      cube,
      silver,
      0,
      0,
      0,
      0.009,
      0.009,
      r * 2 - 0.151,
      (i * pi) / 10,
    );
  wheel.add(drum, ink, 0, 0, 0, 0.096, 0.139, 0.096, 0, 0, pi / 2);
  wheel.add(cube, 0xffb500, 0, 0, r * 0.56, 0.025, 0.025, 0.078);
  for (let s of [-1, 1]) {
    crank.add(cube, silver, s * 0.107, 0.08 * s, 0, 0.028, 0.176, 0.03);
    crank.add(cube, ink, s * 0.145, 0.16 * s, 0, 0.132, 0.04, 0.058);
  }
  const result = new T.Group(),
    tyreMesh = wheel.merge(),
    gears = crank.merge();
  gears.name = "crank";
  gears.position.set(...hub);
  result.add(merge(), gears);
  for (let s of [-1, 1]) {
    let tire = tyreMesh.clone();
    tire.name = s < 0 ? "front" : "rear";
    tire.position.set(0, r, s * axle);
    result.add(tire);
  }
  return result;
}
const mangoYellow = 0xffc02c;
// The rider's feet follow the opposed cranks. Bend the two leg segments toward the handlebars.
export function ridePose(p, vehicle, active) {
  const enabled = !!active && !!fleet[vehicle.userData.model]?.bike;
  if (!enabled && !p.riding) return;
  if (!p.pedalLegs) {
    p.pedalLegs = [];
    for (let i of [0, 2]) {
      let pieces = [];
      for (let j = 0; j < 3; j++) {
        let mesh = new T.Mesh(
          soft,
          p.limbs[i].children[j === 2 ? 2 : 0].material,
        );
        mesh.castShadow = true;
        pieces.push(mesh);
        p.add(mesh);
      }
      p.pedalLegs.push(pieces);
    }
  }
  p.riding = enabled;
  for (let i = 0; i < 2; i++) {
    const [thigh, shin, shoe] = p.pedalLegs[i],
      side = i ? 1 : -1;
    thigh.visible = shin.visible = shoe.visible = enabled;
    p.limbs[i * 2].visible = !enabled;
    if (!enabled) continue;
    let a = vehicle.userData.pedal || 0;
    const hip = new T.Vector3(0.145 * side, 0.877, 0);
    const foot = new T.Vector3(
      0.145 * side,
      0.224 + side * 0.16 * Math.cos(a),
      -0.19 + side * 0.16 * Math.sin(a),
    );
    let knee = hip.clone().lerp(foot, 0.5);
    const reach = hip.distanceTo(foot);
    knee.z -= Math.sqrt(Math.max(0.01, 0.431 * 0.431 - (reach * reach) / 4));
    for (const [segment, start, end] of [
      [thigh, hip, knee],
      [shin, knee, foot],
    ]) {
      const d = end.clone().sub(start);
      segment.position.copy(start).lerp(end, 0.5);
      segment.scale.set(0.189, d.length() + 0.042, 0.182);
      segment.quaternion.setFromUnitVectors(
        new T.Vector3(0, 1, 0),
        d.normalize(),
      );
    }
    shoe.position.copy(foot);
    shoe.position.z -= 0.042;
    shoe.scale.set(0.189, 0.112, 0.29);
    p.limbs[i * 2 + 1].rotation.x = 1.047;
  }
  if (enabled) {
    p.position.copy(vehicle.position);
    p.position.y += 0.165;
    p.rotation.y = vehicle.rotation.y;
    p.translateZ(0.21);
  }
}

const ironColor = 0x35464d;
export function mount(container, k, driven = false) {
  const key = driven && !fleet[k].bike ? k + fleet.length : k;
  if (!prototypes.has(key))
    prototypes.set(key, fleet[k].bike ? bicycle(k) : carModel(k, driven));
  container.children.forEach((o) => {
    if (o.name === "tail") o.material.dispose();
  });
  container.clear();
  const clone = prototypes.get(key).clone();
  for (let part of [...clone.children]) {
    if (part.name === "tail") part.material = part.material.clone();
    container.add(part);
  }
  container.userData.cabin = driven && !fleet[k].bike;
  container.userData.model = k;
  container.userData.pedal = 0;
}
export function roll(group, speed, steer, dt, brake) {
  let r = fleet[group.userData.model]?.r || 0.35;
  for (let p of group.children) {
    if (p.name === "front" || p.name === "rear") {
      p.rotation.order = "YXZ";
      p.rotation.x -= (speed * dt) / r;
      if (p.name === "front") p.rotation.y = -steer * 0.41;
    }
    if (p.name === "crank") {
      p.rotation.x -= speed * dt * 1.2;
      group.userData.pedal = p.rotation.x;
    }
    if (p.name === "tail") p.material.color.setHex(brake ? 0xff5837 : 0x951a20);
  }
}
