// FB REEL #53 — "Five Dead at Russia's Nuclear Weapons Lab"
// FB 18:00 slot, premake 7 Dec 2026. Story: explosion + fire killed five
// workers Thursday night (3 Dec) at the All-Russian Scientific Research
// Institute of Experimental Physics in Sarov, ~350 km east of Moscow, the
// closed city (ex-Arzamas-16, founded 1946) that built the first Soviet
// atomic bomb. Officials say the blast hit an experimental workshop making
// CONVENTIONAL munitions, not nuclear material: a gunpowder charge
// self-detonated, fire quickly extinguished, radiation levels normal, no
// threat to people/environment. Russia told the IAEA there was no external
// impact. Rosatom: the five were highly skilled, some 20+ years at the
// center. Announced Friday 4 Dec (marker said 5 Dec — corrected).
// Verified 7 Dec 2026 (AP via GreenWatchBD; WSJ; The Times; Al Jazeera
// summary via CrashDaily) — >=2 independent sources, gate passed.
// Sober tone, no graphic imagery: five memorial candles, closed-city gate.
// Hook-first, payoff (conventional shop, not nuclear) in the middle.
// 9:16 720x1280 30fps, 1374 frames (45.71 s voiceover). Production only — parent releases.
// CUTS = [0, 2.88, 7.26, 13.49, 19.95, 25.82, 34.15, 40.47, 45.71].
// S1 hook FIVE DEAD / RUSSIA'S NUCLEAR LAB / S2 explosion+fire, Thursday
// night, Sarov / S3 350 km east of Moscow, first Soviet atomic bomb /
// S4 payoff: conventional munitions, NOT nuclear material / S5 gunpowder
// self-detonated, fire out, radiation normal / S6 IAEA no external impact
// + skilled workers 20+ years / S7 Arzamas-16 since 1946 / S8 five lives
// lost, gates + brand.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Building, StreetLamp } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const worker1: Look = { skin: "#e8b98d", body: "#3a4a5e", outfit: "shirt", shirt: "#5e7a9e", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const worker2: Look = { skin: "#c98f5f", body: "#4a3a5e", outfit: "shirt", shirt: "#7a6a9e", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const official: Look = { skin: "#e8b98d", body: "#2a2a3a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };
const guard: Look = { skin: "#d9a06a", body: "#2e4a3a", outfit: "blazer", shirt: "#3a5e4a", hair: "short", hairColor: "#0c0c12", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV50/FbV48) ---------- */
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

