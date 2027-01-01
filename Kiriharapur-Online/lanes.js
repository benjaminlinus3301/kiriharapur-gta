import * as T from "three";
import { dargahName } from "./sanctuaries.js";
const { PI, sin, cos, abs, hypot } = Math;
// Paths are shared with both maps. Each pair is east and south in metres.
export const lanes = [
  [0, 13, -14, 13, -30, 12],
  [-20, 13, -20, 30],
  [
    54, 30, 54, 17, 54, 9, 53, 5, 51, 1, 49, -6, 50, -11, 55, -15, 64, -16, 77,
    -15, 90, -12, 112, -13, 123, -18,
  ],
  [53, 6, 74, 6, 83, 2, 90, -12],
  [82, 32, 96, 24, 105, 19, 106, 6, 104, -12],
  [92, -12, 93, -33, 96, -47, 94, -60, 89, -70, 77, -80, 74, -86],
  [91, -45, 110, -45, 122, -47],
  [49, -6, 45, -23, 40, -31, 27, -32],
  [64, -16, 65, -22, 70, -24],
];
// name, spawn, look direction, camera lift, pin, icon and short map label.
export const additions = [
  [
    dargahName,
    -23.76,
    16,
    0.075,
    2.93,
    -20.5,
    2,
    "dome",
    "Beside Warsu’s home",
  ],
  [
    "Party Square",
    105,
    21,
    0,
    2,
    105,
    9,
    "film",
    "Town radio and YouTube stage",
  ],
  [
    "Mural Lane",
    92,
    -7,
    0.49,
    1,
    99,
    -19,
    "school",
    "Painted walls and village houses",
  ],
  [
    "Old Tile House",
    69,
    -18,
    0.15,
    1.85,
    72,
    -30,
    "home",
    "Follow the brick path",
  ],
  [
    "Pump House",
    106,
    -42,
    0.12,
    1.42,
    109,
    -55,
    "hall",
    "Sheds beside the fields",
  ],
];
export const atStage = (x, z) => abs(x - 105) < 11 && z >= 7 && z < 25;
export function villageLanes({
  scene,
  box,
  cyl,
  ball,
  obj,
  solid,
  trees,
  tree,
  wallMaps,
}) {
  const cream = 0xffefda,
    iron = 0x314546,
    leaf = 0x168461,
    brick = 0x9d5136;
  let seed = 843;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function fixed(c, x, y, z, w, h, d, kind = "stone") {
    box(c, x, y, z, w, h, d);
    solid.push([x, z, w / 2, d / 2, kind]);
  }
  function branch(c, a, b, w, type = cyl) {
    const v = new T.Vector3(...b).sub(new T.Vector3(...a));
    const e = new T.Euler().setFromQuaternion(
      new T.Quaternion().setFromUnitVectors(
        new T.Vector3(0, 1, 0),
        v.clone().normalize(),
      ),
    );
    type(
      c,
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2,
      (a[2] + b[2]) / 2,
      w,
      v.length() + 0.012,
      w,
      e.x,
      e.y,
      e.z,
    );
  }
  function surface(x, y, z, w, h, draw, flat = false, angle = 0, repeats = 1) {
    let a = document.createElement("canvas");
    a.width = 1024;
    a.height = 512;
    const g = a.getContext("2d");
    draw(g);
    const map = new T.CanvasTexture(a);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 4;
    map.wrapT = T.RepeatWrapping;
    map.repeat.y = repeats;
    const m = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshLambertMaterial({ map }),
    );
    m.position.set(x, y, z);
    m.rotation.order = "YXZ";
    m.rotation.x = flat ? -PI / 2 : 0;
    m.rotation.y = angle;
    m.receiveShadow = true;
    scene.add(m);
    return m.material;
  }
  // Crop field, distinct grass blades and narrow block-paved path along its edge.
  box(0x66953e, 65, 0.018, 7, 48, 0.061, 39);
  box(0x45903f, 111, 0.022, -1, 35, 0.062, 18);
  for (const [X, Z, w, h, H] of [
    [65, 7, 48, 38, 0.24],
    [111, -1, 35, 18, 0.48],
  ]) {
    const vs = [],
      cs = [];
    for (let i = 0; i < 7100; i++) {
      let x = X + w * (rnd() - 0.5),
        z = Z + h * (rnd() - 0.5),
        l = 0.04 + rnd() * H;
      if (
        (X === 65 &&
          ((x < 56 && x > 46) || (z < 9 && z > 2 && x > 52 && x < 84))) ||
        (X === 111 && x > 101 && x < 109)
      )
        continue;
      const col = new T.Color([0x4f7c32, 0x678e39, 0x759d3c, 0x4b9434][i % 4]);
      for (let k = 0; k < 3; k++) {
        const a = rnd() * PI * 2,
          dx = 0.105 * cos(a),
          dz = 0.105 * sin(a);
        vs.push(
          x - dx,
          0.048,
          z - dz,
          x + dx,
          0.048,
          z + dz,
          x + dz,
          0.048 + l,
          z - dx,
        );
        cs.push(
          ...col.toArray(),
          ...col.toArray(),
          ...col.clone().multiplyScalar(1.73).toArray(),
        );
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(vs, 3));
    geo.setAttribute("color", new T.Float32BufferAttribute(cs, 3));
    geo.computeVertexNormals();
    const m = new T.Mesh(
      geo,
      new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }),
    );
    scene.add(m);
    m.userData.grass = [X, Z];
  }
  const material = (mud) =>
    surface(
      0,
      -2,
      0,
      1,
      1,
      (g) => {
        g.fillStyle = mud ? "#b0916b" : "#897762";
        g.fillRect(0, 0, 1024, 512);
        if (!mud)
          for (let j = 0; j < 9; j++)
            for (let i = -1; i < 9; i++) {
              g.fillStyle = ["#bcaa96", "#cab197", "#c3ae99", "#c9bba8"][
                Math.floor(rnd() * 4)
              ];
              g.fillRect(i * 128 + 64 * (j % 2), j * 57, 124, 54);
            }
        for (let i = 0; i < 24000; i++) {
          g.fillStyle = rnd() > 0.5 ? "#30150518" : "#fff6c52b";
          g.fillRect(rnd() * 1024, rnd() * 512, rnd() * 6, rnd() * 3);
        }
        if (mud)
          for (let u of [215, 790])
            for (let j = 0; j < 31; j++) {
              g.fillStyle = "#64482d13";
              g.fillRect(u + 30 * cos(j), j * 17, 73, 16);
            }
      },
      true,
    );
  const mats = [material(false), material(true)];
  for (const [i, p] of lanes.entries()) {
    const w = i === 0 ? 4.6 : i === 1 ? 4.2 : 3.84;
    for (let j = 2; j < p.length; j += 2) {
      let [a, b, c, d] = p.slice(j - 2, j + 2),
        l = hypot(a - c, b - d),
        r = Math.atan2(c - a, d - b);
      const geo = new T.PlaneGeometry(w, l + 1.64),
        uv = geo.attributes.uv;
      for (let k = 0; k < 4; k++) uv.setY(k, (uv.getY(k) * (l + 1.64)) / 2.7);
      const m = new T.Mesh(geo, mats[+(i > 2 || (i === 2 && j >= 20))]);
      m.rotation.order = "YXZ";
      m.rotation.x = -PI / 2;
      m.rotation.y = r;
      m.position.set((a + c) / 2, 0.081 + 0.0003 * (j + 2 * i), (b + d) / 2);
      m.receiveShadow = true;
      scene.add(m);
      if (i > 2 || (i === 2 && j >= 20))
        for (let k = 0; k < l / 5; k++) {
          let f = rnd(),
            u = (rnd() - 0.5) * 2.45;
          cyl(
            0x8c7e66,
            a + f * (c - a) + u * cos(r),
            0.099,
            b + f * (d - b) - u * sin(r),
            0.58 + rnd() * 0.56,
            0.012,
            1.32,
            0,
            r,
          );
        }
    }
  }
  // Banyan. A fluted base forks into spreading limbs with suspended roots.
  const X = 60,
    Z = 1;
  solid.push([X, Z, 1.58, 1.56, "wood"]);
  cyl(0x624432, X, 2.88, Z, 2.48, 5.76, 2.49);
  for (let j = 0; j < 17; j++) {
    let a = j * 2.4,
      u = sin(a),
      v = cos(a),
      h = 6 + rnd() * 2,
      r = 6 + rnd() * 5;
    const point = (d, y) => [X + u * d, y, Z + v * d];
    branch(0x664832, point(3.6, -0.1), point(1.12, 1.35), 0.56);
    branch(
      j % 3 ? 0x745338 : 0x523926,
      point(1.21, 0.74),
      point(0.86, 4.37),
      0.71,
    );
    branch(0x634430, point(0.59, 3.82), point(3.67, h), 1.07);
    branch(0x5b3c29, point(3.5, h), point(r, h + 1.47), 0.53);
    branch(0x6b4a33, point(r * 0.6, h + 0.35), point(r * 0.6, h + 3), 0.34);
    for (let k = 0; k < 5; k++) {
      let [x, y, z] = point(r * 0.59 + rnd() * r * 0.34, h + rnd() * 1.7);
      ball(
        [0x295f33, 0x396629, 0x517d31, 0x2f5627, 0x548732][k],
        x,
        y + 2,
        z,
        5.84,
        4.8,
        5.63,
        rnd(),
        a,
        rnd(),
      );
    }
    for (let k = 0; k < 5; k++) {
      const d = 2.91 + rnd() * (r - 3),
        height = h + (1.36 * (d - 3)) / (r - 3),
        l = rnd() * 5.46 + 0.37;
      branch(
        k % 2 ? 0x704832 : 0x544325,
        point(d, height + 0.2),
        point(d + 0.16, height - l),
        0.032 + rnd() * 0.045,
      );
    }
  }
  trees.push([X, Z, 12.6, "crown"]);
  for (let [x, z] of [
    [63, 4],
    [57, -2],
    [65, -1],
    [58, 3],
  ]) {
    for (let j = 0; j < 5; j++)
      branch(
        0x624539,
        [x + 0.26 * cos(j * 2), 0, z + 0.26 * sin(j * 2)],
        [x, 7.5, z],
        0.176,
      );
    solid.push([x, z, 0.29, 0.29, "wood"]);
  }
  for (let [x, z] of [
    [44, 4],
    [44, 11],
    [45, -12],
    [77, 1],
    [79, -6],
    [113, -25],
    [123, -23],
    [83, -38],
    [78, -51],
    [48, -42],
    [-16, 22],
    [-24, 23],
  ])
    tree(x, z);
  // Small white vent shelter with triangular lattices visible at the edge of the field.
  fixed(cream, 77, 1.87, 11, 4.68, 3.74, 4.68);
  box(leaf, 77, 3.81, 11, 4.92, 0.17, 4.92);
  for (let k = 0; k < 4; k++)
    for (let j = 0; j < 10 - k * 2; j++) {
      box(
        0x674d39,
        75.3 + 0.37 * (k + j),
        2.96 - 0.29 * k,
        13.36,
        0.16,
        0.15,
        0.04,
      );
      box(
        0x674d39,
        74.64,
        2.96 - 0.29 * k,
        9.3 + 0.37 * (k + j),
        0.04,
        0.15,
        0.16,
      );
    }
  // Old limewash house, tile hips and corner pavilion from both winter photos.
  function hip(x, z, w, d, h, height) {
    fixed(0xb9a690, x, h / 2, z, w, h, d);
    box(0x796958, x, h - 0.35, z, w + 0.24, 0.34, d + 0.24);
    let geo = new T.ConeGeometry(0.7071, height, 4);
    geo.rotateY(PI / 4);
    const roof = new T.Mesh(
      geo,
      new T.MeshLambertMaterial({ color: 0x6b3c2b }),
    );
    roof.scale.set(w + 0.8, 1, d + 0.8);
    roof.position.set(x, h + height / 2, z);
    roof.castShadow = true;
    scene.add(roof);
    for (let s of [-1, 1]) {
      for (let j = -9; j <= 9; j++) {
        let u = j / 9,
          c = [0x754033, 0x95543d, 0xb66949, 0x784131][Math.floor(rnd() * 4)];
        branch(
          c,
          [x, h + height, z],
          [x + u * (w / 2 + 0.4), h, z + s * (d / 2 + 0.4)],
          0.116,
        );
        branch(
          c,
          [x, h + height, z],
          [x + s * (w / 2 + 0.4), h, z + u * (d / 2 + 0.4)],
          0.117,
        );
      }
    }
    cyl(iron, x, h + height + 0.18, z, 0.14, 0.64, 0.14);
    box(0x403431, x, 1.3, z + d / 2, 1.47, 2.62, 0.133);
    for (let s of [-1, 1])
      box(0x504136, x + s * w * 0.33, h - 0.96, z + d / 2, 0.45, 0.26, 0.095);
  }
  hip(72, -30, 7.26, 6.4, 5.73, 2.01);
  hip(78, -28, 2.82, 3.32, 2.93, 0.95);
  fixed(0xab997d, 72, 1.02, -25.92, 13, 2.04, 0.37);
  for (let i = 0; i < 100; i++) {
    let x = 66 + rnd() * 14,
      z = -25.65 + rnd() * 1.29;
    ball(
      i % 2 ? 0x45813d : 0x5d9139,
      x,
      0.65 + rnd() * 0.6,
      z,
      0.67,
      1.86,
      0.1,
      rnd() - 0.5,
      rnd(),
      rnd() * 1.7 - 0.85,
    );
  }

  // Primary-school compound on the field edge. Illustrated plaster panels face the lane.
  fixed(cream, 108.65, 1.27, -18, 23.8, 2.54, 0.25);
  box(leaf, 108.65, 2.59, -18, 24, 0.13, 0.41);
  surface(108.65, 1.36, -17.86, 23.74, 2.1, (g) => {
    g.scale(1, 5.3);
    for (let j = 0; j < 10; j++) {
      let x = j * 102.4;
      g.fillStyle = j < 5 ? "#ebcf78" : "#e9ddbb";
      g.fillRect(x, 0, 101, 99);
      if (j < 5) {
        g.strokeStyle = ["#984e32", "#325836", "#24484d", "#4b2825", "#283c56"][
          j
        ];
        g.lineCap = "round";
        g.lineWidth = 6;
        g.beginPath();
        g.arc(x + 51, 23, 7, 0, 2 * PI);
        g.stroke();
        for (let s of [-1, 1]) {
          g.beginPath();
          g.moveTo(x + 51, 32);
          g.lineTo(x + 51 + 24 * s, 47 - j * 6);
          g.lineTo(x + 51 + 34 * s, 18 + 7 * j);
          g.stroke();
          g.beginPath();
          g.moveTo(x + 51, 32);
          g.lineTo(x + 51, 60);
          g.lineTo(x + 51 + 28 * s, 80);
          g.lineTo(x + 51 + 13 * s, 80);
          g.stroke();
        }
      } else {
        g.fillStyle = "#40718f";
        g.fillRect(x + 8, 19, 87, 66);
        g.fillStyle = "#f3de9a";
        g.font = "bold 11px sans-serif";
        g.fillText(
          ["स्वच्छ गाँव", "शिक्षा", "स्वास्थ्य", "जल बचाओ", "हरियाली"][j - 5],
          x + 20,
          37,
          66,
        );
        for (let k = 0; k < 4; k++)
          g.fillRect(x + 18, 46 + k * 8, 51 + rnd() * 16, 2);
      }
    }
  });
  for (let i = 0; i <= 10; i++)
    box(cream, 96.8 + 2.37 * i, 1.28, -17.84, 0.093, 2.51, 0.11);
  fixed(cream, 102, 2.16, -25, 13, 4.32, 7.4);
  box(leaf, 102, 4.32, -25, 13.5, 0.17, 8);
  box(0x9a3b31, 102, 0.36, -21.19, 13, 0.72, 0.29);
  for (let j = -2; j <= 2; j++) {
    box(0x305268, 102 + j * 2.4, 2.01, -21.2, 1.23, 2.08, 0.21);
    box(iron, 102 + j * 2.4, 3.71, -21.2, 0.71, 0.39, 0.21);
  }
  fixed(0xe1c29a, 84, 3.38, -22, 10.3, 6.76, 6.48);
  for (let y of [3.51, 6.87])
    for (let k = 0; k < 3; k++)
      box(
        0xb79774,
        84,
        y + k * 0.134,
        -20.95,
        10.9 + 0.17 * k,
        0.14,
        8.75 + 0.24 * k,
      );
  for (let j = 0; j < 4; j++) {
    fixed(0xceae86, 79.45 + j * 3.05, 1.71, -16.98, 0.33, 3.44, 0.38);
    box(iron, 80.1 + j * 2.56, 5.18, -18.73, 1.03, 1, 0.18);
    for (let k = -2; k <= 2; k++)
      box(0xc39969, 80.1 + j * 2.56 + k * 0.189, 5.18, -18.62, 0.04, 1, 0.04);
  }
  fixed(0xf3e6d2, 86.2, 1.87, -5, 7.45, 3.74, 6);
  box(0xad5147, 86.2, 0.42, -8.04, 7.48, 0.84, 0.12);
  box(iron, 86.2, 1.56, -8.14, 2.15, 3.12, 0.2);
  for (let k = 0; k < 11; k++)
    box(0xb98a4f, 85.2 + k * 0.2, 1.56, -8.27, 0.035, 2.97, 0.04);
  for (let j = 0; j < 5; j++)
    box(iron, 82.64 + 1.78 * j, 4.35, -7.93, 0.21, 1.27, 0.22);
  for (let y of [4, 4.43, 4.86]) box(iron, 86.2, y, -7.93, 7.26, 0.068, 0.065);
  // Short exposed brick boundary, corner pillars and electric lines.
  const wall = new T.Mesh(
    new T.BoxGeometry(0.42, 1.95, 7.84),
    new T.MeshLambertMaterial({ map: wallMaps[0] }),
  );
  wall.position.set(90.2, 0.95, -4.5);
  wall.castShadow = true;
  scene.add(wall);
  solid.push([90.2, -4.5, 0.21, 3.92]);
  const poles = [
    [52, 22],
    [47, -4],
    [59, -17.5],
    [76, -12.6],
    [90, -15],
    [95, -32],
    [93, -49],
    [85, -69],
    [78, -86],
  ];
  for (let i = 0; i < poles.length; i++) {
    const [x, z] = poles[i];
    fixed(0x897d6f, x, 3.65, z, 0.2, 7.3, 0.2);
    box(iron, x, 6.73, z, 2, 0.11, 0.1);
    for (let dx of [-0.86, 0, 0.86]) {
      cyl(iron, x + dx, 6.89, z, 0.12, 0.37, 0.12);
      if (!i) continue;
      let [a, b] = poles[i - 1];
      const p = (f) => [
        a + dx + (x - a) * f,
        7.04 - sin(f * PI) * 0.74,
        b + (z - b) * f,
      ];
      for (let j = 0; j < 7; j++)
        branch(iron, p(j / 7), p((j + 1) / 7), 0.034, box);
    }
  }
  for (let [x, z] of [
    [80, -16.3],
    [95.7, -16.25],
  ]) {
    fixed(iron, x, 4, z, 0.127, 8, 0.127);
    if (x === 80) box(0x32628c, x, 7.9, z, 1.68, 0.11, 1.16, 0.45);
    for (let k = 0; k < 4; k++) {
      let a = (k * PI) / 2;
      box(
        0xfff5ce,
        x + 0.41 * sin(a),
        7.72,
        z + 0.41 * cos(a),
        0.57,
        0.44,
        0.16,
        0.55,
        a,
      );
    }
  }
  // Shuttered pump station with exposed roof trusses, outbuildings and a transformer.
  fixed(cream, 109, 2.34, -55, 15.4, 4.68, 7);
  for (let j = -1; j <= 1; j++) {
    let u = 109 + j * 4.91;
    box(0x83949d, u, 1.93, -51.45, 3.69, 3.74, 0.16);
    for (let k = 0; k < 24; k++)
      box(0x526979, u, 0.16 + k * 0.151, -51.35, 3.68, 0.035, 0.02);
  }
  for (let z of [-58.4, -55, -51.6]) {
    branch(iron, [101, 4.7, z], [117, 4.7, z], 0.105);
    for (let j = -8; j < 8; j++) {
      const top = (i) => 4.86 + 1.7 * (1 - abs(i) / 8);
      branch(iron, [109 + j, top(j), z], [110 + j, top(j + 1), z], 0.111);
      branch(iron, [109 + j, top(j), z], [109 + j, 4.67, z], 0.059);
      branch(iron, [109 + j, 4.67, z], [110 + j, top(j + 1), z], 0.06);
    }
  }
  for (let x of [99, 118]) {
    fixed(0xe8e6db, x, 1.3, -49.35, 2.61, 2.6, 2.66);
    box(0x808b8a, x, 2.66, -49.35, 2.84, 0.14, 2.93);
    box(iron, x, 1.09, -48, 0.91, 2.19, 0.16);
  }
  fixed(0x265e89, 96, 1.21, -54, 1.76, 2.42, 1.62);
  for (let k = 0; k < 9; k++)
    box(0x163c55, 95.25 + 0.18 * k, 1.57, -53.1, 0.11, 1.31, 0.31);
  fixed(brick, 120, 2, -62, 7.6, 4, 6);
  box(0x4c3b2d, 120, 1.61, -58.94, 5.8, 3.19, 0.12);
  for (let j = 0; j < 12; j++)
    ball(0x908174, 113 + rnd() * 4, 0.07, -49 + rnd() * 2, 1.9, 1.2, 1.6);
  for (let j of [-1, 1])
    for (let k of [-1, 1])
      branch(
        iron,
        [126 + j * 3, 0, -64 + k * 3],
        [126 + 0.43 * j, 21, -64 + 0.43 * k],
        0.21,
      );
  for (let j = 0; j < 10; j++) {
    let w = 3 - 0.24 * j;
    for (let s of [-1, 1])
      branch(
        iron,
        [126 - w, 2 * j, -64 + s * w],
        [126 + w - 0.23, 2 * j + 2, -64 + s * (w - 0.24)],
        0.087,
      );
  }
  for (let y of [13, 16, 19]) box(iron, 126, y, -64, 8, 0.19, 0.18);
  // Palm court, stepped boundary and the pointed orange tower near the pond.
  for (let j = -4; j <= 4; j++) {
    if (!j) continue;
    let u = 66 + j * 2.58;
    fixed(cream, u, 1, -90.18, 2.58, 2, 0.22);
    box(cream, u + 1.16, 1.44, -90.18, 0.34, 2.88, 0.35);
    box(leaf, u, 2.37, -90.18, 2.58, 0.065, 0.12);
    for (let k = 0; k < 17; k++)
      box(0x7eb7a0, u - 1.23 + k * 0.15, 2.16, -90.18, 0.037, 0.43, 0.04);
  }
  for (let [a, b] of [
    [57, -94],
    [60, -98],
    [72, -94],
    [75, -97],
    [78, -9],
  ]) {
    const h = 10 + 3 * rnd();
    fixed(0x8b674c, a, h / 2, b, 0.42, h, 0.42, "wood");
    for (let j = 0; j < 24; j++)
      cyl(0xb08a63, a, 0.44 + (j * h) / 24, b, 0.52, 0.057, 0.52);
    for (let j = 0; j < 14; j++) {
      const ang = j * 2.4;
      for (let i = 0; i < 9; i++) {
        let d = 0.34 * i;
        ball(
          j % 2 ? 0x406535 : 0x628137,
          a + sin(ang) * d,
          h + 1.32 * sin(i * 0.45) + (j % 3) * 0.37,
          b + cos(ang) * d,
          0.47,
          0.26,
          0.93,
          0.32 * i - 1.16,
          ang,
        );
      }
    }
  }
  return partyStage(scene, fixed, box, cyl, surface);
}
function partyStage(scene, fixed, box, cyl, surface) {
  const dark = 0x182235;
  box(0x423841, 105, 0.028, 15, 21, 0.088, 18);
  fixed(dark, 105, 4.47, 6.8, 14.22, 8.82, 0.6);
  for (let side of [-1, 1]) {
    let x = 105 + side * 8.4;
    fixed(dark, x, 2.5, 7.5, 2.13, 5, 1.7);
    for (let j = 0; j < 3; j++) {
      cyl(0x515671, x, 0.91 + 1.53 * j, 8.4, 1.37, 0.18, 1.37, PI / 2);
      cyl(0x211c31, x, 0.91 + 1.53 * j, 8.52, 1.14, 0.18, 1.14, PI / 2);
      cyl(0xa75376, x, 0.91 + 1.53 * j, 8.62, 0.43, 0.12, 0.43, PI / 2);
    }
    for (let b of [6, 21]) {
      fixed(0x3a384a, x, 4.68, b, 0.22, 9.36, 0.24);
      box(dark, 105, 9.32, b, 17.38, 0.21, 0.29);
      for (let i = 0; i < 15; i++)
        box(
          [0xffb566, 0x87ecfc, 0xf36a7b][i % 3],
          97.3 + i * 1.1,
          9.02,
          b,
          0.4,
          0.54,
          0.39,
          0.5,
        );
    }
  }
  let title = "Party Square";
  function stageArt(g) {
    g.fillStyle = "#131435";
    g.fillRect(0, 0, 1024, 512);
    for (let j = 0; j < 120; j++) {
      const t = j / 120;
      g.fillStyle = "hsl(" + (317 + 86 * t) + ",86%,65%)";
      g.fillRect(
        512 - Math.sqrt(1 - (2 * t - 1) ** 2) * 144,
        56 + j * 2.4,
        Math.sqrt(1 - (2 * t - 1) ** 2) * 288,
        j > 82 ? 1.3 : 3,
      );
    }
    for (let j = 0; j < 58; j++) {
      let h = 41 + 36 * sin(j * 0.31) + 27 * sin(j * 0.71);
      g.fillStyle = j % 2 ? "#4cbad7" : "#a77ae6";
      g.fillRect(j * 18, 452 - h, 11, h + 60);
    }
    g.fillStyle = "#fff6d5";
    g.textAlign = "center";
    g.font = "bold 34px sans-serif";
    g.fillText("K I R I H A R A P U R", 512, 200);
    g.font = "italic 900 108px sans-serif";
    g.fillText(title, 512, 313, 928);
    g.font = "bold 26px sans-serif";
    g.fillText(
      title === "Party Square"
        ? "TOWN RADIO    /    VIDEO"
        : "♫     ON AIR    •    TOWN RADIO",
      512,
      375,
    );
  }
  const mat = surface(105, 4.66, 7.13, 13.67, 7.68, stageArt);
  mat.emissiveMap = mat.map;
  mat.emissive.setHex(0xffffff);
  const tiles = new T.InstancedMesh(
    new T.BoxGeometry(1.44, 0.026, 1.44),
    new T.MeshBasicMaterial(),
    88,
  );
  for (let i = 0; i < 88; i++)
    tiles.setMatrixAt(
      i,
      new T.Matrix4().makeTranslation(
        97.5 + (i % 11) * 1.5,
        0.1,
        10 + 1.5 * Math.floor(i / 11),
      ),
    );
  scene.add(tiles);
  const still = globalThis.matchMedia?.(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  let last = -1;
  return (t, x, z, track) => {
    const label = track || "Party Square";
    if (title !== label) {
      title = label;
      stageArt(mat.map.image.getContext("2d"));
      mat.map.needsUpdate = true;
    }
    if (still) t = 0;
    if (hypot(x - 105, z - 12) > 55 || Math.floor(t * 4) === last) return;
    last = Math.floor(t * 4);
    for (let i = 0; i < 88; i++)
      tiles.setColorAt(
        i,
        new T.Color().setHSL(
          (0.6 + 0.061 * (i % 11) + t * 0.067) % 1,
          0.75,
          0.22 + 0.082 * sin(t * 2 + i * 0.91),
        ),
      );
    tiles.instanceColor.needsUpdate = true;
  };
}
