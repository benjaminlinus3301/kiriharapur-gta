import * as T from "three";
import { floorAt } from "./landmarks.js";

const events = [
  {
    button: "dashRace",
    name: "Banyan Dash",
    spawn: [54, 25, 0],
    limit: 45,
    gold: 14,
    silver: 22,
    gates: [
      [54, 17],
      [54, 7],
      [53, 0],
      [55, -4],
      [62, -4],
      [69, -2],
      [69, 6],
      [77, 6],
      [85.5, 6],
    ],
  },
  {
    button: "parcel",
    name: "Parcel Express",
    spawn: [55, 79, Math.PI],
    limit: 70,
    gold: 23,
    silver: 36,
    gates: [
      [55, 89],
      [55, 99],
      [55, 112.5],
      [46, 112.5],
      [39, 111],
      [31, 111],
      [31, 123],
      [31, 135],
      [39, 135],
      [46, 133.5],
      [55, 133.5],
    ],
  },
  {
    button: "catch",
    name: "Canal Fishing",
    spawn: [85.5, 5.3, 0],
    limit: 30,
    gold: 7,
    silver: 14,
  },
];
const $ = (id) => document.getElementById(id);
const key = "kiriharapur-games-v1";
const time = (ms) => (ms / 1000).toFixed(2) + " s";
const stars = (i, ms) =>
  !ms
    ? 0
    : ms <= events[i].gold * 1000
      ? 3
      : ms <= events[i].silver * 1000
        ? 2
        : 1;
const grade = (n) => "★".repeat(n) + "☆".repeat(3 - n);
const v = (x, y, z) => new T.Vector3(x, y, z);
function model(parent, geometry, color, x, y, z, lit = false) {
  const mesh = new T.Mesh(
    geometry,
    lit
      ? new T.MeshLambertMaterial({ color })
      : new T.MeshBasicMaterial({ color }),
  );
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}
function prop(parent, color, x, y, z, w, h, d) {
  return model(parent, new T.BoxGeometry(w, h, d), color, x, y, z, true);
}
function equipment(scene, hero) {
  const ring = new T.Group(),
    parcel = new T.Group(),
    fishing = new T.Group();
  scene.add(ring, fishing);
  hero.add(parcel);
  // Warm inner edge and a dotted outer edge, visible from either side.
  model(ring, new T.TorusGeometry(1.22, 0.09, 8, 52), 0xff9f16, 0, 0, 0);
  model(ring, new T.TorusGeometry(1.14, 0.026, 5, 48), 0xfff6ac, 0, 0, 0);
  for (let i = 0; i < 12; i++) {
    const a = (Math.PI * i) / 6;
    model(
      ring,
      new T.OctahedronGeometry(0.066),
      0xffdd55,
      1.43 * Math.sin(a),
      1.43 * Math.cos(a),
      0,
    );
  }
  const token = model(
    ring,
    new T.OctahedronGeometry(0.31),
    0xffd247,
    0,
    0,
    0,
    true,
  );
  // Strapped over the avatar's backpack, visible in third person.
  prop(parcel, 0xd08a44, 0, 1.09, 0.456, 0.67, 0.52, 0.4);
  for (let x of [-0.19, 0.19])
    prop(parcel, 0xffdb9c, x, 1.09, 0.456, 0.069, 0.534, 0.41);
  prop(parcel, 0xfbf1d7, 0, 1.16, 0.665, 0.25, 0.107, 0.012);
  prop(parcel, 0xa82d22, 0, 1.16, 0.674, 0.14, 0.022, 0.008);
  const rod = model(
    fishing,
    new T.CylinderGeometry(0.014, 0.034, 3.68, 9),
    0xc88b3e,
    85.88,
    1.91,
    3.56,
  );
  rod.rotation.x = -1.06;
  const cord = new T.Line(
    new T.BufferGeometry().setFromPoints([
      v(85.88, 2.81, 1.96),
      v(85.88, 0.21, 0.52),
    ]),
    new T.LineBasicMaterial({ color: 0xf4efd4 }),
  );
  fishing.add(cord);
  const float = model(
    fishing,
    new T.SphereGeometry(0.122, 10, 8),
    0xf13919,
    85.88,
    0.23,
    0.52,
  );
  model(
    float,
    new T.CylinderGeometry(0.029, 0.045, 0.23, 6),
    0xfffbdd,
    0,
    0.14,
    0,
  );
  const ripple = model(
    fishing,
    new T.TorusGeometry(0.38, 0.018, 4, 36),
    0xdafbed,
    85.88,
    0.138,
    0.52,
  );
  ripple.rotation.x = Math.PI / 2;
  const fish = model(
    fishing,
    new T.SphereGeometry(0.21, 10, 8),
    0xffae32,
    85.88,
    0.2,
    0.52,
    true,
  );
  fish.scale.set(1.6, 0.78, 0.56);
  model(fish, new T.OctahedronGeometry(0.154), 0xe66017, -0.22, 0, 0);
  model(fish, new T.SphereGeometry(0.038, 7, 6), 0x183341, 0.111, 0.063, 0.17);
  return { ring, parcel, fishing, token, float, ripple, fish };
}

