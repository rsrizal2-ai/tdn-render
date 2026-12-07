// FB REEL #60 — "First Weapon Ever Fired From Space."
// FB 08:00 slot, premake 8 Dec 2026. Story: Reuters (1 + 4 Dec) reported
// China's Shiyan-33 satellite (launched Mar 2026, ~500 km orbit) fired a
// projectile in late Oct attempting to intercept a missile launched from
// Earth; Adm. Samuel Paparo confirmed in substance 5 Dec ("the veil on
// space-based weapons has been removed"), said China allegedly masked it
// with a surface-to-air launch. Intercept success UNPROVEN; China has NOT
// confirmed. Verified 8 Dec 2026 (Reuters; The War Zone; Aerospace Global
// News; The Aviationist) — >=2 independent sources, gate passed.
// Hook-first, payoff (hit unknown / not confirmed) middle.
// 9:16 720x1280 30fps, 1312 frames (43.63 s voiceover). Production only.
// CUTS = [0, 5.38, 14.88, 21.20, 28.94, 32.51, 37.15, 42.61, 43.63].
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, CanvasPlane, Ball, Cyl } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Building, StreetLamp, Globe } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";


const admiral: Look = { skin: "#e8b98d", body: "#1d2a4a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#c9ccd4", shoe: "#0c0c12" };
const operator: Look = { skin: "#d9a06a", body: "#8c1d2f", outfit: "shirt", shirt: "#c1272d", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const watcher: Look = { skin: "#c98f5f", body: "#2e6a8c", outfit: "shirt", shirt: "#4aa8d8", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const official: Look = { skin: "#e8b98d", body: "#2a2a3a", outfit: "suit", shirt: "#f5f7fa", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };

const Scene: React.FC<{ start: number; end: number; first?: boolean; trans?: Trans; bg: string; children: (c: Ctx) => React.ReactNode }> = ({ start, end, first, trans = "ghost", bg, children }) => {
  const from = Math.round(start * FPS) - (first ? 0 : LEAD), dur = Math.round(end * FPS) - from + TAIL;
  return <Sequence from={from} durationInFrames={dur} layout="none"><Inner from={from} first={first} trans={trans} bg={bg} children={children} /></Sequence>;
};
const Inner: React.FC<{ from: number; first?: boolean; trans: Trans; bg: string; children: (c: Ctx) => React.ReactNode }> = ({ from, first, trans, bg, children }) => {
  const f = useCurrentFrame(), t = (f + from) / FPS;
  const k = first ? 1 : clamp(f / (LEAD + 2)), ke = Easing.out(Easing.cubic)(k);
  const sc = !first && trans === "zoom" ? lerp(1.35, 1, ke) : 1;
  const tx = !first && trans === "whip" ? (1 - ke) * 720 : 0, blur = !first && trans === "whip" ? (1 - ke) * 14 : 0;
  return (
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.32) contrast(1.07) brightness(1.02)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
      <ThreeCanvas width={720} height={1280} camera={{ fov: 60, position: [0, 2, 8], near: 0.1, far: 200 }} gl={{ antialias: true }}>
        <color attach="background" args={[bg]} />{children({ t, f })}
      </ThreeCanvas>
      {!first && trans === "flash" ? <AbsoluteFill style={{ background: "#fff", opacity: 1 - clamp(f / 7) }} /> : null}
    </AbsoluteFill>
  );
};

const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ k, frame, lines, y = 11.15 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));


