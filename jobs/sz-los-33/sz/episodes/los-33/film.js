// Los 33 — San Jose mine rescue, Chile 2010. Luis Urzua, 33 men, 69 days.
// One acted moment per sentence, keyed to word indices (Helio VO).
// Custom LIGHT sets: warm lit tunnel, Atacama surface + drill rig,
// depth cross-section, rescue shaft, detailed Fenix capsule. Hero LARGE.
import * as THREE from 'three';
import * as L from './core/layout.js';
import { place, seg, ss } from './core/cam.js';
import * as R6 from './cast/figure.js';
import { CAST_CIVIL as CIV, vary, exOf } from './cast/costumes_civil.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const lerp = (a, b, u) => a + (b - a) * u;
const clamp01 = u => Math.max(0, Math.min(1, u));
let seed = 3333; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

export async function build(ctx) {
  const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .94, ...o });
  const basic = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, ...o });
  function put(parent, m, x = 0, y = 0, z = 0, shadow = true) {
    m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m;
  }
  const box = (p, w, h, d, m, x, y, z) => put(p, new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m), x, y, z);
  const sph = (p, r, m, x, y, z, w = 12, h = 9) => put(p, new THREE.Mesh(new THREE.SphereGeometry(r, w, h), m), x, y, z);
  const cyl = (p, r0, r1, h, m, x, y, z, n = 12) => put(p, new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, n), m), x, y, z);
  const rockM = [0x7d5a40, 0x6a4a34, 0x8d6a4a, 0x5c4030, 0x97775a].map(c => mat(c, { flatShading: true }));
  const timberM = mat(0x5a3d24), steelM = mat(0x9aa2ac, { metalness: .6, roughness: .38 });
  const darkM = mat(0x2c2c30, { metalness: .4, roughness: .5 });
  function rock(p, r, x, y, z, i = 0) {
    const m = put(p, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), rockM[i % rockM.length]), x, y, z);
    m.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3);
    m.scale.set(1 + rnd() * .5, .75 + rnd() * .5, .8 + rnd() * .4);
    return m;
  }

  // ---------- TUNNEL (warm, lit, timbered) ----------
  const TUN = new THREE.Group(); ctx.scene.add(TUN);
  {
    const floor = put(TUN, new THREE.Mesh(new THREE.PlaneGeometry(34, 16), mat(0x7c5a3a)), 0, 0, 0, false);
    floor.rotation.x = -Math.PI / 2;
    box(TUN, 34, 10, 1.2, mat(0x6e4a2e), 0, 4.2, -3.4);              // back rock wall
    for (let i = 0; i < 110; i++) {                                  // faceted rock skin
      const r = rock(TUN, .22 + rnd() * .48, -9 + rnd() * 18, .2 + rnd() * 6.4, -2.85 + rnd() * .25, i);
      r.scale.z = .45;
    }
    for (let i = 0; i < 26; i++) rock(TUN, .5 + rnd() * .7, -8.5 + rnd() * 17, 4.6 + rnd() * 1.2, -1.6 + rnd() * 1.6, i + 2); // ceiling
    for (const x of [-6.4, -3.4, 3.4, 6.4]) {                        // timber sets (sides, never occluding centre)
      for (const z of [-1.9, 1.4]) { const p = box(TUN, .3, 4.4, .3, timberM, x, 2.2, z); p.rotation.z = (rnd() - .5) * .04; }
      box(TUN, .34, .34, 3.9, timberM, x, 4.35, -.25);
      const brace = box(TUN, .14, 1.7, .14, timberM, x, 3.7, -1.5); brace.rotation.x = .7;
      const brace2 = box(TUN, .14, 1.7, .14, timberM, x, 3.7, 1.0); brace2.rotation.x = -.7;
    }
    box(TUN, 14, .3, .3, timberM, 0, 4.55, -1.9); box(TUN, 14, .3, .3, timberM, 0, 4.55, 1.4);
    for (const z of [.55, 1.25]) { const r = box(TUN, 16, .07, .09, steelM, 0, .12, z); }  // rails
    for (let i = 0; i < 22; i++) box(TUN, .24, .08, 1.15, timberM, -7.5 + i * .72, .04, .9);
    for (let i = 0; i < 40; i++) rock(TUN, .09 + rnd() * .18, -8 + rnd() * 16, .07, -2.2 + rnd() * 4.6, i);
    // string of warm bulbs along the back beam
    const bulbM = basic(0xffd98a);
    for (let i = 0; i < 9; i++) {
      const x = -6.4 + i * 1.6, y = 4.05 - Math.abs(Math.sin(i * 1.7)) * .22;
      cyl(TUN, .012, .012, .5, darkM, x, y + .3, -1.85, 5);
      const b = sph(TUN, .11, bulbM, x, y, -1.85, 10, 8); b.castShadow = false;
      const halo = sph(TUN, .3, basic(0xffc46b, { transparent: true, opacity: .22, blending: THREE.AdditiveBlending, depthWrite: false }), x, y, -1.85, 10, 8);
      halo.castShadow = false;
    }
    // refuge door + bench + barrels at back left
    box(TUN, 1.5, 2.5, .16, mat(0x3f6a7a, { metalness: .3, roughness: .5 }), -5.2, 1.25, -2.6);
    box(TUN, 1.2, .5, .05, mat(0xf2ead8), -5.2, 2.05, -2.5);
    const wheel = put(TUN, new THREE.Mesh(new THREE.TorusGeometry(.3, .045, 8, 20), steelM), -5.2, 1.25, -2.45);
    for (let i = 0; i < 3; i++) { const s = box(TUN, .58, .05, .05, steelM, -5.2, 1.25, -2.45); s.rotation.z = i * Math.PI / 3; }
    for (const [x, z, c] of [[-3.9, -2.2, 0x2e6a8c], [-3.25, -2.3, 0xc0c6cc], [5.6, -2.2, 0xb84a2e]]) {
      cyl(TUN, .3, .3, .92, mat(c, { metalness: .3, roughness: .5 }), x, .46, z, 14);
      cyl(TUN, .315, .315, .07, darkM, x, .7, z, 14);
    }
  }
  const rubble = new THREE.Group(); ctx.scene.add(rubble);           // collapse pile, slides in
  for (let i = 0; i < 46; i++) {
    const a = rnd() * Math.PI, rr = rnd();
    rock(rubble, .3 + rnd() * .65, Math.cos(a) * rr * 2.6, (1 - rr) * 2.6 * rnd() + .25, -1.4 + rnd() * 2.8, i);
  }
  { const beam = box(rubble, .26, 3.4, .26, timberM, -.7, 1.5, .6); beam.rotation.z = .85;
    const beam2 = box(rubble, .26, 2.8, .26, timberM, .6, 1.1, -1.2); beam2.rotation.z = -1.05; }
  const fallers = [];                                                // falling rocks
  for (let i = 0; i < 22; i++) {
    const r = rock(ctx.scene, .13 + rnd() * .3, 0, -10, 0, i);
    r.userData = { x: -3.5 + rnd() * 8, z: -2 + rnd() * 2.6, ph: rnd(), sp: .7 + rnd() * .9, rot: 2 + rnd() * 5 };
    fallers.push(r);
  }
  function falling(t, on, cx = 0, spread = 1) {
    fallers.forEach(r => {
      if (!on) { r.visible = false; return; }
      const d = r.userData, u = (t * d.sp + d.ph) % 1;
      r.visible = u < .92;
      r.position.set(cx + d.x * spread, 4.6 - u * u * 4.4, d.z);
      r.rotation.x = t * d.rot; r.rotation.z = t * d.rot * .7;
    });
  }
  const dust = [];
  for (let i = 0; i < 34; i++) {
    const s = sph(ctx.scene, .3, basic(0xd8b088, { transparent: true, opacity: .3, depthWrite: false }), 0, -10, 0, 9, 7);
    s.castShadow = false; s.userData = { a: rnd() * 6.28, r: .5 + rnd() * 2.6, h: .3 + rnd() * 2.4, ph: rnd() };
    dust.push(s);
  }
  function dustBurst(cx, cy, cz, u, spread = 1) {
    dust.forEach(s => {
      const d = s.userData, uu = clamp01(u * 1.1 - d.ph * .1);
      s.visible = uu > 0 && uu < 1;
      s.position.set(cx + Math.cos(d.a) * d.r * uu * spread, cy + d.h * uu, cz + Math.sin(d.a) * d.r * uu * .5);
      const sc = .45 + uu * 1.4; s.scale.set(sc, sc * .75, sc);
      s.material.opacity = .26 * (1 - uu);
    });
  }
  const noDust = () => dust.forEach(s => s.visible = false);

  // ---------- SURFACE (Atacama desert, rig, tents, flags) ----------
  const SUR = new THREE.Group(); ctx.scene.add(SUR);
  const drillPipe = new THREE.Group();                               // spinning string on the rig
  const flags = [];
  {
    const sand = put(SUR, new THREE.Mesh(new THREE.PlaneGeometry(90, 50), mat(0xc99a62)), 0, 0, -8, false);
    sand.rotation.x = -Math.PI / 2;
    for (let i = 0; i < 9; i++) {                                    // desert hills
      const h = put(SUR, new THREE.Mesh(new THREE.ConeGeometry(5 + rnd() * 6, 3.4 + rnd() * 3.4, 7), rockM[i % 3]), -26 + i * 6.5 + rnd() * 3, 1.4, -17 - rnd() * 7);
      h.rotation.y = rnd() * 3; h.scale.z = .7;
    }
    for (let i = 0; i < 60; i++) rock(SUR, .1 + rnd() * .3, -14 + rnd() * 28, .08, -7 + rnd() * 11, i);
    // drill rig: tracks, cab, engine deck, lattice mast, top drive
    const rig = new THREE.Group(); rig.position.set(2.6, 0, -2.6); SUR.add(rig); SUR.userData.rig = rig;
    const rigM = mat(0xd8a41e, { metalness: .25, roughness: .45 }), rigD = mat(0x33383f, { metalness: .4, roughness: .5 });
    for (const z of [-.95, .95]) {
      const tr = box(rig, 3.4, .72, .62, rigD, .4, .38, z);
      for (let i = 0; i < 6; i++) { const w = cyl(rig, .26, .26, .66, steelM, -.95 + i * .55, .38, z, 12); w.rotation.x = Math.PI / 2; }
    }
    box(rig, 3.6, .3, 2.3, rigD, .4, .9, 0);
    box(rig, 1.9, 1.5, 1.9, rigM, 1.15, 1.85, -.1);                  // engine house
    for (let i = 0; i < 5; i++) box(rig, 1.5, .09, .05, rigD, 1.15, 1.45 + i * .22, .88);
    cyl(rig, .09, .09, .8, rigD, 1.8, 2.95, -.6, 8);                 // exhaust
    box(rig, 1.05, 1.65, 1.15, rigM, -.35, 1.9, .62);                // cab
    box(rig, .95, .85, .06, mat(0x1c2c3c, { metalness: .5, roughness: .2 }), -.35, 2.2, 1.22);
    box(rig, .06, .8, .9, mat(0x1c2c3c, { metalness: .5, roughness: .2 }), -.9, 2.2, .62);
    const mast = new THREE.Group(); mast.position.set(-1.7, 0, 0); rig.add(mast);
    for (const [dx, dz] of [[-.42, -.42], [.42, -.42], [-.42, .42], [.42, .42]])
      box(mast, .13, 7.6, .13, rigM, dx, 4.4, dz);
    for (let i = 0; i < 8; i++) {
      const y = 1.1 + i * .95;
      box(mast, .95, .09, .09, rigM, 0, y, .42); box(mast, .95, .09, .09, rigM, 0, y, -.42);
      box(mast, .09, .09, .95, rigM, .42, y, 0); box(mast, .09, .09, .95, rigM, -.42, y, 0);
      const d1 = box(mast, .07, 1.25, .07, rigM, 0, y + .45, .42); d1.rotation.z = .72;
      const d2 = box(mast, .07, 1.25, .07, rigM, .42, y + .45, 0); d2.rotation.x = .72;
    }
    box(mast, 1.15, .5, 1.15, rigD, 0, 8.35, 0);
    const sheave = cyl(mast, .42, .42, .14, steelM, 0, 8.0, 0, 18); sheave.rotation.x = Math.PI / 2;
    SUR.userData.sheave = sheave;
    const strut = box(rig, .14, 4.6, .14, rigM, -.7, 2.9, .7); strut.rotation.z = -.62;
    const strut2 = box(rig, .14, 4.6, .14, rigM, -.7, 2.9, -.7); strut2.rotation.z = -.62;
    drillPipe.position.set(.9, 0, -2.6); SUR.add(drillPipe);
    cyl(drillPipe, .13, .13, 8.4, steelM, 0, 4.2, 0, 12);
    for (let i = 0; i < 7; i++) box(drillPipe, .3, .16, .3, darkM, 0, .8 + i * 1.15, 0);   // collars show spin
    box(drillPipe, .62, .9, .62, mat(0xb84a2e, { metalness: .3, roughness: .45 }), 0, 6.6, 0); // top drive
    cyl(SUR, .55, .7, .5, darkM, .9, .25, -2.6, 14);                 // bore collar
    // tents, containers, floodlight, crates
    for (const [x, z, c] of [[-7.5, -5, 0xe8e0cc], [-4.6, -6.2, 0x3f6a8c], [8.6, -5.6, 0xe8e0cc]]) {
      box(SUR, 2.4, 1.15, 1.9, mat(c), x, .58, z);
      const roof = cyl(SUR, .02, 1.45, 2.5, mat(c), x, 1.62, z, 4); roof.rotation.set(0, Math.PI / 4, Math.PI / 2); roof.scale.set(1, 1, .62);
      box(SUR, .7, 1.0, .06, darkM, x, .5, z + .97);
    }
    box(SUR, 3.4, 1.5, 1.5, mat(0x2e6a8c, { metalness: .3, roughness: .5 }), 7.8, .75, -3.4);
    for (let i = 0; i < 8; i++) box(SUR, .08, 1.4, .05, darkM, 6.4 + i * .4, .75, -2.62);
    for (const [x, z] of [[-3.2, -1.6], [6.2, -.6]]) {
      cyl(SUR, .05, .07, 3.6, darkM, x, 1.8, z, 7);
      box(SUR, .95, .14, .14, darkM, x, 3.65, z);
      for (const dx of [-.32, .32]) { box(SUR, .42, .3, .18, darkM, x + dx, 3.55, z); box(SUR, .36, .24, .04, basic(0xfff0c0), x + dx, 3.55, z + .11); }
    }
    // Chilean flags (blue canton, white, red) — cloth segments wave
    for (const [x, z, h] of [[-2.2, -3.4, 4.6], [5.4, -4.2, 4.2], [-5.8, -2.6, 3.8], [8.2, -1.8, 3.6]]) {
      cyl(SUR, .035, .05, h, steelM, x, h / 2, z, 7);
      const f = new THREE.Group(); f.position.set(x, h - .12, z); SUR.add(f);
      const segs = [];
      for (let i = 0; i < 5; i++) {
        const s = new THREE.Group(); s.position.x = i * .34; f.add(s);
        box(s, .35, .42, .025, mat(0xf6f2e8, { side: THREE.DoubleSide }), .17, -.21, 0);
        box(s, .35, .42, .025, mat(0xc0272d, { side: THREE.DoubleSide }), .17, -.63, 0);
        if (i < 2) box(s, .35, .42, .03, mat(0x1c3f8c, { side: THREE.DoubleSide }), .17, -.21, 0);
        segs.push(s);
      }
      const star = sph(f, .09, basic(0xffffff), .34, -.21, .03, 8, 6); star.scale.z = .3;
      f.userData = { segs, ph: rnd() * 6 };
      flags.push(f);
    }
  }
  const waveFlags = t => flags.forEach(f => f.userData.segs.forEach((s, i) => {
    s.rotation.y = Math.sin(t * 5.2 + f.userData.ph - i * .85) * .34 * (i / 4 + .25);
    s.position.y = Math.sin(t * 5.2 + f.userData.ph - i * .85) * .07 * i;
  }));

  // ---------- CROSS-SECTION (mountain, strata, shelter) ----------
  const XSEC = new THREE.Group(); ctx.scene.add(XSEC);
  {
    const cols = [0xc99a62, 0xa97a4e, 0x8a5a38, 0x9c6c42, 0x74482c, 0x654026, 0x7c5232, 0x5a3a24];
    cols.forEach((c, i) => {
      box(XSEC, 17, 1.12, 1.4, mat(c, { flatShading: true }), 0, 6.4 - i * 1.08, -3.2);
      for (let j = 0; j < 12; j++) { const r = rock(XSEC, .22 + rnd() * .4, -8 + rnd() * 16, 6.4 - i * 1.08 + (rnd() - .5) * .7, -2.45, i + j); r.scale.z = .4; }
    });
    const peak = put(XSEC, new THREE.Mesh(new THREE.ConeGeometry(6.5, 3.2, 7), rockM[2]), -3.4, 8.4, -3.6); peak.scale.z = .6;
    const peak2 = put(XSEC, new THREE.Mesh(new THREE.ConeGeometry(5, 2.4, 7), rockM[0]), 4.6, 8.0, -3.8); peak2.scale.z = .6;
    // shelter cavity bottom centre: dark arch, warm glow, timber mouth
    box(XSEC, 4.6, 2.2, .5, mat(0x2e1e12), .4, .75, -2.35);
    const arch = cyl(XSEC, 2.3, 2.3, .5, mat(0x2e1e12), .4, 1.85, -2.35, 18); arch.rotation.x = Math.PI / 2; arch.scale.y = 1;
    box(XSEC, 4.2, 1.9, .1, basic(0x8c5a28), .4, .7, -2.08);
    for (const x of [-1.7, 2.5]) box(XSEC, .26, 2.6, .26, timberM, x, 1.3, -1.95);
    box(XSEC, 4.7, .28, .28, timberM, .4, 2.65, -1.95);
    // old spiral ramp hint + blocked tunnel to the right
    const ramp = box(XSEC, 6.4, .55, .3, mat(0x3a2818), 5.6, 2.6, -2.3); ramp.rotation.z = .42;
    for (let i = 0; i < 12; i++) rock(XSEC, .3 + rnd() * .4, 4.2 + rnd() * 1.8, 1.7 + rnd() * 1.4, -2.0, i);
    const fl = put(XSEC, new THREE.Mesh(new THREE.PlaneGeometry(34, 12), mat(0x6e4a2e)), 0, -.35, 0, false);
    fl.rotation.x = -Math.PI / 2;
  }
  const xPipe = new THREE.Group(); ctx.scene.add(xPipe);              // probe drill in cross-section
  {
    cyl(xPipe, .07, .07, 9, steelM, 0, 4.5, 0, 10);
    for (let i = 0; i < 8; i++) box(xPipe, .17, .12, .17, darkM, 0, .6 + i * 1.1, 0);
    const bit = put(xPipe, new THREE.Mesh(new THREE.ConeGeometry(.2, .55, 9), darkM), 0, -.2, 0); bit.rotation.x = Math.PI;
  }

  // ---------- SHAFT (capsule ride) ----------
  const SHAFT = new THREE.Group(); ctx.scene.add(SHAFT);
  {
    const cols = [0x8a5a38, 0x9c6c42, 0x74482c, 0xa97a4e, 0x654026, 0x7c5232];
    for (const s of [-1, 1]) {
      cols.concat(cols).forEach((c, i) => box(SHAFT, 6.4, 1.25, 1.6, mat(c, { flatShading: true }), s * 4.05, -2 + i * 1.22, -2.4));
      for (let i = 0; i < 60; i++) { const r = rock(SHAFT, .25 + rnd() * .55, s * (1.0 + rnd() * 5.4), -2.4 + rnd() * 14, -1.55 + rnd() * .3, i); r.scale.z = .45; }
      box(SHAFT, .22, 15, .22, steelM, s * .86, 4.5, -1.5);           // shaft guide
    }
    box(SHAFT, 1.9, 15, .4, mat(0x3a2818), 0, 4.5, -2.9);            // dark bore back
  }

  // ---------- FENIX CAPSULE (white / blue / red, window, wheels, cable) ----------
  const cap = new THREE.Group(); ctx.scene.add(cap);
  const capDoor = new THREE.Group();
  {
    const white = mat(0xf4f1e8, { metalness: .35, roughness: .3 });
    cyl(cap, .44, .44, 2.5, white, 0, 1.45, 0, 22);
    const top = sph(cap, .44, mat(0x1c4f9c, { metalness: .35, roughness: .3 }), 0, 2.7, 0, 20, 12); top.scale.y = .72;
    const bot = sph(cap, .44, mat(0xc0272d, { metalness: .35, roughness: .3 }), 0, .2, 0, 20, 12); bot.scale.y = .62;
    cyl(cap, .455, .455, .34, mat(0xc0272d, { metalness: .35, roughness: .3 }), 0, .62, 0, 22);
    cyl(cap, .455, .455, .3, mat(0x1c4f9c, { metalness: .35, roughness: .3 }), 0, 2.42, 0, 22);
    cyl(cap, .46, .46, .09, steelM, 0, 1.05, 0, 22);
    cyl(cap, .46, .46, .09, steelM, 0, 2.05, 0, 22);
    // door with round window, hinges, handle — swings open
    capDoor.position.set(-.34, 0, .3); cap.add(capDoor);
    const doorM = mat(0xe6e2d4, { metalness: .35, roughness: .3 });
    const dp = box(capDoor, .66, 1.85, .07, doorM, .34, 1.32, .1);
    box(capDoor, .7, .1, .09, mat(0xc0272d), .34, 2.28, .1);
    const win = cyl(capDoor, .17, .17, .05, mat(0x14202e, { metalness: .6, roughness: .15 }), .34, 1.92, .15, 18); win.rotation.x = Math.PI / 2;
    const rim = put(capDoor, new THREE.Mesh(new THREE.TorusGeometry(.18, .035, 8, 20), steelM), .34, 1.92, .16);
    box(capDoor, .5, .34, .03, mat(0x1c4f9c), .34, 1.38, .15);       // FENIX plate
    box(capDoor, .44, .08, .035, basic(0xffffff), .34, 1.38, .16);
    const hd = put(capDoor, new THREE.Mesh(new THREE.TorusGeometry(.13, .028, 8, 18), steelM), .6, 1.15, .18);
    for (const y of [.7, 1.3, 1.95]) box(capDoor, .08, .18, .1, darkM, .02, y, .1);
    // dark interior behind door
    box(cap, .62, 1.8, .1, mat(0x1a140e), 0, 1.32, .36);
    // guide wheels top and bottom, springs, lights, lifting eye
    cap.userData.wheels = [];
    for (const y of [.45, 2.55]) for (const a of [.6, 2.2, 3.7, 5.3]) {
      const g = new THREE.Group(); g.position.set(Math.cos(a) * .5, y, Math.sin(a) * .5); g.rotation.y = -a; cap.add(g);
      const arm = box(g, .3, .07, .07, steelM, .12, 0, 0);
      const w = cyl(g, .15, .15, .09, darkM, .3, 0, 0, 14); w.rotation.x = Math.PI / 2;
      const hub = cyl(g, .06, .06, .11, steelM, .3, 0, 0, 10); hub.rotation.x = Math.PI / 2;
      cap.userData.wheels.push(w);
    }
    for (const a of [.4, 2.7, 4.9]) { const l = sph(cap, .07, basic(0xffe9a8), Math.cos(a) * .45, 2.68, Math.sin(a) * .45, 9, 7); l.castShadow = false; }
    const eye = put(cap, new THREE.Mesh(new THREE.TorusGeometry(.16, .04, 8, 18), steelM), 0, 3.15, 0);
    cyl(cap, .05, .08, .3, steelM, 0, 2.98, 0, 9);
  }
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(.028, .028, 1, 6), darkM); ctx.scene.add(cable);
  function setCable(x, y0, y1, z) {
    cable.visible = true; cable.scale.set(1, Math.max(y1 - y0, .01), 1);
    cable.position.set(x, (y0 + y1) / 2, z); cable.rotation.set(0, 0, 0);
  }

  // ---------- PROPS ----------
  const pipe = new THREE.Group(); ctx.scene.add(pipe);                // probe pipe into tunnel
  {
    cyl(pipe, .15, .15, 7, mat(0xd6dde6,{metalness:.65,roughness:.28}), 0, 3.5, 0, 14);
    for (let i = 0; i < 6; i++) box(pipe, .36, .2, .36, mat(0xc0272d,{metalness:.3,roughness:.4}), 0, .7 + i * 1.15, 0);
    const bit = put(pipe, new THREE.Mesh(new THREE.ConeGeometry(.19, .5, 9), darkM), 0, -.18, 0); bit.rotation.x = Math.PI;
  }
  const crate = new THREE.Group(); ctx.scene.add(crate);
  {
    const cm = mat(0xa97a4e);
    box(crate, 1.15, .1, .8, cm, 0, .05, 0);
    for (const s of [-1, 1]) { box(crate, 1.15, .55, .08, cm, 0, .32, s * .36); box(crate, .08, .55, .8, cm, s * .54, .32, 0); }
    for (let i = 0; i < 4; i++) box(crate, 1.17, .07, .05, timberM, 0, .14 + i * .15, .41);
    const lid = box(crate, 1.15, .07, .8, cm, -.95, .28, -.2); lid.rotation.set(0, .4, .5);
    const tinCols = [0xc0272d, 0x2e7d4f, 0xd8a41e, 0x2e6a8c];
    for (let i = 0; i < 8; i++) {
      const x = -.38 + (i % 4) * .26, z = -.16 + Math.floor(i / 4) * .32;
      cyl(crate, .105, .105, .26, mat(tinCols[i % 4], { metalness: .4, roughness: .35 }), x, .62, z, 12);
      cyl(crate, .108, .108, .04, steelM, x, .76, z, 12);
    }
    for (let i = 0; i < 3; i++) { const b = cyl(crate, .07, .085, .42, mat(0x7ab8d8, { transparent: true, opacity: .8, roughness: .2 }), .75 + i * .2, .21, .25, 10); }
  }
  const tin = new THREE.Group(); ctx.scene.add(tin);
  { cyl(tin, .11, .11, .27, mat(0xc0272d, { metalness: .4, roughness: .35 }), 0, 0, 0, 14);
    cyl(tin, .113, .113, .045, steelM, 0, .15, 0, 14);
    box(tin, .16, .1, .02, basic(0xf6f2e8), 0, 0, .11); }
  const spoon = new THREE.Group(); ctx.scene.add(spoon);
  { const h = cyl(spoon, .014, .014, .34, steelM, 0, 0, 0, 6); h.rotation.z = 1.1;
    const b = sph(spoon, .055, steelM, .16, .09, 0, 10, 7); b.scale.set(1.4, .4, .9); }
  const hammer = new THREE.Group(); ctx.scene.add(hammer);
  { const h = cyl(hammer, .03, .035, .62, timberM, 0, .2, 0, 8);
    box(hammer, .34, .15, .15, darkM, .05, .55, 0); }
  const note = (() => {                                               // the red note, real words
    const c = document.createElement('canvas'); c.width = 512; c.height = 380;
    const g = c.getContext('2d');
    g.fillStyle = '#f3ead6'; g.fillRect(0, 0, 512, 380);
    g.strokeStyle = 'rgba(120,100,70,.35)'; for (let y = 40; y < 380; y += 34) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
    g.fillStyle = '#c0272d'; g.textAlign = 'center';
    g.font = '900 62px Montserrat, sans-serif';
    g.fillText('ESTAMOS BIEN', 256, 95);
    g.fillText('EN EL REFUGIO', 256, 180);
    g.font = '900 120px Montserrat, sans-serif';
    g.fillText('LOS 33', 256, 330);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const grp = new THREE.Group();
    const p = put(grp, new THREE.Mesh(new THREE.PlaneGeometry(.95, .7), new THREE.MeshStandardMaterial({ map: tex, roughness: .9, side: THREE.DoubleSide })), 0, 0, 0);
    box(grp, .3, .09, .02, mat(0x33383f), 0, .38, .01);              // tape
    box(grp, .3, .09, .02, mat(0x33383f), 0, -.38, .01);
    ctx.scene.add(grp); return grp;
  })();
  const board = new THREE.Group(); ctx.scene.add(board);              // day-count board
  {
    box(board, 1.5, 1.9, .09, mat(0x2e3a34), 0, 1.35, 0);
    box(board, 1.62, .1, .12, timberM, 0, 2.34, 0); box(board, 1.62, .1, .12, timberM, 0, .36, 0);
    for (const s of [-1, 1]) box(board, .09, .8, .09, timberM, s * .62, .2, 0);
    board.userData.marks = [];
    for (let i = 0; i < 17; i++) {
      const m = box(board, .045, .3, .02, basic(0xf6f2e8), -.58 + (i % 6) * .23, 1.95 - Math.floor(i / 6) * .52, .06);
      m.rotation.z = (i % 5 === 4) ? 1.15 : (rnd() - .5) * .14;
      board.userData.marks.push(m);
    }
  }
  const tubes = new THREE.Group(); ctx.scene.add(tubes);              // paloma supply tubes
  const palomas = [];
  {
    for (const x of [-.55, .55]) {
      cyl(tubes, .09, .09, 7, steelM, x, 3.5, 0, 12);
      cyl(tubes, .13, .16, .3, mat(0xb84a2e, { metalness: .3, roughness: .45 }), x, .15, 0, 12);
    }
    const cols = [0x2e7d4f, 0xd8a41e, 0xc0272d, 0x2e6a8c];
    for (let i = 0; i < 4; i++) {
      const p = new THREE.Group(); ctx.scene.add(p);
      cyl(p, .13, .13, 1.05, mat(cols[i], { metalness: .3, roughness: .4 }), 0, 0, 0, 14);
      cyl(p, .14, .14, .1, steelM, 0, .55, 0, 14); cyl(p, .14, .14, .1, steelM, 0, -.55, 0, 14);
      box(p, .18, .3, .02, basic(0xf6f2e8), 0, .05, .13);
      if (i === 2) { box(p, .07, .24, .025, mat(0xc0272d), 0, .05, .145); box(p, .24, .07, .025, mat(0xc0272d), 0, .05, .145); }
      palomas.push(p);
    }
  }
  const beam = (() => {                                               // helmet lamp beam
    const m = new THREE.Mesh(new THREE.ConeGeometry(.85, 3.4, 18, 1, true),
      basic(0xffe2a0, { transparent: true, opacity: .30, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    m.castShadow = false; ctx.scene.add(m); return m;
  })();
  function setBeam(x, y, z, tx, ty, tz, op = .3) {
    beam.visible = true; beam.material.opacity = op;
    const a = V(x, y, z), b = V(tx, ty, tz), d = b.clone().sub(a);
    beam.scale.set(1, d.length() / 3.4, 1);
    beam.position.copy(a).addScaledVector(d, .5);
    beam.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize().negate());
  }
  const lampGlow = sph(ctx.scene, .085, basic(0xfff0c0, { transparent: true, opacity: .95, blending: THREE.AdditiveBlending, depthWrite: false }), 0, -10, 0, 12, 9);
  lampGlow.castShadow = false;
  const rings = [];                                                   // tapping sound rings
  for (let i = 0; i < 3; i++) {
    const r = put(ctx.scene, new THREE.Mesh(new THREE.TorusGeometry(.3, .022, 6, 26),
      basic(0xffd98a, { transparent: true, opacity: 0, depthWrite: false })), 0, -10, 0, false);
    rings.push(r);
  }

  // ---------- CAST ----------
  const hero = R6.make(ctx, CIV.worker_miner);
  const minerDefs = ['worker_big', 'worker_miner', 'worker_small', 'worker_miner', 'worker_big', 'worker_miner', 'worker_small', 'worker_miner'];
  const miners = minerDefs.map(k => R6.make(ctx, CIV[k]));
  const crewDefs = ['worker_big', 'staff_polo', 'worker_small', 'staff_check'];
  const crew = crewDefs.map((k, i) => R6.make(ctx, k.startsWith('staff') ? vary(k, i + 2) : CIV[k]));
  const E = (def, name, t, s) => R6.expr({ ...exOf(def, name, R6.EX), blink: R6.blink(t, s) });
  function standFig(f, def, x, y, z, t, expr = 'calm', yaw = 1.35, hands = null, lean = 0, seedN = 5, head = null) {
    f.mesh.visible = true;
    let H = R6.stand(f.G, [x, y, z], yaw, t, { seed: seedN });
    H.lean = lean; if (hands) H.hands = hands; if (head) H.head = head;
    f.draw({ ...H, E: E(def, expr, t, seedN) }, { t });
  }
  const heroAt = (x, y, z, t, expr, yaw, hands, lean, head) => standFig(hero, CIV.worker_miner, x, y, z, t, expr, yaw, hands, lean, 5, head);
  function minerAt(i, x, y, z, t, expr = 'calm', yaw = 1.35, hands = null, lean = 0, head = null) {
    standFig(miners[i], CIV[minerDefs[i]], x, y, z, t, expr, yaw, hands, lean, i + 2, head);
  }
  function crewAt(i, x, y, z, t, expr = 'calm', yaw = 1.35, hands = null, lean = 0) {
    const k = crewDefs[i];
    standFig(crew[i], k.startsWith('staff') ? vary(k, i + 2) : CIV[k], x, y, z, t, expr, yaw, hands, lean, i + 11);
  }
  function walkFig(f, def, x0, x1, y, z, u, t, expr = 'calm', handsFn = null, seedN = 5) {
    f.mesh.visible = true;
    const dir = Math.sign(x1 - x0 || 1);
    const path = q => V(x0 + q * dir, y, z);
    let H = R6.walk(f.G, path, u * Math.abs(x1 - x0), { stride: .72, lean: .12 });
    if (handsFn) H.hands = handsFn(lerp(x0, x1, u));
    f.draw({ ...H, E: E(def, expr, t, seedN) }, { t });
    return lerp(x0, x1, u);
  }
  const armsUp = (x, y, z, h = 1.68, w = .5) => ({
    L: { p: V(x + w, y + h, z + .25), kind: 'open' }, R: { p: V(x - w, y + h, z + .25), kind: 'open' } });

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
      og.lineJoin = 'round'; og.strokeStyle = 'rgba(20,10,4,.9)'; og.lineWidth = size / 7;
      og.strokeText(txt, 0, 0); og.fillStyle = col; og.fillText(txt, 0, 0); og.restore();
    };
    if (t < L.TLE(1)) { big('33 MEN', 205, 190, '#ffd27a'); big('69 DAYS', 390, 190); }
    if (t >= L.TL_(2) && t < L.TLE(2)) { big('5 AUGUST 2010', 215, 108, '#ffd27a'); big('THE COLLAPSE', 345, 104, '#ffb3a7'); }
    if (t >= L.TL_(3) && t < L.TLE(3)) { big('LUIS URZÚA', 205, 116, '#ffd27a'); if (t >= L.T(25)) big('700 METRES DOWN', 340, 96); }
    if (t >= L.TL_(4) && t < L.TLE(4)) { big('FOOD FOR', 205, 104); big('2 DAYS', 345, 168, '#ffb3a7'); }
    if (t >= L.TL_(5) && t < L.TLE(5)) big('EVERY OTHER DAY', 235, 100, '#ffd27a');
    if (t >= L.TL_(6) && t < L.TLE(6)) big('DRILLS SEARCH', 225, 112, '#ffd27a');
    if (t >= L.TL_(7) && t < L.TLE(7)) {
      const d = Math.max(1, Math.round(lerp(1, 17, ss(seg(t, L.TL_(7), L.T(55))))));
      big(`DAY ${d}`, 225, 170, '#ffb3a7'); big('NO CONTACT', 370, 92);
    }
    if (t >= L.TL_(8) && t < L.TLE(8)) big('A DRILL!', 230, 150, '#ffd27a');
    if (t >= L.TL_(9) && t < L.TLE(9)) big(t < L.T(73) ? 'TAP. TAP. TAP.' : 'THE NOTE', 235, 112, '#ffd27a');
    if (t >= L.TL_(10) && t < L.TLE(10)) { big('ALL 33', 205, 170, '#ffd27a'); big('ALIVE', 365, 150, '#a8e6a1'); }
    if (t >= L.TL_(11) && t < L.TLE(11)) big('FOOD + MEDICINE', 235, 100, '#ffd27a');
    if (t >= L.TL_(12) && t < L.TLE(12)) { big('ONE SHAFT', 215, 128, '#ffd27a'); big('THROUGH HARD ROCK', 350, 84); }
    if (t >= L.TL_(13) && t < L.TLE(13)) { big('FÉNIX', 210, 170, '#ffd27a'); big('ONE MAN AT A TIME', 360, 86); }
    if (t >= L.TL_(14) && t < L.TLE(14)) big('TOWARD DAYLIGHT', 235, 102, '#ffd27a');
    if (t >= L.TL_(15) && t < L.TLE(15)) {
      const n = Math.max(1, Math.round(lerp(1, 33, ss(seg(t, L.TL_(15), L.T(126))))));
      big(`${n} / 33`, 235, 190, '#ffd27a');
    }
    if (t >= L.TL_(16) && t < L.TLE(16)) { big('LUIS LAST', 215, 140, '#ffd27a'); big('69 DAYS', 360, 120); }
    if (t >= L.TL_(17)) big('EVERY ONE', 270, 160, '#ffd27a', ss(seg(t, L.T(138), L.T(138) + .4)));
  }

  // ---------- SHOTS (close: hero large; one deliberate cross-section) ----------
  const SHOTS = [
    [0, L.TLE(1), [.35, 1.55, 5.8, 0, 1.15, 0, 47], [.25, 1.48, 4.9, 0, 1.1, 0, 47], 'hillgold', [0, 1.1, 0]],
    [L.TLE(1), L.TLE(2), [-.6, 1.9, 8.2, .4, 1.35, 0, 48], [-.4, 1.8, 7.3, .4, 1.35, 0, 48], 'hillgold', [.4, 1.3, 0]],
    [L.TLE(2), L.TLE(3), [0, 4.2, 11.8, 0, 3.0, -2, 48], [0, 3.1, 10.2, 0, 2.4, -2, 48], 'hill', [0, 2.4, -2]],
    [L.TLE(3), L.TLE(4), [.3, 1.55, 5.8, 0, 1.0, 0, 47], [.2, 1.48, 5.0, 0, .98, 0, 47], 'hillgold', [0, 1.0, 0]],
    [L.TLE(4), L.TLE(5), [-.4, 1.65, 7.2, 0, 1.1, 0, 47], [.4, 1.65, 6.9, .1, 1.1, 0, 47], 'hillgold', [0, 1.1, 0]],
    [L.TLE(5), L.TLE(6), [-1.2, 2.4, 9.2, .7, 2.4, -2, 48], [-.9, 2.2, 8.2, .7, 2.4, -2, 48], 'day', [.7, 2.2, -2]],
    [L.TLE(6), L.TLE(7), [.3, 1.65, 6.6, 0, 1.15, 0, 47], [.2, 1.58, 5.8, 0, 1.12, 0, 47], 'hillgold', [0, 1.1, 0]],
    [L.TLE(7), L.TLE(8), [-.3, 1.75, 6.9, .1, 1.5, 0, 47], [-.2, 1.68, 6.1, .1, 1.5, 0, 47], 'hillgold', [.1, 1.4, 0]],
    [L.TLE(8), L.TLE(9), [.3, 1.6, 5.9, 0, 1.2, 0, 47], [.2, 1.52, 5.1, 0, 1.18, 0, 47], 'hillgold', [0, 1.2, 0]],
    [L.TLE(9), L.TLE(10), [-.7, 2.0, 8.0, .3, 1.8, -1, 48], [-.5, 2.2, 7.1, .3, 1.9, -1, 48], 'day', [.3, 1.8, -1]],
    [L.TLE(10), L.TLE(11), [.3, 1.75, 6.7, 0, 1.3, 0, 47], [.2, 1.68, 5.9, 0, 1.28, 0, 47], 'hillgold', [0, 1.2, 0]],
    [L.TLE(11), L.TLE(12), [1.2, 2.7, 9.4, .3, 2.7, -2, 48], [.9, 2.5, 8.4, .3, 2.6, -2, 48], 'day', [.4, 2.5, -2]],
    [L.TLE(12), L.TLE(13), [-.3, 1.75, 6.6, .1, 1.35, 0, 47], [-.2, 1.68, 5.8, .1, 1.32, 0, 47], 'hillgold', [.1, 1.3, 0]],
    [L.TLE(13), L.TLE(14), [.5, 2.2, 7.2, 0, 2.2, -1, 47], [.4, 4.2, 6.7, 0, 4.2, -1, 47], 'hillgold', [0, 3.2, -1]],
    [L.TLE(14), L.TLE(15), [-.8, 2.2, 9.2, .2, 1.7, -1, 48], [-.6, 2.05, 8.2, .2, 1.7, -1, 48], 'dawn', [.2, 1.6, -1]],
    [L.TLE(15), L.DUR, [.4, 1.75, 7.3, 0, 1.35, 0, 47], [.3, 1.68, 6.3, 0, 1.32, 0, 47], 'hillgold', [0, 1.3, 0]],
  ];
  const shotAt = t => { let s = SHOTS[0]; for (const q of SHOTS) if (t >= q[0]) s = q; return s; };
  const camAt = t => { const s = shotAt(t), u = ss(seg(t, s[0], s[1])); return s[2].map((a, i) => lerp(a, s[3][i], u)); };

  let curState = '';
  function update(ts, tc) {
    const t = tc, s = shotAt(t), idx = SHOTS.indexOf(s);
    // camera shake on collapse / drill breakthrough
    const cam = camAt(ts);
    const shakeAt = (t0, amp) => t >= t0 ? Math.sin((t - t0) * 30) * amp * Math.max(0, 1 - (t - t0) * 1.1) : 0;
    if (idx === 1) { const sh = shakeAt(L.T(16), .09); cam[0] += sh; cam[1] += sh * .7; }
    if (idx === 0) { const sh = Math.sin(t * 26) * .035 * (1 - clamp01(t / 2.2)); cam[0] += sh; cam[1] += sh * .6; }
    if (idx === 7) { const sh = shakeAt(L.T(63), .06); cam[0] += sh; cam[1] += sh * .7; }
    place(ctx, cam);
    if (s[4] !== curState) { ctx.setState(s[4], false, true); curState = s[4]; ctx.setShadow({ cx: 0, cz: 0, half: 24, dist: 110 }); }
    overlay(t);
    hero.mesh.visible = true;
    for (const p of [...miners, ...crew]) p.mesh.visible = false;
    TUN.visible = SUR.visible = XSEC.visible = SHAFT.visible = false;
    rubble.visible = pipe.visible = xPipe.visible = cap.visible = cable.visible = false;
    crate.visible = tin.visible = spoon.visible = hammer.visible = note.visible = board.visible = tubes.visible = false;
    beam.visible = lampGlow.visible = false;
    palomas.forEach(p => p.visible = false);
    rings.forEach(r => r.visible = false);
    falling(t, false); noDust();
    capDoor.rotation.y = 0;
    waveFlags(t);

    if (idx === 0) {                                    // HOOK: Luis huge, collapse behind him
      TUN.visible = true; rubble.visible = true;
      rubble.position.set(lerp(3.4, 2.1, ss(seg(t, 0, L.TLE(1)))), 0, -1.4);
      falling(t, true, 1.6, .8);
      dustBurst(3.2, .3, -1, clamp01((t % 1.5) / 1.5), 1.2);
      const fl = .85 + Math.sin(t * 23) * .15;
      heroAt(-.38, 0, 1.0, t, 'surprise', 1.15, {
        L: { p: V(-1.25, 1.35, 1.55), kind: 'open' }, R: { p: V(.08, .95, 1.6), kind: 'open' } }, .16,
        { yaw: .55, pitch: -.12, tilt: .08 });
      lampGlow.visible = true; lampGlow.position.set(-.42, 1.62, 1.5); lampGlow.scale.setScalar(fl);
      setBeam(-.42, 1.62, 1.5, 2.6, 1.1, -1.2, .17 * fl);
      minerAt(0, -1.45, 0, -.1, t, 'surprise', 1.0, armsUp(-1.45, 0, -.1, 1.7, .5), .2);
      minerAt(2, .75, 0, -.3, t, 'worry', 1.7, null, .28);
    } else if (idx === 1) {                             // collapse: rubble seals the tunnel
      TUN.visible = true; rubble.visible = true;
      const u = ss(seg(t, L.T(15), L.T(16) + .8));
      rubble.position.set(lerp(7.5, 2.9, u), 0, -.8);
      rubble.rotation.y = (1 - u) * .2;
      falling(t, t >= L.T(15), 3.4, .65);
      if (t >= L.T(16)) dustBurst(3.6, .3, -.4, clamp01((t - L.T(16)) / 1.4), 1.6);
      const run = ss(seg(t, L.T(15), L.TLE(2)));
      if (run > .02 && run < .98) walkFig(hero, CIV.worker_miner, 2.2, -.6, 0, 1.0, run, t, 'surprise');
      else heroAt(run >= .98 ? -.6 : 2.2, 0, 1.0, t, 'surprise', run >= .98 ? .5 : 1.2,
        { L: { p: V(-1.25, 1.4, 1.4), kind: 'open' }, R: { p: V(.05, 1.25, 1.45), kind: 'open' } }, .18);
      lampGlow.visible = true; lampGlow.position.set(lerp(2.2, -.6, run), 1.62, 1.35);
      minerAt(0, -2.6, 0, .3, t, 'surprise', .7, armsUp(-2.6, 0, .3, 1.75, .52), .15);
      minerAt(1, -1.5, 0, -.7, t, 'worry', .8, null, .3);
      minerAt(3, .7, 0, -.9, t, 'surprise', .6, null, .22);
    } else if (idx === 2) {                             // cross-section: 700 m, hero foreground
      XSEC.visible = true; xPipe.visible = true;
      const u = ss(seg(t, L.TL_(3), L.TLE(3)));
      xPipe.position.set(3.4, lerp(9.5, 6.2, u), -1.9); xPipe.rotation.y = t * 7;
      heroAt(-1.15, -.35, 3.6, t, 'worry', 1.25, {
        L: { p: V(-1.65, .75, 4.0), kind: 'grip' }, R: { p: V(-.65, 1.35, 3.9), kind: 'open' } }, .08,
        { yaw: .3, pitch: -.35, tilt: 0 });
      lampGlow.visible = true; lampGlow.position.set(-1.05, 1.28, 3.95);
      // miners in the shelter cavity
      [[-.9, 'calm'], [.2, 'worry'], [1.3, 'calm'], [2.2, 'worry']].forEach(([x, ex], i) =>
        minerAt(i, x, -.35, -1.2, t, ex, 1.4, null, .1));
      minerAt(4, -.2, -.35, 1.4, t, 'calm', 1.2, null, .12);
    } else if (idx === 3) {                             // food for two days: crate close
      TUN.visible = true; crate.visible = true; tin.visible = true;
      crate.position.set(.55, 0, .45); crate.rotation.y = -.25;
      const u = ss(seg(t, L.T(31), L.T(33)));
      tin.position.set(lerp(.3, -.55, u), lerp(.85, 1.12, u) + Math.sin(u * Math.PI) * .25, 1.35);
      heroAt(-.55, 0, .95, t, 'worry', 1.05, {
        L: { p: V(-1.35, .8, 1.35), kind: 'open' },
        R: { p: V(lerp(.3, -.55, u), lerp(.8, 1.02, u), 1.35), kind: 'grip' } }, .22 - u * .12,
        { yaw: .25, pitch: .3, tilt: 0 });
      lampGlow.visible = true; lampGlow.position.set(-.85, 1.6, 1.4);
      setBeam(-.85, 1.6, 1.4, .45, .55, .5, .2);
      minerAt(0, 1.45, 0, -.2, t, 'worry', 1.8, null, .18, { yaw: -.3, pitch: .35, tilt: 0 });
      minerAt(2, -1.5, 0, -.3, t, 'calm', 1.1, null, .14);
      minerAt(3, 2.7, 0, -.8, t, 'worry', 1.9, null, .2);
    } else if (idx === 4) {                             // ration passed hand to hand
      TUN.visible = true; tin.visible = true; spoon.visible = true; crate.visible = true;
      crate.position.set(-2.3, 0, -.2); crate.rotation.y = .3;
      const xs = [-1.65, -.82, 0, .82, 1.65];
      const u = clamp01(seg(t, L.T(38), L.TLE(5) - .15));
      const segU = u * 4, k = Math.min(3, Math.floor(segU)), f = ss(segU - k);
      const tx = lerp(xs[k], xs[k + 1], f);
      tin.position.set(tx + .28, 1.08 + Math.sin(f * Math.PI) * .12, 1.15);
      spoon.position.set(tx + .5, 1.32 + Math.sin(t * 3) * .04, 1.2); spoon.rotation.z = Math.sin(t * 3) * .2;
      heroAt(xs[0], 0, .85, t, 'calm', .9, {
        L: { p: V(xs[0] - .4, .85, 1.15), kind: 'open' },
        R: { p: V(xs[0] + .55, 1.1, 1.15), kind: 'open', palm: V(0, 1, 0) } }, .1);
      lampGlow.visible = true; lampGlow.position.set(xs[0] + .1, 1.6, 1.2);
      for (let i = 1; i < 5; i++) {
        const reach = (i === k + 1 || i === k) ? 1 : .35;
        minerAt(i - 1, xs[i], 0, .7 - (i % 2) * .35, t, i === k + 1 ? 'smile' : 'calm', 1.35, {
          L: { p: V(xs[i] - .5 * reach - .1, 1.08, 1.1), kind: 'open', palm: V(0, 1, 0) },
          R: { p: V(xs[i] + .45, .9, 1.05), kind: 'open' } }, .12);
      }
    } else if (idx === 5 || idx === 11) {               // surface rig drilling
      SUR.visible = true;
      const big = idx === 11;
      drillPipe.rotation.y = t * (big ? 11 : 8);
      drillPipe.position.y = Math.sin(t * 2.2) * .14 - (big ? .3 : 0);
      if (SUR.userData.sheave) SUR.userData.sheave.rotation.z = t * 3;
      dustBurst(.9, .25, -2.2, clamp01((t % 1.1) / 1.1), big ? 1.5 : 1.0);
      falling(t, big, .9, .16);
      fallers.forEach(r => { if (r.visible) r.position.y = .3 + ((t * r.userData.sp + r.userData.ph) % 1) * 1.4; });
      hero.mesh.visible = false;
      crewAt(0, -.6, 0, .6, t, 'effort', .8, {
        L: { p: V(-1.05, 1.15, .95), kind: 'grip' }, R: { p: V(-.15, 1.3, .95), kind: 'grip' } }, .18);
      crewAt(1, 2.6, 0, .9, t, 'calm', 1.9, {
        R: { p: V(2.1, 1.75, 1.15), kind: 'open' } }, .05);
      crewAt(2, -2.2, 0, -.4, t, 'calm', 1.0, null, .1);
      if (big) { crewAt(3, 4.2, 0, -.2, t, 'effort', 2.0, null, .2);
        crate.visible = true; crate.position.set(3.6, 0, 1.0); crate.rotation.y = .4; }
      // pipe stack
    } else if (idx === 6) {                             // 17 days: board fills, men wait
      TUN.visible = true; board.visible = true;
      board.position.set(.85, 0, -.4); board.rotation.y = -.28;
      const d = Math.max(1, Math.round(lerp(1, 17, ss(seg(t, L.TL_(7), L.T(55))))));
      board.userData.marks.forEach((m, i) => m.visible = i < d);
      const write = Math.sin(t * 7) * .12;
      heroAt(-.15, 0, .6, t, 'worry', .55, {
        L: { p: V(-.05, .85, .9), kind: 'open' },
        R: { p: V(1.15, 1.65 + write, .15), kind: 'grip' } }, .14, { yaw: .5, pitch: .1, tilt: 0 });
      lampGlow.visible = true; lampGlow.position.set(.45, 1.6, .9);
      setBeam(.45, 1.6, .9, 1.6, 1.5, -.5, .2);
      // sitting miners, heads down then up
      [[-1.25, .3], [-2.0, -.5], [1.9, .2]].forEach(([x, z], i) => {
        const f = miners[i]; f.mesh.visible = true;
        let H = R6.sit(f.G, [x, 0, z], 1.35, .34);
        H.lean = .3; H.head = { yaw: 0, pitch: .45, tilt: .1 };
        H.hands = { L: { p: V(x - .3, .55, z + .45), kind: 'open' }, R: { p: V(x + .3, .55, z + .45), kind: 'open' } };
        f.draw({ ...H, E: E(CIV[minerDefs[i]], 'worry', t, i + 2) }, { t });
      });
      minerAt(3, -3.6, 0, -1.0, t, 'calm', 1.2, null, .2);
    } else if (idx === 7) {                             // drill breaks through
      TUN.visible = true; pipe.visible = true;
      const u = ss(seg(t, L.T(62), L.T(64)));
      pipe.position.set(.65, lerp(5.2, 1.55, u), -.3);
      pipe.rotation.y = t * 12 * (1 - u * .85);
      if (t >= L.T(63)) { falling(t, true, .65, .22); dustBurst(.65, 2.6, -.3, clamp01((t - L.T(63)) / 1.2), .9); }
      const joy = ss(seg(t, L.T(64), L.TLE(8)));
      heroAt(-.45, 0, .9, t, joy > .3 ? 'grin' : 'surprise', .85,
        joy > .3 ? armsUp(-.35, 0, .95, 2.0, .6) : { L: { p: V(-.85, 1.2, 1.3), kind: 'open' }, R: { p: V(.2, 1.45, 1.25), kind: 'open' } },
        .05, { yaw: .45, pitch: -.4, tilt: 0 });
      lampGlow.visible = true; lampGlow.position.set(-.25, 1.62, 1.3);
      setBeam(-.25, 1.62, 1.3, 1.15, 2.2, -.4, .16);
      minerAt(0, -1.9, 0, .2, t, joy > .3 ? 'grin' : 'surprise', .9, joy > .3 ? armsUp(-1.9, 0, .2, 1.9, .55) : null, .08);
      minerAt(1, 1.6, 0, .1, t, joy > .3 ? 'grin' : 'surprise', 1.9, joy > .3 ? armsUp(1.6, 0, .1, 1.85, .52) : null, .08);
      minerAt(3, -3.1, 0, -.7, t, 'surprise', 1.0, null, .12);
    } else if (idx === 8) {                             // hammer the pipe, tape the note
      TUN.visible = true; pipe.visible = true; hammer.visible = true;
      pipe.position.set(.55, 1.55, -.1); pipe.rotation.y = 0;
      const tapping = t < L.T(73);
      const swing = tapping ? Math.abs(Math.sin(t * 9)) : 0;
      hammer.visible = tapping;
      hammer.position.set(.55 + swing * .18, 1.35 + swing * .3, .35);
      hammer.rotation.z = -1.15 + swing * .95;
      if (tapping) rings.forEach((r, i) => {
        const u = ((t * 1.43) + i / 3) % 1;
        r.visible = true; r.position.set(.55, 1.85 + u * 2.2, -.1); r.rotation.x = Math.PI / 2;
        r.scale.setScalar(.6 + u * 1.6); r.material.opacity = .9 * (1 - u);
      });
      const nu = ss(seg(t, L.T(74), L.T(77)));
      note.visible = t >= L.T(73);
      note.position.set(lerp(-.1, .55, nu), lerp(1.05, 1.7, nu), lerp(.75, .28, nu));
      note.rotation.y = lerp(.3, 0, nu);
      heroAt(-.15, 0, .8, t, tapping ? 'effort' : 'smile', .8, tapping ? {
        L: { p: V(.55, 1.5, .3), kind: 'grip' },
        R: { p: V(.5 + swing * .15, 1.3 + swing * .25, .4), kind: 'grip' } } : {
        L: { p: V(lerp(-.45, .6, nu), lerp(1.1, 1.75, nu), .6), kind: 'open' },
        R: { p: V(lerp(.25, 1.3, nu), lerp(1.1, 1.75, nu), .55), kind: 'open' } }, .12,
        { yaw: .45, pitch: -.1, tilt: 0 });
      lampGlow.visible = true; lampGlow.position.set(-.05, 1.62, 1.15);
      setBeam(-.05, 1.62, 1.15, .95, 1.8, -.2, .2);
      minerAt(0, -1.8, 0, .1, t, 'grin', 1.0, armsUp(-1.8, 0, .1, 1.85, .52), .05);
      minerAt(2, 1.6, 0, -.1, t, 'smile', 1.9, null, .08);
    } else if (idx === 9) {                             // note rises to surface, crew erupts
      SUR.visible = true; note.visible = true; pipe.visible = true;
      const u = ss(seg(t, L.TL_(10), L.T(81)));
      pipe.position.set(.9, lerp(-.6, 1.2, u), -2.6); pipe.rotation.y = 0;
      drillPipe.visible = false;
      const grab = ss(seg(t, L.T(81), L.T(83)));
      note.position.set(lerp(.9, -.35, grab), lerp(lerp(1.0, 2.5, u), 1.75, grab), lerp(-2.25, .55, grab));
      note.scale.setScalar(lerp(1, 1.35, grab));
      note.rotation.y = lerp(0, .12, grab);
      hero.mesh.visible = false;
      const joy = ss(seg(t, L.T(82), L.TLE(10)));
      crewAt(0, -.55, 0, .35, t, joy > .3 ? 'grin' : 'surprise', 1.2, {
        L: { p: V(-.95, 1.8, .7), kind: 'open' }, R: { p: V(.15, 1.85, .7), kind: 'open' } }, .05);
      crewAt(1, 1.1, 0, .7, t, joy > .3 ? 'grin' : 'calm', 1.6, joy > .3 ? armsUp(1.1, 0, .7, 2.0, .58) : null, .05);
      crewAt(2, -2.1, 0, .1, t, joy > .3 ? 'laugh' : 'calm', 1.1, joy > .3 ? armsUp(-2.1, 0, .1, 1.9, .52) : null, .05);
      crewAt(3, 2.7, 0, -.1, t, joy > .3 ? 'grin' : 'calm', 1.8, joy > .3 ? armsUp(2.7, 0, -.1, 1.95, .55) : null, .05);
    } else if (idx === 10) {                            // palomas: food + medicine tubes
      TUN.visible = true; tubes.visible = true;
      tubes.position.set(.5, 1.7, -.5);
      palomas.forEach((p, i) => {
        p.visible = true;
        const u = clamp01(seg(t, L.TL_(11) + i * .38, L.TL_(11) + i * .38 + .85));
        const x = .5 + (i % 2 ? .55 : -.55);
        if (i < 2) p.position.set(x, lerp(4.6, 1.15, ss(u)), -.6);
        else { p.position.set(lerp(x, -1.6 + i * .75, ss(u)), lerp(3.4, .62, ss(u)), lerp(-.6, .75, ss(u))); p.rotation.z = ss(u) * .5; }
      });
      const catchU = Math.sin(clamp01(seg(t, L.TL_(11), L.TLE(11))) * Math.PI);
      heroAt(-.35, 0, .8, t, 'grin', .9, {
        L: { p: V(.05, 1.35 + catchU * .3, .5), kind: 'open', palm: V(0, 1, 0) },
        R: { p: V(.45, 1.3 + catchU * .3, .45), kind: 'open', palm: V(0, 1, 0) } }, .06,
        { yaw: .4, pitch: -.35, tilt: 0 });
      lampGlow.visible = true; lampGlow.position.set(-.25, 1.62, 1.15);
      minerAt(0, 1.65, 0, .1, t, 'grin', 1.8, armsUp(1.65, 0, .1, 1.8, .5), .05);
      minerAt(2, -2.0, 0, .2, t, 'smile', 1.1, null, .08);
      crate.visible = true; crate.position.set(-1.7, 0, 1.0); crate.rotation.y = .35;
    } else if (idx === 12) {                            // Fenix arrives underground, one man in
      TUN.visible = true; cap.visible = true;
      const u = ss(seg(t, L.TL_(13), L.T(108)));
      const cy = lerp(3.4, 0, u);
      cap.position.set(.7, cy, -.3); cap.rotation.y = Math.sin(t * 1.4) * .12 * (1 - u);
      setCable(.7, cy + 3.2, 8.5, -.3);
      capDoor.rotation.y = -ss(seg(t, L.T(108), L.T(110))) * 1.85;
      dustBurst(.7, .2, -.2, clamp01((t - L.T(108)) / 1.0), .8);
      const enter = ss(seg(t, L.T(110), L.TLE(13)));
      if (enter < .92) {
        if (enter > .03) walkFig(miners[1], CIV.worker_miner, 2.2, 1.0, 0, .55, enter, t, 'smile', null, 3);
        else minerAt(1, 2.2, 0, .4, t, 'smile', 1.9, null, .06);
      }
      heroAt(-.6, 0, .9, t, 'smile', .85, {
        L: { p: V(-1.0, .9, 1.25), kind: 'open' },
        R: { p: V(.15, 1.5, 1.1), kind: 'open', palm: V(0, 0, 1) } }, .07, { yaw: .45, pitch: -.15, tilt: 0 });
      lampGlow.visible = true; lampGlow.position.set(-.45, 1.62, 1.3);
      setBeam(-.45, 1.62, 1.3, 1.05, 1.6, -.35, .2);
      minerAt(0, -2.1, 0, .1, t, 'grin', 1.0, armsUp(-2.1, 0, .1, 1.85, .52), .05);
      minerAt(3, -3.2, 0, -.7, t, 'smile', 1.1, null, .08);
    } else if (idx === 13) {                            // capsule climbs the shaft
      SHAFT.visible = true; cap.visible = true;
      const u = ss(seg(t, L.TL_(14), L.TLE(14)));
      const cy = lerp(.4, 3.6, u);
      cap.position.set(Math.sin(t * 2.4) * .05, cy, -1.15);
      cap.rotation.z = Math.sin(t * 2.4) * .035; cap.rotation.y = Math.sin(t * .9) * .3;
      cap.userData.wheels.forEach(w => w.rotation.z = t * 6);
      setCable(cap.position.x, cy + 3.2, cy + 9, -1.15);
      hero.mesh.visible = false;
      // light from above grows
      lampGlow.visible = true; lampGlow.position.set(0, cy + 3.6, -1.0);
      lampGlow.scale.setScalar(2 + u * 6);
      setBeam(0, cy + 3.6, -1.0, 0, cy + .4, -1.15, .14 + u * .2);
      falling(t, true, 0, .14);
      fallers.forEach(r => { if (r.visible) { r.position.y = cy + 3.4 - ((t * r.userData.sp + r.userData.ph) % 1) * 5; r.position.z = -1.7; } });
    } else if (idx === 14) {                            // one by one at the surface
      SUR.visible = true; cap.visible = true;
      drillPipe.visible = false;
      const u = clamp01(seg(t, L.TL_(15), L.TLE(15)));
      const cyc = (u * 3) % 1;
      const cy = cyc < .45 ? lerp(-1.6, 0, ss(cyc / .45)) : cyc < .75 ? 0 : lerp(0, -1.6, ss((cyc - .75) / .25));
      cap.position.set(.9, cy, -2.2); cap.rotation.y = .15;
      setCable(.9, cy + 3.2, 8.6, -2.2);
      capDoor.rotation.y = (cyc >= .45 && cyc < .75) ? -1.8 : 0;
      hero.mesh.visible = false;
      const n = Math.max(1, Math.round(lerp(1, 33, ss(seg(t, L.TL_(15), L.T(126))))));
      const shown = Math.min(8, 1 + Math.floor(n / 5));
      for (let i = 0; i < shown; i++) {
        const x = -3.4 + i * 1.02, z = .9 - (i % 2) * .8;
        const bounce = Math.abs(Math.sin(t * 4.5 + i * 1.3)) * .12;
        minerAt(i, x, bounce, z, t, 'grin', 1.35, armsUp(x, bounce, z, 1.9 + Math.sin(t * 4.5 + i) * .12, .55), .03);
      }
      crewAt(0, 2.3, 0, -.6, t, 'smile', 1.8, { R: { p: V(1.8, 1.6, -.3), kind: 'open' } }, .06);
      crewAt(1, -.3, 0, -1.2, t, 'smile', .9, null, .06);
    } else {                                            // Luis last, daylight, crowd
      SUR.visible = true; cap.visible = true;
      drillPipe.visible = false;
      const rise = ss(seg(t, L.TL_(16), L.T(130)));
      cap.position.set(1.0, lerp(-1.7, 0, rise), -1.3); cap.rotation.y = -.2;
      setCable(1.0, cap.position.y + 3.2, 8.8, -1.3);
      const open = ss(seg(t, L.T(130), L.T(131)));
      capDoor.rotation.y = -open * 1.9;
      const out = ss(seg(t, L.T(131), L.T(134)));
      if (out <= .02) hero.mesh.visible = false;
      else if (out < .97) walkFig(hero, CIV.worker_miner, .9, -.3, 0, .55, out, t, 'grin');
      else {
        const bounce = Math.abs(Math.sin(t * 4)) * .1;
        heroAt(-.35, bounce, .75, t, 'laugh', 1.3, armsUp(-.3, bounce, .75, 1.72, .52), .02);
      }
      lampGlow.visible = out > .5; lampGlow.position.set(-.3, 1.7, 1.1); lampGlow.scale.setScalar(.8);
      for (let i = 0; i < 6; i++) {
        const x = [-2.6, -1.75, -1.2, 2.6, 3.3, -2.2][i], z = [.4, -.3, .9, .5, -.4, -1.2][i];
        const bounce = Math.abs(Math.sin(t * 4.6 + i * 1.7)) * (out > .2 ? .14 : .03);
        minerAt(i, x, bounce, z, t, out > .2 ? 'grin' : 'smile', 1.35,
          out > .2 ? armsUp(x, bounce, z, 1.9 + Math.sin(t * 4.6 + i) * .14, .55) : null, .04);
      }
      crewAt(0, 2.2, 0, -2.6, t, 'smile', 1.6, null, .05);
      crewAt(1, .6, 0, -3.0, t, 'grin', 1.2, out > .2 ? armsUp(.6, 0, -3.0, 1.95, .55) : null, .05);
      if (out > .6) dustBurst(-.3, 2.2, .6, clamp01(((t - L.T(134)) % 1.3) / 1.3), 1.1);
    }
    if (idx !== 9 && idx !== 14 && idx !== 15) drillPipe.visible = true;
    ctx.setFocus(V(...s[5]), { range: 3.4, max: 4 });
  }

  return {
    dur: L.DUR, camAt, update,
    cuts: SHOTS.slice(1).map(s => ({ t: s[0], why: 'new sentence moment' })),
    noDof: [], mbMin: () => 2,
  };
}