/* ---------- shared props ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const Candle = ({ p, t }: { p: V3; t: number }) => (
  <group position={p}>
    <Box p={[0, 0.35, 0]} s={[0.34, 0.7, 0.34]} color="#f5ead2" line={1} />
    <Box p={[0, 0.85, 0]} s={[0.14, 0.3, 0.14]} color="#ffb84a" line={0} />
    <Glow p={[0, 0.95, 0.2]} r={0.85} color="#ff9a3a" o={0.5} />
  </group>
);
const Candles = ({ t, z = -1.6 }: { t: number; z?: number }) => (<>
  {[-3.2, -1.6, 0, 1.6, 3.2].map((x) => <Candle key={x} p={[x, 0, z]} t={t} />)}
</>);
const Gate = ({ z = -7.5 }: { z?: number }) => (<>
  <Box p={[-6.4, 3.4, z]} s={[0.9, 6.8, 0.9]} color="#3a4258" line={1} />
  <Box p={[6.4, 3.4, z]} s={[0.9, 6.8, 0.9]} color="#3a4258" line={1} />
  <Box p={[0, 6.9, z]} s={[13.7, 0.7, 0.7]} color="#3a4258" line={1} />
  {[-5, -3.75, -2.5, -1.25, 0, 1.25, 2.5, 3.75, 5].map((x) => (
    <Box key={x} p={[x, 2.6, z]} s={[0.16, 5.2, 0.16]} color="#8a94a8" line={0} />
  ))}
  <Box p={[0, 4.6, z]} s={[11.6, 0.22, 0.22]} color="#8a94a8" line={0} />
  <Box p={[0, 1.4, z]} s={[11.6, 0.22, 0.22]} color="#8a94a8" line={0} />
</>);
const Lab = () => (<>
  <Building p={[0, 0, -13]} s={[7.5, 8.5, 3.5]} color="#26304a" seed={5} />
  <Building p={[-9.2, 0, -12]} s={[3.8, 6.5, 3]} color="#1d2438" seed={3} />
  <Building p={[9.2, 0, -12]} s={[3.8, 7.5, 3]} color="#202a42" seed={7} />
  <Box p={[0, 9.6, -12.6]} s={[0.35, 2.4, 0.35]} color="#8a94a8" line={0} />
  <Glow p={[0, 10.9, -12.4]} r={0.7} color="#e5233a" o={0.6} />
</>);

/* =================== S1 0 – 2.88  hook: five dead =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 16.3], look: [0, 4.6, -6], fov: 60 },
  { t: 2.88, pos: [0, 4.2, 14.6], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.15, 0.7, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.1]]} />
    <Lights warm="#ffdf9e" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#2a3448" b="#202838" unit={2.6} w={56} d={46} />
    <Lab />
    <Gate />
    <Person p={[-5.4, 0, -3.2]} h={3.6} look={worker1} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: 0.5 }} />
    <Person p={[5.4, 0, -3.2]} h={3.6} look={worker2} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: -0.5 }} />
    <Candles t={t} z={-2.2} />
    {bK > 0.02 ? <group position={[0, 12.7, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "FIVE DEAD", s: 128, c: "#ff9a8a" }, { t: "RUSSIA'S NUCLEAR LAB", s: 70, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 2.88 – 7.26  explosion + fire, Thursday night =================== */
