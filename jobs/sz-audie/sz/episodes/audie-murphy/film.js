// Audie Murphy — Holtzwihr, 26 Jan 1945. One moment per sentence, acted literally,
// keyed to word indices from timeline.json (Helio VO, forced alignment).
import * as THREE from 'three';
import * as L from './core/layout.js';
import { place, seg, ss } from './core/cam.js';
import * as R6 from './cast/figure.js';
import * as A from './cast/acting.js';
import { CAST_MILITARY as MIL, vary, exOf } from './cast/costumes_military.js';
import * as FRONT from './sets/winter_front.js';
import * as TANK from './props/t34.js';
import * as PANZER from './props/panzer4.js';
import * as CROWD from './cast/crowd.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const lerp = (a, b, u) => a + (b - a) * u;

export async function build(ctx) {
  const W = await FRONT.build(ctx);
  const gy = FRONT.groundH;

  const hero = R6.make(ctx, MIL.officer_war);
  const usMen = [0, 1, 2, 3].map(i => R6.make(ctx, vary('soldier_fi', i + 1)));
  const germans = [0, 1, 2, 3, 4, 5].map(i => R6.make(ctx, vary('soldier_su_winter', i + 2)));
  const creepers = [0, 1, 2].map(i => R6.make(ctx, vary('soldier_su_winter', i + 8)));
  const column = CROWD.make(ctx, {
    n: 14, defs: i => vary('soldier_su_winter', i + 3), layout: 'column', files: 3, gap: [1.2, 1.7],
    origin: [34, gy(34, -6), -6], yaw: Math.PI / 2,
    plan: [[0, 'march']], speed: 1.4, carry: () => 'rifle', seed: 11,
  });

  const wreck = TANK.lod(ctx, { kind: 'su85', hex: '#5a6142', wreck: 1 });
  wreck.position.set(0, 0, 0); wreck.rotation.y = Math.PI / 2; ctx.scene.add(wreck);
  { // US white star patches over the red stars on both casemate sides
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const g2 = c.getContext('2d'); g2.fillStyle = '#565e40'; g2.fillRect(0, 0, 256, 256);
    g2.fillStyle = '#f2f0e6'; g2.beginPath();
    for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 38 : 100;
      const px = 128 + r * Math.cos(a), py = 128 - r * Math.sin(a); i ? g2.lineTo(px, py) : g2.moveTo(px, py); }
    g2.closePath(); g2.fill();
    const tex = new THREE.CanvasTexture(c);
    for (const sd of [1, -1]) {
      const patch = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 1.05), new THREE.MeshStandardMaterial({ map: tex, roughness: .8 }));
      patch.position.set(sd * 1.48, 1.62, 1.02); patch.rotation.y = sd * Math.PI / 2; patch.rotation.x = 0;
      wreck.add(patch);
    }
  }
  const gtanks = [];
  for (let i = 0; i < 6; i++) {
    const p = await PANZER.build(ctx, { n: i + 1 });
    const x = 28 + (i % 3) * 8, z = -12 + Math.floor(i / 3) * 15 + (i % 2) * 4;
    p.group.position.set(x, gy(x, z), z); p.group.rotation.y = -Math.PI / 2 + (i - 2.5) * .06;
    ctx.scene.add(p.group); gtanks.push(p.group);
  }

  const mg = new THREE.Group();
  const mgMat = new THREE.MeshStandardMaterial({ color: 0x22242a, roughness: .45, metalness: .7 });
  mg.add(new THREE.Mesh(new THREE.BoxGeometry(.95, .22, .24), mgMat));
  const mgBarrel = new THREE.Mesh(new THREE.CylinderGeometry(.035, .045, 1.15, 8), mgMat);
  mgBarrel.rotation.z = Math.PI / 2; mgBarrel.position.x = .95; mg.add(mgBarrel);
  const mgMount = new THREE.Mesh(new THREE.CylinderGeometry(.06, .09, .55, 8), mgMat);
  mgMount.position.y = -.35; mg.add(mgMount);
  mg.position.set(.55, 2.62, 0); ctx.scene.add(mg);

  const flameMat = new THREE.MeshBasicMaterial({ color: 0xff7a26, transparent: true, opacity: .85, blending: THREE.AdditiveBlending, depthWrite: false });
  const flames = [];
  for (let i = 0; i < 7; i++) {
    const f = new THREE.Mesh(new THREE.ConeGeometry(.26 - i * .015, 1.05, 8), flameMat.clone());
    f.position.set(-1.3 + (i % 3) * .55, 2.15, -.55 + Math.floor(i / 3) * .55);
    ctx.scene.add(f); flames.push(f);
  }
  const smokeMat = new THREE.MeshBasicMaterial({ color: 0x2c2e33, transparent: true, opacity: .35, depthWrite: false });
  const smokes = [0, 1, 2, 3, 4].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.55, 12, 10), smokeMat.clone()); ctx.scene.add(m); return m; });
  const flash = new THREE.Mesh(new THREE.ConeGeometry(.11, .5, 10),
    new THREE.MeshBasicMaterial({ color: 0xffd27a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  flash.rotation.z = -Math.PI / 2; flash.position.set(2.0, 2.62, 0); ctx.scene.add(flash);
  const tracerMat = new THREE.MeshBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false });
  const tracers = [0, 1, 2, 3, 4, 5].map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(1.1, .035, .035), tracerMat); ctx.scene.add(m); return m; });

  const ov = document.createElement('canvas'); ov.width = 1080; ov.height = 1920;
  ov.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:4;pointer-events:none';
  document.body.appendChild(ov);
  const og = ov.getContext('2d');
  function overlay(t) {
    og.setTransform(1, 0, 0, 1, 0, 0); og.globalAlpha = 1; og.clearRect(0, 0, 1080, 1920);
    const big = (txt, y, size, col = '#fff', alpha = 1, rot = 0) => {
      og.save(); og.globalAlpha = alpha; og.translate(540, y); og.rotate(rot);
      og.font = `900 ${size}px Montserrat, sans-serif`; og.textAlign = 'center'; og.textBaseline = 'middle';
      og.lineJoin = 'round'; og.strokeStyle = 'rgba(5,8,16,.85)'; og.lineWidth = size / 7;
      og.strokeText(txt, 0, 0); og.fillStyle = col; og.fillText(txt, 0, 0); og.restore();
    };
    if (t >= L.T(8) && t < L.TLE(1)) { big('6 TANKS', 300, 150, '#ffd27a'); big('1 MAN', 460, 150); }
    if (t >= L.T(12) && t < L.TLE(3)) big('FRANCE · JAN 1945', 300, 84);
    if (t >= L.T(21) && t < L.TLE(3)) big('250 GERMANS', 430, 104, '#ffb3a7');
    if (t >= L.T(34) && t < L.TLE(5)) big('HE STAYED', 330, 140, '#ffd27a');
    if (t >= L.T(43) && t < L.TLE(6)) big('READY TO EXPLODE', 320, 82, '#ff9a5c');
    if (t >= L.T(52) && t < L.TLE(7)) big('.50 CALIBER', 320, 120, '#ffd27a');
    if (t >= L.T(58) && t < L.TLE(8)) big('FIRE FROM 3 SIDES', 320, 88, '#ffb3a7');
    if (t >= L.T(68) && t < L.TLE(10)) {
      const mins = Math.round(60 * ss(seg(t, L.T(68), L.TLE(10))));
      big('ONE HOUR', 300, 130); big(mins + ' MIN', 440, 90, '#ffd27a');
    }
    if (t >= L.T(82) && t < L.TLE(11)) big('10 YARDS', 330, 140, '#ffb3a7');
    if (t >= L.T(91) && t < L.T(94)) big('AMMO OUT', 330, 120, '#fff');
    if (t >= L.T(100) && t < L.TLE(14)) {
      const n = Math.round(50 * ss(seg(t, L.T(100), L.T(102))));
      big(String(n), 400, 280, '#ffd27a'); big('KILLED OR WOUNDED', 600, 70);
    }
    if (t >= L.T(105) && t < L.TLE(15)) big('ONE MAN', 360, 170, '#fff');
    if (t >= L.T(107) && t <= L.DUR) big('MEDAL OF HONOR', 380, 104, '#ffd27a', ss(seg(t, L.T(107), L.T(107) + .35)), -.05);
  }

  const E = (def, name, t, seed) => R6.expr({ ...exOf(def, name, R6.EX), blink: R6.blink(t, seed) });
  const TOP = [0.1, 2.02, 0];
  function heroOnTank(t, o = {}) {
    const sway = Math.sin(t * 9) * .02 * (o.fire || 0);
    let H = R6.stand(hero.G, [TOP[0] + sway, TOP[1], TOP[2]], -Math.PI / 2 + (o.yawOff || 0), t, { seed: 3 });
    H.lean = .18 + (o.fire || 0) * .1;
    H.hands = { L: { p: V(.62, 2.62, -.28), kind: 'grip' }, R: { p: V(.30, 2.56, .30), kind: 'grip' } };
    H.head = { yaw: o.headYaw || 0, pitch: -.12, tilt: 0 };
    hero.draw({ ...H, E: E(MIL.officer_war, o.expr || 'calm', t, 3) }, { t });
  }
  function fireFx(t, on) {
    flash.material.opacity = on && (Math.sin(t * 47) > -.2) ? .95 : 0;
    const fs = .8 + Math.abs(Math.sin(t * 31)) * .45; flash.scale.set(fs, fs, fs);
    mg.position.x = .55 - (on ? Math.abs(Math.sin(t * 47)) * .05 : 0);
  }

  const SHOTS = [
    [0, L.TLE(1), [7.5, 2.6, 6.5, 0, 1.9, 0, 46], [6.4, 2.4, 5.6, 0, 2.0, 0, 46], 'winter_gold', { cx: 0, cz: 0, half: 30, dist: 120 }, 'hide', [0, 2.2, 0]],
    [L.TLE(1), L.TLE(3), [19, 7.5, 21, 33, 1.2, -2, 48], [17.5, 6.8, 19.5, 33, 1.2, -2, 48], 'winter_day', { cx: 30, cz: 0, half: 55, dist: 200 }, 'hide', [33, 1.5, -2]],
    [L.TLE(3), L.TLE(5), [3.5, 2.7, 11.5, -4, 1.2, 3.5, 46], [3.0, 2.5, 10.8, -4, 1.2, 3.5, 46], 'winter_gold', { cx: 0, cz: 0, half: 30, dist: 120 }, 'hide', [-1, 1.2, 0]],
    [L.TLE(5), L.TLE(6), [5.9, 2.3, 5.9, -.8, 1.8, 0, 46], [5.1, 2.15, 5.2, -.8, 1.8, 0, 46], 'winter_gold', { cx: 0, cz: 0, half: 26, dist: 110 }, 'hide', [-.6, 1.9, 0]],
    [L.TLE(6), L.TLE(7), [6.2, 2.5, 5.4, .2, 2.2, 0, 46], [5.3, 2.35, 4.7, .2, 2.2, 0, 46], 'winter_gold', { cx: 0, cz: 0, half: 28, dist: 110 }, 'hide', [.2, 2.3, 0]],
    [L.TLE(7), L.TLE(9), [9.2, 3.6, 9.6, 3.5, 2.0, 0, 48], [8.5, 3.4, 9.0, 3.5, 2.0, 0, 48], 'winter_gold', { cx: 5, cz: 0, half: 36, dist: 140 }, 'hide', [3.5, 2.1, 0]],
    [L.TLE(9), L.TLE(10), [5.2, 2.6, 4.6, .2, 2.4, 0, 44], [4.5, 2.45, 4.0, .2, 2.4, 0, 44], 'winter_gold', { cx: 0, cz: 0, half: 26, dist: 110 }, 'hide', [.2, 2.5, 0]],
    [L.TLE(10), L.TLE(12), [11.5, 4.2, 11.5, 6, 1.2, 1.5, 48], [10.8, 3.9, 10.8, 6, 1.2, 1.5, 48], 'winter_gold', { cx: 6, cz: 0, half: 34, dist: 130 }, 'hide', [6, 1.3, 0]],
    [L.TLE(12), L.TLE(13), [5.2, 2.9, 9.6, -1.5, 1.6, 0, 46], [4.7, 2.7, 9.0, -1.5, 1.6, 0, 46], 'winter_gold', { cx: 0, cz: 0, half: 32, dist: 120 }, 'hide', [-2, 1.4, 0]],
    [L.TLE(13), L.DUR, [6.4, 2.7, 5.8, .1, 2.3, 0, 46], [5.2, 2.5, 4.8, .1, 2.3, 0, 46], 'winter_gold', { cx: 0, cz: 0, half: 28, dist: 110 }, 'hide', [.1, 2.4, 0]],
  ];
  const shotAt = t => { let s = SHOTS[0]; for (const q of SHOTS) if (t >= q[0]) s = q; return s; };
  const camAt = t => { const s = shotAt(t), u = ss(seg(t, s[0], s[1])); return s[2].map((a, i) => lerp(a, s[3][i], u)); };

  let curState = '';
  function update(ts, tc) {
    const t = tc, s = shotAt(t), idx = SHOTS.indexOf(s);
    place(ctx, camAt(ts));
    if (s[4] !== curState) { ctx.setState(s[4], false, true); curState = s[4]; }
    W.setNear(s[6]); W.shadow(s[5]); W.group.visible = true; W.update(ts);
    overlay(t);
    flames.forEach((f, i) => {
      const fl = .75 + Math.abs(Math.sin(t * 11 + i * 1.7)) * .65;
      f.scale.set(fl, fl * (1 + Math.sin(t * 7 + i) * .25), fl);
      f.material.opacity = .38 + Math.abs(Math.sin(t * 9 + i * 2.3)) * .32;
      f.visible = true;
    });
    smokes.forEach((m, i) => {
      const ph = ((t * .16 + i / 5) % 1);
      m.position.set(-.9 - ph * 2.2, 3.1 + ph * 3.4, -.3 + Math.sin(i * 3 + ph * 5) * .5);
      const sc = .6 + ph * 2.1; m.scale.set(sc, sc * .8, sc);
      m.material.opacity = .34 * (1 - ph); m.visible = true;
    });
    hero.mesh.visible = true;
    for (const p of [...usMen, ...germans, ...creepers]) p.mesh.visible = false;
    column.group.visible = false;
    gtanks.forEach(g => g.visible = idx === 1 || idx === 5);
    wreck.visible = true; mg.visible = idx >= 4;
    flash.material.opacity = 0;
    tracers.forEach(tr => tr.visible = false);

    if (idx === 0) {
      const u = ss(seg(t, L.T(3), L.T(6)));
      const x = lerp(-2.6, TOP[0], u), y = lerp(0, TOP[1], u * u);
      let H = R6.stand(hero.G, [x, y, .9 - u * .9], -Math.PI / 2, t, { seed: 3 });
      H.lean = lerp(.45, .15, u);
      H.hands = { L: { p: V(x + .7, y + 1.5, .2), kind: 'grip' }, R: { p: V(x + .55, y + 1.1, .75), kind: 'grip' } };
      hero.draw({ ...H, E: E(MIL.officer_war, 'calm', t, 3) }, { t });
    } else if (idx === 1) {
      column.group.visible = true; column.update(t - L.TLE(1) + 1);
      hero.mesh.visible = false;
    } else if (idx === 2) {
      const u = ss(seg(t, L.T(26), L.TLE(4)));
      let H = R6.stand(hero.G, [-2.2, gy(-2.2, 4.2), 4.2], Math.PI / 2, t, { seed: 3 });
      const point = ss(seg(t, L.T(27), L.T(29))) * (1 - ss(seg(t, L.T(34), L.TLE(5))));
      H.hands = { L: { a: [.07, .17, -1.05] }, R: { p: V(-2.2 - point * 1.1, gy(-2.2, 4.2) + 1.55, 4.55), kind: 'open', palm: V(-1, 0, 0) } };
      H.head = { yaw: lerp(-.6, .9, ss(seg(t, L.T(34), L.TLE(5)))), pitch: -.05, tilt: 0 };
      hero.draw({ ...H, E: E(MIL.officer_war, 'calm', t, 3) }, { t });
      usMen.forEach((f, i) => {
        f.mesh.visible = true;
        const z0 = 2.6 + i * 1.5;
        const path = q => V(-3.4 - q * .85, gy(-3.4 - q * .85, z0 - q * .12), z0 - q * .12);
        const H2 = R6.walk(f.G, path, u * 8, { stride: .95, lean: .2 });
        f.draw({ ...H2, E: E(vary('soldier_fi', i + 1), 'surprise', t, i + 1) }, { t });
      });
    } else if (idx === 3) {
      const u = ss(seg(t, L.T(36), L.T(40)));
      let H = R6.stand(hero.G, [lerp(-2.2, -2.9, u), 0, .6], -Math.PI / 2 + .5, t, { seed: 3 });
      H.hands = { L: { a: [.07, .17, -1.05] }, R: { p: V(-2.4, 1.5, .1), kind: 'open', palm: V(1, 0, 0) } };
      H.head = { yaw: -.4, pitch: -.2, tilt: 0 };
      hero.draw({ ...H, E: E(MIL.officer_war, 'surprise', t, 3) }, { t });
      flames.forEach(f => f.scale.multiplyScalar(1.35));
    } else if (idx === 4) {
      const u = ss(seg(t, L.T(47), L.T(52)));
      const x = lerp(-2.9, TOP[0], u), y = lerp(0, TOP[1], u * u), z = lerp(.9, 0, u);
      let H = R6.stand(hero.G, [x, y, z], -Math.PI / 2, t, { seed: 3 });
      H.lean = lerp(.5, .18, u);
      const grab = ss(seg(t, L.T(52), L.T(54)));
      H.hands = grab > .5
        ? { L: { p: V(.62, 2.62, -.28), kind: 'grip' }, R: { p: V(.30, 2.56, .30), kind: 'grip' } }
        : { L: { p: V(x + .7, y + 1.5, z - .4), kind: 'grip' }, R: { p: V(x + .55, y + 1.05, z + .45), kind: 'grip' } };
      hero.draw({ ...H, E: E(MIL.officer_war, 'calm', t, 3) }, { t });
    } else if (idx === 5) {
      heroOnTank(t, { fire: 1 });
      fireFx(t, t >= L.T(61));
      tracers.forEach((tr, i) => {
        const ph = ((t * 1.9 + i / 6) % 1), side = (i % 3) - 1;
        tr.visible = t < L.T(64);
        tr.position.set(lerp(20, 1.2, ph), lerp(1.6, 2.7, ph) + Math.sin(i * 7) * .3, side * lerp(11, .6, ph));
        tr.rotation.y = side * .5;
      });
      germans.forEach((f, i) => {
        f.mesh.visible = true;
        const x = 13 + (i % 3) * 3.2, z = -5 + i * 2.1, y = gy(x, z);
        const fall = ss(seg(t, L.T(63) + i * .22, L.T(63) + .45 + i * .22));
        let H = R6.stand(f.G, [x, y, z], Math.PI / 2, t, { seed: i + 2 });
        H.hipY = lerp(.72, .16, fall); H.lean = lerp(.05, 1.35, fall); H.roll = fall * .7;
        f.draw({ ...H, E: E(vary('soldier_su_winter', i + 2), fall > .5 ? 'surprise' : 'calm', t, i + 2) }, { t });
      });
    } else if (idx === 6) {
      const wound = ss(seg(t, L.T(72), L.T(72) + .3));
      heroOnTank(t, { fire: .7, expr: wound > .3 ? 'pain' : 'calm' });
      fireFx(t, Math.sin(t * 2.2) > -.4);
      tracers.forEach((tr, i) => {
        const ph = ((t * 1.4 + i / 6) % 1), side = (i % 3) - 1;
        tr.visible = i < 3;
        tr.position.set(lerp(18, 1.4, ph), lerp(1.8, 2.8, ph), side * lerp(9, .8, ph));
        tr.rotation.y = side * .5;
      });
    } else if (idx === 7) {
      heroOnTank(t, { fire: t >= L.T(84) ? 1 : 0 });
      fireFx(t, t >= L.T(84));
      creepers.forEach((f, i) => {
        f.mesh.visible = true;
        const u = ss(seg(t, L.T(79), L.T(83)));
        const x = lerp(16, 8.6, u) + i * 1.3, z = .8 + i * 2.2, y = gy(x, z);
        const fall = ss(seg(t, L.T(85) + i * .3, L.T(85) + .5 + i * .3));
        let H = R6.kneel(f.G, [x, y, z], Math.PI / 2, 1, 'R');
        H.lean = lerp(.5, 1.3, fall); H.hipY = lerp(.42, .14, fall); H.roll = fall * .6;
        f.draw({ ...H, E: E(vary('soldier_su_winter', i + 8), fall > .5 ? 'surprise' : 'calm', t, i + 8) }, { t });
      });
    } else if (idx === 8) {
      const u = ss(seg(t, L.T(92), L.T(96)));
      if (u < 1) {
        const x = lerp(TOP[0], -3.2, u), y = lerp(TOP[1], 0, u * u);
        let H = R6.stand(hero.G, [x, y, .5 * u], Math.PI / 2, t, { seed: 3 });
        H.lean = .25;
        hero.draw({ ...H, E: E(MIL.officer_war, 'calm', t, 3) }, { t });
      } else {
        const u2 = ss(seg(t, L.T(96), L.TLE(13)));
        const path = q => V(-3.2 + q * .8, gy(-3.2 + q * .8, .5), .5);
        let H = R6.walk(hero.G, path, u2 * 7, { stride: .9, lean: .18 });
        H.hands = { L: { a: [.07, .17, -1.05] }, R: { p: V(-3.2 + u2 * 5.6 + .9, 1.6, .85), kind: 'open', palm: V(1, 0, 0) } };
        hero.draw({ ...H, E: E(MIL.officer_war, 'calm', t, 3) }, { t });
        usMen.forEach((f, i) => {
          f.mesh.visible = true;
          const z0 = -2.2 + i * 1.5;
          const p2 = q => V(-9 + q * .85, gy(-9 + q * .85, z0), z0);
          const H2 = R6.walk(f.G, p2, u2 * 8.5, { stride: .95, lean: .2 });
          f.draw({ ...H2, E: E(vary('soldier_fi', i + 1), 'calm', t, i + 1) }, { t });
        });
      }
    } else if (idx === 9) {
      heroOnTank(t, { fire: 0, expr: 'smile' });
      const salute = ss(seg(t, L.T(107), L.T(109)));
      if (salute > 0) {
        let H = R6.stand(hero.G, [TOP[0], TOP[1], TOP[2]], -Math.PI / 2, t, { seed: 3 });
        H = A.over(H, A.armsUp(salute * .45));
        H.head = { yaw: .2, pitch: -.05, tilt: 0 };
        hero.draw({ ...H, E: E(MIL.officer_war, 'smile', t, 3) }, { t });
      }
    }
    ctx.setFocus(V(...s[7]), { range: 2.4, max: 4 });
  }

  return {
    dur: L.DUR, camAt, update,
    cuts: SHOTS.slice(1).map(s => ({ t: s[0], why: 'new sentence moment' })),
    noDof: [], mbMin: () => 2,
  };
}
