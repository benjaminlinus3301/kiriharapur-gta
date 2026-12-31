import * as T from "three";
import { fleet } from "./vehicles.js";
const { sin, cos, abs, hypot, sign, min, max } = Math;
const clamp = (n, l, h) => max(l, min(n, h));
export function barriers(solid, trees) {
  let obstacles = solid
    .map(([x, z, w, d]) => [x, z, w, d, "stone"])
    .filter((o) => o[0] !== 50 || o[1] !== -65);
  const post = (x, z, r = 0.19, kind = "metal") =>
    obstacles.push([x, z, r, r, kind]);
  trees.forEach(([x, z]) => post(x, z, 0.25, "wood"));
  for (let j = 0; j < 9; j++) post(-4.4, j * 14 - 57, 0.12);
  for (let a of [-1, 1]) {
    for (let x of [58, -60]) post(x + a * 2, 26);
    post(17 + a * 2, 11);
    obstacles.push(
      [-57 + a * 10, -30, 0.16, 8, "metal"],
      [-57 + a * 6, -22, 4, 0.17, "stone"],
    );
  }
  for (let z of [0, 18]) post(58, z, 0.34, "wood");
  for (let i = -2; i <= 2; i++) post(60 + i * 3.1, 48, 0.42);
  post(-57, -33);
  obstacles.push(
    [-5.8, -28, 1.74, 0.8, "wood"],
    [3.82, -6.75, 0.76, 1.26, "wood"],
    [-8, 64, 1.82, 4.12, "metal"],
  );
  for (let [x, z] of [
    [-3.6, 1],
    [3.65, -13],
    [-3.7, -23],
  ])
    obstacles.push([x, z, 0.55, 1.08, "wood"]);
  return obstacles;
}
// Oriented footprint against a static or moving oriented box, using separating axes.
// Returns a world-space contact normal and overlap. Ignore distant blocks first.
export function contact(x, z, yaw, k, obstacles, traffic = []) {
  const spec = fleet[k],
    a = spec.width / 2 + 0.09,
    b = spec.length / 2 + 0.095;
  let sx = sin(yaw),
    cx = cos(yaw);
  let result = null;
  function test(X, Z, w, d, kind, angle = 0) {
    const dx = x - X,
      dz = z - Z;
    if (abs(dx) > w + d + b + a || abs(dz) > w + d + b + a) return;
    let f = sin(angle),
      g = cos(angle),
      best = Infinity,
      nx,
      nz;
    for (let [u, v] of [
      [cx, sx],
      [-sx, cx],
      [g, f],
      [-f, g],
    ]) {
      let delta = u * dx + v * dz;
      let overlap =
        a * abs(u * cx + v * sx) +
        b * abs(v * cx - u * sx) +
        w * abs(u * g + v * f) +
        d * abs(v * g - u * f) -
        abs(delta);
      if (overlap <= 0) return;
      if (overlap < best) {
        best = overlap;
        nx = u * (sign(delta) || 1);
        nz = v * (sign(delta) || 1);
      }
    }
    if (!result || best > result.depth) result = { nx, nz, depth: best, kind };
  }
  if (abs(x) > 142 || abs(z) > 143)
    return {
      nx: abs(x) > 142 ? -sign(x) : 0,
      nz: abs(z) > 143 ? -sign(z) : 0,
      kind: "edge",
      depth: 1,
    };
  if (hypot((x - 50) / 17.5, (z + 65) / 16) < 1) {
    let len = hypot(x - 50, z + 65) || 1;
    return {
      nx: (x - 50) / len,
      nz: (z + 65) / len,
      kind: "water",
      depth: 0.1,
    };
  }
  for (let o of obstacles)
    if (abs(x - o[0]) < o[2] + 4 && abs(z - o[1]) < o[3] + 4) test(...o);
  for (let o of traffic) test(...o);
  return result;
}
export class Motion {
  constructor() {
    this.reset();
  }
  reset() {
    this.v = 0;
    this.steer = 0;
    this.shock = 0;
    this.delay = 0;
    this.damage = 0;
    this.brake = false;
  }
  step(x, z, yaw, k, steer, gas, brake, dt, obstacles, traffic, hit) {
    const s = fleet[k];
    this.steer += (steer - this.steer) * (1 - Math.exp(-dt * 10));
    this.delay -= dt;
    this.shock = max(0, this.shock - dt * 2.65);
    this.brake = brake || gas * this.v < 0;
    const limit = s.top * (1 - this.damage * 0.004);
    let goal = brake ? 0 : gas * (gas < 0 ? limit * 0.35 : limit);
    const accel = brake
      ? 22
      : this.brake
        ? 17
        : gas
          ? s.power
          : 3.7 + abs(this.v) * 0.13;
    if (this.delay < 0.22 || brake)
      this.v += clamp(goal - this.v, -accel * dt, accel * dt);
    const steps = max(1, Math.ceil((abs(this.v) * dt) / 0.29));
    for (let i = 0; i < steps; i++) {
      let speed = this.v;
      let angle =
        yaw +
        (this.steer * s.steer * clamp(speed / 4, -1, 1) * dt) /
          steps /
          (1 + abs(speed) * 0.026);
      let u = x + (sin(angle) * speed * dt) / steps,
        v = z - (cos(angle) * speed * dt) / steps;
      let c = contact(u, v, angle, k, obstacles, traffic);
      if (!c) {
        x = u;
        z = v;
        yaw = angle;
        continue;
      }
      // Let the driver back away even when another player overlaps the car.
      let prior = contact(x, z, yaw, k, obstacles, traffic);
      if (prior && prior.depth > c.depth) {
        x = u;
        z = v;
        yaw = angle;
        continue;
      }
      let impact =
        abs(speed) * (0.37 + 0.63 * abs(sin(angle) * c.nx - cos(angle) * c.nz));
      let amount = clamp(impact / 19, 0.12, 1);
      if (this.delay <= 0 && abs(speed) > 0.28) {
        this.shock = amount;
        this.delay = 0.43;
        this.damage = min(
          100,
          this.damage + (c.kind === "soft" ? 0 : Math.round(impact * 0.97)),
        );
        const along = sign(speed) * s.length * 0.48,
          side =
            clamp(-c.nx * cos(yaw) - c.nz * sin(yaw), -1, 1) * s.width * 0.5;
        hit(
          x + along * sin(yaw) + side * cos(yaw),
          z - along * cos(yaw) + side * sin(yaw),
          c.kind,
          amount,
        );
      }
      this.v = -speed * (c.kind === "soft" ? 0.1 : 0.27);
      const bump = min(0.25, abs(speed) * 0.038);
      if (
        !contact(x + c.nx * bump, z + c.nz * bump, yaw, k, obstacles, traffic)
      ) {
        x += c.nx * bump;
        z += c.nz * bump;
      }
      break;
    }
    return { x, z, yaw };
  }
}
// Bounded particle pool, procedural engine and collision sounds. No network assets.
export function effects(scene) {
  let count = 80,
    cursor = 0,
    list = [],
    audio,
    engine,
    volume,
    tone,
    noise,
    silent = false;
  const cube = new T.BoxGeometry(),
    paint = new T.MeshBasicMaterial();
  const sparks = new T.InstancedMesh(cube, paint, count);
  const transform = new T.Object3D();
  sparks.frustumCulled = false;
  sparks.count = 0;
  scene.add(sparks);
  function wake() {
    if (!globalThis.AudioContext) return;
    if (!audio) {
      audio = new AudioContext();
      volume = audio.createGain();
      volume.gain.value = 0;
      engine = audio.createOscillator();
      engine.type = "sawtooth";
      tone = audio.createBiquadFilter();
      tone.frequency.value = 140;
      engine.connect(tone).connect(volume).connect(audio.destination);
      engine.start();
      noise = audio.createBuffer(
        1,
        Math.round(audio.sampleRate * 0.45),
        audio.sampleRate,
      );
      let data = noise.getChannelData(0);
      for (let j = 0; j < data.length; j++) data[j] = Math.random() * 2 - 1;
    }
    if (audio.state === "suspended") audio.resume().catch(() => {});
  }
  function burst(x, z, kind, n, local = true) {
    const water = kind === "water",
      soft = kind === "soft",
      wood = kind === "wood";
    let shades = water
      ? [0x83e8ff, 0xdeffff, 0x529ec8]
      : wood || soft
        ? [0xbd793b, 0xffda83, 0xad7638]
        : [0xff9222, 0xffec87, 0xfffbe2, 0x615042];
    for (let i = 0; i < 9 + 26 * n; i++) {
      let a = Math.random() * 6.28,
        q = 1 + Math.random() * 5 * n;
      list[cursor++ % count] = {
        x,
        z,
        y: water ? 0.2 : 0.55,
        vx: q * sin(a),
        vz: q * cos(a),
        vy: 1.4 + Math.random() * (2.5 + 4 * n),
        life: 0.25 + Math.random() * 0.53,
        color: shades[i % shades.length],
        size: water ? 0.125 : soft || wood ? 0.096 : 0.058,
      };
    }
    if (!local || !audio || silent) return;
    const now = audio.currentTime,
      src = audio.createBufferSource(),
      filter = audio.createBiquadFilter(),
      gain = audio.createGain();
    src.buffer = noise;
    filter.frequency.value = water ? 1400 : soft ? 350 : wood ? 850 : 3800;
    filter.frequency.exponentialRampToValueAtTime(110, now + 0.29);
    gain.gain.setValueAtTime(0.17 + 0.4 * n, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    src.connect(filter).connect(gain).connect(audio.destination);
    src.start();
    const thud = audio.createOscillator(),
      g = audio.createGain();
    thud.frequency.value = 120;
    thud.frequency.exponentialRampToValueAtTime(38, now + 0.17);
    g.gain.value = 0.11 + 0.13 * n;
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.23);
    thud.connect(g).connect(audio.destination);
    thud.start();
    thud.stop(now + 0.26);
  }
  let nextHorn = 0;
  function horn(cycle) {
    if (!audio || silent || audio.currentTime < nextHorn) return;
    const now = audio.currentTime;
    nextHorn = now + 0.48;
    for (let frequency of cycle ? [1560, 2473, 3451] : [335, 426]) {
      const osc = audio.createOscillator(),
        gain = audio.createGain();
      osc.type = cycle ? "sine" : "triangle";
      osc.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(
        cycle ? 0.062 : 0.097,
        now + 0.008,
      );
      if (!cycle) gain.gain.setValueAtTime(0.097, now + 0.29);
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        now + (cycle ? 1.07 : 0.36),
      );
      osc.connect(gain).connect(audio.destination);
      osc.start(now);
      osc.stop(now + 1.1);
    }
  }
  function update(dt, drive, speed, k) {
    if (volume) {
      let rpm = abs(speed) / fleet[k].top;
      volume.gain.setTargetAtTime(
        drive && !silent && !fleet[k].bike ? 0.027 + rpm * 0.028 : 0,
        audio.currentTime,
        0.045,
      );
      engine.frequency.setTargetAtTime(
        ([42, 61, 36, 31, 48, 45, 34, 68][k] || 42) +
          rpm * 65 +
          ((rpm * 3) % 1) * 27,
        audio.currentTime,
        0.08,
      );
      tone.frequency.setTargetAtTime(114 + rpm * 280, audio.currentTime, 0.07);
    }
    let n = 0;
    for (let p of list)
      if (p.life > 0) {
        p.life -= dt;
        p.vy -= 12 * dt;
        p.x += p.vx * dt;
        p.z += p.vz * dt;
        p.y += p.vy * dt;
        if (p.y < 0.11) {
          p.y = 0.11;
          p.vy = abs(p.vy) * 0.32;
        }
        transform.position.set(p.x, p.y, p.z);
        transform.rotation.set(p.life * 13, p.vz, p.life * 9);
        let r = p.size * clamp(p.life * 5, 0, 1);
        transform.scale.set(r, r * 2, r);
        transform.updateMatrix();
        sparks.setMatrixAt(n, transform.matrix);
        sparks.setColorAt(n++, new T.Color(p.color));
      }
    sparks.count = n;
    if (n) {
      sparks.instanceMatrix.needsUpdate = true;
      sparks.instanceColor.needsUpdate = true;
    }
  }
  return {
    burst,
    horn,
    wake,
    update,
    mute(value) {
      silent = value;
      if (volume && silent)
        volume.gain.setTargetAtTime(0, audio.currentTime, 0.01);
    },
  };
}
