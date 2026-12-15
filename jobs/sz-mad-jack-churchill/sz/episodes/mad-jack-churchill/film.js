// Mad Jack Churchill — 42 Prisoners. 1 Sword. One moment per sentence,
// acted literally, keyed to word indices (Helio VO, forced alignment).
// Custom LIGHT set: night town street (houses/lamps) + toggled shore boat,
// camp fence/tunnel, Alps + jeep. Geometry kept Leo-Major-light for GH render.
import * as THREE from 'three';
import * as L from './core/layout.js';
import { place, seg, ss } from './core/cam.js';
import * as R6 from './cast/figure.js';
import * as A from './cast/acting.js';
import { CAST_MILITARY as MIL, vary, exOf } from './cast/costumes_military.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const lerp = (a, b, u) => a + (b - a) * u;
let seed = 23; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

export async function build(ctx) {
  const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .95, ...o });
  const add = (m, x = 0, y = 0, z = 0, parent = ctx.scene) => { m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; };
  const box = (w, h, d, c, o) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c, o));
  const cyl = (r1, r2, h, c, segN = 8, o) => new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, segN), mat(c, o));

  // ---- ground + street ----
  const ground = add(new THREE.Mesh(new THREE.PlaneGeometry(170, 100), mat(0x46543a)), 0, 0, 6);
  ground.rotation.x = -Math.PI / 2; ground.castShadow = false;
  const street = add(new THREE.Mesh(new THREE.PlaneGeometry(90, 13), mat(0x5d564c)), 0, .05, -1.5);
  street.rotation.x = -Math.PI / 2; street.castShadow = false;
  for (let i = 0; i < 60; i++) {
    const c = new THREE.Mesh(new THREE.CircleGeometry(.16 + rnd() * .4, 10), mat(rnd() > .6 ? 0x3d4c5c : 0x6d6457, { roughness: .4 }));
    c.rotation.x = -Math.PI / 2; add(c, -26 + rnd() * 52, .08, -7 + rnd() * 11); c.castShadow = false;
  }

  // ---- town (back row houses + lamps), toggled ----
  const town = new THREE.Group(); ctx.scene.add(town);
  const wallCols = [0x8a5a44, 0x77503e, 0x96684e, 0x6e4a3a, 0x84553f, 0x7d5c46];
  const winMat = new THREE.MeshBasicMaterial({ color: 0xffc46b });
  const winDark = mat(0x232b36, { roughness: .3 });
  function house(x, w, h, col) {
    const g = new THREE.Group();
    const body = box(w, h, 4, col); body.position.y = h / 2; body.castShadow = body.receiveShadow = true; g.add(body);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(w * .72, h * .42, 4), mat(0x3d3230, { flatShading: true }));
    roof.position.y = h + h * .2; roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, .62); roof.castShadow = true; g.add(roof);
    for (let r = 0; r < Math.floor(h / 1.7); r++) for (let cix = 0; cix < Math.max(2, Math.floor(w / 1.3)); cix++) {
      const win = new THREE.Mesh(new THREE.PlaneGeometry(.55, .8), rnd() > .55 ? winMat : winDark);
      win.position.set(-w / 2 + .8 + cix * 1.25, 1.15 + r * 1.7, 2.03); g.add(win);
    }
    const door = new THREE.Mesh(new THREE.PlaneGeometry(.8, 1.6), mat(0x2e2620));
    door.position.set(w * .28, .8, 2.03); g.add(door);
    g.position.set(x, 0, -10.5); town.add(g); return g;
  }
  let hx = -27;
  for (let i = 0; i < 13; i++) { const w = 3.4 + rnd() * 1.6, h = 4.6 + rnd() * 3.2; house(hx + w / 2, w, h, wallCols[i % 6]); hx += w + .25; }
  const lampGlow = new THREE.MeshBasicMaterial({ color: 0xffd98a, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false });
  const lampHeads = [];
  for (const lx of [-13, -6.5, 0, 6.5, 13]) {
    add(cyl(.06, .09, 3.6, 0x24262c, 6, { metalness: .5, roughness: .5 }), lx, 1.8, -6.8, town);
    const head = new THREE.Mesh(new THREE.SphereGeometry(.3, 12, 10), lampGlow.clone());
    add(head, lx, 3.75, -6.8, town); head.castShadow = false; lampHeads.push(head);
  }
  for (let i = 0; i < 10; i++) { // bare trees
    const x = -24 + rnd() * 48, z = rnd() > .5 ? 4.6 : -7.6;
    if (Math.abs(x) < 5) continue;
    const h = 2.2 + rnd() * 1.6, tr = cyl(.07, .16, h, 0x3a2c20, 6);
    tr.rotation.z = (rnd() - .5) * .25; add(tr, x, h / 2, z, town);
  }

  // ---- shore + landing craft (Norway) ----
  const shore = new THREE.Group(); ctx.scene.add(shore);
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(170, 22), mat(0x27455e, { roughness: .25, metalness: .35 }));
  sea.rotation.x = -Math.PI / 2; add(sea, 0, .06, -15, shore); sea.castShadow = false;
  const sand = new THREE.Mesh(new THREE.PlaneGeometry(170, 7), mat(0x8a7a5c));
  sand.rotation.x = -Math.PI / 2; add(sand, 0, .07, 0, shore); sand.castShadow = false;
  const boat = new THREE.Group(); shore.add(boat);
  { const hull = box(3.4, 1.5, 7.5, 0x4c5548, { metalness: .3, roughness: .6 }); hull.position.y = .75; boat.add(hull);
    const bow = box(3.4, 1.7, .25, 0x3e463c, { metalness: .3 }); bow.position.set(0, .8, 3.85); bow.rotation.x = .35; boat.add(bow);
    const ramp = box(2.6, .14, 3.2, 0x5c6658, { metalness: .3 }); ramp.position.set(0, .28, 5.6); ramp.rotation.x = .16; boat.add(ramp);
    for (const s of [1, -1]) { const rail = box(.14, .5, 7.5, 0x3e463c); rail.position.set(s * 1.65, 1.7, 0); boat.add(rail); }
    boat.position.set(-4.2, 0, -6.2); boat.rotation.y = .35; }
  for (let i = 0; i < 8; i++) { // shore rocks
    const r = new THREE.Mesh(new THREE.IcosahedronGeometry(.35 + rnd() * .5, 0), mat(0x5a5e66, { flatShading: true }));
    add(r, -14 + rnd() * 28, .25, -2.5 + rnd() * 3, shore);
  }

  // ---- camp: fence, watchtower, tunnel mound ----
  const camp = new THREE.Group(); ctx.scene.add(camp);
  for (let i = 0; i < 13; i++) add(cyl(.06, .08, 3.4, 0x4a3a28, 6), -15 + i * 2.5, 1.7, -8, camp);
  for (const wy of [.7, 1.5, 2.3, 3.1]) { const wire = box(31, .035, .035, 0x9aa0a8, { metalness: .6, roughness: .4 }); add(wire, 0, wy, -8, camp); }
  { const tw = new THREE.Group(); camp.add(tw);
    for (const [lx, lz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const leg = cyl(.09, .12, 6, 0x4a3a28, 6); leg.position.set(lx * .8, 3, lz * .8); leg.rotation.z = -lx * .1; tw.add(leg); }
    const cab = box(2.6, 1.9, 2.6, 0x6b5138); cab.position.y = 6.6; tw.add(cab);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(2.0, .7), winMat); win.position.set(0, 6.9, 1.32); tw.add(win);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.3, 1.2, 4), mat(0x3d3230, { flatShading: true }));
    roof.position.y = 8.1; roof.rotation.y = Math.PI / 4; tw.add(roof);
    tw.position.set(6.8, 0, -9.5); }
  const hut = box(7, 2.8, 3.5, 0x5c4a38); add(hut, -8, 1.4, -11, camp);
  const hutRoof = box(7.6, .25, 4.1, 0x3d3230); add(hutRoof, -8, 2.95, -11, camp);
  // tunnel cross-section: earth bank in foreground with dark bore
  const bank = box(15, 1.1, 2.6, 0x5a4632, { flatShading: true }); add(bank, 0, .3, 1.1, camp);
  const bore = new THREE.Mesh(new THREE.CircleGeometry(.62, 18), new THREE.MeshBasicMaterial({ color: 0x0a0806 }));
  bore.position.set(-4.6, .62, 2.42); camp.add(bore);
  const bore2 = bore.clone(); bore2.position.set(4.6, .62, 2.42); camp.add(bore2);
  for (let i = 0; i < 12; i++) { const clod = new THREE.Mesh(new THREE.IcosahedronGeometry(.16 + rnd() * .22, 0), mat(0x6b543a, { flatShading: true }));
    add(clod, -7 + rnd() * 14, 1.25, .9 + rnd() * .6, camp); }

  // ---- Alps + jeep + US flag ----
  const alps = new THREE.Group(); ctx.scene.add(alps);
  const snowGround = new THREE.Mesh(new THREE.PlaneGeometry(170, 60), mat(0xdfe6ee));
  snowGround.rotation.x = -Math.PI / 2; add(snowGround, 0, .09, -2, alps); snowGround.castShadow = false;
  [[-19, 10, -24], [-9, 13, -27], [1, 11, -25], [11, 14, -28], [20, 10, -24]].forEach(([x, h, z]) => {
    const peak = new THREE.Mesh(new THREE.ConeGeometry(h * .62, h, 6), mat(0x7d8aa0, { flatShading: true }));
    add(peak, x, h / 2, z, alps);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(h * .3, h * .48, 6), mat(0xf4f7fb, { flatShading: true }));
    add(cap, x, h * .76, z, alps);
  });
  for (let i = 0; i < 12; i++) { // pines
    const x = -22 + rnd() * 44; if (Math.abs(x) < 4) continue;
    const h = 1.6 + rnd() * 1.4;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(.7, h, 7), mat(0x2e4a34, { flatShading: true }));
    add(cone, x, h / 2 + .4, -6.5 - rnd() * 3, alps);
    add(cyl(.06, .09, .7, 0x3a2c20, 5), x, .35, cone.position.z, alps);
  }
  const jeep = new THREE.Group(); ctx.scene.add(jeep);
  { const body = box(3.3, .75, 1.7, 0x4c5a3a, { metalness: .25, roughness: .6 }); body.position.y = .85; jeep.add(body);
    const hood = box(1.1, .4, 1.6, 0x55663f); hood.position.set(1.55, 1.05, 0); jeep.add(hood);
    const shield = box(.08, .75, 1.55, 0x9fc4d8, { roughness: .2, metalness: .3 }); shield.position.set(.85, 1.6, 0); shield.rotation.z = -.18; jeep.add(shield);
    for (const [wx, wz] of [[-1.15, .85], [1.25, .85], [-1.15, -.85], [1.25, -.85]]) {
      const wheel = cyl(.42, .42, .28, 0x1c1e22, 14); wheel.rotation.x = Math.PI / 2; wheel.position.set(wx, .42, wz); jeep.add(wheel);
    }
    const star = new THREE.Mesh(new THREE.CircleGeometry(.34, 5), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    star.position.set(-.4, .9, .87); jeep.add(star);
    jeep.position.set(4.1, 0, -2.7); jeep.rotation.y = -.5; }
  const usFlag = new THREE.Group(); ctx.scene.add(usFlag);
  { const fc = document.createElement('canvas'); fc.width = 256; fc.height = 136;
    const fg = fc.getContext('2d');
    for (let i = 0; i < 13; i++) { fg.fillStyle = i % 2 ? '#fff' : '#b22234'; fg.fillRect(0, i * 136 / 13, 256, 136 / 13 + 1); }
    fg.fillStyle = '#3c3b6e'; fg.fillRect(0, 0, 104, 73);
    fg.fillStyle = '#fff'; for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) { fg.beginPath(); fg.arc(10 + c * 17, 9 + r * 14, 3.4, 0, 7); fg.fill(); }
    const tex = new THREE.CanvasTexture(fc); tex.colorSpace = THREE.SRGBColorSpace;
    const cloth = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.16, 10, 4),
      new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: .9 }));
    cloth.position.set(1.15, 0, 0); usFlag.add(cloth); usFlag.userData.cloth = cloth;
    usFlag.userData.base = cloth.geometry.attributes.position.array.slice();
    add(cyl(.045, .06, 4.6, 0x4a3a28, 6), 2.4, 2.3, -4.9);
    usFlag.position.set(2.45, 3.9, -4.9); }

  // ---- cast ----
  const hero = R6.make(ctx, MIL.officer_fi);
  const corporal = R6.make(ctx, vary('soldier_fi', 7));
  const germans = Array.from({ length: 14 }, (_, i) => R6.make(ctx, vary('soldier_fi', i + 2)));
  const americans = [0, 1].map(i => R6.make(ctx, vary('soldier_fi', i + 51)));

  // ---- hero props: broadsword, bagpipes, longbow ----
  function makeSword() {
    const g = new THREE.Group();
    const steel = mat(0xd7dde6, { metalness: .85, roughness: .25 });
    const blade = new THREE.Mesh(new THREE.BoxGeometry(.13, 1.35, .035), steel); blade.position.y = .95; g.add(blade);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(.09, .3, 4), steel);
    tip.position.y = 1.77; tip.scale.z = .3; tip.rotation.y = Math.PI / 4; g.add(tip);
    const guard = new THREE.Mesh(new THREE.BoxGeometry(.42, .07, .09), mat(0xc9a24a, { metalness: .7, roughness: .35 }));
    guard.position.y = .26; g.add(guard);
    const grip = cyl(.045, .045, .3, 0x3a2618, 8); grip.position.y = .08; g.add(grip);
    const pommel = new THREE.Mesh(new THREE.SphereGeometry(.08, 10, 8), mat(0xc9a24a, { metalness: .7, roughness: .35 }));
    pommel.position.y = -.1; g.add(pommel);
    ctx.scene.add(g); return g;
  }
  const sword = makeSword(), swordGround = makeSword();
  const pipes = new THREE.Group(); ctx.scene.add(pipes);
  { const bag = new THREE.Mesh(new THREE.SphereGeometry(.34, 14, 10), mat(0x8a2a30, { roughness: .8 }));
    bag.scale.set(1.25, .85, .7); pipes.add(bag);
    for (let i = 0; i < 3; i++) { const p = cyl(.035, .05, .95, 0x2a1c12, 7);
      p.position.set(-.28 + i * .26, .62, 0); p.rotation.z = -.22 + i * .2; pipes.add(p);
      const ferrule = cyl(.055, .055, .12, 0xc9a24a, 7); ferrule.position.set(-.28 + i * .26 + Math.sin(-.22 + i * .2) * -.4, 1.02, 0); pipes.add(ferrule); }
    const chanter = cyl(.03, .055, .62, 0x2a1c12, 7); chanter.position.set(.48, -.28, .1); chanter.rotation.z = .5; pipes.add(chanter);
    const blow = cyl(.028, .028, .55, 0x2a1c12, 7); blow.position.set(-.42, .3, .08); blow.rotation.z = 1.0; pipes.add(blow); }
  const bow = new THREE.Group(); ctx.scene.add(bow);
  { const arc = new THREE.Mesh(new THREE.TorusGeometry(.95, .04, 6, 22, Math.PI * 1.05), mat(0x6b4a2a, { roughness: .7 }));
    arc.rotation.z = Math.PI * .97; bow.add(arc);
    const string = cyl(.008, .008, 1.86, 0xe8e2d2, 4); string.position.x = -.13; bow.add(string);
    for (let i = 0; i < 3; i++) { const arrow = cyl(.014, .014, 1.1, 0x8a6a42, 5);
      arrow.position.set(-.3 + i * .09, -.1, -.06); arrow.rotation.z = .12; bow.add(arrow); } }
  // mortar prop
  const mortar = new THREE.Group(); ctx.scene.add(mortar);
  { const tube = cyl(.11, .13, 1.35, 0x3e463c, 10, { metalness: .5, roughness: .45 });
    tube.rotation.z = .7; tube.position.y = .62; mortar.add(tube);
    const plate = cyl(.34, .38, .08, 0x333a30, 12); plate.position.set(-.42, .05, 0); mortar.add(plate);
    for (const s of [1, -1]) { const leg = cyl(.03, .03, .95, 0x2c332a, 6);
      leg.position.set(.28, .38, s * .3); leg.rotation.x = s * .55; leg.rotation.z = -.35; mortar.add(leg); }
    const shell = cyl(.07, .02, .42, 0x5c6658, 8); shell.position.set(.75, .22, .35); shell.rotation.z = .4; mortar.add(shell); }
  const grenades = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.11, 10, 8), mat(0x3e4a34)); ctx.scene.add(m); return m; });
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xff8a2a, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false });
  const bursts = [0, 1, 2, 3].map(() => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(.8, 0), flameMat.clone()); ctx.scene.add(m); return m; });
  const smokeMat = new THREE.MeshBasicMaterial({ color: 0x2e2c30, transparent: true, opacity: .4, depthWrite: false });
  const smokes = [0, 1, 2, 3, 4].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.7, 12, 10), smokeMat.clone()); ctx.scene.add(m); return m; });

  // ---- overlay ----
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
    if (t < L.TLE(2)) { big('42 PRISONERS', 190, 102, '#ffd27a'); big('1 SWORD', 345, 150); }
    if (t >= L.T(14) && t < L.T(17)) big('JACK CHURCHILL', 300, 86, '#ffd27a');
    if (t >= L.T(17) && t < L.TLE(4)) { big('MAD JACK', 300, 150, '#ffd27a'); }
    if (t >= L.T(33) && t < L.TLE(5)) big('SWORD · BOW · BAGPIPES', 300, 62);
    if (t >= L.T(39) && t < L.TLE(6)) big('NORWAY · 1941', 300, 104);
    if (t >= L.T(60) && t < L.TLE(7)) { big('“IMPROPERLY', 270, 104, '#ffd27a'); big('DRESSED”', 400, 104, '#ffd27a'); }
    if (t >= L.T(67) && t < L.TLE(8)) big('ITALY · 1943', 300, 112);
    if (t >= L.T(83) && t < L.TLE(10)) big('POST BY POST', 300, 94);
    if (t >= L.T(89) && t < L.TLE(11)) {
      const n = Math.round(42 * ss(seg(t, L.T(92), L.T(96))));
      big(String(n), 350, 300, '#ffd27a'); big('PRISONERS MARCH OUT', 570, 70);
    }
    if (t >= L.T(102) && t < L.TLE(12)) big('BACK FOR HIS SWORD', 300, 78, '#ffd27a');
    if (t >= L.T(116) && t < L.TLE(13)) big('CAPTURED', 300, 130, '#ffb3a7');
    if (t >= L.T(124) && t < L.T(129)) big('SACHSENHAUSEN', 300, 80);
    if (t >= L.T(129) && t < L.TLE(14)) big('RECAPTURED', 300, 122, '#ffb3a7');
    if (t >= L.T(139) && t < L.TLE(15)) big('ACROSS THE ALPS', 300, 90);
    if (t >= L.T(146) && t < L.T(149)) big('42 PRISONERS', 310, 102, '#ffd27a');
    if (t >= L.T(149) && t < L.T(151)) big('ONE SWORD', 330, 140);
    if (t >= L.T(151) && t <= L.DUR) big('MAD JACK', 350, 165, '#ffd27a', ss(seg(t, L.T(151), L.T(151) + .35)), -.04);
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
  // hero standing, sword in right hand; raise 0=point down-ish, 1=raised high
  function heroSword(t, x, y, z, yaw = .3, raise = 1, expr = 'calm') {
    hero.mesh.visible = true;
    const hx = x + .62, hy = y + lerp(1.05, 2.05, raise), hz = z + .3;
    let H = R6.stand(hero.G, [x, y, z], yaw, t, { seed: 3 });
    H.lean = .08;
    H.hands = { L: { p: V(x - .5, y + .95, z + .22), kind: 'open' }, R: { p: V(hx, hy, hz), kind: 'grip' } };
    H.head = { yaw: .2, pitch: lerp(.05, -.12, raise), tilt: 0 };
    hero.draw({ ...H, E: E(heroDef, expr, t, 3) }, { t });
    sword.visible = true;
    sword.position.set(hx, hy - .05, hz);
    sword.rotation.set(-.12, 0, lerp(.9, -.28, raise));
  }
  function lying(f, def, x, y, z, t, s, expr = 'pain') {
    f.mesh.visible = true;
    let H = R6.stand(f.G, [x, y, z], Math.PI / 2, t, { seed: s });
    H.hipY = .14; H.lean = 1.38; H.roll = .55;
    f.draw({ ...H, E: E(def, expr, t, s) }, { t });
  }
  function fireFx(t, on, spots) {
    bursts.forEach((m, i) => {
      const ph = ((t * .6 + i / 4) % 1), sp = spots[i % spots.length];
      m.visible = on && ph < .45;
      m.position.set(sp[0], sp[1], sp[2]);
      const s = .3 + ph * .8; m.scale.set(s, s * 1.3, s); m.material.opacity = .85 * (1 - ph * 2);
    });
    smokes.forEach((m, i) => {
      const ph = ((t * .14 + i / 5) % 1), sp = spots[i % spots.length];
      m.visible = on;
      m.position.set(sp[0] + ph * 1.6, sp[1] + .8 + ph * 3.2, sp[2]);
      const s = .7 + ph * 2.2; m.scale.set(s, s * .8, s); m.material.opacity = .36 * (1 - ph);
    });
  }
  function column(t, u, x0, z0, n = 14) {
    germans.slice(0, n).forEach((f, i) => {
      const col = i % 3, row = Math.floor(i / 3);
      handsUp(f, vary('soldier_fi', i + 2), x0 + col * 1.65 + row * .6 + u * 1.4, 0, z0 - row * 1.55, t, i + 2, .2);
    });
  }

  // [t0,t1,camA,camB,state,focus]
  const SHOTS = [
    [0, L.TLE(2), [4.2, 2.7, 10.2, -1.2, 1.5, 0, 48], [3.8, 2.55, 9.5, -1.2, 1.5, 0, 48], 'dawn', [-1.2, 1.6, 0]],
    [L.TLE(2), L.TLE(4), [2.6, 2.1, 5.8, .2, 1.5, -1, 46], [2.3, 2.0, 5.2, .2, 1.5, -1, 46], 'dawn', [.2, 1.6, -1]],
    [L.TLE(4), L.TLE(5), [3.1, 2.3, 6.6, 0, 1.5, -1, 46], [2.8, 2.2, 6.0, 0, 1.5, -1, 46], 'dawn', [0, 1.6, -1]],
    [L.TLE(5), L.TLE(6), [4.8, 2.8, 9.8, -.8, 1.35, 1.2, 48], [4.4, 2.65, 9.1, -.8, 1.35, 1.2, 48], 'dawn', [-.8, 1.45, 1.2]],
    [L.TLE(6), L.TLE(7), [2.7, 2.1, 5.9, .2, 1.5, -1, 46], [2.4, 2.0, 5.3, .2, 1.5, -1, 46], 'dawn', [.2, 1.6, -1]],
    [L.TLE(7), L.TLE(9), [5.2, 2.9, 10.2, -.8, 1.4, -1.5, 48], [4.7, 2.75, 9.5, -.8, 1.4, -1.5, 48], 'moon', [-.8, 1.5, -1.5]],
    [L.TLE(9), L.TLE(10), [5.2, 3.1, 10.6, -.3, 1.6, -2, 48], [4.8, 2.95, 9.9, -.3, 1.6, -2, 48], 'moon', [-.3, 1.7, -2]],
    [L.TLE(10), L.TLE(11), [5.8, 3.4, 11.4, -1.2, 1.6, .5, 48], [5.3, 3.25, 10.7, -1.2, 1.6, .5, 48], 'moon', [-1.2, 1.7, .5]],
    [L.TLE(11), L.TLE(12), [5.0, 2.9, 10.0, .4, 1.3, -1, 48], [4.5, 2.75, 9.3, .4, 1.3, -1, 48], 'moon', [.4, 1.4, -1]],
    [L.TLE(12), L.TLE(13), [5.4, 3.1, 10.8, 0, 1.4, -1.5, 48], [4.9, 2.95, 10.0, 0, 1.4, -1.5, 48], 'moon', [0, 1.5, -1.5]],
    [L.TLE(13), L.TLE(14), [5.6, 3.9, 13.2, 0, 1.1, 1.2, 48], [5.2, 3.7, 12.5, 0, 1.1, 1.2, 48], 'moon', [0, 1.2, 1.2]],
    [L.TLE(14), L.TLE(15), [5.6, 3.3, 11.2, .4, 1.6, -2, 48], [5.1, 3.15, 10.5, .4, 1.6, -2, 48], 'dawn', [.4, 1.7, -2]],
    [L.TLE(15), L.DUR, [4.2, 2.7, 9.2, -.4, 1.6, -.5, 48], [3.8, 2.55, 8.5, -.4, 1.6, -.5, 48], 'dawn', [-.4, 1.7, -.5]],
  ];
  const shotAt = t => { let s = SHOTS[0]; for (const q of SHOTS) if (t >= q[0]) s = q; return s; };
  const camAt = t => { const s = shotAt(t), u = ss(seg(t, s[0], s[1])); return s[2].map((a, i) => lerp(a, s[3][i], u)); };

  let curState = '';
  function update(ts, tc) {
    const t = tc, s = shotAt(t), idx = SHOTS.indexOf(s);
    place(ctx, camAt(ts));
    if (s[4] !== curState) { ctx.setState(s[4], false, true); curState = s[4]; ctx.setShadow({ cx: 0, cz: -2, half: 32, dist: 110 }); }
    overlay(t);
    { const cloth = usFlag.userData.cloth, pos = cloth.geometry.attributes.position, base = usFlag.userData.base;
      for (let i = 0; i < pos.count; i++) { const x = base[i * 3]; pos.setZ(i, Math.sin(t * 5 + x * 2.4) * .09 * (x + 1.1) / 2.2); }
      pos.needsUpdate = true; }
    const dawnish = s[4] === 'dawn';
    lampHeads.forEach(h => h.material.opacity = dawnish ? .35 : .9);
    hero.mesh.visible = corporal.mesh.visible = false;
    for (const p of [...germans, ...americans]) p.mesh.visible = false;
    sword.visible = swordGround.visible = pipes.visible = bow.visible = mortar.visible = false;
    grenades.forEach(g => g.visible = false);
    town.visible = [0, 1, 2, 4, 5, 6, 7, 8, 9, 12].includes(idx);
    shore.visible = idx === 3;
    camp.visible = idx === 10;
    alps.visible = jeep.visible = usFlag.visible = idx === 11;
    street.visible = town.visible;
    fireFx(t, false, [[0, 1, -4]]);

    if (idx === 0) { // hook: two men, sword raised, prisoner column already visible
      const u = ss(seg(t, 0, L.TLE(2)));
      heroSword(t, -2.3 + u * .7, 0, 1.7, .5, 1, 'smile');
      corporal.mesh.visible = true;
      let H = R6.stand(corporal.G, [-1.1 + u * .7, 0, 2.4], .45, t, { seed: 7 });
      H.hands = { L: { p: V(-1.5 + u * .7, .95, 2.65), kind: 'open' }, R: { p: V(-.5 + u * .7, 1.25, 2.7), kind: 'grip' } };
      corporal.draw({ ...H, E: E(vary('soldier_fi', 7), 'calm', t, 7) }, { t });
      column(t, u, .7, .2);
    } else if (idx === 1) { // Jack Churchill / Mad Jack closeup
      const raise = .55 + .45 * ss(seg(t, L.T(17), L.T(20)));
      heroSword(t, .2, 0, -1, .22, raise, t >= L.T(17) ? 'smile' : 'calm');
      bow.visible = true; bow.position.set(-.18, 1.55, -1.42); bow.rotation.set(0, .25, .5); bow.scale.setScalar(.62);
    } else if (idx === 2) { // broadsword, longbow, bagpipes appear in turn
      heroSword(t, 0, 0, -1, .22, ss(seg(t, L.T(33), L.T(34))), 'smile');
      if (t >= L.T(35)) { bow.visible = true; bow.position.set(-.38, 1.6, -1.45); bow.rotation.set(0, .25, .5);
        const bs = .25 + .37 * ss(seg(t, L.T(35), L.T(35) + .4)); bow.scale.setScalar(bs); }
      if (t >= L.T(37)) { pipes.visible = true; pipes.position.set(-1.0, 1.3, -.35); pipes.rotation.set(0, .3, .1);
        const ps = .3 + .38 * ss(seg(t, L.T(37), L.T(37) + .4)); pipes.scale.setScalar(ps); }
    } else if (idx === 3) { // Norway landing: pipes first, then sword drawn
      const u = ss(seg(t, L.T(44), L.T(51)));
      const hx = lerp(-2.7, .7, u), hz = lerp(-3.4, .5, u);
      const drawn = t >= L.T(52);
      if (!drawn) {
        hero.mesh.visible = true;
        const path = q => V(-2.7 + q * 1.0, 0, -3.4 + q * 1.15);
        let H = R6.walk(hero.G, path, u * 3.4, { stride: .9, lean: .18 });
        H.hands = { L: { p: V(hx - .35, 1.25, hz + .45), kind: 'grip' }, R: { p: V(hx + .35, 1.05, hz + .5), kind: 'grip' } };
        H.head = { yaw: .25, pitch: -.05, tilt: 0 };
        hero.draw({ ...H, E: E(heroDef, 'smile', t, 3) }, { t });
        pipes.visible = true; pipes.position.set(hx - .1, 1.3, hz + .55); pipes.rotation.set(0, .35, .08); pipes.scale.setScalar(.68);
        bow.visible = true; bow.position.set(hx - .35, 1.6, hz - .42); bow.rotation.set(0, .25, .5); bow.scale.setScalar(.62);
        sword.visible = true; sword.position.set(hx + .55, .95, hz + .1); sword.rotation.set(0, 0, 2.6); // at his side
      } else {
        heroSword(t, .7, 0, .5, .45, ss(seg(t, L.T(52), L.T(54))), 'smile');
        bow.visible = true; bow.position.set(.32, 1.6, .08); bow.rotation.set(0, .25, .5); bow.scale.setScalar(.62);
        pipes.visible = true; pipes.position.set(-.25, 1.15, 1.05); pipes.rotation.set(0, .3, .1); pipes.scale.setScalar(.68);
      }
      // commandos following off the boat
      germans.slice(0, 5).forEach((f, i) => {
        const uu = ss(seg(t, L.T(44) + .4 + i * .35, L.TLE(6)));
        f.mesh.visible = true;
        const path = q => V(-4.4 + i * .9 + q * .9, 0, -4.6 + q * 1.05);
        let H = R6.walk(f.G, path, uu * 4.2, { stride: .95, lean: .3 });
        f.draw({ ...H, E: E(vary('soldier_fi', i + 2), 'calm', t, i + 2) }, { t });
      });
    } else if (idx === 4) { // quote: improperly dressed
      heroSword(t, .2, 0, -1, .22, .85, 'smile');
      bow.visible = true; bow.position.set(-.18, 1.55, -1.42); bow.rotation.set(0, .25, .5); bow.scale.setScalar(.62);
      pipes.visible = true; pipes.position.set(-.85, 1.2, -.5); pipes.rotation.set(0, .3, .1); pipes.scale.setScalar(.68);
    } else if (idx === 5) { // Italy 1943: slip into town at night
      const u = ss(seg(t, L.T(71), L.TLE(9)));
      hero.mesh.visible = true;
      const path = q => V(-5.5 + q * 1.0, 0, -1.8 - q * .12);
      let H = R6.walk(hero.G, path, u * 6.2, { stride: .9, lean: .38 });
      hero.draw({ ...H, E: E(heroDef, 'calm', t, 3) }, { t });
      sword.visible = true; sword.position.set(-5.5 + u * 6.2 + .55, 1.15, -1.8 - u * .74 + .35);
      sword.rotation.set(-.3, 0, -.7);
      corporal.mesh.visible = true;
      const path2 = q => V(-6.6 + q * 1.0, 0, -.7 - q * .12);
      let H2 = R6.walk(corporal.G, path2, u * 6.2, { stride: .9, lean: .38 });
      corporal.draw({ ...H2, E: E(vary('soldier_fi', 7), 'calm', t, 7) }, { t });
      // sentry posts ahead, unaware
      germans.slice(0, 3).forEach((f, i) => {
        f.mesh.visible = true;
        let H3 = R6.stand(f.G, [2.2 + i * 2.6, 0, -3.6 - (i % 2) * 1.4], -.5, t, { seed: i + 2 });
        f.draw({ ...H3, E: E(vary('soldier_fi', i + 2), 'calm', t, i + 2) }, { t });
      });
    } else if (idx === 6) { // post by post, hands went up (three waves)
      heroSword(t, -2.8, 0, -.6, .55, .8, 'calm');
      corporal.mesh.visible = true;
      let H = R6.stand(corporal.G, [-1.8, 0, .5], .5, t, { seed: 7 });
      corporal.draw({ ...H, E: E(vary('soldier_fi', 7), 'calm', t, 7) }, { t });
      const waves = [[83, -1.2, -1.6], [85, 1.8, -2.6], [87, 4.8, -1.8]];
      waves.forEach(([w0, gx, gz], wi) => {
        germans.slice(wi * 4, wi * 4 + 4).forEach((f, i) => {
          if (t < L.T(w0) + i * .14) { // still at post, hands down
            f.mesh.visible = true;
            let H2 = R6.stand(f.G, [gx + (i % 2) * 1.5, 0, gz - Math.floor(i / 2) * 1.5], -.3, t, { seed: wi * 4 + i + 2 });
            f.draw({ ...H2, E: E(vary('soldier_fi', wi * 4 + i + 2), 'calm', t, wi * 4 + i + 2) }, { t });
          } else handsUp(f, vary('soldier_fi', wi * 4 + i + 2), gx + (i % 2) * 1.5, 0, gz - Math.floor(i / 2) * 1.5, t, wi * 4 + i + 2, -.2);
        });
      });
      mortar.visible = t >= L.T(87); mortar.position.set(5.6, 0, -3.4); mortar.rotation.y = -.6;
    } else if (idx === 7) { // marched out with 42, incl mortar squad, counter climbs
      const u = ss(seg(t, L.T(89), L.TLE(11)));
      heroSword(t, -3.6 + u * 1.5, 0, 2.0, .55, 1, 'smile');
      corporal.mesh.visible = true;
      let H = R6.stand(corporal.G, [-2.4 + u * 1.5, 0, 2.7], .5, t, { seed: 7 });
      corporal.draw({ ...H, E: E(vary('soldier_fi', 7), 'calm', t, 7) }, { t });
      column(t, u, -.8, .8);
      mortar.visible = true; mortar.position.set(3.4 + u * 1.4, 0, -2.6); mortar.rotation.y = -.6;
    } else if (idx === 8) { // back for the sword he had lost
      const u = ss(seg(t, L.T(102), L.T(108)));
      const picked = t >= L.T(109);
      swordGround.visible = !picked;
      swordGround.position.set(2.6, .18, -1.2); swordGround.rotation.set(Math.PI / 2 - .12, 0, .7);
      if (!picked) {
        hero.mesh.visible = true;
        const path = q => V(-3.6 + q * 1.0, 0, -.4 - q * .13);
        let H = R6.walk(hero.G, path, u * 5.6, { stride: .95, lean: .3 });
        hero.draw({ ...H, E: E(heroDef, 'calm', t, 3) }, { t });
      } else heroSword(t, 2.0, 0, -1.1, .4, ss(seg(t, L.T(109), L.T(112))), 'smile');
      // prisoners waiting behind, hands up
      germans.slice(0, 6).forEach((f, i) => {
        handsUp(f, vary('soldier_fi', i + 2), -6.4 + (i % 3) * 1.6, 0, -3.4 - Math.floor(i / 3) * 1.6, t, i + 2, .15);
      });
    } else if (idx === 9) { // grenades, knocked unconscious, captured (no gore)
      const hit = L.T(117);
      grenades.forEach((g, i) => {
        const ph = seg(t, L.T(116) + i * .22, hit + i * .22);
        g.visible = t >= L.T(116) + i * .22 && ph < 1;
        g.position.set(lerp(4.6 - i * 1.2, .4 + (i - 1) * .8, ph), 1.6 + Math.sin(ph * Math.PI) * 2.4, lerp(-4.4, -1.6, ph));
      });
      fireFx(t, t >= hit, [[.4, .7, -1.6], [1.6, .7, -2.2], [-.8, .7, -2.0]]);
      if (t < hit) heroSword(t, 0, 0, -1.4, .4, .7, 'surprise');
      else {
        const fall = ss(seg(t, hit, hit + .55));
        if (fall < 1) { hero.mesh.visible = true;
          let H = R6.stand(hero.G, [0, 0, -1.4], .4, t, { seed: 3 });
          H.hipY = lerp(.95, .14, fall); H.lean = lerp(.1, 1.38, fall); H.roll = fall * .55;
          hero.draw({ ...H, E: E(heroDef, 'pain', t, 3) }, { t });
        } else lying(hero, heroDef, 0, .02, -1.4, t, 3);
        swordGround.visible = true; swordGround.position.set(1.15, .16, -.7); swordGround.rotation.set(Math.PI / 2 - .12, 0, .9);
      }
      germans.slice(0, 4).forEach((f, i) => { // captors close in
        const u = ss(seg(t, L.T(120) + i * .2, L.TLE(13)));
        f.mesh.visible = true;
        const path = q => V(3.6 + i * 1.1 - q * .8, 0, -4.2 + (i % 2) * 1.6 + q * .55);
        let H = R6.walk(f.G, path, u * 3.4, { stride: .95, lean: .3 });
        f.draw({ ...H, E: E(vary('soldier_fi', i + 2), 'calm', t, i + 2) }, { t });
      });
    } else if (idx === 10) { // Sachsenhausen: tunnel out, recaptured
      const recap = t >= L.T(129);
      if (!recap) {
        const u = ss(seg(t, L.T(126), L.T(129)));
        // crawling through the tunnel bank, head/torso emerging at far bore
        const hx = lerp(-4.6, 4.6, u);
        hero.mesh.visible = true;
        let H = R6.stand(hero.G, [hx, .3, 3.05], Math.PI / 2, t, { seed: 3 });
        H.hipY = .16; H.lean = 1.32; H.roll = .12;
        H.hands = { L: { p: V(hx + .75, .2, 2.8), kind: 'open' }, R: { p: V(hx + .75, .2, 3.35), kind: 'open' } };
        H.head = { yaw: 0, pitch: -.3, tilt: 0 };
        hero.draw({ ...H, E: E(heroDef, 'calm', t, 3) }, { t });
        // guard on tower side, unaware
        germans[0].mesh.visible = true;
        let H2 = R6.stand(germans[0].G, [-6.5, 0, -4.5], .6, t, { seed: 2 });
        germans[0].draw({ ...H2, E: E(vary('soldier_fi', 2), 'calm', t, 2) }, { t });
      } else {
        handsUp(hero, heroDef, 3.2, 0, 3.0, t, 3, -.2);
        germans.slice(0, 3).forEach((f, i) => {
          f.mesh.visible = true;
          let H = R6.stand(f.G, [-.6 + i * 2.1, 0, 2.5 - (i % 2) * .7], -.4, t, { seed: i + 2 });
          H.hands = { L: { p: V(-.9 + i * 2.1, 1.15, 2.85 - (i % 2) * .7), kind: 'grip' },
                      R: { p: V(-.2 + i * 2.1, 1.25, 2.9 - (i % 2) * .7), kind: 'grip' } };
          f.draw({ ...H, E: E(vary('soldier_fi', i + 2), 'calm', t, i + 2) }, { t });
        });
      }
    } else if (idx === 11) { // escaped again, crossed the Alps, reached American troops
      const u = ss(seg(t, L.T(136), L.T(144)));
      hero.mesh.visible = true;
      const path = q => V(-6.2 + q * 1.0, 0, -.6 - q * .1);
      let H = R6.walk(hero.G, path, u * 8.6, { stride: 1.0, lean: .32 });
      hero.draw({ ...H, E: E(heroDef, u > .92 ? 'smile' : 'calm', t, 3) }, { t });
      sword.visible = true; sword.position.set(-6.2 + u * 8.6 + .55, 1.1, -.6 - u * .86 + .35);
      sword.rotation.set(-.3, 0, -.7);
      bow.visible = true; bow.position.set(-6.55 + u * 8.6, 1.6, -1.05 - u * .86); bow.rotation.set(0, .25, .5); bow.scale.setScalar(.62);
      americans.forEach((f, i) => {
        f.mesh.visible = true;
        let H2 = R6.stand(f.G, [3.6 + i * 1.7, 0, -.4 - i * .5], -.45, t, { seed: i + 51 });
        if (t >= L.T(143)) H2 = A.over(H2, A.armsUp(.55 + Math.sin(t * 6 + i * 2) * .15));
        f.draw({ ...H2, E: E(vary('soldier_fi', i + 51), 'smile', t, i + 51) }, { t });
      });
    } else if (idx === 12) { // 42 prisoners / one sword / Mad Jack
      heroSword(t, -.4, 0, .4, .3, 1, 'smile');
      corporal.mesh.visible = true;
      let H = R6.stand(corporal.G, [-1.9, 0, 1.1], .4, t, { seed: 7 });
      corporal.draw({ ...H, E: E(vary('soldier_fi', 7), 'smile', t, 7) }, { t });
      germans.slice(0, 9).forEach((f, i) => {
        const col = i % 3, row = Math.floor(i / 3);
        handsUp(f, vary('soldier_fi', i + 2), 1.4 + col * 1.65 + row * .5, 0, -.4 - row * 1.6, t, i + 2, .15);
      });
      bow.visible = true; bow.position.set(-.78, 1.6, -.02); bow.rotation.set(0, .25, .5); bow.scale.setScalar(.62);
      pipes.visible = true; pipes.position.set(-1.55, 1.2, .95); pipes.rotation.set(0, .3, .1); pipes.scale.setScalar(.68);
    }
    ctx.setFocus(V(...s[5]), { range: 3, max: 4 });
  }

  return {
    dur: L.DUR, camAt, update,
    cuts: SHOTS.slice(1).map(s => ({ t: s[0], why: 'new sentence moment' })),
    noDof: [], mbMin: () => 2,
  };
}
