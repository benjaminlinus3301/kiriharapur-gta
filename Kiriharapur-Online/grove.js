import * as T from "three";
import { fittings } from "./places.js";
const { sin, cos, PI } = Math;

export function grove(env) {
  const { scene, box, ball, cyl, solid, trees } = env;
  const { beam, bench, wall, wires, crown } = fittings(env);
  let seed = 12983;
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const leaves = [0x244c37, 0x2e6038, 0x456e34, 0x598337, 0x749641];
  // Broad, slightly leaning trunk with buttresses, two short cut limbs, and
  // curtains of fine aerial roots following the spreading branches.
  const X = 60,
    Z = 1;
  solid.push([X, Z, 1.42, 1.52, "wood"]);
  trees.push([X, Z, 10.2, "crown"]);
  for (let i = 0; i < 14; i++)
    trees.push([
      X + 8.1 * cos(i * 2.4),
      Z + 8.1 * sin(i * 2.4),
      7.6 + sin(i),
      "canopy",
    ]);
  const flecks = [],
    colors = [];
  function spray(p, size, color) {
    const col = new T.Color(color);
    for (let j = 0; j < 68; j++) {
      const a = r() * PI * 2,
        b = 2 * r() - 1,
        f = Math.sqrt(1 - b * b),
        rad = (0.41 + r() * 0.16) * size;
      const x = p[0] + sin(a) * f * rad,
        y = p[1] + b * rad * 0.7,
        z = p[2] + cos(a) * f * rad;
      const w = 0.07 + 0.21 * r(),
        u = cos(j) * w,
        v = sin(j) * w;
      flecks.push(
        x - u,
        y,
        z - v,
        x + u,
        y + 0.06,
        z + v,
        x + v,
        y - 0.22 - r() * 0.28,
        z - u,
      );
      const light = 0.66 + 0.5 * r();
      for (let n = 0; n < 3; n++)
        colors.push(col.r * light, col.g * light, col.b * light);
    }
  }
  for (let j = 0; j < 19; j++) {
    const a = j * 2.4,
      pt = (d, h, side = 0) => [
        X + d * sin(a) + h * 0.078 + side * cos(a),
        h,
        Z + d * cos(a) - side * sin(a),
      ];
    const bark = [0x5c4132, 0x664835, 0x826044, 0x503a2e][j % 4];
    const h = 5 + r() * 2,
      radius = 7 + r() * 4;
    beam(bark, pt(2.9, 0.04), pt(0.98, 1), 0.45);
    beam(bark, pt(1, 0.69), pt(0.56, 4.6), 0.81);
    beam(bark, pt(0.42, 3.63), pt(3.32, h), 0.97);
    beam(bark, pt(3.16, h), pt(radius, h + 1.43), 0.48);
    for (let k = 0; k < 5; k++) {
      const d = 2.35 + (k * (radius - 1.5)) / 5,
        top = 9.3 + r() * 1.6 - 0.23 * d,
        offset = (r() - 0.5) * 3;
      beam(bark, pt(d, h + (d - 3) * 0.18), pt(d + 0.85, top, offset), 0.23);
      const p = pt(d + 1.16, top, offset),
        size = 3.6 + 2.7 * r();
      ball(
        leaves[(j + k) % 4],
        ...p,
        size,
        size * 0.68,
        size,
        r(),
        a,
        r() * 0.38,
      );
      spray(p, size, leaves[1 + Math.floor(r() * 4)]);
    }
    const d = 4 + r() * (radius - 4),
      rootY = h + ((d - 3) * 1.43) / (radius - 3);
    for (let k = 0; k < 10; k++) {
      const off = r() * 1.05 - 0.55,
        drop = 0.5 + r() * (rootY - 1.45);
      beam(
        k % 3 ? 0x7c5334 : 0x563a24,
        pt(d, rootY + 0.18, off),
        pt(d + 0.14, rootY - drop, off + r() * 0.1),
        0.019 + r() * 0.04,
      );
    }
  }
  for (const [x, z] of [
    [63.8, 2.4],
    [57, -2],
    [65, -1],
    [58, 3],
  ]) {
    for (let j = 0; j < 6; j++)
      beam(
        0x664632,
        [x + 0.28 * cos(j), 0, z + 0.28 * sin(j)],
        [x + 0.21, 7.95, z],
        0.14 + 0.05 * r(),
      );
    solid.push([x, z, 0.27, 0.27, "wood"]);
  }
  for (const [a, b] of [
    [
      [59.4, 2, 1],
      [58.15, 3.3, 1.7],
    ],
    [
      [60, 3, 1],
      [61.6, 4.5, 0.8],
    ],
  ])
    beam(0x664734, a, b, 0.72);
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(flecks, 3));
  geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  const foliage = new T.Mesh(
    geo,
    new T.MeshBasicMaterial({ side: T.DoubleSide, vertexColors: true }),
  );
  scene.add(foliage);
  // Palm, banana plants and bamboo rails along the route into the clearing.
  function palm(x, z, h) {
    cyl(0x826344, x, h / 2, z, 0.54, h, 0.54);
    for (let y = 1; y < h; y += 0.42) cyl(0x624739, x, y, z, 0.59, 0.103, 0.59);
    for (let n = 0; n < 18; n++) {
      const a = n * 2.4,
        s = sin(a),
        c = cos(a);
      const pt = (d) => [
          x + s * d,
          h + 1.03 * d - (0.31 + r0) * d * d,
          z + c * d,
        ],
        r0 = 0.035 * (n % 5);
      beam(0x566937, pt(0), pt(1), 0.088);
      beam(0x566937, pt(1), pt(2.44), 0.06);
      const p = pt(1.86);
      ball(leaves[1 + (n % 4)], ...p, 1.46, 0.28, 2.32, 0, a, 0);
      for (let j = -3; j < 4; j++)
        beam(
          leaves[1 + (n % 4)],
          pt(1.6),
          [
            p[0] + s * 0.98 + c * j * 0.21,
            p[1] - 0.43,
            p[2] + c * 0.98 - s * j * 0.21,
          ],
          0.105,
        );
    }
    solid.push([x, z, 0.28, 0.28, "wood"]);
  }
  palm(61.9, 21, 9.35);
  palm(74, -4, 8.4);
  for (let i = 0; i < 7; i++) {
    const x = 48 + r() * 2,
      z = 11 + 1.98 * i,
      h = 2.45 + r() * 1.22;
    cyl(0x718142, x, h / 2, z, 0.36, h, 0.36);
    for (let j = 0; j < 8; j++) {
      const a = 2.39 * j;
      ball(
        leaves[j % 5],
        x + sin(a),
        h + r() * 0.87,
        z + cos(a),
        0.77,
        0.16,
        2.86,
        0.18,
        a,
        0.05,
      );
    }
  }
  for (let i = 0; i < 5; i++) {
    const x = 57 + i * 3;
    cyl(0xa1824f, x, 0.62, 23.5, 0.086, 1.34, 0.086);
    for (let y of [0.45, 0.94])
      beam(0xc4a26a, [x, y, 23.5], [x + 3, y + 0.1, 23.5], 0.07);
  }
  // Weathered bench and the two piles of sand just south of the roots.
  bench(63.7, 13.9, 0.02, 1, 0xb8ab92);
  for (const [x, z, sz] of [
    [61.3, 10.82, 3.8],
    [64.14, 11.45, 3.16],
    [69, -6, 2.68],
  ]) {
    for (let i = 0; i < 16; i++)
      ball(
        i % 2 ? 0xe5bc87 : 0xdcb37e,
        x + r() * 1.5 - 0.75,
        0.15 + r() * 0.35,
        z + r() * 1.2 - 0.6,
        sz,
        1.9 * r() + 0.97,
        sz * 0.88,
        0,
        i,
        0.12,
      );
    solid.push([x, z, sz * 0.52, sz * 0.46, "soft"]);
  }
  crown(72.8, 1, 1.07);
  crown(80, 12, 0.85);
  crown(92.6, 9.37, 1.1);
  for (const [x, z] of [
    [63, 19],
    [80, 17],
    [92, 25],
    [46, 23],
  ]) {
    beam(0x8b6c47, [x, 0, z], [x - 0.32, 5.72, z], 0.36);
    for (let j = 0; j < 7; j++) {
      const d = 2.5 * r() + 0.32,
        h = 5.2 + 2.9 * r(),
        a = j * 2.39;
      const p = [x + d * cos(a), h, z + d * sin(a)];
      beam(0x775337, [x - 0.19, 3 + r() * 1.7, z], p, 0.13);
      for (let i = -1; i < 2; i++)
        beam(
          0x79583e,
          p,
          [p[0] + cos(a + i), h + 0.9 + r(), p[2] + sin(a + i)],
          0.048,
        );
    }
  }
  // Small white compound behind the sand, lintel, gate and two yellow piers.
  wall(0xf6ecce, 65, 2.74, -10.7, 11.5, 5.45, 4.92);
  for (let j = -2; j <= 2; j++) {
    box(0x3c5148, 65 + j * 2.2, 3.89, -8.2, 1.15, 1.26, 0.1);
    box(0xe9d59c, 65 + j * 2.2, 4.59, -7.97, 1.48, 0.12, 0.66);
  }
  box(0xebdebd, 65, 5.56, -10.7, 12.05, 0.29, 5.6);
  wall(0xeae3d6, 59.75, 1.1, -6.8, 5.4, 2.2, 0.35);
  wall(0xeae3d6, 72.5, 1.1, -6.8, 10.1, 2.2, 0.35);
  for (const x of [62.6, 67.4]) wall(0xf5be52, x, 1.64, -6.8, 0.55, 3.28, 0.55);
  box(0x4f6361, 65, 1.25, -8.21, 3.4, 2.5, 0.18);
  wires(
    [
      [57, 28],
      [58.9, 16],
      [55.48, 4],
      [54, -9],
    ],
    6.8,
  );
  wires(
    [
      [68, 8.58],
      [80.1, 8.57],
      [90.6, 8.56],
      [96, 2.2],
    ],
    6.5,
  );
  // Irrigation canal, brick parapets, rushes and a sandy approach.
  box(0x619189, 85.5, 0.09, 9, 6.38, 0.04, 37);
  for (const s of [-1, 1]) {
    const x = 85.5 + s * 3.37;
    box(0x947a4f, x, 0.132, 9, 0.76, 0.1, 37);
    for (let i = 0; i < 105; i++) {
      const z = -9 + r() * 36;
      if (Math.abs(z - 6) < 2.9) continue;
      const a = x + (r() - 0.5) * 1.55;
      ball(0x887545, a, 0.17, z, 0.96, 0.49, 0.76);
      for (let k = 0; k < 4; k++)
        ball(
          [0xa99b45, 0x928433, 0x788337, 0x678345][k],
          a + r() * 0.48,
          0.46,
          z,
          0.126,
          r() * 1.65 + 0.37,
          0.11,
          r() - 0.5,
          0,
          r() - 0.5,
        );
    }
    const v = 6 + s * 2.29;
    wall(0x81412b, 85.5, 0.49, v, 8.9, 0.87, 0.31);
    for (let k = 0; k < 5; k++)
      for (let i = 0; i < 23; i++)
        box(
          [0xa96a4d, 0x894736, 0xb47355, 0x9e5641][i % 4],
          81.14 + 0.39 * i + 0.17 * (k % 2),
          0.25 + 0.154 * k,
          v,
          0.372,
          0.138,
          0.346,
        );
    box(0xb9a288, 85.5, 0.96, v, 9.14, 0.11, 0.43);
  }
  solid.push(
    [85.5, -2.85, 2.98, 6.41, "water"],
    [85.5, 18, 2.98, 9.49, "water"],
  );
  box(0xd0b388, 85.5, 0.076, 6, 10, 0.12, 4.63);
  for (let i = 0; i < 112; i++)
    box(
      i % 3 ? 0x79a595 : 0x98bba1,
      82.65 + r() * 5.6,
      0.113,
      -9 + r() * 36,
      0.15 + r() * 0.65,
      0.006,
      0.041,
    );
  for (let j = 0; j < 20; j++)
    box(
      j % 2 ? 0x779449 : 0x9b904a,
      71 + j * 0.53,
      0.047,
      19.6,
      0.42,
      0.038,
      10.4,
    );
}