const Satellite = ({ p, s = 1, rotZ = 0 }: { p: V3; s?: number; rotZ?: number }) => (<group position={p} scale={[s, s, s]} rotation={[0, 0, rotZ]}>
  <Box p={[0, 0, 0]} s={[1.7, 1.7, 1.7]} color="#c9a227" line={1} />
  <Box p={[0, 0, 0.9]} s={[1.1, 1.1, 0.15]} color="#8a6d1a" line={0} />
  <Box p={[-2.5, 0, 0]} s={[3.0, 1.5, 0.18]} color="#2456c8" line={1} />
  <Box p={[2.5, 0, 0]} s={[3.0, 1.5, 0.18]} color="#2456c8" line={1} />
  <Box p={[-2.5, 0, 0.14]} s={[2.7, 0.18, 0.08]} color="#8ae8ff" line={0} />
  <Box p={[2.5, 0, 0.14]} s={[2.7, 0.18, 0.08]} color="#8ae8ff" line={0} />
  <Cyl p={[0, 1.25, 0]} rt={0.55} rb={0.18} h={0.8} color="#e8eef8" />
  <Glow p={[0, -1.15, 0.6]} r={0.55} color="#ff5a4a" o={0.8} />
</group>);
const Missile = ({ p, rotZ = -0.7, s = 1 }: { p: V3; rotZ?: number; s?: number }) => (<group position={p} scale={[s, s, s]} rotation={[0, 0, rotZ]}>
  <Cyl p={[0, 0, 0]} rt={0.42} h={3.4} color="#e8eef8" />
  <Cyl p={[0, 2.25, 0]} rt={0.03} rb={0.42} h={1.1} color="#e5233a" />
  <Box p={[-0.62, -1.55, 0]} s={[0.7, 0.9, 0.14]} color="#e5233a" line={1} />
  <Box p={[0.62, -1.55, 0]} s={[0.7, 0.9, 0.14]} color="#e5233a" line={1} />
  <Glow p={[0, -2.15, 0]} r={0.85} color="#ffb84a" o={0.85} />
</group>);
const Shot = ({ t, a, from, to }: { t: number; a: number; from: V3; to: V3 }) => {
  const k = clamp((t - a) / 0.85); if (k <= 0) return null;
  const x = lerp(from[0], to[0], k), y = lerp(from[1], to[1], k);
  return (<group>
    <Ball p={[x, y, from[2]]} r={0.34} color="#ffd36a" />
    <Glow p={[x, y, from[2] + 0.2]} r={1.15} color="#ff8a3a" o={0.8} />
    {[0.16, 0.32, 0.48].map((d) => { const kk = clamp(k - d); return <Glow key={d} p={[lerp(from[0], to[0], kk), lerp(from[1], to[1], kk), from[2] + 0.1]} r={0.55} color="#ff5a4a" o={0.45} />; })}
  </group>);
};
const Sky = ({ t }: { t: number }) => (<>
  <CanvasPlane p={[0, 8, -13]} s={[34, 34]} px={[1024, 1024]} draw={(c, W, H) => {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#05031a"); g.addColorStop(1, "#1c2a5e");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 220; i++) {
      const x = Math.abs(Math.sin(i * 127.1) * 43758.5) % 1 * W, y = Math.abs(Math.sin(i * 311.7) * 12543.8) % 1 * H * 0.82;
      const tw = 0.45 + 0.55 * Math.abs(Math.sin(t * 2 + i * 1.7));
      c.fillStyle = `rgba(255,255,240,${tw})`; c.beginPath(); c.arc(x, y, 1.4 + (i % 3), 0, 7); c.fill();
    }
  }} />
  <Globe p={[0, -4.9, -11]} r={6.2} rotY={t * 0.05} />
</>);
const Ground = ({ a, b }: { a: string; b: string }) => <Floor kind="tile" a={a} b={b} unit={2.6} w={58} d={48} />;

