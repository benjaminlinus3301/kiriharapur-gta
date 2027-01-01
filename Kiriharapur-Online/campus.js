import * as T from "three";
const { sin, cos, abs, PI } = Math;
export const schoolName = "DPS Kiriharapur";
import { gayatri, dargah } from "./sanctuaries.js";
export const templeName = "Gayatri Temple";
export function templeFloor(x, z) {
  if (abs(x + 109) > 7.65 || z < -53.2 || z > -37.82) return 0;
  if (z <= -40.22) return 0.9;
  if (abs(x + 109) > 5.98) return 0;
  return Math.min(6, Math.ceil((-z - 37.82) / 0.4)) * 0.15;
}

export function campus({
  box,
  cyl,
  ball,
  block,
  solid,
  sign,
  scene,
  tree,
  rand,
}) {
  const white = 0xfff9ed,
    saffron = 0xf25b25,
    leaf = 0x047555,
    ink = 0x253839,
    dark = 0x183c3a,
    wood = 0x793f27,
    blue = 0x274e61,
    brass = 0xd7963f;
  // High contrast lettering and enamel signs are drawn locally for offline play.
  function enamel(x, y, z, w, h, title, textColor, bg, angle = 0) {
    const page = document.createElement("canvas");
    page.width = 1024;
    page.height = Math.max(110, Math.round((1024 * h) / w));
    const c = page.getContext("2d"),
      H = page.height;
    c.fillStyle = bg;
    c.fillRect(0, 0, 1024, H);
    c.strokeStyle = textColor;
    c.lineWidth = 4;
    c.strokeRect(9, 9, 1006, H - 18);
    c.fillStyle = textColor;
    c.font = "900 " + Math.round(H * 0.69) + "px Arial, sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(title, 512, H * 0.56, 951);
    const texture = new T.CanvasTexture(page);
    texture.colorSpace = T.SRGBColorSpace;
    texture.anisotropy = 4;
    const mesh = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map: texture }),
    );
    mesh.position.set(x, y, z);
    mesh.rotation.y = angle;
    scene.add(mesh);
  }
  // Two connected wings around a sunlit court, with shaded continuous corridors.
  const sx = -64;
  box(0xe4bb88, sx, 0.036, -45, 26, 0.103, 17.8);
  box(0xd5b58e, sx, 0.052, -49.92, 24, 0.097, 8.95);
  block(0xf1dbbc, sx, 1.89, -53.74, 24, 3.78, 0.28);
  for (const side of [-1, 1])
    block(0xf6e2bd, sx + 11.85 * side, 1.9, -50, 0.3, 3.8, 7.66);
  box(0xe7d9be, sx, 5.57, -50.98, 24, 3.72, 5.55);
  // The west wing has a covered colonnade at right angles to the main one.
  block(0xf4e8cf, sx - 11.84, 1.9, -41.7, 0.3, 3.8, 8.94);
  box(0xefe3cd, sx - 10.21, 5.63, -41.64, 3.55, 3.56, 9.7);
  for (const [h, c] of [
    [3.32, leaf],
    [3.65, white],
    [3.98, saffron],
    [7.15, leaf],
    [7.48, white],
    [7.81, saffron],
  ]) {
    box(c, sx, h, -49.88, 24.6, 0.34, 9.19);
    box(c, sx - 9.47, h, -41.5, 5.67, 0.34, 9.65);
  }
  for (const y of [3.18, 7.01]) {
    box(white, sx, y, -45.24, 24.73, 0.073, 0.4);
    box(white, sx - 6.63, y, -41.51, 0.4, 0.073, 9.88);
  }
  for (let j = 0; j < 8; j++) {
    const a = sx - 10.5 + j * 3;
    box(blue, a, 5.42, -48.16, 2.66, 2.53, 0.1);
    for (let m of [-1, 0, 1])
      box(white, a + 0.68 * m, 5.42, -48.06, 0.042, 2.54, 0.08);
    box(white, a, 6.18, -48.07, 2.66, 0.074, 0.1);
    if (abs(a - sx) > 3) {
      box(0xe1c79e, a, 1.6, -47.52, 3, 3.23, 0.19);
      solid.push([a, -47.52, 1.5, 0.12]);
      box(ink, a, 1.76, -47.38, 2.27, 1.73, 0.11);
      for (let k = -4; k <= 4; k++)
        box(dark, a + 0.247 * k, 1.76, -47.29, 0.058, 1.69, 0.09);
    }
  }
  for (let j of [-1, 1]) {
    // Two doors swung against the wall, with the central classroom accessible.
    block(0x356353, sx + j * 3.06, 1.33, -48.22, 0.12, 2.67, 1.46, "wood");
    for (let row = 0; row < 2; row++)
      for (let col = 0; col < 3; col++) {
        const x = sx + j * (2.43 + col * 3.44),
          z = -49.36 - row * 1.81;
        block(0xad6735, x, 0.846, z, 2.34, 0.123, 0.59, "wood");
        block(wood, x, 0.48, z + 0.68, 2.36, 0.115, 0.38, "wood");
        for (const s of [-1, 1]) {
          box(ink, x + 0.99 * s, 0.44, z, 0.082, 0.8, 0.082);
          box(ink, x + 0.99 * s, 0.27, z + 0.68, 0.079, 0.41, 0.078);
        }
        box(col % 2 ? saffron : leaf, x + 0.36, 0.93, z, 0.38, 0.059, 0.47);
      }
  }
  box(dark, sx, 1.95, -53.5, 7.85, 2.4, 0.18);
  sign("A  B  C   •   अ  आ  इ   •   १  २  ३", sx, 2.1, -53.34, 7.3);
  for (let j = -4; j <= 4; j++) {
    const a = sx + 3 * j;
    if (j !== 0)
      block(j < 0 ? saffron : leaf, a, 1.64, -45.73, 0.29, 3.28, 0.3);
    box(white, a, 5.46, -45.73, 0.19, 3.16, 0.21);
    if (j !== 4) box(dark, a + 1.5, 4.54, -45.6, 2.98, 1.04, 0.12);
  }
  for (let j = 0; j < 3; j++) {
    const z = -38.64 - j * 3;
    block(saffron, sx - 7, 1.7, z - 0.94, 0.29, 3.39, 0.32);
    box(white, sx - 7, 5.45, z - 0.94, 0.2, 3.02, 0.2);
    box(blue, sx - 8.4, 5.46, z, 0.12, 2.51, 2.65);
    box(ink, sx - 6.87, 4.54, z, 0.1, 1.04, 2.92);
    box(dark, sx - 11.62, 1.43, z, 0.16, 2.85, 2.65);
    box(leaf, sx - 11.5, 1.46, z, 0.12, 2.32, 1.79);
  }
  for (let j = 0; j < 3; j++)
    box(white, sx + 5.15 + j * 2.5, 8.78, -47.31, 0.14, 1.97, 0.14);
  box(0x5b5247, sx + 7.65, 9.82, -47.7, 6.22, 0.16, 3.37, -0.08);
  enamel(sx + 7.63, 8.87, -46.1, 3.54, 1.56, "DPS", "#bd2c25", "#fffbed");
  enamel(sx, 3.83, -45.02, 8.45, 1.19, schoolName, "#bc3027", "#fff8e6");
  // Palms, curved stone edging, marigolds and a low round fountain.
  function palm(x, z, h) {
    cyl(0x764727, x, h / 2, z, 0.3, h, 0.3);
    solid.push([x, z, 0.16, 0.16, "wood"]);
    for (let j = 0; j < 19; j++)
      cyl(0x9c7350, x, 0.22 + (j * h) / 20, z, 0.326, 0.047, 0.326);
    for (let j = 0; j < 11; j++) {
      const a = j * 2.4;
      for (let m = 0; m < 6; m++) {
        const r = 0.27 + m * 0.35,
          y = h + sin((m + 0.5) * 0.65) * 0.61 - m * 0.12 + (j % 3) * 0.17;
        const u = x + r * sin(a),
          v = z + r * cos(a);
        ball(
          [0x2b6439, 0x477f39, 0x397631][j % 3],
          u,
          y,
          v,
          0.4 + 0.23 * sin(m * 0.72),
          0.18,
          0.82,
          0.21 * m - 0.53,
          a,
        );
      }
    }
    for (let k = 0; k < 3; k++)
      ball(
        0x969539,
        x + 0.21 * cos(k * 2),
        h - 0.25,
        z + 0.21 * sin(k * 2),
        0.25,
        0.32,
        0.25,
      );
  }
  palm(sx - 4.6, -43.3, 6.3);
  palm(sx + 4.68, -43.73, 6.65);
  for (const s of [-1, 1]) {
    for (let j = 0; j < 34; j++) {
      const a = s * (4.72 + j * 0.217),
        z = -37.71 - Math.pow(j / 34, 2) * 1.46;
      box(0xd2946a, sx + a, 0.205, z, 0.25, 0.34, 1.13);
      ball(0x447438, sx + a, 0.43, z, 0.56, 0.46, 0.98);
      for (let k = 0; k < 3; k++)
        ball(
          [0xff7743, 0xffd144, white, 0xcd3138][(k + j) % 4],
          sx + a,
          0.61 + rand() * 0.15,
          z + rand() * 0.81 - 0.4,
          0.148,
          0.143,
          0.161,
        );
    }
    solid.push([sx + 8.39 * s, -38.21, 3.85, 1.21]);
  }
  const fx = sx + 9.33,
    fz = -41.4;
  for (let [y, r, h, c] of [
    [0.23, 3.44, 0.36, 0xb88863],
    [0.45, 3.63, 0.19, white],
    [0.56, 3.16, 0.06, 0x5cb5bb],
    [0.86, 0.49, 0.87, 0xe7c898],
    [1.35, 1.77, 0.21, white],
    [1.48, 1.53, 0.08, 0x64b8c6],
  ])
    cyl(c, fx, y, fz, r, h, r);
  ball(0xffefb9, fx, 1.67, fz, 0.31, 0.42, 0.31);
  solid.push([fx, fz, 1.73, 1.73]);
  tree(-48.6, -39.65);

  // Gayatri Temple with a windowed upper floor, shaded stairs and a ribbed dome.
  const dx = -109,
    dz = -46.65,
    orange = 0xf96328,
    vermillion = 0xd8451a,
    stone = 0xe1d8c9;
  box(0xbda77f, dx, 0.039, dz, 20, 0.113, 19);
  box(stone, dx, 0.492, dz, 15.28, 0.995, 13.01);
  block(orange, dx, 3.12, -53, 15.18, 4.38, 0.34);
  box(orange, dx, 5.65, dz, 15.26, 1.93, 13.04);
  box(blue, dx, 7.57, dz, 14.98, 2.22, 12.93);
  box(orange, dx, 8.89, dz, 15.49, 0.53, 13.15);
  for (let y of [5.01, 8.91]) {
    box(vermillion, dx, y, dz, 16.71, 0.24, 14.36);
    box(orange, dx, y + 0.11, dz, 16.82, 0.16, 14.48);
  }
  for (let s of [-1, 1]) {
    block(orange, dx + 7.46 * s, 3.1, dz, 0.32, 4.17, 12.95);
    block(orange, dx + s * 5.64, 3.15, -40.32, 3.86, 4.1, 0.38);
    // White veranda posts and a second staircase on the side.
    for (let j of [2.31, 5.9]) {
      cyl(white, dx + j * s, 2.37, -37.9, 0.23, 4.7, 0.23);
      solid.push([dx + j * s, -37.9, 0.12, 0.12]);
    }
    box(orange, dx + s * 4.14, 4.63, -38.98, 4.7, 0.27, 3.17);
    box(vermillion, dx + s * 4.14, 4.41, -38.98, 4.92, 0.19, 3.34);
    for (let j = 0; j < 6; j++) {
      const y = 0.15 * (j + 1);
      box(
        white,
        dx + 4.21 * s,
        0.088 + y / 2,
        -38.02 - 0.4 * j,
        3.57,
        y,
        0.418,
      );
      for (let a of [2.48, 5.91])
        cyl(white, dx + s * a, y + 0.56, -38.02 - 0.4 * j, 0.086, 0.97, 0.086);
    }
    for (let a of [2.48, 5.91]) {
      solid.push([dx + a * s, -39, 0.085, 1.15]);
      box(white, dx + a * s, 1.57, -39.02, 0.124, 0.12, 2.61, 0.36);
    }
    block(orange, dx + 6.81 * s, 0.58, -39.05, 1.59, 1.16, 2.28);
    for (let j = -3; j <= 3; j++) {
      box(white, dx + j * 2.48, 7.51, dz + s * 6.47, 0.108, 2.54, 0.15);
      box(white, dx + s * 7.49, 7.51, dz + j * 2.125, 0.143, 2.54, 0.108);
    }
    for (let j = -6; j <= 6; j++) {
      box(ink, dx + j * 1.239, 7.51, dz + s * 6.47, 0.032, 2.25, 0.04);
      box(ink, dx + s * 7.49, 7.51, dz + j * 1.062, 0.043, 2.25, 0.037);
    }
    for (let j of [-3.65, 0, 3.65]) {
      box(0x754034, dx + s * 7.65, 3.2, dz + j, 0.11, 1.66, 1.3);
      for (let l = -2; l <= 2; l++)
        box(white, dx + s * 7.73, 3.2, dz + j + 0.217 * l, 0.07, 1.63, 0.046);
      box(vermillion, dx + s * 7.94, 4.13, dz + j, 0.78, 0.137, 1.68);
    }
    for (let j of [2.84, 5.72])
      box(0x8d321e, dx + s * j, 5.93, -40.08, 1.07, 0.53, 0.16);
    for (let j of [4.8, 6.49]) {
      box(0x773933, dx + s * j, 3.05, -40.04, 1.21, 1.57, 0.26);
      box(white, dx + s * j, 2.24, -39.93, 1.4, 0.13, 0.41);
      for (let l = -2; l <= 2; l++)
        box(white, dx + s * j + 0.22 * l, 3.06, -39.88, 0.055, 1.59, 0.066);
    }
  }
  for (let j = 0; j < 6; j++) {
    let y = (j + 1) * 0.15;
    box(0xeeeae1, dx, 0.088 + y / 2, -38.02 - j * 0.4, 4.91, y, 0.409);
  }
  enamel(dx, 5.05, -39.31, 7.8, 1.12, templeName, "#fff4c7", "#922c19");
  // Roof arcade and fluted, warm copper dome. Each rib follows the dome profile.
  cyl(orange, dx, 9.38, dz, 9.25, 0.56, 9.25);
  for (let j = 0; j < 20; j++) {
    const a = (PI * j) / 10;
    cyl(white, dx + 4.31 * sin(a), 10.27, dz + 4.31 * cos(a), 0.14, 1.81, 0.14);
    for (let l = 0; l < 5; l++) {
      const b = a + ((l + 0.5) * PI) / 50,
        h = 0.48 - 0.32 * sin((PI * (l + 0.5)) / 5);
      box(
        orange,
        dx + 4.29 * sin(b),
        11.21 - h / 2,
        dz + 4.29 * cos(b),
        0.275,
        h,
        0.23,
        0,
        b,
      );
    }
  }
  cyl(orange, dx, 11.34, dz, 9.45, 0.32, 9.45);
  cyl(brass, dx, 11.62, dz, 7.05, 0.45, 7.05);
  const profile = [
    [3.28, 0],
    [3.4, 0.67],
    [3.32, 1.37],
    [3, 2.15],
    [2.47, 2.8],
    [1.64, 3.46],
    [0.73, 3.87],
    [0.21, 4.35],
    [0, 4.49],
  ];
  const shell = new T.Mesh(
    new T.LatheGeometry(
      profile.map((p) => new T.Vector2(...p)),
      48,
    ),
    new T.MeshPhongMaterial({
      color: 0xfc8938,
      specular: 0xffcd81,
      shininess: 28,
    }),
  );
  shell.position.set(dx, 11.78, dz);
  shell.castShadow = true;
  scene.add(shell);
  const ribs = [];
  for (let j = 0; j < 26; j++)
    for (let k = 0; k < profile.length - 1; k++) {
      const a = (j * PI) / 13;
      for (let [r, h] of [profile[k], profile[k + 1]])
        ribs.push(
          dx + sin(a) * (r + 0.025),
          11.78 + h,
          dz + cos(a) * (r + 0.025),
        );
    }
  const ribGeo = new T.BufferGeometry();
  ribGeo.setAttribute("position", new T.Float32BufferAttribute(ribs, 3));
  scene.add(
    new T.LineSegments(ribGeo, new T.LineBasicMaterial({ color: 0xffce79 })),
  );
  cyl(ink, dx, 17.11, dz, 0.052, 2.6, 0.052);
  for (let i = 0; i < 3; i++)
    ball(
      brass,
      dx,
      16.2 + i * 0.28,
      dz,
      0.48 - i * 0.11,
      0.46,
      0.48 - i * 0.11,
    );

  // Marble floor and borders around the idol.
  box(white, dx, 0.967, dz, 14.65, 0.046, 12.54);
  for (let i = -6; i < 7; i++) {
    box(0xbdbbb0, dx + i, 1, dz, 0.016, 0.009, 12.36);
    box(0xbdbbb0, dx, 1, dz + i, 14.68, 0.009, 0.016);
    box(0xd5c6af, dx + i, 0.98, -52.73, 0.033, 7, 0.078);
  }
  for (let s of [-1, 1]) {
    box(white, dx + 7.25 * s, 2.83, dz, 0.145, 3.78, 12.41);
    box(0x306959, dx + 5.46 * s, 1.02, dz, 2.23, 0.02, 11.25);
    for (let j = 0; j < 16; j++)
      box(
        brass,
        dx + 5.46 * s,
        1.034,
        dz - 5.23 + j * 0.688,
        1.99,
        0.012,
        0.03,
      );
  }
  box(white, dx, 2.88, -52.71, 14.58, 3.9, 0.16);

  // Ornamental wall panels above the back of the enclosure.
  for (let j = -2; j <= 2; j++) {
    const x = dx + j * 2.18;
    box(0xe1d4c4, x, 2.8, -52.57, 1.88, 2.49, 0.08);
    box(white, x, 2.81, -52.5, 1.76, 2.38, 0.09);
    for (let s of [-1, 1]) {
      box(brass, x + s * 0.79, 2.62, -52.4, 0.038, 1.74, 0.042);
      for (let k = 0; k < 8; k++) {
        const a = (k * PI) / 16;
        box(
          brass,
          x + s * 0.79 * cos(a),
          3.5 + 0.38 * sin(a),
          -52.4,
          0.18,
          0.052,
          0.044,
          0,
          0,
          -s * cos(a) * 1.16,
        );
      }
    }
  }
  const kit = { scene, box, cyl, ball, solid, block, enamel };
  const lamp = gayatri(kit);
  const interior = dargah(kit);
  // The cloth and garland measurements use a local Y datum at the dais.
  function enclosure({ dx, altar, box, ball, cyl, block, enamel }) {
    // Drape pattern, repeated independently on the canopy and the silver textile.
    function weave(light) {
      const sheet = document.createElement("canvas");
      sheet.width = sheet.height = 256;
      const g = sheet.getContext("2d");
      g.fillStyle = light ? "#eee6da" : "#12705d";
      g.fillRect(0, 0, 256, 256);
      for (let j = 0; j < 6; j++)
        for (let i = 0; i < 6; i++) {
          let x = 51.2 * i,
            y = 51.2 * j;
          g.strokeStyle = light ? "#b9b1aa" : "#f6cd65";
          g.lineWidth = 3;
          g.beginPath();
          g.moveTo(x - 25.6, y);
          g.lineTo(x, y - 25.6);
          g.lineTo(x + 25.6, y);
          g.lineTo(x, y + 25.6);
          g.closePath();
          g.stroke();
          for (let k = 0; k < 6; k++) {
            const a = (k * PI) / 3;
            g.fillStyle = light ? "#bc3731" : "#c72d31";
            g.beginPath();
            g.ellipse(x + cos(a) * 7, y + sin(a) * 7, 6, 3, a, 0, PI * 2);
            g.fill();
          }
          g.fillStyle = "#f9d171";
          g.beginPath();
          g.arc(x, y, 4, 0, 2 * PI);
          g.fill();
        }
      const map = new T.CanvasTexture(sheet);
      map.colorSpace = T.SRGBColorSpace;
      map.wrapS = map.wrapT = T.RepeatWrapping;
      map.repeat.set(3, 2);
      return new T.MeshStandardMaterial({
        map,
        side: T.DoubleSide,
        roughness: 0.68,
        emissive: light ? 0x342c21 : 0x15120c,
      });
    }
    const cloth = new T.Mesh(
      new T.PlaneGeometry(7.5, 6.18, 28, 20),
      weave(false),
    );
    const vs = cloth.geometry.attributes.position;
    for (let i = 0; i < vs.count; i++)
      vs.setZ(
        i,
        -0.43 * cos(vs.getX(i) * 0.42) * cos(vs.getY(i) * 0.51) +
          0.048 * sin(vs.getX(i) * 14),
      );
    cloth.geometry.computeVertexNormals();
    cloth.rotation.x = -PI / 2;
    cloth.position.set(dx, 3.72, altar);
    scene.add(cloth);
    const drape = new T.Mesh(
      new T.SphereGeometry(1, 38, 18, 0, PI * 2, 0, PI / 2),
      weave(true),
    );
    drape.position.set(dx, 0.88, altar);
    drape.scale.set(2.45, 0.91, 1.16);
    scene.add(drape);
    block(0xd0cec6, dx, 1.39, altar, 5.85, 0.79, 3.32);
    for (const s of [-1, 1]) {
      for (const q of [-1, 1]) {
        const a = dx + s * 3.37,
          b = altar + q * 2.47;
        cyl(0xd0cbb4, a, 2.83, b, 0.15, 3.66, 0.15);
        solid.push([a, b, 0.104, 0.104, "metal"]);
        for (let y of [1.34, 2.86, 4.16])
          cyl(brass, a, y, b, 0.27, 0.121, 0.27);
      }
      for (let j = -14; j <= 14; j++)
        cyl(
          0xbbbdb6,
          dx + j * 0.216,
          1.49,
          altar + s * 1.92,
          0.063,
          0.95,
          0.063,
        );
      for (let h of [1.11, 1.77, 1.93])
        box(
          h === 1.77 ? brass : white,
          dx,
          h,
          altar + s * 1.92,
          6.32,
          0.062,
          0.091,
        );
      solid.push([dx, altar + s * 1.92, 3.14, 0.057, "metal"]);
    }
    for (let j = -9; j <= 9; j++) {
      const a = dx + j * 0.379;
      const len = abs(j) > 6 ? 3.28 : 1.04 + 0.16 * cos(j * 1.63);
      cyl(brass, a, 4.53 - len / 2, altar + 2.64, 0.035, len, 0.035);
      for (let k = 0; k < len * 8; k++)
        ball(
          k % 3 ? 0xff9212 : 0xffc324,
          a + 0.018 * sin(k * 2),
          4.53 - k * 0.125,
          altar + 2.64,
          0.12,
          0.168,
          0.12,
        );
      for (let k = 0; k < 2; k++)
        ball(
          k ? 0xff9821 : 0xffcb22,
          a,
          3.61 + k * 0.22 + 0.48 * (j / 9) ** 2,
          altar + 2.59,
          0.388,
          0.162,
          0.175,
        );
    }
    for (let j = 0; j < 36; j++)
      for (let s of [-1, 1]) {
        const u = -2.26 + 0.128 * j,
          z = 0.38 + 0.12 * sin(j * 0.37);
        const h =
          0.91 * Math.sqrt(Math.max(0, 1 - (u / 2.45) ** 2 - (z / 1.16) ** 2));
        ball(
          j % 4 ? 0xffb408 : 0xd43d2b,
          dx + u,
          1.82 + h,
          altar + s * z,
          0.159,
          0.16,
          0.165,
        );
      }
    for (let j = -2; j <= 2; j++) {
      const a = dx + j * 1.15;
      cyl(brass, a, 3.95, altar, 0.035, 0.79, 0.035);
      ball(0xffdd87, a, 3.52, altar, 0.24, 0.37, 0.24);
    }
    enamel(
      dx + 4.47,
      2.33,
      altar + 2.56,
      2.18,
      0.68,
      "Sayed Baba Dargah",
      "#ffffdd",
      "#11604d",
    );
    box(ink, dx + 4.47, 1.69, altar + 2.48, 0.07, 1.43, 0.06);
    const lamp = new T.PointLight(0xffe2ae, 13, 8, 1.8);
    lamp.position.set(dx, 2.76, altar + 1.93);
    scene.add(lamp);
    return lamp;
  }
  lamp.userData.dargah = enclosure(interior);
  return lamp;
}
