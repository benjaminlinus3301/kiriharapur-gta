import * as T from "three";
const { PI, sin, cos } = Math;
// Helpers for scenery measured in metres. Pass all fixed pieces through the
// village instance batches, so repeated posts and leaves share draw calls.
export function fittings({ scene, box, ball, cyl, solid, trees }) {
  function beam(col, a, b, d, type = cyl, width = d) {
    const v = new T.Vector3(...b).sub(new T.Vector3(...a));
    const e = new T.Euler().setFromQuaternion(
      new T.Quaternion().setFromUnitVectors(
        new T.Vector3(0, 1, 0),
        v.clone().normalize(),
      ),
    );
    type(
      col,
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2,
      (a[2] + b[2]) / 2,
      d,
      v.length() + 0.012,
      width,
      e.x,
      e.y,
      e.z,
    );
  }
  function wall(col, x, y, z, w, h, d, kind = "stone") {
    box(col, x, y, z, w, h, d);
    solid.push([x, z, w / 2, d / 2, kind]);
  }
  function bench(x, z, y = 0, dir = 1, paint = 0xac4034) {
    const white = 0xeee7d6;
    for (const i of [-0.91, 0.91]) {
      box(white, x + i, y + 0.32, z, 0.17, 0.59, 0.61);
      box(
        white,
        x + i,
        y + 0.78,
        z - dir * 0.26,
        0.17,
        0.89,
        0.17,
        -0.15 * dir,
      );
      cyl(white, x + i, y + 1.24, z - dir * 0.32, 0.18, 0.19, 0.18, PI / 2);
    }
    for (let n = 0; n < 3; n++) {
      box(paint, x, y + 0.58, z + dir * (n - 1) * 0.19, 2.42, 0.09, 0.172);
      box(
        paint,
        x,
        y + 0.76 + 0.19 * n,
        z - dir * (0.24 + 0.032 * n),
        2.42,
        0.163,
        0.08,
        -dir * 0.14,
      );
      for (let i of [-0.91, 0.91])
        box(
          0x4f5050,
          x + i,
          y + 0.76 + 0.19 * n,
          z - dir * (0.191 + 0.032 * n),
          0.04,
          0.04,
          0.03,
        );
    }
    solid.push([x, z, 1.19, 0.31, "wood"]);
  }
  const labels = new Map();
  function board(
    text,
    x,
    y,
    z,
    w,
    h,
    ry = 0,
    bg = "#ffbf22",
    fg = "#181c2b",
    small = "",
  ) {
    const key = [text, w / h, bg, fg, small].join(",");
    if (!labels.has(key)) {
      const a = document.createElement("canvas");
      a.width = 512;
      a.height = Math.min(512, Math.round((a.width * h) / w));
      const g = a.getContext("2d"),
        H = a.height;
      g.fillStyle = bg;
      g.fillRect(0, 0, 512, H);
      g.lineWidth = 4;
      g.strokeStyle = g.fillStyle = fg;
      g.strokeRect(4, 4, 504, H - 8);
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.font = "900 " + H * (small ? 0.41 : 0.65) + "px Arial, sans-serif";
      g.fillText(text, 256, H * (small ? 0.353 : 0.56), 474);
      if (small) {
        g.font = "bold " + H * 0.24 + "px Arial,sans-serif";
        g.fillText(small, 256, H * 0.77, 472);
      }
      const map = new T.CanvasTexture(a);
      map.colorSpace = T.SRGBColorSpace;
      map.anisotropy = 4;
      labels.set(key, new T.MeshBasicMaterial({ map }));
    }
    const obj = new T.Mesh(new T.PlaneGeometry(w, h), labels.get(key));
    obj.position.set(x, y, z);
    obj.rotation.y = ry;
    scene.add(obj);
  }
  function wires(points, h, thickness = 0.028, amount = 2) {
    const c = 0x343939;
    for (let i = 0; i < points.length; i++) {
      const [x, z] = points[i];
      cyl(0x948975, x, h * 0.5, z, 0.185, h, 0.185);
      box(c, x, h - 0.39, z, 1.53, 0.086, 0.112);
      for (let n = 0; n < amount; n++) {
        const a = x + (n - (amount - 1) * 0.5) * 1.25;
        cyl(0x34484c, a, h - 0.23, z, 0.103, 0.24, 0.103);
        if (!i) continue;
        const [X, Z] = points[i - 1];
        const p = (f) => [
          a + (X - x) * f,
          h - 0.14 - 1.72 * f * (1 - f),
          z + (Z - z) * f,
        ];
        for (let j = 0; j < 5; j++)
          beam(c, p(j / 5), p((j + 1) / 5), thickness);
      }
    }
  }
  function crown(x, z, scale = 1) {
    trees?.push([x, z, 6 * scale, "canopy"]);
    const bark = 0x634634;
    cyl(bark, x, 1.63 * scale, z, 0.91 * scale, 3.3 * scale, 0.9 * scale);
    for (let i = 0; i < 10; i++) {
      const a = i * 2.4,
        r = 3.25 + sin(i * 4.6) * 0.82;
      const pt = (d, y) => [
        x + d * scale * cos(a),
        y * scale,
        z + d * scale * sin(a),
      ];
      beam(bark, pt(0, 2.28), pt(r * 0.57, 4 + 0.45 * sin(i)), 0.43 * scale);
      beam(bark, pt(r * 0.57, 4 + 0.45 * sin(i)), pt(r, 5.3), 0.23 * scale);
      for (let k = 0; k < 4; k++) {
        const r1 = 3.66 * scale;
        ball(
          [0x2e5937, 0x366230, 0x477839, 0x578332][k],
          ...pt(r * (0.3 + 0.24 * k), 6.95 - 0.5 * k + sin(i) * 0.61),
          r1,
          r1 * 0.83,
          r1,
          a,
          k,
          i,
        );
      }
    }
    solid.push([x, z, 0.45 * scale, 0.45 * scale, "wood"]);
  }
  return { beam, wall, bench, board, wires, crown };
}