const K2: Key[] = [
  { t: 2.88, pos: [-1.2, 4.4, 15.4], look: [0, 4.4, -6], fov: 60 },
  { t: 7.26, pos: [-0.6, 4.2, 13.2], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 3.6, 4.15, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 5.7, 6.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[3.7, 0.09], [5.8, 0.11]]} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#38304a" b="#2a2438" unit={2.6} w={58} d={48} />
    <Lab />
    <Glow p={[0, 5.5, -10.8]} r={4.2} color="#ff7a2a" o={0.45} />
    <StreetLamp p={[-8.2, 0, -4]} />
    <StreetLamp p={[8.2, 0, -4]} />
    <Person p={[0, 0, -3.4]} h={3.9} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: 0 }} />
    <Person p={[-5.2, 0, -2.8]} h={3.6} look={worker1} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.6, sweat: 0.8, lookX: 0.5 }} />
    <Person p={[5.2, 0, -2.8]} h={3.6} look={worker2} f={f} pose={{ mood: "shock", arms: "chest", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
    {bK > 0.02 && t < 5.7 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#ff7a2a" lines={[{ t: "EXPLOSION + FIRE", s: 84, c: "#ffb84a" }, { t: "FIVE WORKERS KILLED", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "THURSDAY NIGHT", s: 92, c: "#ff9a8a" }, { t: "SAROV, RUSSIA", s: 92, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 7.26 – 13.49  350 km east, first atomic bomb =================== */
const K3: Key[] = [
  { t: 7.26, pos: [0, 4.4, 15.2], look: [0, 4.4, -6], fov: 60 },
  { t: 13.49, pos: [0, 4.2, 13.4], look: [0, 4.4, -6], fov: 58 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 7.4, 7.95, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 10.6, 11.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[7.5, 0.09], [10.7, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#2a4a5e" b="#203a48" unit={2.6} w={58} d={48} />
    <Lab />
    <Gate z={-8.2} />
    <Person p={[-5.4, 0, -3.2]} h={3.7} look={guard} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[5.4, 0, -3.2]} h={3.7} look={guard} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Person p={[0, 0, -3.6]} h={3.6} look={worker1} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: 0 }} />
    {bK > 0.02 && t < 10.6 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#8ae8ff" lines={[{ t: "350 KM EAST", s: 104, c: "#8ae8ff" }, { t: "OF MOSCOW", s: 92, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "CLOSED CITY", s: 96, c: "#ffd36a" }, { t: "FIRST SOVIET ATOMIC BOMB", s: 62, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 13.49 – 19.95  payoff: conventional, not nuclear =================== */
const K4: Key[] = [
  { t: 13.49, pos: [0, 4.4, 15.2], look: [0, 4.4, -6], fov: 60 },
  { t: 19.95, pos: [0, 4.2, 13.4], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 13.6, 14.15, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 15.9, 16.45, Easing.out(Easing.back(1.7)));
  const b3K = seg(t, 18.5, 19.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[13.7, 0.09], [16.0, 0.09], [18.6, 0.11]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#4a3a2a" b="#382c20" unit={2.6} w={58} d={48} />
    <Lab />
    <Box p={[-4.8, 0.9, -5.6]} s={[2.6, 1.8, 1.6]} color="#5e6a4a" line={1} />
    <Box p={[4.8, 0.9, -5.6]} s={[2.6, 1.8, 1.6]} color="#5e6a4a" line={1} />
    <Person p={[0, 0, -3.4]} h={3.9} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.95, armR: [0.95, 0.5], lookX: 0 }} />
    <Person p={[-5.2, 0, -2.8]} h={3.6} look={worker1} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.5, sweat: 0.7, lookX: 0.5 }} />
    <Person p={[5.2, 0, -2.8]} h={3.6} look={worker2} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.5, sweat: 0.7, lookX: -0.5 }} />
    {bK > 0.02 && t < 15.9 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "BUT HERE IS", s: 92, c: "#ffd36a" }, { t: "THE KEY DETAIL", s: 92, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 && t < 18.5 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#ffb84a" lines={[{ t: "CONVENTIONAL", s: 96, c: "#ffb84a" }, { t: "MUNITIONS WORKSHOP", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {b3K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b3K, b3K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#2fd46a" lines={[{ t: "NOT NUCLEAR", s: 104, c: "#8ae8a8" }, { t: "MATERIAL", s: 96, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 19.95 – 25.82  gunpowder, fire out, radiation normal =================== */
const K5: Key[] = [
  { t: 19.95, pos: [0, 4.4, 15.4], look: [0, 4.4, -6], fov: 60 },
  { t: 25.82, pos: [0, 4.2, 13.2], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 20.1, 20.65, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 23.8, 24.35, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[20.2, 0.09], [23.9, 0.09]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#2a5e4a" b="#204838" unit={2.6} w={58} d={48} />
    <Lab />
    <Glow p={[0, 6.5, -10.8]} r={3.2} color="#ff7a2a" o={0.3} />
    <Plant p={[-8.6, 0, -3.6]} />
    <Plant p={[8.6, 0, -3.6]} />
    <Person p={[0, 0, -3.4]} h={3.9} look={official} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0 }} />
    <Person p={[-5.2, 0, -2.8]} h={3.6} look={worker2} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, sweat: 0.6, lookX: 0.5 }} />
    <Person p={[5.2, 0, -2.8]} h={3.6} look={worker1} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, sweat: 0.6, lookX: -0.5 }} />
    {bK > 0.02 && t < 23.8 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#ff7a2a" lines={[{ t: "GUNPOWDER CHARGE", s: 80, c: "#ffb84a" }, { t: "SELF-DETONATED", s: 88, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#2fd46a" lines={[{ t: "RADIATION LEVELS", s: 80, c: "#8ae8a8" }, { t: "STAYED NORMAL", s: 92, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 25.82 – 34.15  IAEA + skilled workers =================== */
const K6: Key[] = [
  { t: 25.82, pos: [0, 4.5, 15.6], look: [0, 4.5, -6], fov: 60 },
  { t: 34.15, pos: [0, 4.3, 13.4], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 26.0, 26.55, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 29.7, 30.25, Easing.out(Easing.back(1.7)));
  const b3K = seg(t, 32.4, 32.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[26.1, 0.09], [29.8, 0.09], [32.5, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#2a3a6e" b="#202c54" unit={2.6} w={58} d={48} />
    <Lab />
    <Glow p={[0, 8.2, -10]} r={3.0} color="#8ae8ff" o={0.3} />
    <Person p={[-5.2, 0, -2.8]} h={3.6} look={worker1} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: 0.5 }} />
    <Person p={[0, 0, -3.4]} h={3.9} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0 }} />
    <Person p={[5.2, 0, -2.8]} h={3.6} look={worker2} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: -0.5 }} />
    {bK > 0.02 && t < 29.7 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#8ae8ff" lines={[{ t: "UN NUCLEAR WATCHDOG", s: 72, c: "#8ae8ff" }, { t: "NO EXTERNAL IMPACT", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 && t < 32.4 ? <group position={[0, 12.9, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "HIGHLY SKILLED", s: 92, c: "#ffd36a" }, { t: "WORKERS", s: 96, c: "#f5f7fa" }]} /></group> : null}
    {b3K > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[b3K, b3K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "SOME THERE OVER", s: 80, c: "#ffd36a" }, { t: "20 YEARS", s: 112, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S7 34.15 – 40.47  Arzamas-16 since 1946 =================== */
const K7: Key[] = [
  { t: 34.15, pos: [0, 4.4, 15.2], look: [0, 4.4, -6], fov: 60 },
  { t: 40.47, pos: [0, 4.2, 13.2], look: [0, 4.4, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 35.6, 36.15, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 38.8, 39.35, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[35.7, 0.09], [38.9, 0.09]]} />
    <Lights warm="#ffdf9e" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#3a3448" b="#2c2838" unit={2.6} w={60} d={52} />
    <Lab />
    <Gate />
    <Person p={[-5.4, 0, -3.2]} h={3.7} look={guard} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[5.4, 0, -3.2]} h={3.7} look={guard} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 38.8 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "CODENAMED", s: 92, c: "#ffd36a" }, { t: "ARZAMAS-16", s: 104, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#8ae8ff" lines={[{ t: "GUARDING SECRETS", s: 80, c: "#8ae8ff" }, { t: "SINCE 1946", s: 104, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S8 40.47 – 45.71  five lives lost + brand =================== */
const K8: Key[] = [
  { t: 40.47, pos: [0, 4.5, 15.6], look: [0, 4.5, -6], fov: 60 },
  { t: 45.71, pos: [0, 4.3, 13.6], look: [0, 4.5, -6], fov: 58 },
];
const S8 = ({ t, f }: Ctx) => {
  const sK = seg(t, 40.6, 41.15, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 42.2, 42.75, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 44.35, 44.9, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#2a3448" b="#202838" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#141c2e" line={0} />
    <Glow p={[0, 6.8, -10.6]} r={4.4} color="#3a5e8f" o={0.4} />
    <Lab />
    <Gate z={-6.8} />
    <Person p={[-5.4, 0, -4.6]} h={3.6} look={worker1} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.3, lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.6]} h={3.6} look={worker2} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.3, lookX: -0.5 }} />
    <Candles t={t} z={-3.4} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {sK > 0.02 && t < 42.05 ? <group position={[0, 11.4, -9.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "FIVE LIVES", s: 112, c: "#ff9a8a" }, { t: "LOST", s: 112, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 && t < 44.2 ? <group position={[0, 11.4, -9.6]} scale={[s2K, s2K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#8a94a8" lines={[{ t: "BEHIND GATES", s: 96, c: "#c9d4e8" }, { t: "THE WORLD CAN'T SEE", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 9.4, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[10.6, 1.15]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 2.88, 7.26, 13.49, 19.95, 25.82, 34.15, 40.47, 45.71];
export const FbV53: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#141c2e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1e1830" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#142a38">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#2a2016" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#12302a">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#16224a" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#201c30">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#101826" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 2.88 ? "rgba(255,120,90,.06)" : t < 7.26 ? "rgba(255,150,80,.06)" : t < 13.49 ? "rgba(120,190,255,.05)" : t < 19.95 ? "rgba(255,200,110,.06)" : t < 25.82 ? "rgba(140,255,180,.05)" : t < 34.15 ? "rgba(120,190,255,.05)" : t < 40.47 ? "rgba(255,210,130,.05)" : "rgba(150,180,255,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
