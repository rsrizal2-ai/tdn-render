// D-Day — 156,000 men, one morning, 6 June 1944. Segment Zero big-war special.
// One acted moment per sentence, keyed to word indices (Helio VO).
// Custom LIGHT sets: armada horizon, invasion-striped planes, night paratroopers,
// landing craft with falling ramps, five beach signs + map board, tanks,
// steel beach obstacles, flags (US/UK/Canada/France), village. Hero LARGE.
// No gore: cost shown as half-mast flags and bowed heads.
import * as THREE from 'three';
import * as L from './core/layout.js';
import { place, seg, ss } from './core/cam.js';
import * as R6 from './cast/figure.js';
import { CAST_MILITARY as MIL, vary, exOf } from './cast/costumes_military.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const lerp = (a, b, u) => a + (b - a) * u;
const clamp01 = u => Math.max(0, Math.min(1, u));
let seed = 6606; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

export async function build(ctx) {
  const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .94, ...o });
  const basic = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, ...o });
  function put(parent, m, x = 0, y = 0, z = 0, shadow = true) {
    m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m;
  }
  const box = (p, w, h, d, m, x, y, z) => put(p, new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m), x, y, z);
  const sph = (p, r, m, x, y, z, w = 12, h = 9) => put(p, new THREE.Mesh(new THREE.SphereGeometry(r, w, h), m), x, y, z);
  const cyl = (p, r0, r1, h, m, x, y, z, n = 12) => put(p, new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, n), m), x, y, z);
  const cone = (p, r, h, m, x, y, z, n = 7) => put(p, new THREE.Mesh(new THREE.ConeGeometry(r, h, n), m), x, y, z);
  const sandM = mat(0xd9bd8a), wetM = mat(0xb99a68), seaM = mat(0x1d5a7d, { roughness: .5 });
  const foamM = basic(0xf4fbff);
  const steelM = mat(0x6d7680, { metalness: .55, roughness: .42 }), darkM = mat(0x2b2f36);
  const oliveM = mat(0x5c6142), oliveD = mat(0x454a32), hullM = mat(0x59636b);
  const timberM = mat(0x6e4a2e), redM = mat(0xb8282e), creamM = mat(0xf2ead8);
  const grassM = mat(0x5d7d3c, { flatShading: true }), rockM = mat(0x77716a, { flatShading: true });

  function textPlate(txt, w, h, bg, fg, size = 92) {
    const c = document.createElement('canvas'); c.width = 1024; c.height = Math.round(1024 * h / w);
    const g = c.getContext('2d');
    g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height);
    g.strokeStyle = fg; g.lineWidth = 14; g.strokeRect(10, 10, c.width - 20, c.height - 20);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `900 ${size}px Montserrat, sans-serif`;
    g.fillText(txt, c.width / 2, c.height / 2 + 4);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    return new THREE.Mesh(new THREE.PlaneGeometry(w, h),
      new THREE.MeshStandardMaterial({ map: tex, roughness: .85, side: THREE.DoubleSide }));
  }
  function rope(p, a, b, r = .02, m = darkM) {
    const d = b.clone().sub(a), len = d.length();
    const q = put(p, new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 5), m), 0, 0, 0, false);
    q.position.copy(a).addScaledVector(d, .5);
    q.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
    return q;
  }
  function flagMesh(kind, w = 1.7, h = 1.05) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 320;
    const g = c.getContext('2d');
    if (kind === 'us') {
      for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? '#f2ead8' : '#b8282e'; g.fillRect(0, i * 46, 512, 46); }
      g.fillStyle = '#1c3f8c'; g.fillRect(0, 0, 215, 172); g.fillStyle = '#fff';
      for (let r = 0; r < 5; r++) for (let q = 0; q < 6; q++) { g.beginPath(); g.arc(22 + q * 36, 22 + r * 34, 9, 0, 7); g.fill(); }
    } else if (kind === 'uk') {
      g.fillStyle = '#1c3f8c'; g.fillRect(0, 0, 512, 320);
      g.strokeStyle = '#f2ead8'; g.lineWidth = 62;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(512, 320); g.moveTo(512, 0); g.lineTo(0, 320); g.stroke();
      g.strokeStyle = '#b8282e'; g.lineWidth = 24;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(512, 320); g.moveTo(512, 0); g.lineTo(0, 320); g.stroke();
      g.fillStyle = '#f2ead8'; g.fillRect(206, 0, 100, 320); g.fillRect(0, 110, 512, 100);
      g.fillStyle = '#b8282e'; g.fillRect(226, 0, 60, 320); g.fillRect(0, 130, 512, 60);
    } else if (kind === 'ca') {
      g.fillStyle = '#f2ead8'; g.fillRect(0, 0, 512, 320);
      g.fillStyle = '#d52b1e'; g.fillRect(0, 0, 105, 320); g.fillRect(407, 0, 105, 320);
      g.beginPath();
      const cx = 256, cy = 150;
      for (let i = 0; i < 22; i++) { const a = -Math.PI / 2 + i * Math.PI / 11, r = i % 2 ? 42 : 92;
        const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r * 1.05; i ? g.lineTo(px, py) : g.moveTo(px, py); }
      g.closePath(); g.fill(); g.fillRect(246, 225, 20, 62);
    } else {
      g.fillStyle = '#1c3f8c'; g.fillRect(0, 0, 171, 320);
      g.fillStyle = '#f2ead8'; g.fillRect(171, 0, 170, 320);
      g.fillStyle = '#b8282e'; g.fillRect(341, 0, 171, 320);
    }
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h, 8, 1),
      new THREE.MeshStandardMaterial({ map: tex, roughness: .9, side: THREE.DoubleSide }));
    m.castShadow = true;
    return m;
  }
  function flagPole(kind, x, z, poleH = 3.6, fw = 1.7) {
    const g = new THREE.Group(); g.position.set(x, 0, z); ctx.scene.add(g);
    cyl(g, .035, .05, poleH, timberM, 0, poleH / 2, 0, 8);
    sph(g, .09, basic(0xffd27a), 0, poleH + .05, 0, 10, 8);
    const f = flagMesh(kind, fw, fw * .62); f.position.set(fw / 2 + .04, poleH - fw * .36, 0); g.add(f);
    g.userData.flag = f; g.userData.poleH = poleH; g.userData.fw = fw;
    return g;
  }
  const waveFlag = (g, t, ph = 0, droop = 0) => {
    const f = g.userData.flag;
    f.rotation.y = Math.sin(t * 5.2 + ph) * .34 * (1 - droop * .8);
    f.rotation.z = Math.sin(t * 3.7 + ph) * .06 - droop * .5;
    f.position.y = g.userData.poleH - g.userData.fw * .36 - droop * 1.15;
  };

  // ---------- BEACH + SEA ----------
  const BEACH = new THREE.Group(); ctx.scene.add(BEACH);
  const foamLines = [], waveCaps = [];
  {
    const sea = put(BEACH, new THREE.Mesh(new THREE.PlaneGeometry(110, 26), seaM), 0, -.16, -11, false);
    sea.rotation.x = -Math.PI / 2;
    const sand = put(BEACH, new THREE.Mesh(new THREE.PlaneGeometry(110, 15), sandM), 0, 0, 4.6, false);
    sand.rotation.x = -Math.PI / 2;
    const wet = put(BEACH, new THREE.Mesh(new THREE.PlaneGeometry(110, 2.6), wetM), 0, .015, -.6, false);
    wet.rotation.x = -Math.PI / 2;
    for (let i = 0; i < 4; i++) {
      const f = box(BEACH, 60, .045, .3, foamM, 0, .03, -1.6 + i * .8); f.castShadow = false;
      f.userData = { ph: i / 4 }; foamLines.push(f);
    }
    for (let i = 0; i < 46; i++) {
      const w = sph(BEACH, .5, mat(i % 2 ? 0x2a6d94 : 0x357fa8, { flatShading: true }),
        -20 + rnd() * 40, -.28, -15 + rnd() * 13, 9, 6);
      w.scale.set(2.4 + rnd() * 2.4, .55, .9); w.userData = { ph: rnd() * 6.28, x: w.position.x };
      waveCaps.push(w);
    }
    for (const s of [-1, 1]) for (let i = 0; i < 7; i++) {
      const d = sph(BEACH, .8 + rnd() * .6, sandM, s * (4.4 + rnd() * 3.2), -.42, .4 + rnd() * 2.8, 10, 7);
      d.scale.set(1.6, .5, 1.0);
      for (let k = 0; k < 5; k++) {
        const gr = cone(BEACH, .1, .55 + rnd() * .4, grassM, d.position.x + (rnd() - .5) * 1.7, .32, d.position.z + (rnd() - .5), 5);
        gr.rotation.z = (rnd() - .5) * .5;
      }
    }
    for (let i = 0; i < 26; i++) {
      const p = sph(BEACH, .07 + rnd() * .1, i % 3 ? rockM : creamM, -7 + rnd() * 14, .03, .4 + rnd() * 3.6, 7, 5);
      p.scale.y = .45;
    }
  }
  for (const [cx, cz] of [[-3.1, 1.9], [3.25, 2.1], [-2.55, 2.35]]) { // supply crates + barrels
    box(BEACH, .78, .62, .62, timberM, cx, .31, cz);
    box(BEACH, .82, .1, .66, darkM, cx, .58, cz);
    cyl(BEACH, .27, .27, .72, oliveD, cx + .72, .36, cz + .15, 12);
  }
  for (let i = 0; i < 22; i++) { // boot prints in the sand
    const f = sph(BEACH, .11, wetM, -3 + (i % 11) * .58, .015, 1.15 + Math.floor(i / 11) * .85 + (i % 2) * .22, 8, 5);
    f.scale.set(.65, .18, 1.5); f.castShadow = false;
  }
  function setSurf(t) {
    foamLines.forEach(f => {
      const u = (t * .16 + f.userData.ph) % 1;
      f.position.z = -2.0 + u * 2.3; f.scale.x = .75 + u * .35;
    });
    waveCaps.forEach(w => {
      w.position.x = w.userData.x + Math.sin(t * .7 + w.userData.ph) * .8;
      w.position.y = -.3 + Math.sin(t * 1.5 + w.userData.ph) * .09;
    });
  }
  function hedgehog(x, z, s = 1, ry = 0) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; g.scale.setScalar(s); BEACH.add(g);
    for (const [rx, rz] of [[.78, 0], [-.78, .6], [0, -.85]]) {
      const b = box(g, .17, 1.9, .17, steelM, 0, .62, 0); b.rotation.set(rx, 0, rz);
    }
    box(g, .3, .3, .3, darkM, 0, .62, 0);
    return g;
  }
  hedgehog(-2.9, .9, 1.05, .4); hedgehog(2.85, .7, 1.15, -.3); hedgehog(-1.7, -.15, .8, .9);
  hedgehog(1.9, -.3, .85, .2); hedgehog(4.3, 1.7, 1.2, .7); hedgehog(-4.4, 1.9, 1.1, -.5);

  // ---------- ARMADA ----------
  const ARMADA = new THREE.Group(); ctx.scene.add(ARMADA);
  const armadaShips = [];
  function warship(p, x, z, s, col = 0x46525e) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); p.add(g);
    box(g, 4.6, .8, 1.05, mat(col), 0, .55, 0);
    const bow = cone(g, .52, 1.5, mat(col), 2.95, .55, 0, 4); bow.rotation.set(0, Math.PI / 4, -Math.PI / 2); bow.scale.z = .62;
    box(g, 1.5, .75, .85, mat(0x8b98a4), -.5, 1.3, 0);
    const wk = sph(g, .5, foamM, 0, .02, .75, 9, 6); wk.scale.set(5.2, .16, .8); wk.castShadow = false;
    cyl(g, .2, .25, 1.15, darkM, -1.5, 1.65, 0, 10);
    cyl(g, .035, .05, 2.5, darkM, .9, 2.0, 0, 6);
    box(g, 1.15, .34, .5, mat(col), 1.7, 1.12, 0);
    const gun = cyl(g, .045, .045, 1.5, darkM, 2.65, 1.24, 0, 6); gun.rotation.z = Math.PI / 2 - .12;
    g.userData = { x, z, ph: rnd() * 6.28 };
    armadaShips.push(g);
    return g;
  }
  warship(ARMADA, -3.6, -11.5, .95, 0x5d6d7a); warship(ARMADA, 3.9, -12.5, .88, 0x52626f);
  warship(ARMADA, .1, -14.5, 1.05, 0x687887);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) {
    const x = -17 + i * 4.2 + (r % 2) * 1.9 + rnd(), z = -14.5 - r * 2.6 - rnd();
    if (Math.abs(x) < 3.4 && r === 0) continue;
    warship(ARMADA, x, z, .62 - r * .1, r % 2 ? 0x55636f : 0x46525e);
  }
  function setArmada(t, drift = .14) {
    armadaShips.forEach(g => {
      const d = g.userData;
      g.position.x = d.x + Math.sin(t * drift + d.ph) * .55;
      g.position.y = Math.sin(t * 1.25 + d.ph) * .07;
      g.rotation.z = Math.sin(t * 1.1 + d.ph) * .016;
    });
  }

  // ---------- PLANES ----------
  const PLANES = new THREE.Group(); ctx.scene.add(PLANES);
  const planes = [];
  function plane(x, y, z, s = 1) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); PLANES.add(g);
    const body = cyl(g, .21, .3, 2.7, mat(0x707a72), 0, 0, 0, 10); body.rotation.z = Math.PI / 2;
    const nose = cone(g, .23, .55, mat(0x707a72), 1.6, 0, 0, 10); nose.rotation.z = -Math.PI / 2;
    box(g, .95, .09, 3.5, mat(0x626c60), .15, -.02, 0);
    for (const zz of [-1.25, -1.0, -.75, .75, 1.0, 1.25])
      box(g, .97, .11, .2, Math.abs(zz) === 1.0 ? darkM : creamM, .15, -.02, zz);
    box(g, .55, .08, 1.35, mat(0x626c60), -1.35, .08, 0);
    box(g, .55, .62, .08, mat(0x626c60), -1.38, .36, 0);
    const prop = box(g, .05, 1.25, .14, darkM, 1.92, 0, 0);
    sph(g, .17, mat(0x2c4a66, { roughness: .3 }), .75, .24, 0, 10, 7).scale.set(1.5, .7, 1);
    g.userData = { x, y, z, ph: rnd() * 6.28, prop };
    planes.push(g);
    return g;
  }
  for (let i = 0; i < 15; i++)
    plane(-16 + (i % 5) * 7.5 + rnd() * 2, 4.7 + Math.floor(i / 5) * 1.55 + rnd() * .5, -8.5 - Math.floor(i / 5) * 3.0, 1.18 - Math.floor(i / 5) * .18);
  function setPlanes(t, speed = 1.15) {
    planes.forEach(g => {
      const d = g.userData;
      g.position.x = ((d.x + t * speed + 22) % 44) - 22;
      g.position.y = d.y + Math.sin(t * 1.6 + d.ph) * .14;
      g.rotation.set(0, -.52, Math.sin(t * 1.3 + d.ph) * .05);
      d.prop.rotation.x = t * 34 + d.ph;
    });
  }

  // ---------- PARATROOPERS ----------
  const NIGHT = new THREE.Group(); ctx.scene.add(NIGHT);
  const paras = [];
  {
    { // night sky backdrop: gradient + moon + stars (moon light state alone reads as day at s=0.5)
      const c = document.createElement('canvas'); c.width = 1024; c.height = 640;
      const g = c.getContext('2d');
      const grad = g.createLinearGradient(0, 0, 0, 640);
      grad.addColorStop(0, '#060b20'); grad.addColorStop(.55, '#16244c'); grad.addColorStop(1, '#2b3c68');
      g.fillStyle = grad; g.fillRect(0, 0, 1024, 640);
      g.fillStyle = '#f6eed4'; g.beginPath(); g.arc(820, 120, 52, 0, 7); g.fill();
      g.fillStyle = '#e2d5ae'; g.beginPath(); g.arc(800, 105, 11, 0, 7); g.arc(845, 140, 8, 0, 7); g.fill();
      g.fillStyle = '#ffffff';
      for (let i = 0; i < 130; i++) { g.globalAlpha = .35 + rnd() * .65; g.fillRect(rnd() * 1024, rnd() * 430, 3, 3); }
      g.globalAlpha = 1;
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
      const sky = put(NIGHT, new THREE.Mesh(new THREE.PlaneGeometry(64, 30),
        new THREE.MeshBasicMaterial({ map: tex })), 0, 9, -24, false);
      sky.castShadow = false; sky.receiveShadow = false;
    }
    const gnd = put(NIGHT, new THREE.Mesh(new THREE.PlaneGeometry(90, 34), mat(0x2e4630)), 0, -.02, -5, false);
    gnd.rotation.x = -Math.PI / 2;
    for (let i = 0; i < 9; i++) {
      const x = -15 + i * 3.8 + rnd() * 1.6, z = -8.5 - rnd() * 3;
      cyl(NIGHT, .14, .2, 1.7, timberM, x, .85, z, 7);
      const c = sph(NIGHT, 1.25 + rnd() * .7, mat(0x24402a, { flatShading: true }), x, 2.6, z, 9, 7);
      c.scale.y = 1.25;
    }
    for (let i = 0; i < 5; i++) box(NIGHT, 5.5, .85, .8, mat(0x2a4a2e, { flatShading: true }), -12 + i * 6, .4, -5.6 - (i % 2) * 1.4);
    for (let i = 0; i < 13; i++) {
      const g = new THREE.Group(); NIGHT.add(g);
      const canopy = sph(g, .78, mat(i % 3 ? 0xd8d2c0 : 0xb9c4a8), 0, .85, 0, 12, 7);
      canopy.scale.set(1.25, .55, 1.25);
      for (const [lx, lz] of [[-.72, 0], [.72, 0], [0, -.72], [0, .72]])
        rope(g, V(lx, .78, lz), V(0, -.15, 0), .012, creamM);
      box(g, .34, .62, .26, oliveM, 0, -.42, 0);
      sph(g, .17, creamM, 0, .02, 0, 10, 8);
      g.userData = { x: -6.5 + rnd() * 13, z: -5.5 + rnd() * 4.5, ph: rnd(), sw: .5 + rnd() * .8 };
      paras.push(g);
    }
  }
  function setParas(t) {
    paras.forEach(g => {
      const d = g.userData, u = (t * .085 + d.ph) % 1;
      g.position.set(d.x + Math.sin(t * d.sw + d.ph * 9) * .55, 7.6 - u * 7.3, d.z);
      g.rotation.z = Math.sin(t * d.sw + d.ph * 9) * .16;
      g.visible = u < .97;
    });
  }

  const heroPara = new THREE.Group(); ctx.scene.add(heroPara);
  {
    const canopy = sph(heroPara, .85, mat(0xe3dcc6), 0, 1.05, 0, 14, 8);
    canopy.scale.set(1.3, .55, 1.3);
    for (const [lx, lz] of [[-.8, 0], [.8, 0], [0, -.8], [0, .8]])
      rope(heroPara, V(lx, .98, lz), V(0, .05, 0), .014, creamM);
  }
  // ---------- LANDING CRAFT (bow toward camera, ramp falls forward) ----------
  function makeCraft(s = 1) {
    const g = new THREE.Group(); g.scale.setScalar(s); ctx.scene.add(g);
    box(g, 2.7, .42, 4.4, hullM, 0, .32, 0);                              // hull floor
    box(g, .18, 1.25, 4.4, hullM, -1.32, 1.05, 0);                        // side walls
    box(g, .18, 1.25, 4.4, hullM, 1.32, 1.05, 0);
    box(g, 2.82, 1.25, .18, hullM, 0, 1.05, -2.2);                        // stern
    box(g, 2.9, .16, .3, oliveD, 0, 1.72, -2.2);
    box(g, .3, .16, 4.5, oliveD, -1.32, 1.72, 0); box(g, .3, .16, 4.5, oliveD, 1.32, 1.72, 0);
    for (const sx of [-1, 1]) {                                           // white star + number on sides
      const star = textPlate('★', .85, .85, '#59636b', '#f2ead8', 620);
      put(g, star, sx * 1.43, 1.05, -.6); star.rotation.y = sx * Math.PI / 2;
    }
    const rampPivot = new THREE.Group(); rampPivot.position.set(0, .38, 2.22); g.add(rampPivot);
    const ramp = box(rampPivot, 2.62, 1.75, .14, mat(0x4d565f), 0, .87, 0);
    for (let i = 0; i < 4; i++) box(rampPivot, 2.62, .13, .06, oliveD, 0, .3 + i * .42, .1);
    const rampStar = textPlate('★', .8, .8, '#4d565f', '#f2ead8', 600);
    put(rampPivot, rampStar, 0, .95, .12);
    // wake foam at bow sides
    for (const sx of [-1, 1]) {
      const wk = sph(g, .5, foamM, sx * 1.55, .08, 1.7, 9, 6); wk.scale.set(.7, .28, 2.6); wk.castShadow = false;
    }
    g.userData.rampPivot = rampPivot;
    return g;
  }
  const craft1 = makeCraft(1.12), craft2 = makeCraft(.92), craft3 = makeCraft(.85);
  const setRamp = (craft, u) => { craft.userData.rampPivot.rotation.x = ss(clamp01(u)) * 1.42; };

  // ---------- TANK ----------
  const tank = new THREE.Group(); ctx.scene.add(tank);
  const tankWheels = [];
  {
    box(tank, 2.5, .62, 1.55, oliveM, 0, .78, 0);
    const nose = box(tank, .8, .55, 1.5, oliveM, 1.5, .72, 0); nose.rotation.z = -.28;
    for (const sz of [-1, 1]) {
      box(tank, 2.9, .62, .42, darkM, 0, .36, sz * .82);
      for (let i = 0; i < 5; i++) {
        const w = cyl(tank, .24, .24, .46, oliveD, -1.15 + i * .58, .36, sz * .82, 12);
        w.rotation.x = Math.PI / 2; tankWheels.push(w);
      }
    }
    box(tank, 1.35, .55, 1.15, oliveM, -.15, 1.36, 0);                    // turret
    const barrel = cyl(tank, .07, .09, 2.1, oliveD, 1.35, 1.48, 0, 8); barrel.rotation.z = Math.PI / 2 - .06;
    cyl(tank, .3, .3, .16, oliveD, -.45, 1.72, 0, 12);                    // hatch
    const star = textPlate('★', .62, .62, '#5c6142', '#f2ead8', 600);
    put(tank, star, -.15, 1.36, .6);
    box(tank, .5, .34, .9, timberM, -1.45, 1.15, 0);                      // stowage crate
  }

  // ---------- FIVE BEACH SIGNS + MAP BOARD ----------
  const beachNames = ['UTAH', 'OMAHA', 'GOLD', 'JUNO', 'SWORD'];
  const signs = [];
  beachNames.forEach((name, i) => {
    const g = new THREE.Group(); g.position.set(-4.4 + i * 2.2, 0, -1.15); ctx.scene.add(g);
    cyl(g, .05, .07, 2.5, timberM, 0, 1.25, 0, 8);
    const plate = textPlate(name, 1.95, .62, '#2e3a34', '#ffd27a', name.length > 4 ? 150 : 185);
    put(g, plate, 0, 2.45, .16);
    const lamp = sph(g, .17, basic(0x8a8f96), 0, 3.05, .16, 12, 9); lamp.castShadow = false;
    const arrow = cone(g, .24, .62, mat(0xffd27a), 0, 1.62, .1, 4); arrow.rotation.x = Math.PI; arrow.scale.z = .4;
    g.userData = { lamp, plate };
    signs.push(g);
  });
  const mapBoard = new THREE.Group(); ctx.scene.add(mapBoard);
  {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 640;
    const g = c.getContext('2d');
    g.fillStyle = '#1d5a7d'; g.fillRect(0, 0, 1024, 330);                 // sea
    g.fillStyle = '#d9bd8a'; g.beginPath(); g.moveTo(0, 330);
    for (let x = 0; x <= 1024; x += 64) g.lineTo(x, 330 + Math.sin(x / 150) * 42);
    g.lineTo(1024, 640); g.lineTo(0, 640); g.closePath(); g.fill();        // land
    g.fillStyle = '#5d7d3c'; g.fillRect(0, 520, 1024, 120);
    g.fillStyle = '#f4fbff'; g.font = '900 54px Montserrat, sans-serif'; g.textAlign = 'center';
    g.fillText('ENGLISH CHANNEL', 512, 90);
    g.fillStyle = '#2e3a34'; g.fillText('NORMANDY', 512, 600);
    beachNames.forEach((name, i) => {
      const x = 118 + i * 197, y = 330 + Math.sin(x / 150) * 42;
      g.strokeStyle = '#b8282e'; g.lineWidth = 13;
      g.beginPath(); g.moveTo(x, 150); g.lineTo(x, y - 26); g.stroke();
      g.fillStyle = '#b8282e'; g.beginPath();
      g.moveTo(x - 24, y - 34); g.lineTo(x + 24, y - 34); g.lineTo(x, y + 8); g.closePath(); g.fill();
      g.fillStyle = '#ffd27a'; g.strokeStyle = '#2e3a34'; g.lineWidth = 5;
      g.beginPath(); g.arc(x, y + 58, 17, 0, 7); g.fill(); g.stroke();
      g.fillStyle = '#2e3a34'; g.font = '900 44px Montserrat, sans-serif';
      g.fillText(name, x, y + 128);
    });
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    box(mapBoard, 6.4, 4.15, .18, timberM, 0, 2.55, -.12);
    const face = put(mapBoard, new THREE.Mesh(new THREE.PlaneGeometry(6.05, 3.8),
      new THREE.MeshStandardMaterial({ map: tex, roughness: .85 })), 0, 2.55, 0);
    face.castShadow = false;
    for (const sx of [-2.6, 2.6]) cyl(mapBoard, .09, .12, 1.1, timberM, sx, .5, 0, 8);
  }

  // ---------- VILLAGE (liberation) ----------
  const VILLAGE = new THREE.Group(); ctx.scene.add(VILLAGE);
  {
    const gnd = put(VILLAGE, new THREE.Mesh(new THREE.PlaneGeometry(90, 30), mat(0x7d9a58)), 0, -.02, -4, false);
    gnd.rotation.x = -Math.PI / 2;
    const road = put(VILLAGE, new THREE.Mesh(new THREE.PlaneGeometry(60, 2.6), mat(0x9a8a72)), 0, .01, 1.6, false);
    road.rotation.x = -Math.PI / 2;
    [[-5.2, -4.2, 0xe8dcc2], [-2.2, -5.0, 0xd8b48a], [1.2, -4.6, 0xe8dcc2], [5.6, -4.4, 0xc9a86a]].forEach(([x, z, col]) => {
      box(VILLAGE, 2.4, 1.9, 2.0, mat(col), x, .95, z);
      const rf = cyl(VILLAGE, .03, 1.75, 2.75, mat(0x8c4a34), x, 2.45, z, 4);
      rf.rotation.set(0, Math.PI / 4, Math.PI / 2); rf.scale.set(1, 1, .72);
      box(VILLAGE, .55, .95, .07, darkM, x - .5, .5, z + 1.02);
      const win = box(VILLAGE, .5, .55, .06, basic(0xffd98a), x + .55, 1.15, z + 1.02); win.castShadow = false;
    });
    box(VILLAGE, 1.5, 4.4, 1.5, mat(0xb8a888), 3.6, 2.2, -5.6);           // church tower
    cone(VILLAGE, 1.25, 2.2, mat(0x4a5560), 3.6, 5.5, -5.6, 4).rotation.y = Math.PI / 4;
    const cwin = box(VILLAGE, .5, 1.1, .07, basic(0xffd98a), 3.6, 3.4, -4.82); cwin.castShadow = false;
    for (let i = 0; i < 8; i++) {
      const x = -9 + i * 2.7 + rnd(), z = -2.6 - rnd() * 1.6;
      if (Math.abs(x) < 3.4) continue;
      cyl(VILLAGE, .1, .15, 1.2, timberM, x, .6, z, 7);
      sph(VILLAGE, .85 + rnd() * .4, grassM, x, 1.9, z, 9, 7).scale.y = 1.2;
    }
  }

  // flags
  const flagUS = flagPole('us', 2.15, .4, 4.0, 1.95);
  const flagUK = flagPole('uk', 2.15, .4, 4.0, 1.95);
  const flagCA = flagPole('ca', 2.15, .4, 4.0, 1.95);
  const flagFR = flagPole('fr', 2.5, -.6, 4.2, 1.8);
  const flagUS2 = flagPole('us', -2.7, -.9, 3.6, 1.55);

  // spray + smoke (from Shackleton pipeline)
  const spray = [];
  for (let i = 0; i < 36; i++) {
    const s = sph(ctx.scene, .12, basic(0xeaf6ff, { transparent: true, opacity: .5, depthWrite: false }), 0, -10, 0, 8, 6);
    s.castShadow = false;
    s.userData = { a: rnd() * 6.28, r: .4 + rnd() * 2.2, h: .5 + rnd() * 2.0, ph: rnd() };
    spray.push(s);
  }
  function sprayBurst(cx, cy, cz, u, spread = 1) {
    spray.forEach(s => {
      const d = s.userData, uu = clamp01(u * 1.15 - d.ph * .15);
      s.visible = uu > 0 && uu < 1;
      s.position.set(cx + Math.cos(d.a) * d.r * uu * spread, cy + d.h * uu * (1.15 - uu * .6), cz + Math.sin(d.a) * d.r * uu * .45);
      const sc = .5 + uu * 1.5; s.scale.set(sc, sc * .7, sc);
      s.material.opacity = .45 * (1 - uu);
    });
  }
  const noSpray = () => spray.forEach(s => s.visible = false);
  const smoke = [];
  for (let i = 0; i < 16; i++) {
    const s = sph(ctx.scene, .3, basic(0xcfd6de, { transparent: true, opacity: .4, depthWrite: false }), 0, -10, 0, 9, 7);
    s.castShadow = false; s.userData = { ph: i / 16 };
    smoke.push(s);
  }
  function smokeAt(t, x, y, z, on = true, drift = -1.6) {
    smoke.forEach(s => {
      s.visible = on; if (!on) return;
      const u = (t * .22 + s.userData.ph) % 1;
      s.position.set(x + u * drift, y + u * 2.6, z + Math.sin(u * 7) * .18);
      const sc = .55 + u * 1.9; s.scale.set(sc, sc * .72, sc);
      s.material.opacity = .38 * (1 - u);
    });
  }

  // ---------- CAST ----------
  const heroDef = { ...MIL.officer_war, base: '#4d5638' };
  const hero = R6.make(ctx, heroDef);
  const menDefs = [0, 1, 2, 3, 4, 5, 6, 7].map(i => ({ ...vary('soldier_fi', i + 1), base: '#64684a' }));
  const men = menDefs.map(d => R6.make(ctx, d));
  const E = (def, name, t, s) => R6.expr({ ...exOf(def, name, R6.EX), blink: R6.blink(t, s) });
  function standFig(f, def, x, y, z, t, expr = 'calm', yaw = 1.35, hands = null, lean = 0, seedN = 5, head = null) {
    f.mesh.visible = true;
    let H = R6.stand(f.G, [x, y, z], yaw, t, { seed: seedN });
    H.lean = lean; if (hands) H.hands = hands; if (head) H.head = head;
    f.draw({ ...H, E: E(def, expr, t, seedN) }, { t });
  }
  const heroAt = (x, y, z, t, expr, yaw, hands, lean, head) =>
    standFig(hero, heroDef, x, y, z, t, expr, yaw, hands, lean, 5, head);
  function manAt(i, x, y, z, t, expr = 'calm', yaw = 1.35, hands = null, lean = 0, head = null) {
    standFig(men[i], menDefs[i], x, y, z, t, expr, yaw, hands, lean, i + 2, head);
  }
  function walkFig(f, def, x0, x1, y, z, u, t, expr = 'calm', handsFn = null, seedN = 5, y1 = null) {
    f.mesh.visible = true;
    const dir = Math.sign(x1 - x0 || 1);
    const yy = y1 === null ? y : lerp(y, y1, u);
    const path = q => V(x0 + q * dir, yy, z);
    let H = R6.walk(f.G, path, u * Math.abs(x1 - x0), { stride: .72, lean: .16 });
    if (handsFn) H.hands = handsFn(lerp(x0, x1, u), yy);
    f.draw({ ...H, E: E(def, expr, t, seedN) }, { t });
    return lerp(x0, x1, u);
  }
  const heroWalk = (x0, x1, y, z, u, t, expr = 'effort') =>
    walkFig(hero, heroDef, x0, x1, y, z, u, t, expr, null, 5);
  const manWalk = (i, x0, x1, y, z, u, t, expr = 'effort') =>
    walkFig(men[i], menDefs[i], x0, x1, y, z, u, t, expr, null, i + 2);
  const armsUp = (x, y, z, h = 1.78, w = .54) => ({
    L: { p: V(x + w, y + h, z + .25), kind: 'open' }, R: { p: V(x - w, y + h, z + .25), kind: 'open' } });
  const waveHand = (x, y, z, t, ph = 0) => ({
    L: { p: V(x + .55, y + 1.82 + Math.sin(t * 6 + ph) * .14, z + .3), kind: 'open' },
    R: { p: V(x - .42, y + .85, z + .3), kind: 'open' } });
  const pointHand = (x, y, z, dx = .8) => ({
    L: { p: V(x + dx, y + 1.55, z + .3), kind: 'open' }, R: { p: V(x - .42, y + .9, z + .3), kind: 'open' } });
  // stream of troops walking right across the sand, looping by phase
  function troopStream(t, n, zBase, speed = .16, expr = 'effort') {
    for (let i = 0; i < n; i++) {
      const u = (t * speed + i / n) % 1;
      manWalk(i % 8, -3.7, 3.7, 0, zBase + (i % 3) * .55, u, t, expr);
    }
  }

  // ---------- OVERLAY ----------
  const ov = document.createElement('canvas'); ov.width = 1080; ov.height = 1920;
  ov.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:4;pointer-events:none';
  document.body.appendChild(ov);
  const og = ov.getContext('2d');
  function overlay(t) {
    og.setTransform(1, 0, 0, 1, 0, 0); og.globalAlpha = 1; og.clearRect(0, 0, 1080, 1920);
    const big = (txt, y, size, col = '#fff', alpha = 1) => {
      og.save(); og.globalAlpha = alpha; og.translate(540, y);
      og.font = `900 ${size}px Montserrat, sans-serif`; og.textAlign = 'center'; og.textBaseline = 'middle';
      og.lineJoin = 'round'; og.strokeStyle = 'rgba(8,22,38,.92)'; og.lineWidth = size / 7;
      og.strokeText(txt, 0, 0); og.fillStyle = col; og.fillText(txt, 0, 0); og.restore();
    };
    if (t < L.TLE(1)) { big('156,000 MEN', 205, 126, '#ffd27a'); big('ONE MORNING', 372, 116); }
    if (t >= L.TL_(2) && t < L.TLE(2)) { big('6 JUNE 1944', 210, 142, '#ffd27a'); big('LARGEST INVASION', 355, 104); }
    if (t >= L.TL_(3) && t < L.TLE(3)) { big('6,939', 210, 190, '#ffd27a'); big('VESSELS', 380, 140, '#a8dcff'); }
    if (t >= L.TL_(4) && t < L.TLE(4)) { big('11,590', 210, 190, '#ffd27a'); big('AIRCRAFT', 380, 132, '#a8dcff'); }
    if (t >= L.TL_(5) && t < L.TLE(5)) { big('23,400', 210, 190, '#ffd27a'); big('AIRBORNE', 380, 136); }
    if (t >= L.TL_(6) && t < L.TLE(6)) { big('LANDING CRAFT', 215, 112, '#ffd27a'); big('RACE IN', 355, 142); }
    if (t >= L.TL_(7) && t < L.TLE(7)) big('RAMPS FALL', 225, 152, '#ffb3a7');
    if (t >= L.TL_(8) && t < L.TLE(8)) big('FIVE BEACHES', 215, 132, '#ffd27a');
    if (t >= L.TL_(9) && t < L.TLE(9)) { big('50 MILES', 210, 176, '#ffd27a'); big('OF COAST', 378, 138); }
    if (t >= L.TL_(10) && t < L.TLE(10)) { big('73,000', 210, 190, '#ffd27a'); big('AMERICANS', 380, 126); }
    if (t >= L.TL_(11) && t < L.TLE(11)) { big('61,715', 210, 190, '#ffd27a'); big('BRITISH', 380, 142); }
    if (t >= L.TL_(12) && t < L.TLE(12)) { big('21,400', 210, 190, '#ffd27a'); big('CANADIANS', 380, 126); }
    if (t >= L.TL_(13) && t < L.TLE(13)) { big('TANKS', 210, 180, '#ffd27a'); big('ASHORE', 378, 142); }
    if (t >= L.TL_(14) && t < L.TLE(14)) { big('PAST THE', 210, 138, '#ffd27a'); big('OBSTACLES', 360, 132); }
    if (t >= L.TL_(15) && t < L.TLE(15)) { big('10,000+', 215, 168, '#e8e2d4'); big('CASUALTIES', 378, 118, '#c9c2b2'); }
    if (t >= L.TL_(16) && t < L.TLE(16)) { big('BY NIGHTFALL', 210, 118, '#ffd27a'); big('FIVE HELD', 360, 152, '#a8e6a1'); }
    if (t >= L.TL_(17) && t < L.TLE(17)) {
      const n = Math.round(lerp(0, 156000, ss(seg(t, L.TL_(17), L.TLE(17) - .25))));
      big(n.toLocaleString('en-US'), 210, 178, '#ffd27a'); big('MEN LANDED', 380, 126, '#a8e6a1');
    }
    if (t >= L.TL_(18)) { big('LIBERATION', 210, 142, '#ffd27a'); big('BEGINS', 362, 158, '#a8e6a1'); }
  }

  // ---------- SHOTS ----------
  const SHOTS = [
    [0, L.TLE(1), [.3, 1.55, 6.4, 0, 1.3, 0, 48], [.2, 1.45, 5.5, 0, 1.25, 0, 48], 'dawn', [0, 1.3, 0]],
    [L.TLE(1), L.TLE(2), [-1.2, 2.5, 10.6, .2, 1.9, -3, 49], [-.8, 2.3, 9.4, .2, 1.8, -3, 49], 'dawn', [.2, 1.7, -2]],
    [L.TLE(2), L.TLE(3), [1.0, 2.3, 10.2, 0, 1.8, -3, 49], [.7, 2.1, 9.0, 0, 1.7, -3, 49], 'dawn', [0, 1.6, -2]],
    [L.TLE(3), L.TLE(4), [-.6, 2.0, 9.4, .2, 2.3, -3, 49], [-.4, 1.9, 8.4, .2, 2.2, -3, 49], 'day', [.2, 2.0, -2]],
    [L.TLE(4), L.TLE(5), [.4, 2.2, 9.6, 0, 2.4, -3, 49], [.3, 2.05, 8.6, 0, 2.25, -3, 49], 'moon', [0, 2.2, -2]],
    [L.TLE(5), L.TLE(6), [0, 1.8, 8.6, 0, 1.5, -1, 48], [0, 1.65, 7.6, 0, 1.4, -1, 48], 'grey', [0, 1.4, -1]],
    [L.TLE(6), L.TLE(7), [.5, 1.65, 7.6, 0, 1.3, 0, 48], [.35, 1.55, 6.7, 0, 1.25, 0, 48], 'grey', [0, 1.25, 0]],
    [L.TLE(7), L.TLE(8), [-.8, 2.1, 10.4, .2, 2.0, -2, 49], [-.5, 1.95, 9.2, .2, 1.9, -2, 49], 'day', [.2, 1.9, -2]],
    [L.TLE(8), L.TLE(9), [-1.6, 2.7, 11.4, .3, 1.8, -3, 50], [1.2, 2.5, 10.6, -.2, 1.7, -3, 50], 'day', [0, 1.7, -2]],
    [L.TLE(9), L.TLE(10), [.4, 1.75, 8.2, 0, 1.45, 0, 48], [.3, 1.65, 7.3, 0, 1.4, 0, 48], 'day', [0, 1.4, 0]],
    [L.TLE(10), L.TLE(11), [-.4, 1.75, 8.2, 0, 1.45, 0, 48], [-.3, 1.65, 7.3, 0, 1.4, 0, 48], 'day', [0, 1.4, 0]],
    [L.TLE(11), L.TLE(12), [.4, 1.75, 8.2, 0, 1.45, 0, 48], [.3, 1.65, 7.3, 0, 1.4, 0, 48], 'day', [0, 1.4, 0]],
    [L.TLE(12), L.TLE(13), [-.7, 1.8, 8.8, .3, 1.35, -1, 48], [-.5, 1.7, 7.9, .3, 1.3, -1, 48], 'grey', [.3, 1.3, -1]],
    [L.TLE(13), L.TLE(14), [.6, 1.7, 8.4, 0, 1.3, 0, 48], [.4, 1.6, 7.5, 0, 1.25, 0, 48], 'grey', [0, 1.25, 0]],
    [L.TLE(14), L.TLE(15), [.3, 1.7, 7.8, 0, 1.35, 0, 48], [.2, 1.62, 7.0, 0, 1.3, 0, 48], 'drizzle', [0, 1.3, 0]],
    [L.TLE(15), L.TLE(16), [-.9, 2.2, 10.6, .2, 1.9, -2, 49], [-.6, 2.05, 9.5, .2, 1.8, -2, 49], 'dawn', [.2, 1.8, -2]],
    [L.TLE(16), L.TLE(17), [.3, 1.8, 8.6, 0, 1.5, -1, 48], [.2, 1.7, 7.7, 0, 1.45, -1, 48], 'day', [0, 1.45, -1]],
    [L.TLE(17), L.DUR, [-.6, 1.9, 9.2, .3, 1.6, -1, 48], [-.4, 1.8, 8.2, .3, 1.55, -1, 48], 'day', [.3, 1.5, -1]],
  ];
  const shotAt = t => { let s = SHOTS[0]; for (const q of SHOTS) if (t >= q[0]) s = q; return s; };
  const camAt = t => { const s = shotAt(t), u = ss(seg(t, s[0], s[1])); return s[2].map((a, i) => lerp(a, s[3][i], u)); };

  let curState = '';
  function update(ts, tc) {
    const t = tc, s = shotAt(t), idx = SHOTS.indexOf(s);
    const cam = camAt(ts);
    if (idx === 0) { const sh = Math.sin(t * 22) * .025 * (1 - clamp01(t / 2)); cam[0] += sh; cam[1] += sh * .6; }
    if (idx === 5 || idx === 6) { cam[1] += Math.sin(t * 2.4) * .05; cam[0] += Math.sin(t * 1.9) * .04; }
    place(ctx, cam);
    if (s[4] !== curState) { ctx.setState(s[4], false, true); curState = s[4]; ctx.setShadow({ cx: 0, cz: 0, half: 28, dist: 130 }); }
    overlay(t);
    hero.mesh.visible = true;
    for (const p of men) p.mesh.visible = false;
    BEACH.visible = ARMADA.visible = PLANES.visible = NIGHT.visible = VILLAGE.visible = false;
    craft1.visible = craft2.visible = craft3.visible = tank.visible = mapBoard.visible = heroPara.visible = false;
    signs.forEach(g => g.visible = false);
    flagUS.visible = flagUK.visible = flagCA.visible = flagFR.visible = flagUS2.visible = false;
    noSpray(); smokeAt(t, 0, -10, 0, false);
    craft1.rotation.set(0, 0, 0); craft2.rotation.set(0, 0, 0); craft3.rotation.set(0, 0, 0);
    setRamp(craft1, 0); setRamp(craft2, 0); setRamp(craft3, 0);
    tank.rotation.set(0, 0, 0);

    if (idx === 0) {                                    // HOOK: hero huge, craft + armada + planes behind
      BEACH.visible = ARMADA.visible = PLANES.visible = true; craft1.visible = true;
      setSurf(t); setArmada(t); setPlanes(t, 1.5);
      const u = ss(seg(t, 0, L.TLE(1)));
      craft1.position.set(1.75, Math.sin(t * 2.6) * .07, -4.7);
      craft1.rotation.set(Math.sin(t * 2.2) * .03, -.48, Math.sin(t * 2.6) * .035);
      setRamp(craft1, lerp(.25, .95, u));
      sprayBurst(1.7, .25, -2.2, clamp01((t % .9) / .9), 1.15);
      heroAt(-.42, 0, 1.25, t, 'proud', 1.05, {
        L: { p: V(-1.12, 1.3, 1.8), kind: 'open' }, R: { p: V(.4, 1.85, 1.7), kind: 'open' } }, .16,
        { yaw: .35, pitch: -.06, tilt: .04 });
      manAt(0, .62, 0, .55, t, 'effort', 1.5, null, .3);
      manAt(1, 1.75, 0, .15, t, 'effort', 1.7, null, .32);
      manAt(2, -2.0, 0, -.1, t, 'surprise', .9, armsUp(-2.0, 0, -.1, 1.7, .48), .18);
    } else if (idx === 1) {                             // 6 June 1944: armada at dawn, hero points
      BEACH.visible = ARMADA.visible = PLANES.visible = true;
      craft1.visible = craft2.visible = craft3.visible = true;
      setSurf(t); setArmada(t, .2); setPlanes(t, 1.3);
      const u = ss(seg(t, L.TL_(2), L.TLE(2)));
      craft1.position.set(lerp(-.4, .3, u), Math.sin(t * 2.5) * .07, -2.7); craft1.rotation.y = -.22;
      craft2.position.set(lerp(-3.6, -2.9, u), Math.sin(t * 2.3 + 2) * .07, -4.4); craft2.rotation.y = -.15;
      craft3.position.set(lerp(3.9, 3.2, u), Math.sin(t * 2.7 + 4) * .07, -4.8); craft3.rotation.y = -.3;
      heroAt(-1.15, 0, 1.1, t, 'proud', .85, pointHand(-1.15, 0, 1.1, .95), .12, { yaw: .5, pitch: -.1, tilt: 0 });
      manAt(0, .75, 0, .4, t, 'calm', 1.6, null, .14);
      manAt(1, 1.85, 0, -.2, t, 'effort', 1.8, null, .26);
    } else if (idx === 2) {                             // 6,939 vessels: horizon packed with ships
      BEACH.visible = ARMADA.visible = true; craft2.visible = craft3.visible = true;
      setSurf(t); setArmada(t, .3);
      craft2.position.set(-2.6, Math.sin(t * 2.4) * .07, -3.2); craft2.rotation.y = -.18;
      craft3.position.set(2.7, Math.sin(t * 2.6 + 3) * .07, -3.6); craft3.rotation.y = -.28;
      sprayBurst(-2.2, .2, -1.6, clamp01((t % 1) / 1), .9);
      heroAt(-.55, 0, 1.2, t, 'surprise', .95, armsUp(-.55, 0, 1.2, 1.82, .6), .1, { yaw: .4, pitch: -.14, tilt: 0 });
      manAt(0, .9, 0, .5, t, 'surprise', 1.5, armsUp(.9, 0, .5, 1.72, .5), .12);
      manAt(2, 1.95, 0, -.1, t, 'calm', 1.7, null, .12);
    } else if (idx === 3) {                             // 11,590 aircraft fill the sky
      BEACH.visible = ARMADA.visible = PLANES.visible = true;
      setSurf(t); setArmada(t); setPlanes(t + 7, 2.1);
      heroAt(-.7, 0, 1.15, t, 'surprise', .9, pointHand(-.7, 0, 1.15, .85), .08, { yaw: .45, pitch: -.42, tilt: 0 });
      manAt(0, .55, 0, .45, t, 'surprise', 1.4, armsUp(.55, 0, .45, 1.78, .52), .08, { yaw: .3, pitch: -.4, tilt: 0 });
      manAt(1, 1.7, 0, -.2, t, 'grin', 1.6, waveHand(1.7, 0, -.2, t, 2), .06);
    } else if (idx === 4) {                             // 23,400 airborne drop in darkness
      NIGHT.visible = PLANES.visible = true;
      setParas(t); setPlanes(t, 1.7);
      const u = ss(seg(t, L.TL_(5), L.TLE(5)));
      heroAt(lerp(-.5, -.15, u), lerp(3.1, .55, u), .9, t, 'effort', 1.2, {
        L: { p: V(-1.15, lerp(4.6, 2.05, u), 1.35), kind: 'grip' },
        R: { p: V(.35, lerp(4.6, 2.05, u), 1.35), kind: 'grip' } }, .14, { yaw: .3, pitch: .18, tilt: 0 });
      heroPara.visible = true;
      heroPara.position.set(lerp(-.5, -.15, u), lerp(3.1, .55, u) + 1.55, .9);
      heroPara.rotation.z = Math.sin(t * 2.2) * .12;
      manAt(0, 1.25, 0, .3, t, 'calm', 1.5, waveHand(1.25, 0, .3, t, 1), .08);
      manAt(1, -1.9, 0, -.2, t, 'effort', 1.1, null, .24);
    } else if (idx === 5) {                             // landing craft race through grey waves
      BEACH.visible = ARMADA.visible = true;
      craft1.visible = craft2.visible = craft3.visible = true;
      setSurf(t); setArmada(t);
      const u = ss(seg(t, L.TL_(6), L.TLE(6)));
      craft1.position.set(.25, Math.sin(t * 3.1) * .1, lerp(-5.2, -3.3, u));
      craft1.rotation.set(Math.sin(t * 2.8) * .045, -.16, Math.sin(t * 3.1) * .05);
      craft2.position.set(-2.9, Math.sin(t * 2.9 + 2) * .1, lerp(-5.6, -3.6, u)); craft2.rotation.y = -.1;
      craft3.position.set(2.95, Math.sin(t * 3.3 + 4) * .1, lerp(-5.9, -3.9, u)); craft3.rotation.y = -.24;
      sprayBurst(-1.5, .3, craft1.position.z + 2.2, clamp01((t % .7) / .7), 1.0);
      sprayBurst(1.5, .3, craft1.position.z + 2.2, clamp01(((t + .35) % .7) / .7), 1.0);
      heroAt(-.25, 1.5 + Math.sin(t * 3.1) * .1, craft1.position.z + .7, t, 'effort', 1.25, {
        L: { p: V(-1.05, 2.35, craft1.position.z + 1.15), kind: 'grip' },
        R: { p: V(.5, 2.4, craft1.position.z + 1.15), kind: 'grip' } }, .3);
      manAt(0, .85, 1.5, craft1.position.z + .35, t, 'worry', 1.4, null, .3);
      manAt(1, .25, 1.5, craft1.position.z - .5, t, 'effort', 1.3, null, .32);
    } else if (idx === 6) {                             // ramps fall, soldiers charge into surf
      BEACH.visible = ARMADA.visible = true; craft1.visible = craft2.visible = true;
      setSurf(t); setArmada(t);
      const u = ss(seg(t, L.TL_(7), L.TLE(7)));
      craft1.position.set(.85, Math.sin(t * 2.7) * .06, -3.6); craft1.rotation.y = -.28;
      setRamp(craft1, clamp01(u * 2.2));
      craft2.position.set(-2.85, Math.sin(t * 2.5 + 2) * .06, -3.7); craft2.rotation.y = -.14;
      setRamp(craft2, clamp01(u * 2.2 - .35));
      sprayBurst(.9, .25, -.4, clamp01((t % .8) / .8), 1.2);
      const hx = lerp(.1, -1.15, ss(clamp01(u * 1.25 - .12)));
      heroWalk(.1, -1.15, 0, 1.0, ss(clamp01(u * 1.25 - .12)), t, 'effort');
      troopStream(t, 6, .15, .2, 'effort');
      manAt(6, 1.9, 0, .9, t, 'effort', 1.65, null, .34);
    } else if (idx === 7) {                             // five beaches: map board + signs light up
      BEACH.visible = true; mapBoard.visible = true;
      signs.forEach(g => g.visible = true);
      setSurf(t);
      mapBoard.position.set(.35, .65, -3.6); mapBoard.rotation.y = -.14;
      const u = seg(t, L.TL_(8), L.TLE(8));
      signs.forEach((g, i) => {
        g.position.set(-2.9 + i * 1.45, 0, 1.65);
        g.scale.setScalar(.58);
        const lit = u * 5.6 > i + .4;
        g.userData.lamp.material = basic(lit ? 0x7ee787 : 0x8a8f96);
        g.position.y = lit ? Math.abs(Math.sin(t * 5 + i)) * .07 : 0;
      });
      heroAt(-1.55, 0, 1.35, t, 'proud', .8, pointHand(-1.55, 0, 1.35, 1.0), .1, { yaw: .55, pitch: -.08, tilt: 0 });
    } else if (idx === 8) {                             // fifty miles of coast, everywhere at once
      BEACH.visible = ARMADA.visible = PLANES.visible = true;
      craft1.visible = craft2.visible = craft3.visible = true;
      signs.forEach(g => g.visible = true);
      setSurf(t); setArmada(t, .25); setPlanes(t, 1.6);
      craft1.position.set(-2.5, Math.sin(t * 2.6) * .07, -3.0); craft1.rotation.y = -.2; setRamp(craft1, .9);
      craft2.position.set(.4, Math.sin(t * 2.8 + 2) * .07, -3.9); craft2.rotation.y = -.12; setRamp(craft2, .75);
      craft3.position.set(3.1, Math.sin(t * 2.5 + 4) * .07, -3.2); craft3.rotation.y = -.3; setRamp(craft3, .95);
      signs.forEach((g, i) => {
        g.position.set(-2.9 + i * 1.45, Math.abs(Math.sin(t * 4.4 + i * 1.3)) * .06, -.65);
        g.scale.setScalar(.66);
        g.userData.lamp.material = basic(0x7ee787);
      });
      sprayBurst(-1.8, .25, -1.0, clamp01((t % .85) / .85), 1.1);
      troopStream(t, 7, .9, .18, 'effort');
      heroAt(-.65, 0, 1.7, t, 'proud', 1.1, armsUp(-.65, 0, 1.7, 1.84, .58), .12);
    } else if (idx >= 9 && idx <= 11) {                 // national landings + flags
      BEACH.visible = ARMADA.visible = true; craft1.visible = true;
      const flag = idx === 9 ? flagUS : idx === 10 ? flagUK : flagCA;
      flag.visible = true; flag.position.set(-2.4, 0, -.7); waveFlag(flag, t, idx);
      setSurf(t); setArmada(t);
      craft1.position.set(-2.35, Math.sin(t * 2.6) * .06, -2.9); craft1.rotation.y = -.24; setRamp(craft1, .92);
      sprayBurst(-1.7, .25, -1.0, clamp01((t % .85) / .85), 1.0);
      heroAt(1.15, 0, 1.45, t, 'proud', 1.65, waveHand(1.15, 0, 1.45, t, idx), .1);
      troopStream(t, 6, .35, .17, 'effort');
      manAt(6, -.35, 0, 1.3, t, 'grin', 1.2, armsUp(-.35, 0, 1.3, 1.8, .52), .08);
    } else if (idx === 12) {                            // tanks roll ashore
      BEACH.visible = ARMADA.visible = true; craft1.visible = true; tank.visible = true;
      setSurf(t); setArmada(t);
      const u = ss(seg(t, L.TL_(13), L.TLE(13)));
      craft1.position.set(-2.7, Math.sin(t * 2.5) * .06, -3.1); craft1.rotation.y = -.35; setRamp(craft1, 1);
      const tx = lerp(-2.1, .95, u);
      tank.scale.setScalar(.86);
      tank.position.set(tx, Math.abs(Math.sin(t * 7)) * .035, -.15);
      tank.rotation.y = -.12;
      tankWheels.forEach(w => w.rotation.y = -tx * 2.4);
      smokeAt(t, tx - 1.5, 1.5, .55, true, -1.4);
      sprayBurst(tx + 1.6, .2, .9, clamp01((t % .75) / .75), .8);
      heroAt(1.22, 0, 1.95, t, 'effort', 2.1, {
        L: { p: V(.65, 1.5 + Math.sin(t * 6) * .12, 2.3), kind: 'open' },
        R: { p: V(1.75, 1.5 - Math.sin(t * 6) * .12, 2.3), kind: 'open' } }, .14);
      manWalk(0, -3.2, .2, 0, 1.5, u, t, 'effort');
      manWalk(1, -3.7, -.4, 0, -.15, u, t, 'effort');
    } else if (idx === 13) {                            // past steel obstacles to the dunes
      BEACH.visible = ARMADA.visible = true; tank.visible = true;
      setSurf(t); setArmada(t);
      const u = ss(seg(t, L.TL_(14), L.TLE(14)));
      tank.scale.setScalar(.86); tank.position.set(2.75, 0, -1.1); tank.rotation.y = -.5;
      heroWalk(-1.9, 1.25, 0, 1.3, u, t, 'effort');
      manWalk(0, -2.7, .5, 0, .5, clamp01(u * 1.1 - .08), t, 'effort');
      manWalk(1, -2.3, .95, 0, 2.0, clamp01(u * 1.1 - .16), t, 'effort');
      manWalk(2, -3.1, -.1, 0, -.3, clamp01(u * 1.1 - .24), t, 'effort');
      manAt(3, 2.0, 0, 1.0, t, 'effort', 2.0, pointHand(2.0, 0, 1.0, -.8), .2);
      sprayBurst(-2.2, .2, .2, clamp01((t % .9) / .9), .8);
    } else if (idx === 14) {                            // the cost: half-mast, bowed heads
      BEACH.visible = true; flagUS.visible = true; flagUK.visible = true;
      flagUS.position.set(.7, 0, -1.1); flagUK.position.set(-2.65, 0, -.9);
      waveFlag(flagUS, t, 0, .55); waveFlag(flagUK, t, 2, .55);
      setSurf(t);
      heroAt(-.45, 0, 1.2, t, 'tired', 1.15, {
        L: { p: V(-.85, .82, 1.6), kind: 'open' }, R: { p: V(-.05, .82, 1.6), kind: 'open' } }, .3,
        { yaw: .15, pitch: .5, tilt: 0 });
      manAt(0, .75, 0, .55, t, 'tired', 1.45, null, .34, { yaw: .1, pitch: .52, tilt: 0 });
      manAt(1, -1.7, 0, .35, t, 'tired', 1.0, null, .34, { yaw: .2, pitch: .52, tilt: 0 });
      manAt(2, 1.75, 0, -.05, t, 'calm', 1.7, null, .3, { yaw: 0, pitch: .48, tilt: 0 });
    } else if (idx === 15) {                            // by nightfall, five beaches held
      BEACH.visible = ARMADA.visible = true;
      signs.forEach(g => g.visible = true);
      flagUS.visible = true; flagFR.visible = true;
      flagUS.position.set(-2.9, 0, -.9); flagFR.position.set(.55, 0, -1.3);
      waveFlag(flagUS, t, 1); waveFlag(flagFR, t, 3);
      setSurf(t); setArmada(t);
      signs.forEach((g, i) => {
        g.position.set(-2.9 + i * 1.45, Math.abs(Math.sin(t * 4.6 + i * 1.2)) * .08, -.55);
        g.scale.setScalar(.66);
        g.userData.lamp.material = basic(0x7ee787);
      });
      heroAt(-.55, Math.abs(Math.sin(t * 4.4)) * .1, 1.55, t, 'grin', 1.2,
        armsUp(-.55, Math.abs(Math.sin(t * 4.4)) * .1, 1.55, 1.86, .56), .06);
      manAt(0, .85, Math.abs(Math.sin(t * 4.6 + 1.5)) * .1, 1.1, t, 'laugh', 1.45,
        armsUp(.85, Math.abs(Math.sin(t * 4.6 + 1.5)) * .1, 1.1, 1.84, .52), .05);
    } else if (idx === 16) {                            // 156,000 landed: counter + crowd + armada
      BEACH.visible = ARMADA.visible = PLANES.visible = true;
      craft1.visible = craft2.visible = true; tank.visible = true;
      flagUS.visible = true; flagUK.visible = true; flagCA.visible = true;
      flagUS.position.set(.95, 0, -1.15); flagUK.position.set(-2.85, 0, -1.1); flagCA.position.set(-1.05, 0, -1.75);
      waveFlag(flagUS, t, 0); waveFlag(flagUK, t, 2); waveFlag(flagCA, t, 4);
      setSurf(t); setArmada(t, .22); setPlanes(t, 1.5);
      craft1.position.set(-2.4, Math.sin(t * 2.6) * .06, -3.2); craft1.rotation.y = -.22; setRamp(craft1, .95);
      craft2.position.set(2.6, Math.sin(t * 2.8 + 2) * .06, -3.8); craft2.rotation.y = -.3; setRamp(craft2, .9);
      tank.scale.setScalar(.86); tank.position.set(2.15, 0, -.15); tank.rotation.y = -.35;
      heroAt(-.75, Math.abs(Math.sin(t * 4.4)) * .1, 1.5, t, 'laugh', 1.2,
        armsUp(-.75, Math.abs(Math.sin(t * 4.4)) * .1, 1.5, 1.88, .58), .05);
      troopStream(t, 6, .55, .15, 'grin');
      manAt(6, .65, Math.abs(Math.sin(t * 4.6 + 2)) * .12, 1.35, t, 'laugh', 1.4,
        armsUp(.65, Math.abs(Math.sin(t * 4.6 + 2)) * .12, 1.35, 1.86, .54), .05);
    } else {                                            // liberation of Western Europe begins
      VILLAGE.visible = PLANES.visible = true; tank.visible = true;
      VILLAGE.position.set(0, 0, -1.6);
      flagFR.visible = true; flagUS2.visible = true;
      flagFR.position.set(.5, 0, -1.1); flagUS2.position.set(-2.85, 0, -.7);
      waveFlag(flagFR, t, 1); waveFlag(flagUS2, t, 3);
      setPlanes(t, 1.35);
      const u = ss(seg(t, L.TL_(18), L.DUR));
      const tx = lerp(-2.6, .9, u);
      tank.scale.setScalar(.84); tank.position.set(tx, Math.abs(Math.sin(t * 7)) * .035, .95); tank.rotation.y = -.06;
      tankWheels.forEach(w => w.rotation.y = -tx * 2.4);
      smokeAt(t, tx - 1.5, 1.6, 1.55, true, -1.3);
      heroWalk(-1.9, 1.55, 0, 2.6, u, t, 'grin');
      manWalk(0, -2.7, .75, 0, 2.9, clamp01(u * 1.08 - .06), t, 'grin');
      manWalk(1, -3.3, .15, 0, .75, clamp01(u * 1.08 - .14), t, 'effort');
      manAt(2, 2.0, 0, .9, t, 'laugh', 2.2, waveHand(2.0, 0, .9, t, 2), .05);
      manAt(3, -1.6, 0, .55, t, 'grin', 1.9, waveHand(-1.6, 0, .55, t, 4), .05);
    }
    ctx.setFocus(V(...s[5]), { range: 3.8, max: 4 });
  }

  return {
    dur: L.DUR, camAt, update,
    cuts: SHOTS.slice(1).map(s => ({ t: s[0], why: 'new sentence moment' })),
    noDof: [], mbMin: () => 2,
  };
}
