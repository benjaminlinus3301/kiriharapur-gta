// New landmarks use metres in the same X/Z grid as the original village.
export const destinations = [
  [0, -25, "Chai junction", 0],
  [-57, -28, "Village school", 0],
  [26, -56, "Clock tower", 1.57],
  [0, 64, "Bus stand", -1.57],
  [60, 62, "Paintball range", 0],
];
export function district({
  box,
  cyl,
  ball,
  sign,
  solid,
  obj,
  iron,
  cream,
  teal,
  red,
  pi,
}) {
  let blue = 0x3a8295,
    gold = 0xe5962b,
    mango = 0xffbe0e,
    wood = 0x784230;
  // Upper storey over the main road with a wide shaded verandah and a painted balustrade.
  function arcade(x, z, n, c, name) {
    let w = n * 3.4;
    solid.push([x, z, w / 2 + 0.15, 4.23]);
    box(c, x, 3.72, z - 0.8, w, 7.44, 6.4);
    for (let i = 0; i <= n; i++) {
      let a = x - w / 2 + i * 3.4;
      box(cream, a, 3.69, z + 3.75, 0.34, 7.31, 0.38);
      for (let h of [0.44, 3, 4.14, 6.72])
        box(c, a, h, z + 3.75, 0.52, 0.28, 0.55);
      if (i === n) continue;
      for (let h of [1.5, 5.24]) {
        box(cream, a + 1.7, h, z + 2.42, 1.95, 2.74, 0.12);
        box(teal, a + 1.7, h, z + 2.52, 1.72, 2.59, 0.1);
        box(iron, a + 1.7, h + 0.35, z + 2.6, 1.43, 1.08, 0.06);
        for (let u = -3; u <= 3; u++)
          box(cream, a + 1.7 + u * 0.2, h + 0.35, z + 2.66, 0.035, 1.06, 0.03);
      }
      for (let j = 1; j < 12; j++)
        cyl(cream, a + j * 0.28, 4.3, z + 3.75, 0.091, 0.93, 0.091);
      for (let j = 0; j < 9; j++)
        for (let side of [-1, 1]) {
          let h = 0.75 - 0.74 * Math.sqrt(1 - ((9 - j) / 9) ** 2);
          box(
            cream,
            a + 1.7 + side * (1.53 - j * 0.18),
            7.22 - h * 0.5,
            z + 3.75,
            0.19,
            h + 0.12,
            0.38,
          );
        }
    }
    for (let h of [0.23, 3.68, 7.42]) {
      box(cream, x, h, z, w + 0.86, 0.23, 8.59);
      box(c, x, h + 0.13, z, w + 1, 0.1, 8.72);
    }
    box(cream, x, 4.82, z + 3.76, w, 0.14, 0.25);
    box(c, x, 7.94, z + 3.82, w, 0.84, 0.27);
    for (let a of [-1, 1])
      box(cream, x + a * w * 0.49, 8, z + 3.8, 0.5, 1.3, 0.52);
    sign(name, x, 3.5, z + 4.46, Math.min(7.8, w * 0.8));
  }
  arcade(0, -42, 4, 0xe2a044, "Kiriharapur  •  Bazaar");
  arcade(-57, -42, 6, 0xd77d4d, "Kiriharapur School");
  for (let i of [-1, 1]) {
    box(blue, -57 + i * 10, 0.6, -30, 0.2, 1.2, 16);
    box(cream, -57 + i * 6, 0.55, -22, 8, 1.1, 0.3);
  }
  cyl(iron, -57, 3.2, -33, 0.08, 6.4, 0.08);
  for (let j = 0; j < 3; j++)
    box(
      [0xef9034, cream, 0x269849][j],
      -56,
      6.12 - j * 0.38,
      -33,
      2,
      0.38,
      0.05,
    );
  // Chai stall and a fruit cart.
  box(wood, -5.8, 0.61, -28, 3.4, 1.18, 1.57);
  for (let i of [-1, 1])
    cyl(iron, -5.8 + i * 1.53, 1.53, -28, 0.13, 3.06, 0.13);
  for (let i = 0; i < 18; i++) {
    let c = i % 2 ? red : cream;
    box(c, -7.7 + i * 0.22, 2.9, -28, 0.22, 0.099, 2.85, 0.16);
    ball(c, -7.7 + i * 0.22, 2.63, -26.65, 0.23, 0.37, 0.1);
  }
  sign("Chai • ₹10", -5.8, 2.97, -26.56, 3.16);
  for (let i = 0; i < 8; i++)
    cyl(cream, -6.2 + i * 0.24, 1.33, -27.6, 0.17, 0.23, 0.17);
  ball(iron, -6.96, 1.45, -27.7, 0.73, 0.6, 0.65);
  cyl(iron, -6.96, 1.78, -27.7, 0.34, 0.07, 0.34);
  for (let a of [-1, 1]) {
    cyl(iron, 3.82 + a * 0.6, 0.48, -6.75, 0.91, 0.09, 0.91, 0, 0, pi / 2);
    cyl(wood, 3.82 + a * 0.6, 0.48, -6.75, 0.73, 0.1, 0.73, 0, 0, pi / 2);
  }
  box(blue, 3.82, 0.98, -6.75, 1.46, 0.26, 2.57);
  for (let i = 0; i < 3; i++) {
    box(wood, 3.82, 1.16, -7.55 + i * 0.8, 1.43, 0.16, 0.79);
    for (let a = 0; a < 6; a++)
      for (let b = 0; b < 3; b++)
        ball(
          [0xff6324, mango, 0x78ae2b][i],
          3.24 + a * 0.23,
          1.3,
          -7.8 + i * 0.8 + b * 0.23,
          0.244,
          0.25,
          0.244,
        );
  }
  // Clock tower.
  solid.push([39, -56, 3.1, 3.1]);
  box(0xb75b38, 39, 6, -56, 5, 12, 5);
  for (let h of [0.5, 6, 8, 12]) box(cream, 39, h, -56, 5.94, 0.29, 5.94);
  for (let i of [-1, 1])
    for (let j of [-1, 1])
      cyl(cream, 39 + i * 2.3, 7, -56 + j * 2.3, 0.47, 14, 0.47);
  for (let i = 0; i < 4; i++) {
    let a = (i * pi) / 2,
      u = Math.sin(a),
      v = Math.cos(a);
    cyl(
      iron,
      39 + u * 2.52,
      10,
      -56 + v * 2.52,
      3.59,
      0.12,
      3.59,
      pi / 2,
      0,
      a,
    );
    ball(cream, 39 + u * 2.6, 10, -56 + v * 2.6, 3.19, 3.19, 0.16, 0, a);
    box(iron, 39 + u * 2.7, 10.51, -56 + v * 2.7, 0.13, 1.21, 0.13);
    box(
      iron,
      39 + u * 2.7 + 0.4 * v,
      10,
      -56 + v * 2.7 - 0.4 * u,
      0.9,
      0.12,
      0.13,
      0,
      a,
    );
  }
  obj(3, 0x427d70, 39, 14, -56, 8.1, 3.92, 8.1);
  ball(mango, 39, 16, -56, 0.5, 0.62, 0.5);
  // Open bus shelter and a parked local bus.
  for (let i of [-1, 1])
    for (let j of [-1, 1])
      cyl(blue, -8 + i * 1.6, 1.7, 64 + j * 3.95, 0.18, 3.4, 0.18);
  box(teal, -8, 3.47, 64, 4.2, 0.23, 9.2);
  box(cream, -9.57, 1.8, 64, 0.17, 3.2, 7.8);
  box(wood, -8.7, 0.6, 64, 0.88, 0.2, 7.4);
  sign("Kiriharapur Bus Stand", -5.86, 3.27, 64, 6, pi / 2);
  for (let i of [-1, 1]) box(iron, -8.7, 0.27, 64 + i * 3, 0.64, 0.58, 0.24);
  box(0xc34d26, 7, 1.56, 63, 2.95, 2.44, 10);
  box(cream, 7, 2.64, 63, 3, 1.49, 10.04);
  for (let i of [-1, 1]) {
    for (let j of [-1, 1])
      cyl(
        iron,
        7 + i * 1.43,
        0.6,
        63 + j * 3.35,
        1.26,
        0.29,
        1.26,
        0,
        0,
        pi / 2,
      );
    for (let j = 0; j < 7; j++)
      box(0x344955, 7 + i * 1.52, 2.57, 59 + j * 1.33, 0.06, 1.16, 1.17);
    box(iron, 7, 2.59, 63 + i * 5.04, 2.78, 1.13, 0.08);
  }
  solid.push([7, 63, 1.57, 5.11]);
  // Range at the south end of the sports field.
  box(0xaf7648, 60, 0.09, 54, 20, 0.07, 19);
  for (let i = -26; i <= 26; i++)
    box(i % 2 ? 0x965637 : 0xba7249, 60 + i * 0.36, 2.65, 45, 0.35, 5.3, 0.21);
  solid.push([60, 45, 9.5, 0.21]);
  for (let i of [-1, 1]) box(iron, 60 + i * 7, 3.1, 45, 0.27, 6.2, 0.27);
  sign("PAINTBALL  •  5 TARGETS", 60, 5.58, 45.21, 8.7);
  for (let j = 0; j < 5; j++) {
    let a = 60 + (j - 2) * 3.1;
    cyl(iron, a, 1.16, 48, 0.12, 2.32, 0.12);
    box(cream, a, 0.17, 61, 1.72, 0.075, 0.18);
  }
}
