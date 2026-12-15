// The Christmas Truce — Western Front, Christmas 1914. One acted moment per
// sentence, keyed to word indices (Helio VO, forced alignment).
// Custom LIGHT set in this file: a cutaway diorama of two opposing trenches
// (British khaki left, German grey-green right), sandbag parapets, duckboards,
// ladders, barbed wire, frozen craters, candles, small Christmas trees.
// Sober: no gore, no bodies, no comedy. Unofficial truces, not the whole front;
// football is an impromptu kickabout in places, never an organised match.
import * as THREE from 'three';
import * as L from './core/layout.js';
import { place, seg, ss } from './core/cam.js';
import * as R6 from './cast/figure.js';
import { vary, exOf } from './cast/costumes_military.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const lerp = (a, b, u) => a + (b - a) * u;
const clamp01 = u => Math.max(0, Math.min(1, u));
let seed = 1914; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

export async function build(ctx) {
  const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .96, ...o });
  const basic = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, ...o });
  function put(parent, m, x = 0, y = 0, z = 0, shadow = true) {
    m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m;
  }
  const box = (p, w, h, d, m, x, y, z) => put(p, new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m), x, y, z);
  const sph = (p, r, m, x, y, z, w = 14, h = 10) => put(p, new THREE.Mesh(new THREE.SphereGeometry(r, w, h), m), x, y, z);
  const cyl = (p, r0, r1, h, m, x, y, z, n = 10) => put(p, new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, n), m), x, y, z);

  // ================= sky dressing: moon, stars, low cloud banks =================
  const SKY = new THREE.Group(); ctx.scene.add(SKY);
  const dotTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 2, 32, 32, 30);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.55, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  const BACKS = {};
  for (const [name, stops] of Object.entries({
    moon: ['#060b20', '#16244c', '#2b3c68', '#1c2747'],
    dawn: ['#1d2852', '#5d4a6e', '#d98a5e', '#8a5f4c'],
    day: ['#5f7fa6', '#93aec6', '#c3ced2', '#9aa39c'],
    grey: ['#39424e', '#5d6771', '#7e8584', '#5c5a52'],
  })) {
    const c = document.createElement('canvas'); c.width = 32; c.height = 512;
    const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 512);
    gr.addColorStop(0, stops[0]); gr.addColorStop(.52, stops[1]); gr.addColorStop(.8, stops[2]); gr.addColorStop(1, stops[3]);
    g.fillStyle = gr; g.fillRect(0, 0, 32, 512);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(150, 52), new THREE.MeshBasicMaterial({ map: tex }));
    m.position.set(0, 11, -26); ctx.scene.add(m); BACKS[name] = m;
  }
  {
    const n = 460, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { pos[i * 3] = -24 + rnd() * 48; pos[i * 3 + 1] = 4 + rnd() * 17; pos[i * 3 + 2] = -24 - rnd() * 8; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    SKY.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xeaf2ff, size: .16, map: dotTex, transparent: true, opacity: .95, depthWrite: false })));
    const moon = put(SKY, new THREE.Mesh(new THREE.CircleGeometry(1.45, 32), basic(0xf6eed4)), -8.2, 10.5, -22, false);
    const halo = put(SKY, new THREE.Mesh(new THREE.CircleGeometry(2.5, 32),
      basic(0xcdd9ff, { transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })), -8.2, 10.5, -22.3, false);
    moon.receiveShadow = halo.receiveShadow = false;
    for (let i = 0; i < 16; i++) { // pale craters on the moon
      const c = put(SKY, new THREE.Mesh(new THREE.CircleGeometry(.08 + rnd() * .2, 12), basic(0xded2b4)),
        -8.2 + (rnd() - .5) * 2.1, 10.5 + (rnd() - .5) * 2.1, -21.9, false);
      c.receiveShadow = false;
    }
  }
  const clouds = [];
  {
    const cm = mat(0x27324e, { flatShading: true }), cm2 = mat(0x1d2740, { flatShading: true });
    for (let i = 0; i < 12; i++) {
      const g = new THREE.Group();
      for (let j = 0; j < 4; j++) {
        const s = sph(g, .8 + rnd() * .9, j % 2 ? cm : cm2, (j - 1.5) * 1.2, (rnd() - .5) * .35, (rnd() - .5) * .7, 10, 8);
        s.scale.set(1.8, .34, 1); s.castShadow = false;
      }
      g.userData = { x: -18 + rnd() * 36, y: 11.5 + rnd() * 6, z: -20 - rnd() * 4, s: .55 + rnd() * .5 };
      SKY.add(g); clouds.push(g);
    }
  }

  // ================= the ground: frozen mud, frost, craters, broken trees =================
  const SET = new THREE.Group(); ctx.scene.add(SET);
  const mudM = mat(0x4e3d2d), mud2 = mat(0x3f3023), frostM = mat(0xc7d2dc), snowM = mat(0xdbe4ec);
  const woodM = mat(0x6b4e30), wood2 = mat(0x4e3822), darkM = mat(0x2c241c);
  {
    const g = put(SET, new THREE.Mesh(new THREE.PlaneGeometry(90, 60), mudM), 0, 0, -8, false);
    g.rotation.x = -Math.PI / 2;
    // churned mud ridges + frost skins, lane in the middle kept readable
    for (let i = 0; i < 150; i++) {
      const x = -13 + rnd() * 26, z = -14 + rnd() * 19;
      if (Math.abs(x) > 2.35 && Math.abs(x) < 4.4 && z > -10) continue;   // not inside the trenches
      const s = sph(SET, .14 + rnd() * .34, i % 3 ? mud2 : mudM, x, -.05, z, 9, 7);
      s.scale.set(1.5 + rnd() * .7, .32, 1); s.rotation.y = rnd() * 3; s.castShadow = false;
    }
    for (let i = 0; i < 110; i++) {
      const x = -13 + rnd() * 26, z = -14 + rnd() * 19;
      const s = sph(SET, .12 + rnd() * .34, i % 2 ? frostM : snowM, x, .015, z, 9, 7);
      s.scale.set(1.6 + rnd(), .1, 1); s.rotation.y = rnd() * 3; s.castShadow = false;
    }
    // shell craters: dark frozen bowl, thrown rim, ice sheen in the bottom
    const craterAt = (x, z, r) => {
      const bowl = put(SET, new THREE.Mesh(new THREE.CircleGeometry(r, 22), mat(0x33261a)), x, .03, z, false);
      bowl.rotation.x = -Math.PI / 2;
      const ice = put(SET, new THREE.Mesh(new THREE.CircleGeometry(r * .55, 20),
        mat(0x9fc2dd, { roughness: .25, metalness: .1 })), x + r * .1, .05, z, false);
      ice.rotation.x = -Math.PI / 2;
      const rim = put(SET, new THREE.Mesh(new THREE.TorusGeometry(r, r * .2, 7, 22), mud2), x, .02, z);
      rim.rotation.x = Math.PI / 2; rim.scale.set(1, .85, .45);
      for (let i = 0; i < 7; i++) {
        const a = rnd() * Math.PI * 2;
        const s = sph(SET, .1 + rnd() * .16, i % 2 ? mud2 : frostM, x + Math.cos(a) * r * 1.2, .06, z + Math.sin(a) * r, 8, 6);
        s.scale.y = .55;
      }
    };
    craterAt(-1.15, -3.4, .95); craterAt(1.3, -5.6, 1.15); craterAt(.2, -8.6, 1.3);
    craterAt(-1.9, 2.6, .8); craterAt(2.0, 3.1, .9); craterAt(-.4, -6.4, .7);
    craterAt(6.5, -4, 1.2); craterAt(-6.8, -5, 1.25); craterAt(5.6, 1.5, .9); craterAt(-5.8, .8, .85);
    // splintered trees on the horizon (no bodies, no wreckage of men)
    for (let i = 0; i < 17; i++) {
      const x = -15 + i * 1.9 + (rnd() - .5) * 1.2, z = -10.5 - rnd() * 5, h = 2.2 + rnd() * 3.2;
      const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.z = (rnd() - .5) * .22; SET.add(g);
      cyl(g, .05, .17, h, darkM, 0, h / 2, 0, 7);
      for (let j = 0; j < 4; j++) {
        const b = cyl(g, .015, .045, .9 + rnd() * .9, darkM, (rnd() - .5) * .7, h * (.55 + rnd() * .45), 0, 5);
        b.rotation.z = (j % 2 ? 1 : -1) * (.7 + rnd() * .6); b.rotation.y = rnd() * 2;
      }
      const sn = sph(g, .5, snowM, 0, .04, 0, 9, 7); sn.scale.set(1.6, .18, 1.2);
    }
    // far trench lines, so the front plainly runs on beyond this sector
    for (const s of [1, -1]) for (let k = 0; k < 3; k++) {
      const x = s * (7.5 + k * 3.4), w = box(SET, .55, .8 - k * .14, 15, k % 2 ? mud2 : mudM, x, .3, -8);
      w.rotation.y = s * .06;
      for (let i = 0; i < 12; i++) {
        const b = sph(SET, .22, i % 2 ? mat(0x77664a) : mat(0x66553c), x + (rnd() - .5) * .3, .78 - k * .14, -14 + i * 1.15, 8, 6);
        b.scale.set(.8, .55, 1.5);
      }
    }
  }

  // barbed wire: screw posts + coils, a lane left open where the men meet
  const wireM = mat(0x22242a, { metalness: .6, roughness: .45 });
  function wireRun(x, z0, z1, h = .78) {
    const g = new THREE.Group(); SET.add(g);
    const n = Math.max(2, Math.round((z1 - z0) / 1.35));
    for (let i = 0; i <= n; i++) {
      const z = lerp(z0, z1, i / n), p = cyl(g, .03, .04, h + .25, wood2, x + (i % 2 ? .14 : -.14), (h + .25) / 2 - .08, z, 6);
      p.rotation.z = (i % 2 ? 1 : -1) * .1; p.rotation.x = (rnd() - .5) * .12;
    }
    for (let z = z0 + .3; z < z1; z += .42) {          // the coil itself
      const r = put(g, new THREE.Mesh(new THREE.TorusGeometry(h * .52, .014, 5, 18), wireM), x, h * .55, z);
      r.rotation.y = .12; r.castShadow = false;
      const r2 = put(g, new THREE.Mesh(new THREE.TorusGeometry(h * .44, .011, 5, 16), wireM), x + .1, h * .5, z + .2);
      r2.rotation.set(.2, -.15, 0); r2.castShadow = false;
    }
    for (const [y, dx] of [[h * .95, 0], [h * .62, .18], [h * .3, -.15]]) {   // straight strands
      const s = cyl(g, .009, .009, z1 - z0, wireM, x + dx, y, (z0 + z1) / 2, 4);
      s.rotation.x = Math.PI / 2; s.castShadow = false;
    }
    return g;
  }
  wireRun(-1.75, -9.5, -1.9); wireRun(1.75, -9.5, -1.9);
  wireRun(-1.95, 2.2, 5.5, .62); wireRun(1.95, 2.2, 5.5, .62);
  wireRun(-5.6, -10, -3, .7); wireRun(5.6, -10, -3, .7);

  // ================= one trench (side -1 British, +1 German) =================
  const bagMs = [mat(0x8a764f), mat(0x79663f), mat(0x99865c), mat(0x6d5b3a)];
  const bagGeo = new THREE.CapsuleGeometry(.165, .34, 4, 9);
  function trench(side) {
    const g = new THREE.Group(); SET.add(g);
    const px = side * 2.72;                                   // parapet line
    // pit floor + duckboards
    box(g, 1.75, .1, 11.5, mat(0x3a2c1e), side * 3.5, -.34, -3.6);
    for (let z = -9; z < 1.6; z += .52) {
      const p = box(g, 1.05, .055, .4, (Math.round(z * 2) % 2) ? woodM : wood2, side * 3.5, -.26, z);
      p.rotation.y = (rnd() - .5) * .05;
    }
    for (const dx of [-.42, .42]) box(g, .09, .07, 11, wood2, side * 3.5 + dx, -.31, -3.6);
    // earth core under the sandbags, revetted inner face (planks + stakes)
    box(g, .78, 1.25, 11.5, mud2, px, .28, -3.6);
    for (let z = -9.1; z < 1.8; z += .46) {
      const p = box(g, .07, 1.18, .4, (Math.round(z * 2) % 2) ? woodM : wood2, px + side * .43, .3, z);
      p.rotation.x = (rnd() - .5) * .04;
    }
    // sandbag parapet: four staggered courses, frost on the top course
    for (let row = 0; row < 4; row++) {
      const y = .18 + row * .29;
      for (let z = -9.2 + (row % 2) * .31; z < 1.9; z += .63) {
        const b = put(g, new THREE.Mesh(bagGeo, bagMs[Math.floor(rnd() * 4)]),
          px - side * .1 + (rnd() - .5) * .07, y, z);
        b.rotation.set(Math.PI / 2, 0, (rnd() - .5) * .14);
        b.scale.set(1.25, 1, .82);
        if (row === 3 && rnd() > .35) {
          const s = sph(g, .17, snowM, px - side * .1, y + .13, z, 8, 6);
          s.scale.set(1.2, .3, 1.7); s.castShadow = false;
        }
      }
    }
    // back wall with its own bags, a dugout mouth, crates and a brazier
    box(g, .7, 1.7, 11.5, mud2, side * 4.55, .5, -3.6);
    for (let z = -9.2; z < 1.9; z += .63) {
      const b = put(g, new THREE.Mesh(bagGeo, bagMs[Math.floor(rnd() * 4)]), side * 4.5, 1.42, z);
      b.rotation.set(Math.PI / 2, 0, (rnd() - .5) * .12); b.scale.set(1.25, 1, .82);
      const s = sph(g, .16, snowM, side * 4.5, 1.56, z, 8, 6); s.scale.set(1.2, .28, 1.6); s.castShadow = false;
    }
    const dz = side < 0 ? -3.4 : -2.2;
    box(g, .16, 1.25, 1.05, mat(0x17110b), side * 4.16, .32, dz);            // dugout dark
    for (const s of [1, -1]) box(g, .13, 1.35, .13, wood2, side * 4.1, .36, dz + s * .58);
    box(g, .15, .15, 1.35, wood2, side * 4.1, 1.06, dz);
    const blanket = box(g, .05, 1.0, .55, mat(side < 0 ? 0x5c5140 : 0x4c5548), side * 4.06, .42, dz + .26);
    blanket.rotation.x = .06;
    for (let i = 0; i < 7; i++) {                                            // crates, tins, ammunition boxes
      const z = -7.5 + i * 1.45 + (rnd() - .5) * .4;
      if (Math.abs(z - dz) < .9) continue;
      const c = box(g, .52, .36, .66, i % 2 ? woodM : mat(0x55603f), side * 4.05, -.08, z);
      c.rotation.y = (rnd() - .5) * .25;
      box(g, .56, .07, .1, wood2, side * 4.05, .1, z);
      if (i % 2) cyl(g, .11, .11, .3, mat(0x7d8288, { metalness: .55, roughness: .4 }), side * 3.95, .28, z + .15, 12);
    }
    // fire step + ladders the men climb out on
    box(g, .55, .42, 11.5, mudM, px + side * .62, -.12, -3.6);
    const ladders = [];
    for (const lz of [.2, -2.6, -5.4]) {
      const lg = new THREE.Group(); lg.position.set(px + side * .52, -.28, lz);
      lg.rotation.z = side * .3; g.add(lg);
      for (const s of [1, -1]) box(lg, .075, 1.95, .075, woodM, 0, .95, s * .27);
      for (let i = 0; i < 6; i++) {
        const r = cyl(lg, .032, .032, .58, wood2, 0, .22 + i * .31, 0, 7);
        r.rotation.x = Math.PI / 2;
      }
      ladders.push(lg);
    }
    // rifles resting against the parapet, helmets/caps and kit on the step
    for (let i = 0; i < 5; i++) {
      const z = -6.4 + i * 1.7, rg = new THREE.Group();
      rg.position.set(px + side * .55, -.2, z); rg.rotation.z = side * .34; rg.rotation.y = (rnd() - .5) * .3; g.add(rg);
      box(rg, .07, 1.05, .11, mat(0x5a3d24), 0, .5, 0);
      cyl(rg, .02, .02, .62, wireM, 0, 1.2, 0, 6);
      box(rg, .1, .3, .13, mat(0x4a3018), side * .05, .12, 0);
    }
    // periscope + a sign board, so each trench reads as a lived-in place
    const pz = side < 0 ? -1.5 : -4.2;
    cyl(g, .028, .028, 1.5, wireM, px + side * .3, .9, pz, 7);
    box(g, .3, .17, .1, darkM, px + side * .16, 1.68, pz);
    const c = document.createElement('canvas'); c.width = 256; c.height = 96;
    const q = c.getContext('2d');
    q.fillStyle = '#6b5233'; q.fillRect(0, 0, 256, 96);
    q.strokeStyle = '#3c2c18'; q.lineWidth = 8; q.strokeRect(4, 4, 248, 88);
    q.fillStyle = '#efe3c8'; q.textAlign = 'center'; q.font = '900 44px Georgia, serif';
    q.fillText(side < 0 ? 'FRONT LINE' : 'GRABEN', 128, 62);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const board = put(g, new THREE.Mesh(new THREE.PlaneGeometry(1.05, .39),
      new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: .9 })), side * 4.12, 1.18, .9);
    board.rotation.y = side < 0 ? Math.PI / 2.6 : -Math.PI / 2.6;
    return g;
  }
  trench(-1); trench(1);

  // ================= candles + small Christmas trees =================
  const candleLight = new THREE.PointLight(0xffb45e, 0, 13, 1.7); ctx.scene.add(candleLight);
  const fillLight = new THREE.DirectionalLight(0xbcd2ff, .85); fillLight.position.set(5, 9, 12); ctx.scene.add(fillLight);
  const candles = [];
  function candle(x, y, z, s = 1) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); SET.add(g);
    cyl(g, .075, .09, .05, mat(0x3a3d44, { metalness: .6, roughness: .4 }), 0, .02, 0, 12);   // tin holder
    cyl(g, .042, .047, .3, mat(0xf2e6cc), 0, .19, 0, 12);                                    // wax
    const drip = sph(g, .05, mat(0xe8dcc0), .03, .3, .02, 8, 6); drip.scale.set(.6, 1.5, .6);
    const flame = put(g, new THREE.Mesh(new THREE.ConeGeometry(.052, .22, 10),
      basic(0xffc23e, { transparent: true, opacity: .97, depthWrite: false })), 0, .45, 0, false);
    const core = sph(g, .034, basic(0xfff3c0, { depthWrite: false }), 0, .4, 0, 8, 6); core.castShadow = false;
    const glow = put(g, new THREE.Mesh(new THREE.CircleGeometry(.27, 20),
      basic(0xffa63e, { transparent: true, opacity: .16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })), 0, .44, 0, false);
    glow.receiveShadow = false;
    g.userData = { flame, core, glow, ph: rnd() * 9, lit: 0 };
    candles.push(g); return g;
  }
  // German parapet candles (the story's candles), a few British ones later
  const gerCandles = [.9, .15, -.7, -1.6, -2.5, -3.5, -4.6, -5.8].map((z, i) => candle(2.66, 1.22, z, i < 3 ? 1.05 : .9));
  const briCandles = [.4, -1.2, -3.0, -4.8].map(z => candle(-2.66, 1.22, z, .95));
  function setCandles(t, list, k) {
    list.forEach((g, i) => {
      const lit = clamp01(k * (list.length + 1) - i);
      g.visible = lit > 0; if (!g.visible) return;
      const f = .86 + Math.sin(t * 13 + g.userData.ph) * .14 + Math.sin(t * 27 + i * 2) * .07;
      g.userData.flame.scale.set(lit * (2 - f) * .9, lit * f, lit);
      g.userData.flame.rotation.z = Math.sin(t * 7 + g.userData.ph) * .16;
      g.userData.core.scale.setScalar(lit);
      g.userData.glow.scale.setScalar(lit * (.9 + f * .25));
      g.userData.glow.lookAt(ctx.camera.position);
    });
  }
  const trees = [];
  function christmasTree(x, z, s = 1) {
    const g = new THREE.Group(); g.position.set(x, 1.0, z); SET.add(g);
    cyl(g, .035, .06, .5, wood2, 0, .1, 0, 7);
    box(g, .5, .07, .09, woodM, 0, -.12, 0); box(g, .09, .07, .5, woodM, 0, -.12, 0);
    const pineA = mat(0x1b3c29, { flatShading: true }), pineB = mat(0x244c34, { flatShading: true });
    const lights = [];
    for (let i = 0; i < 4; i++) {
      const u = i / 4, r = .62 - u * .4, y = .42 + u * 1.05;
      const c = put(g, new THREE.Mesh(new THREE.ConeGeometry(r, .72, 11), i % 2 ? pineA : pineB), 0, y, 0);
      c.rotation.y = i * .8;
      const cap = put(g, new THREE.Mesh(new THREE.ConeGeometry(r * .55, .13, 11), snowM), 0, y + .26, 0);
      cap.castShadow = false;
      for (let j = 0; j < 6; j++) {                        // candle dots + paper ornaments
        const a = j / 6 * Math.PI * 2 + i * .7;
        const d = sph(g, .045, basic(j % 3 ? 0xffc95e : 0xd8d2c2, { depthWrite: false }),
          Math.cos(a) * r * .86, y - .08 + (j % 2) * .12, Math.sin(a) * r * .86, 8, 6);
        d.castShadow = false; lights.push(d);
      }
    }
    const star = put(g, new THREE.Mesh(new THREE.OctahedronGeometry(.13), basic(0xffd97a)), 0, 1.78, 0, false);
    star.scale.y = 1.5;
    const glow = put(g, new THREE.Mesh(new THREE.CircleGeometry(.85, 22),
      basic(0xffb45e, { transparent: true, opacity: .03, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })), 0, .9, 0, false);
    glow.receiveShadow = false;
    g.userData = { x, z, s, lights, glow, star };
    trees.push(g); return g;
  }
  christmasTree(2.72, -.25, 1.18); christmasTree(2.72, -3.1, 1.0); christmasTree(2.72, -5.9, .92);
  function setTrees(t, k, lift = 0) {
    trees.forEach((g, i) => {
      const u = clamp01(k * 1.6 - i * .3);
      g.visible = u > 0; if (!g.visible) return;
      const e = ss(u);
      g.position.set(g.userData.x, lerp(.05, 1.06, e) + lift, g.userData.z);
      g.scale.setScalar(g.userData.s * (.72 + e * .28));
      g.rotation.z = Math.sin(t * 2.2 + i * 2) * .022 * e + (1 - e) * .12;
      g.userData.glow.lookAt(ctx.camera.position);
      g.userData.star.rotation.y = t * .8;
      g.userData.lights.forEach((d, j) => d.scale.setScalar(.8 + Math.sin(t * 9 + j * 1.7 + i) * .35));
    });
  }

  // ================= snow, breath, flares, distant flashes =================
  let snowPts, snowBase;
  {
    const n = 620; snowBase = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { snowBase[i * 3] = -13 + rnd() * 26; snowBase[i * 3 + 1] = rnd() * 11; snowBase[i * 3 + 2] = -12 + rnd() * 14.5; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(snowBase.slice(), 3));
    snowPts = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: .062, map: dotTex, transparent: true, opacity: .82, depthWrite: false }));
    SET.add(snowPts);
  }
  function snowfall(t, k = 1) {
    snowPts.visible = k > 0; if (!k) return;
    const pos = snowPts.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      pos.setX(i, snowBase[i * 3] + Math.sin(t * .8 + i * 1.3) * .45 + ((t * .35) % 3));
      pos.setY(i, ((snowBase[i * 3 + 1] - t * .95) % 11 + 11) % 11);
    }
    pos.needsUpdate = true; snowPts.material.opacity = .92 * k;
  }
  const breaths = [];
  for (let i = 0; i < 14; i++) {
    const m = sph(SET, .13, basic(0xe8f1fb, { transparent: true, opacity: .5, depthWrite: false }), 0, -50, 0, 9, 7);
    m.castShadow = false; breaths.push(m);
  }
  function breath(t, spots) {
    breaths.forEach((m, i) => {
      if (!spots.length || i >= spots.length * 2) { m.visible = false; return; }
      const sp = spots[i % spots.length], ph = ((t * .42 + i * .37) % 1);
      m.visible = ph < .8;
      m.position.set(sp[0] + sp[3] * ph * .55, sp[1] + ph * .22, sp[2] + .18 + ph * .15);
      m.scale.set(.6 + ph * 1.5, .5 + ph, .6 + ph);
      m.material.opacity = .26 * (1 - ph / .8);
    });
  }
  const flare = new THREE.Group(); ctx.scene.add(flare);
  const flareLight = new THREE.PointLight(0xffe2b0, 0, 30, 1.4); ctx.scene.add(flareLight);
  {
    const core = sph(flare, .13, basic(0xfff6da), 0, 0, 0, 10, 8); core.castShadow = false;
    const glow = put(flare, new THREE.Mesh(new THREE.CircleGeometry(.52, 24),
      basic(0xffd9a0, { transparent: true, opacity: .07, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })), 0, 0, 0, false);
    glow.receiveShadow = false; flare.userData = { glow };
    for (let i = 0; i < 10; i++) {
      const s = sph(flare, .035, basic(0xffc46b, { depthWrite: false }), (rnd() - .5) * .5, -rnd() * .9, (rnd() - .5) * .3, 6, 5);
      s.castShadow = false;
    }
  }
  function setFlare(t, u, x0 = -5, x1 = 4, z = -8) {
    flare.visible = u > 0 && u < 1;
    flareLight.intensity = flare.visible ? 70 * Math.sin(Math.PI * clamp01(u)) : 0;
    if (!flare.visible) return;
    flare.position.set(lerp(x0, x1, u), 3.2 + Math.sin(Math.PI * u) * 5.4 - u * 1.2, z);
    flare.userData.glow.lookAt(ctx.camera.position);
    flareLight.position.copy(flare.position);
  }
  const flashes = [];
  for (let i = 0; i < 12; i++) {
    const g = new THREE.Group(); SET.add(g);
    const core = sph(g, .16, basic(0xffe9b0, { depthWrite: false }), 0, 0, 0, 8, 6); core.castShadow = false;
    for (let j = 0; j < 4; j++) {
      const s = box(g, .85, .07, .07, basic(0xffb03a, { transparent: true, opacity: .9, depthWrite: false }), 0, 0, 0);
      s.rotation.z = j * Math.PI / 4 + .3; s.castShadow = false;
    }
    const glow = put(g, new THREE.Mesh(new THREE.CircleGeometry(.5, 18),
      basic(0xff9a3e, { transparent: true, opacity: .14, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })), 0, 0, 0, false);
    glow.receiveShadow = false; g.userData = { glow, ph: rnd() };
    flashes.push(g);
  }
  function setFlashes(t, spots, k = 1) {
    flashes.forEach((g, i) => {
      if (!spots.length || i >= spots.length) { g.visible = false; return; }
      const ph = ((t * 1.7 + g.userData.ph * 3.1) % 1);
      g.visible = k > 0 && ph < .34 * k + .03;
      if (!g.visible) return;
      g.position.set(...spots[i]);
      g.scale.setScalar((1.3 - ph * 1.6) * (spots[i][3] || 1));
      g.userData.glow.lookAt(ctx.camera.position);
    });
  }

  // ================= carol: travelling sound rings + notes =================
  const noteTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 160;
    const g = c.getContext('2d');
    g.font = '900 132px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.strokeStyle = 'rgba(40,24,4,.9)'; g.lineWidth = 12; g.strokeText('♪', 80, 86);
    g.fillStyle = '#ffd97a'; g.fillText('♪', 80, 86);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; return tex;
  })();
  const notes = [], rings = [];
  for (let i = 0; i < 12; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: noteTex, transparent: true, depthWrite: false }));
    s.scale.setScalar(.62); ctx.scene.add(s); notes.push(s);
  }
  for (let i = 0; i < 10; i++) {
    const r = put(ctx.scene, new THREE.Mesh(new THREE.TorusGeometry(.5, .028, 6, 30),
      basic(0xffd97a, { transparent: true, opacity: .8, depthWrite: false })), 0, -50, 0, false);
    r.castShadow = false; rings.push(r);
  }
  // dir +1 = German to British is handled by the caller through x0/x1
  function carol(t, t0, t1, x0, x1, z = -.2, col = 0xffd97a) {
    const span = Math.max(.2, t1 - t0);
    notes.forEach((s, i) => {
      const u = clamp01((t - t0 - i * .16) / (span * .82));
      s.visible = t >= t0 + i * .16 && u < 1;
      if (!s.visible) return;
      const e = u * u * (3 - 2 * u);
      s.position.set(lerp(x0, x1, e), 1.85 + Math.sin(Math.PI * u) * 1.05 + Math.sin(t * 5 + i * 2) * .13 + (i % 3) * .22,
        z + Math.sin(i * 2.4) * .75);
      s.scale.setScalar(.5 + Math.sin(Math.PI * u) * .34);
      s.material.opacity = Math.min(1, u * 6) * (1 - clamp01((u - .86) / .14));
      s.material.rotation = Math.sin(t * 3 + i) * .22;
    });
    rings.forEach((r, i) => {
      const ph = ((t - t0) * .75 + i / rings.length) % 1;
      r.visible = t >= t0 && t <= t1 + .2;
      if (!r.visible) return;
      r.position.set(lerp(x0, x1, ph), 1.8 + Math.sin(Math.PI * ph) * .8, z);
      r.rotation.y = Math.PI / 2;
      r.scale.setScalar(.45 + ph * 1.5);
      r.material.color.setHex(col);
      r.material.opacity = .75 * Math.sin(Math.PI * clamp01(ph));
    });
  }
  const hideCarol = () => { notes.forEach(s => s.visible = false); rings.forEach(r => r.visible = false); };

  // ================= props: loaf, tin, parcel, leather football =================
  const parcel = new THREE.Group(); ctx.scene.add(parcel);
  {
    const loaf = put(parcel, new THREE.Mesh(new THREE.CapsuleGeometry(.13, .3, 5, 11), mat(0xc98d4e)), 0, .1, 0);
    loaf.rotation.z = Math.PI / 2; loaf.scale.set(1, 1, .82);
    for (let i = 0; i < 4; i++) {
      const s = box(parcel, .035, .03, .15, mat(0xe8c48c), -.16 + i * .11, .225, 0); s.rotation.y = .5;
    }
    box(parcel, .62, .05, .4, mat(0xd9c9a4), 0, -.05, 0);                       // paper wrapping
    box(parcel, .64, .09, .07, mat(0x7a3a34), 0, .02, 0);                       // string
    box(parcel, .07, .09, .42, mat(0x7a3a34), 0, .02, 0);
    cyl(parcel, .09, .09, .16, mat(0x9aa0a8, { metalness: .65, roughness: .32 }), .24, .12, .16, 14);
    cyl(parcel, .092, .092, .09, mat(0x8a3430), .24, .12, .16, 14);
  }
  const tin = new THREE.Group(); ctx.scene.add(tin);
  {
    cyl(tin, .13, .13, .2, mat(0xa8adb5, { metalness: .7, roughness: .3 }), 0, 0, 0, 16);
    cyl(tin, .133, .133, .12, mat(0x3e5a4a), 0, 0, 0, 16);
    box(tin, .3, .05, .2, mat(0x4a2e1c), .05, .16, .05).rotation.y = .4;        // chocolate
    for (let i = 0; i < 4; i++) box(tin, .055, .035, .16, mat(0x5e3b24), -.06 + i * .075, .2, .05);
    const badge = put(tin, new THREE.Mesh(new THREE.CircleGeometry(.075, 16),
      mat(0xc9a24a, { metalness: .8, roughness: .28, side: THREE.DoubleSide })), -.16, .1, .12, false);
    badge.rotation.y = .4;
  }
  const ball = new THREE.Group(); ctx.scene.add(ball);
  {
    sph(ball, .27, mat(0x6e4526, { roughness: .8 }), 0, 0, 0, 20, 14);
    for (const [rx, ry] of [[0, 0], [Math.PI / 2, 0], [0, Math.PI / 2], [.7, .7], [-.7, 1.2]]) {
      const s = put(ball, new THREE.Mesh(new THREE.TorusGeometry(.271, .013, 5, 26), mat(0x4e3018)), 0, 0, 0);
      s.rotation.set(rx, ry, 0); s.castShadow = false;
    }
    for (let i = 0; i < 8; i++) {                                                // laces
      const a = i / 8 * Math.PI;
      const s = box(ball, .09, .018, .018, mat(0xe4d3ae), Math.cos(a) * .1, .225, Math.sin(a) * .05);
      s.rotation.y = -a; s.castShadow = false;
    }
    const sn = sph(ball, .12, snowM, -.08, .17, .1, 9, 7); sn.scale.set(1.2, .4, 1); sn.castShadow = false;
  }
  const gloveB = sph(ctx.scene, .115, mat(0x5a4030), 0, -50, 0, 12, 9);
  const gloveG = sph(ctx.scene, .115, mat(0x3f4440), 0, -50, 0, 12, 9);

  // simple distant men for the wide "about 100,000" pullback
  const crowd = new THREE.Group(); ctx.scene.add(crowd);
  const crowdMen = [];
  {
    const khaki = mat(0x8a7448), grey = mat(0x5d665c), skin = mat(0xf0e2d2);
    for (let i = 0; i < 46; i++) {
      const side = i % 2 ? 1 : -1, g = new THREE.Group(); crowd.add(g);
      const body = put(g, new THREE.Mesh(new THREE.CapsuleGeometry(.21, .62, 4, 9), side < 0 ? khaki : grey), 0, .92, 0);
      body.scale.set(1, 1, .8);
      sph(g, .165, skin, 0, 1.62, 0, 10, 8);
      if (side < 0) { const c = cyl(g, .17, .18, .13, mat(0x74603a), 0, 1.78, 0, 10); c.scale.z = .9; }
      else {
        const h = sph(g, .18, mat(0x4e574f), 0, 1.72, 0, 10, 8); h.scale.y = .82;
        put(g, new THREE.Mesh(new THREE.ConeGeometry(.035, .2, 7), mat(0x8f959c, { metalness: .7, roughness: .3 })), 0, 1.95, 0);
      }
      for (const s of [1, -1]) {
        const a = cyl(g, .05, .045, .62, side < 0 ? khaki : grey, s * .26, 1.02, .05, 6);
        a.rotation.z = s * .35;
        cyl(g, .065, .055, .62, mat(0x3c3428), s * .11, .3, 0, 6);
      }
      const row = Math.floor(i / 2);
      g.userData = { side, z: -1.7 - (row % 9) * .95 - rnd() * .5, x: side * (.35 + rnd() * 1.25) + ((row % 3) - 1) * .35, ph: rnd() * 9 };
      crowdMen.push(g);
    }
  }
  function setCrowd(t, k, home = 0) {
    crowd.visible = k > 0; if (!crowd.visible) return;
    crowdMen.forEach(g => {
      const u = g.userData, e = ss(clamp01(k * 1.3 - Math.abs(u.z) * .03));
      const x = lerp(lerp(u.side * 3.3, u.x, e), u.side * 3.3, home);
      g.position.set(x, home > .6 ? .02 : Math.abs(Math.sin(t * 4.4 + u.ph)) * .035 * (1 - e), u.z);
      g.rotation.y = u.side < 0 ? .8 : -.8;
      g.rotation.z = Math.sin(t * 2 + u.ph) * .03;
    });
  }

  // ================= cast: British khaki caps vs German grey-green spiked helmets =================
  function coat(o) {
    return B => {
      B.band(0, 1, o.coat);
      B.band(0, .16, o.legs);                                                    // trousers below the greatcoat
      B.vline(0, .14, .92, .011, 'rgba(0,0,0,.42)');
      B.vline(Math.PI, .1, .88, .007, 'rgba(0,0,0,.3)');
      for (const s of [-1, 1]) B.vline(s * .66, .08, .5, .007, 'rgba(0,0,0,.24)');
      // webbing / cross strap, big enough to read at trench distance
      B.poly([[-.62, .9], [-.42, .92], [.55, .44], [.38, .4]], o.strap, 'rgba(20,16,10,.65)', .006);
      if (o.webbing) B.poly([[.62, .9], [.42, .92], [-.55, .44], [-.38, .4]], o.strap, 'rgba(20,16,10,.5)', .005);
      for (const v of [.82, .7, .58, .3]) for (const s of [-1, 1])
        B.spot(s * .15, v, c => { c.beginPath(); c.arc(0, 0, .021, 0, Math.PI * 2); c.fillStyle = o.buttons; c.fill();
          c.lineWidth = .006; c.strokeStyle = 'rgba(15,12,8,.8)'; c.stroke(); });
      for (const s of [-1, 1]) {                                                 // patch pockets + flaps
        B.poly([[s * .3, .34], [s * .72, .34], [s * .72, .17], [s * .3, .17]], o.dark, 'rgba(15,12,8,.55)', .006);
        B.poly([[s * .28, .39], [s * .74, .39], [s * .74, .32], [s * .28, .32]], o.coat, 'rgba(15,12,8,.6)', .006);
        B.poly([[s * .34, .78], [s * .68, .78], [s * .68, .66], [s * .34, .66]], o.dark, 'rgba(15,12,8,.45)', .005);
      }
      B.band(.415, .485, o.belt);                                                // belt + buckle + pouches
      B.spot(0, .45, c => { c.fillStyle = o.buttons; c.fillRect(-.05, -.032, .1, .064);
        c.lineWidth = .008; c.strokeStyle = 'rgba(15,12,8,.85)'; c.strokeRect(-.05, -.032, .1, .064); });
      for (const s of [-1, 1]) B.poly([[s * .2, .47], [s * .52, .47], [s * .52, .34], [s * .2, .34]], o.pouch, 'rgba(15,12,8,.6)', .006);
      B.band(.9, 1, o.dark);                                                     // stand collar
      B.band(.855, .915, o.scarf);                                               // winter scarf
      B.poly([[.12, .9], [.34, .88], [.3, .68], [.14, .7]], o.scarf, 'rgba(15,12,8,.45)', .005);
      for (let i = 0; i < 9; i++)                                                // frozen mud on the skirt
        B.spot(-1.1 + i * .28, .1 + (i % 3) * .05, c => { c.beginPath(); c.ellipse(0, 0, .05, .026, i, 0, Math.PI * 2);
          c.fillStyle = i % 2 ? 'rgba(58,42,26,.55)' : 'rgba(226,236,248,.5)'; c.fill(); });
    };
  }
  const britHat = { e0: .46, h: .34, r0: 1.04, r1: .9, dome: .55, col: '#7d683e', colD: '#524329', colL: '#a58c58',
    tilt: .06, k: .2, band: '#5d4c2c', bandH: .11,
    deco(c, A) {                                                                 // stiff peak + cap badge
      const b = A.C(A.e1 - .3), u0 = A.C(0), u1 = A.C(1), up = [u1[0] - u0[0], u1[1] - u0[1]];
      const fx = A.Hd.fx ?? 0;
      c.save(); c.beginPath();
      c.ellipse(b[0] + fx * A.R * .25, b[1] - up[1] * .02, A.R * .82, A.R * .17, A.ang, 0, Math.PI * 2);
      c.fillStyle = '#3e3119'; c.fill(); c.lineWidth = A.Hd.wOut * 1.4; c.strokeStyle = '#1d1722'; c.stroke();
      const q = A.C(A.e1 - .12);
      c.beginPath(); c.arc(q[0] + fx * A.R * .3, q[1], A.R * .13, 0, Math.PI * 2);
      c.fillStyle = '#c9a24a'; c.fill(); c.lineWidth = A.Hd.wOut; c.stroke(); c.restore();
    } };
  const gerHat = { e0: .42, h: .52, r0: 1.06, r1: .82, dome: .95, col: '#59634f', colD: '#39412f', colL: '#7d8871',
    tilt: .02, k: .2, brim: 1.13, brimCol: '#454f3c', band: '#39412f', bandH: .1,
    deco(c, A) {                                                                 // the 1914 spike, grey cloth cover
      const b = A.C(A.e1 + .18), u0 = A.C(0), u1 = A.C(1), up = [u1[0] - u0[0], u1[1] - u0[1]];
      const tip = [b[0] + up[0] * .62, b[1] + up[1] * .62], w = A.R * .15;
      c.save(); c.beginPath();
      c.ellipse(b[0], b[1], A.R * .3, A.R * .1, A.ang, 0, Math.PI * 2);
      c.fillStyle = '#8f959c'; c.fill(); c.lineWidth = A.Hd.wOut * 1.2; c.strokeStyle = '#1d1722'; c.stroke();
      c.beginPath();
      c.moveTo(b[0] - A.mj[0] * w, b[1] - A.mj[1] * w);
      c.lineTo(b[0] + A.mj[0] * w, b[1] + A.mj[1] * w);
      c.lineTo(tip[0], tip[1]); c.closePath();
      c.fillStyle = '#aab1ba'; c.fill(); c.stroke();
      c.beginPath(); c.arc(tip[0], tip[1], A.R * .055, 0, Math.PI * 2); c.fillStyle = '#c9ced6'; c.fill(); c.stroke();
      c.restore();
    } };
  const britCoat = coat({ coat: '#8a7448', dark: '#6b5836', legs: '#77643e', strap: '#b3a078', webbing: 1,
    buttons: '#c9a24a', belt: '#a8976e', pouch: '#9a875c', scarf: '#6e3a38' });
  const gerCoat = coat({ coat: '#5d665c', dark: '#454d44', legs: '#4e564e', strap: '#4a3826',
    buttons: '#b9bdc6', belt: '#3e2f20', pouch: '#4a3826', scarf: '#39424e' });
  function soldierDef(side, i) {
    const base = vary('soldier_fi', i + (side < 0 ? 2 : 9));
    return { ...base, name: (side < 0 ? 'brit' : 'ger') + i,
      base: side < 0 ? '#8a7448' : '#5d665c',
      hat: side < 0 ? britHat : gerHat, costume: side < 0 ? britCoat : gerCoat,
      hand: [side < 0 ? '#5a4030' : '#3f4440'],
      glove: side < 0 ? { col: '#5a4030', cuff: '#3e2c20', flare: .3 } : { col: '#3f4440', cuff: '#2b302c', flare: .3 },
      bodyW: 1.3 * (1 + ((i % 3) - 1) * .05) };
  }
  const BRIT = [0, 1, 2, 3, 4].map(i => ({ def: soldierDef(-1, i), side: -1, i }));
  const GER = [0, 1, 2, 3, 4].map(i => ({ def: soldierDef(1, i), side: 1, i }));
  [...BRIT, ...GER].forEach(m => m.fig = R6.make(ctx, m.def));
  const ALL = [...BRIT, ...GER];
  const E = (def, name, t, s) => R6.expr({ ...exOf(def, name, R6.EX), blink: R6.blink(t, s) });
  const SING = t => ({ open: .65, browA: 1, browY: .06, smile: .35, mopen: .45 + Math.sin(t * 7) * .35, mw: .15, teeth: 1 });
  const TRENCH_Z = [.2, -1.35, -2.85, -4.4, -6.0];

  function draw(m, H, expr, t) {
    m.fig.mesh.visible = true; m.fig.prox.visible = true;
    m.fig.draw({ ...H, E: E(m.def, expr, t, m.i + (m.side < 0 ? 3 : 11)) }, { t });
  }
  // a man in his trench: shivering, hands on the sandbags or rubbing for warmth
  function inTrench(m, t, o = {}) {
    const side = m.side, z = o.z ?? TRENCH_Z[m.i];
    const x = o.x ?? side * 3.38, y = o.y ?? .02;
    const shiver = Math.sin(t * 17 + m.i * 3) * .012;
    let H = R6.stand(m.fig.G, [x + shiver, y, z], o.yaw ?? (side < 0 ? .62 : 2.52), t, { seed: m.i + 3 });
    H.lean = o.lean ?? .17; H.roll = Math.sin(t * 15 + m.i * 2) * .02 + (o.roll || 0);
    if (o.crouch) H.crouch = o.crouch;
    if (o.hipY !== undefined) H.hipY = o.hipY;
    const rub = Math.sin(t * 9 + m.i * 2.4) * .09;
    H.hands = o.hands || (m.i % 2
      ? { L: { p: V(x - side * .42, y + 1.32, z + .3), kind: 'open' }, R: { p: V(x - side * .46, y + 1.3, z - .28), kind: 'open' } }
      : { L: { p: V(x - side * .3, y + 1.12 + rub, z + .34), kind: 'open', palm: V(0, 0, 1) },
          R: { p: V(x - side * .22, y + 1.06 - rub, z + .4), kind: 'open', palm: V(0, 0, 1) } });
    H.head = o.head || { yaw: side < 0 ? .35 : -.35, pitch: .06, tilt: Math.sin(t * 1.3 + m.i) * .05 };
    if (o.feet) H.feet = o.feet;
    draw(m, H, o.expr || { open: .48, browA: 1, browTilt: -.45, smile: -.35, mw: .11 }, t);
    return [x - side * .25, y + 1.78, z, -side];
  }
  function standAt(m, t, x, y, z, o = {}) {
    let H = R6.stand(m.fig.G, [x, y, z], o.yaw ?? (m.side < 0 ? .7 : 2.44), t, { seed: m.i + 3 });
    H.lean = o.lean ?? .07; H.roll = o.roll ?? Math.sin(t * 1.6 + m.i * 2) * .025;
    if (o.crouch) H.crouch = o.crouch;
    if (o.hipY !== undefined) H.hipY = o.hipY;
    if (o.twist) H.twist = o.twist;
    H.hands = o.hands || { L: { p: V(x - .38, y + .92, z + .22), kind: 'open' }, R: { p: V(x + .38, y + .92, z + .22), kind: 'open' } };
    H.head = o.head || { yaw: m.side < 0 ? .3 : -.3, pitch: .02, tilt: 0 };
    if (o.feet) H.feet = o.feet;
    draw(m, H, o.expr || 'calm', t);
    return H;
  }
  function walkTo(m, t, a, b, u, o = {}) {
    const D = Math.max(.01, Math.hypot(b[0] - a[0], b[2] - a[2]));
    const path = q => { const k = clamp01(q / D); return V(lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)); };
    let H = R6.walk(m.fig.G, path, clamp01(u) * D, { stride: o.stride ?? .72, lean: o.lean ?? .13, amp: o.amp ?? .9 });
    if (o.hands) H.hands = typeof o.hands === 'function' ? o.hands(path(clamp01(u) * D)) : o.hands;
    H.head = o.head || { yaw: 0, pitch: .08, tilt: 0 };
    draw(m, H, o.expr || 'calm', t);
    return path(clamp01(u) * D);
  }
  // climbing the ladder and over the parapet, in four readable stages
  function climbOut(m, t, u, z = .2) {
    const s = m.side;
    const keys = [ // [x, y, lean, crouch]
      [s * 3.38, .02, .2, .95], [s * 3.18, .36, .48, .88], [s * 2.86, .78, .55, .82],
      [s * 2.66, 1.12, .34, .86], [s * 2.28, .35, .3, .9], [s * 2.02, 0, .12, .97],
    ];
    const k = clamp01(u) * (keys.length - 1), i = Math.min(keys.length - 2, Math.floor(k)), f = ss(k - i);
    const x = lerp(keys[i][0], keys[i + 1][0], f), y = lerp(keys[i][1], keys[i + 1][1], f);
    const step = Math.sin(clamp01(u) * Math.PI * 6);
    const onTop = u > .58 && u < .8;
    standAt(m, t, x, y, z, {
      yaw: s < 0 ? .55 : 2.59, lean: lerp(keys[i][2], keys[i + 1][2], f),
      crouch: lerp(keys[i][3], keys[i + 1][3], f), expr: u > .82 ? { wide: .8, browA: 1, browTilt: -.6, browY: .08, smile: -.4, mw: .08 } : 'effort',
      hands: onTop
        ? { L: { p: V(x - .62, y + 1.5, z + .35), kind: 'open', palm: V(0, 0, 1) },
            R: { p: V(x + .62, y + 1.42, z + .35), kind: 'open', palm: V(0, 0, 1) } }
        : { L: { p: V(x - s * .44, y + 1.32 + Math.max(0, step) * .22, z + .3), kind: 'grip' },
            R: { p: V(x - s * .4, y + 1.2 + Math.max(0, -step) * .22, z - .24), kind: 'grip' } },
      feet: { L: { ank: V(x + s * .08, y + .08 + Math.max(0, step) * .3, z + .24), pitch: .5 },
              R: { ank: V(x - s * .05, y + .06 + Math.max(0, -step) * .3, z - .2), pitch: .5 } },
      head: { yaw: s < 0 ? .4 : -.4, pitch: u > .6 ? -.08 : .22, tilt: 0 },
    });
    return [x, y, z];
  }

  // ================= overlay text =================
  const ov = document.createElement('canvas'); ov.width = 1080; ov.height = 1920;
  ov.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:4;pointer-events:none';
  document.body.appendChild(ov);
  const og = ov.getContext('2d');
  function overlay(t) {
    og.setTransform(1, 0, 0, 1, 0, 0); og.globalAlpha = 1; og.clearRect(0, 0, 1080, 1920);
    const big = (txt, y, size, col = '#fff', alpha = 1) => {
      og.save(); og.globalAlpha = alpha; og.translate(540, y);
      og.font = `900 ${size}px Montserrat, sans-serif`; og.textAlign = 'center'; og.textBaseline = 'middle';
      og.lineJoin = 'round'; og.strokeStyle = 'rgba(5,8,16,.9)'; og.lineWidth = size / 7;
      og.strokeText(txt, 0, 0); og.fillStyle = col; og.fillText(txt, 0, 0); og.restore();
    };
    const G = '#ffd27a';
    if (t < L.T(6)) { big('100,000 ENEMIES', 205, 94, G); big('ONE CHRISTMAS', 330, 94); }
    else if (t < L.TLE(2)) { big('NO GENERAL', 225, 118); big('ORDERED IT', 360, 118, G); }
    else if (t < L.TLE(3)) { big('CHRISTMAS EVE', 235, 106, G); big('1914', 375, 140); }
    else if (t < L.TLE(4)) big(t < L.T(19) ? 'TWO ARMIES' : 'FROZEN MUD · WIRE', 290, t < L.T(19) ? 128 : 82);
    else if (t < L.TLE(5)) big('CANDLES', 290, 150, G);
    else if (t < L.TLE(6)) { big('CHRISTMAS', 230, 112, G); big('TREES', 360, 128); }
    else if (t < L.TLE(7)) big('A CAROL', 290, 148, G);
    else if (t < L.TLE(8)) big('THEY ANSWERED', 290, 100);
    else if (t < L.TLE(9)) { big('SHOUTED', 235, 122); big('THROUGH THE DARK', 365, 76, G); }
    else if (t < L.TLE(10)) big(t < L.T(60) ? 'DAYLIGHT' : 'ONE MAN', 290, 140, G);
    else if (t < L.TLE(11)) big('THEN ANOTHER', 290, 104);
    else if (t < L.TLE(12)) big('ENEMIES MET', 290, 116, G);
    else if (t < L.TLE(13)) big(t < L.T(77) ? 'A HANDSHAKE' : 'FOOD · SOUVENIRS', 285, t < L.T(77) ? 112 : 80, G);
    else if (t < L.TLE(14)) big('A FOOTBALL', 290, 118);
    else if (t < L.TLE(15)) { big('NOT THE', 230, 110); big('WHOLE FRONT', 365, 104); }
    else if (t < L.TLE(16)) { big('THE WAR', 230, 122, '#ffb3a7'); big('CONTINUED', 365, 110, '#ffb3a7'); }
    else if (t < L.TLE(17)) { big('ABOUT 100,000', 230, 102, G); big('MEN', 370, 128); }
    else if (t < L.TLE(18)) big('THEY RETURNED', 290, 100);
    else big('NEVER AGAIN', 320, 124, G, ss(seg(t, L.T(117), L.T(117) + .4)));
  }

  // [t0,t1,camA,camB,state,focus] — every camera travels: crane, dolly or push-in
  const SHOTS = [
    [0, L.TLE(2), [1.7, 4.1, 12.2, 0, 1.35, -1, 56], [.6, 3.2, 10.8, 0, 1.3, -.5, 56], 'moon', [0, 1.3, -1]],
    [L.TLE(2), L.TLE(3), [-.5, 2.1, 6.8, -2.7, 1.5, 0, 50], [-1.7, 3.1, 9.8, -.2, 1.5, -.8, 55], 'moon', [-1, 1.6, -1]],
    [L.TLE(3), L.TLE(4), [-.8, 1.9, 5.8, -3.1, 1.3, 0, 50], [.5, 4.4, 12.2, 0, 1.2, -1.2, 56], 'moon', [-1, 1.2, -1]],
    [L.TLE(4), L.TLE(5), [.2, 2.7, 6.6, 2.85, 1.4, -.2, 50], [1.0, 2.3, 5.4, 2.9, 1.45, 0, 48], 'moon', [2.8, 1.4, -.2]],
    [L.TLE(5), L.TLE(6), [-.4, 1.6, 7.2, 2.6, 1.7, -.4, 52], [.7, 3.0, 8.0, 2.4, 1.9, -.8, 52], 'moon', [2.6, 1.8, -.6]],
    [L.TLE(6), L.TLE(7), [2.4, 2.8, 9.6, 1.0, 1.7, -.4, 55], [-2.0, 2.6, 9.6, -1.0, 1.6, -.4, 55], 'moon', [0, 1.7, -.5]],
    [L.TLE(7), L.TLE(8), [-.1, 2.6, 6.4, -3.0, 1.4, 0, 50], [-.9, 2.2, 5.4, -3.05, 1.45, .1, 48], 'moon', [-3, 1.4, 0]],
    [L.TLE(8), L.TLE(9), [-.6, 3.8, 11.4, 0, 1.35, -.5, 56], [1.8, 3.0, 10.0, 0, 1.4, -.3, 55], 'moon', [0, 1.4, -.5]],
    [L.TLE(9), L.TLE(10), [.2, 1.5, 6.8, -2.6, 1.4, .1, 50], [-.5, 2.2, 5.9, -2.3, 1.5, .1, 50], 'dawn', [-2.4, 1.4, 0]],
    [L.TLE(10), L.TLE(12), [1.6, 2.9, 8.6, .2, 1.25, 0, 54], [.5, 2.3, 7.0, 0, 1.2, 0, 52], 'dawn', [0, 1.2, 0]],
    [L.TLE(12), L.TLE(13), [1.5, 2.0, 5.4, 0, 1.28, 0, 48], [1.0, 1.9, 4.7, 0, 1.28, 0, 47], 'day', [0, 1.25, 0]],
    [L.TLE(13), L.TLE(14), [-2.5, 2.5, 7.2, 0, 1.1, -.4, 54], [2.2, 2.4, 7.4, 0, 1.1, -.4, 54], 'day', [0, 1.1, -.3]],
    [L.TLE(14), L.TLE(16), [0, 2.6, 8.4, 0, 1.5, -2, 55], [.4, 5.0, 13.0, 0, 1.3, -3.5, 57], 'grey', [0, 1.3, -3]],
    [L.TLE(16), L.TLE(17), [0, 2.3, 7.4, 0, 1.2, -.2, 54], [1.0, 6.2, 14.0, 0, 1.0, -2.8, 57], 'day', [0, 1.1, -2]],
    [L.TLE(17), L.TLE(18), [2.4, 3.0, 9.4, 0, 1.25, -.4, 55], [-1.6, 3.6, 10.6, 0, 1.25, -.5, 56], 'dawn', [0, 1.2, -.5]],
    [L.TLE(18), L.DUR, [-.4, 3.6, 11.0, 0, 1.35, -.8, 56], [.7, 2.6, 8.6, .9, 1.5, -.3, 54], 'moon', [.8, 1.4, -.5]],
  ];
  const shotAt = t => { let s = SHOTS[0]; for (const q of SHOTS) if (t >= q[0]) s = q; return s; };
  const camAt = t => { const s = shotAt(t), u = ss(seg(t, s[0], s[1])); return s[2].map((a, i) => lerp(a, s[3][i], u)); };

  let curState = '';
  function update(ts, tc) {
    const t = tc, s = shotAt(t), idx = SHOTS.indexOf(s);
    place(ctx, camAt(ts));
    if (s[4] !== curState) { ctx.setState(s[4], false, true); curState = s[4]; ctx.setShadow({ cx: 0, cz: -3, half: 26, dist: 110 }); }
    overlay(t);
    SKY.visible = idx <= 7 || idx === 15;
    Object.entries(BACKS).forEach(([n, m]) => m.visible = n === s[4]);
    clouds.forEach((c, i) => {
      c.position.set(c.userData.x - ((t * .4 + i * 2.5) % 6), c.userData.y, c.userData.z);
      c.scale.setScalar(c.userData.s); c.visible = false;
    });
    ALL.forEach(m => { m.fig.mesh.visible = false; m.fig.prox.visible = false; });
    parcel.visible = tin.visible = ball.visible = gloveB.visible = gloveG.visible = false;
    hideCarol(); setFlashes(t, []); setFlare(t, 0); setCrowd(t, 0); breath(t, []);
    snowfall(t, idx >= 8 && idx <= 13 ? .55 : 1);
    candleLight.position.set(2.2, 2.1, .6); candleLight.intensity = 0;
    const spots = [];
    const trenchAll = (o = {}) => ALL.forEach(m => { const q = typeof o === 'function' ? o(m) : o; if (q !== false) spots.push(inTrench(m, t, q || {})); });
    const lit = (k = 1, brit = 0, treesK = 1) => {
      setCandles(t, gerCandles, k); setCandles(t, briCandles, brit); setTrees(t, treesK);
      candleLight.intensity = 13 * clamp01(k) + Math.sin(t * 11) * 2 * clamp01(k);
    };

    if (idx === 0) { // HOOK: the firing stops, candles already burning on the parapet
      lit(1, .5, 1);
      const rise = ss(seg(t, L.T(4), L.T(8)));
      trenchAll(m => ({ y: lerp(-.12, .02, rise), lean: lerp(.42, .16, rise),
        expr: rise > .6 ? 'surprise' : undefined,
        head: { yaw: m.side < 0 ? .4 : -.4, pitch: lerp(.3, -.05, rise), tilt: 0 } }));
      if (t < L.T(4) + .1) setFlashes(t, [
        [-2.55, 1.35, .2, 1], [2.55, 1.35, -1.2, 1], [-2.55, 1.3, -2.8, .9],
        [2.55, 1.32, -4.2, .9], [-2.55, 1.3, -5.6, .8], [2.55, 1.3, -6.8, .8]], 1);
      setFlare(t, seg(t, .2, 3.2), -6, 5, -9);
    } else if (idx === 1) { // Christmas Eve, 1914: moon, a flare, breath in the cold
      lit(0, 0, 0);
      trenchAll(m => m.i === 0 && m.side < 0
        ? { lean: .05, head: { yaw: .2, pitch: -.42, tilt: .08 }, expr: 'calm' } : {});
      setFlare(t, seg(t, L.TLE(2) + .1, L.TLE(3)), -7, 6, -8);
    } else if (idx === 2) { // two armies: crane out of the British trench to the whole frozen gap
      lit(0, 0, 0);
      const look = ss(seg(t, L.T(18), L.T(23)));
      trenchAll(m => ({ lean: .2 + Math.sin(t * 3 + m.i) * .03,
        head: { yaw: (m.side < 0 ? .45 : -.45) + Math.sin(t * .9 + m.i * 2) * .18, pitch: .1 - look * .12, tilt: 0 } }));
      setFlare(t, seg(t, L.T(19), L.TLE(4) + .4), 6, -6, -10);
    } else if (idx === 3) { // candles appeared on German parapets, one after another
      const k = seg(t, L.T(25), L.TLE(5) - .1);
      lit(Math.max(.12, k), 0, 0);
      GER.forEach(m => {
        if (m.i === 0) { // he sets the nearest candle on the sandbags and shields the flame
          const u = ss(seg(t, L.T(24), L.T(28)));
          spots.push(inTrench(m, t, { lean: .38, expr: 'calm',
            hands: { L: { p: V(lerp(3.1, 2.72, u), lerp(.85, 1.32, u), .48), kind: 'grip' },
                     R: { p: V(lerp(3.2, 2.9, u), lerp(.8, 1.52, u), .02), kind: 'open', palm: V(0, 0, 1) } },
            head: { yaw: -.3, pitch: .18, tilt: 0 } }));
        } else if (m.i === 1) spots.push(inTrench(m, t, { lean: .34, expr: 'calm',
          hands: { L: { p: V(2.78, 1.3, -1.05), kind: 'grip' }, R: { p: V(2.98, 1.48, -1.55), kind: 'open' } } }));
        else spots.push(inTrench(m, t, { expr: 'calm' }));
      });
      BRIT.forEach(m => spots.push(inTrench(m, t, { lean: .26, expr: k > .4 ? 'surprise' : undefined,
        head: { yaw: .5, pitch: -.04, tilt: 0 } })));
    } else if (idx === 4) { // small Christmas trees rose above the trenches
      const k = seg(t, L.T(30), L.T(36) + .2);
      lit(1, 0, Math.max(.05, k));
      GER.forEach(m => {
        if (m.i === 0 || m.i === 2) { // two men lift and steady a tree
          const z = m.i === 0 ? .2 : -2.85, e = ss(clamp01(k * 1.2 - (m.i ? .25 : 0)));
          spots.push(inTrench(m, t, { lean: .3, expr: 'effort',
            hands: { L: { p: V(2.82, lerp(.55, 1.45, e), z + .3), kind: 'grip' },
                     R: { p: V(2.95, lerp(.45, 1.28, e), z - .3), kind: 'grip' } },
            head: { yaw: -.25, pitch: lerp(.25, -.3, e), tilt: 0 } }));
        } else spots.push(inTrench(m, t, { expr: 'calm', head: { yaw: -.3, pitch: -.18, tilt: 0 } }));
      });
      BRIT.forEach(m => spots.push(inTrench(m, t, { lean: .3, expr: 'surprise',
        hands: m.i === 0 ? { L: { p: V(-2.85, 1.05, .55), kind: 'open' }, R: { p: V(-2.7, 1.55, -.05), kind: 'point' } } : undefined,
        head: { yaw: .5, pitch: -.14, tilt: 0 } })));
    } else if (idx === 5) { // a carol crossed no man's land
      lit(1, 0, 1);
      GER.forEach(m => spots.push(inTrench(m, t, { lean: .1, expr: SING(t + m.i),
        hands: { L: { p: V(3.0, 1.15 + Math.sin(t * 3.5 + m.i) * .07, TRENCH_Z[m.i] + .34), kind: 'open', palm: V(0, 0, 1) },
                 R: { p: V(2.95, 1.02, TRENCH_Z[m.i] - .3), kind: 'open' } },
        head: { yaw: -.4, pitch: -.2, tilt: Math.sin(t * 3.5 + m.i) * .07 } })));
      BRIT.forEach(m => spots.push(inTrench(m, t, { lean: .3, expr: 'surprise',
        head: { yaw: .55, pitch: -.1, tilt: .12 } })));
      carol(t, L.T(37) + .05, L.TLE(7), 2.7, -2.7, -.2);
    } else if (idx === 6) { // the British answered with a carol of their own
      lit(1, .65, 1);
      BRIT.forEach(m => spots.push(inTrench(m, t, { lean: .08, expr: SING(t + m.i * 1.3),
        hands: { L: { p: V(-3.0, 1.18 + Math.sin(t * 3.8 + m.i) * .08, TRENCH_Z[m.i] + .34), kind: 'open', palm: V(0, 0, 1) },
                 R: { p: V(-2.92, 1.35 + Math.cos(t * 3.8 + m.i) * .07, TRENCH_Z[m.i] - .26), kind: 'open', palm: V(0, 0, 1) } },
        head: { yaw: .42, pitch: -.22, tilt: Math.sin(t * 3.8 + m.i) * .07 } })));
      GER.forEach(m => spots.push(inTrench(m, t, { expr: 'calm', head: { yaw: -.5, pitch: -.08, tilt: .1 } })));
      carol(t, L.T(45), L.TLE(8), -2.7, 2.7, -.1, 0xbfe0ff);
    } else if (idx === 7) { // messages were shouted through the dark
      lit(1, .65, 1);
      const back = t > (L.T(52) + L.TLE(9)) / 2;
      ALL.forEach(m => {
        const hero = m.i === 0, shouting = hero && ((m.side < 0) !== back);
        spots.push(inTrench(m, t, shouting
          ? { lean: .34, expr: 'yell',
              hands: { L: { p: V(m.side * 3.12, 1.52, .48), kind: 'open', palm: V(0, 0, 1) },
                       R: { p: V(m.side * 3.12, 1.5, -.02), kind: 'open', palm: V(0, 0, 1) } },
              head: { yaw: m.side < 0 ? .5 : -.5, pitch: -.12, tilt: 0 } }
          : hero
            ? { lean: .22, expr: 'surprise',
                hands: { L: { p: V(m.side * 3.3, 1.62, .52), kind: 'open', palm: V(0, 0, 1) },
                         R: { p: V(m.side * 2.95, 1.75 + Math.sin(t * 9) * .1, -.12), kind: 'open', palm: V(0, 0, 1) } },
                head: { yaw: m.side < 0 ? .55 : -.55, pitch: -.06, tilt: .14 } }
            : { expr: 'calm', head: { yaw: m.side < 0 ? .5 : -.5, pitch: -.05, tilt: 0 } }));
      });
      carol(t, back ? (L.T(52) + L.TLE(9)) / 2 : L.T(52), L.TLE(9), back ? 2.8 : -2.8, back ? -2.8 : 2.8, .1, 0xe8f1fb);
      notes.forEach(n => n.visible = false);          // shouted words: rings only, no notes
    } else if (idx === 8) { // at daylight, one man climbed into the open
      lit(.85, .4, 1);
      const u = seg(t, L.T(60), L.TLE(10) - .12);
      if (t < L.T(60)) spots.push(inTrench(BRIT[0], t, { lean: .3, expr: 'gulp', head: { yaw: .5, pitch: -.1, tilt: 0 } }));
      else { const p = climbOut(BRIT[0], t, u, .2); spots.push([p[0] + .2, p[1] + 1.8, .2, 1]); }
      BRIT.slice(1).forEach(m => spots.push(inTrench(m, t, { lean: .34, expr: 'surprise',
        hands: { L: { p: V(-2.95, 1.05, TRENCH_Z[m.i] + .3), kind: 'open' }, R: { p: V(-2.95, 1.02, TRENCH_Z[m.i] - .3), kind: 'open' } },
        head: { yaw: .35, pitch: -.12, tilt: 0 } })));
      GER.forEach(m => spots.push(inTrench(m, t, { lean: .28, expr: 'surprise', head: { yaw: -.55, pitch: -.08, tilt: 0 } })));
    } else if (idx === 9) { // then another — enemies met between the trenches
      lit(.7, .3, 1);
      const climb = seg(t, L.TLE(10), L.T(68) + .25);
      const walk = ss(seg(t, L.T(68), L.TLE(12) - .35));
      if (walk <= 0) standAt(BRIT[0], t, -2.02, 0, .2, { expr: 'gulp',
        hands: { L: { p: V(-2.55, 1.35, .55), kind: 'open', palm: V(0, 0, 1) }, R: { p: V(-1.55, 1.3, .55), kind: 'open', palm: V(0, 0, 1) } } });
      else walkTo(BRIT[0], t, [-2.02, 0, .2], [-.66, 0, .1], walk, { expr: 'calm', lean: .1, amp: .75,
        hands: p => ({ L: { p: V(p.x - .42, 1.18, p.z + .35), kind: 'open', palm: V(0, 0, 1) },
                       R: { p: V(p.x + .42, 1.14, p.z + .35), kind: 'open', palm: V(0, 0, 1) } }) });
      if (walk <= 0) climbOut(GER[0], t, climb, .2);
      else walkTo(GER[0], t, [2.02, 0, .2], [.66, 0, .1], walk, { expr: 'calm', lean: .1, amp: .75,
        hands: p => ({ L: { p: V(p.x - .42, 1.16, p.z + .35), kind: 'open', palm: V(0, 0, 1) },
                       R: { p: V(p.x + .42, 1.2, p.z + .35), kind: 'open', palm: V(0, 0, 1) } }) });
      // the next pair follows them out; the rest watch from the parapets
      const follow = seg(t, L.T(70), L.TLE(12));
      if (follow > 0) { climbOut(BRIT[1], t, follow, -1.35); climbOut(GER[1], t, clamp01(follow * 1.1 - .1), -1.35); }
      else { spots.push(inTrench(BRIT[1], t, { expr: 'surprise' })); spots.push(inTrench(GER[1], t, { expr: 'surprise' })); }
      [...BRIT.slice(2), ...GER.slice(2)].forEach(m => spots.push(inTrench(m, t, { lean: .3, expr: 'surprise',
        head: { yaw: m.side < 0 ? .5 : -.5, pitch: -.06, tilt: 0 } })));
    } else if (idx === 10) { // they shook hands and exchanged food and souvenirs
      lit(.55, .25, 1);
      const shake = ss(seg(t, L.T(73), L.T(75))), pump = Math.sin(t * 8) * .055 * (t < L.T(77) ? 1 : 0);
      const give = ss(seg(t, L.T(77), L.T(80) + .3));
      const bx = -.52, gx = .52, z = .1;
      const parcelP = V(lerp(bx - .42, gx - .2, give), lerp(.72, 1.1, Math.sin(Math.PI * clamp01(give)) * .6 + give * .4) + .1, z + .42);
      const tinP = V(lerp(gx + .45, bx + .22, give), lerp(.76, 1.0, give) + Math.sin(Math.PI * clamp01(give)) * .28, z + .6);
      const mid = V(0, 1.24 + pump, z + .52);
      standAt(BRIT[0], t, bx, 0, z, { yaw: .42, lean: .14, expr: give > .4 ? 'smile' : 'calm',
        hands: { L: { p: t < L.T(77) ? V(bx - .42, .72, z + .42) : parcelP.clone().add(V(-.18, -.08, 0)), kind: 'open' },
                 R: { p: t < L.T(77) ? V(lerp(bx + .35, mid.x - .05, shake), lerp(.95, mid.y, shake), mid.z)
                                      : tinP.clone().add(V(-.1, -.12, 0)), kind: 'grip' } },
        head: { yaw: .38, pitch: give > .2 ? .18 : .02, tilt: .05 } });
      standAt(GER[0], t, gx, 0, z, { yaw: 2.72, lean: .14, expr: give > .4 ? 'smile' : 'calm',
        hands: { R: { p: t < L.T(77) ? V(gx + .45, .76, z + .55) : tinP.clone().add(V(.18, -.06, 0)), kind: 'open' },
                 L: { p: t < L.T(77) ? V(lerp(gx - .35, mid.x + .05, shake), lerp(.95, mid.y, shake), mid.z)
                                      : parcelP.clone().add(V(.16, -.1, 0)), kind: 'grip' } },
        head: { yaw: -.38, pitch: give > .2 ? .18 : .02, tilt: -.05 } });
      gloveB.visible = gloveG.visible = t < L.T(77) && shake > .55;
      gloveB.position.set(mid.x - .07, mid.y, mid.z); gloveG.position.set(mid.x + .07, mid.y + .03, mid.z + .04);
      gloveB.scale.set(1.7, 1.0, 1.2); gloveG.scale.set(1.7, 1.0, 1.2);
      parcel.visible = tin.visible = true;
      parcel.position.copy(parcelP); parcel.rotation.set(-.12, .3 - give * .5, .06);
      tin.position.copy(tinP); tin.rotation.set(0, -.3 + give * .5, 0);
      // more pairs meeting behind them, out of the close-up's way
      [[BRIT[1], -1.15, -2.1], [GER[1], -.05, -2.2], [BRIT[2], .35, -3.6], [GER[2], 1.4, -3.7]].forEach(([m, x, zz]) =>
        standAt(m, t, x, 0, zz, { expr: 'smile', lean: .12,
          hands: { L: { p: V(x - m.side * .42, 1.12 + Math.sin(t * 7 + m.i) * .05, zz + .35), kind: 'grip' },
                   R: { p: V(x + .35, .92, zz + .25), kind: 'open' } } }));
      [...BRIT.slice(3), ...GER.slice(3)].forEach(m => spots.push(inTrench(m, t, { expr: 'calm' })));
    } else if (idx === 11) { // in places, men kicked a football around (a kickabout, no match)
      lit(.5, .2, 1);
      const men = [[BRIT[0], -1.55, .45], [GER[0], 1.5, .2], [BRIT[1], -.55, -1.9],
                   [GER[1], .75, -2.0], [BRIT[2], -1.95, -2.7], [GER[2], 2.0, -2.5]];
      const kicks = [[-1.25, .35], [.6, -1.75], [-.4, -1.65], [1.25, .1], [-.2, -.6]];
      const t0 = L.TLE(13) + .15, span = (L.TLE(14) - t0) / (kicks.length - 1);
      const k = clamp01((t - t0) / (L.TLE(14) - t0)) * (kicks.length - 1);
      const i = Math.min(kicks.length - 2, Math.floor(k)), f = clamp01(k - i);
      ball.visible = true;
      ball.position.set(lerp(kicks[i][0], kicks[i + 1][0], f),
        .27 + Math.sin(Math.PI * f) * 1.45, lerp(kicks[i][1], kicks[i + 1][1], f));
      ball.rotation.set(t * 6, t * 4, t * 2);
      men.forEach(([m, x, z], j) => {
        const near = Math.hypot(ball.position.x - x, ball.position.z - z) < 1.0;
        const jog = Math.sin(t * 7 + j * 2.2);
        standAt(m, t, x + Math.sin(t * 1.8 + j * 2) * .16, Math.abs(jog) * .045, z, {
          yaw: m.side < 0 ? .8 : 2.35, lean: near ? .3 : .14, expr: near ? 'grin' : 'smile',
          hands: { L: { p: V(x - .5, 1.15 + jog * .12, z + .3), kind: 'open', palm: V(0, 0, 1) },
                   R: { p: V(x + .5, 1.1 - jog * .12, z + .3), kind: 'open', palm: V(0, 0, 1) } },
          feet: near
            ? { L: { ank: V(x - .22, .07, z + .18) },
                R: { ank: V(x + (m.side < 0 ? .62 : -.62), .42, z + .3), pitch: .8 } }
            : { L: { ank: V(x - .26, .07 + Math.max(0, jog) * .16, z + .15), pitch: .4 },
                R: { ank: V(x + .26, .07 + Math.max(0, -jog) * .16, z - .05), pitch: .4 } },
          head: { yaw: m.side < 0 ? .3 : -.3, pitch: .22, tilt: 0 } });
      });
      [...BRIT.slice(3), ...GER.slice(3)].forEach(m => spots.push(inTrench(m, t, { expr: 'smile', lean: .26 })));
    } else if (idx === 12) { // never the whole front: in other sectors the war continued
      lit(.8, .3, 1);
      trenchAll(m => ({ y: -.16, lean: .36, expr: 'calm',
        head: { yaw: m.side < 0 ? .2 : -.2, pitch: .22, tilt: 0 } }));
      const k = ss(seg(t, L.T(94), L.T(98)));
      if (k > 0) setFlashes(t, [
        [-2.6, 1.7, -8.2, 2.0], [2.6, 1.7, -9, 2.0], [-7.5, 1.5, -8.6, 2.3], [7.5, 1.5, -9.6, 2.3],
        [-2.6, 1.6, -10.6, 2.6], [2.6, 1.6, -11.6, 2.6], [-11, 1.4, -10.6, 2.9], [11, 1.4, -11.6, 2.9]], k);
      setFlare(t, seg(t, L.T(94), L.TLE(16) + .3), -8, 7, -12);
    } else if (idx === 13) { // about 100,000 men: crane up and back over pair after pair
      lit(.7, .35, 1);
      setCrowd(t, seg(t, L.TLE(16), L.T(106)));
      const pairs = [[BRIT[0], -.62, .3], [GER[0], .62, .3], [BRIT[1], -1.25, -1.1], [GER[1], -.15, -1.2],
                     [BRIT[2], .3, -2.4], [GER[2], 1.35, -2.5], [BRIT[3], -1.5, -3.6], [GER[3], -.45, -3.7],
                     [BRIT[4], .55, -4.8], [GER[4], 1.6, -4.9]];
      pairs.forEach(([m, x, z], j) => standAt(m, t, x, 0, z, { expr: j % 3 ? 'smile' : 'calm', lean: .12,
        hands: { L: { p: V(x - m.side * .45, 1.14 + Math.sin(t * 7 + j * 2) * .06, z + .36), kind: 'grip' },
                 R: { p: V(x + m.side * .38, j % 4 === 0 ? 1.8 + Math.sin(t * 8 + j) * .1 : .94, z + .28), kind: 'open', palm: V(0, 0, 1) } } }));
    } else if (idx === 14) { // then they returned to their trenches
      lit(.85, .3, 1);
      const u = ss(seg(t, L.TLE(17), L.TLE(18) - .1));
      setCrowd(t, 1, u);
      ALL.forEach(m => {
        const z = TRENCH_Z[m.i] + (m.i ? .3 : 0), x0 = m.side * (.62 + (m.i % 3) * .35);
        if (u < .62) walkTo(m, t, [x0, 0, z + .4], [m.side * 2.02, 0, z], u / .62,
          { expr: 'calm', lean: .16, amp: .7, head: { yaw: m.side < 0 ? -.35 : .35, pitch: .14, tilt: 0 } });
        else climbOut(m, t, 1 - (u - .62) / .38, z);
      });
    } else { // it never happened like this again: empty ground, one tree, snow
      lit(.16, 0, .42);
      trenchAll(m => ({ y: -.1, lean: .3, expr: 'calm',
        head: { yaw: m.side < 0 ? .35 : -.35, pitch: .28, tilt: .06 } }));
      setFlare(t, seg(t, L.T(118), L.DUR + .6), 7, -7, -13);
    }
    breath(t, spots.slice(0, 7));
    ctx.setFocus(V(...s[5]), { range: 3.6, max: 4 });
  }

  return {
    dur: L.DUR, camAt, update,
    cuts: SHOTS.slice(1).map(s => ({ t: s[0], why: 'new sentence moment' })),
    noDof: [], mbMin: () => 2,
  };
}
