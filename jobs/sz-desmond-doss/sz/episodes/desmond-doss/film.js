// Desmond Doss — Maeda Escarpment, Okinawa 1945. One moment per sentence,
// acted literally, keyed to word indices (Helio VO, forced alignment).
// Custom cliff set: plateau top y=9 (z<0), jagged rock face at z=0, ground below (z>0).
import * as THREE from 'three';
import * as L from './core/layout.js';
import { place, seg, ss } from './core/cam.js';
import * as R6 from './cast/figure.js';
import * as A from './cast/acting.js';
import { CAST_MILITARY as MIL, vary, exOf } from './cast/costumes_military.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const lerp = (a, b, u) => a + (b - a) * u;
const TOPY = 7.5;
let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

export async function build(ctx) {
  const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .95, ...o });
  const add = (m, x = 0, y = 0, z = 0) => { m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; ctx.scene.add(m); return m; };
  // ---- ground below + plateau + jagged cliff face ----
  const ground = add(new THREE.Mesh(new THREE.PlaneGeometry(160, 90), mat(0x66713f)), 0, 0, 32);
  ground.rotation.x = -Math.PI / 2; ground.castShadow = false;
  const mud = add(new THREE.Mesh(new THREE.PlaneGeometry(70, 16), mat(0x7a6a4a)), 0, .03, 7);
  mud.rotation.x = -Math.PI / 2; mud.castShadow = false;
  add(new THREE.Mesh(new THREE.BoxGeometry(70, TOPY, 24), mat(0x8a7a63, { flatShading: true })), 0, TOPY / 2, -12);
  { // painted strata / cracks so the face reads as a cliff, not a box
    const c=document.createElement('canvas'); c.width=1024; c.height=256; const g=c.getContext('2d');
    g.fillStyle='#8a765c'; g.fillRect(0,0,1024,256);
    const cols=['#7c6a52','#97836a','#6e5e48','#a08a6c','#847258','#75634c'];
    for(let i=0;i<260;i++){ g.fillStyle=cols[i%6]; const x=rnd()*1024,y=rnd()*256,w=30+rnd()*130,h=8+rnd()*26;
      g.beginPath(); g.moveTo(x,y); g.lineTo(x+w,y+ (rnd()-.5)*10); g.lineTo(x+w*.85,y+h); g.lineTo(x+w*.1,y+h*.9); g.closePath(); g.fill(); }
    g.strokeStyle='rgba(52,42,30,.75)'; for(let i=0;i<70;i++){ g.lineWidth=1+rnd()*2.5; let x=rnd()*1024,y=rnd()*60; g.beginPath(); g.moveTo(x,y);
      for(let j=0;j<6;j++){ x+=(rnd()-.5)*36; y+=18+rnd()*30; g.lineTo(x,y);} g.stroke(); }
    g.fillStyle='rgba(60,70,42,.8)'; for(let i=0;i<90;i++){ g.beginPath(); g.ellipse(rnd()*1024,rnd()*36,10+rnd()*26,4+rnd()*7,0,0,7); g.fill(); }
    const tex=new THREE.CanvasTexture(c); tex.colorSpace=THREE.SRGBColorSpace;
    const face=new THREE.Mesh(new THREE.PlaneGeometry(70,TOPY), new THREE.MeshStandardMaterial({map:tex,roughness:1}));
    face.position.set(0,TOPY/2,.04); face.receiveShadow=true; ctx.scene.add(face);
  }
  const top = add(new THREE.Mesh(new THREE.PlaneGeometry(70, 24), mat(0x77684a)), 0, TOPY + .03, -12);
  top.rotation.x = -Math.PI / 2; top.castShadow = false;
  const rockCols = [0x8d7c66, 0x7c6b56, 0x9a8870, 0x6e5f4e, 0xa08a6c];
  for (let i = 0; i < 150; i++) { // jagged face rocks (small, clear of litter lane)
    const r = .18 + rnd() * .42;
    const m = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), mat(rockCols[i % 5], { flatShading: true }));
    m.scale.set(1 + rnd() * .8, .75 + rnd() * .9, .55 + rnd() * .5);
    m.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3);
    { let x=-26+rnd()*52; if(Math.abs(x)<2.2) x+= x<0?-3:3; add(m, x, .3 + rnd() * (TOPY - .4), .12 + rnd() * .3); }
  }
  for (let i = 0; i < 46; i++) { // boulders at base + lip
    const r = .14 + rnd() * .34, m = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), mat(rockCols[i % 5], { flatShading: true }));
    m.rotation.set(rnd() * 3, rnd() * 3, 0);
    { let x=-24+rnd()*48; if(Math.abs(x)<4) x+=x<0?-5:5; add(m, x, i < 30 ? r * .5 : TOPY + r * .35, i < 30 ? 1.2 + rnd() * 3 : -.4 - rnd() * 1.2); }
  }
  for (let i = 0; i < 26; i++) { // craters on top
    const c = new THREE.Mesh(new THREE.CircleGeometry(.32 + rnd() * .5, 18), mat(0x554636));
    c.rotation.x = -Math.PI / 2; add(c, -20 + rnd() * 40, TOPY + .07, -2 - rnd() * 15); c.castShadow = false;
  }
  const trunkM = mat(0x4a3826), leafM = mat(0x3f5c2e, { flatShading: true }), leaf2 = mat(0x55703a, { flatShading: true });
  for (let i = 0; i < 34; i++) { // shattered trunks + shrubs, top and below
    const onTop = i < 20, x = -24 + rnd() * 48, z = onTop ? -3 - rnd() * 16 : 4 + rnd() * 14, y = onTop ? TOPY : 0;
    if (Math.abs(x) < 5 && z > -8) continue;
    const h = 1.2 + rnd() * 2.2, tr = new THREE.Mesh(new THREE.CylinderGeometry(.05, .13, h, 6), trunkM);
    tr.rotation.z = (rnd() - .5) * .7; add(tr, x, y + h / 2, z);
    if (rnd() > .45) { const s = new THREE.Mesh(new THREE.IcosahedronGeometry(.55 + rnd() * .7, 0), rnd() > .5 ? leafM : leaf2); s.scale.y = .7; add(s, x + .6, y + .45, z + .4); }
  }
  for (let i = 0; i < 7; i++) { // distant Okinawa hills behind plateau
    const h = new THREE.Mesh(new THREE.ConeGeometry(20 + i * 3, 6 + (i % 3) * 2, 7), mat(i % 2 ? 0x66755e : 0x71806a, { flatShading: true }));
    add(h, -70 + i * 24, TOPY + 1, -75 - (i % 2) * 14); h.castShadow = false;
  }
  // ---- cargo net on the face (x -8..-3.5) ----
  const ropeM = mat(0x3d3226);
  const rope = (a, b, r = .035) => {
    const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length();
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 5), ropeM);
    m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); ctx.scene.add(m); return m;
  };
  for (let i = 0; i <= 8; i++) rope([-8 + i * .56, .2, 1.15], [-8 + i * .56, TOPY + .2, .55]);
  for (let i = 0; i <= 11; i++) { const y = .3 + i * .64; rope([-8.2, y, 1.15 - y * .065], [-3.3, y, 1.15 - y * .065]); }

  // ---- cast ----
  const hero = R6.make(ctx, MIL.officer_fi);
  const men = [0, 1, 2, 3, 4, 5, 6, 7].map(i => R6.make(ctx, vary('soldier_fi', i + 1)));
  const patient = R6.make(ctx, vary('soldier_fi', 12));
  const below = [0, 1, 2, 3, 4, 5].map(i => R6.make(ctx, vary('soldier_fi', i + 20)));

  // medic bag with red cross
  const bc = document.createElement('canvas'); bc.width = bc.height = 128;
  const bg = bc.getContext('2d'); bg.fillStyle = '#e8e2d2'; bg.fillRect(0, 0, 128, 128);
  bg.fillStyle = '#c0272d'; bg.fillRect(52, 22, 24, 84); bg.fillRect(22, 52, 84, 24);
  const bagTex = new THREE.CanvasTexture(bc);
  const bag = new THREE.Group();
  bag.add(new THREE.Mesh(new THREE.BoxGeometry(.52, .42, .2), mat(0x6b6248)));
  const bagFace = new THREE.Mesh(new THREE.PlaneGeometry(.44, .36), new THREE.MeshStandardMaterial({ map: bagTex, roughness: .8 }));
  bagFace.position.z = .105; bag.add(bagFace); ctx.scene.add(bag);
  // rifle left on the ground (refused weapon)
  const rifle = new THREE.Group();
  const rm = mat(0x4a3220), mm = mat(0x22242a, { metalness: .6, roughness: .4 });
  const stock = new THREE.Mesh(new THREE.BoxGeometry(1.05, .11, .06), rm); rifle.add(stock);
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, .75, 6), mm);
  barrel.rotation.z = Math.PI / 2; barrel.position.set(.8, .05, 0); rifle.add(barrel);
  rifle.rotation.set(0, -.5, .06); ctx.scene.add(rifle);
  // rope litter: canvas + poles, dynamic rope to hero hands
  const litter = new THREE.Group();
  const canvasM = new THREE.Mesh(new THREE.BoxGeometry(2.05, .07, .72), mat(0x7d7a58)); litter.add(canvasM);
  for (const s of [1, -1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 2.4, 6), trunkM); p.rotation.z = Math.PI / 2; p.position.z = s * .38; litter.add(p); }
  ctx.scene.add(litter);
  const dynRope = new THREE.Mesh(new THREE.CylinderGeometry(.032, .032, 1, 5), ropeM); ctx.scene.add(dynRope);
  const dynRope2 = dynRope.clone(); ctx.scene.add(dynRope2);
  function setRope(m, a, b) {
    const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = Math.max(d.length(), .001);
    m.scale.set(1, len, 1); m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); m.visible = true;
  }
  // explosions / smoke / tracers
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xff7a26, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false });
  const bursts = [0, 1, 2, 3, 4].map(() => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(.85, 0), flameMat.clone()); ctx.scene.add(m); return m; });
  const smokeMat = new THREE.MeshBasicMaterial({ color: 0x35322e, transparent: true, opacity: .4, depthWrite: false });
  const smokes = [0, 1, 2, 3, 4, 5].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.7, 12, 10), smokeMat.clone()); ctx.scene.add(m); return m; });
  const tracerMat = new THREE.MeshBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: .95, blending: THREE.AdditiveBlending, depthWrite: false });
  const tracers = [0, 1, 2, 3, 4, 5].map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(.035, .035, 1.2), tracerMat); ctx.scene.add(m); return m; });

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
    if (t < L.TLE(1)) { big('75 MEN', 185, 165, '#ffd27a'); big('NO WEAPON', 340, 112); }
    if (t >= L.T(12) && t < L.TLE(2)) big('OKINAWA · 1945', 310, 96);
    if (t >= L.T(14) && t < L.TLE(3)) { big('DESMOND DOSS', 300, 104, '#ffd27a'); }
    if (t >= L.T(25) && t < L.TLE(4)) big('MAEDA ESCARPMENT', 300, 82);
    if (t >= L.T(36) && t < L.TLE(6)) big('ABOUT 75 FELL', 310, 104, '#ffb3a7');
    if (t >= L.T(46) && t < L.TLE(7)) big('HE STAYED', 320, 150, '#ffd27a');
    if (t >= L.T(66) && t < L.T(72)) big('ROPE LITTER', 310, 104);
    if (t >= L.T(83) && t < L.TLE(12)) big('"ONE MORE"', 320, 140, '#ffd27a');
    if (t >= L.T(90) && t < L.TLE(13)) {
      const n = Math.round(75 * ss(seg(t, L.T(90), L.T(96))));
      big(String(n), 380, 300, '#ffd27a'); big('SAFE BELOW', 590, 78);
    }
    if (t >= L.T(105) && t < L.TLE(14)) big('HIS LITTER, GIVEN AWAY', 310, 72);
    if (t >= L.T(111) && t < L.TLE(15)) big('NO WEAPON', 340, 150);
    if (t >= L.T(113) && t <= L.DUR) big('MEDAL OF HONOR', 380, 104, '#ffd27a', ss(seg(t, L.T(113), L.T(113) + .35)), -.05);
  }

  const E = (def, name, t, s) => R6.expr({ ...exOf(def, name, R6.EX), blink: R6.blink(t, s) });
  const heroDef = MIL.officer_fi;
  function lying(f, def, x, y, z, t, s, yaw = Math.PI / 2) {
    f.mesh.visible = true;
    let H = R6.stand(f.G, [x, y, z], yaw, t, { seed: s });
    H.hipY = .14; H.lean = 1.38; H.roll = .55;
    f.draw({ ...H, E: E(def, 'pain', t, s) }, { t });
  }
  function heroHoldRope(t, x = .4, z = -1.0, expr = 'calm') {
    let H = R6.stand(hero.G, [x, TOPY, z], .25, t, { seed: 3 });
    H.lean = .34 + Math.sin(t * 5) * .04;
    H.hands = { L: { p: V(x - .25, TOPY + 1.05, z + .85), kind: 'grip' }, R: { p: V(x + .3, TOPY + .82, z + .95), kind: 'grip' } };
    H.head = { yaw: 0, pitch: .25, tilt: 0 };
    hero.draw({ ...H, E: E(heroDef, expr, t, 3) }, { t });
    return [x, TOPY + .95, z + .9];
  }
  function litterAt(x, y, z, withPatient, t, hand = null) {
    litter.visible = true; litter.position.set(x, y, z); litter.rotation.z = Math.sin(t * 2.2) * .045;
    if (withPatient) lying(patient, vary('soldier_fi', 12), x + .15, y + .12, z, t, 12);
    if (hand) { setRope(dynRope, hand, [x - .85, y + .1, z]); setRope(dynRope2, hand, [x + .85, y + .1, z]); }
  }
  function fire(t, on, topShot = true) {
    bursts.forEach((m, i) => {
      const ph = ((t * .55 + i / 5) % 1);
      m.visible = on && ph < .45;
      m.position.set(-9 + i * 4.6 + Math.sin(i * 9) * 1.5, TOPY + .55, -6 - (i % 3) * 3);
      const s = .35 + ph * 1.3; m.scale.set(s, s * 1.25, s); m.material.opacity = .9 * (1 - ph * 2);
    });
    smokes.forEach((m, i) => {
      const ph = ((t * .13 + i / 6) % 1);
      m.visible = on;
      m.position.set(-10 + i * 4 + ph * 2, TOPY + 1.6 + ph * 3.6, -7 - (i % 3) * 2.5);
      const s = .7 + ph * 2.4; m.scale.set(s, s * .8, s); m.material.opacity = .38 * (1 - ph);
    });
    tracers.forEach((tr, i) => {
      const ph = ((t * 1.7 + i / 6) % 1);
      tr.visible = on;
      tr.position.set(-6 + i * 2.4, TOPY + lerp(2.6, 1.1, ph), lerp(-17, -1, ph));
    });
  }

  // [t0,t1,camA,camB,state,focus]
  const SHOTS = [
    [0, L.TLE(1), [5.6, 6.4, 12.6, 0, 5.9, 0, 48], [4.9, 6.2, 11.6, 0, 5.9, 0, 48], 'hillgold', [0, 6, 0]],
    [L.TLE(1), L.TLE(3), [3.6, 9.4, 4.8, 1.2, 8.2, -2, 46], [3.1, 9.2, 4.2, 1.2, 8.2, -2, 46], 'hill', [1.2, 8.3, -2]],
    [L.TLE(3), L.TLE(4), [5.5, 5.6, 15.5, -3.5, 4.6, 0, 48], [4.8, 5.4, 14.2, -3.5, 4.8, 0, 48], 'hill', [-4, 5, 0]],
    [L.TLE(4), L.TLE(6), [8, 12.8, 9.5, 0, 7.8, -4, 48], [7.2, 12.4, 8.8, 0, 7.8, -4, 48], 'hill', [0, 8, -4]],
    [L.TLE(6), L.TLE(8), [5.2, 11, 6.8, .5, 8.0, -3, 46], [4.6, 10.7, 6.2, .5, 8.0, -3, 46], 'hillgold', [.5, 8.1, -3]],
    [L.TLE(8), L.TLE(9), [6, 10.8, 7.2, 0, 8.1, -2.5, 46], [5.4, 10.5, 6.7, 0, 8.1, -2.5, 46], 'hillgold', [0, 8.2, -2.5]],
    [L.TLE(9), L.TLE(10), [6.4, 7.4, 12.5, 0, 6.0, 0, 48], [5.7, 7.1, 11.6, 0, 5.8, 0, 48], 'hillgold', [0, 6.4, 0]],
    [L.TLE(10), L.TLE(12), [4.6, 10.2, 6.0, .8, 8.1, -2.6, 46], [4.1, 10.0, 5.5, .8, 8.1, -2.6, 46], 'hillgold', [.8, 8.2, -2.6]],
    [L.TLE(12), L.TLE(13), [7, 6.4, 14.5, 0, 4.9, 0, 48], [6.3, 6.1, 13.4, 0, 4.9, 0, 48], 'hillgold', [0, 5.6, 0]],
    [L.TLE(13), L.TLE(14), [6, 10.9, 7.6, 0, 8.0, -3, 46], [5.4, 10.6, 7.0, 0, 8.0, -3, 46], 'hill', [0, 8.1, -3]],
    [L.TLE(14), L.DUR, [4.4, 8.8, 7.6, .3, 7.9, -0.5, 46], [3.8, 8.6, 6.8, .3, 7.7, -0.5, 46], 'hillgold', [.3, 8.1, -0.5]],
  ];
  const shotAt = t => { let s = SHOTS[0]; for (const q of SHOTS) if (t >= q[0]) s = q; return s; };
  const camAt = t => { const s = shotAt(t), u = ss(seg(t, s[0], s[1])); return s[2].map((a, i) => lerp(a, s[3][i], u)); };

  let curState = '';
  function update(ts, tc) {
    const t = tc, s = shotAt(t), idx = SHOTS.indexOf(s);
    place(ctx, camAt(ts));
    if (s[4] !== curState) { ctx.setState(s[4], false, true); curState = s[4]; ctx.setShadow({ cx: 0, cz: -2, half: 30, dist: 110 }); }
    overlay(t);
    hero.mesh.visible = true; patient.mesh.visible = false;
    for (const p of [...men, ...below]) p.mesh.visible = false;
    litter.visible = false; dynRope.visible = dynRope2.visible = false;
    rifle.visible = idx === 1; bag.visible = true;
    bag.position.set(1.5, TOPY + .24, -1.2); bag.rotation.y = .3;
    fire(t, false);

    if (idx === 0) { // hook: lowering a man down the cliff
      const hand = heroHoldRope(t);
      const u = ss(seg(t, L.T(3), L.TLE(1)));
      litterAt(0, lerp(TOPY-1.1, 2.2, u), 1.5, true, t, hand);
      below.slice(0, 3).forEach((f, i) => { f.mesh.visible = true; const H = R6.stand(f.G, [-1.6 + i * 1.7, 0, 3.2], Math.PI, t, { seed: i + 20 }); f.draw({ ...H, E: E(vary('soldier_fi', i + 20), 'calm', t, i + 20) }, { t }); });
    } else if (idx === 1) { // Okinawa / refused a weapon: rifle on ground, hands raised, medic bag
      rifle.position.set(2.6, TOPY + .14, -.6);
      bag.position.set(.2, TOPY + .24, -1.4);
      let H = R6.stand(hero.G, [1.2, TOPY, -2], .15, t, { seed: 3 });
      const refuse = ss(seg(t, L.T(16), L.T(18)));
      H.hands = { L: { p: V(.55, TOPY + lerp(.8, 1.55, refuse), -1.35), kind: 'open', palm: V(0, 0, 1) },
                  R: { p: V(1.85, TOPY + lerp(.8, 1.55, refuse), -1.35), kind: 'open', palm: V(0, 0, 1) } };
      H.head = { yaw: .3 * refuse, pitch: .1, tilt: 0 };
      hero.draw({ ...H, E: E(heroDef, 'calm', t, 3) }, { t });
      men.slice(0, 3).forEach((f, i) => { f.mesh.visible = true; const H2 = R6.stand(f.G, [-2.5 + i * 1.4, TOPY, -4.5], .2, t, { seed: i + 1 }); f.draw({ ...H2, E: E(vary('soldier_fi', i + 1), 'calm', t, i + 1) }, { t }); });
    } else if (idx === 2) { // battalion climbs the cargo net
      const u = ss(seg(t, L.T(21), L.TLE(4)));
      men.forEach((f, i) => {
        f.mesh.visible = true;
        const x = -7.6 + (i % 4) * 1.25, y = lerp(.4, TOPY-1.2, Math.min(1, u * 1.15 - Math.floor(i / 4) * .28 + .15));
        let H = R6.stand(f.G, [x, Math.max(.2, y), 1.35], Math.PI, t, { seed: i + 1 });
        H.lean = .28; H.hands = { L: { p: V(x - .3, y + 1.85, .8), kind: 'grip' }, R: { p: V(x + .3, y + 1.55, .8), kind: 'grip' } };
        f.draw({ ...H, E: E(vary('soldier_fi', i + 1), 'calm', t, i + 1) }, { t });
      });
      let H = R6.stand(hero.G, [-2.2, lerp(.4, TOPY-.7, u), 1.35], Math.PI, t, { seed: 3 });
      H.lean = .28; H.hands = { L: { p: V(-2.5, lerp(.4, TOPY-.7, u) + 1.85, .8), kind: 'grip' }, R: { p: V(-1.9, lerp(.4, TOPY-.7, u) + 1.55, .8), kind: 'grip' } };
      hero.draw({ ...H, E: E(heroDef, 'calm', t, 3) }, { t });
      bag.visible = false;
    } else if (idx === 3) { // fire crashes in, men fall, others driven back to the edge
      fire(t, true);
      men.forEach((f, i) => {
        f.mesh.visible = true;
        if (i < 5) { const fall = ss(seg(t, L.T(32) + i * .35, L.T(32) + .6 + i * .35));
          let H = R6.stand(f.G, [-7 + i * 3.2, TOPY, -5 - (i % 2) * 2.5], .3, t, { seed: i + 1 });
          H.hipY = lerp(.72, .14, fall); H.lean = lerp(.05, 1.38, fall); H.roll = fall * .55;
          f.draw({ ...H, E: E(vary('soldier_fi', i + 1), fall > .4 ? 'pain' : 'surprise', t, i + 1) }, { t });
        } else { const u = ss(seg(t, L.T(40), L.TLE(6)));
          const x0 = -4 + (i - 5) * 3.5, path = q => V(x0 - q * .25, TOPY, -6 + q * .92);
          const H = R6.walk(f.G, path, u * 5.2, { stride: 1.0, lean: .3 });
          f.draw({ ...H, E: E(vary('soldier_fi', i + 1), 'surprise', t, i + 1) }, { t }); }
      });
      let H = R6.kneel(hero.G, [2.2, TOPY, -3.4], .4, 1, 'R'); H.lean = .45;
      hero.draw({ ...H, E: E(heroDef, 'surprise', t, 3) }, { t });
    } else if (idx === 4) { // stayed on top; under fire finds the wounded
      fire(t, t >= L.T(50));
      men.slice(0, 5).forEach((f, i) => lying(f, vary('soldier_fi', i + 1), -7 + i * 3.2, TOPY, -5 - (i % 2) * 2.5, t, i + 1));
      const u = ss(seg(t, L.T(50), L.T(55)));
      const x = lerp(2.2, -.6, u), z = lerp(-1.6, -4.2, u);
      if (u < 1) { const path = q => V(2.2 - q * .75, TOPY, -1.6 - q * .7);
        let H = R6.walk(hero.G, path, u * 3.7, { stride: .85, lean: .35 });
        hero.draw({ ...H, E: E(heroDef, 'calm', t, 3) }, { t });
      } else { let H = R6.kneel(hero.G, [x, TOPY, z], -.6, 1, 'R'); H.lean = .6;
        H.hands = { L: { p: V(x - .5, TOPY + .45, z - .5), kind: 'open' }, R: { p: V(x - .2, TOPY + .35, z - .8), kind: 'open' } };
        hero.draw({ ...H, E: E(heroDef, 'calm', t, 3) }, { t }); }
      bag.position.set(x + .8, TOPY + .24, z + .4);
    } else if (idx === 5) { // carries each man to the edge (patient across shoulders)
      fire(t, true);
      men.slice(0, 4).forEach((f, i) => lying(f, vary('soldier_fi', i + 1), -8 + i * 3.6, TOPY, -6.5 - (i % 2) * 2, t, i + 1));
      const u = ss(seg(t, L.T(59), L.TLE(9)));
      const path = q => V(-1.2 + q * .3, TOPY, -5.2 + q * .95);
      let H = R6.walk(hero.G, path, u * 4.4, { stride: .8, lean: .42 });
      const hx = -1.2 + u * 4.4 * .3, hz = -5.2 + u * 4.4 * .95;
      H.hands = { L: { p: V(hx - .55, TOPY + 1.5, hz + .2), kind: 'grip' }, R: { p: V(hx + .55, TOPY + 1.5, hz + .2), kind: 'grip' } };
      hero.draw({ ...H, E: E(heroDef, 'pain', t, 3) }, { t });
      lying(patient, vary('soldier_fi', 12), hx, TOPY + 1.35, hz - .15, t, 12);
    } else if (idx === 6) { // ties him in, lowers him down
      const tie = ss(seg(t, L.T(66), L.T(71)));
      const u = ss(seg(t, L.T(72), L.TLE(10)));
      const hand = heroHoldRope(t);
      litterAt(0, lerp(TOPY + .25, 2.4, u), lerp(.4, 1.5, Math.min(1, u * 3 + tie * .2)), true, t, hand);
      below.slice(0, 3).forEach((f, i) => { f.mesh.visible = true; const H = R6.stand(f.G, [-1.6 + i * 1.7, 0, 3.2], Math.PI, t, { seed: i + 20 }); f.draw({ ...H, E: E(vary('soldier_fi', i + 20), 'calm', t, i + 20) }, { t }); });
    } else if (idx === 7) { // back for another; prayer
      men.slice(0, 4).forEach((f, i) => lying(f, vary('soldier_fi', i + 1), -7 + i * 3.4, TOPY, -6 - (i % 2) * 2, t, i + 1));
      const u = ss(seg(t, L.T(77), L.T(83)));
      if (t < L.T(83)) { const path = q => V(.4 + q * .2, TOPY, -1.2 - q * .95);
        let H = R6.walk(hero.G, path, u * 3.2, { stride: .9, lean: .3 });
        hero.draw({ ...H, E: E(heroDef, 'calm', t, 3) }, { t });
      } else { let H = R6.kneel(hero.G, [1.0, TOPY, -4.2], .1, 1, 'R'); H.lean = .3;
        H.hands = { L: { p: V(.92, TOPY + 1.05, -3.75), kind: 'open', palm: V(1, 0, 0) }, R: { p: V(1.08, TOPY + 1.05, -3.75), kind: 'open', palm: V(-1, 0, 0) } };
        H.head = { yaw: 0, pitch: .35, tilt: 0 };
        hero.draw({ ...H, E: E(heroDef, 'calm', t, 3) }, { t }); }
      bag.position.set(1.9, TOPY + .24, -3.8);
    } else if (idx === 8) { // again and again: litter cycles, men accumulate below
      const hand = heroHoldRope(t);
      const cyc = ((t - L.T(90)) / 1.05) % 1;
      const y = cyc < .7 ? lerp(TOPY-.3, 1.0, ss(cyc / .7)) : lerp(1.0, TOPY-.3, ss((cyc - .7) / .3));
      litterAt(0, y, 1.5, cyc < .7, t, hand);
      below.forEach((f, i) => {
        const show = t >= L.T(90) + i * .45; if (!show) return;
        if (i < 2) { f.mesh.visible = true; const H = R6.stand(f.G, [-1.8 + i * 3.6, 0, 3.4], Math.PI, t, { seed: i + 20 }); f.draw({ ...H, E: E(vary('soldier_fi', i + 20), 'calm', t, i + 20) }, { t }); }
        else lying(f, vary('soldier_fi', i + 20), -6 + (i - 2) * 3.4, .05, 5.5 + (i % 2) * 1.6, t, i + 20);
      });
    } else if (idx === 9) { // wounded himself, gives his litter to another man
      const u = ss(seg(t, L.T(104), L.T(108)));
      lying(patient, vary('soldier_fi', 12), 2.6, TOPY + .1, -4.6, t, 12);
      litter.visible = true; litter.position.set(lerp(-1.5, 2.6, u), TOPY + .55, lerp(-3.2, -4.4, u)); litter.rotation.z = 0;
      let H = R6.kneel(hero.G, [lerp(-1.5, -2.6, u), TOPY, -2.6], .7, 1, 'R'); H.lean = .65;
      H.hands = { L: { p: V(-2.1, TOPY + .3, -2.0), kind: 'open' }, R: { p: V(lerp(-.6, .2, u), TOPY + .9, -3.2), kind: 'open', palm: V(1, 0, 0) } };
      hero.draw({ ...H, E: E(heroDef, 'pain', t, 3) }, { t });
      men.slice(0, 2).forEach((f, i) => { f.mesh.visible = true;
        const x = lerp(-1.5, 2.6, u) + (i ? 1.45 : -1.45), z = lerp(-3.2, -4.4, u);
        let H2 = R6.stand(f.G, [x, TOPY, z], .3, t, { seed: i + 1 }); H2.lean = .18;
        H2.hands = { L: { p: V(x + (i ? -.5 : .5), TOPY + .6, z - .3), kind: 'grip' }, R: { p: V(x + (i ? -.5 : .5), TOPY + .6, z + .3), kind: 'grip' } };
        f.draw({ ...H2, E: E(vary('soldier_fi', i + 1), 'calm', t, i + 1) }, { t }); });
    } else if (idx === 10) { // no weapon / Medal of Honor, alone at the edge
      let H = R6.stand(hero.G, [.3, TOPY, -1.1], .12, t, { seed: 3 });
      const up = ss(seg(t, L.T(113), L.T(115)));
      if (up > 0) H = A.over(H, A.armsUp(up * .4));
      H.head = { yaw: .15, pitch: -.08, tilt: 0 };
      hero.draw({ ...H, E: E(heroDef, 'smile', t, 3) }, { t });
      bag.position.set(1.3, TOPY + .24, -1.0);
      below.slice(0, 4).forEach((f, i) => lying(f, vary('soldier_fi', i + 20), -5 + i * 3.2, .05, 5 + (i % 2) * 1.5, t, i + 20));
    }
    ctx.setFocus(V(...s[5]), { range: 3, max: 4 });
  }

  return {
    dur: L.DUR, camAt, update,
    cuts: SHOTS.slice(1).map(s => ({ t: s[0], why: 'new sentence moment' })),
    noDof: [], mbMin: () => 2,
  };
}