/* S1 0-5.38 hook: first weapon ever from space, veil gone */
const K1: Key[] = [{ t: 0, pos: [0, 4.4, 11.9], look: [0, 4.6, -6], fov: 60 }, { t: 5.38, pos: [0, 4.2, 10.5], look: [0, 4.6, -6], fov: 58 }];
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.3, 0.12], [1.2, 0.12], [3.6, 0.1]]} /><Lights warm="#ffe9c4" />
  <Ground a="#1a2340" b="#121a30" /><Sky t={t} />
  <Satellite p={[-2.5, 7.0, -5.2]} s={0.85} rotZ={-0.18} />
  <Missile p={[3.1, 5.5, -5.2]} rotZ={0.85} s={0.9} />
  <Shot t={t} a={1.15} from={[-2.6, 6.2, -4.6]} to={[3.2, 5.2, -4.6]} />
  <Person p={[-2.85, 0, -1.7]} h={4.4} look={operator} f={f} pose={{ mood: "grin", arms: "point", armK: 0.95, armR: [0.95, 0.7], lookX: 0.5 }} />
  <Person p={[2.85, 0, -1.7]} h={4.2} look={watcher} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
  {t < 3.5 ? <B k={pop(t, 0.1)} frame="#e5233a" lines={[{ t: "FIRST WEAPON", s: 118, c: "#ff9a8a" }, { t: "EVER FROM SPACE", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 3.5 ? <B k={pop(t, 3.6)} frame="#ffd36a" lines={[{ t: "AMERICA:", s: 96, c: "#ffd36a" }, { t: "THE VEIL IS GONE", s: 96, c: "#f5f7fa" }]} /> : null}
</>);

/* S2 5.38-14.88 Shiyan-33, projectile, 500 km, intercept attempt */
const K2: Key[] = [{ t: 5.38, pos: [-1.2, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 14.88, pos: [0.6, 4.2, 9.9], look: [0, 4.4, -6], fov: 58 }];
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K2} impacts={[[5.6, 0.09], [8.8, 0.12], [11.3, 0.1], [12.9, 0.1]]} /><Lights warm="#cfe8ff" />
  <Ground a="#16223e" b="#101a2e" /><Sky t={t} />
  <Satellite p={[-2.4, 6.8, -5.2]} s={0.9} rotZ={-0.12} />
  <Missile p={[3.1, 5.4, -5.2]} rotZ={0.9} s={0.9} />
  <Shot t={t} a={8.75} from={[-2.4, 6.0, -4.6]} to={[3.3, 5.0, -4.6]} />
  <Person p={[-2.85, 0, -1.7]} h={4.4} look={operator} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [0.9, 0.7], lookX: 0.5 }} />
  <Person p={[2.85, 0, -1.7]} h={4.2} look={admiral} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5, sweat: 0.7, lookX: -0.5 }} />
  {t < 8.7 ? <B k={pop(t, 5.5)} frame="#8ae8ff" lines={[{ t: "SHIYAN-33", s: 128, c: "#8ae8ff" }, { t: "LAUNCHED IN MARCH", s: 76, c: "#f5f7fa" }]} /> : null}
  {t >= 8.7 && t < 11.2 ? <B k={pop(t, 8.8)} frame="#e5233a" lines={[{ t: "FIRED A PROJECTILE", s: 84, c: "#ff9a8a" }, { t: "LATE OCTOBER", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 11.2 && t < 12.85 ? <B k={pop(t, 11.3)} frame="#ffd36a" lines={[{ t: "500 KM UP", s: 128, c: "#ffd36a" }, { t: "ABOUT 310 MILES", s: 76, c: "#f5f7fa" }]} /> : null}
  {t >= 12.85 ? <B k={pop(t, 12.95)} frame="#e5233a" lines={[{ t: "TARGET: A MISSILE", s: 84, c: "#ff9a8a" }, { t: "LAUNCHED FROM EARTH", s: 72, c: "#f5f7fa" }]} /> : null}
</>);

/* S3 14.88-21.20 payoff: hit unknown, success unproven, China not confirmed */
const K3: Key[] = [{ t: 14.88, pos: [0, 4.4, 11.1], look: [0, 4.4, -6], fov: 60 }, { t: 21.2, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[15.0, 0.1], [17.8, 0.12], [19.5, 0.12]]} /><Lights warm="#ffe9c4" />
  <Ground a="#2a2340" b="#1e1a30" /><Sky t={t} />
  <Satellite p={[0, 7.1, -6.2]} s={0.85} />
  <Glow p={[3.6, 5.0, -5.4]} r={1.5} color="#ffd36a" o={0.4} />
  <Person p={[0, 0, -2.3]} h={4.4} look={official} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: 0 }} />
  <Person p={[-2.85, 0, -1.7]} h={4.2} look={watcher} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.6, sweat: 0.8, lookX: 0.5 }} />
  <Person p={[2.85, 0, -1.7]} h={4.2} look={admiral} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
  {t < 17.7 ? <B k={pop(t, 15.0)} frame="#ffd36a" lines={[{ t: "DID IT HIT?", s: 128, c: "#ffd36a" }, { t: "NOBODY KNOWS", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 17.7 && t < 19.4 ? <B k={pop(t, 17.8)} frame="#e5233a" lines={[{ t: "NO SUCCESS", s: 118, c: "#ff9a8a" }, { t: "PROVEN", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 19.4 ? <B k={pop(t, 19.5)} frame="#8ae8ff" lines={[{ t: "CHINA:", s: 104, c: "#8ae8ff" }, { t: "NOT CONFIRMED", s: 104, c: "#f5f7fa" }]} /> : null}
</>);

/* S4 21.20-28.94 Paparo, allegedly masked, first employment */
const K4: Key[] = [{ t: 21.2, pos: [0, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 28.94, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[21.4, 0.09], [24.1, 0.1], [26.6, 0.11]]} /><Lights warm="#cfe8ff" />
  <Ground a="#1c2c4e" b="#14223e" /><Sky t={t} />
  <Satellite p={[-2.7, 7.0, -5.6]} s={0.75} rotZ={-0.15} />
  <Missile p={[3.3, 5.2, -5.4]} rotZ={0.35} s={0.85} />
  <Person p={[0, 0, -2.3]} h={4.5} look={admiral} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.95, armR: [0.95, 0.6], lookX: 0 }} />
  <Person p={[-2.85, 0, -1.7]} h={4.2} look={watcher} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5, sweat: 0.7, lookX: 0.5 }} />
  <Person p={[2.85, 0, -1.7]} h={4.2} look={operator} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: -0.5 }} />
  {t < 23.9 ? <B k={pop(t, 21.4)} frame="#8ae8ff" lines={[{ t: "ADMIRAL PAPARO", s: 96, c: "#8ae8ff" }, { t: "SAID IT OUT LOUD", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 23.9 && t < 26.5 ? <B k={pop(t, 24.0)} frame="#ffb84a" lines={[{ t: "ALLEGEDLY MASKED BY", s: 72, c: "#ffb84a" }, { t: "SURFACE-TO-AIR LAUNCH", s: 66, c: "#f5f7fa" }]} /> : null}
  {t >= 26.5 ? <B k={pop(t, 26.6)} frame="#e5233a" lines={[{ t: "FIRST EMPLOYMENT", s: 88, c: "#ff9a8a" }, { t: "OF A SPACE WEAPON", s: 84, c: "#f5f7fa" }]} /> : null}
</>);

/* S5 28.94-32.51 every orbit a battlefield */
const K5: Key[] = [{ t: 28.94, pos: [0, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 32.51, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K5} impacts={[[29.1, 0.1], [30.9, 0.12]]} /><Lights warm="#ffd8d8" />
  <Ground a="#3a1e2e" b="#2c1622" /><Sky t={t} />
  <Satellite p={[-2.8, 6.9, -5.4]} s={0.72} rotZ={0.2} />
  <Satellite p={[2.8, 7.3, -5.8]} s={0.65} rotZ={-0.25} />
  <Shot t={t} a={29.9} from={[-3.0, 6.3, -4.8]} to={[3.2, 6.8, -4.8]} />
  <Person p={[-2.85, 0, -1.7]} h={4.2} look={watcher} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.6, sweat: 0.9, lookX: 0.5 }} />
  <Person p={[2.85, 0, -1.7]} h={4.2} look={admiral} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5, sweat: 0.7, lookX: -0.5 }} />
  {t < 30.8 ? <B k={pop(t, 29.1)} frame="#ff5a9a" lines={[{ t: "SATELLITES THAT", s: 88, c: "#ff9ac4" }, { t: "SHOOT MISSILES", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 30.8 ? <B k={pop(t, 30.9)} frame="#e5233a" lines={[{ t: "EVERY ORBIT:", s: 104, c: "#ff9a8a" }, { t: "A BATTLEFIELD", s: 104, c: "#f5f7fa" }]} /> : null}
</>);

/* S6 32.51-37.15 $180B Golden Dome */
const K6: Key[] = [{ t: 32.51, pos: [0, 4.4, 11.1], look: [0, 4.4, -6], fov: 60 }, { t: 37.15, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K6} impacts={[[32.7, 0.1], [35.6, 0.11]]} /><Lights warm="#fff2c4" />
  <Ground a="#2e2a1a" b="#221e12" /><Sky t={t} />
  <Glow p={[0, 5.6, -8.6]} r={5.2} color="#ffd36a" o={0.34} />
  <Satellite p={[0, 7.2, -6.0]} s={0.85} />
  <Person p={[0, 0, -2.3]} h={4.4} look={admiral} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.95, armR: [0.95, 0.7], lookX: 0 }} />
  <Person p={[-2.85, 0, -1.7]} h={4.2} look={watcher} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: 0.5 }} />
  <Person p={[2.85, 0, -1.7]} h={4.2} look={official} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, lookX: -0.5 }} />
  {t < 35.5 ? <B k={pop(t, 32.7)} frame="#ffd36a" lines={[{ t: "$180 BILLION", s: 128, c: "#ffd36a" }, { t: "WASHINGTON SPENDS", s: 80, c: "#f5f7fa" }]} /> : null}
  {t >= 35.5 ? <B k={pop(t, 35.6)} frame="#ffd36a" lines={[{ t: "GOLDEN DOME", s: 128, c: "#ffd36a" }, { t: "ORBITAL SHIELD", s: 92, c: "#f5f7fa" }]} /> : null}