export function villageGames({
  scene,
  hero,
  remotes,
  travel,
  clearControls,
  earn,
  say,
}) {
  const { ring, parcel, fishing, token, float, ripple, fish } = equipment(
    scene,
    hero,
  );
  const panel = $("fest"),
    hud = $("eventHud"),
    scores = events.map(() => 0);
  let race = null,
    invited = 0,
    invitation = null;
  let game = -1,
    stage = 0,
    elapsed = 0,
    penalty = 0,
    cooldown = 0,
    hit = false,
    needle = 0,
    target = 0.5,
    span = 0.26;
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    events.forEach((e, i) => {
      if (
        Number.isInteger(saved?.[i]) &&
        saved[i] > 0 &&
        saved[i] <= e.limit * 1000
      )
        scores[i] = saved[i];
    });
  } catch {}
  function rankings() {
    let total = 0;
    events.forEach((e, i) => {
      const n = stars(i, scores[i]);
      total += n;
      $("best" + i).textContent =
        grade(n) + "  ·  " + (scores[i] ? time(scores[i]) : "Best  —");
      let best = scores[i] || Infinity,
        leader = "You";
      for (const { state } of remotes.values()) {
        const other = state?.games?.[i];
        if (other > 0 && other < best) {
          best = other;
          leader = state.name;
        }
      }
      $("leader" + i).textContent = remotes.size
        ? best < Infinity
          ? "Room #1 · " + leader + " · " + time(best)
          : "First finish takes the lead"
        : "Gold in " + e.gold + " s";
    });
    $("medals").textContent = "★ " + total + " / 9";
  }
  // Share a relative countdown so friends' device clocks can disagree.
  // The result remains in the room briefly, while personal records persist.
  function sprint() {
    if (!race || Date.now() > race.go + 60000) return null;
    return [
      race.id,
      Math.max(0, race.go - Date.now()),
      race.score ? 9 : stage,
      race.score,
    ];
  }
  function opponents() {
    return [...remotes.values()]
      .map((r) => r.state)
      .filter((s) => race && s?.sprint?.[0] === race.id);
  }
  function room() {
    const now = Date.now();
    const mine = sprint();
    const next = [...remotes.values()]
      .map((r) => r.state)
      .find((s) => s?.sprint?.[1] > 300 && s.sprint[0] !== mine?.[0]);
    const button = $("roomSprint");
    if (!next) invitation = null;
    else {
      const [id, left] = next.sprint;
      invitation = { id, go: now + left, score: 0 };
      if (invited !== id) {
        invited = id;
        if (game < 0) say(next.name + " · Banyan race! Tap Games to join");
      }
    }
    $("games").classList.toggle("invitation", !!next && game < 0);
    if (!panel.open) return;
    button.hidden = !remotes.size || !!(mine && !race.score);
    button.textContent = next
      ? "Join " +
        next.name +
        " · Banyan Dash · " +
        Math.ceil(next.sprint[1] / 1000) +
        " s"
      : "Race friends · Banyan Dash · 15 s to join";
    $("heat").hidden = !mine;
    if (mine) {
      const runners = [
        ["You", mine],
        ...opponents().map((s) => [s.name, s.sprint]),
      ];
      runners.sort((a, b) => b[1][2] - a[1][2] || a[1][3] - b[1][3]);
      $("heat").textContent =
        "Room race   " +
        runners
          .map(
            ([name, r], i) =>
              i + 1 + ". " + name + "  " + (r[3] ? time(r[3]) : r[2] + "/9"),
          )
          .join("    ·    ");
    }
    rankings();
  }
  $("roomSprint").onclick = () => {
    if (!remotes.size) return;
    const now = Date.now();
    if (invitation && invitation.go <= now) {
      room();
      return;
    }
    start(0, invitation || { id: now + 15000, go: now + 15000, score: 0 });
  };
  function show(result = false) {
    clearControls();
    $("podium").hidden = !result;
    $("festNote").textContent =
      game >= 0
        ? "Close to resume. Choosing a game restarts the challenge."
        : "Win ₹5 per star. Best times stay on this device and appear in your room.";
    panel.showModal();
    room();
  }
  function cancel(keep = false) {
    if (!keep) race = null;
    game = -1;
    hud.hidden = true;
    ring.visible = parcel.visible = fishing.visible = false;
    document.body.classList.remove("fishing");
  }
  function start(i, heat = null) {
    panel.close();
    cancel();
    const e = events[i];
    travel(...e.spawn);
    game = i;
    race = heat;
    elapsed = penalty = stage = cooldown = needle = 0;
    target = 0.48;
    span = 0.28;
    hud.hidden = false;
    fishing.visible = game === 2;
    ring.visible = $("gauge").hidden = !fishing.visible;
    parcel.visible = game === 1;
    document.body.classList.toggle("fishing", fishing.visible);
    fish.visible = false;
    $("compass").textContent = fishing.visible ? "◈" : "↑";
    $("compass").style.transform = "";
    $("objective").textContent = e.name;
    $("seconds").textContent = e.limit + "s";
    $("sweet").style.left = (target - span / 2) * 100 + "%";
    $("sweet").style.width = span * 100 + "%";
  }
  function finish(won) {
    const i = game,
      ms = Math.max(1, Math.round((elapsed + penalty) * 1000)),
      n = won ? stars(i, ms) : 0;
    const record = won && (!scores[i] || ms < scores[i]);
    if (record) {
      scores[i] = ms;
      try {
        localStorage.setItem(key, JSON.stringify(scores));
      } catch {}
    }
    if (won) earn(n * 5);
    $("resultHeadline").textContent = won
      ? grade(n) + "  " + (record ? "New personal best!" : "Finished!")
      : "Time’s up!";
    $("resultDetail").textContent =
      events[i].name +
      " · " +
      (won
        ? time(ms) + "  ·  +₹" + n * 5
        : stage + " of " + (events[i].gates?.length || 5) + " complete");
    $("again").onclick = () => start(i);
    if (race && won) race.score = ms;
    cancel(won);
    show(true);
  }
  function reel() {
    if (game !== 2 || cooldown > 0) return;
    hit = Math.abs(needle - target) <= span / 2;
    cooldown = 0.67;
    if (hit) {
      if (++stage === 5) {
        finish(true);
        return;
      }
      // Each successful catch changes the target and makes the next one smaller.
      target = [0.48, 0.76, 0.25, 0.64, 0.36][stage];
      span = 0.28 - 0.029 * stage;
    } else penalty += 2;
    if (elapsed + penalty >= events[2].limit) finish(false);
  }
  function fishFrame(dt) {
    cooldown = Math.max(0, cooldown - dt);
    needle = 0.5 - 0.48 * Math.cos(elapsed * 3.42);
    $("needle").style.left = 100 * needle + "%";
    $("sweet").style.left = 100 * (target - span / 2) + "%";
    $("sweet").style.width = 100 * span + "%";
    $("objective").textContent =
      (cooldown > 0 ? (hit ? "Caught!" : "Miss −2s") : "Reel on green") +
      "  ·  " +
      stage +
      "/5";
    $("act").textContent = "Reel";
    $("tip").textContent = "Tap Reel or E when the marker is green";
    float.position.y = 0.25 + 0.058 * Math.sin(elapsed * 7);
    ripple.scale.setScalar(0.6 + ((elapsed * 1.3) % 1));
    fish.visible = hit && cooldown > 0;
    if (fish.visible) {
      fish.position.y = 0.19 + 1.56 * Math.sin((cooldown * Math.PI) / 0.67);
      fish.position.x = 85.21 + cooldown;
      fish.rotation.z = 3 * cooldown - 1.3;
    }
  }
  function frame(dt, x, z, yaw) {
    if (game < 0) return;
    const e = events[game];
    if (race && Date.now() < race.go) {
      ring.position.set(54, 1.46, 17);
      ring.rotation.set(0, 0, 0);
      $("objective").textContent =
        "Race starts · " + (1 + opponents().length) + " ready";
      $("seconds").textContent = Math.ceil((race.go - Date.now()) / 1000) + "s";
      $("tip").textContent = "Friends can join in Games · Get ready!";
      $("act").textContent = "Games";
      return;
    }
    elapsed = race ? Math.max(0, (Date.now() - race.go) / 1000) : elapsed + dt;
    let left = e.limit - elapsed - penalty;
    if (left <= 0) {
      finish(false);
      return;
    }
    $("seconds").textContent = left.toFixed(1) + "s";
    $("seconds").style.color = left < 6 ? "#ff927b" : "";
    if (!e.gates) {
      fishFrame(dt);
      return;
    }
    const distance = ([a, b]) =>
      Math.hypot(a - x, b - z, floorAt(a, b) - floorAt(x, z));
    if (distance(e.gates[stage]) < 1.47 && ++stage === e.gates.length) {
      finish(true);
      return;
    }
    const dest = e.gates[stage],
      [a, b] = dest,
      rot = Math.atan2(a - x, z - b);
    ring.position.set(
      a,
      1.46 + floorAt(a, b) + 0.06 * Math.sin(elapsed * 5),
      b,
    );
    ring.rotation.y = -rot;
    ring.rotation.z = elapsed * 0.64;
    token.rotation.y = 3 * elapsed;
    $("compass").style.transform = "rotate(" + (rot - yaw) + "rad)";
    $("objective").textContent =
      (game === 0 ? "Ring " : "Parcel ") +
      (stage + 1) +
      "/" +
      e.gates.length +
      "  ·  " +
      Math.ceil(distance(dest)) +
      " m";
    $("tip").textContent =
      game === 0
        ? "Follow the rings · Shift or Run"
        : stage < 3
          ? "Through the ticket hall"
          : stage < 6
            ? "Take the stairs up"
            : stage < 8
              ? "Cross the footbridge"
              : "Down to Platform 2";
    if (race) {
      const rivals = opponents();
      const ahead = rivals.filter((s) => s.sprint[2] > stage).length;
      $("tip").textContent =
        "Room race · " +
        (1 + ahead) +
        " / " +
        (1 + rivals.length) +
        " · Shift or Run";
    }
    $("act").textContent = "Games";
  }
  function paint(c, x, z) {
    if (!events[game]?.gates) return;
    c.beginPath();
    c.moveTo(x, z);
    for (const [a, b] of events[game].gates.slice(stage)) c.lineTo(a, b);
    c.strokeStyle = "#623515";
    c.lineWidth = 3;
    c.stroke();
    c.strokeStyle = "#ffdb56";
    c.lineWidth = 1.5;
    c.stroke();
    c.beginPath();
    c.arc(ring.position.x, ring.position.z, 3.5, 0, Math.PI * 2);
    c.fillStyle = "#ffd83c";
    c.fill();
    c.strokeStyle = "#773512";
    c.lineWidth = 1;
    c.stroke();
  }
  cancel();
  $("games").onclick = () => show();
  $("endRun").onclick = () => {
    cancel();
    say("Challenge ended · Games to retry");
  };
  $("dismissFest").onclick = () => panel.close();
  events.forEach((e, i) => ($(e.button).onclick = () => start(i)));
  return {
    show,
    cancel,
    paint,
    frame,
    scores,
    room,
    sprint,
    get waiting() {
      return game === 0 && race && Date.now() < race.go;
    },
    use() {
      if (game === 2) reel();
      else show();
    },
    get busy() {
      return panel.open;
    },
    get active() {
      return game >= 0;
    },
    get fishing() {
      return game === 2;
    },
  };
}
