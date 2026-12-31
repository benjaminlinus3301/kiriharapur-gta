import * as T from "three";
import { mount } from "./vehicles.js";
const { PI, sin, cos, abs } = Math;

export function floorAt(x, z) {
  if (z < -49 || z > -36.7 || abs(x) > 8.1) return 0;
  if (z < -39 || abs(x) <= 4) return 1.6;
  return Math.max(0, Math.ceil((7.6 - abs(x)) / 0.36)) * 0.16;
}
export const atGarage = (x, z) => abs(x) < 8.45 && z >= -49 && z <= -33.1;

export function landmarks({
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
}) {
  const marble = 0xfff7e7,
    gold = 0xe7ad46,
    slate = 0x35414d,
    green = 0x137a5c;
  function block(c, x, y, z, w, h, d, kind = "stone") {
    box(c, x, y, z, w, h, d);
    solid.push([x, z, w / 2, d / 2, kind]);
  }
  let seed = 557;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function facade(y, z, w, h, texture, lit = false) {
    const a = document.createElement("canvas");
    a.width = 1024;
    a.height = Math.max(96, Math.round((1024 * h) / w));
    texture(a.getContext("2d"), a.width, a.height);
    const map = new T.CanvasTexture(a);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 4;
    const m = new T.Mesh(
      new T.PlaneGeometry(w, h),
      lit
        ? new T.MeshBasicMaterial({ map })
        : new T.MeshPhongMaterial({ map, specular: 0x7496ab, shininess: 41 }),
    );
    m.position.set(0, y, z);
    scene.add(m);
  }
  // Reflected sky, branches and foliage painted on the curtain wall.
  function glass(g, w, h) {
    for (let j = 0; j < h; j++) {
      const n = j / h;
      g.fillStyle =
        "rgb(" + [74 + 110 * n, 154 + 64 * n, 164 + 50 * n].join(",") + ")";
      g.fillRect(0, j, w, 1);
    }
    for (let j = 0; j < 31; j++) {
      g.fillStyle = "#fffee81c";
      g.beginPath();
      g.ellipse(
        rand() * w,
        rand() * h * 0.6,
        w * (0.04 + rand() * 0.14),
        rand() * h * 0.12,
        -0.16,
        0,
        PI * 2,
      );
      g.fill();
    }
    function branch(x, y, r, a, d) {
      const u = x + sin(a) * r,
        v = y - cos(a) * r;
      g.strokeStyle = "#21556880";
      g.lineWidth = d * 1.6;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(u, v);
      g.stroke();
      if (d > 0)
        for (let i = -1; i <= 1; i++)
          branch(
            u,
            v,
            r * (0.48 + rand() * 0.29),
            a + i * 0.6 + rand() * 0.5 - 0.25,
            d - 1,
          );
      else
        for (let j = 0; j < 7; j++) {
          g.fillStyle = j % 3 ? "#1e566123" : "#3f746125";
          g.beginPath();
          g.arc(
            u + w * (rand() - 0.5) * 0.09,
            v + h * (rand() - 0.5) * 0.15,
            rand() * w * 0.018,
            0,
            2 * PI,
          );
          g.fill();
        }
    }
    branch(w * 0.64, h * 1.1, h * 0.28, 0.18, 5);
    branch(w * 0.43, h * 1.3, h * 0.32, -0.21, 4);
    for (let j = 0; j < 8; j++)
      for (let i = 0; i < 12; i++) {
        g.fillStyle = (i + j) % 4 === 0 ? "#16526518" : "#ffffff0b";
        g.fillRect((i * w) / 12, (j * h) / 8, w / 12, h / 8);
        g.strokeStyle = "#203b4899";
        g.lineWidth = 2;
        g.strokeRect((i * w) / 12, (j * h) / 8, w / 12, h / 8);
      }
  }
  const silver = 0xadb6bd,
    scarlet = 0xcb212f;
  // Dark metal cladding above white piers with three inset lattice screens.
  box(0xb9b9b3, 0, 0.031, -39.4, 19, 0.1, 9.6);
  box(0xe7e6df, 0, 11.75, -44, 16.4, 11.5, 10);
  box(0x403c39, 0, 14.96, -44, 16.65, 5.55, 10.24);
  for (let i = 0; i < 31; i++)
    box(0x56504d, 0, 12.35 + i * 0.177, -38.83, 16.66, 0.029, 0.1);
  facade(9.53, -38.68, 13.35, 6.96, glass);
  box(marble, 0, 14.54, -38.59, 13.42, 3.13, 0.26);
  for (let s of [-1, 1]) {
    box(0x579eab, 2.91 * s, 14.54, -38.36, 4.73, 2.52, 0.2);
    for (let j = -1; j <= 1; j++)
      box(slate, 2.91 * s + j * 1.17, 14.54, -38.24, 0.036, 2.54, 0.04);
    box(slate, 2.91 * s, 14.34, -38.23, 4.7, 0.036, 0.05);
    for (let i = 0; i < 7; i++)
      box(silver, 7.43 * s, 6.78 + i * 0.88, -38.94, 1.47, 0.04, 0.2);
    block(marble, s * 8.05, 3, -44, 0.36, 6, 10);
    block(marble, s * 7.56, 3, -39.18, 0.64, 6, 0.44);
    block(0x8eb3bb, s * 5.79, 3.73, -39.12, 3.68, 4.64, 0.16);
    block(marble, s * 4.02, 3.67, -39.05, 0.26, 4.8, 0.32);
    for (let j = 1; j <= 3; j++)
      box(iron, s * (4 + j * 0.96), 3.74, -38.99, 0.044, 4.7, 0.06);
    box(iron, s * 2.5, 6.62, -38.39, 0.13, 1, 0.11, 0.52);
    box(slate, s * 2.5, 7.04, -38.22, 1.02, 0.53, 0.21, -0.45);
    box(cream, s * 2.5, 7.1, -38.08, 0.94, 0.44, 0.04, -0.45);
  }
  for (let a of [-5.95, 0, 5.95])
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 12; j++)
        box(
          0x756f68,
          a + (i - 2) * 0.19,
          13.41 + j * 0.2,
          -38.39,
          0.095,
          0.095,
          0.07,
          0,
          0,
          PI / 4,
        );
  box(0xf3f0ed, 0, 5.92, -38.78, 16.67, 1.47, 1.48);
  facade(
    5.92,
    -38,
    16.61,
    1.31,
    (g, w, h) => {
      g.fillStyle = "#faf9f4";
      g.fillRect(0, 0, w, h);
      g.fillStyle = "#c92735";
      g.beginPath();
      g.moveTo(553, 0);
      g.lineTo(w, 0);
      g.lineTo(w, h);
      g.lineTo(489, h);
      g.fill();
      for (let i of [454, 477]) {
        g.fillStyle = "#38353a";
        g.beginPath();
        g.moveTo(i, 94);
        g.lineTo(i + 51, 15);
        g.lineTo(i + 67, 15);
        g.lineTo(i + 16, 94);
        g.fill();
      }
      g.fillStyle = "#c42129";
      g.font = "900 66px Arial";
      g.fillText("Hero", 55, 71);
      g.fillRect(19, 17, 14, 49);
      g.fillStyle = "#353437";
      g.fillRect(35, 35, 13, 45);
      g.fillStyle = "white";
      g.textAlign = "right";
      g.font = "bold 42px Arial";
      g.fillText("KIRIHARAPUR", 993, 45);
      g.font = "bold 30px Arial";
      g.fillText("GARAGE   /   गेराज", 993, 80);
    },
    true,
  );
  // The ten risers on both sides share their dimensions with floorAt.
  block(iron, 0, 3.01, -48.88, 16.2, 6.02, 0.3);
  solid.push([0, -36.8, 4, 0.07, "metal"]);
  box(0xdcd9d0, 0, 0.83, -37.84, 8, 1.67, 2.16);
  box(0xe7e4df, 0, 0.82, -43.84, 16, 1.69, 10.01);
  box(marble, 0, 5.48, -44, 16, 0.22, 10);
  block(marble, 0, 3.46, -38.38, 0.36, 3.76, 0.38);
  for (let j = -9; j <= 9; j++)
    box(silver, j * 0.43, 2.14, -36.76, 0.047, 0.99, 0.05);
  for (let y of [1.87, 2.22, 2.64]) box(silver, 0, y, -36.76, 8, 0.049, 0.061);
  for (let s of [-1, 1]) {
    box(0x222529, s * 1.98, 0.76, -36.72, 3.7, 1.27, 0.1);
    for (let j = 0; j < 10; j++) {
      const a = 7.42 - j * 0.36,
        h = (j + 1) * 0.16;
      box(0x949797, s * a, 0.06 + h / 2, -37.86, 0.365, h, 2.08);
      box(scarlet, s * a, 0.044 + h / 2, -36.78, 0.37, h, 0.11);
      box(marble, s * a, 0.068 + h, -37.86, 0.366, 0.026, 2);
      box(silver, s * a, h + 0.55, -36.78, 0.043, 1, 0.046);
    }
    solid.push([s * 5.8, -36.79, 1.8, 0.08, "metal"]);
    for (let y of [0.28, 0.63, 1.05])
      box(silver, 5.8 * s, y + 0.8, -36.78, 4, 0.055, 0.063, 0, 0, -s * 0.4182);
    for (let j = 0; j < 18; j++)
      box(0x35404a, 1.98 * s, 0.23 + j * 0.064, -36.655, 3.56, 0.017, 0.03);
    for (let j = 0; j < 6; j++) {
      box(cream, 5.32 * s, 5.325, -39.8 - j * 1.5, 3.7, 0.056, 0.24);
      box(slate, 5.32 * s, 1.663, -39.8 - j * 1.5, 4, 0.016, 0.023);
    }
    const display = new T.Group();
    mount(display, s === 1 ? 9 : 1);
    display.rotation.y = s < 0 ? 2.77 : 2.22;
    display.position.set(4.65 * s, 1.78, -42.49);
    scene.add(display);
    box(slate, 4.65 * s, 1.692, -42.49, 4.3, 0.11, 5.7);
    box(scarlet, 4.65 * s, 1.75, -42.49, 4.28, 0.02, 5.68);
    solid.push([4.65 * s, -42.49, s === 1 ? 1.1 : 1.67, s === 1 ? 1.05 : 2.32]);
  }
  sign("11 MODELS   •   GARAGE", 0, 3.97, -48.67, 7.9);
  block(scarlet, 0, 2.12, -46.57, 4.6, 1.03, 1);
  box(marble, 0, 2.67, -46.57, 4.8, 0.13, 1.22);
  for (let j = 0; j < 10; j++)
    box(cream, j * 1.51 - 6.8, 5.29, -38.42, 0.32, 0.06, 0.3);
  const garageBoundary = [0, -43, 8.23, 6.32, "stone"];

  // The western river separates the school and the shrine. Leave one road-width gap.
  for (let s of [-1, 1]) {
    const a = -87 + 8.08 * s;
    for (let [start, end] of [
      [-185, -36.48],
      [-27.52, 185],
    ]) {
      const mid = (start + end) / 2;
      solid.push([-87, mid, 8.05, (end - start) / 2, "water"]);
      box(0xc89d66, a, 0.031, mid, 0.89, 0.13, end - start);
    }
    for (let j = 0; j < 136; j++) {
      const z = j * 2.27 - 154;
      if (abs(z + 32) < 6) continue;
      const ax = a + s * (rand() * 0.57 - 0.2);
      ball(
        j % 2 ? 0x96937e : 0xc1a379,
        ax,
        0.09,
        z,
        0.7 + rand() * 0.8,
        0.26 + rand() * 0.42,
        1.44,
      );
      for (let l = 0; l < 6; l++)
        box(
          l % 2 ? 0x547848 : 0x839b35,
          ax + rand() * 0.43,
          0.34,
          z + rand() * 0.75,
          0.052,
          0.82 + rand() * 0.54,
          0.064,
          0.24 * l,
          0,
          0.35 - rand() * 0.7,
        );
    }
  }
  let waterGeo = new T.PlaneGeometry(16, 360, 20, 360);
  waterGeo.rotateX(-PI / 2);
  const water = new T.Mesh(
    waterGeo,
    new T.MeshPhongMaterial({
      color: 0x328c9a,
      shininess: 47,
      specular: 0x99cacc,
      vertexColors: true,
    }),
  );
  water.position.set(-87, 0.11, 0);
  water.receiveShadow = true;
  scene.add(water);
  const v = waterGeo.attributes.position,
    colors = new Float32Array(v.count * 3);
  for (let i = 0; i < v.count; i++) {
    const f = abs(v.getX(i) / 8);
    new T.Color(0x98d8ee)
      .lerp(new T.Color(0xeeffba), f * f)
      .multiplyScalar(0.76 + rand() * 0.3)
      .toArray(colors, 3 * i);
  }
  waterGeo.setAttribute("color", new T.BufferAttribute(colors, 3));
  const ripples = new T.InstancedMesh(
    new T.PlaneGeometry(),
    new T.MeshBasicMaterial({
      color: 0x94d7ce,
      transparent: true,
      opacity: 0.69,
    }),
    185,
  );
  const dummy = new T.Object3D();
  for (let j = 0; j < 185; j++) {
    dummy.rotation.x = -PI / 2;
    dummy.position.set(-94 + rand() * 14, 0.17, -94 + rand() * 122);
    dummy.scale.set(0.22 + rand() * 1.4, 0.023 + rand() * 0.055, 1);
    dummy.updateMatrix();
    ripples.setMatrixAt(j, dummy.matrix);
  }
  scene.add(ripples);
  function flow(t) {
    for (let i = 0; i < v.count; i++) {
      const x = v.getX(i),
        z = v.getZ(i);
      v.setY(
        i,
        0.036 * sin(2 * x + 0.86 * z - t * 2) + 0.014 * cos(z * 2.1 - t * 3.4),
      );
    }
    v.needsUpdate = true;
    waterGeo.computeVertexNormals();
    ripples.position.z = (t * 0.51) % 6;
    ripples.position.x = 0.38 * sin(t * 0.65);
  }
  // Steel bowstring bridge, brick abutments, pedestrian paths, road markings.
  box(0x676a67, -87, 0.073, -32, 20, 0.056, 9.4);
  for (let j = -4; j <= 4; j++)
    box(cream, -87 + j * 2.14, 0.107, -32, 1.23, 0.012, 0.135);
  for (let i of [-1, 1]) {
    const z = -32 + 4.43 * i;
    block(slate, -87, 0.26, z, 20, 0.42, 0.24, "metal");
    box(0xd7c6a8, -87, 0.089, z - i * 0.52, 20, 0.107, 0.9);
    box(cream, -87, 1.24, z, 20, 0.075, 0.08);
    for (let j = 0; j <= 20; j++) {
      const a = -97 + j,
        h = 1.2 + sin((j * PI) / 20) * 3.44;
      box(0x356275, a, 0.53 + h * 0.5, z, 0.09, h - 0.67, 0.096);
      box(j % 2 ? slate : 0xf2c340, a, 0.35, z - i * 0.13, 0.98, 0.32, 0.042);
      if (j === 20) continue;
      const dy = 1.2 + sin(((j + 1) * PI) / 20) * 3.44 - h;
      box(
        teal,
        a + 0.5,
        h + dy * 0.5,
        z,
        Math.hypot(1, dy) + 0.014,
        0.25,
        0.33,
        0,
        0,
        Math.atan(dy),
      );
    }
    for (let j of [-1, 1]) {
      const a = -87 + 9.94 * j;
      box(red, a, 1.19, z, 0.73, 2.36, 0.73);
      box(cream, a, 2.41, z, 0.94, 0.2, 0.94);
      ball(0xffdc82, a, 2.8, z, 0.54, 0.64, 0.54);
    }
  }
  // DPS Kedapur courtyard with open gates and classrooms.
  const school = -64;
  box(0xe1c096, school, 0.035, -41, 24, 0.097, 10);
  block(cream, school, 2, -51, 23, 4, 0.31);
  box(0xde9a55, school, 5.77, -46, 23, 3.49, 10);
  for (let y of [4.04, 7.62])
    box(marble, school, y, -45.45, 23.83, 0.24, 11.81);
  box(0x364b6c, school, 7.92, -45.45, 23.5, 0.47, 11.45);
  for (let s of [-1, 1]) {
    block(0xf8d693, school + s * 11.49, 1.98, -46, 0.31, 4, 10);
    block(0xe0a056, school + s * 11.6, 0.49, -39, 0.28, 0.98, 4);
    block(0xc07941, school + s * 7.65, 0.47, -37.22, 8.1, 0.94, 0.33);
    block(marble, school + s * 3.52, 1.41, -37.22, 0.58, 2.82, 0.56);
    block(slate, school + s * 3.52, 1, -38.54, 0.12, 2.05, 2.52, "metal");
    for (let j = 0; j < 14; j++)
      box(0x917444, school + s * 3.52, 1, -37.4 - j * 0.17, 0.18, 2, 0.033);
    tree(school + s * 10, -38.77);
    for (let j = 0; j < 7; j++)
      box(0x646956, school + s * (4.58 + j), 1.32, -37.22, 0.058, 0.78, 0.059);
    box(0x344858, school + s * 7.65, 1.73, -37.22, 8.15, 0.067, 0.085);
  }
  for (let col = -3; col <= 3; col++) {
    let a = school + col * 3.55;
    if (col !== 0) {
      block(marble, a, 1.93, -40.21, 0.33, 3.86, 0.37);
      box(marble, a, 5.83, -40.21, 0.33, 3.76, 0.37);
      box(0x345a6d, a, 5.86, -40.9, 2.25, 2.19, 0.21);
      for (let j = -2; j <= 2; j++)
        box(cream, a + j * 0.38, 5.84, -40.78, 0.052, 2.14, 0.04);
      if (abs(col) === 3) continue;
    }
    if (col === 0) continue;
    for (let row = 0; row < 3; row++) {
      const z = -43.58 - row * 1.95;
      block(0xa76130, a, 0.79, z, 2.36, 0.128, 0.68, "wood");
      block(0x6e3921, a, 0.44, z + 0.66, 2.36, 0.128, 0.41, "wood");
      for (let j of [-1, 1]) box(slate, a + j * 0.96, 0.39, z, 0.09, 0.78, 0.1);
      box(row % 2 ? red : teal, a + 0.38, 0.89, z, 0.34, 0.07, 0.45);
    }
  }
  box(0x286453, school, 1.99, -50.67, 7.5, 2.61, 0.24);
  sign("A  B  C   •   अ  आ  इ   •   १  २  ३", school, 2.07, -50.49, 6.7);
  sign("DPS स्कूल केडापुर", school, 5.6, -39.49, 11.6);
  sign("DPS SCHOOL  •  KEDAPUR", school, 3.54, -37.19, 7.76);
  block(slate, -72.51, 3.04, -38.14, 0.087, 6.08, 0.08, "metal");
  for (let j = 0; j < 3; j++)
    box(
      [0xf59125, marble, 0x1f9859][j],
      -71.48,
      5.87 - j * 0.405,
      -38.14,
      2.12,
      0.405,
      0.06,
    );
  cyl(0x192953, -71.48, 5.47, -38.083, 0.34, 0.04, 0.34, PI / 2);

  // Dargah beyond the bridge. Revolved dome profiles and cusped entry arches.
  const shrine = -109;
  box(0xd8c4a4, shrine, 0.037, -43, 22, 0.099, 14);
  block(marble, shrine, 2.79, -50.42, 16, 5.56, 0.31);
  box(marble, shrine, 5.64, -45.5, 16.55, 0.36, 10.88);
  box(green, shrine, 5.99, -45.5, 16.8, 0.38, 11.15);
  box(marble, shrine, 6.25, -45.5, 17.1, 0.18, 11.36);
  function dome(x, y, z, r) {
    const points = [
      [1, 0],
      [1.05, 0.21],
      [1, 0.48],
      [0.86, 0.73],
      [0.61, 0.95],
      [0.29, 1.11],
      [0.09, 1.27],
      [0, 1.32],
    ].map(([u, v]) => new T.Vector2(u * r, v * r));
    const mesh = new T.Mesh(
      new T.LatheGeometry(points, 40),
      new T.MeshPhongMaterial({
        color: 0x13815e,
        shininess: 27,
        specular: 0x778562,
      }),
    );
    mesh.castShadow = true;
    mesh.position.set(x, y, z);
    scene.add(mesh);
    cyl(gold, x, y, z, 2.15 * r, 0.113, 2.15 * r);
    cyl(gold, x, y + r * 1.45, z, 0.081, r * 0.54, 0.081);
    for (let j = 0; j < 3; j++)
      ball(
        gold,
        x,
        y + r * (1.32 + j * 0.13),
        z,
        (r * 0.2) / (1 + j * 0.26),
        r * 0.16,
        (r * 0.2) / (1 + j * 0.26),
      );
  }
  cyl(marble, shrine, 6.87, -45.5, 7.95, 1.26, 7.95);
  for (let i = 0; i < 24; i++) {
    const a = (i * PI) / 12;
    cyl(
      gold,
      shrine + 3.98 * sin(a),
      6.91,
      -45.5 + 3.98 * cos(a),
      0.079,
      1.12,
      0.079,
    );
  }
  dome(shrine, 7.54, -45.5, 3.98);
  const crescent = new T.Mesh(
    new T.TorusGeometry(0.52, 0.072, 8, 24, PI * 1.43),
    new T.MeshStandardMaterial({ color: gold }),
  );
  crescent.position.set(shrine, 14.88, -45.52);
  crescent.rotation.z = PI * 0.784;
  scene.add(crescent);
  for (let s of [-1, 1]) {
    block(cream, shrine + 7.86 * s, 2.75, -45.55, 0.32, 5.5, 10);
    for (let d of [-1, 1]) {
      let a = shrine + s * 7.83,
        b = -45.7 + 5.35 * d;
      cyl(marble, a, 4.32, b, 1.28, 8.64, 1.28);
      solid.push([a, b, 0.68, 0.68]);
      for (let y of [0.43, 2.17, 5.44, 7.23, 8.51]) {
        cyl(green, a, y, b, 1.52, 0.21, 1.52);
        cyl(gold, a, y + 0.17, b, 1.66, 0.087, 1.66);
      }
      dome(a, 8.7, b, 0.87);
    }
    block(cream, shrine + s * 7.51, 0.52, -36.65, 6.69, 1.04, 0.34);
    block(marble, shrine + s * 4.11, 1.91, -36.65, 0.78, 3.82, 0.79);
    dome(shrine + s * 4.11, 3.82, -36.65, 0.59);
    for (let j = 0; j < 9; j++)
      box(
        green,
        shrine + s * (4.8 + j * 0.72),
        1.14,
        -36.65,
        0.28,
        0.28,
        0.3,
        0,
        0,
        0.785,
      );
    tree(shrine + s * 10.01, -40.91);
  }
  for (let i of [-2.54, 2.54])
    block(marble, shrine + i, 2.84, -40.55, 0.55, 5.68, 0.72);
  for (let a of [-5.05, 0, 5.05]) {
    for (let i = -13; i <= 13; i++) {
      const h =
        5.34 -
        1.89 * (1 - Math.sqrt(Math.max(0, 1 - (i / 13) ** 2))) -
        0.12 * Math.abs(sin(i * 0.91));
      box(
        marble,
        shrine + a + i * 0.18,
        (5.63 + h) * 0.5,
        -40.57,
        0.19,
        5.67 - h,
        0.74,
      );
      box(green, shrine + a + i * 0.18, h, -40.16, 0.194, 0.16, 0.083);
    }
    box(0x9c3f39, shrine + a, 0.103, -45.18, 4.24, 0.029, 8.62);
    for (let s of [-1, 1])
      box(gold, shrine + a + s * 1.93, 0.122, -45.18, 0.067, 0.012, 8.56);
    for (let j = 0; j < 5; j++)
      box(
        0xddac68,
        shrine + a,
        0.123,
        -42 - j * 1.57,
        0.65,
        0.016,
        0.65,
        0,
        0.785,
      );
    cyl(gold, shrine + a, 4.97, -46.82, 0.04, 1.43, 0.04);
    ball(0xffd080, shrine + a, 4.23, -46.82, 0.61, 0.87, 0.61);
  }
  sign("दरगाह हचत उजाहिदीन", shrine, 3.85, -36.17, 8.29);
  return { flow, garageBoundary };
}