</>);

/* S7 37.15-42.61 Moscow + Beijing arsenals, next war overhead */
const K7: Key[] = [{ t: 37.15, pos: [0, 4.5, 11.5], look: [0, 4.5, -6], fov: 60 }, { t: 42.61, pos: [0, 4.3, 10.1], look: [0, 4.5, -6], fov: 58 }];
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K7} impacts={[[37.3, 0.1], [40.5, 0.12]]} /><Lights warm="#ffe9c4" />
  <Ground a="#241a30" b="#1a1226" /><Sky t={t} />
  <Satellite p={[-2.8, 7.0, -5.4]} s={0.68} rotZ={0.18} />
  <Satellite p={[2.8, 7.4, -5.8]} s={0.68} rotZ={-0.18} />
  <StreetLamp p={[-8.6, 0, -3.6]} /><StreetLamp p={[8.6, 0, -3.6]} />
  <Person p={[-2.85, 0, -1.9]} h={4.2} look={watcher} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5, sweat: 0.7, lookX: 0.5 }} />
  <Person p={[2.85, 0, -1.9]} h={4.2} look={admiral} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5, lookX: -0.5 }} />
  {t < 40.4 ? <B k={pop(t, 37.3)} frame="#ffb84a" lines={[{ t: "MOSCOW + BEIJING", s: 88, c: "#ffb84a" }, { t: "SPACE ARSENALS GROW", s: 72, c: "#f5f7fa" }]} /> : null}
  {t >= 40.4 ? <B k={pop(t, 40.5)} frame="#e5233a" lines={[{ t: "THE NEXT WAR", s: 104, c: "#ff9a8a" }, { t: "COULD BEGIN OVERHEAD", s: 72, c: "#f5f7fa" }]} /> : null}
