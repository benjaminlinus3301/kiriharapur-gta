import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
export const steps = [
  ["Hello", "हेलो!", 2.75],
  ["Namaste", "नमस्ते!", 3.25],
  ["Ka haal?", "का हाल बा?", 3.25],
  ["Bhangra", "बल्ले बल्ले!", 7.5],
  ["Jhumka", "झूमऽ हो!", 7.5],
];
const { sin, cos, PI } = Math;
const capsule = new RoundedBoxGeometry(1, 1, 1, 2, 0.23);
const up = new T.Vector3(0, 1, 0);
function arms(p) {
  const rig = new T.Group();
  function piece(material) {
    const m = new T.Mesh(capsule, material);
    rig.add(m);
    m.castShadow = true;
    return m;
  }
  for (const side of [1, 3]) {
    const [sleeve, , palm] = p.limbs[side].children;
    piece(sleeve.material);
    piece(palm.material);
    piece(palm.material);
  }
  p.add(rig);
  p.handRig = rig;
}
function segment(m, a, b, w) {
  const v = b.clone().sub(a);
  m.position.copy(a).lerp(b, 0.5);
  m.quaternion.setFromUnitVectors(up, v.clone().normalize());
  m.scale.set(w, v.length() + 0.042, w);
}
export function resetGesture(p) {
  if (!p.handRig?.visible) return;
  p.handRig.visible = false;
  for (const i of [1, 3]) p.limbs[i].visible = true;
  for (const i of [0, 2]) p.limbs[i].rotation.z = 0;
  p.position.y -= p.bounce || 0;
  p.rotation.z = 0;
  p.rotation.x = 0;
  if (p.bubble) p.bubble.visible = false;
}
function showText(p, id) {
  if (!p.bubble) {
    const a = document.createElement("canvas");
    a.width = 512;
    a.height = 128;
    const tex = new T.CanvasTexture(a);
    tex.colorSpace = T.SRGBColorSpace;
    const spr = new T.Sprite(
      new T.SpriteMaterial({ map: tex, depthWrite: false }),
    );
    spr.scale.set(2.22, 0.55, 1);
    spr.position.set(0, 2.55, 0);
    p.add(spr);
    p.bubble = spr;
  }
  const spr = p.bubble;
  spr.visible = true;
  if (spr.userData.id === id) return;
  spr.userData.id = id;
  const tex = spr.material.map,
    g = tex.image.getContext("2d");
  g.clearRect(0, 0, 512, 128);
  g.fillStyle = "#ffdb70";
  g.beginPath();
  g.roundRect(18, 2, 476, 105, 49);
  g.fill();
  g.beginPath();
  g.moveTo(226, 100);
  g.lineTo(256, 126);
  g.lineTo(286, 100);
  g.fill();
  g.fillStyle = "#123331";
  g.font = "bold 58px 'Noto Sans Devanagari', sans-serif";
  g.textAlign = "center";
  g.fillText(steps[id][1], 256, 79, 430);
  tex.needsUpdate = true;
}
// Animate the elbows explicitly, keeping the shoulder anchored to the shirt.
export function pose(p, state, bubble = true) {
  if (!state || !steps[state[0]]) return;
  const [id, t] = state;
  if (!p.handRig) arms(p);
  p.handRig.visible = true;
  if (bubble) showText(p, id);
  const blend = T.MathUtils.smoothstep(Math.min(t, steps[id][2] - t), 0, 0.24);
  const a = 2 * PI * t,
    beat = sin(a),
    swing = cos(a);
  const dance = id >= 3;
  p.bounce = dance ? blend * (id === 3 ? 0.147 : 0.065) * beat ** 2 : 0;
  p.position.y += p.bounce;
  p.rotation.x = blend * (id === 1 ? -0.22 * sin((t * PI) / 3.25) : 0);
  p.rotation.z = blend * (dance ? 0.11 * beat : id === 2 ? 0.068 * swing : 0);
  for (let j = 0; j < 2; j++) {
    const s = j * 2 - 1;
    const arm = p.limbs[2 * j + 1],
      leg = p.limbs[2 * j];
    arm.visible = false;
    if (dance) {
      leg.rotation.x = s * blend * (id === 3 ? 0.46 : 0.21) * beat;
      leg.rotation.z = s * blend * (0.14 + 0.22 * Math.max(0, s * swing));
    }
    let elbow = [0.405, 1.07, -0.045],
      wrist = [0.43, 0.76, -0.06],
      turn = 0;
    if (id === 0 && s === -1) {
      elbow = [0.616, 1.553, -0.1];
      wrist = [0.62 + 0.152 * sin(2 * a), 1.925, -0.196];
      turn = 0.37 * sin(2 * a);
    } else if (id === 1) {
      elbow = [0.37, 1.105, -0.206];
      wrist = [0.058, 1.302, -0.405];
    } else if (id === 2) {
      elbow = [0.595, 1.193, -0.079];
      wrist = [0.79, 1.263 + 0.072 * beat, -0.36];
      turn = 1.35;
    } else if (id === 3) {
      elbow = [0.634, 1.51 + s * 0.13 * beat, -0.09];
      wrist = [0.74 + 0.12 * swing, elbow[1] + 0.339, -0.2];
      turn = 0.22 * beat;
    } else if (id === 4) {
      elbow = [0.635, 1.33 + s * 0.18 * swing, -0.091];
      wrist = [0.65 + 0.13 * beat, elbow[1] + 0.32 * s, -0.23];
      turn = 0.67 * swing;
    }
    const A = new T.Vector3(0.344 * s, 1.39, 0);
    const target = ([x, y, z]) => new T.Vector3(s * x, y, z);
    const B = target([0.355, 1.06, 0]).lerp(target(elbow), blend);
    const C = target([0.36, 0.733, 0]).lerp(target(wrist), blend);
    const [sleeve, forearm, palm] = p.handRig.children.slice(3 * j);
    segment(sleeve, A, B, 0.187);
    segment(forearm, B, C, 0.137);
    palm.position.copy(C);
    palm.position.y += 0.048 * blend;
    palm.scale.set(id === 1 ? 0.106 : 0.17, 0.22, 0.127);
    palm.rotation.z = s * turn;
  }
}
export function actions({ clear, start, notify }) {
  const $ = (id) => document.getElementById(id),
    panel = $("gestures");
  $("emote").onclick = () => {
    clear();
    panel.showModal();
  };
  $("closeMoves").onclick = () => panel.close();
  steps.forEach(([name, label], id) => {
    const b = document.createElement("button");
    b.textContent = name + " · " + label;
    b.onclick = () => {
      panel.close();
      start(id);
    };
    $("moves").append(b);
  });
  $("endMove").onclick = () => {
    start(-1);
    panel.close();
  };
  return panel;
}
