import { handToMouth } from "./leisure.js";
import * as T from "three";
import { dress } from "./profile.js";

// Front-of-counter coordinates are measured separately from each vendor's position.
export const stalls = [
  {
    x: 5.95,
    z: -27.8,
    host: "पप्पू",
    name: "मीठा पान",
    action: "Paan ₹5",
    price: 5,
    color: 0xf5b932,
  },
  {
    x: -5.8,
    z: -28,
    host: "काका",
    name: "मसाला चाय",
    action: "Drink chai",
    color: 0xc6502d,
  },
  {
    x: -27,
    z: -36.45,
    host: "मोहन",
    name: "समोसा",
    action: "समोसा",
    color: 0x45a8a9,
  },
  {
    x: -25.08,
    z: -36.45,
    host: "मोहन",
    name: "जलेबी",
    action: "जलेबी",
    color: 0x45a8a9,
  },
  {
    x: 3.82,
    z: -6.75,
    host: "दीपू",
    name: "ताज़ा आम",
    action: "Mango",
    color: 0xe99f27,
  },
];
export function closestStall(x, z) {
  let index = -1,
    best = 3.25;
  stalls.forEach((s, i) => {
    if (i === 4 ? x > 4.7 : z < s.z - 0.47) return;
    const d = Math.hypot(x - s.x, z - s.z);
    if (d < best) {
      best = d;
      index = i;
    }
  });
  return index;
}
export function market({
  box,
  cyl,
  ball,
  obj,
  solid,
  sign,
  cream,
  teal,
  red,
  iron,
}) {
  const wood = 0x8c4a2b;
  // Old timber kiosk, betel leaves, glass jars, tins and strings of sachets.
  function booth(x, z, w, name, c) {
    box(wood, x, 1.52, z - 1.76, w, 3.05, 0.13);
    solid.push([x, z - 1.76, w * 0.5, 0.085, "wood"]);
    for (const s of [-1, 1]) {
      const a = x + s * (w / 2 - 0.063);
      box(c, a, 1.58, z - 0.66, 0.14, 3.13, 2.3);
      solid.push([a, z - 0.66, 0.075, 1.16, "wood"]);
      for (let j = 0; j < 5; j++) {
        box(
          cream,
          x + s * (w * 0.5 - 0.63),
          0.82 + j * 0.399,
          z - 1.46,
          1,
          0.079,
          0.45,
        );
        for (let k = 0; k < 4; k++) {
          let b = x + s * (w * 0.5 - 0.98 + 0.219 * k);
          cyl(
            (k + j) % 2 ? 0xb7d267 : red,
            b,
            1 + j * 0.399,
            z - 1.4,
            0.152,
            0.3,
            0.152,
          );
          cyl(cream, b, 1.159 + j * 0.399, z - 1.4, 0.158, 0.032, 0.158);
        }
      }
    }
    box(c, x, 0.54, z, w, 1.08, 0.8);
    solid.push([x, z, w * 0.5, 0.46, "wood"]);
    box(cream, x, 1.126, z, w + 0.17, 0.096, 0.97);
    box(c, x, 2.98, z - 0.39, w + 0.63, 0.23, 3.32);
    for (let j = 0; j < 24; j++) {
      const a = x + ((j - 11.5) * (w + 0.65)) / 24;
      box(j % 2 ? cream : c, a, 3.127, z - 0.41, (w + 0.65) / 24, 0.052, 3.33);
      box(j % 2 ? cream : c, a, 2.83, z + 1.18, (w + 0.65) / 24, 0.31, 0.13);
    }
    sign(name, x, 2.86, z + 1.29, w + 0.38);
  }
  booth(5.95, -27.8, 4.2, "पप्पू पान भंडार", 0x227659);
  for (let j = 0; j < 6; j++) {
    const a = 4.35 + j * 0.24;
    cyl(0xaad2bb, a, 1.39, -27.6, 0.208, 0.4, 0.208);
    cyl(j % 2 ? red : 0xe7bb49, a, 1.58, -27.6, 0.226, 0.076, 0.226);
  }
  for (let q = 0; q < 3; q++)
    for (let j = 0; j < 5; j++) {
      box(
        [red, 0xe9c51b, teal, 0xf68626][(q + j) % 4],
        7.02 + 0.24 * q,
        2.51 - 0.21 * j,
        -27.48,
        0.222,
        0.194,
        0.066,
      );
      box(cream, 7.02 + 0.24 * q, 2.51 - 0.21 * j, -27.438, 0.11, 0.033, 0.019);
    }
  for (let j = 0; j < 14; j++)
    ball(
      j % 2 ? 0x60ae42 : 0x337637,
      6.37 + j * 0.06,
      1.21 + j * 0.008,
      -27.65,
      0.38,
      0.075,
      0.55,
      0.04,
      0.53,
    );
  booth(-26.04, -36.45, 5.6, "समोसा   •   जलेबी", 0xc44122);
  for (let i of [-1, 1]) {
    cyl(iron, -26.04 + i * 0.98, 1.21, -36.42, 1.07, 0.084, 0.85);
    for (let j = 0; j < 12; j++) {
      const x = -26.04 + i * 0.98 + Math.sin(j * 2.4) * 0.335,
        z = -36.42 + Math.cos(j * 2.4) * 0.215;
      if (i === 1) cyl(0xff7416, x, 1.31 + j * 0.015, z, 0.238, 0.066, 0.217);
      else
        obj(
          3,
          0xe8a136,
          x,
          1.39 + j * 0.012,
          z,
          0.316,
          0.29,
          0.267,
          0,
          j,
          0.21,
        );
    }
  }
  for (let j = 0; j < 3; j++)
    cyl(cream, -28.22, 1.23 + j * 0.061, -36.35, 0.58, 0.049, 0.57);
  solid.push([-5.8, -28, 1.74, 0.8, "wood"], [3.82, -6.75, 0.77, 1.26, "wood"]);
}

