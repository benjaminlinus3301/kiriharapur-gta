import * as T from "three";
import { fittings } from "./places.js";
const { PI, sin, cos, abs, max, min } = Math;
const beige = 0xefd7a0,
  red = 0xbe4233,
  ink = 0x30333a,
  white = 0xfff4da,
  blue = 0x1a628f,
  grey = 0x69767b;
// X increases east along the platforms. The railway occupies the south edge.
export function railFloor(x, z) {
  if (z < 84.4) return 0;
  if (x >= 29.2 && x <= 32.8 && z >= 109.2 && z <= 136.8) return 7.56;
  if (x > 32.8 && x < 45.4 && (abs(z - 111) <= 1.8 || abs(z - 135) <= 1.8))
    return 0.72 + Math.floor((45.4 - x) / 0.35) * 0.19;
  if (z > 116 && z < 130) return 0;
  if (x < -20 || x > 126) return 0;
  if (z >= 106 && z <= 141) return 0.72;
  if (x >= 25 && x <= 88 && z >= 84.4)
    return min(0.72, 0.18 * (1 + Math.floor((z - 84.4) / 0.56)));
  return 0;
}
export const trackBlocked = (x, z) =>
  z > 115.84 && z < 130.16 && railFloor(x, z) < 7;
export function railway(env) {
  const { scene, box, cyl, ball, solid, tree, lamps } = env;
  const { beam, wall, bench, board, wires, crown } = fittings(env);
  const station = "कीड़िहरापुर";
  const y = 0.72;
  function slab(c, x, h, z, w, d, t = 0.1, rx = 0, rz = 0) {
    box(c, x, h - t / 2, z, w, t, d, rx, 0, rz);
  }
  // The approach sign, red-topped kilometre stone and the street opposite the station.
  for (const X of [17, 92]) {
    wall(white, X, 0.59, 82, 0.8, 1.02, 0.4);
    cyl(red, X, 1.1, 82, 0.79, 0.42, 0.79, PI / 2);
    board(station, X, 0.79, 81.79, 0.78, 0.33, PI, "#fff9e3", "#242926");
    board("1", X, 0.42, 81.79, 0.34, 0.31, PI, "#fff9e3", "#242926");
  }
  wires(
    [
      [4, 73.5],
      [22, 73.5],
      [40, 73.5],
      [72, 73.5],
      [94, 73.5],
      [116, 73.5],
    ],
    7.8,
  );
  for (let j = 0; j < 4; j++) {
    const x = 17 + j * 6.2;
    wall(
      [0xd0ac82, 0xcca383, 0xefe3bc, 0xcdb888][j],
      x,
      3.6,
      67,
      6.17,
      7.1,
      7.1,
    );
    box(ink, x, 1.74, 70.62, 4.8, 3.24, 0.1);
    box(0x636960, x, 3.39, 71, 6.35, 0.19, 1.6);
    box(0xb68058, x, 3.69, 71.5, 6.22, 0.18, 2);
    for (const dx of [-1.4, 1.4]) {
      box(0x544336, x + dx, 5.24, 70.59, 1.42, 2.34, 0.21);
      cyl(0x544336, x + dx, 6.35, 70.59, 1.39, 0.19, 1.42, PI / 2);
      for (const cy of [4.09, 4.37, 4.65])
        box(ink, x, cy, 72.38, 6.18, 0.043, 0.043);
      for (let i = -2; i <= 2; i++)
        box(ink, x + dx + 0.6 * i, 4.24, 72.38, 0.05, 1, 0.05);
    }
    box(0xa7654a, x, 7.21, 67, 6.27, 0.19, 7.39);
    wall(0xaf7a48, x, 1.11, 71.58, 3.75, 1.13, 1.1);
    for (let n = -2; n <= 2; n++)
      cyl(
        n % 2 ? 0xf0af3c : 0x76c4ab,
        x + 0.49 * n,
        1.88,
        71.62,
        0.31,
        0.41,
        0.31,
      );
  }
  crown(14.5, 73.2, 1.64);
  crown(37, 71.49, 1.44);
  bench(29, 73, 0.05, -1);
  for (let x of [7, 45, 71, 89, 102, 112, 118]) tree(x, 69);
  // Paved forecourt with a short stair and a sloping approach, boundary walls and railings.
  slab(0xbfa68f, 55, 0.087, 83.6, 78, 1.63, 0.061);
  slab(0xd3baa4, 56.5, y, 96.15, 63, 19.7, 0.77);
  for (let i = 0; i < 4; i++)
    slab(
      0xca9681,
      56.5,
      0.18 * (i + 1),
      84.68 + i * 0.56,
      63,
      0.56,
      0.18 * (i + 1),
    );
  for (let j = -14; j <= 14; j++)
    slab(0xbea791, 55 + j * 2, y + 0.003, 90.6, 0.036, 7.7, 0.006);
  for (let x of [40, 73]) {
    const w = x === 40 ? 21.6 : 28;
    wall(beige, x, 1.34, 86.6, w, 1.29, 0.32);
    for (let j = -w / 2; j <= w / 2; j += 0.23)
      box(ink, x + j, 2.56, 86.6, 0.047, 1.24, 0.045);
    for (let h of [2, 2.96, 3.13]) box(ink, x, h, 86.6, w, 0.07, 0.06);
    for (let j = -w / 2; j <= w / 2; j += 4.2)
      box(red, x + j, 1.32, 86.6, 0.49, 1.31, 0.49);
  }
  for (let x of [50.8, 59]) wall(red, x, 1.34, 86.6, 0.49, 1.35, 0.47);
  for (let x of [51.94, 58.1]) cyl(grey, x, 1.18, 86.28, 0.112, 1.29, 0.112);
  box(grey, 52.52, 1.78, 86.28, 1.35, 0.11, 0.12);
  box(grey, 57.52, 1.78, 86.28, 1.35, 0.11, 0.12);
  for (let j = 0; j < 4; j++)
    slab(
      0xb98273,
      55,
      0.18 * (j + 1) + 0.008,
      84.68 + 0.56 * j,
      8,
      0.56,
      0.018,
    );
  crown(37, 90, 1.62);
  crown(83, 90, 1.25);
  crown(20, 95, 1.4);
  crown(108, 101, 1.72);
  wall(0xa19788, 61, 1.29, 85.98, 1.32, 1.45, 0.78);
  box(ink, 61, 2.04, 85.97, 1.47, 0.11, 0.96);
  // Weathered single-storey wings, shaded portals and rooftop panels.
  const wings = [
    [29, 50.9],
    [59.1, 70],
    [77, 89],
  ];
  for (const [left, right] of wings) {
    const x = (left + right) * 0.5,
      w = right - left;
    wall(beige, x, 3.46, 100, w, 5.5, 11.9);
    for (let z of [94.02, 105.98]) {
      box(0x977655, x, 1.12, z, w, 0.69, 0.14);
      for (let u = left + 1.56; u < right - 0.65; u += 3.22) {
        box(0x4a4341, u, 3.51, z, 1.28, 1.69, 0.13);
        for (let n = -2; n <= 2; n++)
          box(0x71716b, u + n * 0.213, 3.51, z, 0.047, 1.69, 0.2);
        box(red, u, 4.46, z, 1.62, 0.164, 0.58);
      }
      for (let u = left + 0.21; u < right; u += 6.4)
        box(red, u, 3.45, z, 0.33, 5.47, 0.18);
    }
  }
  slab(beige, 59, 6.36, 100, 60.95, 12.71, 0.4);
  box(red, 59, 6.34, 93.66, 61, 0.24, 0.31);
  box(red, 59, 6.34, 106.34, 61, 0.24, 0.31);
  for (const x of [55, 73.5]) {
    const span = x === 55 ? 8.19 : 7.08;
    for (const s of [-1, 1]) {
      wall(ink, x + s * (span / 2 - 0.31), 3.11, 92.18, 0.62, 4.91, 0.61);
      box(0x525053, x + s * (span / 2 - 0.31), 1.15, 92.18, 0.82, 0.98, 0.81);
    }
    box(ink, x, 5.32, 92.16, span, 0.76, 0.68);
    box(beige, x, 5.8, 93.11, span + 0.83, 0.44, 3.28);
    box(red, x, 6.04, 93.11, span + 1.03, 0.15, 3.36);
    board(station, x, 5.31, 91.797, 3.6, 0.68, PI, "#282631", "#faf5d8");
    box(red, x, 7, 94.38, 3.12, 1.47, 0.35);
    board(
      station,
      x,
      7,
      94.19,
      2.83,
      1.22,
      PI,
      "#fff2d6",
      "#34271f",
      "KIRIHARAPUR",
    );
    // Three through arches across each ticket lobby.
    for (const s of [-1, 0, 1]) {
      const c = x + (s * span) / 3,
        rad = span / 6 - 0.22;
      for (let i = 0; i < 21; i++) {
        const a = ((i - 10) * PI) / 21;
        const top = 3.2 + 1.12 * cos(a);
        box(
          beige,
          c + sin(a) * rad,
          (top + 6.08) * 0.5,
          105.58,
          0.028 + cos(a) * rad * 0.159,
          6.08 - top,
          0.53,
        );
        box(
          0xd2b185,
          c + sin(a) * rad,
          top,
          105.57,
          rad * 0.18,
          0.17,
          0.58,
          0,
          0,
          -a,
        );
      }
    }
    for (let i of [-1.5, -0.5, 0.5, 1.5]) {
      const u = x + (i * span) / 3,
        w = 0.445;
      wall(0x575458, u, 1.87, 105.58, w, 2.35, 0.64);
      box(beige, u, 4.56, 105.58, w, 3.09, 0.6);
    }
    box(red, x, 5.58, 105.59, span, 1.04, 0.66);
    board("निकास  •  EXIT", x, 4.91, 105.94, 2.1, 0.44);
    for (let i = -1; i <= 1; i++)
      box(0xe5ded2, x + i * 2.13, 0.738, 100, 1.97, 0.024, 11.74);
  }
  board("टिकट  •  TICKETS", 62, 4.92, 93.84, 3.95, 0.63, PI);
  for (let j = 0; j < 5; j++) {
    const x = 58 + j * 3.61;
    slab(0x253e56, x, 7.69, 97.85, 3.55, 4.82, 0.12, -0.44, 0.11);
    for (let i = -2; i <= 2; i++)
      box(
        grey,
        x + i * 0.83,
        7.71 + i * 0.089,
        97.85,
        0.035,
        0.114,
        4.78,
        -0.44,
      );
    for (let s of [-1, 1]) box(grey, x + s, 7.41, 99.66, 0.086, 2.18, 0.11);
  }
  // Three continuous lines with ballast, rail fastenings and catenary.
  slab(0x605650, 0, 0.053, 123, 454, 14, 0.16);
  for (const z of [118.3, 123, 127.7]) {
    for (let x = -182; x <= 182; x += 0.84)
      box(0x968d80, x, 0.079, z, 0.221, 0.09, 2.73);
    for (let s of [-1, 1]) {
      box(0x4f4949, 0, 0.189, z + s * 0.85, 448, 0.177, 0.117);
      box(0xbdbbb2, 0, 0.284, z + s * 0.85, 448, 0.044, 0.114);
    }
    box(0x3e3b36, 0, 5.99, z, 400, 0.034, 0.034);
    box(0x4a4039, 0, 6.34, z, 400, 0.022, 0.022);
  }
  for (let x = -155; x < 184; x += 24) {
    for (const z of [115.2, 130.8]) {
      for (let u of [-0.31, 0.31]) box(grey, x + u, 4.24, z, 0.09, 8.48, 0.12);
      for (let i = 0; i < 8; i++)
        box(
          grey,
          x,
          i + 1.08,
          z,
          0.056,
          1.19,
          0.058,
          0,
          0,
          i % 2 ? 0.55 : -0.55,
        );
    }
    for (let v of [7.72, 8.29]) box(grey, x, v, 123, 0.38, 0.094, 16);
    for (let i = 0; i < 22; i++)
      box(
        grey,
        x,
        8.01,
        115 + i * 0.75,
        0.058,
        0.98,
        0.071,
        i % 2 ? 0.9 : -0.9,
      );
    for (let z of [118.3, 123, 127.7]) {
      box(ink, x, 6.9, z, 0.072, 1.8, 0.08);
      beam(ink, [x, 6.09, z], [x, 7.56, z + 1.01], 0.063);
      cyl(ink, x, 7.49, z, 0.211, 0.46, 0.21);
    }
  }
  for (let x = -28; x < 145; x += 6.5) tree(x, 145 + 4 * Math.sin(x) ** 2);
  // Small groups of waiting passengers, with cases beside their benches.
  // Their geometry shares the neighbourhood batches with the platform.
  function traveller(x, z, dir, shirt, seat) {
    const skin = 0xb66c44,
      hair = 0x281e1b,
      trousers = 0x2c3648;
    const y = 0.72 - (seat ? 0.24 : 0);
    box(shirt, x, y + 1.15, z, 0.51, 0.63, 0.32);
    ball(skin, x, y + 1.69, z, 0.46, 0.52, 0.44);
    ball(hair, x, y + 1.86, z - dir * 0.067, 0.52, 0.29, 0.51);
    for (const k of [-1, 1]) {
      const a = x + k * 0.14,
        t = z + dir * (seat ? 0.44 : 0.01);
      box(hair, x + k * 0.094, y + 1.69, z + dir * 0.21, 0.04, 0.045, 0.024);
      cyl(shirt, x + k * 0.32, y + 1.31, z, 0.17, 0.38, 0.23);
      beam(
        skin,
        [x + k * 0.32, y + 1.22, z],
        [x + k * 0.28, y + 0.84, z + dir * (seat ? 0.29 : 0.08)],
        0.135,
      );
      if (seat) box(trousers, a, y + 0.89, z + dir * 0.21, 0.205, 0.21, 0.53);
      box(
        trousers,
        a,
        0.72 + (seat ? 0.38 : 0.48),
        t,
        0.19,
        seat ? 0.55 : 0.81,
        0.23,
      );
      box(ink, a, 0.82, t + dir * 0.05, 0.21, 0.17, 0.36);
    }
    const a = x + 0.55;
    box(0x9d4337, a, 1.08, z + 0.16, 0.35, 0.65, 0.41);
    for (let k of [-1, 1])
      box(ink, a + k * 0.092, 1.58, z + 0.16, 0.032, 0.46, 0.048);
    box(ink, a, 1.81, z + 0.16, 0.22, 0.052, 0.06);
  }
  for (const [n, z, s, color] of [
    [1, 111, 1, 0x1987bc],
    [2, 135, -1, 0x19468c],
  ]) {
    const edge = z + s * 4.95;
    slab(0xc8bfb1, 53, y, z + s * -0.01, 146, 10.02, 0.82);
    if (n === 2) slab(0xc8bfb1, 53, y, 140.5, 146, 1, 0.76);
    for (let i = -20; i < 126; i += 1.28)
      box(
        i > 125 ? white : Math.round((i + 20) / 1.28) % 2 ? red : white,
        i,
        0.411,
        edge,
        1.28,
        0.65,
        0.17,
      );
    slab(0xf7c756, 53, y + 0.015, edge - s * 0.86, 146, 0.31, 0.03);
    for (let i = -20; i <= 126; i += 0.48)
      box(0xd8ae4a, i, y + 0.037, edge - s * 0.86, 0.145, 0.032, 0.236);
    for (let i = -20; i < 126; i += 2.4)
      slab(0xafa8a2, i, y + 0.007, z, 0.023, 9.94, 0.014);
    for (let x of [9, 96]) {
      for (let side of [-1, 1])
        cyl(ink, x + side * 2.77, 2.34, z, 0.129, 3.5, 0.129);

      box(ink, x, 3.45, z, 5.89, 1.66, 0.06);
      for (let dir of [0, PI])
        board(
          station,
          x,
          3.45,
          z + (dir ? -0.056 : 0.056),
          5.85,
          1.62,
          dir,
          "#ffca29",
          "#26232a",
          "KIRIHARAPUR",
        );
      crown(x + 5, z - 2 * s, 1.15);
      box(0x77756d, x + 5, 1, z - 2 * s, 3.61, 0.54, 3.42);
    }
    for (let x of [2, 22, 48, 74, 85, 108, 120]) {
      cyl(grey, x, 4.49, z - s * 3.9, 0.123, 8, 0.123);
      box(grey, x, 8.43, z - s * 3, 0.159, 0.19, 2.24);
      box(white, x, 8.28, z - s * 2.05, 0.63, 0.18, 1.05);
      lamps.push([x, 8.22, z - s * 2.05, 0]);
    }
    for (let x of [49, 63, 76, 83, 112]) bench(x, z - 1.95 * s, y, s);
    traveller(
      n === 1 ? 63 : 49,
      z - 1.95 * s,
      s,
      n === 1 ? 0xc85529 : 0x408073,
      true,
    );
    traveller(83, z - 1.95 * s, s, 0xffc943, true);
    traveller(n === 1 ? 65 : 69, z + 2.49 * s, s, 0x4171a5, false);
    traveller(n === 1 ? 76 : 78, z + 2.52 * s, s, 0x78334e, false);
    // Inverted blue corrugated shelter roofs and the numbered yellow end boards.
    for (let q of [-1, 1]) {
      const a = q * 0.187;
      box(color, 66, 5.88, z + q * 2.09, 31, 0.136, 4.34, -a);
      for (let i = 0; i <= 62; i++)
        box(
          n === 1 ? 0x39a5db : 0x325786,
          50.5 + i * 0.5,
          5.94,
          z + q * 2.09,
          0.07,
          0.064,
          4.34,
          -a,
        );
      for (let x of [51, 61, 71, 81]) {
        beam(grey, [x, 4.4, z], [x, 6.18, z + q * 4.16], 0.113);
        beam(ink, [x, 5.41, z], [x, 6.18, z + q * 4.16], 0.111);
      }
      for (let x of [50.5, 81.5])
        for (let i = 0; i < 8; i++)
          box(
            n === 2 && i % 2 ? 0xe1e2d3 : color,
            x,
            5.13 + 0.098 * i,
            z + q * (0.263 + i * 0.533),
            0.19,
            0.91,
            0.543,
          );
    }
    for (let x of [51, 61, 71, 81]) {
      wall(0x716f6e, x, 1, z, 1.49, 0.59, 1.49);
      box(0x203e75, x, 2.97, z, 0.37, 4.68, 0.37);
      box(white, x, 3.16, z, 0.42, 1, 0.42);
      box(0x253856, x, 4.28, z, 0.61, 0.11, 0.61);
    }
    for (let i = 0; i <= 47; i++) {
      const dx = 51 + i * 0.63;
      for (const q of [-1, 1])
        box(0x56656c, dx, 5.76, z + q * 2.09, 0.043, 0.043, 4.27, -q * 0.187);
    }
    for (const [x, a] of [
      [50.37, -PI / 2],
      [81.63, PI / 2],
    ]) {
      board(station, x, 5.21, z, 3.18, 0.689, a);
      board(String(n), x, 5.37, z + 1.99, 0.77, 0.77, a);
      board(String(n), x, 4.65, z - 2.48, 0.71, 0.71, a, "#17317e", "#ffffff");
    }

    if (n === 2) {
      for (let i = 0; i < 382; i++)
        box(0x30548a, -20 + 0.38 * i, 1.47, 140, 0.05, 1.43, 0.046);
      box(grey, 53, 2.21, 140, 146, 0.073, 0.061);
    }
  }

  // Covered footbridge. Stair heights and both landings use the same
  // coordinates as railFloor, including the half turn at the top.
  slab(0xe7e0cb, 31, 7.56, 123, 3.64, 27.6, 0.34);
  for (let i = 0; i <= 9; i++)
    slab(0xbe7a67, 31, 7.568, 109.58 + i * 2.97, 3.57, 0.56, 0.016);
  for (let s of [-1, 1]) {
    const sx = 31 + s * 1.73;
    box(blue, 31 + s * 0.975, 11.1, 123, 2.09, 0.16, 28.34, 0, 0, -s * 0.235);
    for (let i = 0; i <= 10; i++) {
      const z = 109.28 + i * 2.74 + (i === 5 ? 1.23 : 0);
      box(grey, sx, 9.14, z, 0.11, 3.36, 0.13);
      box(ink, 31 + s * 0.94, 10.96, z, 1.99, 0.1, 0.095, 0, 0, -s * 0.235);
      if (i < 10 && !(s > 0 && (i === 4 || i === 5))) {
        beam(
          grey,
          [sx, 7.53, z],
          [sx, 10.41, 109.28 + (i + 1) * 2.74 + (i === 4 ? 1.23 : 0)],
          0.084,
        );
      }
    }
    for (let h of [7.67, 8.19, 8.65])
      box(grey, sx, h, 123, 0.07, 0.1, s === 1 ? 20.45 : 27.47);
    for (const z of [111, 135]) {
      box(grey, 31 + s * 1.6, 4, z, 0.31, 6.92, 0.29);
      const u = z + s * 1.77;
      beam(grey, [32.8, 8.59, u], [45.36, 1.79, u], 0.102);
      beam(0x8b8b87, [32.8, 7.59, u], [45.36, 0.78, u], 0.21);
      beam(
        blue,
        [32.55, 10.79, z + s * 0.96],
        [45.5, 3.76, z + s * 0.96],
        0.16,
        box,
        2,
      );
      for (let i = 0; i <= 6; i++) {
        const dx = i * 2.1;
        box(grey, 32.8 + dx, 9.04 - dx * 0.543, u, 0.134, 3.25, 0.105);
      }
    }
  }
  for (let z of [111, 135]) {
    for (let i = 0; i < 36; i++) {
      const top = y + 0.19 * i;
      slab(
        i % 6 === 0 ? 0xb87365 : 0xdcd4c3,
        45.225 - i * 0.35,
        top,
        z,
        0.353,
        3.6,
        0.25,
      );
    }
    for (let i of [-1, 1])
      box(blue, 32.46, 3.98, z + 1.57 * i, 0.22, 6.95, 0.21);
    board(
      z === 111 ? "2  ↗" : "1  ↗",
      45.63,
      3.69,
      z - 1.21,
      0.93,
      0.44,
      PI / 2,
      "#213b81",
      "#fff8df",
    );
  }
  // Iron lattice gantry, signals and the rail crossing above the western river.
  slab(0x62605e, -87, 0.016, 123, 21, 14.25, 0.57);
  for (let z of [116.34, 129.67])
    for (let x of [-3, 103]) {
      cyl(grey, x, 2.16, z, 0.14, 4.31, 0.14);
      box(ink, x, 4.31, z, 0.4, 1.32, 0.5);
      for (let i of [-1, 1])
        ball(
          i > 0 ? 0xfd5646 : 0x00ab66,
          x + 0.21,
          4.27 + i * 0.31,
          z,
          0.086,
          0.31,
          0.31,
        );
    }
  const local = rollingStock(scene, 0x2358a0, 1),
    fast = rollingStock(scene, 0xc13e31, -1);
  // Keep the local train's doors aligned with the stop marker for 16 seconds.
  return function stepRail(clock, x, z, hd) {
    const { lead, seconds, waiting } = trainState(clock);
    const nearby = z > (hd ? -12 : 27);
    local.position.set(lead, 0, 118.3);
    local.visible = nearby && abs(x - (lead - 37)) < (hd ? 189 : 139);
    fast.position.set(246 - ((clock + 3) % 32) * 18, 0, 127.7);
    fast.visible = nearby && abs(x - (fast.position.x + 37)) < (hd ? 188 : 136);
    const open = waiting ? min(1, seconds * 2, (16 - seconds) * 2) : 0;
    local.doors.position.x = 1.27 * open;
    return { lead, seconds, waiting };
  };
}
// Smooth braking and acceleration, based on time rather than frame count.
export function trainState(time) {
  const phase = ((time % 56) + 56) % 56;
  if (phase < 16) return { waiting: true, lead: 75, seconds: 16 - phase };
  const t = phase - 16;
  const lead =
    t < 6
      ? 75 + 1.5 * t * t
      : t < 18
        ? 129 + (t - 6) * 18
        : t < 34
          ? -267 + 18 * (t - 18)
          : 75 - 1.5 * (40 - t) ** 2;
  return { waiting: false, lead, seconds: 56 - phase };
}
function rollingStock(scene, color, direction) {
  // Locomotive and five coaches, batched in train space. Each rake costs
  // three draw calls regardless of window count.
  const root = new T.Group();
  root.rotation.y = direction === 1 ? 0 : PI;
  const batches = [[], [], []],
    o = new T.Object3D();
  function part(c, x, y, z, w, h, d, k = 0, angle = 0) {
    o.position.set(x, y, z);
    o.scale.set(w, h, d);
    o.rotation.set(k === 1 ? PI / 2 : 0, 0, angle);
    o.updateMatrix();
    batches[k].push([o.matrix.clone(), c]);
  }
  const rail = 0x223136,
    glass = 0x122d3b,
    trim = 0xffc550;
  for (let j = 0; j <= 5; j++) {
    const x = -13 * j;
    part(ink, x, 1.17, 0, 12.33, 0.36, 2.62);
    part(j ? color : 0xf2eada, x, 2.69, 0, 12.58, 2.84, 3.06);
    part(0xb9bec1, x, 4.18, 0, 12.65, 0.25, 3.03);
    part(0xd0cebe, x, 4.36, 0, 12.62, 0.17, 2.54);
    part(ink, x - 6.44, 2.45, 0, 0.35, 2.33, 2.04);
    for (let k of [-1, 1]) {
      part(rail, x + k * 4, 0.98, 0, 3.16, 0.44, 2.23);
      for (let i of [-0.96, 0.96])
        for (let s of [-1, 1]) {
          part(0x25272c, x + k * 4 + i, 0.72, s * 0.89, 0.87, 0.18, 0.87, 1);
          part(0x73818a, x + k * 4 + i, 0.72, s * 1.11, 0.39, 0.18, 0.39, 1);
        }
      part(0x243436, x + k * 4, 0.75, 1.25, 3.16, 0.31, 0.17);
      part(0x243436, x + k * 4, 0.75, -1.25, 3.16, 0.31, 0.17);
    }
    for (let s of [-1, 1]) {
      const z = s * 1.54;
      part(j ? 0xfee6ae : 0xf16532, x, 2.99, z, 12.55, j ? 1.15 : 0.39, 0.045);
      part(j ? 0xc5d5da : 0xe37c25, x, 1.54, z, 12.55, 0.24, 0.05);
      if (j) {
        for (let i = -4; i <= 4; i++) {
          part(glass, x + i, 3.01, z * 1.021, 0.82, 0.87, 0.06);
          part(0x73959c, x + i, 3.24, z * 1.045, 0.73, 0.08, 0.03);
          for (let h of [2.84, 3.01])
            part(ink, x + i, h, z * 1.056, 0.85, 0.036, 0.033);
        }
        for (let u of [-5.35, 5.35]) {
          const m = s === -1 && direction === 1 ? 2 : 0;
          part(0x1a2429, x + u, 2.58, z * 1.023, 1.28, 2.54, 0.06);
          part(0x508ca3, x + u, 2.58, z * 1.08, 1.21, 2.52, 0.06, m);
          part(glass, x + u, 3.14, z * 1.105, 0.76, 0.95, 0.06, m);
          part(trim, x + u - 0.57, 2.46, z * 1.116, 0.072, 1.55, 0.05, m);
          part(grey, x + u, 1.16, z * 1.09, 1.24, 0.08, 0.34);
        }
        part(trim, x + 2.64, 3.85, z * 1.018, 1.59, 0.22, 0.05);
      } else {
        part(glass, x + 5.21, 3.36, z, 1.36, 1.05, 0.08);
        for (let i = -3; i < 3; i++)
          part(rail, x + i * 1.1, 3.56, z, 0.84, 0.58, 0.06);
        part(0x165572, x, 2.11, z, 7, 0.24, 0.052);
        part(glass, x + 6.31, 3.36, s * 0.71, 0.067, 1.14, 1.22);
        part(white, x + 6.37, 2.32, s * 1.064, 0.11, 0.35, 0.42);
        part(ink, x + 6.39, 1.3, s * 0.95, 0.46, 0.35, 0.48);
      }
    }
  }
  part(0xf27335, 6.32, 2.73, 0, 0.08, 0.19, 3.1);
  part(0x115845, 6.32, 2.22, 0, 0.08, 0.17, 3.1);
  part(ink, 0, 4.52, 0, 4, 0.24, 1.8);
  for (let s of [-1, 1])
    part(0xd05b35, s * 0.69, 5.17, 0, 0.12, 1.94, 0.12, 0, s * 0.82);
  part(ink, 0, 5.91, 0, 0.19, 0.094, 1.84);
  part(trim, -71.34, 2.88, 0, 0.074, 2.29, 0.156);
  const mat = new T.MeshLambertMaterial();
  batches.forEach((rows, i) => {
    if (!rows.length) return;
    const mesh = new T.InstancedMesh(
      i === 1 ? new T.CylinderGeometry(0.5, 0.5, 1, 12) : new T.BoxGeometry(),
      mat,
      rows.length,
    );
    rows.forEach(([m, c], n) => {
      mesh.setMatrixAt(n, m);
      mesh.setColorAt(n, new T.Color(c));
    });
    mesh.castShadow = mesh.receiveShadow = true;
    root.add(mesh);
    if (i === 2) root.doors = mesh;
  });
  scene.add(root);
  return root;
}
