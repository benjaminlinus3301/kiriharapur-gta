import { landscape, width, height, px } from "./display.js";
import * as T from "three";
const $ = (id) => document.getElementById(id);
const palette = [
  [
    "Shirt",
    ["Chilli", "#dc3a27"],
    ["River", "#1689ce"],
    ["Marigold", "#ffba28"],
    ["Mango", "#3d9b59"],
    ["Plum", "#aa4bb8"],
    ["Cream", "#fbe9c4"],
  ],
  [
    "Trousers",
    ["Denim", "#253958"],
    ["Charcoal", "#282c32"],
    ["Olive", "#546736"],
    ["Sand", "#be9159"],
    ["Sky", "#729bc1"],
  ],
  [
    "Shoes",
    ["Navy", "#284156"],
    ["Coral", "#dd5234"],
    ["Black", "#1a2023"],
    ["Ivory", "#f7ecd9"],
    ["Turquoise", "#008d92"],
  ],
  ["Headwear", ["None"], ["Cap"], ["Turban"]],
  ["Glasses", ["None"], ["Shades"], ["Gold"]],
];
function valid(s) {
  return palette
    .map((r, i) =>
      Number.isInteger(+s?.[i]) && +s[i] >= 0 && +s[i] < r.length - 1
        ? +s[i]
        : 0,
    )
    .join("");
}
function tone(s, i) {
  return parseInt(palette[i][+s[i] + 1][1].slice(1), 16);
}
export function dress(p, s, color) {
  s = valid(s);
  if (p.look === s && p.shirtColor === color) return;
  p.look = s;
  p.shirtColor = color;
  for (let o of p.outfit.shirt) o.material.color.setHex(color ?? tone(s, 0));
  for (let o of p.outfit.legs) o.material.color.setHex(tone(s, 1));
  for (let o of p.outfit.shoes) o.material.color.setHex(tone(s, 2));
  const { cap, wrap, shades } = p.outfit;
  cap.visible = s[3] === "1";
  wrap.visible = s[3] === "2";
  shades.visible = s[4] !== "0";
  cap.children[0].material.color.setHex(color ?? tone(s, 0));
  for (let o of shades.children)
    if (o.name === "frame")
      o.material.color.setHex(s[4] === "2" ? 0xffc247 : 0x161819);
}
export function setupProfile({ person, renderer, hero, enter, clear, quiet }) {
  const booth = new T.Scene(),
    avatar = person(0xdc3a27),
    cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 30);
  booth.add(avatar, new T.HemisphereLight(0xfff4ce, 0xffdfae, 1.55));
  for (let [x, y, z, c, v] of [
    [4, 5, 5, 0xffecd0, 2.35],
    [-3, 2, -1, 0xffbb58, 2],
    [1, 0, -4, 0xffdbbf, 0.2],
  ]) {
    let l = new T.DirectionalLight(c, v);
    l.position.set(x, y, z);
    booth.add(l);
  }
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  let ctx = canvas.getContext("2d"),
    gradient = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
  gradient.addColorStop(0, "#422009d9");
  gradient.addColorStop(1, "#42200900");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  let shadow = new T.Mesh(
    new T.PlaneGeometry(1.75, 0.34),
    new T.MeshBasicMaterial({
      map: new T.CanvasTexture(canvas),
      transparent: true,
      depthWrite: false,
    }),
  );
  shadow.position.set(-0.14, 0.045, -0.24);
  booth.add(shadow);
  let open = true,
    editing = false,
    inWorld = false,
    style = "00000",
    angle = 0.32,
    age = 0,
    drag = null;
  let name = "Warsu";
  const invited = /^#room=[a-f0-9]{12}$/i.test(globalThis.location?.hash || "");
  try {
    let old = JSON.parse(localStorage.getItem("kiriharapur-player-v1"));
    if (old) {
      style = valid(old.style);
      if (typeof old.name === "string") name = old.name.slice(0, 16);
    }
  } catch {}
  $("nick").value = name;
  const buttons = [];
  function refresh() {
    dress(avatar, style);
    for (let [btn, i, k] of buttons)
      btn.setAttribute("aria-pressed", String(+style[i] === k));
  }
  for (let [i, [title, ...values]] of palette.entries()) {
    const row = document.createElement("div"),
      label = document.createElement("label"),
      choices = document.createElement("div");
    label.textContent = title;
    choices.className = "choices";
    values.forEach(([val, hex], k) => {
      const btn = document.createElement("button");
      btn.title = val;
      btn.setAttribute("aria-label", title + " · " + val);
      buttons.push([btn, i, k]);
      if (hex) {
        btn.className = "swatch";
        btn.style.setProperty("--paint", hex);
      } else btn.textContent = val;
      btn.onclick = () => {
        style = style.slice(0, i) + k + style.slice(i + 1);
        refresh();
      };
      choices.append(btn);
    });
    row.append(label, choices);
    $("palette").append(row);
  }
  function updateLabel() {
    const offline = globalThis.navigator?.onLine === false;
    $("playLabel").textContent = inWorld
      ? "Resume"
      : offline
        ? "Play solo"
        : invited
          ? "Join room"
          : "Play";
    $("welcomeInfo").textContent = inWorld
      ? "Return to your current game"
      : offline
        ? "Offline · Explore the village solo"
        : invited
          ? "Private invitation · Voice off"
          : "Public village · 8 per room · Voice off";
  }
  globalThis.addEventListener?.("offline", updateLabel);
  globalThis.addEventListener?.("online", updateLabel);
  function editor(v) {
    editing = v;
    document.body.classList.toggle("editing", v);
    $("wardrobe").hidden = $("looksTitle").hidden = !v;
    $("editLabel").textContent = v ? "Back" : "Customize";
    updateLabel();
    $("cover").scrollTop = 0;
  }
  $("customize").onclick = () => editor(!editing);
  $("randomLook").onclick = () => {
    style = palette
      .map((v) => Math.floor(Math.random() * (v.length - 1)))
      .join("");
    refresh();
  };
  $("startGame").onclick = () => {
    if (!open) return;
    landscape();
    name = $("nick").value.trim().slice(0, 16) || "Warsu";
    $("nick").value = name;
    try {
      localStorage.setItem(
        "kiriharapur-player-v1",
        JSON.stringify({ name, style }),
      );
    } catch {}
    dress(hero, style);
    open = false;
    document.body.classList.remove("opening", "editing");
    clear();
    if (!inWorld) {
      inWorld = true;
      enter();
    }
  };
  $("nick").onkeydown = (e) => {
    if (e.key === "Enter" && !e.isComposing) {
      e.preventDefault();
      e.stopPropagation();
      $("startGame").onclick();
    }
  };
  $("profileBtn").onclick = () => {
    if (!inWorld) return;
    $("lobby").close();
    open = true;
    clear();
    quiet();
    document.body.classList.add("opening");
    editor(true);
  };
  const spin = $("turnLook");
  spin.onpointerdown = (e) => {
    spin.setPointerCapture(e.pointerId);
    drag = px(e);
  };
  spin.onpointermove = (e) => {
    if (drag !== null) {
      angle += (px(e) - drag) * 0.014;
      drag = px(e);
    }
  };
  spin.onpointercancel =
    spin.onlostpointercapture =
    spin.onpointerup =
      () => (drag = null);
  editor(false);
  refresh();
  function draw(dt) {
    age += dt;
    const w = width(),
      h = height(),
      portrait = h >= w;
    const size = portrait
      ? editing
        ? 0.274
        : h < 700
          ? 0.345
          : 0.42
      : Math.min(0.66, (w / h) * 0.65);
    const fraction = portrait
      ? editing
        ? 0.17
        : h < 700
          ? 0.411
          : 0.434
      : 0.547;
    const scale = 2.25 / size,
      wide = (w / h) * scale,
      midX = portrait ? 0.5 : 0.734;
    cam.left = -midX * wide;
    cam.right = (1 - midX) * wide;
    cam.top = fraction * scale;
    cam.bottom = cam.top - scale;
    cam.position.set(0, 1.11, 6);
    cam.updateProjectionMatrix();
    avatar.rotation.y = Math.PI + angle + Math.sin(age * 0.79) * 0.09;
    avatar.position.y = 0.015 + 0.01 * Math.sin(age * 2);
    avatar.walk(0.055 * Math.sin(age * 1.6));
    renderer.render(booth, cam);
  }
  return {
    get active() {
      return open;
    },
    get name() {
      return name;
    },
    draw,
  };
}
