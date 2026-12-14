// Leo Major — Holland 1944 / Zwolle 1945. One moment per sentence,
// acted literally, keyed to word indices (Helio VO, forced alignment).
// Custom set: Dutch polder dike + canal in front, gabled town street + church behind.
import * as THREE from 'three';
import * as L from './core/layout.js';
import { place, seg, ss } from './core/cam.js';
import * as R6 from './cast/figure.js';
import * as A from './cast/acting.js';
import { CAST_MILITARY as MIL, vary, exOf } from './cast/costumes_military.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const lerp = (a, b, u) => a + (b - a) * u;
let seed = 11; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

export async function build(ctx) {
  const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .95, ...o });
  const add = (m, x = 0, y = 0, z = 0) => { m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; ctx.scene.add(m); return m; };

  // ---- polder ground, canal, dike, cobbled street ----
  const ground = add(new THREE.Mesh(new THREE.PlaneGeometry(170, 100), mat(0x46543a)), 0, 0, 6);
  ground.rotation.x = -Math.PI / 2; ground.castShadow = false;
  const canal = add(new THREE.Mesh(new THREE.PlaneGeometry(170, 5.5), mat(0x27455e, { roughness: .25, metalness: .35 })), 0, .04, 10.5);
  canal.rotation.x = -Math.PI / 2; canal.castShadow = false;
  const dike = add(new THREE.Mesh(new THREE.BoxGeometry(90, 1.1, 3.4), mat(0x55663f, { flatShading: true })), 0, .35, 6.2);
  dike.rotation.x = .12;
  const street = add(new THREE.Mesh(new THREE.PlaneGeometry(90, 13), mat(0x5d564c)), 0, .05, -1.5);
  street.rotation.x = -Math.PI / 2; street.castShadow = false;
  for (let i = 0; i < 90; i++) { // cobble / puddle speckle
    const c = new THREE.Mesh(new THREE.CircleGeometry(.16 + rnd() * .4, 10), mat(rnd() > .6 ? 0x3d4c5c : 0x6d6457, { roughness: .4 }));
    c.rotation.x = -Math.PI / 2; add(c, -26 + rnd() * 52, .08, -7 + rnd() * 11); c.castShadow = false;
  }
  for (let i = 0; i < 70; i++) { // reeds along canal
    const h = .7 + rnd() * .9, r = new THREE.Mesh(new THREE.CylinderGeometry(.02, .035, h, 5), mat(0x6d7a44));
    r.rotation.z = (rnd() - .5) * .35; add(r, -30 + rnd() * 60, h / 2, 7.9 + rnd() * .7);
  }
  // bridge over canal (right)
  const bridge = add(new THREE.Mesh(new THREE.BoxGeometry(3.2, .35, 8), mat(0x6b5138)), 11, .75, 10.5);
  bridge.rotation.x = -.06;
  for (const s of [1, -1]) add(new THREE.Mesh(new THREE.BoxGeometry(.14, .7, 8), mat(0x543e2a)), 11 + s * 1.5, 1.25, 10.5);

  // ---- gabled Dutch houses (back row) + church tower + windmill ----
  const wallCols = [0x8a5a44, 0x77503e, 0x96684e, 0x6e4a3a, 0x84553f, 0x7d5c46];
  const winMat = new THREE.MeshBasicMaterial({ color: 0xffc46b });
  const winDark = mat(0x232b36, { roughness: .3 });
  function house(x, w, h, col) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, 4), mat(col)); body.position.y = h / 2; body.castShadow = body.receiveShadow = true; g.add(body);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(w * .72, h * .42, 4), mat(0x3d3230, { flatShading: true }));
    roof.position.y = h + h * .2; roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, .62); roof.castShadow = true; g.add(roof);
    const gable = new THREE.Mesh(new THREE.BoxGeometry(w * .34, h * .3, .3), mat(col));
    gable.position.set(0, h + h * .1, 1.95); g.add(gable);
    for (let r = 0; r < Math.floor(h / 1.7); r++) for (let cix = 0; cix < Math.max(2, Math.floor(w / 1.3)); cix++) {
      const lit = rnd() > .55;
      const win = new THREE.Mesh(new THREE.PlaneGeometry(.55, .8), lit ? winMat : winDark);
      win.position.set(-w / 2 + .8 + cix * 1.25, 1.15 + r * 1.7, 2.03); g.add(win);
    }
    const door = new THREE.Mesh(new THREE.PlaneGeometry(.8, 1.6), mat(0x2e2620));
    door.position.set(w * .28, .8, 2.03); g.add(door);
    g.position.set(x, 0, -10.5); ctx.scene.add(g); return g;
  }
  let hx = -27;
  for (let i = 0; i < 13; i++) { const w = 3.4 + rnd() * 1.6, h = 4.6 + rnd() * 3.2; house(hx + w / 2, w, h, wallCols[i % 6]); hx += w + .25; }
  { // church tower left-back
    const t = new THREE.Group();
    const tw = new THREE.Mesh(new THREE.BoxGeometry(3.4, 13, 3.4), mat(0x6e5546)); tw.position.y = 6.5; tw.castShadow = true; t.add(tw);
    const sp = new THREE.Mesh(new THREE.ConeGeometry(2.7, 5.5, 4), mat(0x2f3a3a, { flatShading: true }));
    sp.position.y = 15.6; sp.rotation.y = Math.PI / 4; t.add(sp);
    const clock = new THREE.Mesh(new THREE.CircleGeometry(.85, 24), new THREE.MeshBasicMaterial({ color: 0xf2e3b8 }));
    clock.position.set(0, 10.6, 1.73); t.add(clock);
    const aw = new THREE.Mesh(new THREE.PlaneGeometry(.8, 2.2), winMat); aw.position.set(0, 7.6, 1.73); t.add(aw);
    t.position.set(-16.5, 0, -15); ctx.scene.add(t);
  }
  { // windmill right-back, sails turn slowly
    const wm = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 2.3, 7.5, 8), mat(0x7a6a52, { flatShading: true }));
    body.position.y = 3.75; body.castShadow = true; wm.add(body);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(1.8, 1.8, 8), mat(0x3d3230, { flatShading: true })); cap.position.y = 8.3; wm.add(cap);
    wm.position.set(19, 0, -16); ctx.scene.add(wm);
    var sails = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const arm = new THREE.Group();
      const bar = new THREE.Mesh(new THREE.BoxGeometry(.14, 5.6, .14), mat(0x4a3a28)); bar.position.y = 2.8; arm.add(bar);
      const cloth = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 4.4), mat(0xd8cdb2, { side: THREE.DoubleSide }));
      cloth.position.set(.68, 3.1, 0); arm.add(cloth);
      arm.rotation.z = i * Math.PI / 2; sails.add(arm);
    }
    sails.position.set(19, 7.6, -14.2); ctx.scene.add(sails);
  }
  // street lamps
  const lampGlow = new THREE.MeshBasicMaterial({ color: 0xffd98a, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false });
  const lampHeads = [];
  for (const lx of [-13, -6.5, 0, 6.5, 13]) {
    add(new THREE.Mesh(new THREE.CylinderGeometry(.06, .09, 3.6, 6), mat(0x24262c, { metalness: .5, roughness: .5 })), lx, 1.8, -6.8);
    const head = new THREE.Mesh(new THREE.SphereGeometry(.3, 12, 10), lampGlow.clone());
    add(head, lx, 3.75, -6.8); head.castShadow = false; lampHeads.push(head);
  }
  // bare trees
  for (let i = 0; i < 16; i++) {
    const x = -26 + rnd() * 52, z = rnd() > .5 ? 4.6 : -7.6;
    if (Math.abs(x) < 4) continue;
    const h = 2.2 + rnd() * 1.6, tr = new THREE.Mesh(new THREE.CylinderGeometry(.07, .16, h, 6), mat(0x3a2c20));
    tr.rotation.z = (rnd() - .5) * .25; add(tr, x, h / 2, z);
    for (let b = 0; b < 4; b++) {
      const br = new THREE.Mesh(new THREE.CylinderGeometry(.025, .05, 1.5, 5), mat(0x3a2c20));
      br.position.set(x + (rnd() - .5) * 1.2, h + .5, z); br.rotation.z = .7 + rnd() * .9; br.rotation.y = rnd() * 3;
      ctx.scene.add(br);
    }
  }
  // abandoned patrol gear (packs + helmets) on the dike
  const gear = new THREE.Group();
  for (let i = 0; i < 5; i++) {
    const pack = new THREE.Mesh(new THREE.BoxGeometry(.55, .4, .35), mat(0x5c5a3e));
    pack.position.set(-3.4 + i * 1.5, 1.05, 5.6 + (i % 2) * .7); pack.rotation.y = rnd() * 2; gear.add(pack);
    const helm = new THREE.Mesh(new THREE.SphereGeometry(.26, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x4c5548, { metalness: .3, roughness: .6 }));
    helm.position.set(-2.8 + i * 1.5, .92, 6.4 - (i % 2) * .6); gear.add(helm);
  }
  ctx.scene.add(gear);

  // ---- cast ----
  const hero = R6.make(ctx, MIL.officer_fi);
  const commander = R6.make(ctx, MIL.officer_war);
  const friend = R6.make(ctx, vary('soldier_fi', 31));
  const germans = Array.from({ length: 14 }, (_, i) => R6.make(ctx, vary('soldier_fi', i + 2)));
  const towns = [0, 1, 2, 3].map(i => R6.make(ctx, vary('soldier_fi', i + 41)));

  // Sten gun (hero) + sniper rifle + grenades + flashes + bursts
  function gun(len = 1.0) {
    const g = new THREE.Group(), mm = mat(0x1e2026, { metalness: .65, roughness: .4 });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, len, 8), mm);
    body.rotation.z = Math.PI / 2; g.add(body);
    const mag = new THREE.Mesh(new THREE.BoxGeometry(.09, .34, .06), mm); mag.position.set(.08, -.18, 0); g.add(mag);
    const stock = new THREE.Mesh(new THREE.BoxGeometry(.34, .09, .05), mat(0x4a3220)); stock.position.set(-len / 2 - .12, -.03, 0); g.add(stock);
    ctx.scene.add(g); return g;
  }
  const sten = gun(1.0), rifle = gun(1.55);
  const patch = new THREE.Mesh(new THREE.CircleGeometry(.14, 16), new THREE.MeshBasicMaterial({ color: 0x101014 }));
  ctx.scene.add(patch);
  const grenades = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.11, 10, 8), mat(0x3e4a34)); ctx.scene.add(m); return m; });
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xff8a2a, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false });
  const bursts = [0, 1, 2, 3].map(() => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(.8, 0), flameMat.clone()); ctx.scene.add(m); return m; });
  const smokeMat = new THREE.MeshBasicMaterial({ color: 0x2e2c30, transparent: true, opacity: .4, depthWrite: false });
  const smokes = [0, 1, 2, 3, 4].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.7, 12, 10), smokeMat.clone()); ctx.scene.add(m); return m; });
  const flash = new THREE.Mesh(new THREE.IcosahedronGeometry(.22, 0), flameMat.clone()); ctx.scene.add(flash);
  // giant army shadows on house wall (shot: "entire army")
  const shadowArmy = new THREE.Group();
  for (let i = 0; i < 9; i++) {
    const s = new THREE.Mesh(new THREE.PlaneGeometry(.85, 2.5),
      new THREE.MeshBasicMaterial({ color: 0x0c0e16, transparent: true, opacity: .82 }));
    s.position.set(-7 + i * 1.75, 1.6 + (i % 2) * .35, -8.35); shadowArmy.add(s);
    const hd = new THREE.Mesh(new THREE.CircleGeometry(.34, 14),
      new THREE.MeshBasicMaterial({ color: 0x0c0e16, transparent: true, opacity: .82 }));
    hd.position.set(-7 + i * 1.75, 3.15 + (i % 2) * .35, -8.35); shadowArmy.add(hd);
  }
  ctx.scene.add(shadowArmy);
  // Canadian flag (dawn payoff)
  const flag = new THREE.Group();
  const fc = document.createElement('canvas'); fc.width = 256; fc.height = 128;
  const fg = fc.getContext('2d'); fg.fillStyle = '#fff'; fg.fillRect(0, 0, 256, 128);
  fg.fillStyle = '#d80621'; fg.fillRect(0, 0, 52, 128); fg.fillRect(204, 0, 52, 128);
  fg.beginPath(); fg.moveTo(128, 22); fg.lineTo(140, 52); fg.lineTo(162, 44); fg.lineTo(148, 70); fg.lineTo(166, 78);
  fg.lineTo(136, 88); fg.lineTo(134, 108); fg.lineTo(122, 108); fg.lineTo(120, 88); fg.lineTo(90, 78); fg.lineTo(108, 70);
  fg.lineTo(94, 44); fg.lineTo(116, 52); fg.closePath(); fg.fill();
  const flagTex = new THREE.CanvasTexture(fc); flagTex.colorSpace = THREE.SRGBColorSpace;
  const flagCloth = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.15, 12, 4),
    new THREE.MeshStandardMaterial({ map: flagTex, side: THREE.DoubleSide, roughness: .9 }));
  flagCloth.position.set(1.2, 0, 0); flag.add(flagCloth);
  add(new THREE.Mesh(new THREE.CylinderGeometry(.05, .07, 5.2, 6), mat(0x4a3a28)), 3.4, 2.6, -5.2);
  flag.position.set(3.45, 4.55, -5.2); ctx.scene.add(flag);
  const flagBase = flagCloth.geometry.attributes.position.array.slice();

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
    if (t < L.TLE(1)) { big('93 PRISONERS', 190, 128, '#ffd27a'); big('1 MAN', 345, 150); }
    if (t >= L.T(9) && t < L.TLE(2)) big('HOLLAND · 1944', 310, 92);
    if (t >= L.T(11) && t < L.TLE(3)) { big('LEO MAJOR', 285, 122, '#ffd27a'); big('ONE EYED SCOUT', 425, 74); }
    if (t >= L.T(24) && t < L.TLE(4)) big('MISSING PATROL', 320, 92, '#ffb3a7');
    if (t >= L.T(33) && t < L.TLE(5)) big('TWO GERMANS', 320, 104);
    if (t >= L.T(46) && t < L.TLE(7)) big('WHOLE COMPANY', 310, 100, '#ffd27a');
    if (t >= L.T(51) && t < L.TLE(8)) {
      const n = Math.round(93 * ss(seg(t, L.T(51), L.T(55))));
      big(String(n), 360, 300, '#ffd27a'); big('FOLLOWED ONE MAN', 575, 72);
    }
    if (t >= L.T(61) && t < L.TLE(9)) big('ZWOLLE · NIGHT', 320, 104);
    if (t >= L.T(71) && t < L.TLE(10)) big('HIS FRIEND, KILLED', 320, 84, '#ffb3a7');
    if (t >= L.T(75) && t < L.TLE(11)) big('SIX HOURS', 320, 140, '#ffd27a');
    if (t >= L.T(89) && t < L.TLE(12)) big('AN ENTIRE ARMY?', 320, 96);
    if (t >= L.T(94) && t < L.TLE(13)) big('BY MORNING: GONE', 320, 92);
    if (t >= L.T(101) && t < L.TLE(14)) { big('ZWOLLE FREE', 300, 122, '#ffd27a'); big('BOMBARDMENT CANCELLED', 440, 62); }
    if (t >= L.T(110) && t < L.TLE(15)) big('93 PRISONERS', 320, 118, '#ffd27a');
    if (t >= L.T(113) && t < L.TLE(16)) big('ONE MAN', 340, 150);
    if (t >= L.T(115) && t <= L.DUR) big('ONE CITY', 360, 160, '#ffd27a', ss(seg(t, L.T(115), L.T(115) + .35)), -.04);
  }

  const E = (def, name, t, s) => R6.expr({ ...exOf(def, name, R6.EX), blink: R6.blink(t, s) });
  const heroDef = MIL.officer_fi;
  function handsUp(f, def, x, y, z, t, s, yaw = .15) {
    f.mesh.visible = true;
    let H = R6.stand(f.G, [x, y, z], yaw, t, { seed: s });
    H.hands = { L: { p: V(x - .58, y + 2.18, z + .18), kind: 'open', palm: V(0, 0, 1) },
                R: { p: V(x + .58, y + 2.18, z + .18), kind: 'open', palm: V(0, 0, 1) } };
    H.head = { yaw: 0, pitch: .12, tilt: 0 };
    f.draw({ ...H, E: E(def, 'surprise', t, s) }, { t });
  }
  function heroAim(t, x, y, z, yaw = .35, expr = 'calm') {
    hero.mesh.visible = true;
    let H = R6.stand(hero.G, [x, y, z], yaw, t, { seed: 3 });
    H.lean = .14;
    H.hands = { L: { p: V(x + .55, y + 1.32, z + .38), kind: 'grip' }, R: { p: V(x + .12, y + 1.22, z + .3), kind: 'grip' } };
    H.head = { yaw: .25, pitch: .05, tilt: 0 };
    hero.draw({ ...H, E: E(heroDef, expr, t, 3) }, { t });
    sten.visible = true; sten.position.set(x + .42, y + 1.3, z + .4); sten.rotation.set(0, -.5, .03);
    return [x + .95, y + 1.32, z + .62];
  }
  function lying(f, def, x, y, z, t, s) {
    f.mesh.visible = true;
    let H = R6.stand(f.G, [x, y, z], Math.PI / 2, t, { seed: s });
    H.hipY = .14; H.lean = 1.38; H.roll = .55;
    f.draw({ ...H, E: E(def, 'pain', t, s) }, { t });
  }
  function fireFx(t, on, spots) {
    bursts.forEach((m, i) => {
      const ph = ((t * .6 + i / 4) % 1), sp = spots[i % spots.length];
      m.visible = on && ph < .45;
      m.position.set(sp[0], sp[1], sp[2]);
      const s = .7 + ph * 2.2; m.scale.set(s, s * 1.3, s); m.material.opacity = .9 * (1 - ph * 2);
    });
    smokes.forEach((m, i) => {
      const ph = ((t * .14 + i / 5) % 1), sp = spots[i % spots.length];
      m.visible = on;
      m.position.set(sp[0] + ph * 1.6, sp[1] + .8 + ph * 3.2, sp[2]);
      const s = .7 + ph * 2.2; m.scale.set(s, s * .8, s); m.material.opacity = .36 * (1 - ph);
    });
  }

  // [t0,t1,camA,camB,state,focus]
  const SHOTS = [
    [0, L.TLE(1), [4.6, 2.7, 10.2, -1, 1.5, 0, 48], [4.1, 2.55, 9.4, -1, 1.5, 0, 48], 'dawn', [-1, 1.6, 0]],
    [L.TLE(1), L.TLE(3), [2.7, 2.1, 5.6, .4, 1.45, -1, 46], [2.4, 2.0, 5.0, .4, 1.45, -1, 46], 'moon', [.4, 1.55, -1]],
    [L.TLE(3), L.TLE(4), [5.6, 3.0, 10.4, -1, 1.35, 3, 48], [5.1, 2.85, 9.6, -1, 1.35, 3, 48], 'moon', [-1, 1.45, 3]],
    [L.TLE(4), L.TLE(5), [4.2, 2.6, 9.2, 0, 1.55, 2.5, 48], [3.8, 2.5, 8.5, 0, 1.55, 2.5, 48], 'moon', [0, 1.65, 2.5]],
    [L.TLE(5), L.TLE(7), [5.9, 3.4, 11.2, .4, 1.6, -1, 48], [5.4, 3.25, 10.4, .4, 1.6, -1, 48], 'moon', [.4, 1.7, -1]],
    [L.TLE(7), L.TLE(8), [6.4, 3.7, 12.2, -1.6, 1.6, 1, 48], [5.9, 3.55, 11.4, -1.6, 1.6, 1, 48], 'dawn', [-1.6, 1.7, 1]],
    [L.TLE(8), L.TLE(10), [4.4, 2.7, 9.2, -.5, 1.4, -2, 48], [4.0, 2.6, 8.5, -.5, 1.4, -2, 48], 'moon', [-.5, 1.5, -2]],
    [L.TLE(10), L.TLE(11), [5.5, 3.3, 11.4, 0, 1.8, -2.5, 48], [5.0, 3.15, 10.6, 0, 1.8, -2.5, 48], 'moon', [0, 1.9, -2.5]],
    [L.TLE(11), L.TLE(12), [5.2, 3.1, 10.6, 0, 1.9, -3.5, 48], [4.7, 3.0, 9.9, 0, 1.9, -3.5, 48], 'moon', [0, 2.0, -3.5]],
    [L.TLE(12), L.TLE(14), [6.6, 3.9, 12.6, .8, 1.9, -2, 48], [6.0, 3.7, 11.7, .8, 1.9, -2, 48], 'dawn', [.8, 2.0, -2]],
    [L.TLE(14), L.DUR, [3.7, 2.5, 8.4, .3, 1.7, -2, 46], [3.3, 2.4, 7.7, .3, 1.7, -2, 46], 'dawn', [.3, 1.8, -2]],
  ];
  const shotAt = t => { let s = SHOTS[0]; for (const q of SHOTS) if (t >= q[0]) s = q; return s; };
  const camAt = t => { const s = shotAt(t), u = ss(seg(t, s[0], s[1])); return s[2].map((a, i) => lerp(a, s[3][i], u)); };

  let curState = '';
  function update(ts, tc) {
    const t = tc, s = shotAt(t), idx = SHOTS.indexOf(s);
    place(ctx, camAt(ts));
    if (s[4] !== curState) { ctx.setState(s[4], false, true); curState = s[4]; ctx.setShadow({ cx: 0, cz: -2, half: 32, dist: 110 }); }
    overlay(t);
    sails.rotation.z = t * .25;
    { // flag wave
      const pos = flagCloth.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = flagBase[i * 3];
        pos.setZ(i, Math.sin(t * 5 + x * 2.4) * .1 * (x + 1.15) / 2.3);
      }
      pos.needsUpdate = true;
    }
    const dawnish = s[4] === 'dawn';
    lampHeads.forEach(h => h.material.opacity = dawnish ? .35 : .9);
    hero.mesh.visible = commander.mesh.visible = friend.mesh.visible = false;
    for (const p of [...germans, ...towns]) p.mesh.visible = false;
    sten.visible = rifle.visible = patch.visible = flash.visible = false;
    grenades.forEach(g => g.visible = false);
    shadowArmy.visible = idx === 8;
    flag.visible = idx >= 9;
    gear.visible = idx === 2 || idx === 3;
    fireFx(t, false, [[0, 1, -4]]);

    if (idx === 0) { // hook: prisoner column, hands up, hero at the front
      const u = ss(seg(t, 0, L.TLE(1)));
      heroAim(t, -3.6 + u * 1.2, 0, 1.6, .5);
      germans.forEach((f, i) => {
        const col = i % 3, row = Math.floor(i / 3);
        handsUp(f, vary('soldier_fi', i + 2), -1.2 + col * 1.7 + row * .55 + u * 1.2, 0, .2 - row * 1.55, t, i + 2, .2);
      });
    } else if (idx === 1) { // Holland 1944 / Leo Major, one eyed scout: closeup, rifle, eyepatch
      hero.mesh.visible = true;
      let H = R6.stand(hero.G, [.4, 0, -1], .18, t, { seed: 3 });
      H.hands = { L: { p: V(-.05, 1.05, -.55), kind: 'grip' }, R: { p: V(.85, .92, -.55), kind: 'grip' } };
      H.head = { yaw: .3, pitch: .02, tilt: 0 };
      hero.draw({ ...H, E: E(heroDef, 'calm', t, 3) }, { t });
      rifle.visible = true; rifle.position.set(.4, 1.0, -.5); rifle.rotation.set(0, -.25, -.12);
      patch.visible = t >= L.T(15); patch.position.set(.62, 1.78, -.62);
    } else if (idx === 2) { // sent to find missing patrol: walks alone past abandoned gear
      const u = ss(seg(t, L.T(20), L.TLE(4)));
      const path = q => V(-6 + q * 1.05, .85, 5.9 - q * .12);
      let H = R6.walk(hero.G, path, u * 9.5, { stride: .95, lean: .22 });
      hero.mesh.visible = true; hero.draw({ ...H, E: E(heroDef, 'calm', t, 3) }, { t });
      sten.visible = true; sten.position.set(-6 + u * 9.5 * 1.05 + .3, 1.95, 5.9 - u * 9.5 * .12 + .3); sten.rotation.set(0, -.6, -.5);
    } else if (idx === 3) { // captured two Germans on a dike
      heroAim(t, -2.3, .85, 4.6, .55);
      handsUp(germans[0], vary('soldier_fi', 2), .6, .9, 5.6, t, 2, -.3);
      handsUp(germans[1], vary('soldier_fi', 3), 2.2, .9, 5.0, t, 3, -.3);
    } else if (idx === 4) { // marched to commander; whole company surrenders
      const u = ss(seg(t, L.T(39), L.T(45)));
      heroAim(t, -4.6 + u * 1.4, 0, -.4, .5);
      handsUp(germans[0], vary('soldier_fi', 2), -2.2 + u * 1.4, 0, -1.2, t, 2, .3);
      handsUp(germans[1], vary('soldier_fi', 3), -.9 + u * 1.4, 0, -1.9, t, 3, .3);
      commander.mesh.visible = true;
      const surr = ss(seg(t, L.T(47), L.T(50)));
      let H = R6.stand(commander.G, [2.6, 0, -2.6], -.35, t, { seed: 8 });
      H.hands = { L: { p: V(2.2, lerp(.85, 2.05, surr), -2.45), kind: 'open', palm: V(0, 0, 1) },
                  R: { p: V(3.0, lerp(.85, 2.05, surr), -2.45), kind: 'open', palm: V(0, 0, 1) } };
      commander.draw({ ...H, E: E(MIL.officer_war, surr > .4 ? 'surprise' : 'calm', t, 8) }, { t });
      germans.slice(2).forEach((f, i) => {
        if (t < L.T(47) + i * .12) return;
        const col = i % 4, row = Math.floor(i / 4);
        handsUp(f, vary('soldier_fi', i + 4), 4.6 + col * 1.6, 0, -1.4 - row * 1.7, t, i + 4, .1);
      });
    } else if (idx === 5) { // 93 followed one man home: long column at dawn
      const u = ss(seg(t, L.T(51), L.TLE(8)));
      heroAim(t, -5.2 + u * 2.2, 0, 2.2, .55);
      germans.forEach((f, i) => {
        const col = i % 3, row = Math.floor(i / 3);
        handsUp(f, vary('soldier_fi', i + 2), -2.6 + col * 1.65 + row * .7 + u * 2.2, 0, 1.5 - row * 1.6, t, i + 2, .25);
      });
    } else if (idx === 6) { // entered Zwolle alone; friend killed beside him
      const u = ss(seg(t, L.T(58), L.T(66)));
      if (t < L.T(66)) {
        const path = q => V(-4.5 + q * 1.0, 0, -1.6 - q * .1);
        let H = R6.walk(hero.G, path, u * 4.6, { stride: .95, lean: .3 });
        hero.mesh.visible = true; hero.draw({ ...H, E: E(heroDef, 'calm', t, 3) }, { t });
        sten.visible = true; sten.position.set(-4.5 + u * 4.6 + .35, 1.15, -1.6 - u * .46 + .3); sten.rotation.set(0, -.55, -.35);
      } else {
        hero.mesh.visible = true;
        let H = R6.kneel(hero.G, [.1, 0, -2.1], .8, 1, 'R'); H.lean = .55;
        H.hands = { L: { p: V(.75, .5, -2.5), kind: 'open' }, R: { p: V(.45, .35, -2.75), kind: 'open' } };
        H.head = { yaw: .4, pitch: .4, tilt: 0 };
        hero.draw({ ...H, E: E(heroDef, 'pain', t, 3) }, { t });
        sten.visible = true; sten.position.set(-.7, .16, -1.6); sten.rotation.set(0, -.7, .05);
      }
      lying(friend, vary('soldier_fi', 31), 1.5, .02, -2.7, t, 31);
    } else if (idx === 7) { // six hours: firing + grenades through the streets
      const muzzle = heroAim(t, -1.6, 0, -1.4, .6, 'surprise');
      const firing = (t * 2.4) % 1 < .3;
      flash.visible = firing; flash.position.set(...muzzle);
      flash.scale.setScalar(firing ? 1 + ((t * 7) % 1) : .01);
      grenades.forEach((g, i) => {
        const ph = ((t - L.T(79)) / 1.15 + i / 3) % 1;
        g.visible = t >= L.T(79) && ph >= 0;
        g.position.set(lerp(-1.1, 3.5 + i * 2.6, ph), 1.5 + Math.sin(ph * Math.PI) * 2.6, lerp(-1.2, -5.2, ph));
      });
      fireFx(t, t >= L.T(78), [[4.2, .8, -5.4], [7.4, .8, -4.6], [-5.8, .8, -5.6], [1.2, .8, -6.2]]);
      germans.slice(0, 5).forEach((f, i) => {
        const u = ss(seg(t, L.T(78) + i * .3, L.TLE(11)));
        f.mesh.visible = true;
        const path = q => V(3 + i * 1.7 + q * 1.05, 0, -4.4 - (i % 2) * 1.3 + q * .15);
        let H = R6.walk(f.G, path, u * 4.5, { stride: 1.05, lean: .42 });
        f.draw({ ...H, E: E(vary('soldier_fi', i + 2), 'surprise', t, i + 2) }, { t });
      });
    } else if (idx === 8) { // Germans thought an entire army was attacking
      heroAim(t, -4.4, 0, -.8, .6);
      const firing = (t * 2.4) % 1 < .3;
      flash.visible = firing; flash.position.set(-3.45, 1.32, -.18);
      germans.slice(0, 6).forEach((f, i) => {
        f.mesh.visible = true;
        let H = R6.stand(f.G, [-1.5 + i * 1.9, 0, -4.6 - (i % 2) * 1.2], Math.PI + .2, t, { seed: i + 2 });
        H.lean = -.12; // recoiling from the giant shadows
        H.hands = { L: { p: V(-1.9 + i * 1.9, 1.9, -4.2 - (i % 2) * 1.2), kind: 'open', palm: V(0, 0, -1) },
                    R: { p: V(-1.1 + i * 1.9, 1.9, -4.2 - (i % 2) * 1.2), kind: 'open', palm: V(0, 0, -1) } };
        H.head = { yaw: 0, pitch: -.35, tilt: 0 };
        f.draw({ ...H, E: E(vary('soldier_fi', i + 2), 'surprise', t, i + 2) }, { t });
      });
      fireFx(t, true, [[5.8, .8, -5.8], [-6.4, .8, -5.2]]);
    } else if (idx === 9) { // by morning garrison fled; Zwolle free, bombardment cancelled
      germans.slice(0, 7).forEach((f, i) => {
        const u = ss(seg(t, L.T(93) + i * .15, L.T(101)));
        f.mesh.visible = true;
        const path = q => V(2 + i * 1.15 + q * .95, 0, -2.2 - (i % 3) * 1.2 + q * .55);
        let H = R6.walk(f.G, path, u * 8.5, { stride: 1.1, lean: .45 });
        f.draw({ ...H, E: E(vary('soldier_fi', i + 2), 'surprise', t, i + 2) }, { t });
      });
      hero.mesh.visible = true;
      let H = R6.stand(hero.G, [-1.6, 0, -2.2], .25, t, { seed: 3 });
      if (t >= L.T(104)) H = A.over(H, A.armsUp(ss(seg(t, L.T(104), L.T(107))) * .55));
      H.head = { yaw: .2, pitch: -.1, tilt: 0 };
      hero.draw({ ...H, E: E(heroDef, 'smile', t, 3) }, { t });
      sten.visible = true; sten.position.set(-.9, .16, -1.7); sten.rotation.set(0, -.6, .05);
      towns.forEach((f, i) => {
        if (t < L.T(101) + i * .35) return;
        f.mesh.visible = true;
        let H2 = R6.stand(f.G, [-5.4 + i * 1.8, 0, -5.6], .15, t, { seed: i + 41 });
        H2 = A.over(H2, A.armsUp(.7 + Math.sin(t * 6 + i) * .18));
        f.draw({ ...H2, E: E(vary('soldier_fi', i + 41), 'smile', t, i + 41) }, { t });
      });
    } else if (idx === 10) { // 93 prisoners / one man / one city
      hero.mesh.visible = true;
      let H = R6.stand(hero.G, [.3, 0, -2.1], .14, t, { seed: 3 });
      const up = ss(seg(t, L.T(115), L.T(116)));
      if (up > 0) H = A.over(H, A.armsUp(up * .4));
      H.head = { yaw: .15, pitch: -.08, tilt: 0 };
      hero.draw({ ...H, E: E(heroDef, 'smile', t, 3) }, { t });
      patch.visible = true; patch.position.set(.52, 1.78, -1.68);
      sten.visible = true; sten.position.set(1.15, .16, -1.6); sten.rotation.set(0, -.6, .05);
      germans.slice(0, 8).forEach((f, i) => {
        const col = i % 4, row = Math.floor(i / 4);
        handsUp(f, vary('soldier_fi', i + 2), -5.6 + col * 1.55, 0, -5.4 - row * 1.6, t, i + 2, .1);
      });
      towns.forEach((f, i) => {
        f.mesh.visible = true;
        let H2 = R6.stand(f.G, [3.4 + i * 1.7, 0, -5.8], .12, t, { seed: i + 41 });
        H2 = A.over(H2, A.armsUp(.65 + Math.sin(t * 6 + i * 2) * .15));
        f.draw({ ...H2, E: E(vary('soldier_fi', i + 41), 'smile', t, i + 41) }, { t });
      });
    }
    ctx.setFocus(V(...s[5]), { range: 3, max: 4 });
  }

  return {
    dur: L.DUR, camAt, update,
    cuts: SHOTS.slice(1).map(s => ({ t: s[0], why: 'new sentence moment' })),
    noDof: [], mbMin: () => 2,
  };
}
