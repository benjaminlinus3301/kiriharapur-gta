import * as T from "three";
const { PI, sin, cos } = Math;
let seed = 39;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function surface(w, h, draw) {
  let el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  draw(el.getContext("2d"), w, h);
  let m = new T.CanvasTexture(el);
  m.colorSpace = T.SRGBColorSpace;
  m.anisotropy = 8;
  return m;
}
// A repeating, hand-coloured lane with sand, worn tyre paths, grit and clay.
function lane() {
  return surface(1024, 1024, (g, w, h) => {
    let layer = g.createImageData(w, h),
      n = new Float32Array(w * h);
    for (let s = 4; s <= 512; s *= 2) {
      let grid = Float32Array.from({ length: s * s }, () => rnd() - 0.5);
      for (let y = 0; y < h; y++) {
        let a = (y * s) / h,
          j = a | 0,
          f = a - j,
          j2 = (j + 1) % s;
        for (let x = 0; x < w; x++) {
          let b = (x * s) / w,
            k = b | 0,
            e = b - k,
            k2 = (k + 1) % s;
          n[y * w + x] +=
            25 *
            ((1 - f) * ((1 - e) * grid[j * s + k] + e * grid[j * s + k2]) +
              f * ((1 - e) * grid[j2 * s + k] + e * grid[j2 * s + k2]));
        }
      }
    }
    for (let i = 0; i < n.length; i++) {
      let u = Math.abs(
          (i % w) / w - 0.5 + 0.007 * sin((2 * PI * i) / n.length),
        ),
        shade =
          n[i] * 0.66 +
          rnd() * 21 -
          9 -
          26 * u -
          15 * Math.exp(-(((u - 0.108) / 0.022) ** 2)) -
          29 * Math.max(0, u - 0.3) * 4;
      layer.data.set([216 + shade, 176 + shade, 127 + shade, 255], i * 4);
    }
    g.putImageData(layer, 0, 0);
    for (let i = 0; i < 7800; i++) {
      let x = rnd() * w,
        y = rnd() * h,
        r = rnd() ** 3 * 3.9 + 0.5;
      if (x > 210 && x < 814) r *= 0.46;
      g.fillStyle = "#72411e58";
      g.fillRect(x, y, r * 1.7, r);
      g.fillStyle = "#fff5c566";
      g.fillRect(x, y - r * 0.4, r * 1.45, r * 0.52);
    }
  });
}
export function villageAir({
  scene,
  sky,
  roads,
  trees,
  box,
  ball,
  cyl,
  lamps,
}) {
  sky.material.fragmentShader = `
 varying vec3 v;uniform float day;
 float hash(vec2 p){vec3 t=fract(p.xyx*.1031);t+=dot(t,t.yzx+33.33);return fract((t.x+t.y)*t.z);}
 float cloudNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
 void main(){
 vec3 d=normalize(v);
 float y=max(.0,d.y);
 vec3 c=mix(vec3(1.,.87,.68),vec3(.19,.61,.86),smoothstep(-.04,.42,y));
 vec2 uv=d.xz/(y+.065)*1.2;
 float a=distance(d,normalize(vec3(-.39,.28,-1.)));
 float m=cloudNoise(uv)*.54+cloudNoise(uv*2.7)*.27+cloudNoise(uv*5.1)*.13+cloudNoise(uv*12.)*.06;
 c=mix(c,vec3(1.,.969,.89),smoothstep(.51,.71,m)*smoothstep(.04,.25,y)*.94);
 c+=vec3(1.,.77,.41)*(.065/max(.05,a)+1.-smoothstep(.045,.048,a));
 vec3 moon=mix(vec3(.105,.18,.30),vec3(.014,.034,.112),smoothstep(0.,.62,y))+(.009/max(.01,a)+1.-smoothstep(.034,.036,a))*vec3(.78,.92,1.);
 gl_FragColor=vec4(mix(moon,c,day),1.);}`;
  let dirt = lane();
  dirt.wrapT = T.RepeatWrapping;
  roads.forEach(([a, b, c, d], i) => {
    let l = Math.hypot(c - a, d - b) + 7.9,
      geom = new T.PlaneGeometry(9.95, l);
    let uv = geom.attributes.uv;
    for (let j = 0; j < uv.count; j++) uv.setY(j, (uv.getY(j) * l) / 10);
    let m = new T.Mesh(geom, new T.MeshLambertMaterial({ map: dirt }));
    m.rotation.order = "YXZ";
    m.rotation.x = -PI / 2;
    m.rotation.y = Math.atan2(c - a, d - b);
    m.position.set((a + c) / 2, 0.069 + i * 0.00065, (b + d) / 2);
    m.receiveShadow = true;
    scene.add(m);
  });
  // Billows of individual leaves, crossed in 3D and lit from both sides.
  let crown = surface(512, 512, (g) => {
    for (let j = 0; j < 156; j++) {
      let th = rnd() * 6.28,
        r = Math.sqrt(rnd()) * 200,
        x = 256 + cos(th) * r,
        y = 256 + sin(th) * r;
      for (let i = 0; i < 16; i++) {
        let a = rnd() * 6.28,
          s = rnd() * 49;
        g.fillStyle = [
          "#47732d",
          "#729737",
          "#8cb141",
          "#b0ca4f",
          "#648b2b",
          "#4e832d",
        ][Math.floor(rnd() * 6)];
        g.beginPath();
        g.ellipse(
          x + s * sin(a),
          y + s * cos(a),
          4 + rnd() * 5,
          11 + rnd() * 10,
          -a,
          0,
          2 * PI,
        );
        g.fill();
      }
    }
  });
  let leaves = new T.InstancedMesh(
    new T.PlaneGeometry(),
    new T.MeshLambertMaterial({
      map: crown,
      alphaTest: 0.46,
      side: T.DoubleSide,
    }),
    trees.length * 24,
  );
  let dummy = new T.Object3D(),
    j = 0;
  for (let [x, z, h, type] of trees) {
    if (Math.abs(x) > 105 || Math.abs(z) > 150) continue;
    for (let a = 0; a < 24; a++) {
      let angle = a * 2.4,
        r = Math.sqrt(rnd()) * h * 0.54;
      dummy.position.set(
        x + r * cos(angle),
        h + 1.36 - r * 0.57 + rnd(),
        z + r * sin(angle),
      );
      dummy.rotation.set(rnd() - 0.55, angle + 1.4, rnd() * 3);
      dummy.scale.setScalar(2.8 + rnd() * 2.45);
      dummy.updateMatrix();
      leaves.setMatrixAt(j++, dummy.matrix);
    }
    if (type === "crown" || type === "canopy") continue;
    for (let k = 0; k < 4; k++)
      cyl(
        0x735139,
        x + 0.5 * cos(k * 1.57),
        h * 0.62,
        z + 0.5 * sin(k * 1.57),
        0.23,
        h * 0.5,
        0.21,
        0.5 * sin(k * 1.57),
        0,
        -0.5 * cos(k * 1.57),
      );
  }
  leaves.count = j;
  leaves.receiveShadow = true;
  leaves.castShadow = true;
  scene.add(leaves);
  // Roadside grass and small brick edging.
  for (let i = 0; i < 2600; i++) {
    let s = i % 2 ? 1 : -1,
      a = (3.65 + rnd() * 1.47) * s,
      b = -31 + rnd() * 60;
    if (Math.abs(((b + 87) % 14) - 7) < 2.1) continue;
    let h = 0.09 + rnd() ** 3 * 0.39;
    box(
      rnd() > 0.5 ? 0x8a9d37 : 0xb6af43,
      a,
      h * 0.5 + 0.07,
      b,
      0.036,
      h,
      0.043,
      0,
      rnd(),
      rnd() - 0.5,
    );
  }
  for (let i = -54; i < 54; i++)
    for (let s of [-1, 1])
      box(
        i % 3 ? 0xb98056 : 0xc58b61,
        s * 4.75,
        0.13,
        i * 0.54,
        0.34,
        0.16,
        0.51,
        0,
        0.035 * sin(i),
        0,
      );
  const glow = surface(128, 128, (g) => {
    let v = g.createRadialGradient(64, 64, 1, 64, 64, 64);
    v.addColorStop(0, "#ffed9f");
    v.addColorStop(0.23, "#ffb84388");
    v.addColorStop(1, "#ff922400");
    g.fillStyle = v;
    g.fillRect(0, 0, 128, 128);
  });
  const sprites = [],
    nightMat = new T.MeshBasicMaterial({ color: 0xffb33e });
  for (let z of [-18, -3, 12, 25]) {
    let lamp = new T.Sprite(
      new T.SpriteMaterial({
        map: glow,
        transparent: true,
        blending: T.AdditiveBlending,
        depthWrite: false,
      }),
    );
    lamp.position.set(-3.69, 5.15, z + 0.15);
    lamp.scale.setScalar(4);
    scene.add(lamp);
    sprites.push(lamp);
    let pool = new T.Mesh(
      new T.PlaneGeometry(11, 11),
      new T.MeshBasicMaterial({
        map: glow,
        transparent: true,
        blending: T.AdditiveBlending,
        depthWrite: false,
      }),
    );
    pool.rotation.x = -PI / 2;
    pool.position.set(-3, 0.104, z);
    sprites.push(pool);
    scene.add(pool);
  }
  for (let [x, y, z, a] of lamps) {
    if (y > 7) {
      const glowLamp = new T.Sprite(sprites[0].material);
      glowLamp.position.set(x, y - 0.1, z);
      glowLamp.scale.setScalar(3);
      scene.add(glowLamp);
      continue;
    }
    let window = new T.Mesh(new T.PlaneGeometry(1.43, 1.37), nightMat);
    window.position.set(x, y, z);
    window.rotation.y = a;
    scene.add(window);
  }
  const flock = [];
  for (let i = 0; i < 9; i++) {
    let bird = new T.Group();
    for (let s of [-1, 1]) {
      let m = new T.Mesh(
        new T.ConeGeometry(0.13, 0.75, 4),
        new T.MeshBasicMaterial({ color: 0x483c39 }),
      );
      m.geometry.translate(0, 0.37, 0);
      bird.add(m);
    }
    flock.push(bird);
    scene.add(bird);
  }
  let dust = new T.BufferGeometry(),
    lightDots = [];
  for (let i = 0; i < 480; i++)
    lightDots.push(rnd() * 64 - 32, rnd() * 5, rnd() * 66 - 33);
  dust.setAttribute("position", new T.Float32BufferAttribute(lightDots, 3));
  let flecks = new T.Points(
    dust,
    new T.PointsMaterial({
      color: 0xffea78,
      size: 0.085,
      map: glow,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  );
  scene.add(flecks);
  return (time, day, hd) => {
    leaves.visible = hd;
    flecks.visible = hd;
    nightMat.visible = day < 0.49;
    for (let m of sprites) m.material.opacity = 1 - day;
    flecks.position.set(
      sin(time * 0.33) * 1.7,
      0.4 + 0.34 * sin(time),
      cos(time * 0.39),
    );
    flecks.material.opacity = 1 - 0.55 * day;
    flock.forEach((b, i) => {
      b.position.set(
        25 * sin(time * 0.13 + i * 0.049) + i * 0.61,
        11 + i * 0.39 + sin(i + time),
        -31 + 8 * cos(time * 0.13) - i,
      );
      b.rotation.y = time * 0.13;
      b.children[0].rotation.z = 1.36 + 0.49 * sin(time * 6 + i);
      b.children[1].rotation.z = -b.children[0].rotation.z;
    });
  };
}
