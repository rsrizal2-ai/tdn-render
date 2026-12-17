// Shackleton — Endurance, 28 men, 497 days without solid ground, zero lost.
// One acted moment per sentence, keyed to word indices (Helio VO).
// Custom LIGHT sets: Weddell pack ice + three-masted Endurance, ice camp,
// open storm sea + James Caird, Elephant Island, South Georgia mountains,
// Stromness, rescue steamer Yelcho. Hero LARGE in hook/key shots.
import * as THREE from 'three';
import * as L from './core/layout.js';
import { place, seg, ss } from './core/cam.js';
import * as R6 from './cast/figure.js';
import { CAST_CIVIL as CIV, vary, exOf } from './cast/costumes_civil.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const lerp = (a, b, u) => a + (b - a) * u;
const clamp01 = u => Math.max(0, Math.min(1, u));
let seed = 2819; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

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
  const snowM = mat(0xeef4fb), iceM = mat(0xbfe0f2, { flatShading: true }), iceD = mat(0x7fb8dc, { flatShading: true });
  const iceW = mat(0xffffff, { flatShading: true }), seaM = mat(0x14486e, { roughness: .55 });
  const rockM = [0x5c5a60, 0x6e6a66, 0x4a4c54, 0x7a746c].map(c => mat(c, { flatShading: true }));
  const timberM = mat(0x5a3d24), hullM = mat(0x2c2018), deckM = mat(0x8a6a48);
  const steelM = mat(0x9aa2ac, { metalness: .6, roughness: .38 }), darkM = mat(0x23262c);
  const redM = mat(0xb8282e), creamM = mat(0xf2ead8);
  function chunk(p, r, x, y, z, m = iceM) {
    const q = put(p, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), m), x, y, z);
    q.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3);
    q.scale.set(1 + rnd() * .6, .65 + rnd() * .55, .8 + rnd() * .4);
    return q;
  }
  function textPlate(txt, w, h, bg, fg, size = 92) {
    const c = document.createElement('canvas'); c.width = 1024; c.height = Math.round(1024 * h / w);
    const g = c.getContext('2d');
    g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `900 ${size}px Montserrat, sans-serif`;
    g.fillText(txt, c.width / 2, c.height / 2 + 4);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    return new THREE.Mesh(new THREE.PlaneGeometry(w, h),
      new THREE.MeshStandardMaterial({ map: tex, roughness: .85, side: THREE.DoubleSide }));
  }
  function rope(p, a, b, r = .022, m = darkM) {
    const d = b.clone().sub(a), len = d.length();
    const q = put(p, new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 5), m), 0, 0, 0, false);
    q.position.copy(a).addScaledVector(d, .5);
    q.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
    return q;
  }

  // ---------- ICE FIELD (pack ice, ridges, bergs, crack) ----------
  const ICE = new THREE.Group(); ctx.scene.add(ICE);
  const crackL = new THREE.Group(), crackR = new THREE.Group();
  {
    const floor = put(ICE, new THREE.Mesh(new THREE.PlaneGeometry(90, 46), snowM), 0, 0, -8, false);
    floor.rotation.x = -Math.PI / 2;
    for (let i = 0; i < 70; i++) {                       // scattered floe chunks
      const x = -16 + rnd() * 32, z = -13 + rnd() * 17;
      if (Math.abs(x) < 4.6 && z > -4) continue;
      chunk(ICE, .22 + rnd() * .75, x, .12, z, i % 3 ? iceM : iceW);
    }
    for (let i = 0; i < 9; i++) {                        // distant bergs
      const b = chunk(ICE, 1.6 + rnd() * 2.6, -24 + i * 6 + rnd() * 3, .7, -17 - rnd() * 6, i % 2 ? iceD : iceM);
      b.scale.y = 1.15 + rnd() * .8;
    }
    for (const s of [-1, 1])                              // pressure ridges flanking centre
      for (let i = 0; i < 16; i++)
        chunk(ICE, .4 + rnd() * .8, s * (5.6 + rnd() * 2.4), .3 + rnd() * .5, -9 + i * .95 + rnd() * .5, i % 2 ? iceW : iceD);
    // split-floe slabs (shot 6): two plates that separate over dark water
    const water = put(ICE, new THREE.Mesh(new THREE.PlaneGeometry(30, 9), seaM), 0, -.06, 0, false);
    water.rotation.x = -Math.PI / 2; water.name = 'crackwater';
    for (const [grp, s] of [[crackL, -1], [crackR, 1]]) {
      ICE.add(grp);
      box(grp, 9, .34, 7.5, snowM, s * 4.5, .1, 0);
      for (let i = 0; i < 14; i++) chunk(grp, .25 + rnd() * .55, s * (1 + rnd() * 7.5), .34, -3 + rnd() * 6, i % 2 ? iceM : iceW);
    }
    for (let i = 0; i < 20; i++) { const fx = -8 + rnd() * 16; if (Math.abs(fx) < 2.0) continue;
      chunk(ICE, .45 + rnd() * .85, fx, .14, 2.4 + rnd() * 2.4, i % 2 ? iceD : iceM); }
    crackL.visible = crackR.visible = false; water.visible = false;
    ICE.userData.water = water;
  }
  // squeeze chunks that close on the ship (shots 2-3)
  const squeeze = [];
  for (let i = 0; i < 22; i++) {
    const s = i % 2 ? 1 : -1;
    const q = chunk(ctx.scene, .5 + rnd() * .85, 0, -10, 0, i % 3 ? iceM : iceW);
    q.userData = { s, z: -4.6 + rnd() * 5.5, y: .25 + rnd() * .8, ph: rnd() };
    squeeze.push(q);
  }
  function setSqueeze(u, cx = 0) {
    squeeze.forEach(q => {
      const d = q.userData;
      q.visible = u > 0;
      q.position.set(cx + d.s * lerp(7.5, 3.1 + d.ph * 1.1, u), d.y + u * .55, d.z);
      q.rotation.z = d.s * u * .5; q.rotation.x = u * (1 + d.ph);
    });
  }
  // snowfall
  const snow = [];
  for (let i = 0; i < 90; i++) {
    const s = sph(ctx.scene, .035 + rnd() * .04, basic(0xffffff, { transparent: true, opacity: .85 }), 0, -10, 0, 6, 5);
    s.castShadow = false;
    s.userData = { x: -7 + rnd() * 14, z: -5 + rnd() * 8, ph: rnd(), sp: .55 + rnd() * .8, drift: .4 + rnd() * .9 };
    snow.push(s);
  }
  function snowfall(t, on, wind = 1) {
    snow.forEach(s => {
      s.visible = on; if (!on) return;
      const d = s.userData, u = (t * d.sp * .16 + d.ph) % 1;
      s.position.set(d.x + Math.sin(t * 1.3 + d.ph * 9) * .5 + u * d.drift * wind * 2.2, 6.4 - u * 6.6, d.z);
    });
  }
  // spray / foam burst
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

  // ---------- ENDURANCE (three-masted barquentine) ----------
  const ship = new THREE.Group(); ctx.scene.add(ship);
  const masts = [];
  {
    const hull = new THREE.Group(); ship.add(hull);
    box(hull, 7.6, 1.25, 1.9, hullM, 0, .95, 0);                       // hull body
    const bow = cone(hull, .95, 2.0, hullM, 4.55, .95, 0, 4); bow.rotation.set(0, Math.PI / 4, -Math.PI / 2); bow.scale.set(1, 1, .68);
    const stern = box(hull, 1.0, 1.5, 1.8, hullM, -4.0, 1.1, 0); stern.rotation.z = .16;
    box(hull, 8.3, .16, 2.05, deckM, .1, 1.62, 0);                     // deck
    box(hull, 7.7, .3, 1.96, redM, 0, .42, 0);                         // waterline band
    box(hull, 7.7, .12, 1.96, creamM, 0, 1.5, 0);                      // sheer stripe
    for (let i = 0; i < 7; i++) box(hull, .34, .3, .06, basic(0xffd98a), -3 + i * 1.02, 1.12, .97); // lit ports
    const name = textPlate('ENDURANCE', 3.4, .52, '#2c2018', '#f2ead8', 118);
    put(hull, name, .4, .95, 1.0);
    box(hull, 1.7, .85, 1.5, mat(0x6e4a2e), -2.5, 2.1, 0);             // deckhouse
    box(hull, 1.74, .14, 1.54, darkM, -2.5, 2.58, 0);
    for (let i = 0; i < 3; i++) box(hull, .3, .34, .05, basic(0xffd98a), -3.05 + i * .55, 2.15, .77);
    cyl(hull, .3, .36, 1.7, darkM, -1.1, 2.7, 0, 14);                  // funnel
    cyl(hull, .32, .32, .3, redM, -1.1, 3.42, 0, 14);
    const bowSpr = cyl(hull, .05, .08, 2.6, timberM, 5.3, 2.2, 0, 7); bowSpr.rotation.z = 1.05;
    // three masts with yards + furled sails; foremast falls in the crush
    [[2.7, 6.4], [.5, 7.0], [-2.9, 5.6]].forEach(([x, h], mi) => {
      const m = new THREE.Group(); m.position.set(x, 1.6, 0); hull.add(m); masts.push(m);
      cyl(m, .055, .1, h, timberM, 0, h / 2, 0, 8);
      const yards = mi === 2 ? [3.4, 4.6] : [2.6, 3.9, 5.1];
      yards.forEach((y, yi) => {
        if (y > h - .4) return;
        const w = 3.3 - yi * .75;
        const yd = cyl(m, .035, .035, w, timberM, 0, y, 0, 6); yd.rotation.x = Math.PI / 2;
        const sail = cyl(m, .13, .13, w * .92, creamM, 0, y - .16, 0, 8); sail.rotation.x = Math.PI / 2;
        rope(m, V(0, y + .9, 0), V(0, y, w / 2), .014); rope(m, V(0, y + .9, 0), V(0, y, -w / 2), .014);
      });
      const flag = box(m, .62, .34, .03, mi === 1 ? redM : mat(0x1c3f8c), .33, h - .2, 0);
      flag.name = 'flag';
    });
    rope(hull, V(2.7, 7.6, 0), V(6.2, 2.6, 0), .016); rope(hull, V(.5, 8.2, 0), V(2.7, 7.4, 0), .016);
    rope(hull, V(-2.9, 6.8, 0), V(.5, 8.0, 0), .016); rope(hull, V(-2.9, 6.8, 0), V(-4.4, 2.0, 0), .016);
    // lifeboat on davits amidships
    const lb = box(hull, 1.9, .42, .62, creamM, .6, 2.15, .95); lb.rotation.z = .03;
    box(hull, 1.94, .1, .66, redM, .6, 2.38, .95);
  }
  // smoke puffs (funnel / stove / steamer)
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

  // ---------- BOATS (James Caird + sisters) ----------
  function makeBoat(scale = 1, sailCol = 0xf2ead8) {
    const b = new THREE.Group();
    const hull = box(b, 3.1, .62, 1.05, mat(0x7a5230), 0, .42, 0);
    const bow = cone(b, .52, 1.15, mat(0x7a5230), 2.05, .42, 0, 4); bow.rotation.set(0, Math.PI / 4, -Math.PI / 2); bow.scale.z = .62;
    const stern = cone(b, .5, .95, mat(0x6e4a2e), -1.95, .42, 0, 4); stern.rotation.set(0, Math.PI / 4, Math.PI / 2); stern.scale.z = .62;
    box(b, 3.16, .12, 1.1, redM, 0, .74, 0);                            // gunwale stripe
    box(b, 2.9, .1, .9, deckM, 0, .66, 0);                              // thwarts deck
    for (let i = 0; i < 4; i++) box(b, .16, .09, .92, timberM, -1.2 + i * .8, .76, 0);
    const mast = cyl(b, .04, .06, 3.1, timberM, .55, 2.2, 0, 7);
    const boom = cyl(b, .03, .03, 2.5, timberM, -.55, 1.15, 0, 6); boom.rotation.z = Math.PI / 2 - .12;
    // triangular sail (canvas plane, double side)
    const shape = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(0, 2.55), new THREE.Vector2(-2.25, .28)]);
    const sail = put(b, new THREE.Mesh(new THREE.ShapeGeometry(shape),
      mat(sailCol, { side: THREE.DoubleSide })), .5, 1.05, .02);
    sail.name = 'sail';
    rope(b, V(.55, 3.7, 0), V(2.5, .8, 0), .015); rope(b, V(.55, 3.7, 0), V(-2.3, .8, 0), .015);
    const flag = box(b, .5, .28, .025, redM, .82, 3.55, 0); flag.name = 'flag';
    b.scale.setScalar(scale);
    b.userData.sail = sail; b.userData.flag = flag;
    ctx.scene.add(b);
    return b;
  }
  const caird = makeBoat(1.12), boat2 = makeBoat(.95, 0xe8dcc2), boat3 = makeBoat(.9, 0xdccfb2);
  // oars
  const oars = [];
  for (let i = 0; i < 4; i++) {
    const o = new THREE.Group();
    const sh = cyl(o, .025, .025, 1.9, timberM, 0, 0, 0, 6); sh.rotation.z = Math.PI / 2;
    box(o, .55, .16, .04, timberM, 1.15, 0, 0);
    ctx.scene.add(o); oars.push(o);
  }

  // ---------- CAMP (tents, crates, sled, stove) ----------
  const CAMP = new THREE.Group(); ctx.scene.add(CAMP);
  function tent(p, x, z, col, ry = 0, s = 1) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; g.scale.setScalar(s); p.add(g);
    const roof = cyl(g, .03, 1.25, 2.3, mat(col), 0, .78, 0, 4);
    roof.rotation.set(0, Math.PI / 4, Math.PI / 2); roof.scale.set(1, 1, .72);
    box(g, .62, .85, .06, darkM, 0, .44, .83);
    cyl(g, .03, .03, 1.5, timberM, 0, .75, .86, 6);
    return g;
  }
  {
    tent(CAMP, -2.7, -1.5, 0xc9a86a, .3, 1.3); tent(CAMP, 2.9, -1.8, 0xa89070, -.25, 1.15);
    tent(CAMP, .2, -3.6, 0xcbb894, .1, 1.0);
  }
  const crateG = new THREE.Group(); ctx.scene.add(crateG);
  function crate(p, x, y, z, s = 1, ry = 0) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(s); p.add(g);
    box(g, .95, .72, .72, mat(0xa97a4e), 0, .36, 0);
    for (const yy of [.12, .62]) box(g, .99, .09, .76, timberM, 0, yy, 0);
    box(g, .09, .74, .76, timberM, -.42, .36, 0); box(g, .09, .74, .76, timberM, .42, .36, 0);
    return g;
  }
  crate(crateG, -1.9, 0, -.6, 1, .3); crate(crateG, -1.15, 0, -.9, .85, -.2);
  crate(crateG, -1.6, .72, -.75, .8, .5); crate(crateG, 2.4, 0, -.5, .95, -.35);
  crate(crateG, 3.15, 0, -1.1, .8, .2);
  const stove = new THREE.Group(); CAMP.add(stove); stove.position.set(.4, 0, -.8);
  cyl(stove, .34, .4, .62, darkM, 0, .36, 0, 12);
  cyl(stove, .07, .07, 1.15, darkM, 0, 1.15, 0, 8);
  { const glow = sph(stove, .16, basic(0xffa63e), 0, .42, .36, 10, 8); glow.scale.z = .35; glow.castShadow = false; }
  const sled = new THREE.Group(); ctx.scene.add(sled);
  for (const s of [-1, 1]) { const r = box(sled, 2.5, .09, .09, timberM, 0, .12, s * .42); r.rotation.z = .02;
    const tip = box(sled, .55, .08, .08, timberM, 1.42, .3, s * .42); tip.rotation.z = .65; }
  for (let i = 0; i < 6; i++) box(sled, .14, .07, .95, deckM, -1.05 + i * .42, .3, 0);
  crate(sled, -.45, .34, 0, .95, .06); crate(sled, .55, .34, 0, .8, -.1);

  // ---------- SEA (storm waves) ----------
  const SEA = new THREE.Group(); ctx.scene.add(SEA);
  const waves = [];
  {
    const sea = put(SEA, new THREE.Mesh(new THREE.PlaneGeometry(90, 46), seaM), 0, -.25, -8, false);
    sea.rotation.x = -Math.PI / 2;
    for (let i = 0; i < 26; i++) {
      const w = new THREE.Group();
      const body = sph(w, 1, mat(i % 2 ? 0x1a5a86 : 0x22689a, { flatShading: true }), 0, 0, 0, 10, 7);
      body.scale.set(2.6 + rnd() * 2.2, .85 + rnd() * .7, 1.1);
      const cap = sph(w, .8, iceW, .4, .62, .1, 9, 6); cap.scale.set(2.0, .34, .8);
      w.userData = { x: -17 + rnd() * 34, z: -13 + rnd() * 15, ph: rnd() * 6.28, sp: .7 + rnd() * .7 };
      if (Math.abs(w.userData.x) < 4 && w.userData.z > -4.5) w.userData.z -= 5;
      SEA.add(w); waves.push(w);
    }
    for (let i = 0; i < 12; i++) chunk(SEA, .4 + rnd() * .9, -15 + rnd() * 30, .05, -12 + rnd() * 13, iceM);
  }
  function setWaves(t, amp = 1) {
    waves.forEach(w => {
      const d = w.userData;
      w.position.set(d.x + Math.sin(t * d.sp * .5 + d.ph) * 1.1, -.55 + Math.sin(t * d.sp + d.ph) * .5 * amp, d.z);
      w.rotation.z = Math.sin(t * d.sp + d.ph) * .07 * amp;
    });
  }

  // ---------- ISLAND (Elephant Island / empty coast) ----------
  const ISLE = new THREE.Group(); ctx.scene.add(ISLE);
  {
    const shore = put(ISLE, new THREE.Mesh(new THREE.PlaneGeometry(60, 30), mat(0x8a8478)), 0, -.02, -4, false);
    shore.rotation.x = -Math.PI / 2;
    for (let i = 0; i < 55; i++) {
      let rx = -13 + rnd() * 26, rz = -8 + rnd() * 10;
      if (Math.abs(rx) < 4.2 && rz > -2.2) rz = -2.2 - rnd() * 3;
      const r = put(ISLE, new THREE.Mesh(new THREE.DodecahedronGeometry(.25 + rnd() * .8, 0), rockM[i % 4]), rx, .18, rz);
      r.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); r.scale.y = .65;
    }
    for (let i = 0; i < 6; i++) {                       // dark cliffs with snow caps
      const c = cone(ISLE, 2.6 + rnd() * 2.2, 5.5 + rnd() * 3.5, rockM[i % 3], -15 + i * 6 + rnd() * 2, 2.2, -12 - rnd() * 3, 6);
      c.scale.z = .62;
      const cap = cone(ISLE, 1.1 + rnd() * .8, 1.9, iceW, c.position.x, c.position.y + 2.6, c.position.z, 6);
      cap.scale.z = .62;
    }
    const seaEdge = put(ISLE, new THREE.Mesh(new THREE.PlaneGeometry(70, 9), seaM), 0, -.18, 11.5, false);
    seaEdge.rotation.x = -Math.PI / 2;
    for (let i = 0; i < 16; i++) chunk(ISLE, .3 + rnd() * .7, -14 + rnd() * 28, .02, 3.4 + rnd() * 3.5, iceM);
    // upturned-boat hut (the 22 men's shelter)
    const hut = new THREE.Group(); hut.position.set(-3.6, 0, -2.7); hut.rotation.y = .35; ISLE.add(hut);
    box(hut, 3.4, .75, 1.7, rockM[1], 0, .38, 0);
    const roofB = box(hut, 3.7, .55, 1.95, mat(0x7a5230), 0, 1.05, 0); roofB.rotation.z = .04;
    box(hut, 3.74, .14, 1.99, redM, 0, .82, 0);
    box(hut, .7, .8, .07, darkM, .9, .42, .87);
    const hGlow = box(hut, .34, .34, .05, basic(0xffd98a), -.8, .5, .87); hGlow.castShadow = false;
    cyl(hut, .05, .05, 1.0, darkM, -1.3, 1.7, 0, 7);
    tent(ISLE, 4.1, -3.1, 0xd8c9a3, -.3, 1.0);
    cyl(ISLE, .035, .05, 3.6, timberM, 2.2, 1.8, -2.2, 7);      // signal flag pole
    const sf = box(ISLE, .85, .5, .03, redM, 2.65, 3.3, -2.2); sf.name = 'sigflag';
    ISLE.userData.sigflag = sf;
  }

  // ---------- MOUNTAIN + STROMNESS ----------
  const MTN = new THREE.Group(); ctx.scene.add(MTN);
  {
    const slope = box(MTN, 34, .5, 15, snowM, 0, 1.15, -4.5); slope.rotation.z = .30;
    for (let i = 0; i < 7; i++) {
      const p = cone(MTN, 3 + rnd() * 2.6, 7 + rnd() * 4, i % 2 ? iceD : mat(0x8fb8d8, { flatShading: true }),
        -17 + i * 5.6 + rnd() * 2, 3.4, -13 - rnd() * 3, 6);
      p.scale.z = .6;
      const cap = cone(MTN, 1.2, 2.2, iceW, p.position.x, p.position.y + 3.4, p.position.z, 6); cap.scale.z = .6;
    }
    for (let i = 0; i < 34; i++) chunk(MTN, .22 + rnd() * .6, -13 + rnd() * 26, .3 + rnd() * 2.6, -6 + rnd() * 7, i % 2 ? iceW : iceM);
    const flat = put(MTN, new THREE.Mesh(new THREE.PlaneGeometry(70, 26), snowM), 0, -.04, 2, false);
    flat.rotation.x = -Math.PI / 2;
  }
  const STROM = new THREE.Group(); ctx.scene.add(STROM);
  {
    const gnd = put(STROM, new THREE.Mesh(new THREE.PlaneGeometry(70, 30), mat(0x9aa48e)), 0, -.02, -4, false);
    gnd.rotation.x = -Math.PI / 2;
    const seaE = put(STROM, new THREE.Mesh(new THREE.PlaneGeometry(70, 9), seaM), 0, -.15, 11.5, false);
    seaE.rotation.x = -Math.PI / 2;
    [[-4.6, -3.4, 0xb84a2e], [-1.2, -4.4, 0xe8e0cc], [2.6, -3.8, 0x3f6a8c], [5.8, -4.6, 0xd8a41e], [.6, -6.4, 0xe8e0cc]].forEach(([x, z, c]) => {
      box(STROM, 2.5, 1.5, 1.9, mat(c), x, .75, z);
      const rf = cyl(STROM, .03, 1.55, 2.7, darkM, x, 1.95, z, 4);
      rf.rotation.set(0, Math.PI / 4, Math.PI / 2); rf.scale.set(1, 1, .66);
      box(STROM, .55, .95, .06, darkM, x - .5, .5, z + .97);
      const win = box(STROM, .5, .5, .05, basic(0xffd98a), x + .55, .9, z + .97); win.castShadow = false;
    });
    cyl(STROM, .22, .3, 4.6, redM, 4.4, 2.3, -5.6, 12);          // factory chimney
    for (let i = 0; i < 5; i++) cone(STROM, 1.8 + rnd() * 1.6, 4.5 + rnd() * 3, mat(0x6e7a72, { flatShading: true }),
      -15 + i * 7.5, 1.8, -11 - rnd() * 3, 6).scale.z = .6;
    const sign = textPlate('STROMNESS', 3.2, .62, '#3a2c1c', '#f2ead8', 104);
    put(STROM, sign, -1.2, 2.35, -3.35);
    // waiting-men board (shot 13): island silhouette + 22 tally
    const board = new THREE.Group(); board.position.set(1.62, 0, -.1); board.scale.setScalar(.88); board.rotation.y = -.3; STROM.add(board);
    box(board, 1.9, 2.3, .1, mat(0x2e3a34), 0, 1.45, 0);
    box(board, 2.02, .12, .14, timberM, 0, 2.64, 0);
    const isle = cone(board, .55, .95, iceW, -.35, 1.95, .08, 6); isle.scale.z = .25;
    board.userData.marks = [];
    for (let i = 0; i < 22; i++) {
      const m = box(board, .04, .2, .025, basic(0xffd27a), -.66 + (i % 8) * .19, 1.3 - Math.floor(i / 8) * .36, .07);
      m.rotation.z = (i % 5 === 4) ? 1.1 : 0;
      board.userData.marks.push(m);
    }
    STROM.userData.board = board;
  }

  // ---------- YELCHO (rescue steamer) ----------
  const yelcho = new THREE.Group(); ctx.scene.add(yelcho);
  {
    box(yelcho, 6.4, 1.15, 1.7, mat(0x24303c), 0, .85, 0);
    const bow = cone(yelcho, .85, 1.8, mat(0x24303c), 3.95, .85, 0, 4);
    bow.rotation.set(0, Math.PI / 4, -Math.PI / 2); bow.scale.z = .66;
    box(yelcho, 6.5, .14, 1.78, creamM, 0, 1.46, 0);
    box(yelcho, 6.45, .26, 1.74, redM, 0, .36, 0);
    box(yelcho, 2.2, .95, 1.4, creamM, -.6, 1.95, 0);
    for (let i = 0; i < 4; i++) box(yelcho, .34, .36, .05, basic(0xffd98a), -1.35 + i * .52, 2.05, .72);
    cyl(yelcho, .3, .36, 1.9, darkM, -1.9, 2.8, 0, 14);
    cyl(yelcho, .32, .32, .32, redM, -1.9, 3.62, 0, 14);
    cyl(yelcho, .045, .07, 4.4, timberM, 2.3, 3.4, 0, 7);
    const yf = box(yelcho, .8, .42, .03, redM, 2.72, 5.3, 0); yf.name = 'flag';
    const name = textPlate('YELCHO', 2.2, .5, '#24303c', '#f2ead8', 128);
    put(yelcho, name, .7, .9, .88);
    const lamp = sph(yelcho, .13, basic(0xfff0c0), 3.2, 2.2, .5, 10, 8); lamp.castShadow = false;
  }
  // ice wall that turns rescue ships back (shot 14)
  const iceWall = new THREE.Group(); ctx.scene.add(iceWall);
  for (let i = 0; i < 26; i++)
    chunk(iceWall, .55 + rnd() * 1.0, -7 + rnd() * 14, .4 + rnd() * 1.1, 0, i % 2 ? iceW : iceD);

  // ---------- CAST ----------
  const hero = R6.make(ctx, CIV.worker_miner);
  const manDefs = ['worker_big', 'worker_miner', 'worker_small', 'worker_miner', 'worker_big', 'worker_small', 'worker_miner', 'worker_big'];
  const men = manDefs.map(k => R6.make(ctx, CIV[k]));
  const E = (def, name, t, s) => R6.expr({ ...exOf(def, name, R6.EX), blink: R6.blink(t, s) });
  function standFig(f, def, x, y, z, t, expr = 'calm', yaw = 1.35, hands = null, lean = 0, seedN = 5, head = null) {
    f.mesh.visible = true;
    let H = R6.stand(f.G, [x, y, z], yaw, t, { seed: seedN });
    H.lean = lean; if (hands) H.hands = hands; if (head) H.head = head;
    f.draw({ ...H, E: E(def, expr, t, seedN) }, { t });
  }
  // hero red scarf + fur hood ring, follows hero anchor each shot
  const scarf = new THREE.Group(); ctx.scene.add(scarf);
  { const ring = put(scarf, new THREE.Mesh(new THREE.TorusGeometry(.125, .038, 8, 18), redM), 0, 0, 0);
    ring.rotation.x = Math.PI / 2 - .25; ring.visible = false;
    const tail = box(scarf, .12, .44, .04, redM, .24, -.1, .1); tail.rotation.z = .22; }
  let heroAnchor = null;
  const heroAt = (x, y, z, t, expr, yaw, hands, lean, head) => {
    heroAnchor = [x, y, z];
    standFig(hero, CIV.worker_miner, x, y, z, t, expr, yaw, hands, lean, 5, head);
  };
  function manAt(i, x, y, z, t, expr = 'calm', yaw = 1.35, hands = null, lean = 0, head = null) {
    standFig(men[i], CIV[manDefs[i]], x, y, z, t, expr, yaw, hands, lean, i + 2, head);
  }
  function walkFig(f, def, x0, x1, y, z, u, t, expr = 'calm', handsFn = null, seedN = 5, y1 = null) {
    f.mesh.visible = true;
    const dir = Math.sign(x1 - x0 || 1);
    const yy = y1 === null ? y : lerp(y, y1, u);
    const path = q => V(x0 + q * dir, yy, z);
    let H = R6.walk(f.G, path, u * Math.abs(x1 - x0), { stride: .72, lean: .14 });
    if (handsFn) H.hands = handsFn(lerp(x0, x1, u), yy);
    f.draw({ ...H, E: E(def, expr, t, seedN) }, { t });
    return lerp(x0, x1, u);
  }
  const armsUp = (x, y, z, h = 1.72, w = .5) => ({
    L: { p: V(x + w, y + h, z + .25), kind: 'open' }, R: { p: V(x - w, y + h, z + .25), kind: 'open' } });
  const waveHand = (x, y, z, t, ph = 0) => ({
    L: { p: V(x + .55, y + 1.78 + Math.sin(t * 6 + ph) * .14, z + .3), kind: 'open' },
    R: { p: V(x - .42, y + .85, z + .3), kind: 'open' } });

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
    if (t < L.TLE(1)) { big('28 MEN', 205, 196, '#ffd27a'); big('497 DAYS', 392, 196); }
    if (t >= L.TL_(2) && t < L.TLE(2)) { big('SHACKLETON', 215, 122, '#ffd27a'); big('CROSS ANTARCTICA', 345, 92); }
    if (t >= L.TL_(3) && t < L.TLE(3)) { big('WEDDELL SEA', 215, 118, '#a8dcff'); big('TRAPPED', 350, 138, '#ffb3a7'); }
    if (t >= L.TL_(4) && t < L.TLE(4)) { big('9 MONTHS', 215, 150, '#ffd27a'); big('CRUSHED', 362, 150, '#ffb3a7'); }
    if (t >= L.TL_(5) && t < L.TLE(5)) { big('28 MEN', 215, 150, '#ffd27a'); big('ON DRIFTING ICE', 355, 94); }
    if (t >= L.TL_(6) && t < L.TLE(6)) big('3 BOATS', 230, 168, '#ffd27a');
    if (t >= L.TL_(7) && t < L.TLE(7)) big('ELEPHANT ISLAND', 230, 104, '#ffd27a');
    if (t >= L.TL_(8) && t < L.TLE(8)) { big('NO RESCUE', 215, 138, '#ffb3a7'); big('WOULD COME', 355, 118); }
    if (t >= L.TL_(9) && t < L.TLE(9)) { big('JAMES CAIRD', 215, 128, '#ffd27a'); big('6 MEN', 355, 150); }
    if (t >= L.TL_(10) && t < L.TLE(10)) { big('800 MILES', 215, 172, '#ffd27a'); big('OPEN BOAT', 362, 124); }
    if (t >= L.TL_(11) && t < L.TLE(11)) { big('SOUTH GEORGIA', 215, 112, '#ffd27a'); big('EMPTY COAST', 350, 124, '#ffb3a7'); }
    if (t >= L.TL_(12) && t < L.TLE(12)) big('UNMAPPED MOUNTAINS', 230, 78, '#ffd27a');
    if (t >= L.TL_(13) && t < L.TLE(13)) { big('36 HOURS', 215, 158, '#ffd27a'); big('STROMNESS', 362, 128); }
    if (t >= L.TL_(14) && t < L.TLE(14)) { big('22 MEN', 215, 164, '#ffd27a'); big('STILL WAITING', 362, 104); }
    if (t >= L.TL_(15) && t < L.TLE(15)) {
      const n = Math.max(1, Math.min(3, 1 + Math.floor(seg(t, L.TL_(15), L.TLE(15)) * 3)));
      big(`${n} / 3 SHIPS`, 220, 140, '#ffb3a7'); big('TURNED BACK', 358, 112);
    }
    if (t >= L.TL_(16) && t < L.TLE(16)) { big('4TH TRY', 215, 162, '#ffd27a'); big('YELCHO', 362, 150, '#a8e6a1'); }
    if (t >= L.TL_(17) && t < L.TLE(17)) { big('22 / 22', 220, 190, '#ffd27a'); big('ALL ALIVE', 368, 138, '#a8e6a1'); }
    if (t >= L.TL_(18)) {
      big('28 MEN', 215, 176, '#ffd27a');
      if (t >= L.TL_(19)) big('28 HOME', 392, 176, '#a8e6a1', ss(seg(t, L.TL_(19), L.TL_(19) + .35)));
      else big('INTO THE ICE', 392, 112);
    }
  }

  // ---------- SHOTS ----------
  const SHOTS = [
    [0, L.TLE(1), [.35, 1.6, 6.2, 0, 1.25, 0, 47], [.25, 1.5, 5.2, 0, 1.18, 0, 47], 'day', [0, 1.2, 0]],
    [L.TLE(1), L.TLE(2), [-1.4, 2.5, 10.5, .4, 2.2, -2, 48], [-1.0, 2.3, 9.4, .4, 2.1, -2, 48], 'day', [.4, 2.0, -2]],
    [L.TLE(2), L.TLE(3), [1.2, 2.3, 10.2, 0, 2.0, -2, 48], [.8, 2.1, 9.0, 0, 1.9, -2, 48], 'day', [0, 1.9, -2]],
    [L.TLE(3), L.TLE(4), [-.8, 2.1, 9.6, .3, 1.9, -2, 48], [-.5, 1.95, 8.5, .3, 1.8, -2, 48], 'dawn', [.3, 1.8, -2]],
    [L.TLE(4), L.TLE(5), [.3, 1.7, 7.4, 0, 1.2, 0, 47], [.2, 1.6, 6.5, 0, 1.15, 0, 47], 'dawn', [0, 1.1, 0]],
    [L.TLE(5), L.TLE(6), [-1.6, 2.0, 8.8, .4, 1.3, -1, 48], [-1.2, 1.9, 7.9, .4, 1.25, -1, 48], 'day', [.4, 1.2, -1]],
    [L.TLE(6), L.TLE(7), [0, 2.6, 10.4, 0, 1.4, -1, 48], [0, 2.4, 9.3, 0, 1.3, -1, 48], 'day', [0, 1.3, -1]],
    [L.TLE(7), L.TLE(8), [.3, 1.75, 7.6, -.2, 1.25, 0, 47], [.2, 1.65, 6.7, -.2, 1.2, 0, 47], 'dawn', [-.2, 1.2, 0]],
    [L.TLE(8), L.TLE(9), [-1.2, 2.1, 9.2, .5, 1.5, -1, 48], [-.9, 2.0, 8.2, .5, 1.45, -1, 48], 'day', [.5, 1.4, -1]],
    [L.TLE(9), L.TLE(10), [.6, 2.2, 9.0, 0, 1.7, -1, 48], [.4, 2.05, 8.0, 0, 1.6, -1, 48], 'drizzle', [0, 1.6, -1]],
    [L.TLE(10), L.TLE(11), [-.9, 2.0, 9.0, .3, 1.6, -1, 48], [-.6, 1.9, 8.0, .3, 1.5, -1, 48], 'dawn', [.3, 1.5, -1]],
    [L.TLE(11), L.TLE(12), [-1.4, 2.6, 9.6, .4, 2.2, -1, 48], [-1.0, 2.9, 8.6, .6, 2.5, -1, 48], 'day', [.5, 2.3, -1]],
    [L.TLE(12), L.TLE(13), [-1.2, 2.1, 9.2, .3, 1.5, -1, 48], [-.9, 2.0, 8.2, .3, 1.45, -1, 48], 'dawn', [.3, 1.4, -1]],
    [L.TLE(13), L.TLE(14), [.3, 1.7, 7.2, .3, 1.25, 0, 47], [.2, 1.6, 6.3, .3, 1.2, 0, 47], 'dawn', [.3, 1.2, 0]],
    [L.TLE(14), L.TLE(15), [1.4, 2.4, 10.6, -.3, 1.8, -2, 48], [1.0, 2.25, 9.5, -.3, 1.7, -2, 48], 'drizzle', [-.3, 1.7, -2]],
    [L.TLE(15), L.TLE(16), [-1.6, 2.3, 10.2, .4, 1.7, -1, 48], [-1.2, 2.15, 9.1, .4, 1.6, -1, 48], 'day', [.4, 1.6, -1]],
    [L.TLE(16), L.TLE(17), [.3, 1.75, 7.8, 0, 1.3, 0, 47], [.2, 1.65, 6.9, 0, 1.25, 0, 47], 'day', [0, 1.25, 0]],
    [L.TLE(17), L.DUR, [.35, 1.7, 7.6, 0, 1.3, 0, 47], [.25, 1.6, 6.6, 0, 1.25, 0, 47], 'dawn', [0, 1.25, 0]],
  ];
  const shotAt = t => { let s = SHOTS[0]; for (const q of SHOTS) if (t >= q[0]) s = q; return s; };
  const camAt = t => { const s = shotAt(t), u = ss(seg(t, s[0], s[1])); const c = s[2].map((a, i) => lerp(a, s[3][i], u)); c[1] -= .18; c[2] -= c[2] > 9 ? .35 : 1.15; c[4] -= .28; return c; };
  const flagWave = (obj, t, ph = 0) => { if (obj) obj.rotation.y = Math.sin(t * 7 + ph) * .38; };

  let curState = '';
  function update(ts, tc) {
    const t = tc, s = shotAt(t), idx = SHOTS.indexOf(s);
    const cam = camAt(ts);
    const shakeAt = (t0, amp) => t >= t0 ? Math.sin((t - t0) * 28) * amp * Math.max(0, 1 - (t - t0) * 1.2) : 0;
    if (idx === 0) { const sh = Math.sin(t * 24) * .03 * (1 - clamp01(t / 2.4)); cam[0] += sh; cam[1] += sh * .6; }
    if (idx === 3) { const sh = shakeAt(L.T(31), .08); cam[0] += sh; cam[1] += sh * .7; }
    if (idx === 9) { cam[1] += Math.sin(t * 2.1) * .07; cam[0] += Math.sin(t * 1.7) * .05; }
    place(ctx, cam);
    if (s[4] !== curState) { ctx.setState(s[4], false, true); curState = s[4]; ctx.setShadow({ cx: 0, cz: 0, half: 26, dist: 120 }); }
    overlay(t);
    hero.mesh.visible = true; heroAnchor = null;
    for (const p of men) p.mesh.visible = false;
    ICE.visible = CAMP.visible = SEA.visible = ISLE.visible = MTN.visible = STROM.visible = false;
    ship.visible = caird.visible = boat2.visible = boat3.visible = yelcho.visible = false;
    crateG.visible = sled.visible = iceWall.visible = false;
    crackL.visible = crackR.visible = false; ICE.userData.water.visible = false;
    oars.forEach(o => o.visible = false);
    setSqueeze(0); noSpray(); smokeAt(t, 0, -10, 0, false); snowfall(t, false);
    ship.rotation.set(0, 0, 0); masts.forEach(m => m.rotation.z = 0);
    caird.rotation.set(0, 0, 0); boat2.rotation.set(0, 0, 0); boat3.rotation.set(0, 0, 0);
    yelcho.rotation.set(0, 0, 0);

    if (idx === 0) {                                    // HOOK: hero huge, Endurance tilting in ice behind
      ICE.visible = true; ship.visible = true;
      const u = ss(seg(t, 0, L.TLE(1)));
      ship.position.set(.75, lerp(.1, -.28, u), -3.6); ship.rotation.set(0, -.32, lerp(.05, .17, u));
      setSqueeze(lerp(.55, .92, u), .75);
      snowfall(t, true, 1.2);
      sprayBurst(3.4, .3, -2.2, clamp01((t % 1.4) / 1.4), 1.1);
      heroAt(-.4, 0, 1.15, t, 'proud', 1.12, {
        L: { p: V(-1.45, 1.25, 1.7), kind: 'open' }, R: { p: V(.32, 1.72, 1.55), kind: 'open' } }, .14,
        { yaw: .4, pitch: -.08, tilt: .05 });
      manAt(0, .85, 0, -.2, t, 'worry', 1.7, null, .24);
      manAt(2, -1.85, 0, -.5, t, 'surprise', .9, armsUp(-1.85, 0, -.5, 1.68, .48), .18);
    } else if (idx === 1) {                             // sail to cross Antarctica
      ICE.visible = true; ship.visible = true;
      const u = ss(seg(t, L.TL_(2), L.TLE(2)));
      ship.position.set(lerp(-2.6, -.4, u), Math.sin(t * 1.6) * .07, -3.1);
      ship.rotation.set(Math.sin(t * 1.3) * .02, -.24, Math.sin(t * 1.6) * .025);
      smokeAt(t, ship.position.x - 1.1, 3.7, -3.1, true, -2.2);
      snowfall(t, true, .5);
      heroAt(-.85, 0, 1.5, t, 'proud', .8, {
        L: { p: V(-1.65, .95, 1.95), kind: 'open' }, R: { p: V(.1, 1.78, 1.8), kind: 'open' } }, .08,
        { yaw: .55, pitch: -.12, tilt: 0 });
      manAt(0, .2, 1.72, -2.5, t, 'smile', 1.2, null, .05);
      manAt(1, -1.6, 1.72, -2.3, t, 'calm', 1.5, null, .08);
      manAt(3, 3.1, 0, .2, t, 'smile', 2.0, waveHand(3.1, 0, .2, t), .03);
    } else if (idx === 2) {                             // pack ice traps Endurance
      ICE.visible = true; ship.visible = true;
      const u = ss(seg(t, L.TL_(3), L.TLE(3)));
      ship.position.set(0, lerp(.05, -.12, u), -3.0);
      ship.rotation.set(0, -.3, lerp(0, .09, u));
      setSqueeze(lerp(.15, .78, u), 0);
      snowfall(t, true, 1);
      if (u > .45) sprayBurst(-3.2, .35, -1.8, clamp01((t % 1.2) / 1.2), 1);
      heroAt(-1.4, 0, .9, t, 'worry', .75, {
        L: { p: V(-2.2, 1.05, 1.35), kind: 'open' }, R: { p: V(-.45, 1.55, 1.25), kind: 'open' } }, .2,
        { yaw: .55, pitch: -.05, tilt: 0 });
      manAt(0, 2.6, 0, .1, t, 'effort', 2.0, null, .3);
      manAt(2, 1.5, 0, -.9, t, 'surprise', 1.8, armsUp(1.5, 0, -.9, 1.7, .5), .16);
    } else if (idx === 3) {                             // nine months: crushed, mast falls
      ICE.visible = true; ship.visible = true; crateG.visible = true; sled.visible = true;
      const u = ss(seg(t, L.T(28), L.T(32)));
      ship.position.set(.5, lerp(-.1, -.75, u), -3.2);
      ship.rotation.set(0, -.34, lerp(.09, .3, u));
      masts[0].rotation.z = -ss(seg(t, L.T(30), L.T(32))) * .85;
      setSqueeze(lerp(.78, 1, u), .5);
      snowfall(t, true, 1.3);
      sprayBurst(3.6, .3, -2.0, clamp01(((t - L.T(30)) % 1.1) / 1.1), 1.25);
      sled.position.set(-2.7, 0, .9); sled.rotation.y = .5;
      const run = ss(seg(t, L.T(29), L.TLE(4)));
      if (run > .02 && run < .98) { heroAnchor = [lerp(.9, -.9, run), 0, 1.05];
        walkFig(hero, CIV.worker_miner, .9, -.9, 0, 1.05, run, t, 'surprise'); }
      else heroAt(run >= .98 ? -.9 : .9, 0, 1.05, t, 'surprise', 1.1, armsUp(-.8, 0, 1.0, 1.7, .5), .18);
      manAt(0, -2.2, 0, .1, t, 'effort', .8, null, .32);
      manAt(1, 1.9, 0, -.7, t, 'worry', 1.9, null, .26);
      manAt(4, -3.3, 0, -1.2, t, 'surprise', .7, armsUp(-3.3, 0, -1.2, 1.66, .46), .15);
    } else if (idx === 4) {                             // camp on drifting ice
      ICE.visible = true; CAMP.visible = true; crateG.visible = true; sled.visible = true;
      sled.position.set(3.0, 0, .8); sled.rotation.y = -.55;
      smokeAt(t, .4, 1.85, -.8, true, -1.1);
      snowfall(t, true, .7);
      heroAt(-.45, 0, .95, t, 'calm', 1.05, {
        L: { p: V(-1.25, .95, 1.4), kind: 'open' }, R: { p: V(.35, 1.18, 1.25), kind: 'open', palm: V(0, 1, 0) } }, .1,
        { yaw: .3, pitch: .12, tilt: 0 });
      manAt(0, .95, 0, .35, t, 'calm', 1.9, { L: { p: V(.45, .95, .75), kind: 'open', palm: V(0, 1, 0) },
        R: { p: V(1.45, .9, .7), kind: 'open' } }, .14);
      manAt(2, -2.1, 0, -.2, t, 'tired', 1.2, null, .2);
      manAt(3, 2.2, 0, -.9, t, 'calm', 1.7, null, .1);
      manAt(5, -3.2, 0, -1.4, t, 'worry', 1.0, null, .16);
    } else if (idx === 5) {                             // haul three boats
      ICE.visible = true; caird.visible = boat2.visible = boat3.visible = true; sled.visible = true;
      const u = ss(seg(t, L.TL_(6), L.TLE(6)));
      const bx = lerp(-1.9, .1, u);
      caird.position.set(bx, .12, -1.5); caird.rotation.y = -.12;
      boat2.position.set(bx - 3.6, .1, -2.6); boat2.rotation.y = .1; boat2.scale.setScalar(.95);
      boat3.position.set(bx + 3.4, .1, -3.4); boat3.rotation.y = -.2; boat3.scale.setScalar(.9);
      caird.userData.sail.visible = boat2.userData.sail.visible = boat3.userData.sail.visible = false;
      sled.position.set(-3.4, 0, 1.1); sled.rotation.y = .4;
      snowfall(t, true, .8);
      heroAnchor = [bx + 2.6, 0, .35];
      walkFig(hero, CIV.worker_miner, bx + 1.9, bx + 3.1, 0, .35, clamp01(u * 1.15), t, 'effort',
        x => ({ L: { p: V(x - .75, .95, .05), kind: 'grip' }, R: { p: V(x - .7, 1.05, -.45), kind: 'grip' } }));
      manAt(0, bx + 2.45, 0, -.55, t, 'effort', 2.6, { L: { p: V(bx + 1.75, .95, -.3), kind: 'grip' },
        R: { p: V(bx + 1.8, 1.05, -.8), kind: 'grip' } }, .34);
      manAt(1, bx - 1.2, 0, -2.0, t, 'effort', 2.4, null, .3);
      manAt(4, bx + 4.6, 0, -2.9, t, 'effort', 2.5, null, .3);
    } else if (idx === 6) {                             // floe splits, row to Elephant Island
      ICE.visible = true; crackL.visible = crackR.visible = true; ICE.userData.water.visible = true;
      caird.visible = boat2.visible = boat3.visible = true;
      const u = ss(seg(t, L.TL_(7), L.TLE(7)));
      crackL.position.x = lerp(0, -1.7, u); crackR.position.x = lerp(0, 1.7, u);
      const bob = Math.sin(t * 2.6) * .09;
      caird.position.set(lerp(-.6, 1.1, u), .32 + bob, -.7);
      caird.rotation.set(Math.sin(t * 2.2) * .05, -.18, Math.sin(t * 2.6) * .06);
      caird.userData.sail.visible = false;
      boat2.position.set(lerp(-3.4, -1.9, u), .3 - bob, -2.7); boat2.rotation.z = Math.sin(t * 2.4 + 2) * .05;
      boat2.userData.sail.visible = false;
      boat3.position.set(lerp(2.8, 4.0, u), .3 + bob * .7, -3.6); boat3.userData.sail.visible = false;
      sprayBurst(caird.position.x + 2.2, .25, -.5, clamp01((t % 1.0) / 1.0), .9);
      snowfall(t, true, .6);
      heroAt(caird.position.x - .5, .95 + bob, -.55, t, 'effort', 2.2, {
        L: { p: V(caird.position.x - 1.15, 1.55 + bob, -.1), kind: 'grip' },
        R: { p: V(caird.position.x + .15, 1.5 + bob, -.15), kind: 'grip' } }, .3);
      oars[0].visible = oars[1].visible = true;
      oars[0].position.set(caird.position.x - .4, 1.25 + bob, .15);
      oars[0].rotation.set(0, -.5, Math.sin(t * 3.4) * .3);
      oars[1].position.set(caird.position.x + .7, 1.25 + bob, .15);
      oars[1].rotation.set(0, -.5, Math.sin(t * 3.4 + .4) * .3);
      manAt(0, caird.position.x + 1.0, .95 + bob, -.85, t, 'effort', 2.3, null, .3);
      manAt(2, boat2.position.x, .9 - bob, -2.6, t, 'effort', 2.2, null, .28);
      manAt(3, boat3.position.x, .9, -3.5, t, 'calm', 2.1, null, .2);
    } else if (idx === 7) {                             // Elephant Island: no rescue would come
      ISLE.visible = true; caird.visible = true;
      flagWave(ISLE.userData.sigflag, t);
      caird.position.set(3.3, .18, 2.6); caird.rotation.set(0, .7, .06);
      caird.userData.sail.visible = false;
      smokeAt(t, -4.9, 2.3, -2.7, true, -1.0);
      snowfall(t, true, .9);
      heroAt(-.5, 0, 1.0, t, 'worry', .55, {
        L: { p: V(-1.3, .9, 1.45), kind: 'open' }, R: { p: V(.35, 1.62, 1.3), kind: 'open' } }, .12,
        { yaw: .65, pitch: -.18, tilt: 0 });
      manAt(0, 1.25, 0, .2, t, 'tired', .8, null, .22);
      manAt(2, -2.0, 0, -.3, t, 'worry', 1.0, null, .18);
      manAt(3, 2.6, 0, -1.0, t, 'calm', .7, { R: { p: V(2.15, 1.7, -.65), kind: 'open' } }, .06);
    } else if (idx === 8) {                             // launch James Caird, 6 men
      ISLE.visible = true; caird.visible = true;
      const u = ss(seg(t, L.TL_(9), L.TLE(9)));
      const bob = Math.sin(t * 2.8) * .08;
      caird.position.set(lerp(-.4, 1.7, u), .3 + bob, .9);
      caird.rotation.set(Math.sin(t * 2.4) * .04, -.35, Math.sin(t * 2.8) * .05);
      caird.userData.sail.visible = true; caird.userData.sail.scale.set(.82, .85, 1);
      caird.userData.sail.rotation.y = Math.sin(t * 3.2) * .1;
      flagWave(caird.userData.flag, t, 1);
      sprayBurst(caird.position.x + 2.3, .2, 1.1, clamp01((t % .9) / .9), .95);
      heroAt(caird.position.x - .7, 1.0 + bob, 1.05, t, 'proud', 1.5, waveHand(caird.position.x - .7, 1.0 + bob, 1.05, t), .08);
      manAt(0, caird.position.x + .55, 1.0 + bob, .8, t, 'calm', 1.7, null, .12);
      manAt(1, caird.position.x + 1.45, 1.0 + bob, 1.15, t, 'smile', 1.4, null, .1);
      manAt(2, -2.0, 0, 2.3, t, 'worry', 1.9, waveHand(-2.0, 0, 2.3, t, 2), .06);
      manAt(3, -1.15, 0, 1.7, t, 'calm', 1.8, waveHand(-1.15, 0, 1.7, t, 4), .05);
      manAt(4, -2.9, 0, 1.2, t, 'tired', 1.7, null, .14);
    } else if (idx === 9) {                             // 800 miles storm ocean
      SEA.visible = true; caird.visible = true;
      setWaves(t, 1.25);
      const pitch = Math.sin(t * 1.9) * .16, roll = Math.sin(t * 2.5) * .11;
      const by = .55 + Math.sin(t * 1.9 + .7) * .42;
      caird.position.set(0, by, -.9);
      caird.rotation.set(roll, -.22, pitch);
      caird.userData.sail.visible = true;
      caird.userData.sail.rotation.y = Math.sin(t * 4.2) * .16;
      caird.userData.sail.scale.set(1 + Math.sin(t * 3.1) * .05, 1, 1);
      flagWave(caird.userData.flag, t, 2);
      sprayBurst(2.4, .5, -.4, clamp01((t % .8) / .8), 1.3);
      sprayBurst(-2.5, .7, -1.2, clamp01(((t + .4) % .9) / .9), 1.1);
      snowfall(t, true, 1.8);
      heroAt(-.75, by + .78, -.72, t, 'effort', 1.35, {
        L: { p: V(-1.5, by + 1.55, -.25), kind: 'grip' }, R: { p: V(-.05, by + 1.7, -.3), kind: 'grip' } }, .3);
      manAt(0, .55, by + .78, -1.05, t, 'strain', 1.6, { L: { p: V(-.1, by + 1.5, -.6), kind: 'grip' },
        R: { p: V(1.2, by + 1.45, -.65), kind: 'grip' } }, .32);
      manAt(1, 1.5, by + .78, -.7, t, 'worry', 1.3, null, .26);
      manAt(2, -1.75, by + .78, -1.0, t, 'tired', 1.5, null, .3);
    } else if (idx === 10) {                            // South Georgia empty coast
      ISLE.visible = true; caird.visible = true;
      const u = ss(seg(t, L.TL_(11), L.TLE(11)));
      caird.position.set(lerp(2.9, 1.5, u), .22, 2.2);
      caird.rotation.set(0, .85, .05);
      caird.userData.sail.visible = u < .6;
      sprayBurst(3.4, .25, 2.5, clamp01((t % 1.1) / 1.1), .9);
      snowfall(t, true, .7);
      heroAnchor = [lerp(-.2, -1.15, u), 0, .9];
      if (u > .03 && u < .97) walkFig(hero, CIV.worker_miner, -.2, -1.15, 0, .9, u, t, 'tired');
      else heroAt(-1.15, 0, .9, t, 'tired', .7, {
        L: { p: V(-1.95, .95, 1.35), kind: 'open' }, R: { p: V(-.3, 1.6, 1.2), kind: 'open' } }, .2,
        { yaw: .6, pitch: -.22, tilt: 0 });
      manAt(0, .5, 0, .1, t, 'tired', 1.1, null, .3);
      manAt(1, 1.7, 0, -.7, t, 'worry', 1.4, null, .24);
      manAt(2, -2.6, 0, -.4, t, 'calm', .9, null, .14);
    } else if (idx === 11) {                            // cross unmapped mountains
      MTN.visible = true;
      const u = ss(seg(t, L.TL_(12), L.TLE(12)));
      snowfall(t, true, 1.1);
      const hx = lerp(-2.7, 1.7, u), hy = lerp(.55, 2.15, u);
      heroAnchor = [hx, hy, 1.0];
      walkFig(hero, CIV.worker_miner, -2.7, 1.7, .55, 1.0, clamp01(u * 1.05), t, 'effort', null, 5, 2.15);
      const x2 = lerp(-4.3, .3, u), y2 = lerp(.2, 1.75, u);
      walkFig(men[0], CIV[manDefs[0]], -3.3, .9, .2, .1, clamp01(u * 1.05), t, 'effort', null, 3, 1.75);
      const x3 = lerp(-5.4, -.9, u), y3 = lerp(-.05, 1.4, u);
      walkFig(men[1], CIV[manDefs[1]], -4.2, -.1, -.05, -.7, clamp01(u * 1.05), t, 'tired', null, 4, 1.4);
      // rope between climbers (thin boxes re-aimed each frame via scale/rot)
      sprayBurst(hx - .4, hy + .15, .5, clamp01((t % .7) / .7), .45);
    } else if (idx === 12) {                            // 36 hours to Stromness
      STROM.visible = true;
      STROM.userData.board.visible = false;
      smokeAt(t, 4.4, 4.8, -5.6, true, -1.8);
      const u = ss(seg(t, L.TL_(13), L.TLE(13)));
      heroAnchor = [lerp(-1.9, -.4, u), 0, .9];
      if (u > .02 && u < .98) walkFig(hero, CIV.worker_miner, -1.9, -.4, 0, .9, u, t, 'tired');
      else heroAt(-.5, 0, .9, t, 'grin', 1.25, armsUp(-.5, 0, .9, 1.78, .52), .06);
      const u2 = clamp01(u * 1.1 - .06);
      walkFig(men[0], CIV[manDefs[0]], -3.7, -1.7, 0, .1, u2, t, 'tired', null, 3);
      walkFig(men[1], CIV[manDefs[1]], -4.7, -2.8, 0, -.7, clamp01(u * 1.1 - .12), t, 'effort', null, 4);
      manAt(3, 1.6, 0, -.4, t, 'surprise', 2.2, armsUp(1.6, 0, -.4, 1.74, .5), .08);
      manAt(4, 2.7, 0, -1.2, t, 'smile', 2.0, waveHand(2.7, 0, -1.2, t, 1), .04);
    } else if (idx === 13) {                            // 22 men still waiting (board tally)
      STROM.visible = true;
      const board = STROM.userData.board; board.visible = true;
      const n = Math.max(1, Math.round(lerp(1, 22, ss(seg(t, L.TL_(14), L.T(108))))));
      board.userData.marks.forEach((m, i) => m.visible = i < n);
      smokeAt(t, 4.4, 4.8, -5.6, true, -1.6);
      heroAt(-.15, 0, .85, t, 'worry', .6, {
        L: { p: V(-.95, .95, 1.3), kind: 'open' },
        R: { p: V(1.15, 1.72 + Math.sin(t * 6) * .07, .55), kind: 'grip' } }, .12,
        { yaw: .55, pitch: .05, tilt: 0 });
      manAt(3, -1.5, 0, .1, t, 'worry', 1.15, null, .14);
      manAt(4, -2.6, 0, -.8, t, 'calm', 1.3, null, .08);
    } else if (idx === 14) {                            // three rescue ships turned back
      SEA.visible = true; ICE.visible = true; yelcho.visible = true; iceWall.visible = true;
      setWaves(t, .7);
      iceWall.position.set(2.2, 0, -4.1); iceWall.rotation.y = -.18;
      const u = seg(t, L.TL_(15), L.TLE(15));
      const approach = Math.sin(clamp01(u) * Math.PI);          // in, blocked, back out x pattern
      yelcho.position.set(lerp(-5.6, -1.7, approach), Math.sin(t * 2.0) * .08, -2.3);
      yelcho.rotation.set(0, -.15 + approach * .1, Math.sin(t * 2.0) * .02);
      smokeAt(t, yelcho.position.x - 1.9, 3.9, -2.3, true, -2.0);
      snowfall(t, true, 1.2);
      sprayBurst(yelcho.position.x + 4.4, .3, -1.9, clamp01((t % .9) / .9), 1.0);
      heroAt(-.6, 0, 1.15, t, 'worry', .8, {
        L: { p: V(-1.4, .95, 1.6), kind: 'open' }, R: { p: V(.25, 1.68, 1.45), kind: 'open' } }, .14,
        { yaw: .5, pitch: -.1, tilt: 0 });
      manAt(0, 1.5, 0, .3, t, 'tired', 1.0, null, .2);
    } else if (idx === 15) {                            // fourth try: Yelcho reaches Elephant Island
      ISLE.visible = true; yelcho.visible = true;
      const u = ss(seg(t, L.TL_(16), L.TLE(16)));
      yelcho.position.set(lerp(-4.4, -.5, u), .15 + Math.sin(t * 1.8) * .07, -3.0);
      yelcho.rotation.set(0, -.2, Math.sin(t * 1.8) * .018);
      smokeAt(t, yelcho.position.x - 1.9, 4.05, -3.2, true, -2.1);
      flagWave(ISLE.userData.sigflag, t, 2);
      sprayBurst(yelcho.position.x + 4.5, .3, -2.7, clamp01((t % .85) / .85), 1.15);
      snowfall(t, true, .5);
      heroAt(1.85, 0, 1.0, t, 'grin', 2.35, waveHand(1.85, 0, 1.0, t), .04);
      manAt(0, 1.3, 0, .2, t, 'grin', 2.2, waveHand(1.3, 0, .2, t, 2), .04);
      manAt(2, 2.95, 0, -.1, t, 'laugh', 2.4, armsUp(2.95, 0, -.1, 1.8, .52), .03);
      manAt(3, .2, 0, -.9, t, 'smile', 2.1, waveHand(.2, 0, -.9, t, 4), .05);
      manAt(4, 4.6, 0, -1.1, t, 'grin', 2.3, null, .05);
    } else if (idx === 16) {                            // every waiting man alive
      ISLE.visible = true; yelcho.visible = true;
      yelcho.position.set(-3.4, Math.sin(t * 1.8) * .06, -4.4); yelcho.rotation.y = -.25;
      smokeAt(t, -5.3, 3.9, -4.4, true, -1.9);
      const bounce = Math.abs(Math.sin(t * 4.4)) * .13;
      heroAt(-.45, bounce, .95, t, 'laugh', 1.3, armsUp(-.45, bounce, .95, 1.86, .55), .03);
      const xs = [-2.3, -1.45, .65, 1.6, 2.55, -3.1];
      for (let i = 0; i < 6; i++) {
        const b = Math.abs(Math.sin(t * 4.6 + i * 1.6)) * .14;
        manAt(i, xs[i], b, i % 2 ? -.25 : .45, t, i % 2 ? 'grin' : 'laugh', 1.35,
          armsUp(xs[i], b, i % 2 ? -.25 : .45, 1.88 + Math.sin(t * 4.6 + i) * .1, .54), .03);
      }
      sprayBurst(0, 2.3, .6, clamp01((t % 1.2) / 1.2), 1.0);
    } else {                                            // 28 into the ice, 28 home
      ICE.visible = true; CAMP.visible = true; ship.visible = true;
      const u = ss(seg(t, L.TL_(18), L.DUR));
      ship.position.set(2.0, lerp(-.5, -.15, u), -4.4);
      ship.rotation.set(0, -.38, lerp(.24, .12, u));
      setSqueeze(lerp(.95, .6, u), 2.0);
      smokeAt(t, .4, 1.85, -.8, true, -1.0);
      snowfall(t, true, .45);
      const bounce = t >= L.TL_(19) ? Math.abs(Math.sin(t * 4.2)) * .1 : 0;
      heroAt(-.55, bounce, 1.05, t, t >= L.TL_(19) ? 'laugh' : 'proud', 1.25,
        armsUp(-.55, bounce, 1.05, 1.84, .55), .04);
      const xs = [-2.4, -1.55, .55, 1.5, 2.5, -3.3, 3.4];
      for (let i = 0; i < 7; i++) {
        const b = t >= L.TL_(19) ? Math.abs(Math.sin(t * 4.5 + i * 1.5)) * .12 : 0;
        manAt(i, xs[i], b, i % 2 ? -.35 : .35, t, t >= L.TL_(19) ? 'grin' : 'smile', 1.35,
          armsUp(xs[i], b, i % 2 ? -.35 : .35, 1.82 + Math.sin(t * 4.5 + i) * .09, .52), .04);
      }
    }
    // scarf follows hero anchor (neck height), hidden when hero hidden
    if (heroAnchor && hero.mesh.visible) {
      scarf.visible = true;
      scarf.position.set(heroAnchor[0] + .02, heroAnchor[1] + 1.22, heroAnchor[2] + .12);
      scarf.rotation.y = Math.sin(t * 5.2) * .16;
      scarf.rotation.z = Math.sin(t * 4.1) * .08;
    } else scarf.visible = false;
    ctx.setFocus(V(...s[5]), { range: 3.6, max: 4 });
  }

  return {
    dur: L.DUR, camAt, update,
    cuts: SHOTS.slice(1).map(s => ({ t: s[0], why: 'new sentence moment' })),
    noDof: [], mbMin: () => 2,
  };
}
