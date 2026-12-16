// Violet Jessop — Olympic (1911), Titanic (1912), Britannic (1916).
// One acted moment per sentence, keyed to word indices (Helio VO).
// Custom LIGHT sea set: one Olympic-class liner re-dressed per ship,
// warship, iceberg, lifeboats, mine, propellers. Sober: no bodies, no gore.
import * as THREE from 'three';
import * as L from './core/layout.js';
import { place, seg, ss } from './core/cam.js';
import * as R6 from './cast/figure.js';
import { CAST_CIVIL as CIV, vary, exOf } from './cast/costumes_civil.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const lerp = (a, b, u) => a + (b - a) * u;
const clamp01 = u => Math.max(0, Math.min(1, u));
let seed = 1912; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

export async function build(ctx) {
  const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .94, ...o });
  const basic = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, ...o });
  function put(parent, m, x = 0, y = 0, z = 0, shadow = true) {
    m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m;
  }
  const box = (p, w, h, d, m, x, y, z) => put(p, new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m), x, y, z);
  const sph = (p, r, m, x, y, z, w = 12, h = 9) => put(p, new THREE.Mesh(new THREE.SphereGeometry(r, w, h), m), x, y, z);
  const cyl = (p, r0, r1, h, m, x, y, z, n = 12) => put(p, new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, n), m), x, y, z);

  const seaM = mat(0x14506e, { roughness: .55, metalness: .08 });
  const sea = put(ctx.scene, new THREE.Mesh(new THREE.PlaneGeometry(180, 110), seaM), 0, 0, -18, false);
  sea.rotation.x = -Math.PI / 2;
  const waves = [];
  const waveM = mat(0x1d6a8c, { roughness: .5 }), foamM = mat(0xd9eef5, { roughness: .7 });
  for (let i = 0; i < 90; i++) {
    const w = sph(ctx.scene, .3 + rnd() * .55, i % 7 ? waveM : foamM, -26 + rnd() * 52, -.06, -24 + rnd() * 34, 9, 6);
    w.scale.set(1.9 + rnd() * 1.6, .16, .62); w.castShadow = false;
    w.userData = { x: w.position.x, z: w.position.z, ph: rnd() * 6.28, sp: .5 + rnd() * .8 };
    waves.push(w);
  }
  const NIGHT = new THREE.Group(); ctx.scene.add(NIGHT);
  {
    const moon = put(NIGHT, new THREE.Mesh(new THREE.CircleGeometry(1.5, 32), basic(0xf4ecd2)), -9, 11.5, -30, false);
    moon.receiveShadow = false;
    const n = 380, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { pos[i * 3] = -30 + rnd() * 60; pos[i * 3 + 1] = 5 + rnd() * 16; pos[i * 3 + 2] = -30 - rnd() * 8; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    NIGHT.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xeaf2ff, size: .14, transparent: true, opacity: .95 })));
  }
  const clouds = [];
  {
    const cm = mat(0xffffff, { flatShading: true, transparent: true, opacity: .92 });
    for (let i = 0; i < 10; i++) {
      const g = new THREE.Group();
      for (let j = 0; j < 4; j++) { const s = sph(g, .7 + rnd() * .8, cm, (j - 1.5) * 1.15, (rnd() - .5) * .3, 0, 10, 8); s.scale.set(1.7, .68, 1); s.castShadow = false; }
      g.userData = { x: -24 + rnd() * 48, y: 10.5 + rnd() * 5, z: -26 - rnd() * 6 };
      ctx.scene.add(g); clouds.push(g);
    }
  }

  const hullM = mat(0x1c2129), hullRed = mat(0x7e2a26), whiteM = mat(0xf2ead8), deckM = mat(0xb08d5f);
  const funnelM = mat(0xd9a441), blackM = mat(0x14161c), greyM = mat(0x5d6672), brassM = mat(0xb08a3e, { metalness: .55, roughness: .4 });
  const portM = basic(0xffd98a);
  function makeShip(o = {}) {
    const g = new THREE.Group();
    const hullCol = o.hull ? mat(o.hull) : hullM;
    box(g, 13.6, 2.3, 2.7, hullCol, -.6, 1.55, 0);
    const bow = cyl(g, .02, 1.35, 3.4, hullCol, 7.6, 1.55, 0, 4);
    bow.rotation.set(0, Math.PI / 4, Math.PI / 2); bow.scale.set(1, 1, .85);
    const stern = sph(g, 1.35, hullCol, -7.3, 1.55, 0, 14, 10); stern.scale.set(.8, .86, 1);
    box(g, 13.8, .5, 2.78, hullRed, -.6, .32, 0);
    box(g, 14.6, .16, 2.9, deckM, -.4, 2.78, 0);
    box(g, 11.6, 1.05, 2.35, whiteM, -.9, 3.38, 0);
    box(g, 10.4, .8, 2.05, whiteM, -1.0, 4.28, 0);
    box(g, 2.2, .85, 2.2, whiteM, 4.6, 4.32, 0);
    box(g, 2.24, .34, 2.24, mat(0x22303e), 4.6, 4.55, 0);
    for (let i = 0; i < 26; i++) {
      const p = put(g, new THREE.Mesh(new THREE.CircleGeometry(.085, 10), portM), -6.6 + i * .52, 2.05, 1.365, false);
      p.receiveShadow = false;
      const q = put(g, new THREE.Mesh(new THREE.CircleGeometry(.07, 10), portM), -6.2 + i * .48, 3.42, 1.185, false);
      q.receiveShadow = false;
    }
    const funnels = [];
    for (let i = 0; i < 4; i++) {
      const x = 2.9 - i * 2.15;
      const f = cyl(g, .46, .52, 2.5, o.funnel ? mat(o.funnel) : funnelM, x, 5.75, 0, 16);
      f.rotation.z = -.09;
      const cap = cyl(g, .47, .47, .55, blackM, x - .22, 6.85, 0, 16); cap.rotation.z = -.09;
      funnels.push([x - .35, 7.25, 0]);
    }
    for (const x of [6.3, -6.9]) {
      cyl(g, .045, .07, 4.6, mat(0x4a3826), x, 5.0, 0, 7);
      const yard = cyl(g, .03, .03, 1.7, mat(0x4a3826), x, 6.6, 0, 6); yard.rotation.x = Math.PI / 2;
    }
    const boats = [];
    for (let i = 0; i < 5; i++) {
      const b = new THREE.Group(); b.position.set(3.4 - i * 2.0, 4.95, 1.18); g.add(b);
      const hb = sph(b, .5, whiteM, 0, 0, 0, 12, 8); hb.scale.set(1.9, .58, .8);
      box(b, 1.7, .09, .5, deckM, 0, .13, 0);
      boats.push(b);
    }
    for (let i = 0; i < 30; i++) cyl(g, .022, .022, .62, brassM, -7 + i * .5, 3.15, 1.42, 5);
    const rail = cyl(g, .03, .03, 14.8, brassM, -.3, 3.47, 1.42, 6); rail.rotation.z = Math.PI / 2;
    const cross = new THREE.Group(); cross.position.set(-.9, 3.4, 1.2); g.add(cross);
    box(cross, 2.6, .95, .04, mat(0xf6f2e8), 0, 0, 0);
    box(cross, .28, .8, .05, mat(0xc0272d), 0, 0, .01);
    box(cross, .8, .28, .05, mat(0xc0272d), 0, 0, .01);
    const stripe = box(g, 13.7, .34, 2.74, mat(0x2e7d4f), -.6, 2.32, 0);
    cross.visible = stripe.visible = false;
    const props = [];
    for (const dz of [-.85, 0, .85]) {
      const pg = new THREE.Group(); pg.position.set(-8.3, .85, dz); pg.scale.setScalar(1.45); g.add(pg);
      for (let k = 0; k < 3; k++) {
        const holder = new THREE.Group(); holder.rotation.x = k * Math.PI * 2 / 3; pg.add(holder);
        const bl = sph(holder, .62, brassM, 0, .55, 0, 10, 8);
        bl.scale.set(.16, 1, .5);
      }
      sph(pg, .2, brassM, 0, 0, 0, 10, 8);
      props.push(pg);
    }
    g.userData = { funnels, boats, cross, stripe, props };
    ctx.scene.add(g);
    return g;
  }
  const ship = makeShip();
  const rescue = makeShip({ funnel: 0x8a4a3a }); rescue.scale.setScalar(.72);
  const miniShips = [makeShip(), makeShip(), makeShip()];
  miniShips.forEach(s => s.scale.setScalar(.5));

  const war = new THREE.Group(); ctx.scene.add(war);
  {
    box(war, 8.5, 1.5, 1.9, greyM, 0, 1.1, 0);
    const bow = cyl(war, .02, .95, 2.6, greyM, 5.4, 1.1, 0, 4); bow.rotation.set(0, Math.PI / 4, Math.PI / 2); bow.scale.set(1, 1, .8);
    box(war, 4.6, .8, 1.6, mat(0x6d7682), -.4, 2.2, 0);
    for (const x of [1.2, -1.2]) cyl(war, .34, .4, 1.9, mat(0x3c434e), x, 3.4, 0, 12);
    cyl(war, .04, .06, 3.6, mat(0x3c434e), 3.4, 3.6, 0, 7);
    cyl(war, .55, .65, .5, mat(0x4c545f), 3.2, 2.05, 0, 10);
    for (const dz of [-.22, .22]) { const gun = cyl(war, .05, .05, 1.6, blackM, 4.1, 2.2, dz, 6); gun.rotation.z = Math.PI / 2 - .12; }
  }
  const berg = new THREE.Group(); ctx.scene.add(berg);
  {
    const iceM = mat(0xdceef7, { flatShading: true, roughness: .6 }), ice2 = mat(0xb9d9ea, { flatShading: true, roughness: .6 });
    const main = put(berg, new THREE.Mesh(new THREE.DodecahedronGeometry(2.6, 0), iceM), 0, 1.2, 0);
    main.scale.set(1.25, 1.5, 1);
    for (let i = 0; i < 7; i++) {
      const c = put(berg, new THREE.Mesh(new THREE.ConeGeometry(.6 + rnd() * .9, 1.6 + rnd() * 2.2, 6), i % 2 ? iceM : ice2),
        -2 + rnd() * 4, 1 + rnd() * 1.6, (rnd() - .5) * 2.4);
      c.rotation.set((rnd() - .5) * .5, rnd() * 3, (rnd() - .5) * .6);
    }
    const skirt = sph(berg, 2.4, ice2, 0, -.15, 0, 14, 8); skirt.scale.set(1.5, .3, 1.15);
  }
  const mine = new THREE.Group(); ctx.scene.add(mine);
  {
    sph(mine, .62, mat(0x2c3138, { metalness: .4, roughness: .5 }), 0, 0, 0, 16, 12);
    for (let i = 0; i < 14; i++) {
      const a = rnd() * Math.PI * 2, b = Math.acos(2 * rnd() - 1);
      const dir = V(Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a));
      const spike = cyl(mine, .02, .07, .5, mat(0x454c56, { metalness: .5, roughness: .4 }), dir.x * .78, dir.y * .78, dir.z * .78, 6);
      spike.quaternion.setFromUnitVectors(V(0, 1, 0), dir);
      sph(mine, .07, brassM, dir.x * 1.02, dir.y * 1.02, dir.z * 1.02, 8, 6);
    }
  }
  const harbour = new THREE.Group(); ctx.scene.add(harbour);
  {
    const hm = mat(0x3d4a58);
    for (let i = 0; i < 6; i++) box(harbour, 2.4 + rnd() * 2, 2 + rnd() * 3.4, 2, hm, -16 + i * 3.4, 1.6, -17);
    for (const x of [-13, -6, 2]) {
      cyl(harbour, .12, .16, 6.5, hm, x, 3.2, -15.5, 7);
      const arm = box(harbour, 4.6, .22, .22, hm, x + 1.8, 6.3, -15.5); arm.rotation.z = .16;
      cyl(harbour, .02, .02, 2.2, hm, x + 3.7, 5.2, -15.5, 5);
    }
  }
  const gang = new THREE.Group(); ctx.scene.add(gang);
  {
    const ramp = box(gang, 6.4, .14, 1.15, deckM, 0, 0, 0); ramp.rotation.z = .42;
    for (let i = 0; i < 9; i++) box(gang, .16, .2, 1.15, mat(0x8a6c44), -2.8 + i * .7, -1.22 + i * .31, 0);
    cyl(gang, .05, .05, 3.4, mat(0x4a3826), -3.1, -1.6, .55, 6);
    cyl(gang, .05, .05, 3.4, mat(0x4a3826), -3.1, -1.6, -.55, 6);
  }

  const boat = new THREE.Group(); ctx.scene.add(boat);
  {
    const hb = sph(boat, .62, whiteM, 0, 0, 0, 16, 10); hb.scale.set(2.6, .55, .95);
    const inner = sph(boat, .56, mat(0x8a6c44), 0, .14, 0, 16, 10); inner.scale.set(2.45, .5, .82);
    for (const x of [-.9, 0, .9]) box(boat, .34, .08, .95, deckM, x, .3, 0);
    box(boat, 3.3, .1, .12, mat(0xc0272d), 0, .22, .56);
    box(boat, 3.3, .1, .12, mat(0xc0272d), 0, .22, -.56);
  }
  const oars = [];
  for (const s of [1, -1]) {
    const o = new THREE.Group(); o.position.set(.2, .35, s * .55); boat.add(o);
    const shaft = cyl(o, .03, .03, 2.0, mat(0x8a6c44), 0, 0, s * .9, 6); shaft.rotation.x = Math.PI / 2;
    box(o, .16, .04, .55, mat(0x8a6c44), 0, 0, s * 1.95);
    oars.push(o);
  }
  const ropes = [0, 1].map(() => { const r = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 1, 5), mat(0x3d3226)); ctx.scene.add(r); return r; });
  function setRope(m, a, b) {
    const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = Math.max(d.length(), .001);
    m.scale.set(1, len, 1); m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); m.visible = true;
  }

  const hero = R6.make(ctx, CIV.lady_flowers);
  const crew = [0, 1, 2, 3].map(i => R6.make(ctx, vary('gent_flatcap', i + 1)));
  const passengers = [0, 1, 2].map(i => R6.make(ctx, vary('staff_blouse', i + 3)));
  const baby = new THREE.Group(); ctx.scene.add(baby);
  {
    const bundle = sph(baby, .21, mat(0xf3e3d3), 0, 0, 0, 12, 9); bundle.scale.set(1.25, .85, .85);
    sph(baby, .13, mat(0xf7d9c4), .24, .1, 0, 12, 9);
    const cap = sph(baby, .135, mat(0x9fc0de), .24, .15, 0, 12, 8); cap.scale.y = .7;
  }
  const tray = new THREE.Group(); ctx.scene.add(tray);
  { cyl(tray, .3, .3, .03, brassM, 0, 0, 0, 16); cyl(tray, .07, .09, .14, whiteM, -.1, .09, 0, 10); cyl(tray, .05, .07, .2, mat(0x7a4a8c), .13, .12, .05, 10); }
  const medbag = new THREE.Group(); ctx.scene.add(medbag);
  {
    box(medbag, .52, .4, .2, mat(0xf0ead8), 0, 0, 0);
    box(medbag, .1, .3, .02, mat(0xc0272d), 0, 0, .11);
    box(medbag, .3, .1, .02, mat(0xc0272d), 0, 0, .11);
  }
  const ring = new THREE.Group(); ctx.scene.add(ring);
  {
    put(ring, new THREE.Mesh(new THREE.TorusGeometry(.42, .15, 10, 22), whiteM), 0, 0, 0);
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2 + .4;
      const segm = box(ring, .2, .34, .34, mat(0xc0272d), Math.cos(a) * .42, Math.sin(a) * .42, 0);
      segm.rotation.z = a;
    }
  }
  const splash = [];
  const splashM = basic(0xeaf6fb, { transparent: true, opacity: .95 });
  for (let i = 0; i < 46; i++) {
    const s = sph(ctx.scene, .09 + rnd() * .14, splashM.clone(), 0, -10, 0, 8, 6);
    s.castShadow = false; s.userData = { a: rnd() * Math.PI * 2, r: .4 + rnd() * 1.6, h: 1 + rnd() * 2.4, ph: rnd() };
    splash.push(s);
  }
  function burst(cx, cy, cz, u, spread = 1) {
    splash.forEach(s => {
      const d = s.userData, uu = clamp01(u * 1.15 - d.ph * .15);
      s.visible = uu > 0 && uu < 1;
      s.position.set(cx + Math.cos(d.a) * d.r * uu * spread, cy + d.h * Math.sin(uu * Math.PI) * spread, cz + Math.sin(d.a) * d.r * uu * spread * .6);
      s.material.opacity = .95 * (1 - uu);
    });
  }
  const flash = sph(ctx.scene, 1, basic(0xffc46b, { transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }), 0, -10, 0, 16, 12);
  flash.castShadow = false;
  const smokes = [];
  for (let i = 0; i < 22; i++) {
    const s = sph(ctx.scene, .5, basic(0x2e3238, { transparent: true, opacity: .3, depthWrite: false }), 0, -10, 0, 10, 8);
    s.castShadow = false; s.userData = { ph: i / 22, f: i % 4 };
    smokes.push(s);
  }
  function smoke(t, shipObj, on = true) {
    smokes.forEach(s => {
      if (!on) { s.visible = false; return; }
      const ph = (t * .16 + s.userData.ph) % 1;
      const anchor = shipObj.userData.funnels[s.userData.f];
      const p = V(anchor[0], anchor[1], anchor[2]).applyMatrix4(shipObj.matrixWorld);
      s.visible = true;
      s.position.set(p.x - ph * 3.4, p.y + ph * 2.6, p.z);
      const sc = .5 + ph * 1.9; s.scale.set(sc, sc * .72, sc);
      s.material.opacity = .34 * (1 - ph);
    });
  }

  const ov = document.createElement('canvas'); ov.width = 1080; ov.height = 1920;
  ov.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:4;pointer-events:none';
  document.body.appendChild(ov);
  const og = ov.getContext('2d');
  function overlay(t) {
    og.setTransform(1, 0, 0, 1, 0, 0); og.globalAlpha = 1; og.clearRect(0, 0, 1080, 1920);
    if (t < L.TLE(2) || (t >= L.TLE(6) && t < L.TLE(8))) { og.fillStyle = 'rgba(3,8,28,.42)'; og.fillRect(0, 0, 1080, 1920); }
    const big = (txt, y, size, col = '#fff', alpha = 1) => {
      og.save(); og.globalAlpha = alpha; og.translate(540, y);
      og.font = `900 ${size}px Montserrat, sans-serif`; og.textAlign = 'center'; og.textBaseline = 'middle';
      og.lineJoin = 'round'; og.strokeStyle = 'rgba(5,10,20,.88)'; og.lineWidth = size / 7;
      og.strokeText(txt, 0, 0); og.fillStyle = col; og.fillText(txt, 0, 0); og.restore();
    };
    if (t < L.TLE(1)) { big('3 DISASTERS', 190, 150, '#ffd27a'); big('1 WOMAN', 345, 150); }
    if (t >= L.T(4) && t < L.TLE(2)) big('VIOLET JESSOP', 250, 104, '#ffd27a');
    if (t >= L.T(10) && t < L.TLE(3)) { big('OLYMPIC', 230, 128, '#ffd27a'); big('1911', 365, 92); }
    if (t >= L.T(18) && t < L.TLE(4)) big('HMS HAWKE', 250, 104, '#ffb3a7');
    if (t >= L.T(36) && t < L.TLE(6)) big('TITANIC', 240, 150, '#ffd27a');
    if (t >= L.T(50) && t < L.TLE(8)) big('LIFEBOAT 16', 250, 116, '#ffd27a');
    if (t >= L.T(55) && t < L.TLE(9)) { big('8 HOURS', 220, 128, '#ffd27a'); big('CARPATHIA', 350, 92); }
    if (t >= L.T(64) && t < L.TLE(10)) big('AS A NURSE', 250, 112, '#ffd27a');
    if (t >= L.T(73) && t < L.TLE(11)) { big('BRITANNIC', 230, 128, '#ffd27a'); big('1916', 365, 92); }
    if (t >= L.T(80) && t < L.TLE(12)) {
      const u = ss(seg(t, L.T(80), L.TLE(12)));
      const left = Math.max(0, Math.round(55 * (1 - u)));
      big('55 MINUTES', 215, 116, '#ffb3a7');
      big(`0:${String(left).padStart(2, '0')}`, 365, 120, '#fff');
    }
    if (t >= L.T(93) && t < L.TLE(13)) big('THE PROPELLERS', 250, 100, '#ffb3a7');
    if (t >= L.T(104) && t < L.TLE(15)) { big('FRACTURED SKULL', 225, 104, '#ffd27a'); big("SHE DIDN'T KNOW", 350, 88); }
    if (t >= L.T(111) && t < L.TLE(18)) {
      if (t >= L.T(111)) big('OLYMPIC', 200, 92, t < L.T(112) ? '#ffd27a' : '#fff');
      if (t >= L.T(112)) big('TITANIC', 320, 92, t < L.T(113) ? '#ffd27a' : '#fff');
      if (t >= L.T(113)) big('BRITANNIC', 440, 92, '#ffd27a');
    }
    if (t >= L.T(119) && t < L.TLE(19)) {
      const yr = Math.round(lerp(1916, 1950, ss(seg(t, L.T(122), L.T(126)))));
      big('STILL SAILING', 225, 104, '#ffd27a'); big(String(yr), 360, 116);
    }
    if (t >= L.T(130)) big('MISS UNSINKABLE', 300, 104, '#ffd27a', ss(seg(t, L.T(130), L.T(130) + .4)));
  }

  const E = (def, name, t, s) => R6.expr({ ...exOf(def, name, R6.EX), blink: R6.blink(t, s) });
  const heroDef = CIV.lady_flowers;
  function heroStand(x, y, z, t, expr = 'calm', yaw = .12, hands = null, lean = 0) {
    hero.mesh.visible = true;
    let H = R6.stand(hero.G, [x, y, z], yaw, t, { seed: 5 });
    H.lean = lean;
    if (hands) H.hands = hands;
    hero.draw({ ...H, E: E(heroDef, expr, t, 5) }, { t });
  }
  function heroWalk(x0, x1, y, z, u, t, expr = 'calm', hands = null) {
    hero.mesh.visible = true;
    const path = q => V(x0 + q * Math.sign(x1 - x0 || 1), y, z);
    let H = R6.walk(hero.G, path, u * Math.abs(x1 - x0), { stride: .8, lean: .08 });
    if (hands) H.hands = hands(u);
    hero.draw({ ...H, E: E(heroDef, expr, t, 5) }, { t });
    return lerp(x0, x1, u);
  }
  const bob = (t, a = .07, f = .9) => Math.sin(t * f) * a;

  const SHOTS = [
    [0, L.TLE(2), [3.0, 4.5, 10.8, 0, 3.9, 0, 47], [2.3, 4.3, 9.2, 0, 3.9, 0, 47], 'moon', [0, 3.8, 0]],
    [L.TLE(2), L.TLE(3), [3.8, 5.0, 10.4, -.5, 4.0, 0, 47], [3.1, 4.8, 9.2, -.5, 4.0, 0, 47], 'hill', [-.5, 3.9, 0]],
    [L.TLE(3), L.TLE(4), [4.8, 4.4, 12.2, -1, 3.5, 0, 48], [4.1, 4.2, 10.8, -1, 3.5, 0, 48], 'hill', [-1, 3.4, 0]],
    [L.TLE(4), L.TLE(5), [-5.0, 5.2, 12.6, .5, 3.7, -2, 48], [-4.2, 5.0, 11.2, .5, 3.7, -2, 48], 'hillgold', [.5, 3.6, 0]],
    [L.TLE(5), L.TLE(6), [4.2, 4.7, 10.8, -.5, 3.9, 0, 47], [3.5, 4.5, 9.4, -.5, 3.9, 0, 47], 'hillgold', [-.5, 3.8, 0]],
    [L.TLE(6), L.TLE(7), [5.0, 4.5, 12.4, 0, 3.7, 0, 48], [4.3, 4.3, 10.9, 0, 3.7, 0, 48], 'moon', [0, 3.6, 0]],
    [L.TLE(7), L.TLE(8), [4.3, 4.1, 10.6, -.5, 3.2, 0, 47], [3.6, 3.9, 9.3, -.5, 3.0, 0, 47], 'moon', [-.5, 3.0, 0]],
    [L.TLE(8), L.TLE(9), [3.4, 3.1, 9.8, 0, 2.1, -1, 47], [2.8, 2.9, 8.6, 0, 2.1, -1, 47], 'dawn', [0, 2.0, 0]],
    [L.TLE(9), L.TLE(10), [3.8, 5.0, 10.4, -.5, 4.0, 0, 47], [3.1, 4.8, 9.2, -.5, 4.0, 0, 47], 'hill', [-.5, 3.9, 0]],
    [L.TLE(10), L.TLE(11), [5.2, 4.4, 12.6, 0, 3.5, 0, 48], [4.5, 4.2, 11.1, 0, 3.5, 0, 48], 'day', [0, 3.4, 0]],
    [L.TLE(11), L.TLE(12), [-5.6, 4.7, 13.0, 0, 3.3, 0, 48], [-4.9, 4.4, 11.6, 0, 3.3, 0, 48], 'day', [0, 3.2, 0]],
    [L.TLE(12), L.TLE(13), [-4.4, 3.6, 11.2, -2.2, 2.6, 0, 47], [-3.8, 3.4, 9.9, -2.2, 2.6, 0, 47], 'day', [-2.5, 2.6, 0]],
    [L.TLE(13), L.TLE(14), [-4.2, 3.2, 10.6, -2.6, 2.2, 0, 47], [-3.7, 3.0, 9.4, -2.6, 2.2, 0, 47], 'day', [-1.5, 2.2, 0]],
    [L.TLE(14), L.TLE(15), [3.2, 2.9, 9.4, 0, 2.0, -1, 47], [2.7, 2.7, 8.2, 0, 2.0, -1, 47], 'day', [0, 2.0, 0]],
    [L.TLE(15), L.TLE(18), [0, 5.4, 14.8, 0, 3.5, -2, 48], [0, 5.0, 13.2, 0, 3.5, -2, 48], 'hillgold', [0, 3.4, 0]],
    [L.TLE(18), L.TLE(19), [4.0, 4.9, 11.0, -.5, 4.0, 0, 47], [3.3, 4.7, 9.6, -.5, 4.0, 0, 47], 'hillgold', [-.5, 3.9, 0]],
    [L.TLE(19), L.DUR, [2.5, 4.4, 9.8, 0, 3.9, 0, 47], [2.0, 4.2, 8.4, 0, 3.9, 0, 47], 'hillgold', [0, 3.8, 0]],
  ];
  const shotAt = t => { let s = SHOTS[0]; for (const q of SHOTS) if (t >= q[0]) s = q; return s; };
  const camAt = t => { const s = shotAt(t), u = ss(seg(t, s[0], s[1])); return s[2].map((a, i) => lerp(a, s[3][i], u)); };

  let curState = '';
  function update(ts, tc) {
    const t = tc, s = shotAt(t), idx = SHOTS.indexOf(s);
    place(ctx, camAt(ts));
    if (s[4] !== curState) { ctx.setState(s[4], false, true); curState = s[4]; ctx.setShadow({ cx: 0, cz: 0, half: 26, dist: 110 }); }
    overlay(t);
    hero.mesh.visible = true;
    for (const p of [...crew, ...passengers]) p.mesh.visible = false;
    ship.visible = true; rescue.visible = false; war.visible = false; berg.visible = false;
    mine.visible = false; harbour.visible = false; gang.visible = false; boat.visible = false;
    baby.visible = tray.visible = medbag.visible = ring.visible = false;
    miniShips.forEach(m => m.visible = false);
    ropes.forEach(r => r.visible = false);
    splash.forEach(p => p.visible = false);
    flash.material.opacity = 0;
    ship.position.set(0, bob(t), -1.6); ship.rotation.set(0, 0, Math.sin(t * .7) * .006);
    ship.userData.cross.visible = ship.userData.stripe.visible = false;
    NIGHT.visible = (s[4] === 'moon');
    clouds.forEach((c, i) => { c.visible = false; c.position.set(c.userData.x + Math.sin(t * .05 + i) * 1.2, c.userData.y, c.userData.z); });
    waves.forEach(w => { w.position.y = -.06 + Math.sin(t * w.userData.sp + w.userData.ph) * .09; w.position.x = w.userData.x + Math.sin(t * .22 + w.userData.ph) * .35; });
    seaM.color.set(s[4] === 'moon' ? 0x0d3049 : s[4] === 'dawn' ? 0x1a4a63 : 0x14506e);
    const DECK = 2.86;

    if (idx === 0) {
      ship.position.z = -2.6;
      heroStand(0, DECK + bob(t), 1.15, t, t < L.T(4) ? 'surprise' : 'calm', .05, {
        L: { p: V(-.62, DECK + .95, 1.15), kind: 'grip' }, R: { p: V(.62, DECK + .95, 1.15), kind: 'grip' },
      });
      crew.slice(0, 2).forEach((f, i) => { f.mesh.visible = true; const H = R6.stand(f.G, [-3.4 + i * 6.4, DECK, .9], .2, t, { seed: i + 1 }); f.draw({ ...H, E: E(vary('gent_flatcap', i + 1), 'calm', t, i + 1) }, { t }); });
    } else if (idx === 1) {
      const u = ss(seg(t, L.TLE(2), L.TLE(3)));
      const hx = heroWalk(-3.2, 1.6, DECK + bob(t), 1.05, u, t, 'smile', () => ({
        L: { p: V(lerp(-3.2, 1.6, u) - .34, DECK + 1.02, 1.5), kind: 'open', palm: V(0, 1, 0) },
        R: { p: V(lerp(-3.2, 1.6, u) + .42, DECK + .78, 1.35), kind: 'open' },
      }));
      tray.visible = true; tray.position.set(hx - .34, DECK + 1.1 + bob(t, .03, 5), 1.5);
      passengers.slice(0, 2).forEach((f, i) => { f.mesh.visible = true; const H = R6.stand(f.G, [3.6 + i * 1.7, DECK, .8], -.4, t, { seed: i + 3 }); f.draw({ ...H, E: E(vary('staff_blouse', i + 3), 'calm', t, i + 3) }, { t }); });
    } else if (idx === 2) {
      war.visible = true;
      const u = ss(seg(t, L.T(17), L.T(19)));
      const shake = t >= L.T(19) ? Math.sin((t - L.T(19)) * 26) * .09 * Math.max(0, 1 - (t - L.T(19)) * 1.4) : 0;
      war.position.set(lerp(12.5, 5.0, u), .25 + bob(t, .05, 1.1), lerp(4.4, 3.0, u));
      war.rotation.y = Math.PI - .72; war.scale.setScalar(1.12);
      ship.position.x = shake; ship.rotation.z = shake * .12 - ss(seg(t, L.T(19), L.TLE(4))) * .035;
      if (t >= L.T(19)) burst(4.6, .6, 1.6, clamp01((t - L.T(19)) / 1.1), 1.5);
      const stumble = ss(seg(t, L.T(19), L.T(19) + .45));
      heroStand(-.6, DECK + bob(t), 1.1, t, stumble > .2 ? 'surprise' : 'calm', .3, {
        L: { p: V(-1.25, DECK + lerp(.8, 1.5, stumble), 1.5), kind: 'open' },
        R: { p: V(.05, DECK + lerp(.8, 1.35, stumble), 1.5), kind: 'open' },
      }, stumble * .22);
      crew.slice(0, 3).forEach((f, i) => { f.mesh.visible = true; const H = R6.stand(f.G, [-4.6 + i * 2.2, DECK, .7], .5, t, { seed: i + 1 }); H.lean = stumble * .3; f.draw({ ...H, E: E(vary('gent_flatcap', i + 1), 'surprise', t, i + 1) }, { t }); });
    } else if (idx === 3) {
      harbour.visible = true;
      const u = ss(seg(t, L.TLE(4), L.TLE(5)));
      ship.position.x = lerp(2.6, -.8, u); ship.rotation.z = -.03 + Math.sin(t * 1.6) * .012;
      heroStand(2.2, DECK + bob(t), 1.15, t, 'calm', -.5, {
        L: { p: V(1.75, DECK + .95, 1.5), kind: 'grip' }, R: { p: V(2.65, DECK + .95, 1.5), kind: 'grip' },
      });
      crew.slice(0, 2).forEach((f, i) => { f.mesh.visible = true; const H = R6.stand(f.G, [-2.8 + i * 1.8, DECK, .8], -.3, t, { seed: i + 1 }); f.draw({ ...H, E: E(vary('gent_flatcap', i + 1), 'calm', t, i + 1) }, { t }); });
    } else if (idx === 4) {
      gang.visible = true; gang.position.set(-.6, 1.55, 2.2);
      const u = ss(seg(t, L.T(33), L.TLE(6)));
      hero.mesh.visible = true;
      const path = q => V(-3.6 + q * .86, .35 + q * .5, 2.2);
      let H = R6.walk(hero.G, path, u * 5.8, { stride: .75, lean: .12 });
      hero.draw({ ...H, E: E(heroDef, 'smile', t, 5) }, { t });
      crew[0].mesh.visible = true;
      const H2 = R6.stand(crew[0].G, [3.1, DECK, 1.0], -.6, t, { seed: 1 });
      H2.hands = { R: { p: V(2.6, DECK + 1.35, 1.45), kind: 'open', palm: V(0, 0, 1) } };
      crew[0].draw({ ...H2, E: E(vary('gent_flatcap', 1), 'smile', t, 1) }, { t });
    } else if (idx === 5) {
      berg.visible = true;
      const u = ss(seg(t, L.TLE(6), L.TLE(7)));
      berg.position.set(lerp(10.5, 3.7, u), bob(t, .05, .6), 3.9); berg.scale.setScalar(.95);
      berg.rotation.y = .5;
      ship.rotation.z = -ss(seg(t, L.T(43), L.TLE(7))) * .05;
      if (t >= L.T(43)) burst(6.4, .8, 1.8, clamp01(((t - L.T(43)) % 1.2) / 1.2), 1.1);
      heroStand(.4, DECK + bob(t), 1.15, t, t >= L.T(42) ? 'surprise' : 'calm', .7, {
        L: { p: V(-.05, DECK + .95, 1.5), kind: 'grip' }, R: { p: V(.85, DECK + .95, 1.5), kind: 'grip' },
      });
      passengers.slice(0, 3).forEach((f, i) => { f.mesh.visible = true; const H = R6.stand(f.G, [-3.8 + i * 1.9, DECK, .8], .6, t, { seed: i + 3 }); f.draw({ ...H, E: E(vary('staff_blouse', i + 3), t >= L.T(43) ? 'surprise' : 'calm', t, i + 3) }, { t }); });
    } else if (idx === 6) {
      ship.rotation.z = -.075; ship.position.y = bob(t) - .35;
      boat.visible = true; baby.visible = true;
      const u = ss(seg(t, L.TLE(7), L.TLE(8)));
      const by = lerp(4.55, .55, u), bx = -.6;
      boat.position.set(bx, by + bob(t, .04, 1.3), 2.5);
      boat.rotation.z = Math.sin(t * 1.4) * .045;
      setRope(ropes[0], [bx - 1.45, by + .3, 2.5], [bx - 1.45, 5.6, .6]);
      setRope(ropes[1], [bx + 1.45, by + .3, 2.5], [bx + 1.45, 5.6, .6]);
      hero.mesh.visible = true;
      let H = R6.sit(hero.G, [bx, by - .1, 2.5], .15, .42);
      H.hands = { L: { p: V(bx - .18, by + .78, 2.95), kind: 'open', palm: V(0, 1, 0) }, R: { p: V(bx + .3, by + .72, 2.95), kind: 'open', palm: V(0, 1, 0) } };
      H.head = { yaw: .1, pitch: .3, tilt: .12 };
      hero.draw({ ...H, E: E(heroDef, 'calm', t, 5) }, { t });
      baby.position.set(bx + .06, by + .86, 2.98); baby.rotation.z = Math.sin(t * 1.8) * .06;
      passengers.slice(0, 2).forEach((f, i) => { f.mesh.visible = true; const H2 = R6.sit(f.G, [bx - 1.05 + i * 2.1, by - .1, 2.45], .1, .42); f.draw({ ...H2, E: E(vary('staff_blouse', i + 3), 'calm', t, i + 3) }, { t }); });
    } else if (idx === 7) {
      ship.visible = false;
      rescue.visible = true;
      const u = ss(seg(t, L.TLE(8), L.TLE(9)));
      rescue.position.set(lerp(-15, -6.5, u), bob(t, .05, .8), -7.5);
      rescue.rotation.y = .12;
      boat.visible = true; baby.visible = true;
      boat.position.set(.4, .42 + bob(t, .09, 1.1), 1.6);
      boat.rotation.z = Math.sin(t * 1.1) * .05;
      oars.forEach((o, i) => o.rotation.x = Math.sin(t * 2 + i * 3.14) * .18);
      hero.mesh.visible = true;
      let H = R6.sit(hero.G, [.4, .32 + bob(t, .09, 1.1), 1.6], -.3, .42);
      H.hands = { L: { p: V(.22, 1.18, 2.05), kind: 'open', palm: V(0, 1, 0) }, R: { p: V(.68, 1.12, 2.05), kind: 'open', palm: V(0, 1, 0) } };
      H.head = { yaw: -.5, pitch: -.05, tilt: 0 };
      hero.draw({ ...H, E: E(heroDef, 'smile', t, 5) }, { t });
      baby.position.set(.46, 1.26 + bob(t, .09, 1.1), 2.08);
      passengers.slice(0, 2).forEach((f, i) => { f.mesh.visible = true; const H2 = R6.sit(f.G, [-.65 + i * 2.1, .32, 1.55], -.2, .42); f.draw({ ...H2, E: E(vary('staff_blouse', i + 3), 'smile', t, i + 3) }, { t }); });
    } else if (idx === 8) {
      ship.userData.cross.visible = ship.userData.stripe.visible = true;
      const u = ss(seg(t, L.TLE(9), L.TLE(10)));
      const hx = heroWalk(-3.0, 1.8, DECK + bob(t), 1.05, u, t, 'calm', () => ({
        L: { p: V(lerp(-3.0, 1.8, u) - .45, DECK + .62, 1.4), kind: 'grip' },
        R: { p: V(lerp(-3.0, 1.8, u) + .45, DECK + .95, 1.45), kind: 'open' },
      }));
      medbag.visible = true; medbag.scale.setScalar(.82); medbag.position.set(hx - .45, DECK + .3 + bob(t, .03, 5), 1.42);
      crew.slice(0, 2).forEach((f, i) => { f.mesh.visible = true; const H = R6.stand(f.G, [3.8 + i * 1.8, DECK, .8], -.4, t, { seed: i + 1 }); f.draw({ ...H, E: E(vary('gent_flatcap', i + 1), 'calm', t, i + 1) }, { t }); });
    } else if (idx === 9) {
      ship.userData.cross.visible = ship.userData.stripe.visible = true;
      mine.visible = true;
      const hit = L.T(77);
      const u = ss(seg(t, L.TLE(10), hit));
      mine.position.set(lerp(12.5, 7.6, u), .25 + bob(t, .16, 1.4), 2.2);
      mine.rotation.set(t * .3, t * .2, 0);
      if (t >= hit) {
        const bu = clamp01((t - hit) / 1.3);
        burst(7.4, .7, 1.8, bu, 2.1);
        flash.position.set(7.4, 1.6, 1.8); flash.scale.setScalar(1 + bu * 3.4);
        flash.material.opacity = .85 * (1 - bu);
        ship.position.x = Math.sin((t - hit) * 24) * .08 * Math.max(0, 1 - (t - hit));
        mine.visible = bu < .25;
      }
      heroStand(.2, DECK + bob(t), 1.1, t, t >= hit ? 'surprise' : 'calm', .7, {
        L: { p: V(-.25, DECK + .95, 1.5), kind: 'grip' }, R: { p: V(.65, DECK + .95, 1.5), kind: 'grip' },
      }, t >= hit ? .18 : 0);
    } else if (idx === 10) {
      ship.userData.cross.visible = ship.userData.stripe.visible = true;
      const u = ss(seg(t, L.TLE(11), L.TLE(12)));
      ship.rotation.z = lerp(-.02, -.30, u);
      ship.position.y = lerp(0, -1.15, u) + bob(t, .04, 1.2);
      ship.position.x = lerp(0, 1.6, u);
      boat.visible = true;
      const bx = lerp(-3.4, -5.6, u);
      boat.position.set(bx, .42 + bob(t, .09, 1.2), 3.0);
      boat.rotation.z = Math.sin(t * 1.3) * .05;
      oars.forEach((o, i) => o.rotation.x = Math.sin(t * 2.6 + i * 3.14) * .3);
      hero.mesh.visible = true;
      let H = R6.sit(hero.G, [bx, .32 + bob(t, .09, 1.2), 3.0], .9, .42);
      H.hands = { L: { p: V(bx - .5, 1.0, 3.45), kind: 'grip' }, R: { p: V(bx + .5, 1.0, 3.45), kind: 'grip' } };
      H.head = { yaw: .8, pitch: -.1, tilt: 0 };
      hero.draw({ ...H, E: E(heroDef, 'surprise', t, 5) }, { t });
      passengers.slice(0, 2).forEach((f, i) => { f.mesh.visible = true; const H2 = R6.sit(f.G, [bx - 1.05 + i * 2.1, .32, 2.95], .7, .42); f.draw({ ...H2, E: E(vary('staff_blouse', i + 3), 'surprise', t, i + 3) }, { t }); });
    } else if (idx === 11) {
      ship.userData.cross.visible = ship.userData.stripe.visible = true;
      ship.rotation.z = -.34; ship.position.set(3.6, -.85 + bob(t, .04, 1.2), -1.4);
      ship.userData.props.forEach(p => p.rotation.x = t * 9);
      boat.visible = true;
      const u = ss(seg(t, L.TLE(12), L.TLE(13)));
      const bx = lerp(-5.4, -3.3, u);
      boat.position.set(bx, .42 + bob(t, .1, 1.5), 2.2);
      boat.rotation.z = Math.sin(t * 1.7) * .07 - u * .06;
      oars.forEach((o, i) => o.rotation.x = Math.sin(t * 3.4 + i * 3.14) * .38);
      heroStand(bx, .72 + bob(t, .1, 1.5), 2.2, t, 'surprise', -.9, {
        L: { p: V(bx - .62, 2.15, 2.6), kind: 'open' }, R: { p: V(bx + .62, 2.05, 2.6), kind: 'open' },
      }, -.14);
      passengers.slice(0, 2).forEach((f, i) => { f.mesh.visible = true; const H2 = R6.sit(f.G, [bx - 1.05 + i * 2.1, .32, 2.15], -.6, .42); f.draw({ ...H2, E: E(vary('staff_blouse', i + 3), 'surprise', t, i + 3) }, { t }); });
    } else if (idx === 12) {
      ship.userData.cross.visible = ship.userData.stripe.visible = true;
      ship.rotation.z = -.36; ship.position.set(3.9, -1.0 + bob(t, .04, 1.2), -1.4);
      ship.userData.props.forEach(p => p.rotation.x = t * 9);
      boat.visible = true;
      const u = ss(seg(t, L.TLE(13), L.TLE(14)));
      const bx = lerp(-3.3, -2.2, u);
      boat.position.set(bx, .42 + bob(t, .1, 1.5), 2.2);
      const ju = clamp01(seg(t, L.T(96), L.T(99)));
      const jx = lerp(-3.3, -5.1, ss(ju)), jy = .72 + Math.sin(ju * Math.PI) * 1.5 - ju * .55;
      heroStand(jx, jy, 2.5, t, ju > 0 && ju < 1 ? 'surprise' : 'calm', -.6, {
        L: { p: V(jx - .65, jy + lerp(.8, 1.75, Math.sin(ju * Math.PI)), 2.85), kind: 'open' },
        R: { p: V(jx + .65, jy + lerp(.8, 1.75, Math.sin(ju * Math.PI)), 2.85), kind: 'open' },
      }, ju * .3);
      if (ju >= .92) burst(-5.1, .35, 2.5, clamp01((ju - .92) / .08) * .8, 1.0);
      passengers.slice(0, 2).forEach((f, i) => { f.mesh.visible = true; const H2 = R6.sit(f.G, [bx - 1.05 + i * 2.1, .32, 2.15], -.6, .42); f.draw({ ...H2, E: E(vary('staff_blouse', i + 3), 'surprise', t, i + 3) }, { t }); });
    } else if (idx === 13) {
      ship.rotation.z = -.42; ship.position.set(4.2, -2.3 + bob(t, .04, 1.2), -3.2);
      ship.userData.cross.visible = ship.userData.stripe.visible = true;
      boat.visible = true; ring.visible = true;
      const u = ss(seg(t, L.TLE(14), L.TLE(15)));
      boat.position.set(lerp(-8.5, -4.6, u), .42 + bob(t, .09, 1.2), .6);
      oars.forEach((o, i) => o.rotation.x = Math.sin(t * 2.4 + i * 3.14) * .3);
      const hy = .12 + bob(t, .1, 1.3);
      ring.position.set(1.1, hy + .55, 2.7); ring.rotation.x = Math.PI / 2 - .25;
      hero.mesh.visible = true;
      let H = R6.stand(hero.G, [1.1, hy - .55, 2.7], .1, t, { seed: 5 });
      H.hipY = .3; H.lean = .18;
      H.hands = { L: { p: V(.6, hy + .62, 3.1), kind: 'grip' }, R: { p: V(1.6, hy + .62, 3.1), kind: 'grip' } };
      H.head = { yaw: -.4, pitch: -.08, tilt: .14 };
      hero.draw({ ...H, E: E(heroDef, 'calm', t, 5) }, { t });
      crew[0].mesh.visible = true;
      const H2 = R6.sit(crew[0].G, [lerp(-8.5, -4.6, u), .32, .6], .9, .42);
      H2.hands = { R: { p: V(lerp(-8.5, -4.6, u) + .85, 1.5, 1.1), kind: 'open', palm: V(0, 0, 1) } };
      crew[0].draw({ ...H2, E: E(vary('gent_flatcap', 1), 'smile', t, 1) }, { t });
    } else if (idx === 14) {
      ship.visible = false;
      const names = [L.T(111), L.T(112), L.T(113)];
      miniShips.forEach((m, i) => {
        m.visible = true;
        const on = t >= names[i];
        m.position.set(-5.4 + i * 5.4, (on ? 0 : -.5) + bob(t + i, .05, .9), -4.2 - (i % 2) * 1.2);
        m.rotation.z = i === 0 ? -.03 : i === 1 ? -.1 : -.16;
        m.userData.cross.visible = m.userData.stripe.visible = (i === 2);
        if (on && t < names[i] + .7) burst(-5.4 + i * 5.4, .5, -2.4, clamp01((t - names[i]) / .7), 1.2);
      });
      heroStand(0, .95 + bob(t, .06, 1.1), 2.6, t, 'smile', .05, {
        L: { p: V(-.68, 2.5, 2.95), kind: 'open' }, R: { p: V(.68, 2.5, 2.95), kind: 'open' },
      });
      boat.visible = true; boat.position.set(0, .4 + bob(t, .06, 1.1), 2.6);
    } else if (idx === 15) {
      const u = ss(seg(t, L.TLE(18), L.TLE(19)));
      ship.position.x = lerp(-1.6, 1.4, u);
      heroWalk(-2.6, 2.2, DECK + bob(t), 1.05, u, t, 'smile');
      crew.slice(0, 2).forEach((f, i) => { f.mesh.visible = true; const H = R6.stand(f.G, [-4.8 + i * 9, DECK, .8], i ? -.6 : .6, t, { seed: i + 1 }); f.draw({ ...H, E: E(vary('gent_flatcap', i + 1), 'smile', t, i + 1) }, { t }); });
    } else {
      ship.position.z = -2.8;
      const up = ss(seg(t, L.T(130), L.T(131)));
      heroStand(0, DECK + bob(t), 1.2, t, 'smile', .05, {
        L: { p: V(-.72, DECK + lerp(.9, 2.05, up), 1.55), kind: 'open' },
        R: { p: V(.72, DECK + lerp(.9, 2.05, up), 1.55), kind: 'open' },
      });
      crew.slice(0, 3).forEach((f, i) => { f.mesh.visible = true; const H = R6.stand(f.G, [-3.6 + i * 3.6, DECK, .85], .15, t, { seed: i + 1 }); H.hands = { L: { p: V(-3.6 + i * 3.6 - .55, DECK + 1.8, 1.2), kind: 'open' }, R: { p: V(-3.6 + i * 3.6 + .55, DECK + 1.8, 1.2), kind: 'open' } }; f.draw({ ...H, E: E(vary('gent_flatcap', i + 1), 'smile', t, i + 1) }, { t }); });
      if (t >= L.T(131)) burst(0, DECK + 2.4, 1.6, clamp01(((t - L.T(131)) % 1.4) / 1.4), 1.3);
    }
    ship.updateMatrixWorld(true);
    smoke(t, ship, ship.visible && idx !== 6 && idx !== 7);
    ctx.setFocus(V(...s[5]), { range: 3.4, max: 4 });
  }

  return {
    dur: L.DUR, camAt, update,
    cuts: SHOTS.slice(1).map(s => ({ t: s[0], why: 'new sentence moment' })),
    noDof: [], mbMin: () => 2,
  };
}
