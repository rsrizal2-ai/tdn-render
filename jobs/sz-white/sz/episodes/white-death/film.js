// White Death — Simo Häyhä, Winter War 1939-40. One moment per sentence, acted literally,
// keyed to word indices from timeline.json (Helio VO, forced alignment).
// 1 snow in mouth/breath stops · 2 Soviet column + Simo to forest · 3 white in snowbank -40 ·
// 4 scoped glint refused / iron sights head low · 5 pack snow before muzzle · 6 fired, five a day x100 ·
// 7 search + WHITE DEATH stamp · 8 tally 505 · 9 jaw hit Mar 6 / wake dugout Mar 13 · 10 old at farm, shrug.
import * as THREE from 'three';
import * as L from './core/layout.js';
import { place, seg, ss } from './core/cam.js';
import * as R6 from './cast/figure.js';
import * as A from './cast/acting.js';
import { CAST_MILITARY as MIL, vary, exOf } from './cast/costumes_military.js';
import * as FRONT from './sets/winter_front.js';
import { rifle } from './props/rifle.js';
import * as CROWD from './cast/crowd.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const lerp = (a, b, u) => a + (b - a) * u;

export async function build(ctx) {
  const W = await FRONT.build(ctx);
  const farm = await (await import('./sets/winter_farm.js')).build(ctx);
  const dug = await (await import('./sets/dugout.js')).build(ctx, { backdrop: false });
  const gy = FRONT.groundH;

  const hero = R6.make(ctx, MIL.sniper_white);
  const old = R6.make(ctx, MIL.mechanic_old);
  const hunter = R6.make(ctx, MIL.hunter_su);
  const searchers = [0, 1, 2].map(i => R6.make(ctx, vary('soldier_su_winter', i + 1)));
  const fallers = [0, 1, 2, 3, 4].map(i => R6.make(ctx, vary('soldier_su_winter', i + 4)));
  const column = CROWD.make(ctx, {
    n: 12, defs: i => vary('soldier_su_winter', i), layout: 'column', files: 2, gap: [1.1, 1.6],
    origin: [FRONT.roadX(-58), gy(FRONT.roadX(-58), -58), -58], yaw: -Math.PI / 2,
    plan: [[0, 'march']], speed: 1.5, carry: () => 'rifle', seed: 7,
  });

  const gun = rifle(ctx, { scoped: false }); ctx.scene.add(gun.group);
  const scopeGun = rifle(ctx, { scoped: true }); ctx.scene.add(scopeGun.group);

  const puffMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false });
  const puffs = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.09, 12, 10), puffMat.clone()); ctx.scene.add(m); return m; });
  const snowball = new THREE.Mesh(new THREE.SphereGeometry(.075, 14, 12), new THREE.MeshStandardMaterial({ color: 0xf4f7fb, roughness: .9 }));
  ctx.scene.add(snowball);
  const flash = new THREE.Mesh(new THREE.ConeGeometry(.16, .55, 10),
    new THREE.MeshBasicMaterial({ color: 0xffd27a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  flash.rotation.z = -Math.PI / 2; ctx.scene.add(flash);
  const glint = new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0xcfe8ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  ctx.scene.add(glint);
  const mound = new THREE.Mesh(new THREE.SphereGeometry(.42, 18, 12), new THREE.MeshStandardMaterial({ color: 0xeef3fa, roughness: .95 }));
  mound.scale.set(1.4, .55, 1); mound.position.set(1.05, .02, .05); mound.castShadow = mound.receiveShadow = true; ctx.scene.add(mound);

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
    if (t >= L.T(15) && t < L.T(17)) big('FINLAND · 1939', 300, 92);
    if (t >= L.T(37) && t < L.TLE(3)) big('−40°C', 330, 150, '#bfe3ff');
    if (t >= L.T(41) - .1 && t < L.T(42)) {
      og.save(); og.strokeStyle = '#e33'; og.lineWidth = 34; og.lineCap = 'round';
      og.beginPath(); og.moveTo(330, 620); og.lineTo(750, 1040); og.moveTo(750, 620); og.lineTo(330, 1040); og.stroke(); og.restore();
    }
    if (t >= L.T(77) && t < L.TLE(6)) {
      const day = Math.min(100, Math.floor(1 + seg(t, L.T(77), L.TLE(6)) * 99));
      big('5 A DAY', 300, 110); big('DAY ' + day + ' / 100', 440, 84, '#ffd27a');
    }
    if (t >= L.T(94) && t < L.TLE(7) + .4) big('WHITE DEATH', 380, 118, '#fff', ss(seg(t, L.T(94), L.T(94) + .35)), -.06);
    if (t >= L.T(96) && t < L.TLE(8)) {
      const n = Math.round(505 * ss(seg(t, L.T(96), L.T(98))));
      big(String(n), 420, 300, '#ffd27a'); big('CONFIRMED KILLS', 620, 72);
    }
    if (t >= L.T(105) && t < L.T(113)) big('MARCH 6', 320, 120, '#ffb3a7');
    if (t >= L.T(113) && t < L.TLE(9)) big('MARCH 13 · WAR OVER', 320, 84, '#bfe3ff');
    if (t >= L.T(125) && t < L.T(128)) big('96', 360, 220, '#ffd27a');
  }

  const E = (def, name, t, seed) => R6.expr({ ...exOf(def, name, R6.EX), blink: R6.blink(t, seed) });
  const hideAll = () => {
    for (const p of [hero, old, hunter, ...searchers, ...fallers]) p.mesh.visible = false;
    gun.group.visible = scopeGun.group.visible = snowball.visible = mound.visible = false;
    column.group.visible = false;
    for (const p of puffs) p.visible = false;
  };

  function prone(t, o = {}) {
    const drop = o.drop || 0;
    return {
      pos: V(-.55, 0, 0), yaw: 0, hipY: .20 - drop * .08, lean: 1.42 + drop * .25, roll: (o.roll || 0),
      feet: {
        L: { ank: V(-1.75, .10, .28), yaw: .2, pitch: .9 },
        R: { ank: V(-1.85, .10, -.24), yaw: -.15, pitch: .9 },
      },
      hands: {
        L: { bar: { a: V(.55, .34, .07), b: V(1.05, .35, .07) }, p: V(.82, .33, .07), kind: 'grip' },
        R: { bar: { a: V(.18, .30, .10), b: V(.55, .33, .08) }, p: V(.34, .30, .10), kind: 'grip' },
      },
      head: { yaw: o.headYaw || 0, pitch: o.headPitch ?? -.55, tilt: 0 },
    };
  }
  const placeGun = (recoil = 0) => { gun.group.visible = true; gun.place([.20 - recoil, .33, .07], [1.39 - recoil, .345, .07], 0); };

  const roadY = gy(FRONT.roadX(-52), -52);
  const SHOTS = [
    [0, L.T(15), [4.6, 1.7, 3.6, 1.85, 1.0, .25, 44], [3.9, 1.55, 3.0, 1.85, .98, .25, 44], 'winter_gold', { cx: 1, cz: 0, half: 26, dist: 110 }, 'hide', [.9, 1.1, 0]],
    [L.T(15), L.T(22), [FRONT.roadX(-46) + 4.2, roadY + 2.0, -46, FRONT.roadX(-58), roadY + .8, -58, 46], [FRONT.roadX(-50) + 3.8, roadY + 1.8, -50, FRONT.roadX(-62), roadY + .8, -62, 46], 'winter_day', { cx: 150, cz: -55, half: 60, dist: 220 }, 'hide', [FRONT.roadX(-58), roadY + 1, -58]],
    [L.T(22), L.TLE(2), [6.5, 2.0, 5.5, -1.5, 1.0, 0, 46], [5.6, 1.8, 4.8, -2.2, 1.0, -.3, 46], 'winter_gold', { cx: 0, cz: 0, half: 30, dist: 110 }, 'hide', [-1, 1, 0]],
    [L.TLE(2), L.TLE(3), [4.4, 1.5, 4.1, -.2, .35, 0, 46], [3.8, 1.3, 3.6, -.2, .32, 0, 46], 'winter_gold', { cx: 0, cz: 0, half: 26, dist: 110 }, 'hide', [0, .4, 0]],
    [L.TLE(3), L.T(42), [398.2, -1.7, 14.6, 402, -2.5, 18, 40], [398.7, -1.8, 15.2, 402, -2.5, 18, 40], 'winter_gold', { cx: 402, cz: 18, half: 24, dist: 110 }, 'hunter', [402, -2.4, 18]],
    [L.T(42), L.TLE(4), [3.1, 1.15, 2.5, .45, .38, .05, 44], [2.7, 1.0, 2.15, .45, .37, .05, 44], 'winter_gold', { cx: 0, cz: 0, half: 22, dist: 110 }, 'hide', [.6, .4, 0]],
    [L.TLE(4), L.TLE(5), [3.5, 1.3, -2.8, .7, .32, 0, 44], [3.05, 1.15, -2.4, .7, .32, 0, 44], 'winter_gold', { cx: 0, cz: 0, half: 22, dist: 110 }, 'hide', [.9, .35, 0]],
    [L.TLE(5), L.T(77), [4.6, 1.6, -3.9, .3, .4, 0, 46], [4.0, 1.4, -3.4, .3, .4, 0, 46], 'winter_gold', { cx: 0, cz: 0, half: 26, dist: 110 }, 'hide', [.4, .4, 0]],
    [L.T(77), L.TLE(6), [47, gy(40, 6) + 3.4, 15, 38, gy(38, 2) + .8, 2, 46], [45.5, gy(40, 6) + 3.0, 13.5, 38, gy(38, 2) + .8, 2, 46], 'winter_day', { cx: 38, cz: 2, half: 34, dist: 140 }, 'hide', [38, gy(38, 2) + 1, 2]],
    [L.TLE(6), L.TLE(7), [6.2, 1.9, 5.9, .8, .5, 0, 46], [5.5, 1.75, 5.2, .7, .5, 0, 46], 'winter_gold', { cx: 2, cz: 0, half: 30, dist: 110 }, 'hide', [2, .8, 0]],
    [L.TLE(7), L.T(104), [5.0, 1.8, 4.7, -.1, .42, 0, 46], [3.9, 1.45, 3.7, -.1, .4, 0, 46], 'winter_gold', { cx: 0, cz: 0, half: 26, dist: 110 }, 'hide', [0, .45, 0]],
    [L.T(104), L.T(113), [4.6, 1.6, -3.9, .2, .4, 0, 46], [4.0, 1.45, -3.4, .1, .38, 0, 46], 'winter_gold', { cx: 0, cz: 0, half: 26, dist: 110 }, 'hide', [.2, .4, 0]],
    [L.T(113), L.TLE(9), [1501.9, 1.45, .9, 1499.8, .65, -1.6, 46], [1501.6, 1.35, .7, 1499.8, .68, -1.6, 46], 'winter_dugout', { cx: 1500, cz: 0, half: 7, dist: 40 }, 'hide', [1499.8, .7, -1.6]],
    [L.TLE(9), L.DUR, [-1.5, 1.45, -6005.9, -.15, 1.05, -6000, 48], [-1.14, 1.3, -6005.38, -.2, 1.02, -6000, 48], 'winter_farm', { cx: 0, cz: -6000, half: 28, dist: 110 }, 'hide', [0, 1.1, -6000]],
  ];
  const shotAt = t => { let s = SHOTS[0]; for (const q of SHOTS) if (t >= q[0]) s = q; return s; };
  const camAt = t => {
    const s = shotAt(t), u = ss(seg(t, s[0], s[1]));
    return s[2].map((a, i) => lerp(a, s[3][i], u));
  };

  let curState = '';
  function update(ts, tc) {
    const t = tc, s = shotAt(t), idx = SHOTS.indexOf(s);
    place(ctx, camAt(ts));
    if (s[4] !== curState) { ctx.setState(s[4], false, true); curState = s[4]; }
    W.setNear(s[6]); W.shadow(s[5]);
    W.group.visible = idx < 12;
    dug.int.group.visible = idx === 12; dug.ext.group.visible = false;
    farm.group.visible = idx === 13;
    if (idx < 12) W.update(ts);
    if (idx === 12) dug.int.update(ts);
    if (idx === 13) farm.update(ts);
    hideAll();
    flash.material.opacity = 0; glint.material.opacity = 0;
    overlay(t);

    if (idx === 0) {
      hero.mesh.visible = true;
      let H = R6.stand(hero.G, [1.9, 0, .25], Math.PI * .78, t, { seed: 3 });
      const scoop = ss(seg(t, L.T(3) - .25, L.T(6))), toMouth = ss(seg(t, L.T(4), L.T(6) + .15));
      const handPos = (scoop < 1 && toMouth === 0)
        ? V(lerp(1.55, 1.15, scoop), lerp(.85, .42, scoop), .55)
        : V(lerp(1.15, 1.72, toMouth), lerp(.42, 1.42, toMouth), lerp(.55, .34, toMouth));
      H.hands = { L: { a: [.07, .17, -1.05] }, R: { p: handPos, kind: 'open', palm: V(0, 1, 0) } };
      H.head = { yaw: .25, pitch: lerp(-.35, .05, toMouth), tilt: 0 };
      hero.draw({ ...H, E: E(MIL.sniper_white, 'calm', t, 3) }, { t });
      if (t > L.T(3) - .2 && t < L.T(6) + .2) { snowball.visible = true; snowball.position.copy(handPos).add(V(0, .07, 0)); }
      for (let i = 0; i < 3; i++) {
        const ph = ((t * .55 + i / 3) % 1), on = t < L.T(6) + .1;
        const p = puffs[i]; p.visible = on;
        p.position.set(1.78 + ph * .55, 1.44 + ph * .12, .18 - ph * .1);
        const sc = .5 + ph * 1.5; p.scale.set(sc, sc * .7, sc);
        p.material.opacity = on ? .5 * (1 - ph) * ss(seg(t, 0, .3)) : 0;
      }
    } else if (idx === 1) {
      column.group.visible = true; column.update(t - L.T(15) + 2);
    } else if (idx === 2) {
      hero.mesh.visible = true;
      const u = ss(seg(t, L.T(22), L.TLE(2)));
      const path = q => V(lerp(2.6, -4.2, q / 7.2), 0, lerp(1.4, -.8, q / 7.2));
      const H = R6.walk(hero.G, path, u * 7.2, { stride: .85, lean: .14 });
      hero.draw({ ...H, E: E(MIL.sniper_white, 'calm', t, 3) }, { t });
      gun.group.visible = true;
      gun.place([lerp(2.6, -4.2, u) + .1, .95, lerp(1.4, -.8, u) + .25], [lerp(2.6, -4.2, u) - .9, 1.35, lerp(1.4, -.8, u) + .3], 0);
    } else if (idx === 3) {
      hero.mesh.visible = true; mound.visible = true;
      const u = ss(seg(t, L.T(30), L.T(33) + .3));
      const shiver = t > L.T(37) ? Math.sin(t * 26) * .012 : 0;
      const H = prone(t, { roll: shiver });
      H.hipY = lerp(.62, .20, u); H.lean = lerp(.55, 1.42, u);
      H.pos = V(lerp(.15, -.55, u), 0, 0);
      hero.draw({ ...H, E: E(MIL.sniper_white, 'calm', t, 3) }, { t });
      placeGun();
      for (let i = 0; i < 2; i++) {
        const ph = ((t * .4 + i / 2) % 1), p = puffs[i]; p.visible = true;
        p.position.set(.55 + ph * .4, .42 + ph * .08, -.05);
        const sc = .35 + ph; p.scale.set(sc, sc * .65, sc); p.material.opacity = .35 * (1 - ph);
      }
    } else if (idx === 4) {
      hunter.mesh.visible = true;
      const H = R6.kneel(hunter.G, [402, -3, 18], -Math.PI / 2, 1, 'R');
      H.lean = .55; H.hipY = .42;
      H.hands = { L: { p: V(401.35, -2.55, 17.9), kind: 'grip' }, R: { p: V(401.75, -2.62, 18.15), kind: 'grip' } };
      H.head = { yaw: 0, pitch: -.3, tilt: 0 };
      hunter.draw({ ...H, E: E(MIL.hunter_su, 'smirk', t, 5) }, { t });
      scopeGun.group.visible = true;
      scopeGun.place([401.95, -2.62, 18.05], [400.75, -2.58, 18.0], 0);
      glint.position.set(401.45, -2.42, 18.02);
      glint.material.opacity = .55 + .45 * Math.sin(t * 18);
      const gs = 1 + .6 * Math.sin(t * 18); glint.scale.set(gs, gs, gs);
    } else if (idx === 5) {
      hero.mesh.visible = true;
      const lower = ss(seg(t, L.T(47), L.T(49)));
      const H = prone(t, { headPitch: lerp(-.25, -.62, lower) });
      H.hipY = lerp(.30, .19, lower);
      hero.draw({ ...H, E: E(MIL.sniper_white, 'calm', t, 3) }, { t });
      placeGun();
    } else if (idx === 6) {
      hero.mesh.visible = true; mound.visible = true;
      const pat = Math.abs(Math.sin((t - L.T(57)) * 5.2)) * ss(seg(t, L.T(57), L.T(57) + .3)) * (1 - ss(seg(t, L.T(68), L.T(71))));
      const H = prone(t);
      H.hands = {
        L: { p: V(.95, .30 + pat * .16, -.18), kind: 'open', palm: V(0, -1, 0) },
        R: { p: V(1.12, .30 + (1 - pat) * .16, .28), kind: 'open', palm: V(0, -1, 0) },
      };
      H.head = { yaw: 0, pitch: -.7, tilt: 0 };
      hero.draw({ ...H, E: E(MIL.sniper_white, 'calm', t, 3) }, { t });
      placeGun();
      const grow = .55 + .45 * ss(seg(t, L.T(57), L.T(64)));
      mound.scale.set(1.4 * grow, .55 * grow, grow);
    } else if (idx === 7) {
      hero.mesh.visible = true; mound.visible = true; mound.scale.set(1.4, .55, 1);
      let recoil = 0, bolt = 0;
      for (const st of [L.T(74), L.T(76)]) {
        const dt = t - st;
        if (dt >= 0 && dt < .5) recoil = Math.max(recoil, .07 * Math.exp(-dt * 14));
        if (dt >= .12 && dt < .62) bolt = Math.max(bolt, Math.sin((dt - .12) / .5 * Math.PI));
        if (dt >= 0 && dt < .09) flash.material.opacity = .95 * (1 - dt / .09);
      }
      const H = prone(t); H.pos = V(-.55 - recoil, 0, 0);
      hero.draw({ ...H, E: E(MIL.sniper_white, 'calm', t, 3) }, { t });
      placeGun(recoil); gun.setBolt(bolt * .85);
      flash.position.set(1.68 - recoil, .36, .07);
      const fs = 1 + recoil * 6; flash.scale.set(fs, fs, fs);
    } else if (idx === 8) {
      fallers.forEach((f, i) => {
        f.mesh.visible = true;
        const x = 36 + i * 2.6, z = -2 + i * 2.2, y = gy(x, z);
        const fall = ss(seg(t, L.T(77) + .15 + i * .32, L.T(77) + .55 + i * .32));
        let H = R6.stand(f.G, [x, y, z], -Math.PI / 2 + .3, t, { seed: i + 4 });
        H.hipY = lerp(.72, .16, fall); H.lean = lerp(.02, 1.35, fall); H.roll = fall * .7;
        f.draw({ ...H, E: E(vary('soldier_su_winter', i + 4), fall > .5 ? 'surprise' : 'calm', t, i + 4) }, { t });
      });
    } else if (idx === 9) {
      hero.mesh.visible = true; mound.visible = true;
      hero.draw({ ...prone(t, { headPitch: -.68 }), E: E(MIL.sniper_white, 'calm', t, 3) }, { t });
      placeGun();
      searchers.forEach((f, i) => {
        f.mesh.visible = true;
        const u = ss(seg(t, L.TLE(6), L.TLE(7)));
        const x0 = 5 - i * 1.5, z0 = 1.5 - i * 2.0;
        const path = q => V(x0 - q * .7, gy(x0 - q * .7, z0 - q * .25), z0 - q * .25);
        const H = R6.walk(f.G, path, u * 6.5, { stride: .8, lean: .16 });
        H.head = { yaw: Math.sin(t * 1.7 + i * 2.1) * .75, pitch: -.15, tilt: 0 };
        f.draw({ ...H, E: E(vary('soldier_su_winter', i + 1), 'surprise', t, i + 1) }, { t });
      });
    } else if (idx === 10) {
      hero.mesh.visible = true; mound.visible = true;
      const bolt = Math.max(0, Math.sin(seg(t, L.T(96), L.T(98)) * Math.PI * 3)) * .7;
      hero.draw({ ...prone(t), E: E(MIL.sniper_white, 'calm', t, 3) }, { t });
      placeGun(); gun.setBolt(bolt);
    } else if (idx === 11) {
      hero.mesh.visible = true; mound.visible = true;
      const hit = ss(seg(t, L.T(108), L.T(108) + .45));
      const H = prone(t, { drop: hit, roll: hit * .85, headPitch: lerp(-.55, -.1, hit), headYaw: hit * .7 });
      hero.draw({ ...H, E: E(MIL.sniper_white, hit > .3 ? 'pain' : 'calm', t, 3) }, { t });
      placeGun(hit * .25);
      if (t >= L.T(108) - .06 && t < L.T(108) + .12) {
        flash.material.opacity = .8; flash.position.set(2.4, .55, .1); flash.rotation.z = Math.PI / 2; flash.scale.set(1.4, 1.4, 1.4);
      } else flash.rotation.z = -Math.PI / 2;
    } else if (idx === 12) {
      hero.mesh.visible = true;
      const wake = ss(seg(t, L.T(113), L.T(116)));
      let H = R6.sit(hero.G, [1499.85, 0, -1.62], Math.PI / 2, .44);
      H.lean = lerp(.62, .05, wake); H.hipY = lerp(.34, .54, wake);
      H.head = { yaw: Math.sin(t * .9) * .3 * wake, pitch: lerp(.45, -.05, wake), tilt: 0 };
      H.hands = { L: { a: [.4, .3, -.75] }, R: { a: [.4, .3, -.75] } };
      hero.draw({ ...H, E: E(MIL.sniper_white, wake > .5 ? 'surprise' : 'calm', t, 3) }, { t });
    } else if (idx === 13) {
      old.mesh.visible = true;
      let H = R6.stand(old.G, [0, 0, -6000], Math.PI, t, { seed: 8 });
      const shrug = ss(seg(t, L.T(131), L.T(133))) * (1 - ss(seg(t, L.T(134) + .3, L.DUR)) * .4);
      H = A.over(H, A.armsUp(shrug * .5));
      H.head = { yaw: .15, pitch: .08, tilt: shrug * .14 };
      old.draw({ ...H, E: E(MIL.mechanic_old, 'smile', t, 8) }, { t });
    }
    ctx.setFocus(V(...s[7]), { range: 2.2, max: 4 });
  }

  return {
    dur: L.DUR, camAt, update,
    cuts: SHOTS.slice(1).map(s => ({ t: s[0], why: 'new sentence moment' })),
    noDof: [], mbMin: () => 2,
  };
}
