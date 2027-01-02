import { bounds, px, py } from "./display.js";
import { lanes, additions } from "./lanes.js";
// North is up. Roads and house footprints share the game's metre grid.
// Marker anchors are on the landmarks. Arrival coordinates stay on walkable land.
const places = [
  [0, -44, "car", "Choose a car or cycle"],
  [6, -28, "leaf", "Pappu’s sweet paan"],
  [-6, -28, "tea", "A cup of masala chai"],
  [-26, -37, "dish", "Samosas and jalebi"],
  [4, -6, "fruit", "Fresh mangoes"],
  [-64, -47, "school", "Visit the classroom"],
  [-87, -32, "bridge", "Cross the river"],
  [-109, -47, "temple", "Visit Gayatri Temple"],
  [39, -56, "clock", "The pond road"],
  [-7, 64, "bus", "South road"],
  [60, 54, "target", "Five paintball targets"],
  [17, 16, "sport", "Sparring practice"],
  [-9, 6, "home", "Visit Dadi"],
  [-39, -21, "hall", "Meet Meera"],
  [9, -9, "shop", "Visit Deepu"],
  [66, -95, "temple", "Visit Rani"],
  [60, 1, "tree", "Under the banyan with Golu"],
  [-9, 97, "book", "Meet Ravi"],
  [-60, 19, "tree", "Collect mangoes"],
];
places.push(...additions.map((row) => row.slice(5)));
const icons = {
  train:
    "M5 17V5L8 3H16L19 5V17H5ZM5 11H19M12 4V11M8 14H9M15 14H16M9 17L5 21M15 17L19 21M8 19H16",
  fish: "M3 7L8 11Q15 3 22 12Q15 21 8 13L3 17ZM17 11L17 12",
  car: "M3 17V12L6 5H18L21 12V17H3ZM4 11H20M6 14H8M16 14H18M6 18V20M18 18V20",
  leaf: "M4 21L15 10M6 18C1 12 6 5 20 4C20 16 15 21 6 18Z",
  tea: "M4 9H17V14Q17 19 10 19Q4 19 4 14ZM17 10Q23 10 20 14L17 15M3 21H19M8 6L7 3M12 6L11 3",
  dish: "M2 18H22M4 15C4 4 20 4 20 15ZM12 7V4M10 4H14",
  fruit:
    "M12 8C4 3 1 11 7 19Q10 22 12 20Q16 22 18 18C23 10 19 6 12 8ZM12 8Q11 3 8 3M13 6L17 3",
  school: "M2 9L12 4L22 9L12 14ZM6 12V17Q12 21 18 17V12M22 9V16",
  bridge: "M2 18H22M5 20V6M19 20V6M3 8Q12 21 21 8M9 13V18M15 13V18",
  dome: "M3 20H21M6 20V13H18V20M5 13C2 9 11 6 12 4C14 6 22 9 19 13ZM12 4V2M11 19V16H13V19",
  clock: "M21 12A9 9 0 1 1 3 12A9 9 0 0 1 21 12M12 6V12L16 14",
  bus: "M5 4H19V18H5ZM5 12H19M8 15H9M15 15H16M7 18V20M17 18V20",
  target:
    "M21 12A9 9 0 1 1 3 12A9 9 0 0 1 21 12M17 12A5 5 0 1 1 7 12A5 5 0 0 1 17 12M12 11V13",
  sport: "M6 6V18M3 9V15M18 6V18M21 9V15M6 12H18",
  home: "M2 11L12 3L22 11M5 10V20H10V14H14V20H19V10",
  hall: "M2 9L12 3L22 9ZM6 12V18M12 12V18M18 12V18M3 21H21",
  shop: "M3 10L5 4H19L21 10Q19 14 16 10Q12 14 8 10Q5 14 3 10M5 12V20H19V12M10 20V15H14V20",
  temple:
    "M3 20H21M6 20V14H18V20M5 14L12 5L19 14ZM12 5V2L17 3L12 4M10 20V17H14V20",
  film: "M2 4H22V19H2ZM10 8L16 11.5L10 15ZM8 22H16",
  book: "M12 7Q7 4 3 5V18Q8 17 12 20Q16 17 21 18V5Q16 4 12 7V20",
  tree: "M12 20V13M8 15Q1 15 6 9Q5 4 12 3Q19 4 18 9Q23 15 16 15Z",
};
const { cos, sin, PI, hypot } = Math;
const clamp = (v, a, b) => Math.max(a, Math.min(v, b));
const tau = PI * 2;
function dot(g, x, y, r, c) {
  g.beginPath();
  g.arc(x, y, r, 0, tau);
  g.fillStyle = c;
  g.fill();
}
function line(g, coords, c, w) {
  g.beginPath();
  g.moveTo(coords[0], coords[1]);
  for (let j = 2; j < coords.length; j += 2) g.lineTo(coords[j], coords[j + 1]);
  g.strokeStyle = c;
  g.lineWidth = w;
  g.stroke();
}
function patch(g, x, y, w, h, c) {
  g.fillStyle = c;
  g.fillRect(x, y, w, h);
}
function label(g, x, y, name, color, size) {
  g.font = "bold " + size + "px Arial, sans-serif";
  g.textBaseline = "middle";
  g.textAlign = "center";
  g.fillStyle = color;
  g.fillText(name, x, y);
}
function paintWorld(g, { roads, trees, solid }) {
  let seed = 3791;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  patch(g, -420, -350, 840, 700, "#a9b979");
  // Patchwork fields with fine furrows.
  for (let j = -10; j <= 10; j++) {
    for (let i = -14; i <= 14; i++) {
      let x = i * 24 - 12,
        z = j * 24 - 12;
      let c = [
        "#b5c980",
        "#a3be76",
        "#c7ca7b",
        "#98b871",
        "#cbcd8e",
        "#b0c880",
        "#d9c57b",
      ][Math.floor(rand() * 7)];
      patch(g, x, z, 23.6, 23.6, c);
      let vertical = rand() < 0.54;
      for (let k = 1; k < 24; k += 1.32) {
        patch(
          g,
          x + (vertical ? k : 0),
          z + (vertical ? 0 : k),
          vertical ? 0.33 : 23.45,
          vertical ? 23.45 : 0.33,
          "#fff9c424",
        );
      }
      if (rand() > 0.5) patch(g, x + 9, z, 0.38, 23.5, "#85893943");
    }
  }
  // Soft, speckled strips of grass soften the transition into the village.
  for (let i = 0; i < 1250; i++) {
    const x = rand() * 350 - 175,
      z = rand() * 308 - 154;
    line(g, [x, z, x + 0.77, z - 0.62], "#edf4aa57", 0.32);
  }
  patch(g, -45, -51, 87, 100, "#c9ca89");
  for (let j = 0; j < 220; j++)
    dot(g, rand() * 87 - 45, rand() * 100 - 51, rand() * 0.53, "#828b503d");
  patch(g, -96, -228, 18, 456, "#f5d89a");
  patch(g, -95, -228, 16, 456, "#489b9e");
  patch(g, -93.7, -228, 13.4, 456, "#61b5b9");
  for (let j = 0; j < 200; j++)
    patch(
      g,
      -94 + 14 * rand(),
      rand() * 328 - 164,
      0.19,
      1 + rand() * 5,
      "#c7f2dc77",
    );
  g.save();
  g.translate(-87, 19);
  g.rotate(-PI / 2);
  label(g, 0, 0, "R I V E R", "#e2fff8", 3.4);
  g.restore();
  dot(g, 50, -65, 16.9, "#eee2b5");
  dot(g, 50, -65, 15.5, "#65afb0");
  for (let i = 0; i < 32; i++)
    patch(g, 41 + rand() * 15, -74 + rand() * 18, 2, 0.3, "#def0d766");
  patch(g, 41, -12, 48, 39, "#80b868");
  patch(g, 94, -10, 35, 18, "#6ca054");
  patch(g, 95, 6, 20, 18, "#655486");
  for (const p of lanes) line(g, p, "#f4dbac", 3.8);
  dot(g, 60, 1, 9, "#356440");
  dot(g, 59, 0, 7, "#4b8f4c");
  dot(g, 58, -1, 4, "#7eb45e");
  dot(g, 17, 16, 5, "#bd7956");
  dot(g, 17, 16, 4.1, "#e9b782");
  g.lineCap = "round";
  g.lineJoin = "round";
  for (let [w, c] of [
    [7.64, "#a18c5d"],
    [6.81, "#f7dfaa"],
    [4.12, "#fff0c9"],
  ])
    roads.forEach((r) => line(g, r, c, w));
  patch(g, -97, -36.1, 20, 8.2, "#755f48");
  for (let j = 0; j < 19; j++) patch(g, j - 96.7, -35.46, 0.83, 7, "#d1a775");
  function house(x, z, w, h, c) {
    patch(g, x - w / 2 + 1, z - h / 2 + 1, w, h, "#624d4160");
    patch(g, x - w / 2, z - h / 2, w, h, "#fff1c9");
    patch(g, x - w / 2 + 0.5, z - h / 2 + 0.5, w - 1, h - 1, c);
    patch(g, x - w / 2 + 0.5, z, w - 1, h / 2 - 0.5, "#672f2044");
    line(g, [x - w / 2 + 0.42, z, x + w / 2 - 0.42, z], "#ffebc8aa", 0.37);
  }
  for (const [x, z, w, d] of solid)
    if (w >= 2.7 && d >= 2.7 && w < 12 && d < 9)
      house(x, z, w * 2, d * 2, rand() > 0.6 ? "#bf6748" : "#d9985a");
  for (let z of [6, 97]) house(-9, z, 8, 8, "#c5704e");
  house(-65, -50, 24, 8, "#318076");
  house(-73, -43, 5.5, 11, "#318076");
  house(-20.5, 2, 10.8, 11, "#009057");
  dot(g, -20.5, 2, 3.7, "#e6f2ce");
  house(-109, -47, 15.4, 12, "#e46230");
  dot(g, -109, -47, 4.35, "#ce5129");
  dot(g, -109.7, -47.7, 3.6, "#ffa844");
  house(0, -44, 16, 10, "#506778");
  patch(g, -7.8, -40, 15.6, 1.35, "#c85047");
  for (const [x, z] of [
    [-6, -28],
    [6, -28],
    [-26, -37],
  ])
    house(x, z, 4.8, 2.8, "#d75d3c");
  house(60, 46, 20, 3, "#a06843");
  // Only draw the crowns above the land, never over the village pond.
  for (let [x, z, h] of trees) {
    if (hypot(x - 50, z + 65) < 17) continue;
    const field = Math.abs(x) > 48 || Math.abs(z) > 57;
    let r = h * (field ? 0.32 : 0.394);
    if (field)
      for (let j = 0; j < 3; j++) {
        let a = x + rand() * 6 - 3,
          b = z + rand() * 6 - 3;
        dot(g, a, b, 1.37, "#6d9050");
        dot(g, a - 0.28, b - 0.5, 0.96, "#8eaa58");
      }
    dot(g, x + 0.8, z + 1, r * 1.06, "#4262356e");
    dot(g, x, z, r, "#39714d");
    dot(g, x - 0.39, z - 0.57, r * 0.87, "#528852");
    dot(g, x - 0.43, z - 0.73, r * 0.67, "#7caa5d");
  }
  for (let i = 0; i < 27; i++) {
    const x = -74 + i * 0.81;
    dot(g, x, -38 + 0.43 * cos(i * 0.73), 0.66, i % 3 ? "#d76c36" : "#e7b648");
  }
  // Pond reeds, small field paths and white stripes on the garage canopy.
  for (let j = 0; j < 18; j++) {
    let a = 0.68 + j * 0.18;
    dot(g, 50 + 16.32 * cos(a), -65 + 16.32 * sin(a), 0.85, "#8da357");
    dot(g, 50 + 15.8 * cos(a), -65 + 16.1 * sin(a), 0.43, "#9fc664");
  }
  for (let j = 0; j < 5; j++) patch(g, -6 + j * 2.92, -47, 0.36, 6, "#bde5db");
  for (let j of [1, -1]) {
    patch(g, 9 * j - 2, -11, 4, 1, "#fae5b6");
    dot(g, -64 + 5 * j, -43, 1.62, "#50724a");
  }
}
export function drawRailMap(g, train) {
  patch(g, 82.35, -9, 6.3, 36, "#47999a");
  patch(g, 81, 3.7, 9, 4.6, "#d8b287");
  patch(g, -20, 106, 146, 10, "#d2c6af");
  patch(g, -20, 130, 146, 11, "#d2c6af");
  for (let z of [118.3, 123, 127.7]) {
    for (let x = -154; x < 160; x += 3.4)
      patch(g, x, z - 1.45, 0.73, 2.9, "#80796e");
    for (let s of [-1, 1])
      line(g, [-166, z + s * 0.79, 166, z + s * 0.79], "#55534c", 0.52);
  }
  if (Number.isFinite(train))
    for (let j = 0; j <= 5; j++)
      patch(g, train - 5 - j * 13, 116.94, 11, 2.72, j ? "#1d5c99" : "#fe9434");
  for (let z of [111, 135]) patch(g, 50.5, z - 2.97, 31, 5.98, "#3a80af");
  line(g, [45, 111, 31, 111, 31, 135, 45, 135], "#446076", 3.5);
  line(g, [45, 111, 31, 111, 31, 135, 45, 135], "#e0e5e5", 1.72);
}
export function villageMap({ roads, trees, solid, entries, state }) {
  const $ = (id) => document.getElementById(id),
    panel = $("places"),
    canvas = $("atlas"),
    g = canvas.getContext("2d"),
    picker = $("landmark"),
    go = $("goPlace"),
    hud = $("placeLabel"),
    note = $("placeInfo");
  let selected = -1,
    cx = -12,
    cz = -1,
    zoom = 1,
    W,
    H,
    base,
    hitZones = [],
    drawn = false;
  const pins = places.map(([x, z, glyph, info], i) => {
    const color =
      i > 0 && i < 5
        ? "#a74325"
        : i === 0 || i === 9
          ? "#245c82"
          : (i >= 10 && i < 12) || i === 16
            ? "#87466b"
            : i === 5 || i === 7
              ? "#136658"
              : "#244741";
    const option = document.createElement("option");
    option.value = i;
    option.textContent = entries[i].name;
    picker.append(option);
    return {
      x,
      z,
      i,
      color,
      glyph,
      info,
      icon: typeof Path2D === "undefined" ? null : new Path2D(icons[glyph]),
    };
  });
  const xy = (x, z) => [(x - cx) * zoom + W / 2, (z - cz) * zoom + H / 2];
  function render() {
    if (!W || !H) return;
    const compact = W < 650 || H < 390,
      radius = compact ? 12.8 : 16;
    const player = state(),
      [px, py] = xy(player.x, player.z);
    const lensX = clamp(px, 14, W - 14),
      lensY = clamp(py, 14, H - 14);
    g.save();
    g.translate(W / 2, H / 2);
    g.scale(zoom, zoom);
    g.translate(-cx, -cz);
    paintWorld(g, { roads, trees, solid });
    drawRailMap(g, player.train);
    g.restore();
    const blocks = [
      [px - 16, py - 16, 32, 32],
      [W - 58, H - 157, 58, 157],
      [8, 6, 38, 48],
      [10, H - 33, 90, 33],
    ];
    const free = (x, y, w, h) =>
      x > 2 &&
      y > 3 &&
      x + w < W - 2 &&
      y + h < H - 3 &&
      !blocks.some(
        ([a, b, c, d]) =>
          x < a + c + 2 && x + w > a - 2 && y < b + d + 2 && y + h > b - 2,
      );
    // Offset closely spaced shop pins, retaining a line to their physical locations.
    const drawnPins = [];
    const priority = [
      24, 7, 5, 19, 20, 25, 26, 27, 21, 22, 23, 0, 12, 16, 15, 17, 18, 6, 9, 8,
      11, 10, 13, 2, 1, 3, 4, 14,
    ];
    if (selected >= 0)
      priority.unshift(...priority.splice(priority.indexOf(selected), 1));
    const nameSize = compact ? 12 : 14;
    for (const i of priority) {
      const p = pins[i],
        [u, v] = xy(p.x, p.z);
      if (u < 0 || v < 0 || u > W || v > H) continue;
      let best;
      for (let r = 0; !best && r <= 128; r += 8) {
        for (let j = 0; j < 20; j++) {
          const a = ((j % 2 ? 1 : -1) * Math.ceil(j / 2) * PI) / 10;
          const x = u + sin(a) * r,
            y = v - cos(a) * r;
          if (free(x - radius, y - radius, radius * 2, radius * 2)) {
            best = { ...p, u, v, x, y };
            break;
          }
        }
      }
      if (!best) continue;
      const { x, y } = best;
      blocks.push([x - radius, y - radius, 2 * radius, 2 * radius]);
      drawnPins.push(best);
      if (hypot(x - u, y - v) > radius) {
        line(g, [u, v, x, y], "#fcf4d0", 3);
        line(g, [u, v, x, y], p.color, 1.25);
        dot(g, u, v, 2.72, p.color);
      }
    }
    hitZones = [];
    for (const p of drawnPins) {
      const { x, y, i, color, icon } = p,
        active = i === selected;
      const name = i === 1 ? "Pappu Paan" : entries[i].name;
      const tint = active ? "#ffc64f" : color;
      dot(g, x + 1, y + 2, radius + 1, "#392b1e55");
      dot(g, x, y, radius, active ? "#173730" : "#fff8df");
      dot(g, x, y, radius - 2, tint);
      if (icon) {
        g.save();
        g.translate(x, y);
        g.scale(radius / 18, radius / 18);
        g.translate(-12, -12);
        g.lineWidth = 2.25;
        g.lineCap = "round";
        g.lineJoin = "round";
        g.strokeStyle = active ? "#172d2a" : "#fffefa";
        g.stroke(icon);
        g.restore();
      }
      if (i >= 12 && i < 19 && player.done.has(i - 12))
        dot(g, x + radius * 0.68, y - radius * 0.81, 4.2, "#ffb634");
      const zone = [x - radius, y - radius, 2 * radius, 2 * radius, i];
      hitZones.push(zone);
      g.font = "bold " + nameSize + "px Arial, sans-serif";
      const w = (g.measureText(name)?.width || name.length * 7) + 12,
        h = nameSize + 9;
      const options = [
        [x - w / 2, y + radius + 3],
        [x - w / 2, y - radius - h - 3],
        [x + radius + 3, y - h / 2],
        [x - w - radius - 3, y - h / 2],
      ];
      for (const yy of [y - radius - h - 3, y + radius + 3]) {
        for (let x0 of [x - w / 2, x - w * 0.18, x - w * 0.82])
          options.push([clamp(x0, 6, W - 6 - w), yy]);
      }
      if (i === 5 || i === 7)
        options.push([clamp(x - w / 2, 6, W - 6 - w), y - radius - 2 * h - 7]);
      const pos = options.find((b) => free(...b, w, h));
      if (pos) {
        const [a, b] = pos;
        if (b < y - radius - h - 5) {
          // Keep the tether behind any intervening nameplate.
          for (let yy = b + h; yy < y - radius; yy += 1)
            if (free(x, yy, 1, 1)) patch(g, x, yy, 1.3, 1.2, color);
        }
        g.beginPath();
        g.roundRect(a, b, w, h, 5);
        g.fillStyle = active ? "#ffd26c" : "#fff9e7f5";
        g.fill();
        label(g, a + w * 0.5, b + h * 0.5 + 0.5, name, "#1d3c33", nameSize);
        blocks.push([a, b, w, h]);
        hitZones.push([a, b, w, h, i]);
      }
    }
    for (const { state: s } of player.remotes.values()) {
      const [x, y] = xy(s.x, s.z);
      dot(g, x, y, 6, "#183d39");
      dot(g, x, y, 4, "#66fcff");
    }
    dot(g, lensX, lensY, 16, "#066cd238");
    dot(g, lensX, lensY, 12, "#ffffff");
    g.save();
    g.translate(lensX, lensY);
    g.rotate(
      lensX === px && lensY === py
        ? player.yaw
        : Math.atan2(px - lensX, lensY - py),
    );
    g.fillStyle = "#166ac4";
    g.beginPath();
    g.moveTo(0, -10);
    g.lineTo(8, 8);
    g.lineTo(0, 4);
    g.lineTo(-8, 8);
    g.closePath();
    g.fill();
    g.restore();
    // North rose and a live scale in metres.
    dot(g, 29, 31, 20, "#fff9dfed");
    label(g, 29, 22, "N", "#14372c", 11);
    g.fillStyle = "#b33f1c";
    g.beginPath();
    g.moveTo(29, 28);
    g.lineTo(35, 45);
    g.lineTo(29, 40);
    g.lineTo(23, 45);
    g.closePath();
    g.fill();
    const metres =
      [1, 2, 5, 10, 20, 50].filter((n) => n * zoom < 90).pop() || 1;
    const end = 17 + metres * zoom;
    patch(g, 9, H - 34, end, 0.001 + 28, "#fff8dcee");
    line(g, [17, H - 17, 17, H - 12, end, H - 12, end, H - 17], "#27453c", 2);
    label(g, (17 + end) / 2, H - 24, metres + " m", "#23483b", 11);
    drawn = true;
  }
  function draw() {
    const r = bounds(canvas),
      dpr = Math.min(devicePixelRatio || 1, 2);
    W = Math.max(r.width, 1);
    H = Math.max(r.height, 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    base = Math.max(0.55, Math.min((W - 54) / 252, (H - 51) / 253));
    if (!drawn) zoom = base;
    zoom = clamp(zoom, base * 0.76, 14);
    render();
  }
  function choose(i, center = false) {
    selected = i;
    picker.value = String(i);
    const point = pins[i],
      me = state();
    hud.textContent = point ? entries[i].name : "Explore Kiriharapur";
    note.textContent = point
      ? point.info +
        " · " +
        Math.round(hypot(point.x - me.x, point.z - me.z)) +
        " m"
      : "Select a pin to travel";
    go.disabled = !point;
    if (center && !point) {
      reset();
      return;
    }
    if (center && point) {
      cx = point.x;
      cz = point.z;
      zoom = Math.max(zoom, 3.15);
    }
    render();
  }
  function scale(k, u = W / 2, v = H / 2) {
    const old = zoom;
    zoom = clamp(old * k, base * 0.76, 14);
    cx = clamp(cx + (u - W / 2) * (1 / old - 1 / zoom), -143, 143);
    cz = clamp(cz + (v - H / 2) * (1 / old - 1 / zoom), -145, 145);
    render();
  }
  function reset() {
    drawn = false;
    cx = -10;
    cz = 16;
    draw();
    choose(-1);
  }
  $("atlasPlus").onclick = () => scale(1.32);
  $("atlasMinus").onclick = () => scale(1 / 1.32);
  $("atlasMe").onclick = () => {
    const me = state();
    cx = me.x;
    cz = me.z;
    zoom = Math.max(base * 1.4, 3.9);
    choose(-1);
  };
  $("atlasAll").onclick = reset;
  $("closeMap").onclick = () => panel.close();
  go.onclick = () => {
    if (selected >= 0) entries[selected].action();
  };
  picker.onchange = () => choose(+picker.value, true);
  const contacts = new Map();
  let moved = false,
    first;
  const point = (e) => {
    const r = bounds(canvas);
    return { x: px(e) - r.left, y: py(e) - r.top };
  };
  canvas.onwheel = (e) => {
    e.preventDefault();
    const a = point(e);
    scale(Math.exp(-e.deltaY * 0.0016), a.x, a.y);
  };
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    const p = point(e);
    contacts.set(e.pointerId, p);
    first = p;
    moved = contacts.size > 1;
  };
  function hit(x, y) {
    return (
      hitZones.find(
        ([a, b, w, h]) => x > a && x < a + w && y > b && y < b + h,
      )?.[4] ??
      hitZones.find(
        ([a, b, w, h]) => w === h && hypot(x - a - w / 2, y - b - h / 2) < 21,
      )?.[4]
    );
  }
  canvas.onpointermove = (e) => {
    const a = contacts.get(e.pointerId),
      b = point(e);
    if (!a) {
      canvas.style.cursor = hit(b.x, b.y) !== undefined ? "pointer" : "grab";
      return;
    }
    if (hypot(b.x - first.x, b.y - first.y) > 5) moved = true;
    const other = [...contacts.entries()].find(
      ([id]) => id !== e.pointerId,
    )?.[1];
    contacts.set(e.pointerId, b);
    if (other) {
      scale(
        hypot(b.x - other.x, b.y - other.y) /
          Math.max(1, hypot(a.x - other.x, a.y - other.y)),
        other.x,
        other.y,
      );
    } else if (moved) {
      cx = clamp(cx - (b.x - a.x) / zoom, -143, 143);
      cz = clamp(cz - (b.y - a.y) / zoom, -145, 145);
      render();
    }
  };
  canvas.onpointerup = (e) => {
    if (!contacts.delete(e.pointerId) || moved) return;
    const b = point(e);
    choose(hit(b.x, b.y) ?? -1);
  };
  canvas.onpointercancel = canvas.onlostpointercapture = (e) =>
    contacts.delete(e.pointerId);
  return {
    show() {
      contacts.clear();
      panel.showModal();
      reset();
    },
    resize: draw,
  };
}
