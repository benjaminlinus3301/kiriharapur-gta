import * as T from "three";
import { fleet, mount, ridePose, roll } from "./vehicles.js";
import { dress } from "./profile.js";
const { sin, cos, PI, hypot, abs } = Math;
export function footprint(group) {
  const spec = fleet[group.userData.model];
  return [
    group.position.x,
    group.position.z,
    spec.width / 2,
    spec.length / 2,
    "metal",
    -group.rotation.y,
  ];
}
export function contains(rect, x, z, pad = 0.22) {
  const [a, b, w, d, , r = 0] = rect,
    u = x - a,
    v = z - b;
  return (
    abs(u * cos(r) + v * sin(r)) < w + pad &&
    abs(v * cos(r) - u * sin(r)) < d + pad
  );
}
export function nearestRide(groups, x, z) {
  let best = Infinity,
    nearest = null;
  for (const g of groups) {
    const spec = fleet[g.userData.model];
    const distance = hypot(g.position.x - x, g.position.z - z);
    if (distance < best && distance < (spec.bike ? 2.45 : 3.9)) {
      best = distance;
      nearest = g;
    }
  }
  return nearest;
}
function make(scene, k, x, z, heading, npc = false) {
  const group = new T.Group();
  mount(group, k, npc);
  group.position.set(x, 0.083, z);
  group.rotation.y = -heading;
  scene.add(group);
  return group;
}
export function parking(scene) {
  return [
    [8, 3.56, 16, 0],
    [4, -26.12, 19, PI],
    [2, 22.18, -5, 0],
    [10, -3.67, 52, PI],
    [5, 46, 35.71, PI / 2],
    [9, -56, -35.47, -PI / 2],
  ].map((args) => make(scene, ...args));
}

// Two rounded lanes, with enough turning clearance for the van and the 4x4.
function lane(offset) {
  const p = new T.Path(),
    l = -30 - offset,
    r = 26 + offset,
    n = -32 - offset - (offset < 0 ? 0.57 : 0),
    s = 32 + offset,
    d = 4.6 + offset;
  p.moveTo(l + d, n);
  p.lineTo(r - d, n);
  p.absarc(r - d, n + d, d, -PI / 2, 0, false);
  p.lineTo(r, s - d);
  p.absarc(r - d, s - d, d, 0, PI / 2, false);
  p.lineTo(l + d, s);
  p.absarc(l + d, s - d, d, PI / 2, PI, false);
  p.lineTo(l, n + d);
  p.absarc(l + d, n + d, d, PI, 1.5 * PI, false);
  const length = p.getLength();
  // Cache the route in quarter-metre samples to keep mobile frame costs down.
  const count = Math.ceil(length * 4),
    points = Array.from({ length: count }, (_, j) => p.getPoint(j / count));
  function sample(f) {
    let a = (((f % 1) + 1) % 1) * count,
      j = Math.floor(a);
    return points[j % count].clone().lerp(points[(j + 1) % count], a - j);
  }
  return { length, sample };
}

export function streetLife(scene, person) {
  const outside = lane(1.52),
    inside = lane(-1.52);
  const drivers = [
    [2, outside, 0.087, 6.2],
    [8, outside, 0.533, 4.35],
    [5, inside, 0.262, -5.65],
    [9, inside, 0.803, -4.2],
  ].map(([k, route, f, cruise]) => {
    const vehicle = make(scene, k, 0, 0, 0, true);
    let rider = null;
    if (fleet[k].bike) {
      rider = person(0xffb73c);
      dress(rider, k === 8 ? "40210" : "30120");
    }
    const state = { vehicle, rider, route, f, cruise, v: 0 };
    move(state, 0);
    return state;
  });
  function move(d, dt) {
    const { vehicle, rider, route, cruise } = d;
    const sign = Math.sign(cruise);
    d.f = (1 + d.f + (dt * d.v * sign) / route.length) % 1;
    const p = route.sample(d.f),
      n = route.sample(d.f + sign * 0.002),
      b = route.sample(d.f - sign * 0.002);
    const a = Math.atan2(n.x - b.x, b.y - n.y);
    vehicle.position.set(p.x, 0.083, p.y);
    vehicle.rotation.y = -a;
    const steer = Math.atan2(n.x - p.x, p.y - n.y) - a;
    roll(vehicle, d.v, Math.sin(steer) * 6, dt, d.v < abs(cruise) - 0.3);
    if (rider) ridePose(rider, vehicle, true);
  }
  // The room host controls the village clock and traffic. Other peers interpolate
  // the four route distances, so they see the same car approaching a junction.
  let host = null;
  function sync(states) {
    host = states;
    if (!states) return;
    drivers.forEach((d, i) => {
      const [f, v] = states[i];
      const delta = ((f - d.f + 1.5) % 1) - 0.5;
      d.f = (d.f + delta * (abs(delta) > 0.025 ? 1 : 0.53) + 1) % 1;
      d.v = v;
    });
  }
  function snapshot() {
    return drivers.map((d) => [d.f, d.v]);
  }
  function step(dt, barriers) {
    if (host) {
      for (let d of drivers) move(d, dt);
      return;
    }
    const other = barriers.concat(drivers.map((d) => footprint(d.vehicle)));
    for (let d of drivers) {
      const [x, z, w, l, , angle] = footprint(d.vehicle);
      const sx = sin(angle),
        cz = cos(angle);
      let speed = abs(d.cruise);
      for (const [a, b, h, k, , r = 0] of other) {
        const u = a - x,
          v = b - z,
          forward = u * sx - v * cz;
        if (forward <= 0 || forward > 13) continue;
        const c = abs(cos(angle - r)),
          s = abs(sin(angle - r));
        if (abs(u * cz + v * sx) > w + h * c + k * s + 0.16) continue;
        const gap = forward - l - k * c - h * s - 0.88;
        speed = Math.min(speed, Math.max(0, gap * 1.9));
      }
      d.v += T.MathUtils.clamp(speed - d.v, -dt * 13, dt * 2.35);
      move(d, dt);
    }
  }
  return { drivers, step, sync, snapshot };
}
