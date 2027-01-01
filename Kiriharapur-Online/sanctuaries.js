import * as T from "three";
const { PI, sin, cos, abs } = Math,
  gold = 0xffbc44,
  marble = 0xfff4db,
  red = 0xb73821,
  leaf = 0x006c47,
  deep = 0x03432d,
  silver = 0xc3c9c6;
export const dargahName = "Sayed Baba Dargah";
function sketch(scene, x, y, z, w, h, draw) {
  const a = document.createElement("canvas");
  a.width = 1024;
  a.height = Math.max(128, Math.round((1024 * h) / w));
  const g = a.getContext("2d");
  g.scale(1024 / w, a.height / h);
  draw(g);
  const map = new T.CanvasTexture(a);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const art = new T.Mesh(
    new T.PlaneGeometry(w, h),
    new T.MeshLambertMaterial({ map, alphaTest: 0.45 }),
  );
  art.position.set(x, y, z);
  scene.add(art);
}
function beadLight(scene, points) {
  const lights = new T.InstancedMesh(
    new T.SphereGeometry(0.041, 6, 4),
    new T.MeshBasicMaterial({ color: 0xffeb92 }),
    points.length,
  );
  points.forEach((p, i) =>
    lights.setMatrixAt(i, new T.Matrix4().makeTranslation(...p)),
  );
  scene.add(lights);
}
export function gayatri({ box, cyl, ball, block, scene }) {
  const x = -109,
    z = -48.85;
  block(0x54231a, x, 1.2, z, 5.1, 0.53, 4.86);
  box(0x863724, x, 1.49, z, 5.22, 0.1, 4.89);
  box(gold, x, 1.4, z, 5.13, 0.05, 4.91);
  box(0xf9b456, x, 3.06, z - 1.58, 4.8, 3.16, 0.23);
  for (const s of [-1, 1]) {
    for (const dz of [-1.27, 1.92]) {
      cyl(gold, x + 2.1 * s, 2.64, z + dz, 0.32, 2.28, 0.32);
      for (let j of [1.61, 1.76, 3.53, 3.71])
        cyl(0xe49d34, x + 2.1 * s, j, z + dz, 0.5, 0.12, 0.5);
    }
    for (let j = 0; j < 18; j++)
      cyl(silver, x + 2.1 * s, 2.8, z - 1.28 + j * 0.18, 0.046, 2.5, 0.046);
    for (let j of [1.62, 3.04, 3.91])
      box(silver, x + 2.1 * s, j, z + 0.28, 0.08, 0.055, 3.34);
    cyl(gold, x + s * 1.45, 1.6, z + 1.38, 0.39, 0.095, 0.39);
    ball(0xc48229, x + s * 1.45, 1.73, z + 1.38, 0.21, 0.33, 0.21);
    ball(gold, x + s * 1.45, 1.9, z + 1.38, 0.44, 0.1, 0.44);
    ball(0xffdb67, x + s * 1.45, 2, z + 1.38, 0.09, 0.22, 0.09);
  }
  // Painted cusped arch between the gold columns.
  sketch(scene, x, 4.02, z + 1.98, 4.84, 1.27, (g) => {
    g.fillStyle = "#ffedcd";
    g.fillRect(0, 0, 4.84, 1.27);
    for (const [color, y] of [
      ["#db9527", 0],
      ["#fff2d8", 0.052],
      ["#ae301c", 0.105],
      ["#000", 0.2],
    ]) {
      g.beginPath();
      g.moveTo(0, 1.7);
      for (let j = 0; j <= 9; j++) {
        const at = (u) => 0.18 + 0.93 * ((u - 4.5) / 4.5) ** 2 + y;
        if (!j) g.lineTo(0, at(0));
        else
          g.quadraticCurveTo(
            ((j - 0.5) * 4.84) / 9,
            at(j - 0.5) - 0.27,
            (j * 4.84) / 9,
            at(j),
          );
      }
      g.lineTo(4.84, 1.7);
      g.closePath();
      g.fillStyle = color;
      if (y === 0.2) g.globalCompositeOperation = "destination-out";
      g.fill();
    }
  });
  // Billowing brocade veil, folds and embroidered edges.
  ball(0x771636, x, 2.81, z - 0.47, 2.96, 2.92, 1.03);
  for (const s of [-1, 1]) {
    ball(
      0x861d39,
      x + s * 0.89,
      2.76,
      z - 0.07,
      0.85,
      2.82,
      0.93,
      0,
      0,
      s * 0.29,
    );
    for (let j = 0; j < 21; j++) {
      const u = j / 20,
        a = cos((u * PI) / 2);
      ball(
        j % 2 ? 0xeeb66d : 0xffdbb7,
        x + s * (0.41 + 0.63 * a),
        1.8 + u * 2.22,
        z + 0.4,
        0.078,
        0.125,
        0.076,
      );
      if (j % 3 === 0)
        for (let k = 0; k < 7; k++)
          ball(
            0xf4b17f,
            x + s * (0.59 + 0.67 * a) + 0.076 * cos(k * 0.9),
            1.8 + u * 2.13 + 0.074 * sin(k * 0.9),
            z + 0.36,
            0.048,
            0.047,
            0.035,
          );
    }
  }
  const skirt = new T.CylinderGeometry(0.32, 1.19, 1.45, 64, 8);
  const pos = skirt.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const a = Math.atan2(pos.getX(i), pos.getZ(i)),
      r = 1 + 0.085 * cos(16 * a);
    pos.setXYZ(i, pos.getX(i) * r, pos.getY(i), pos.getZ(i) * r * 0.79);
  }
  skirt.computeVertexNormals();
  const sari = new T.Mesh(
    skirt,
    new T.MeshStandardMaterial({ color: 0xf26018, roughness: 0.7 }),
  );
  sari.position.set(x, 2.285, z + 0.19);
  scene.add(sari);
  for (let j = 0; j < 44; j++)
    ball(
      j % 4 ? 0xce7424 : gold,
      x + 1.16 * sin(j * 0.143),
      1.62,
      z + 0.19 + 0.89 * cos(j * 0.143),
      0.2,
      0.11,
      0.17,
    );
  ball(0xdf5418, x, 2.97, z + 0.06, 0.97, 0.9, 0.77);
  // Three visible marble faces and individual crowns.
  for (let s of [-1, 1, 0]) {
    const u = x + s * 0.343,
      v = z + (s ? 0.045 : 0.208),
      a = s * 0.92,
      b = s ? 3.39 : 3.46;
    function detail(color, du, dy, dz, w, h, d, rz = 0) {
      ball(
        color,
        u + du * cos(a) + dz * sin(a),
        b + dy,
        v + dz * cos(a) - du * sin(a),
        w,
        h,
        d,
        0,
        a,
        rz,
      );
    }
    detail(marble, 0, 0, 0, 0.516, 0.65, 0.54);
    detail(0xf0bd92, 0, -0.023, 0.257, 0.064, 0.113, 0.069);
    for (const k of [-1, 1]) {
      detail(0x351a19, k * 0.106, 0.034, 0.242, 0.082, 0.033, 0.035, k * 0.1);
      detail(0x6a3323, k * 0.11, 0.091, 0.235, 0.118, 0.019, 0.032, -k * 0.14);
      detail(0xc3311e, k * 0.032, -0.119, 0.241, 0.08, 0.022, 0.032, k * 0.22);
      detail(gold, k * 0.246, -0.119, 0.08, 0.064, 0.15, 0.078);
    }
    detail(red, 0, 0.126, 0.25, 0.035, 0.068, 0.023);
    cyl(gold, u, b + 0.27, v, 0.512, 0.227, 0.512);
    for (let k = -3; k <= 3; k++)
      detail(
        gold,
        k * 0.069,
        0.399 - 0.032 * abs(k),
        0.223 - 0.017 * abs(k),
        0.123,
        0.265,
        0.14,
        k * -0.14,
      );
    detail(red, 0, 0.36, 0.298, 0.083, 0.102, 0.045);
  }
  for (let j = -11; j <= 11; j++)
    ball(
      abs(j) > 6 ? 0xc8182f : abs(j) > 2 ? marble : gold,
      x + 0.031 * j,
      2.57 + 0.0041 * j * j,
      z + 0.59 - 0.0008 * j * j,
      0.114,
      0.151,
      0.114,
    );
  ball(0xfb8135, x - 0.48, 2.6, z + 0.57, 0.31, 0.69, 0.29, 0, 0, -0.23);
  ball(marble, x - 0.537, 2.986, z + 0.636, 0.237, 0.271, 0.124);
  for (let k = -2; k <= 2; k++)
    ball(
      marble,
      x - 0.54 + 0.046 * k,
      3.104 - 0.024 * abs(k),
      z + 0.64,
      0.052,
      0.224,
      0.068,
      0,
      0,
      k * -0.08,
    );
  cyl(gold, x - 0.514, 2.855, z + 0.636, 0.247, 0.07, 0.243);
  cyl(0xcf8941, x, 1.569, z + 1.76, 0.92, 0.074, 0.92);
  for (let j = 0; j < 27; j++)
    ball(
      [red, gold, 0xff7625][j % 3],
      x + cos(j * 2.4) * j * 0.014,
      1.72 - j * 0.003,
      z + 1.76 + sin(j * 2.4) * j * 0.014,
      0.174,
      0.11,
      0.157,
    );
  const light = new T.PointLight(0xffdfae, 11, 7, 1.7);
  light.position.set(x, 3.52, z + 1.73);
  scene.add(light);
  return light;
}