export function merchants(person) {
  return [0, 1, 2].map((i) => {
    const s = stalls[i],
      p = person(s.color);
    dress(p, i === 0 ? "01200" : i === 1 ? "50120" : "51210", s.color);
    p.position.set(i === 2 ? -26.04 : s.x, 0.09, s.z - (i === 1 ? 1.22 : 0.91));
    p.rotation.y = Math.PI;
    return p;
  });
}

// One miniature per snack, animated from the right hand to the mouth.
export function refreshments(hero) {
  const foods = [];
  function item(geo, color, x = 0, y = 0, z = 0) {
    const m = new T.Mesh(geo, new T.MeshStandardMaterial({ color }));
    m.position.set(x, y, z);
    foods.at(-1).add(m);
    return m;
  }
  for (let i = 0; i < stalls.length; i++) {
    const g = new T.Group();
    foods.push(g);
    hero.add(g);
    g.visible = false;
    if (i === 0) {
      item(new T.ConeGeometry(0.132, 0.258, 3), 0x399637).rotation.z = Math.PI;
      item(new T.SphereGeometry(0.036), 0xce3621, 0, 0.136, 0);
    } else if (i === 1) {
      item(new T.CylinderGeometry(0.106, 0.069, 0.2, 16), 0xc96736);
      item(new T.CylinderGeometry(0.092, 0.092, 0.014, 16), 0x69311b, 0, 0.101);
    } else if (i === 2) item(new T.ConeGeometry(0.138, 0.202, 3), 0xe9a348);
    else if (i === 3)
      for (let j = 0; j < 3; j++)
        item(new T.TorusGeometry(0.123 - 0.041 * j, 0.023, 6, 16), 0xf67a12);
    else item(new T.SphereGeometry(0.118, 10, 8), 0xffbd12).scale.y = 1.34;
  }
  let start = -10,
    selected = -1,
    boost = 0,
    cash = 50;

  function pay(i) {
    const price = stalls[i].price || 0;
    if (cash < price) return false;
    cash -= price;
    return true;
  }
  function serve(i, t, say, packed = false) {
    if (t - start < 1.8) return false;
    const s = stalls[i];
    if (!packed && !pay(i)) {
      say("पप्पू • बगइचा से एक आम ले आवऽ, पाँच रुपये मिलेंगे।");
      return false;
    }
    selected = i;
    start = t;
    boost = t + 30;
    const greetings = [
      "का हो भइया, लीजिए ताज़ा ",
      "राम राम! गरम बा, सँभाल के पीना। ",
      "आइए, अभी कड़ाही से निकला है। ",
      "प्रणाम! मुँह मीठा करीं। ",
      "का हाल बा? बाग से लाए हैं। ",
    ];
    say(
      (packed ? "नाश्ता" : s.host) +
        " • " +
        (packed ? "" : greetings[i]) +
        s.name +
        (s.price && !packed ? " · ₹" + cash + " बचे" : "") +
        " · पूरी ताकत, ३० सेकंड तेज़ दौड़",
    );
    return true;
  }
  function phase(t) {
    const f = (t - start) / 1.8;
    return selected < 0 || f < 0 || f >= 1 ? null : [selected, f];
  }
  function present(state) {
    const [i, f] = state || [-1, 0];
    foods.forEach((o, k) => (o.visible = i === k));
    const v = i < 0 ? -1 : Math.min(1, Math.sin(f * Math.PI) * 1.38);
    handToMouth(hero, v);
    if (i < 0) return;
    foods[i].position.set(0.31 - 0.234 * v, 1.086 + 0.47 * v, -0.5 + 0.196 * v);
    foods[i].rotation.x = 0.54 * v;
  }
  return {
    serve,
    phase,
    present,
    pay,
    earn(amount = 5) {
      cash += amount;
    },
    boost(t) {
      return boost > t;
    },
    balance() {
      return cash;
    },
    update(t, cancel) {
      if (cancel) selected = -1;
      present(phase(t));
    },
  };
}
