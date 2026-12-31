import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const rounded = new RoundedBoxGeometry(1, 1, 1, 2, 0.17);
const up = new T.Vector3(0, 1, 0),
  V = T.Vector3;
function part(p, m) {
  const o = new T.Mesh(rounded, m);
  o.castShadow = true;
  p.add(o);
  return o;
}
function connect(o, a, b, w) {
  const axis = b.clone().sub(a);
  o.position.copy(a).lerp(b, 0.5);
  o.scale.set(w, axis.length() + 0.055, w);
  o.quaternion.setFromUnitVectors(up, axis.normalize());
}
// Lower the hip without moving the feet below ground. Seat the ankles in front
// of one another and splay the knees as weight moves from the feet to the hips.
export function sitPose(p, t) {
  if (!p.restLegs && !t) return;
  if (!p.restLegs)
    p.restLegs = [0, 2].map((i) => {
      const [pants, , shoe] = p.limbs[i].children;
      return [
        part(p, pants.material),
        part(p, pants.material),
        part(p, shoe.material),
      ];
    });
  for (let j = 0; j < 2; j++) {
    const s = j * 2 - 1,
      [upper, lower, shoe] = p.restLegs[j];
    upper.visible = lower.visible = shoe.visible = t > 0;
    p.limbs[2 * j + 1].rotation.z = 0.12 * s * t;
    if (p.riding) continue;
    p.limbs[j * 2].visible = t === 0;
    if (!t) continue;
    const hip = new V(s * 0.14, 0.85, 0);
    const ankle = new V(
      s * (0.14 - 0.264 * t),
      0.148 + 0.67 * t,
      -t * (0.395 + 0.145 * j),
    );
    const d = hip.distanceTo(ankle);
    const bend = Math.sqrt(Math.max(0, 0.376 * 0.376 - 0.25 * d * d));
    const lateral = new V(s * (0.12 + 1.2 * t), 0.45 * t, -1 + t * 0.92);
    const axis = ankle.clone().sub(hip).normalize();
    lateral.addScaledVector(axis, -lateral.dot(axis)).normalize();
    const knee = hip.clone().lerp(ankle, 0.5).addScaledVector(lateral, bend);
    connect(upper, hip, knee, 0.208);
    connect(lower, knee, ankle, 0.178);
    shoe.position.copy(ankle);
    shoe.position.z -= 0.061;
    shoe.scale.set(0.206, 0.127, 0.316);
    shoe.rotation.y = s * 1.29 * t;
    p.limbs[2 * j + 1].rotation.x = 0.44 * t;
  }
}
// Raise a snack using a bent elbow. Reuse wardrobe materials.
export function handToMouth(hero, f) {
  if (!hero.bentArm && f < 0) return;
  const arm = hero.limbs[3];
  if (!hero.bentArm)
    hero.bentArm = [
      part(hero, arm.children[0].material),
      part(hero, arm.children[2].material),
      part(hero, arm.children[2].material),
    ];
  const [sleeve, forearm, palm] = hero.bentArm;
  arm.visible = f < 0;
  sleeve.visible = forearm.visible = palm.visible = f >= 0;
  if (f < 0) return;
  const shoulder = new V(0.344, 1.39, 0);
  const wrist = new V(0.338 - 0.176 * f, 1.027 + 0.438 * f, -0.434 + 0.075 * f);
  const elbow = new V(0.416 + 0.024 * f, 1.086 + 0.064 * f, -0.124 - 0.121 * f);
  connect(sleeve, shoulder, elbow, 0.183);
  connect(forearm, elbow, wrist, 0.141);
  palm.position.copy(wrist);
  palm.scale.set(0.17, 0.166, 0.174);
}

const snackArt = [
  '<path fill="#509346" d="M12 26C-3 1 30 2 32 18C42 0 70 10 53 30L31 55Z"/><path d="M32 47L16 18M32 47L47 18M32 46V19" stroke="#a6d163" stroke-width="3"/><circle cx="32" cy="21" r="6" fill="#da3c2c"/>',
  '<path fill="#bc562e" d="M13 23H51L44 53H20Z"/><ellipse cx="32" cy="24" rx="20" ry="6" fill="#eb9460"/><ellipse cx="32" cy="25" rx="16" ry="4" fill="#773419"/><path d="M27 16C17 7 29 9 24 3M38 16C29 9 41 10 36 4" stroke="#966235" fill="none" stroke-width="2"/>',
  '<path fill="#c7712b" d="M6 46L31 7L58 42L53 51L13 54Z"/><path fill="#f1ab40" d="M6 46L31 7L38 42L12 49Z"/><path fill="#fbc966" d="M32 10L58 42H38Z"/><path d="M33 13L39 43L13 49" stroke="#fff3b5" stroke-width="2" fill="none"/>',
  '<path stroke="#ed701c" stroke-width="7" fill="none" d="M15 52C-9 14 38 -4 49 18S55 57 28 53S8 12 30 17S53 47 29 44S21 23 32 26S41 35 29 36"/>',
  '<path fill="#f6a01c" d="M22 18C35 0 64 22 48 45C39 60 15 57 8 46Q17 41 22 18"/><path fill="#58843a" d="M37 15Q38 0 57 7Q54 20 37 15"/><path fill="#ffdd50" d="M14 45Q22 41 25 22Q33 8 42 23Q40 47 14 45"/>',
];

export function picnic({ snacks, closest, use, stalls }) {
  const $ = (id) => document.getElementById(id),
    panel = $("picnic"),
    pack = $("packSnack");
  const amounts = [1, 1, 1, 1, 1],
    choices = [];
  for (const [i, s] of stalls.entries()) {
    const b = document.createElement("button");
    b.innerHTML =
      '<svg aria-hidden="true" viewBox="0 0 64 64">' +
      snackArt[i] +
      "</svg><span>" +
      s.name +
      "</span>";
    const count = document.createElement("b");
    b.append(count);
    choices.push({ b, count });
    $("snackItems").append(b);
    b.onclick = () => {
      if (!amounts[i]) return;
      if (!use(i)) {
        $("bagInfo").textContent = "Finish the last bite first.";
        return;
      }
      amounts[i]--;
      panel.close();
    };
  }
  function stock() {
    choices.forEach(({ b, count }, i) => {
      b.disabled = !amounts[i];
      count.textContent = "× " + amounts[i];
    });
    const i = closest();
    pack.hidden = i < 0;
    if (i >= 0)
      pack.textContent = "Pack " + stalls[i].name + (i === 0 ? " · ₹5" : "");
    $("bagInfo").textContent =
      i >= 0
        ? "Eat now or pack some for later."
        : "Pick a snack. Refill at food stalls.";
  }
  pack.onclick = () => {
    const i = closest();
    if (i < 0) return;
    if (!snacks.pay(i)) {
      $("bagInfo").textContent = "Collect a mango to earn ₹5.";
      return;
    }
    amounts[i]++;
    stock();
    $("bagInfo").textContent =
      stalls[i].name + " packed · ₹" + snacks.balance() + " left";
  };
  $("bagClose").onclick = () => panel.close();
  return {
    panel,
    addMango() {
      amounts[4]++;
    },
    open() {
      stock();
      panel.showModal();
    },
  };
}
