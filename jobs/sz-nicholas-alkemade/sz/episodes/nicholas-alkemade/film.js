// Nicholas Alkemade — Germany, March 1944. One moment per sentence,
// acted literally, keyed to word indices (Helio VO, forced alignment).
// Custom LIGHT set in this file (no winter set): burning Lancaster with twin
// tails, night sky, turret + fuselage cutaways, snow pine wood, wreck.
// Sober: no gore, no graphic injury detail, no comedy framing.
import * as THREE from 'three';
import * as L from './core/layout.js';
import { place, seg, ss } from './core/cam.js';
import * as R6 from './cast/figure.js';
import * as A from './cast/acting.js';
import { CAST_MILITARY as MIL, vary, exOf } from './cast/costumes_military.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const lerp = (a, b, u) => a + (b - a) * u;
const clamp01 = u => Math.max(0, Math.min(1, u));
let seed = 19; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

export async function build(ctx) {
  const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .95, ...o });
  const basic = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, ...o });
  function put(parent, m, x = 0, y = 0, z = 0, shadow = true) {
    m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m;
  }
  const box = (p, w, h, d, m, x, y, z) => put(p, new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m), x, y, z);
  const sph = (p, r, m, x, y, z, w = 14, h = 10) => put(p, new THREE.Mesh(new THREE.SphereGeometry(r, w, h), m), x, y, z);
  const cyl = (p, r0, r1, h, m, x, y, z, n = 10) => put(p, new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, n), m), x, y, z);

  // ================= night sky: stars, moon, clouds =================
  const SKY = new THREE.Group(); ctx.scene.add(SKY);
  const BACK = (() => {
    const c = document.createElement('canvas'); c.width = 32; c.height = 512;
    const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 512);
    gr.addColorStop(0, '#0a1430'); gr.addColorStop(.55, '#1c3268'); gr.addColorStop(.82, '#33509a'); gr.addColorStop(1, '#16264e');
    g.fillStyle = gr; g.fillRect(0, 0, 32, 512);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(110, 60), new THREE.MeshBasicMaterial({ map: tex }));
    m.position.set(0, 6, -26); ctx.scene.add(m); return m;
  })();
  {
    const n = 520, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { pos[i * 3] = -22 + rnd() * 44; pos[i * 3 + 1] = -4 + rnd() * 22; pos[i * 3 + 2] = -20 - rnd() * 8; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const stars = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xeaf2ff, size: .14, sizeAttenuation: true, transparent: true, opacity: .95 }));
    SKY.add(stars);
    const moon = put(SKY, new THREE.Mesh(new THREE.CircleGeometry(1.5, 32), basic(0xf4ecd2)), -8.5, 9.5, -19, false);
    const halo = put(SKY, new THREE.Mesh(new THREE.CircleGeometry(2.4, 32),
      basic(0xcdd9ff, { transparent: true, opacity: .22, blending: THREE.AdditiveBlending, depthWrite: false })), -8.5, 9.5, -19.2, false);
    moon.receiveShadow = halo.receiveShadow = false;
  }
  const cloudMat = mat(0x5d719e, { flatShading: true, roughness: 1 });
  const cloudMat2 = mat(0x46587f, { flatShading: true, roughness: 1 });
  const clouds = [];
  for (let i = 0; i < 18; i++) {
    const g = new THREE.Group();
    for (let j = 0; j < 4; j++) {
      const s = sph(g, .7 + rnd() * .8, j % 2 ? cloudMat : cloudMat2, (j - 1.5) * 1.05, (rnd() - .5) * .35, (rnd() - .5) * .7, 10, 8);
      s.scale.set(1.7, .36, 1); s.castShadow = false;
    }
    g.userData = { x: -14 + rnd() * 28, y: -3 + rnd() * 12, z: -10 - rnd() * 6, s: .55 + rnd() * .6 };
    SKY.add(g); clouds.push(g);
  }
  // wind streaks (fall)
  const streaks = [];
  for (let i = 0; i < 34; i++) {
    const m = box(SKY, .035, 1.1 + rnd() * 1.2, .035,
      basic(0xdfeaff, { transparent: true, opacity: .55, blending: THREE.AdditiveBlending, depthWrite: false }), 0, 0, 0);
    m.castShadow = false; m.userData = { x: -5 + rnd() * 10, y: rnd() * 12, z: -3 + rnd() * 5, v: 7 + rnd() * 7 };
    streaks.push(m);
  }
  // searchlight beams + flak
  const beams = [];
  for (let i = 0; i < 4; i++) {
    const pivot = new THREE.Group();
    const cone = new THREE.Mesh(new THREE.ConeGeometry(1.05, 15, 14, 1, true),
      basic(0xfff2c4, { transparent: true, opacity: .08, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    cone.position.y = 7.5; cone.rotation.x = Math.PI; pivot.add(cone);
    pivot.position.set(-9 + i * 6, -5.5, -9 - (i % 2) * 3); SKY.add(pivot); beams.push(pivot);
  }
  const flaks = [];
  for (let i = 0; i < 9; i++) {
    const m = sph(SKY, .42, basic(0x22242e, { transparent: true, opacity: .8, depthWrite: false }), 0, 0, 0, 10, 8);
    m.castShadow = false; m.userData = { x: -8 + rnd() * 16, y: 1 + rnd() * 7, z: -7 - rnd() * 4, ph: rnd() };
    flaks.push(m);
  }

  // ================= far ground far below (tiny lights + pines) =================
  const FAR = new THREE.Group(); ctx.scene.add(FAR);
  {
    const g = put(FAR, new THREE.Mesh(new THREE.PlaneGeometry(70, 16), mat(0x39496b)), 0, 0, -6, false);
    g.rotation.x = -Math.PI / 2.6;
    const n = 130, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { pos[i * 3] = -16 + rnd() * 32; pos[i * 3 + 1] = .2 + rnd() * 1.6; pos[i * 3 + 2] = -5 - rnd() * 7; }
    const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    FAR.add(new THREE.Points(bg, new THREE.PointsMaterial({ color: 0xffc46b, size: .13, transparent: true, opacity: .9 })));
    const pineM = mat(0x1d3026, { flatShading: true });
    for (let i = 0; i < 44; i++) {
      const h = .7 + rnd() * .9, c = put(FAR, new THREE.Mesh(new THREE.ConeGeometry(.3, h, 7), pineM), -16 + rnd() * 32, h / 2, -4.5 - rnd() * 6);
      c.castShadow = false;
    }
  }

  // ================= the Lancaster =================
  const olive = mat(0x5a6e50, { roughness: .8 }), olive2 = mat(0x6a5f42, { roughness: .85 });
  const darkMetal = mat(0x1d2026, { metalness: .45, roughness: .55 });
  const glassM = mat(0x9fd0e8, { transparent: true, opacity: .2, roughness: .15, metalness: .2 });
  function roundel(p, x, y, z, r = .42, flip = 1) {
    for (const [rr, c] of [[r, 0x1e3a7a], [r * .66, 0xe8e4da], [r * .34, 0xb8242a]]) {
      const m = put(p, new THREE.Mesh(new THREE.CircleGeometry(rr, 24), basic(c)), x, y, z + flip * (r - rr) * .06, false);
      if (flip < 0) m.rotation.y = Math.PI;
    }
  }
  function makeLancaster() {
    const P = new THREE.Group();
    const fuse = put(P, new THREE.Mesh(new THREE.CapsuleGeometry(.64, 6.2, 6, 14), olive), 0, 0, 0);
    fuse.rotation.z = Math.PI / 2; fuse.scale.set(1, 1, .92);
    for (let i = 0; i < 9; i++) { // camo patches on top
      const s = sph(P, .5 + rnd() * .45, olive2, -3 + i * .8 + (rnd() - .5) * .3, .48, (rnd() - .5) * .5, 10, 8);
      s.scale.set(1.3, .32, .9);
    }
    const belly = put(P, new THREE.Mesh(new THREE.CapsuleGeometry(.6, 5.6, 6, 12), mat(0x2b2f36, { roughness: .9 })), 0, -.22, 0);
    belly.rotation.z = Math.PI / 2; belly.scale.set(1, .75, .9);
    // nose glass + cockpit + dorsal turret
    const nose = sph(P, .52, glassM, 3.55, -.05, 0); nose.scale.set(1.15, .95, .9);
    const cock = sph(P, .46, glassM, 2.35, .58, 0); cock.scale.set(1.5, .72, .85);
    box(P, 1.3, .3, .8, olive, 2.3, .42, 0);
    const dorsal = sph(P, .34, glassM, -.7, .68, 0); dorsal.scale.set(1.1, .75, 1);
    // wing (slight dihedral, two panels) + 4 engines + props
    const props = [];
    for (const s of [1, -1]) {
      const w = box(P, 1.85, .15, 4.9, olive, .55, .12, s * 2.55);
      w.rotation.x = s * -.07;
      const tip = box(P, 1.25, .11, 1.1, olive2, .45, .42, s * 5.2); tip.rotation.x = s * -.07;
      for (const zz of [1.65, 3.35]) {
        const nac = put(P, new THREE.Mesh(new THREE.CapsuleGeometry(.3, 1.5, 5, 10), olive2), .75, -.02, s * zz);
        nac.rotation.z = Math.PI / 2;
        const prop = new THREE.Group(); prop.position.set(1.95, -.02, s * zz); P.add(prop);
        const disc = put(prop, new THREE.Mesh(new THREE.CircleGeometry(1.02, 24),
          basic(0x30343e, { transparent: true, opacity: .3, side: THREE.DoubleSide, depthWrite: false })), 0, 0, 0, false);
        disc.rotation.y = Math.PI / 2;
        for (let b = 0; b < 3; b++) {
          const bl = box(prop, .05, 1.9, .16, darkMetal, 0, 0, 0); bl.rotation.x = b * Math.PI / 3;
        }
        const spinner = put(prop, new THREE.Mesh(new THREE.ConeGeometry(.17, .45, 10), darkMetal), .18, 0, 0);
        spinner.rotation.z = -Math.PI / 2;
        props.push(prop);
      }
      roundel(P, -1.85, .12, s * .6, .44, s);
    }
    // tail: stabiliser + TWIN fins (the Lancaster silhouette) + rear turret
    box(P, 1.05, .11, 3.5, olive, -3.35, .28, 0);
    for (const s of [1, -1]) {
      const fin = box(P, .95, 1.25, .1, olive, -3.45, .85, s * 1.62);
      fin.rotation.z = .1;
      const top = sph(P, .42, olive, -3.5, 1.45, s * 1.62, 10, 8); top.scale.set(1.1, .8, .16);
      roundel(P, -3.45, .9, s * 1.7, .3, s);
    }
    const turret = sph(P, .52, glassM, -3.85, .18, 0); turret.scale.set(1.05, 1, .95);
    for (const [dy, dz] of [[.16, .16], [.16, -.16], [-.1, .16], [-.1, -.16]]) {
      const g = cyl(P, .028, .028, 1.15, darkMetal, -4.55, .18 + dy, dz, 6); g.rotation.z = Math.PI / 2;
    }
    // fire: flame tongues streaming back + smoke + embers (anchors in plane space)
    const flames = [], smokes = [], embers = [];
    const flameM = c => basic(c, { transparent: true, opacity: .94, depthWrite: false });
    const anchors = [[.7, .12, 1.65], [.1, .32, .35], [.8, 0, 3.35], [-1.2, .3, -.1]];
    anchors.forEach(([x, y, z], i) => {
      for (const [c, r, len] of [[0xd94e0e, .38, 2.5], [0xf5821a, .27, 1.85], [0xffc93e, .17, 1.2]]) {
        const f = put(P, new THREE.Mesh(new THREE.ConeGeometry(r, len, 9), flameM(c)), x - len / 2, y, z, false);
        f.rotation.z = Math.PI / 2 - .38; f.userData = { x, y: y + (3.2 - len) * .12, z, len, i, c }; flames.push(f);
      }
      const core = sph(P, .3, flameM(0xffa62b), x, y, z, 10, 8); core.castShadow = false;
      core.userData = { x, y, z, len: 0, i, core: 1 }; flames.push(core);
    });
    for (let i = 0; i < 16; i++) {
      const m = sph(P, .55, basic(0x1c1e26, { transparent: true, opacity: .5, depthWrite: false }), 0, 0, 0, 10, 8);
      m.castShadow = false; m.userData = { ph: i / 16, a: anchors[i % 3] }; smokes.push(m);
    }
    for (let i = 0; i < 30; i++) {
      const m = sph(P, .06, flameM(0xffc45e), 0, 0, 0, 6, 5); m.castShadow = false;
      m.userData = { ph: rnd(), a: anchors[i % anchors.length], dy: (rnd() - .5) * 1.2, dz: (rnd() - .5) * 1.2 };
      embers.push(m);
    }
    P.userData = { props, flames, smokes, embers };
    ctx.scene.add(P); return P;
  }
  const plane = makeLancaster();
  const fireLight = new THREE.PointLight(0xff7a22, 60, 18, 1.6); ctx.scene.add(fireLight);
  const fillLight = new THREE.DirectionalLight(0xbcd2ff, 1.1); fillLight.position.set(6, 9, 12); ctx.scene.add(fillLight);
  function setPlane(t, x, y, z, ry = .38, rz = -.1, s = 1, fire = 1) {
    plane.visible = true;
    plane.position.set(x, y + Math.sin(t * 7) * .05, z);
    plane.rotation.set(Math.sin(t * 5.3) * .025, ry, rz + Math.sin(t * 6.1) * .02);
    plane.scale.setScalar(s);
    fireLight.position.set(x + .5, y + .6, z + 3.2); fireLight.intensity = 55 * fire + Math.sin(t * 19) * 14 * fire;
    const U = plane.userData;
    U.props.forEach((p, i) => p.rotation.x = t * (i === 1 ? 7 : 26) + i * 2); // one engine dying
    U.flames.forEach(f => {
      const u = f.userData, flick = .82 + Math.sin(t * 17 + u.i * 2.7) * .18 + Math.sin(t * 29 + u.i) * .1;
      f.visible = fire > 0;
      if (u.core) { f.scale.setScalar(fire * flick * 1.15); }
      else {
        f.scale.set(fire * flick, fire * (0.9 + flick * .25), fire * flick);
        f.position.set(u.x - u.len * fire * (0.9 + flick * .25) / 2, u.y + Math.sin(t * 11 + u.i) * .08, u.z);
      }
    });
    U.smokes.forEach(m => {
      const ph = (t * .22 + m.userData.ph) % 1, a = m.userData.a;
      m.visible = fire > 0;
      m.position.set(a[0] - 1.5 - ph * 9, a[1] + ph * 1.8, a[2] + Math.sin(ph * 9 + m.userData.ph * 8) * .5);
      const sc = (.7 + ph * 2.6) * fire; m.scale.set(sc * 1.4, sc, sc);
      m.material.opacity = .52 * (1 - ph) * fire;
    });
    U.embers.forEach(m => {
      const ph = (t * .55 + m.userData.ph) % 1, a = m.userData.a;
      m.visible = fire > 0;
      m.position.set(a[0] - ph * 8, a[1] + m.userData.dy * ph + ph * .6, a[2] + m.userData.dz * ph);
      m.scale.setScalar((1 - ph) * 1.4 + .2);
    });
  }
  // distant bomber silhouettes
  const silhouettes = [];
  for (let i = 0; i < 3; i++) {
    const g = new THREE.Group(), m = mat(0x232b3e, { roughness: 1 });
    const f = put(g, new THREE.Mesh(new THREE.CapsuleGeometry(.35, 3.4, 4, 8), m), 0, 0, 0); f.rotation.z = Math.PI / 2;
    box(g, 1, .09, 5.6, m, .3, .1, 0); box(g, .6, .08, 1.9, m, -1.9, .2, 0);
    for (const s of [1, -1]) box(g, .55, .75, .07, m, -1.95, .55, s * .9);
    ctx.scene.add(g); silhouettes.push(g);
  }

  // ================= turret cutaway + fuselage cutaway =================
  const TURRET = new THREE.Group(); ctx.scene.add(TURRET);
  {
    const frame = mat(0x2c332a, { metalness: .4, roughness: .6 });
    const dome = put(TURRET, new THREE.Mesh(new THREE.SphereGeometry(1.75, 20, 14), glassM), 0, 1.75, -1.1, false);
    dome.scale.set(1, 1.05, .8);
    for (const [r, y] of [[1.75, 1.75], [1.45, 2.75], [1.5, .8]]) {
      const ring = put(TURRET, new THREE.Mesh(new THREE.TorusGeometry(r, .055, 8, 28), frame), 0, y, -1.1);
      ring.rotation.x = Math.PI / 2; ring.scale.set(1, .8, 1);
    }
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      const m = cyl(TURRET, .045, .045, 3.4, frame, Math.cos(a) * 1.62, 1.75, -1.1 + Math.sin(a) * 1.3, 6);
      m.rotation.z = Math.cos(a) * .28; m.rotation.x = -Math.sin(a) * .28;
    }
    box(TURRET, 3.6, .25, 2.6, frame, 0, .02, -1);                    // turret floor
    box(TURRET, .9, 1.5, 1.5, olive, -2.3, 1.1, -1.2);               // fuselage stub left
    box(TURRET, .9, 1.5, 1.5, olive, 2.3, 1.1, -1.2);
    box(TURRET, .75, .18, .7, mat(0x5a4230), 0, .78, -.9);           // seat
    box(TURRET, .75, .9, .16, mat(0x5a4230), 0, 1.25, -1.35);
    for (const s of [1, -1]) {                                        // ammo boxes squeezing him in
      box(TURRET, .55, .8, .9, mat(0x4c5238), s * 1.05, .55, -.7);
      box(TURRET, .55, .5, .7, mat(0x3d4230), s * 1.05, 1.2, -.8);
    }
    for (const [dy, dz] of [[.28, .3], [.28, -.3], [-.05, .3], [-.05, -.3]]) { // 4 guns past his head
      const g = cyl(TURRET, .04, .04, 2.6, darkMetal, dz * 2.2, 2.05 + dy, -.2, 6);
      g.rotation.x = Math.PI / 2 - .12;
    }
    box(TURRET, 1.5, .55, .5, darkMetal, 0, 1.95, -1.55);            // gun breech block
  }
  const FUSE = new THREE.Group(); ctx.scene.add(FUSE);
  let chutePack;
  {
    const wall = mat(0x39412f, { roughness: .9 }), rib = mat(0x59614a, { metalness: .35, roughness: .6 });
    box(FUSE, 11, 5.4, .3, wall, 0, 2.4, -2.2);
    box(FUSE, 11, .22, 3.4, mat(0x2c2f28, { metalness: .3, roughness: .7 }), 0, -.05, -.6); // floor
    for (let i = 0; i < 7; i++) { // ribs arching over
      const x = -4.5 + i * 1.5;
      const r = put(FUSE, new THREE.Mesh(new THREE.TorusGeometry(2.5, .07, 8, 22, Math.PI), rib), x, .2, -.7);
      r.rotation.y = Math.PI / 2;
      box(FUSE, .12, 4.6, .12, rib, x, 2.2, -2.0);
    }
    for (let i = 0; i < 5; i++) { // round windows with night + fire glow
      const w = put(FUSE, new THREE.Mesh(new THREE.CircleGeometry(.34, 20),
        basic(i > 2 ? 0xff8a2a : 0x1a2c5e)), -3.6 + i * 1.8, 3.1, -2.02, false);
      const ring = put(FUSE, new THREE.Mesh(new THREE.TorusGeometry(.36, .045, 8, 20), rib), -3.6 + i * 1.8, 3.1, -2.0);
      w.receiveShadow = false; ring.castShadow = false;
    }
    for (let i = 0; i < 6; i++) box(FUSE, .7, .55, .5, mat(i % 2 ? 0x4c5238 : 0x5c5340), -4.2 + i * 1.15, .35, -1.8); // crates
    cyl(FUSE, .09, .09, 10.5, rib, 0, 4.35, -1.9, 8).rotation.z = Math.PI / 2; // cable run
    // the parachute pack on its rack (right), canvas + straps + ripcord handle
    chutePack = new THREE.Group(); chutePack.position.set(1.35, 1.15, -.7); FUSE.add(chutePack);
    box(FUSE, 1.5, .12, .9, rib, 1.35, .62, -.7);
    box(FUSE, .1, .65, .1, rib, .8, .3, -.7); box(FUSE, .1, .65, .1, rib, 1.95, .3, -.7);
    const pack = box(chutePack, 1.05, .95, .55, mat(0x8a7a52, { roughness: 1 }), 0, 0, 0);
    pack.rotation.z = .06;
    box(chutePack, 1.1, .14, .6, mat(0x5a4a30), 0, .22, 0);
    box(chutePack, 1.1, .14, .6, mat(0x5a4a30), 0, -.25, 0);
    box(chutePack, .15, 1.0, .6, mat(0x6b5a38), 0, 0, 0);
    const handle = put(chutePack, new THREE.Mesh(new THREE.TorusGeometry(.15, .035, 8, 18), mat(0xc8ccd4, { metalness: .8, roughness: .3 })), .38, .42, .32);
    handle.rotation.x = .4;
  }
  // free flames (interior / pack / wreck) — cones pointing up
  const freeFlames = [];
  for (let i = 0; i < 26; i++) {
    const cols = [0xd94e0e, 0xf5821a, 0xffc93e];
    const m = put(ctx.scene, new THREE.Mesh(new THREE.ConeGeometry(.3, 1.4, 8),
      basic(cols[i % 3], { transparent: true, opacity: .94, depthWrite: false })), 0, -50, 0, false);
    m.castShadow = false; m.userData = { i, ph: rnd() }; freeFlames.push(m);
  }
  function fireAt(t, spots, k = 1) {
    freeFlames.forEach((m, i) => {
      if (!spots.length) { m.visible = false; return; }
      const sp = spots[i % spots.length], j = Math.floor(i / spots.length);
      const flick = .75 + Math.sin(t * 19 + i * 2.3) * .25 + Math.sin(t * 31 + i) * .12;
      m.visible = true;
      m.position.set(sp[0] + Math.sin(i * 7.3) * sp[3], sp[1] + .45 * k * flick, sp[2] + Math.cos(i * 5.1) * sp[3] * .7);
      fireLight.position.set(spots[0][0], spots[0][1] + 1.2, spots[0][2] + 3); fireLight.intensity = 40 * k;
      m.scale.set(k * (1 - j * .12), k * flick * (1.25 - j * .15), k);
      m.rotation.z = Math.sin(t * 9 + i) * .18;
    });
  }

  // ================= snow pine wood =================
  const WOOD = new THREE.Group(); ctx.scene.add(WOOD);
  const snowM = mat(0xe6edf7, { roughness: 1 }), snow2 = mat(0xcdd9ec, { roughness: 1 });
  {
    const g = put(WOOD, new THREE.Mesh(new THREE.PlaneGeometry(90, 60), snowM), 0, 0, -4, false);
    g.rotation.x = -Math.PI / 2;
    for (let i = 0; i < 46; i++) { // drifts
      const s = sph(WOOD, .35 + rnd() * .7, i % 2 ? snowM : snow2, -18 + rnd() * 36, -.1, -13 + rnd() * 11, 10, 8);
      s.scale.set(1.6, .32, 1); s.castShadow = false;
    }
  }
  const trunkM = mat(0x3d2c1e), pineA = mat(0x1e3a2a, { flatShading: true }), pineB = mat(0x2a4a34, { flatShading: true });
  function pine(p, x, z, h, lean = 0) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.z = lean; p.add(g);
    cyl(g, .09, .17, h * .42, trunkM, 0, h * .21, 0, 7);
    for (let i = 0; i < 4; i++) {
      const u = i / 4, r = (1.55 - u * 1.05) * h / 6.5, y = h * (.3 + u * .58);
      const c = put(g, new THREE.Mesh(new THREE.ConeGeometry(r, h * .34, 9), i % 2 ? pineA : pineB), 0, y, 0);
      const cap = put(g, new THREE.Mesh(new THREE.ConeGeometry(r * .82, h * .12, 9), snowM), 0, y + h * .1, 0);
      cap.castShadow = false; c.rotation.y = i * .7;
    }
    return g;
  }
  for (let i = 0; i < 34; i++) {
    let x = -20 + rnd() * 40; const z = -7.5 - rnd() * 10;
    pine(WOOD, x, z, 5.5 + rnd() * 4.5, (rnd() - .5) * .07);
  }
  for (let i = 0; i < 10; i++) { // side pines, lane kept clear in the middle
    const s = i % 2 ? 1 : -1;
    pine(WOOD, s * (8.5 + rnd() * 7), -3 + rnd() * 6, 6 + rnd() * 4, (rnd() - .5) * .07);
  }
  const heroPine = pine(WOOD, -3.1, -4.6, 7.6, .03);   // the tree he comes through
  pine(WOOD, 4.6, -5.6, 7.0, -.04);
  // snapped branches that fly at the impact
  const branches = [];
  for (let i = 0; i < 10; i++) {
    const g = new THREE.Group();
    const b = cyl(g, .03, .06, 1.5, trunkM, 0, 0, 0, 6); b.rotation.z = Math.PI / 2;
    for (let j = 0; j < 3; j++) {
      const c = put(g, new THREE.Mesh(new THREE.ConeGeometry(.34, .9, 7), pineB), -.5 + j * .5, .12, 0);
      c.rotation.z = -1.1;
    }
    g.userData = { a: rnd() * Math.PI * 2, v: 1.6 + rnd() * 2.4, spin: (rnd() - .5) * 9, y0: 3 + rnd() * 3 };
    WOOD.add(g); branches.push(g);
  }
  // snow crater + burst puffs
  const crater = put(WOOD, new THREE.Mesh(new THREE.CircleGeometry(1.5, 24), snow2), .2, .04, .4, false);
  crater.rotation.x = -Math.PI / 2;
  const rim = put(WOOD, new THREE.Mesh(new THREE.TorusGeometry(1.5, .22, 8, 24), snowM), .2, .05, .4);
  rim.rotation.x = Math.PI / 2; rim.scale.set(1, .8, .32);
  const puffs = [];
  for (let i = 0; i < 22; i++) {
    const m = sph(WOOD, .3, basic(0xf2f6ff, { transparent: true, opacity: .95, depthWrite: false }), 0, -50, 0, 9, 7);
    m.castShadow = false; m.userData = { a: rnd() * Math.PI * 2, v: 1.4 + rnd() * 2.6, up: 2 + rnd() * 2.6 };
    puffs.push(m);
  }
  // falling snow
  let snowPts, snowBase;
  {
    const n = 420; snowBase = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { snowBase[i * 3] = -14 + rnd() * 28; snowBase[i * 3 + 1] = rnd() * 11; snowBase[i * 3 + 2] = -9 + rnd() * 14; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(snowBase.slice(), 3));
    snowPts = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: .09, transparent: true, opacity: .9 }));
    WOOD.add(snowPts);
  }
  // wreck: broken, charred Lancaster in the snow
  const WRECK = new THREE.Group(); WOOD.add(WRECK);
  {
    const char = mat(0x3d3a33, { roughness: 1 }), char2 = mat(0x504c42, { roughness: 1 });
    const body = put(WRECK, new THREE.Mesh(new THREE.CapsuleGeometry(.62, 4.4, 6, 12), char), 0, .75, 0);
    body.rotation.set(.15, .5, Math.PI / 2 - .18);
    const wing = box(WRECK, 1.7, .13, 5.2, char2, .6, 1.5, -1.2); wing.rotation.set(.5, .3, .35);
    const fin = box(WRECK, .95, 1.5, .1, char, -2.7, 1.5, .8); fin.rotation.set(0, .5, .28);
    roundel(WRECK, -2.55, 1.6, 1.05, .3, 1);
    const nac = put(WRECK, new THREE.Mesh(new THREE.CapsuleGeometry(.3, 1.4, 5, 10), char2), 2.2, .45, 1.4);
    nac.rotation.set(0, .8, Math.PI / 2);
    for (let i = 0; i < 14; i++) { // debris
      const d = box(WRECK, .3 + rnd() * .7, .08, .25 + rnd() * .5, i % 2 ? char : char2, -3.5 + rnd() * 7, .12, -2 + rnd() * 4.5);
      d.rotation.set(rnd() * .5, rnd() * 3, rnd() * .5);
    }
    for (let i = 0; i < 8; i++) { const s = sph(WRECK, .5 + rnd() * .6, snowM, -3 + rnd() * 6, .25, -1.5 + rnd() * 3, 9, 7); s.scale.set(1.5, .4, 1); }
    WRECK.position.set(4.4, 0, -4.6); WRECK.scale.setScalar(.88);
  }
  // harness (straps in the snow) + ripcord (ring + cable)
  const harness = new THREE.Group(); WOOD.add(harness);
  {
    const strap = mat(0x6b5a38, { roughness: 1 });
    for (const [x, z, r, ry] of [[0, 0, .42, 0], [.35, .2, .3, .8], [-.3, .25, .26, 2.1]]) {
      const t = put(harness, new THREE.Mesh(new THREE.TorusGeometry(r, .055, 7, 20), strap), x, .1, z);
      t.rotation.set(Math.PI / 2 - .25, ry, 0);
    }
    box(harness, .3, .1, .22, mat(0xb9bdc6, { metalness: .8, roughness: .35 }), 0, .16, .1); // buckle
    box(harness, .12, .05, 1.1, strap, .55, .07, .5).rotation.y = .7;
    box(harness, .12, .05, .9, strap, -.55, .07, .4).rotation.y = -.6;
  }
  const ripcord = new THREE.Group(); WOOD.add(ripcord);
  {
    const steel = mat(0xc8ccd4, { metalness: .85, roughness: .25 });
    put(ripcord, new THREE.Mesh(new THREE.TorusGeometry(.19, .04, 8, 20), steel), 0, 0, 0);
    const cable = cyl(ripcord, .022, .022, 1.3, steel, .45, -.5, 0, 6); cable.rotation.z = .8;
    box(ripcord, .16, .3, .08, mat(0xb8242a), -.05, .28, 0);
  }
  // certificate with readable print
  const cert = new THREE.Group(); ctx.scene.add(cert);
  let certStamp;
  {
    const c = document.createElement('canvas'); c.width = 512; c.height = 384;
    const g = c.getContext('2d');
    g.fillStyle = '#efe6cf'; g.fillRect(0, 0, 512, 384);
    g.strokeStyle = '#5a4a30'; g.lineWidth = 6; g.strokeRect(18, 18, 476, 348);
    g.lineWidth = 2; g.strokeRect(32, 32, 448, 320);
    g.fillStyle = '#2c2620'; g.textAlign = 'center';
    g.font = '700 34px Georgia, serif'; g.fillText('BESCHEINIGUNG', 256, 86);
    g.font = '400 25px Georgia, serif'; g.fillText('Nicholas Alkemade', 256, 140);
    g.font = '900 62px Georgia, serif'; g.fillText('18,000 FEET', 256, 222);
    g.font = '700 30px Georgia, serif'; g.fillText('WITHOUT A PARACHUTE', 256, 272);
    g.font = '400 24px Georgia, serif'; g.fillText('March 1944', 256, 322);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const paper = put(cert, new THREE.Mesh(new THREE.PlaneGeometry(1.75, 1.31),
      new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: .9 })), 0, 0, 0);
    paper.castShadow = false;
    certStamp = put(cert, new THREE.Mesh(new THREE.CircleGeometry(.2, 22),
      basic(0x8a2a2a, { transparent: true, opacity: .88 })), .58, -.4, .02, false);
    const ring = put(certStamp, new THREE.Mesh(new THREE.TorusGeometry(.15, .018, 6, 20), basic(0xefe6cf)), 0, 0, .01, false);
    ring.castShadow = false;
  }
  // search lamps
  const lamps = [];
  for (let i = 0; i < 3; i++) {
    const g = new THREE.Group();
    cyl(g, .09, .12, .3, darkMetal, 0, 0, 0, 10).rotation.z = Math.PI / 2;
    const lens = put(g, new THREE.Mesh(new THREE.CircleGeometry(.11, 14), basic(0xfff0b8)), .16, 0, 0, false);
    lens.rotation.y = Math.PI / 2;
    const beam = new THREE.Mesh(new THREE.ConeGeometry(.85, 3.6, 14, 1, true),
      basic(0xffe9a8, { transparent: true, opacity: .11, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    beam.position.set(1.95, -.35, 0); beam.rotation.z = Math.PI / 2 + .18; g.add(beam);
    ctx.scene.add(g); lamps.push(g);
  }

  // ================= cast =================
  const heroDef = MIL.airman_fly;
  const hero = R6.make(ctx, heroDef);
  const officer = R6.make(ctx, MIL.officer_war);
  const searchers = [0, 1, 2].map(i => R6.make(ctx, vary('soldier_fi', i + 5)));
  const E = (def, name, t, s) => R6.expr({ ...exOf(def, name, R6.EX), blink: R6.blink(t, s) });

  function fallPose(t, x, y, z, k = 1, expr = 'scared') {
    // tumbling free-fall: torso rolls/leans, arms windmill, legs kick
    hero.mesh.visible = true;
    const w = t * 3.4;
    let H = R6.stand(hero.G, [x, y, z], 1.05 + Math.sin(w * .5) * .35, t, { seed: 3 });
    H.lean = (.35 + Math.sin(w) * .55) * k;
    H.roll = Math.sin(w * .82 + 1.2) * .75 * k;
    H.twist = Math.sin(w * 1.3) * .4 * k;
    H.hands = {
      L: { p: V(x - .72, y + 1.35 + Math.sin(w * 1.7) * .62 * k, z + .35), kind: 'open', palm: V(0, 0, 1) },
      R: { p: V(x + .72, y + 1.35 + Math.cos(w * 1.55) * .62 * k, z + .35), kind: 'open', palm: V(0, 0, 1) },
    };
    H.feet = {
      L: { ank: V(x - .42, y + .12 + Math.max(0, Math.sin(w * 1.9)) * .5 * k, z + .15), pitch: .5 },
      R: { ank: V(x + .45, y + .1 + Math.max(0, Math.cos(w * 1.7)) * .5 * k, z - .1), pitch: .5 },
    };
    H.head = { yaw: Math.sin(w) * .3, pitch: -.15, tilt: Math.sin(w * .8) * .25 };
    hero.draw({ ...H, E: E(heroDef, expr, t, 3) }, { t });
  }
  function heroAt(t, x, y, z, expr = 'calm', o = {}) {
    hero.mesh.visible = true;
    let H = R6.stand(hero.G, [x, y, z], o.yaw ?? 1.0, t, { seed: 3 });
    Object.assign(H, o.pose || {});
    if (o.hands) H.hands = o.hands;
    if (o.feet) H.feet = o.feet;
    if (o.head) H.head = o.head;
    hero.draw({ ...H, E: E(heroDef, expr, t, 3) }, { t });
    return H;
  }
  function lyingHero(t, x, z, sitU = 0, expr = 'tired') {
    // sitU 0 = flat in the snow, 1 = sitting up clutching his knee
    hero.mesh.visible = true;
    let H = R6.stand(hero.G, [x, 0, z], 1.05, t, { seed: 3 });
    H.hipY = lerp(.16, .3, sitU);
    H.lean = lerp(-1.25, .38, sitU);          // flat on his back -> hunched forward
    H.roll = lerp(.35, .05, sitU);
    H.feet = {
      L: { ank: V(x - .35, .1, z + .85), pitch: .3 },
      R: { ank: V(x + .5, .12, z + .7), pitch: .6 },
    };
    H.hands = {
      L: { p: V(x - lerp(.75, .3, sitU), lerp(.18, .55, sitU), z + lerp(.1, .65, sitU)), kind: 'open' },
      R: { p: V(x + lerp(.8, .42, sitU), lerp(.15, .5, sitU), z + lerp(-.1, .6, sitU)), kind: 'open' },
    };
    H.head = { yaw: .1, pitch: lerp(-.3, .25, sitU), tilt: lerp(.3, 0, sitU) };
    hero.draw({ ...H, E: E(heroDef, expr, t, 3) }, { t });
  }

  // ================= overlay text =================
  const ov = document.createElement('canvas'); ov.width = 1080; ov.height = 1920;
  ov.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:4;pointer-events:none';
  document.body.appendChild(ov);
  const og = ov.getContext('2d');
  const fmt = n => Math.round(n).toLocaleString('en-US');
  function overlay(t) {
    og.setTransform(1, 0, 0, 1, 0, 0); og.globalAlpha = 1; og.clearRect(0, 0, 1080, 1920);
    const big = (txt, y, size, col = '#fff', alpha = 1, rot = 0) => {
      og.save(); og.globalAlpha = alpha; og.translate(540, y); og.rotate(rot);
      og.font = `900 ${size}px Montserrat, sans-serif`; og.textAlign = 'center'; og.textBaseline = 'middle';
      og.lineJoin = 'round'; og.strokeStyle = 'rgba(5,8,16,.88)'; og.lineWidth = size / 7;
      og.strokeText(txt, 0, 0); og.fillStyle = col; og.fillText(txt, 0, 0); og.restore();
    };
    if (t < L.TLE(2)) { big('18,000 FEET', 195, 148, '#ffd27a'); big('NO PARACHUTE', 355, 126); }
    if (t >= L.T(10) && t < L.TLE(3)) big('GERMANY · 1944', 300, 104);
    if (t >= L.T(16) && t < L.TLE(4)) big('TRAPPED', 300, 150, '#ffb3a7');
    if (t >= L.T(21) && t < L.TLE(5)) {
      big('18,000 FEET', 255, 132, '#ffd27a'); big('BELOW HIM', 400, 76);
      og.save(); og.strokeStyle = 'rgba(255,210,122,.9)'; og.lineWidth = 7; og.setLineDash([26, 22]);
      const u = ss(seg(t, L.T(21), L.T(27)));
      og.beginPath(); og.moveTo(918, 520); og.lineTo(918, 520 + u * 980); og.stroke();
      og.setLineDash([]); og.fillStyle = '#ffd27a';
      og.beginPath(); og.moveTo(918, 545 + u * 980); og.lineTo(882, 490 + u * 980); og.lineTo(954, 490 + u * 980); og.closePath(); og.fill();
      og.restore();
    }
    if (t >= L.T(32) && t < L.TLE(6)) big('TOO CRAMPED', 300, 118);
    if (t >= L.T(43) && t < L.TLE(7)) big('ON FIRE', 300, 158, '#ff9a4a');
    if (t >= L.T(48) && t < L.T(53)) big('STAY AND BURN?', 300, 98, '#ffb3a7');
    if (t >= L.T(53) && t < L.TLE(8)) big('OR FALL?', 300, 150, '#ffd27a');
    if (t >= L.T(57) && t < L.TLE(9)) big('HE JUMPED', 300, 146, '#ffd27a');
    if (t >= L.T(59) && t < L.TLE(10)) {
      const u = clamp01(seg(t, L.T(59), L.TLE(10)));
      const alt = 18000 * (1 - Math.pow(u, 1.35) * .94);
      big(fmt(alt), 320, 215, '#ffd27a'); big('FEET', 505, 82);
    }
    if (t >= L.T(68) && t < L.T(71)) big('PINE BRANCHES', 300, 104);
    if (t >= L.T(71) && t < L.TLE(11)) { big('18 INCHES', 280, 132, '#ffd27a'); big('OF SNOW', 425, 88); }
    if (t >= L.T(75) && t < L.TLE(12)) big('3 HOURS LATER', 300, 110);
    if (t >= L.T(90) && t < L.TLE(14) + .25) big('ALIVE', 340, 230, '#ffd27a', ss(seg(t, L.T(90), L.T(90) + .3)), -.03);
    if (t >= L.T(92) && t < L.TLE(15)) big('SEARCHED FOR PROOF', 300, 82);
    if (t >= L.T(99) && t < L.T(104)) big('HIS HARNESS', 300, 108, '#ffd27a');
    if (t >= L.T(104) && t < L.TLE(16)) big('THE RIPCORD', 300, 108, '#ffd27a');
    if (t >= L.T(110) && t < L.TLE(17)) big('A CERTIFICATE', 285, 104);
    if (t >= L.T(115) && t < L.T(118)) big('18,000 FEET', 320, 140, '#ffd27a');
    if (t >= L.T(118) && t < L.T(120)) big('NO PARACHUTE', 330, 120);
    if (t >= L.T(120) && t <= L.DUR) big('HE LIVED', 350, 195, '#ffd27a', ss(seg(t, L.T(120), L.T(120) + .35)), -.035);
  }

  // [t0,t1,camA,camB,state,focus]
  const SHOTS = [
    [0, L.TLE(2), [2.3, 3.5, 11.2, -.4, 3.2, -1, 50], [1.9, 3.2, 10.2, -.2, 3.0, -1, 50], 'moon', [0, 3.2, 0]],
    [L.TLE(2), L.TLE(3), [3.6, 3.3, 12.6, 0, 3.2, -3, 50], [3.1, 3.1, 11.7, 0, 3.2, -3, 50], 'moon', [0, 3.4, -3]],
    [L.TLE(3), L.TLE(4), [1.7, 3.5, 8.4, -.6, 3.3, -1, 48], [1.45, 3.35, 7.7, -.6, 3.3, -1, 48], 'moon', [-.6, 3.3, -1]],
    [L.TLE(4), L.TLE(5), [1.9, 3.0, 13.4, -.3, 2.6, -3, 52], [1.6, 2.7, 12.5, -.3, 2.4, -3, 52], 'moon', [0, 3, -3]],
    [L.TLE(5), L.TLE(6),  [1.6, 2.1, 5.6, -.05, 1.7, -1, 48], [1.4, 1.98, 5.2, -.05, 1.75, -1, 48], 'moon', [0, 1.8, -1]],
    [L.TLE(6), L.TLE(7), [2.0, 2.25, 8.0, .15, 1.6, -1, 50], [1.8, 2.12, 7.4, .15, 1.65, -1, 50], 'moon', [.2, 1.6, -1]],
    [L.TLE(7), L.TLE(8), [1.9, 3.6, 9.2, -.5, 3.4, -1, 50], [1.6, 3.45, 8.5, -.5, 3.3, -1, 50], 'moon', [-.5, 3.4, -1]],
    [L.TLE(8), L.TLE(9), [2.0, 3.6, 9.8, -.3, 3.3, -1, 50], [1.7, 3.3, 9.0, -.2, 3.1, -1, 50], 'moon', [0, 3.2, 0]],
    [L.TLE(9), L.TLE(10), [1.9, 2.95, 7.4, 0, 2.8, 0, 50], [1.6, 2.85, 6.8, 0, 2.8, 0, 50], 'moon', [0, 2.8, 0]],
    [L.TLE(10), L.TLE(11), [3.0, 4.8, 10.8, -.4, 3.4, -1, 52], [2.5, 2.5, 8.8, 0, 1.5, -1, 52], 'moon', [0, 2, -1]],
    [L.TLE(11), L.TLE(14), [2.1, 2.0, 7.0, .1, 1.05, 0, 48], [1.85, 1.85, 6.4, .1, 1.05, 0, 48], 'dawn', [.1, 1, 0]],
    [L.TLE(14), L.TLE(15), [3.2, 2.6, 9.6, -.3, 1.5, -2, 50], [2.8, 2.45, 8.9, -.3, 1.5, -2, 50], 'day', [0, 1.5, -2]],
    [L.TLE(15), L.T(104), [.4, 2.1, 7.2, -2.3, 1.1, -.6, 50], [.1, 1.95, 6.6, -2.3, 1.1, -.6, 50], 'day', [-2.3, 1.1, -.6]],
    [L.T(104), L.TLE(16), [4.9, 2.3, 7.8, 2.5, 1.25, -1.6, 50], [4.6, 2.15, 7.2, 2.5, 1.25, -1.6, 50], 'day', [2.5, 1.2, -1.6]],
    [L.TLE(16), L.TLE(17), [2.3, 2.2, 7.6, .1, 1.55, -1, 48], [2.0, 2.05, 7.0, .1, 1.55, -1, 48], 'day', [.1, 1.6, -1]],
    [L.TLE(17), L.DUR, [2.1, 2.1, 7.2, .1, 1.5, -1.2, 48], [1.75, 1.95, 6.3, .1, 1.5, -1, 48], 'dawn', [.1, 1.6, -1]],
  ];
  const shotAt = t => { let s = SHOTS[0]; for (const q of SHOTS) if (t >= q[0]) s = q; return s; };
  const camAt = t => { const s = shotAt(t), u = ss(seg(t, s[0], s[1])); return s[2].map((a, i) => lerp(a, s[3][i], u)); };

  let curState = '';
  function update(ts, tc) {
    const t = tc, s = shotAt(t), idx = SHOTS.indexOf(s);
    place(ctx, camAt(ts));
    if (s[4] !== curState) { ctx.setState(s[4], false, true); curState = s[4]; ctx.setShadow({ cx: 0, cz: -2, half: 30, dist: 110 }); }
    overlay(t);

    // defaults: everything off, each shot switches its stage on
    plane.visible = false; TURRET.visible = FUSE.visible = WOOD.visible = FAR.visible = false;
    SKY.visible = true; cert.visible = false; BACK.visible = idx <= 9; WRECK.visible = idx >= 11 && idx <= 14;
    hero.mesh.visible = officer.mesh.visible = false;
    searchers.forEach(p => p.mesh.visible = false);
    lamps.forEach(l => l.visible = false);
    silhouettes.forEach(g => g.visible = false);
    beams.forEach(b => b.visible = false);
    flaks.forEach(f => f.visible = false);
    streaks.forEach(m => m.visible = false);
    fireLight.intensity = 0; fireAt(t, []);
    branches.forEach(b => b.visible = false);
    puffs.forEach(p => p.visible = false);
    harness.visible = ripcord.visible = false;
    clouds.forEach((c, i) => {   // slow drift by default
      c.visible = true;
      c.position.set(c.userData.x - ((t * .55 + i * 3) % 7), c.userData.y, c.userData.z);
      c.scale.setScalar(c.userData.s);
    });

    if (idx === 0) { // HOOK: burning Lancaster, the man already falling below it
      const u = clamp01(seg(t, 0, L.TLE(2)));
      setPlane(t, lerp(-.4, 1.5, u), 5.6 - u * .5, -3.6, .3, -.12, .88, 1.1);
      const d = Math.pow(clamp01(seg(t, .15, L.TLE(2))), 1.25);
      fallPose(t, lerp(-1.7, -.05, d), lerp(3.4, .6, d), lerp(.6, 2.2, d), .65 + d * .5);
      streaks.forEach(m => { m.visible = d > .25; m.position.set(m.userData.x, ((m.userData.y + t * m.userData.v) % 12) - 2, m.userData.z); });
    } else if (idx === 1) { // Germany, 1944: the stream, searchlights, flak
      const u = clamp01(seg(t, L.TLE(2), L.TLE(3)));
      FAR.visible = true; FAR.position.set(0, -4.6, -2);
      setPlane(t, lerp(-2.0, .8, u), 4.5, -3.6, .32, -.06, .9, .6);
      silhouettes.forEach((g, i) => {
        g.visible = true;
        g.position.set(-8 + i * 6.5 + u * 3 + Math.sin(t + i) * .2, 7.2 - i * 1.1, -11 - i * 2.5);
        g.rotation.set(0, .45, -.04); g.scale.setScalar(.9 - i * .14);
      });
      beams.forEach((b, i) => { b.visible = true; b.rotation.z = Math.sin(t * .7 + i * 1.7) * .42; b.rotation.x = Math.cos(t * .5 + i) * .14; });
      flaks.forEach(f => {
        const ph = (t * .5 + f.userData.ph) % 1;
        f.visible = true; f.position.set(f.userData.x, f.userData.y, f.userData.z);
        f.scale.setScalar(.4 + ph * 1.7); f.material.opacity = .85 * (1 - ph);
        f.material.color.setHex(ph < .12 ? 0xffb03a : 0x22242e);
      });
    } else if (idx === 2) { // trapped in the rear turret, fire eating forward
      const u = clamp01(seg(t, L.TLE(3), L.TLE(4)));
      setPlane(t, lerp(2.4, 3.0, u), 3.8, -3.6, .28, -.1, 1.0, .85 + u * .45);
      const shake = Math.sin(t * 23) * .035;
      heroAt(t, -.95 + shake, 2.85, -.7, 'scared', {
        yaw: 1.15, pose: { hipY: .52, lean: .3, roll: Math.sin(t * 13) * .06 },
        hands: {
          L: { p: V(-1.55, 3.95 + Math.sin(t * 9) * .14, -.2), kind: 'open', palm: V(0, 0, 1) },
          R: { p: V(-.35, 4.0 + Math.cos(t * 10) * .14, -.2), kind: 'open', palm: V(0, 0, 1) },
        },
        feet: { L: { ank: V(-1.25, 2.92, -.15), pitch: .4 }, R: { ank: V(-.65, 2.92, -.15), pitch: .4 } },
        head: { yaw: Math.sin(t * 2.2) * .45, pitch: .05, tilt: 0 },
      });
    } else if (idx === 3) { // 18,000 feet below: plane / clouds / tiny ground
      const u = clamp01(seg(t, L.TLE(4), L.TLE(5)));
      FAR.visible = true; FAR.position.set(0, -2.4, -1);
      setPlane(t, lerp(-1.8, .6, u), 6.1, -4, .32, -.1, .85, 1.1);
      clouds.forEach((c, i) => {
        c.position.set(-12 + (i * 1.55) % 24 - u * 3, i % 3 === 0 ? 4.4 : i % 3 === 1 ? 2.2 : .4, -9 - (i % 4) * 1.6);
        c.scale.setScalar(.9 + (i % 4) * .22);
      });
      const d = clamp01(seg(t, L.T(21), L.T(27)));
      streaks.slice(0, 10).forEach((m, i) => {
        m.visible = true; m.material.opacity = .8;
        m.position.set(-3 + i * .7, lerp(6.4, -1.4, clamp01(d * 1.25 - i * .03)), -2.5);
      });
    } else if (idx === 4) { // the turret was too cramped for a parachute
      TURRET.visible = true;
      const shake = Math.sin(t * 21) * .03, squeeze = ss(seg(t, L.T(32), L.T(36)));
      heroAt(t, shake, .72, -.55, 'worry', {
        yaw: 1.05, pose: { hipY: .42, lean: .42 + squeeze * .18, roll: Math.sin(t * 7) * .05 },
        hands: {
          L: { p: V(-.62, 1.75, .15), kind: 'grip' },
          R: { p: V(.62, 1.75, .15), kind: 'grip' },
        },
        feet: { L: { ank: V(-.4, .82, .35), pitch: .7 }, R: { ank: V(.42, .82, .35), pitch: .7 } },
        head: { yaw: Math.sin(t * 1.8) * .5, pitch: .12, tilt: .12 },
      });
      fireAt(t, [[3.4, .3, -1.6, .5], [-3.6, .2, -1.8, .4]], .8);
    } else if (idx === 5) { // stored in the fuselage, and it was on fire
      FUSE.visible = true;
      const u = ss(seg(t, L.T(37), L.T(43)));
      const recoil = ss(seg(t, L.T(46), L.TLE(7)));
      const x = lerp(-2.2, .1, u) - recoil * .65;
      heroAt(t, x, 0, .1, recoil > .3 ? 'scared' : 'effort', {
        yaw: 1.15, pose: { lean: .38 - recoil * .55, roll: Math.sin(t * 15) * .05, crouch: .9 },
        hands: {
          L: { p: V(x + lerp(.75, .25, recoil), 1.35 + recoil * .45, .55), kind: 'open', palm: V(0, 0, 1) },
          R: { p: V(x + lerp(.95, .55, recoil), 1.15 + recoil * .6, .45), kind: 'open', palm: V(0, 0, 1) },
        },
        feet: { L: { ank: V(x - .35, .08, .25) }, R: { ank: V(x + .4, .08, -.15) } },
        head: { yaw: .35, pitch: .08, tilt: 0 },
      });
      const fk = .38 + ss(seg(t, L.T(42), L.T(46))) * .62;
      fireAt(t, [[1.35, 1.0, -.7, .4], [2.4, .15, -1.2, .55], [3.3, .4, -1.6, .65], [1.9, .1, .2, .35]], fk);
    } else if (idx === 6) { // stay in the burning aircraft, or fall without it
      const u = clamp01(seg(t, L.TLE(7), L.TLE(8)));
      FAR.visible = true; FAR.position.set(0, -6.5, -3);
      setPlane(t, lerp(2.3, 2.9, u), 4.2, -3.6, .28, -.13, 1.0, 1.25);
      const look = ss(seg(t, L.T(53), L.T(56)));   // turns from the fire to the drop
      heroAt(t, -1.05, 3.2, -.6, 'gulp', {
        yaw: lerp(.45, 1.2, look), pose: { hipY: .55, lean: lerp(.15, .55, look), roll: Math.sin(t * 17) * .04 },
        hands: {
          L: { p: V(-.45, 4.3, -.8), kind: 'grip' },
          R: { p: V(-.3, 3.75, -.25), kind: 'grip' },
        },
        feet: { L: { ank: V(-1.32, 3.28, -.3), pitch: .5 }, R: { ank: V(-.78, 3.26, -.8), pitch: .5 } },
        head: { yaw: lerp(.7, -.1, look), pitch: lerp(0, .55, look), tilt: 0 },
      });
    } else if (idx === 7) { // Alkemade jumped
      const u = clamp01(seg(t, L.TLE(8), L.TLE(9)));
      setPlane(t, lerp(2.3, 6.0, u), lerp(4.3, 5.9, u), -3.6, .3, -.16, 1.0, 1.3);
      const d = Math.pow(clamp01(seg(t, L.T(57) + .18, L.TLE(9))), 1.5);
      if (d < .04) {
        heroAt(t, -1.15, 3.35, -.5, 'gulp', {
          yaw: 1.15, pose: { hipY: .5, lean: .6 },
          hands: { L: { p: V(-.55, 4.4, -.7), kind: 'grip' }, R: { p: V(-.45, 3.9, -.15), kind: 'grip' } },
          feet: { L: { ank: V(-1.42, 3.43, -.2), pitch: .6 }, R: { ank: V(-.9, 3.41, -.7), pitch: .6 } },
          head: { yaw: 0, pitch: .5, tilt: 0 },
        });
      } else fallPose(t, lerp(-1.15, -.1, d), lerp(3.35, .5, d), lerp(-.5, 1.6, d), .5 + d * .7);
      streaks.forEach(m => { m.visible = d > .2; m.position.set(m.userData.x, ((m.userData.y + t * m.userData.v) % 12) - 2, m.userData.z); });
    } else if (idx === 8) { // he fell eighteen thousand feet
      const u = clamp01(seg(t, L.TLE(9), L.TLE(10)));
      fallPose(t, Math.sin(t * 1.6) * .55, 1.95 + Math.sin(t * 2.3) * .22, .6, 1.15);
      clouds.forEach((c, i) => {   // cloud layers rush UP past him
        const y = ((c.userData.y + 4 + (t - L.TLE(9)) * (5.5 + (i % 4) * 1.6)) % 15) - 4;
        c.position.set(c.userData.x * .8, y, c.userData.z + 2.5);
        c.scale.setScalar(c.userData.s * 1.15);
      });
      streaks.forEach(m => {
        m.visible = true; m.material.opacity = .7;
        m.position.set(m.userData.x, ((m.userData.y + t * m.userData.v * 1.7) % 12) - 2.5, m.userData.z + 1.5);
        m.scale.y = 1.6;
      });
      setPlane(t, lerp(3.5, 6.5, u), lerp(7.6, 9.5, u), -9, .5, -.2, .55, 1.2); // the Lancaster gone above
    } else if (idx === 9) { // through pine branches into eighteen inches of snow
      WOOD.visible = true; SKY.visible = true;
      clouds.forEach(c => c.visible = false);
      const hit = L.T(70) + .35;
      const d = Math.pow(clamp01(seg(t, L.TLE(10), hit)), 1.35);
      heroPine.rotation.z = .03 + (t > L.T(68) ? Math.sin((t - L.T(68)) * 9) * .05 * Math.exp(-(t - L.T(68)) * 1.4) : 0);
      if (t < hit) fallPose(t, lerp(-1.5, .2, d), lerp(6.6, .15, d), lerp(-1.2, .4, d), 1.05 - d * .3);
      else lyingHero(t, .2, .4, 0, 'tired');
      branches.forEach(b => {   // snapped branches burst out, then drop
        const bt = t - L.T(68) - .1;
        b.visible = bt > 0;
        if (bt <= 0) return;
        const y = Math.max(.18, b.userData.y0 + bt * 1.2 - bt * bt * 2.6);
        b.position.set(-1.2 + Math.cos(b.userData.a) * b.userData.v * Math.min(bt, 1.1), y,
          -1.6 + Math.sin(b.userData.a) * b.userData.v * Math.min(bt, 1.1) * .7 + 1);
        b.rotation.set(bt * b.userData.spin * .5, b.userData.a, bt * b.userData.spin);
      });
      puffs.forEach(p => {      // snow burst, sober and soft
        const bt = t - hit;
        p.visible = bt > 0 && bt < 1.6;
        if (!p.visible) return;
        p.position.set(.2 + Math.cos(p.userData.a) * p.userData.v * bt,
          .25 + p.userData.up * bt - bt * bt * 2.2, .4 + Math.sin(p.userData.a) * p.userData.v * bt * .75);
        p.scale.setScalar(.45 + bt * .9); p.material.opacity = .8 * (1 - bt / 1.6);
      });
      streaks.forEach(m => { m.visible = t < L.T(68); m.position.set(m.userData.x, ((m.userData.y + t * m.userData.v * 1.5) % 12) - 1, m.userData.z); });
    } else if (idx >= 10) {
      WOOD.visible = true; clouds.forEach(c => c.visible = false);
      heroPine.rotation.z = .03;
      { // snowfall
        const pos = snowPts.geometry.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          pos.setX(i, snowBase[i * 3] + Math.sin(t * .9 + i) * .35);
          pos.setY(i, ((snowBase[i * 3 + 1] - t * .85) % 11 + 11) % 11);
        }
        pos.needsUpdate = true;
      }
      branches.forEach((b, i) => { // fallen branches around the crater
        b.visible = true;
        b.position.set(-2.2 + (i % 5) * 1.05, .13, -1.8 + Math.floor(i / 5) * 1.5); b.scale.setScalar(.55);
        b.rotation.set(0, i * 1.3, .08);
      });
      if (idx === 10) { // three hours later ... alive
        const sit = ss(seg(t, L.T(79), L.T(84)));
        const rise = ss(seg(t, L.T(90) - .35, L.TLE(14)));
        if (rise < .05) lyingHero(t, .2, .4, sit, sit > .4 ? 'worry' : 'tired');
        else heroAt(t, .2, 0, .4, 'surprise', {
          yaw: 1.05, pose: { hipY: lerp(.34, .72, rise), lean: lerp(.45, .08, rise), roll: .1 * (1 - rise) },
          hands: {
            L: { p: V(-.45, lerp(.6, 1.75, rise), .8), kind: 'open', palm: V(0, 0, 1) },
            R: { p: V(.85, lerp(.55, 1.6, rise), .75), kind: 'open', palm: V(0, 0, 1) },
          },
          feet: { L: { ank: V(-.12, .08, .6) }, R: { ank: V(.58, .1, .25), pitch: .4 } },
          head: { yaw: .1, pitch: lerp(.2, -.35, rise), tilt: 0 },
        });
      } else if (idx === 11) { // the Gestapo searched for proof
        lyingHero(t, -4.6, -1.2, 1, 'tired');
        searchers.forEach((f, i) => {
          const u = clamp01(seg(t, L.TLE(14) + i * .18, L.TLE(15)));
          const path = q => V(3.6 - q * .95 + i * 1.4, 0, -4.0 + i * 1.8 + q * .3);
          let H = R6.walk(f.G, path, u * 6.2, { stride: .9, lean: .3 });
          f.mesh.visible = true;
          const px = 3.6 - u * 6.2 * .95 + i * 1.4, pz = -4.0 + i * 1.8 + u * 6.2 * .3;
          H.hands = { ...H.hands, R: { p: V(px - .55, 1.05, pz + .35), kind: 'grip' } };
          H.head = { yaw: Math.sin(t * 1.6 + i * 2) * .55, pitch: .3, tilt: 0 };
          f.draw({ ...H, E: E(vary('soldier_fi', i + 5), 'calm', t, i + 5) }, { t });
          lamps[i].visible = true;
          lamps[i].position.set(px - .62, 1.05, pz + .38);
          lamps[i].rotation.set(0, Math.PI + Math.sin(t * 1.6 + i * 2) * .5, .12);
        });
      } else if (idx === 12 || idx === 13) { // harness in the wood, ripcord in the wreck
        harness.visible = ripcord.visible = true;
        const lift = ss(seg(t, L.T(99), L.T(102)));
        harness.position.set(-2.5, lift * 1.05, -.4);
        harness.rotation.set(lift * -1.1, .3, lift * .2);
        const lift2 = ss(seg(t, L.T(105), L.T(108)));
        ripcord.position.set(3.1, lerp(.35, 1.55, lift2), -1.1);
        ripcord.rotation.set(0, .3, lift2 * .4);
        searchers.forEach((f, i) => {
          f.mesh.visible = true;
          if (i === 0) { // kneels, lifts the harness to the light
            let H = R6.kneel(f.G, [-3.4, 0, -.2], .7, 1 - lift * .55, 'R');
            H.lean = lerp(.55, .1, lift);
            H.hands = { L: { p: V(-2.85, lerp(.35, 1.35, lift), .15), kind: 'grip' }, R: { p: V(-2.2, lerp(.3, 1.25, lift), .1), kind: 'grip' } };
            H.head = { yaw: .3, pitch: lerp(.4, -.1, lift), tilt: 0 };
            f.draw({ ...H, E: E(vary('soldier_fi', 5), lift > .5 ? 'surprise' : 'calm', t, 5) }, { t });
          } else if (i === 1) { // pulls the ripcord out of the wreck
            let H = R6.stand(f.G, [2.2, 0, -.7], .55, t, { seed: 6 });
            H.lean = lerp(.5, .05, lift2);
            H.hands = { L: { p: V(2.75, lerp(.6, 1.4, lift2), -.2), kind: 'grip' }, R: { p: V(3.15, lerp(.45, 1.6, lift2), -.5), kind: 'grip' } };
            H.head = { yaw: .3, pitch: lerp(.4, -.15, lift2), tilt: 0 };
            f.draw({ ...H, E: E(vary('soldier_fi', 6), lift2 > .5 ? 'surprise' : 'calm', t, 6) }, { t });
          } else {
            let H = R6.stand(f.G, [-.2, 0, -2.6], 1.0, t, { seed: 7 });
            H.head = { yaw: lerp(-.6, .6, ss(seg(t, L.T(102), L.T(106)))), pitch: .1, tilt: 0 };
            f.draw({ ...H, E: E(vary('soldier_fi', 7), 'calm', t, 7) }, { t });
            lamps[2].visible = true; lamps[2].position.set(.35, 1.1, -2.2); lamps[2].rotation.set(0, -.6, .1);
          }
        });
      } else if (idx === 14) { // a German certificate recorded the descent
        const u = ss(seg(t, L.T(110), L.T(113)));
        const stamp = ss(seg(t, L.T(112), L.T(112) + .45));
        officer.mesh.visible = true;
        let H = R6.stand(officer.G, [1.75, 0, -1.2], 1.35, t, { seed: 8 });
        H.lean = .12;
        H.hands = {
          L: { p: V(1.05, lerp(.9, 1.35, u), -.55), kind: 'open' },
          R: { p: V(1.55, lerp(1.9, 1.25, stamp), -.35), kind: 'fist' },
        };
        H.head = { yaw: -.35, pitch: .15, tilt: 0 };
        officer.draw({ ...H, E: E(MIL.officer_war, 'calm', t, 8) }, { t });
        heroAt(t, -1.55, 0, -.9, 'surprise', {
          yaw: .8, pose: { lean: .14, roll: .07 },
          hands: { L: { p: V(-.95, lerp(.8, 1.2, u), -.35), kind: 'open' }, R: { p: V(-1.0, .75, -.3), kind: 'open' } },
          feet: { L: { ank: V(-1.85, .08, -.6) }, R: { ank: V(-1.2, .1, -1.15), pitch: .4 } },
          head: { yaw: .4, pitch: .18, tilt: 0 },
        });
        cert.visible = true;
        cert.position.set(.15, lerp(1.15, 1.72, u), -.45);
        cert.rotation.set(lerp(-.5, -.06, u), .22, lerp(.14, -.03, u));
        cert.scale.setScalar(lerp(.8, 1.12, u));
        certStamp.visible = stamp > .55;
        searchers[0].mesh.visible = true;
        let H2 = R6.stand(searchers[0].G, [-3.6, 0, -3], 1.0, t, { seed: 5 });
        searchers[0].draw({ ...H2, E: E(vary('soldier_fi', 5), 'calm', t, 5) }, { t });
      } else { // 18,000 feet. No parachute. He lived.
        const u = clamp01(seg(t, L.TLE(17), L.DUR));
        const x = lerp(-.5, .15, u), z = lerp(-2.2, .1, u);
        const path = q => V(-.5 + q * .28, 0, -2.2 + q * .98);
        let H = R6.walk(hero.G, path, u * 2.35, { stride: .62, lean: .16, amp: .55 }); // limping home
        hero.mesh.visible = true;
        const up = ss(seg(t, L.T(120), L.T(120) + .5));
        if (up > 0) {
          H = R6.stand(hero.G, [x, 0, z], 1.08, t, { seed: 3 });
          H.lean = .05; H.roll = .06;
          H.hands = {
            L: { p: V(x - .68, lerp(.95, 2.05, up), z + .4), kind: 'open', palm: V(0, 0, 1) },
            R: { p: V(x + .68, lerp(.95, 1.95, up), z + .4), kind: 'open', palm: V(0, 0, 1) },
          };
          H.feet = { L: { ank: V(x - .3, .08, z + .25) }, R: { ank: V(x + .38, .1, z - .1), pitch: .4 } };
          H.head = { yaw: .08, pitch: -.3, tilt: 0 };
        } else H.head = { yaw: .1, pitch: -.12, tilt: 0 };
        hero.draw({ ...H, E: E(heroDef, up > .3 ? 'smile' : 'tired', t, 3) }, { t });
        cert.visible = t < L.T(120);
        cert.position.set(x + .55, 1.0, z + .45); cert.rotation.set(-.25, .35, .2); cert.scale.setScalar(.55);
        certStamp.visible = true;
      }
    }
    ctx.setFocus(V(...s[5]), { range: 3.2, max: 4 });
  }

  return {
    dur: L.DUR, camAt, update,
    cuts: SHOTS.slice(1).map(s => ({ t: s[0], why: 'new sentence moment' })),
    noDof: [], mbMin: () => 2,
  };
}