</>);

/* S8 42.61-43.63 brand */
const K8: Key[] = [{ t: 42.61, pos: [0, 4.5, 11.3], look: [0, 4.5, -6], fov: 60 }, { t: 43.63, pos: [0, 4.3, 10.4], look: [0, 4.5, -6], fov: 58 }];
const S8 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K8} impacts={[[42.8, 0.1]]} /><Lights warm="#ffe9c4" />
  <Ground a="#1a2340" b="#121a30" /><Sky t={t} />
  <Satellite p={[-3.4, 9.8, -6.4]} s={0.55} />
  <Plant p={[-6.8, 0, -2.6]} /><Plant p={[6.8, 0, -2.6]} />
  <Person p={[-2.85, 0, -1.9]} h={4.2} look={watcher} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: 0.5 }} />
  <Person p={[2.85, 0, -1.9]} h={4.2} look={admiral} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: -0.5 }} />
  <group position={[0, 8.3, -5.2]} scale={[pop(t, 42.7), pop(t, 42.7), 1]}><Sign p={[0, 0, 0]} s={[11.2, 2.7]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={250} frame="#7a4a8c" /></group>
</>);

const CUTS = [0, 5.38, 14.88, 21.2, 28.94, 32.51, 37.15, 42.61, 43.63];
export const FbV60: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a0e24">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1226" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#14102a" trans="zoom">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0e1a34">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#200e1c" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#1c1a0e">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#140e22" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0a0e24">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 5.38 ? "rgba(255,90,90,.06)" : t < 14.88 ? "rgba(120,190,255,.05)" : t < 21.2 ? "rgba(255,210,110,.06)" : t < 28.94 ? "rgba(120,190,255,.05)" : t < 32.51 ? "rgba(255,150,200,.05)" : t < 37.15 ? "rgba(255,220,120,.06)" : "rgba(255,150,130,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