export function dargah({ scene, box, cyl, ball, block, enamel }) {
  const x = -20.5,
    z = 2,
    f = 7.5,
    white = 0xfff9ee,
    lights = [];
  box(white, x, 0.03, z, 10.9, 0.14, 11.8);
  block(white, x, 2.17, -3.45, 10.8, 4.34, 0.22);
  for (let i = -5; i <= 5; i++) {
    box(0xd7c9bb, x + i, 0.105, z, 0.019, 0.007, 11);
    box(0xd7c9bb, x, 0.105, z + i, 10.4, 0.007, 0.019);
  }
  for (const s of [-1, 1]) {
    // Grilled openings inside the silver-tiled aisle.
    box(0x816f54, x + s * 5.09, 2.56, 2.7, 0.075, 1.87, 2.34);
    box(0xead2a7, x + s * 5.04, 2.56, 2.7, 0.09, 1.65, 2.16);
    for (let k = -5; k <= 5; k++)
      box(0x614c38, x + s * 4.985, 2.56, 2.7 + k * 0.197, 0.034, 1.68, 0.035);
    for (let k = -1; k <= 1; k++)
      box(0x614c38, x + s * 4.96, 2.56 + k * 0.52, 2.7, 0.031, 0.046, 2.14);
    for (let h of [1.4, 3.78])
      box(0x93795c, x + s * 5.09, h, z, 0.12, 0.08, 10.88);
    block(white, x + s * 5.28, 2.19, z, 0.26, 4.38, 11.04);
    box(0x9dafa8, x + s * 5.13, 0.78, z, 0.06, 1.46, 10.8);
    box(leaf, x + s * 5.423, 0.67, z, 0.036, 1.36, 11.1);
    box(leaf, x + s * 5.46, 4.17, z, 0.29, 0.18, 11.5);
    for (let j = -2; j <= 2; j++) {
      box(leaf, x + s * 5.42, 2.16, z + j * 2.07, 0.048, 3.9, 0.11);
      ball(leaf, x + s * 5.43, 3, z + j * 2.07 + 0.76, 0.074, 1.06, 1.06);
      box(deep, x + s * 5.47, 1.86, z + j * 2.07 + 0.76, 0.054, 0.73, 0.39);
      if (s === 1) box(gold, x + j * 1.95, 2.76, -3.25, 1.37, 1.64, 0.12);
      if (s === 1) box(leaf, x + j * 1.95, 2.76, -3.17, 1.23, 1.49, 0.12);
      if (s === 1) ball(marble, x + j * 1.95, 2.79, -3.05, 0.89, 0.91, 0.19);
    }
    box(0x39664e, x + s * 4.34, 0.114, z + 1, 1.38, 0.02, 8.8);
    for (let k = 0; k < 14; k++)
      box(gold, x + s * 4.34, 0.13, z - 3.04 + k * 0.627, 1.28, 0.013, 0.025);
    box(0xfff5db, x + s * 3.86, 4.21, z, 0.21, 0.13, 6.92);
  }
  // The openings are cut out of the front wall. The large door is on the left.
  for (const [l, r] of [
    [-5.4, -4.23],
    [-1.44, 1.14],
    [2.94, 5.4],
  ]) {
    const u = x + (l + r) / 2;
    block(white, u, 2.24, f, r - l, 4.48, 0.27);
    box(deep, u, 0.7, f + 0.145, r - l, 1.4, 0.055);
  }
  for (const [u, w, h] of [
    [x - 2.835, 2.79, 3.42],
    [x + 2.04, 1.8, 2.96],
  ]) {
    box(white, u, (4.5 + h) / 2, f, w, 4.5 - h, 0.28);
    for (let s of [-1, 1])
      box(leaf, u + (s * w) / 2, h * 0.5, f + 0.1, 0.149, h, 0.36);
    box(leaf, u, h, f + 0.12, w + 0.38, 0.17, 0.42);
  }
  box(white, x, 5.35, z, 10.88, 2.22, 11.32);
  for (let h of [4.33, 5.2, 6.45, 6.73]) {
    box(leaf, x, h, z, 11.32, 0.151, 11.68);
    for (let i = -22; i <= 22; i++) lights.push([x + i * 0.25, h + 0.04, 7.88]);
  }
  box(white, x, 4.79, f + 0.28, 11.18, 0.75, 0.22);
  sketch(scene, x, 3.32, 7.93, 10.88, 6.6, (g) => {
    const green = "#006337";
    g.lineWidth = 0.021;
    g.strokeStyle = "#8c7b6847";
    for (let j = 0; j < 10; j++)
      for (let [a, b] of [
        [0, 1.2],
        [4.1, 6.49],
        [8.45, 10.88],
      ])
        g.strokeRect(a, 2.42 + j * 0.43, b - a, 0.43);
    g.fillStyle = green;
    for (let x of [0.46, 4.52, 6.18, 9.01, 10.42]) {
      g.fillRect(x - 0.011, 2.52, 0.022, 2.67);
      g.fillRect(x - 0.011, 0.23, 0.022, 1.07);
      for (let j = 0; j < 7; j++) {
        g.beginPath();
        g.ellipse(
          x + (j % 2 ? 0.055 : -0.055),
          0.26 + j * 0.157,
          0.089,
          0.041,
          j % 2 ? -0.65 : 0.65,
          0,
          2 * PI,
        );
        g.fill();
      }
      for (let k = 0; k < 15; k++) {
        g.beginPath();
        g.ellipse(
          x + (k % 2 ? 0.055 : -0.055),
          2.62 + k * 0.176,
          0.104,
          0.055,
          k % 2 ? -0.7 : 0.7,
          0,
          2 * PI,
        );
        g.fill();
      }
    }
    for (let j = 0; j < 3; j++)
      for (let k = 0; k < 26; k++) {
        for (let d = 0; d < 4; d++) {
          g.beginPath();
          g.arc(
            0.132 + k * 0.414 + (j % 2 ? 0.17 : 0) + 0.056 * cos((d * PI) / 2),
            1.616 + j * 0.21 + 0.056 * sin((d * PI) / 2),
            0.058,
            0,
            2 * PI,
          );
          g.fill();
        }
      }
    function arch(u, b, w, h, col) {
      g.fillStyle = col;
      g.beginPath();
      g.moveTo(u - w, b);
      g.lineTo(u - w, b - 0.48 * h);
      g.quadraticCurveTo(u - w, b - 0.78 * h, u, b - h);
      g.quadraticCurveTo(u + w, b - 0.78 * h, u + w, b - 0.48 * h);
      g.lineTo(u + w, b);
      g.fill();
    }
    arch(2.602, 3.17, 1.54, 0.76, green);
    arch(2.602, 3.11, 1.36, 0.56, "#596965");
    for (let y = 0; y < 4; y++)
      for (let k = -9 + y * 2; k <= 9 - y * 2; k++) {
        g.fillStyle = "#f7eed5";
        g.fillRect(2.58 + k * 0.12, 3.02 - y * 0.097, 0.05, 0.05);
      }
    for (let u of [5.32, 9.72]) {
      arch(u, 4.87, 0.362, 1.31, green);
      arch(u, 4.8, 0.258, 1.1, "#264838");
    }
    for (let u of [1.29, 3.06, 7.77, 9.45]) {
      arch(u, 1.32, 0.47, 1, green);
      arch(u, 1.3, 0.36, 0.86, "#053d28");
      g.fillStyle = "#ffebb6";
      g.textAlign = "center";
      g.font = ".35px serif";
      g.fillText("الله", u, 1.14, 0.53);
    }
    g.fillStyle = "#063329";
    g.fillRect(4.7, 0.34, 1.42, 0.99);
    g.fillStyle = "#278363";
    for (let k = 0; k < 8; k++) g.fillRect(4.7, 0.37 + k * 0.125, 1.42, 0.041);
    for (let k = 0; k < 15; k++) g.fillRect(4.7 + k * 0.097, 0.35, 0.027, 0.99);
  });
  enamel(x - 2.83, 4.065, 7.975, 4.07, 0.46, dargahName, "#fff5ca", "#036341");
  // The rounded grille and three blades of the wall fan beneath the canopy edge.
  cyl(0x66736a, x - 4.99, 3.1, 0.45, 1.21, 0.092, 1.21, 0, 0, PI / 2);
  for (let j = 0; j < 3; j++) {
    const a = (j * PI * 2) / 3;
    ball(
      0xdad8cb,
      x - 4.92,
      3.1 + 0.29 * cos(a),
      0.45 + 0.29 * sin(a),
      0.12,
      0.57,
      0.24,
      a,
    );
  }
  for (let k = -4; k <= 4; k++)
    box(
      0x26342e,
      x - 4.83,
      3.1,
      0.45 + k * 0.118,
      0.037,
      1.17 * Math.sqrt(1 - (k / 5) ** 2),
      0.029,
    );
  for (let u of [-5.35, -4.37, -1.28, 1.02, 3.1, 5.35])
    for (let i = 0; i < 17; i++) lights.push([x + u, 0.27 + i * 0.25, 7.955]);
  for (let s of [-1, 1]) {
    let u = x + s * 5.01;
    box(white, u, 6.14, 7.42, 0.7, 2.06, 0.75);
    for (let k of [-1, 1])
      cyl(white, u + k * 0.248, 7.49, 7.56, 0.156, 1.2, 0.156);
    for (let h of [6.89, 7.07, 7.93]) box(leaf, u, h, 7.43, 0.79, 0.12, 0.79);
    ball(leaf, u, 8.19, 7.43, 0.68, 0.64, 0.68);
    cyl(gold, u, 8.58, 7.43, 0.058, 0.41, 0.058);
    lights.push([u, 8.81, 7.43]);
    cyl(0x633729, x + s * 3.91, 8.45, z, 0.052, 4.16, 0.052);
    for (let k = 0; k < 16; k++)
      box(
        s > 0 ? leaf : 0xbc1d3c,
        x + s * (3.93 + 0.105 * k),
        9.96 - 0.021 * k,
        z + 0.15 * sin(k * 0.42),
        0.115,
        1.06,
        0.082,
      );
  }
  const dome = new T.SphereGeometry(3.65, 128, 22, 0, 2 * PI, 0, PI / 2),
    colors = [];
  for (let i = 0; i < dome.attributes.position.count; i++) {
    const u = dome.attributes.uv.getX(i);
    colors.push(
      ...new T.Color(
        Math.abs(u * 16 - Math.round(u * 16)) < 0.126 ? leaf : white,
      ).toArray(),
    );
  }
  dome.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  const shell = new T.Mesh(
    dome,
    new T.MeshPhongMaterial({ vertexColors: true }),
  );
  shell.position.set(x, 6.76, z);
  scene.add(shell);
  for (let j = 0; j < 16; j++)
    for (let k = 0; k < 16; k++) {
      const a = (j * PI) / 8,
        b = (k * PI) / 32;
      lights.push([
        x + 3.69 * cos(a) * cos(b),
        6.76 + 3.69 * sin(b),
        z + 3.69 * sin(a) * cos(b),
      ]);
    }
  cyl(gold, x, 10.85, z, 0.103, 1.6, 0.103);
  for (let k = 0; k < 4; k++)
    ball(
      gold,
      x,
      10.41 + k * 0.294,
      z,
      0.53 - k * 0.104,
      0.36,
      0.53 - k * 0.104,
    );
  for (let j = -12; j <= 12; j++) {
    const r = 0.16 - abs(j) * 0.011;
    ball(
      gold,
      x + 0.387 * sin(j * 0.189),
      11.84 - 0.41 * cos(j * 0.189),
      z,
      r,
      r,
      r,
    );
  }
  beadLight(scene, lights);
  for (let k = 0; k < 3; k++)
    for (let i = 0; i < 31; i++) {
      const u = i / 30;
      box(
        [0xd2364e, 0x2068ae, 0xc8ecf7][(i + k) % 3],
        x + 4.5 + u * 2,
        5.45 - 0.97 * sin(PI * u) + 0.1 * k,
        7.72 + u * 10,
        0.052,
        0.337,
        0.31,
        0,
        0,
        0.17,
      );
    }
  block(leaf, x + 4.48, 0.55, 4.51, 0.81, 0.94, 0.7);
  box(deep, x + 4.48, 1.025, 4.51, 0.56, 0.02, 0.08);
  enamel(x + 4.48, 0.67, 4.876, 0.66, 0.18, "दान पेटी", "#ffffff", "#12563c");
  const lower =
    (fn) =>
    (c, u, h, ...rest) =>
      fn(c, u, h - 0.9, ...rest);
  return {
    dx: x,
    altar: 0.82,
    box: lower(box),
    cyl: lower(cyl),
    ball: lower(ball),
    block: lower(block),
    enamel: (u, h, ...args) => enamel(u, h - 0.9, ...args),
  };
}
