// FB REEL #27 — "Minus 6,000 Jobs. Nobody Saw It Coming."
// US November 2026 payrolls FELL 6,000 vs +90,000 expected (BLS, 4 Dec
// 2026; Reuters/WSJ/CNN/CoinDesk/FXStreet/USA Today). October revised
// 165K -> 144K, September 60K -> 3K, two-month net revision -78K.
// Unemployment fell to 4.0% from 4.1% because the labour force shrank
// by 178K (people stopped looking). Wage growth 3% YoY; private payrolls
// +6K vs +159K expected. The Fed decides on rates next week.
// Verified 5 Dec 2026 (>=2 independent sources per claim; see story.md).
// 9:16 720x1280 30fps, 1433 frames (47.67 s voiceover). Production only — parent releases.
// CUTS = [0, 6.01, 15.04, 23.78, 33.8, 39.89, 45.58, 47.67].
// S1 hook / S2 the miss: +90K expected vs -6K actual / S3 revisions -78K /
// S4 payoff: 4.0% paradox, 178K left the workforce / S5 wages +3%, private +6K /
// S6 the Fed decides next week / S7 closing question + brand
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, Desk, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant, Monitor, Chair } from "../style/props";
import { Cam, Key, Building } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8, WALK = 3.4;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const worker: Look = { skin: "#d9a06a", body: "#8a5a2a", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const worker2: Look = { skin: "#e8b98d", body: "#2a5e8f", outfit: "hoodie", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const official: Look = { skin: "#f2c894", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const chairFed: Look = { skin: "#c98f5f", body: "#3a3a4a", outfit: "blazer", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV26) ---------- */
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

/* ---------- shared props (same as FbV26) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
/* office desk with a glowing monitor */
const DeskSet: React.FC<{ p: V3; flip?: boolean }> = ({ p, flip }) => (
  <group position={p} rotation={[0, flip ? Math.PI : 0, 0]}>
    <Desk p={[0, 0, 0]} />
    <Monitor p={[-0.6, 1.15, -0.2]} />
    <Box p={[0.7, 1.05, 0]} s={[0.5, 0.3, 0.35]} color="#e8eef8" line={1} />
    <Chair p={[0, 0, 1.1]} />
  </group>
);

/* =================== S1 0 – 6.01  hook: -6,000 jobs, nobody saw it coming =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 6.01, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 4.55, 5.1, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.6, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#1c1214" b="#150d0f" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241418" line={0} />
    {/* night office: two desks with monitors, red alert glow */}
    <DeskSet p={[-6.8, 0, -6.4]} />
    <DeskSet p={[6.8, 0, -6.4]} flip />
    <Glow p={[0, 2.2, -5.4]} r={3.4} color="#e5233a" o={0.28} />
    <Person p={[-4.2, 0, -4.2]} h={3.7} look={worker} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.5, nerv: 0.5, sweat: 0.5 }} />
    <Person p={[4.2, 0, -4.2]} h={3.7} look={worker2} f={f} pose={{ mood: "shock", arms: "up", lookX: -0.5, nerv: 0.4 }} />
    {bK > 0.02 && t < 4.55 ? <group position={[0, 12.6, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "-6,000 JOBS", s: 92, c: "#ff9a8a" }, { t: "IN NOVEMBER", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 8.6, -9.6]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "NOBODY SAW IT", s: 76, c: "#ffd36a" }, { t: "COMING", s: 76, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 6.01 – 15.04  the miss: +90,000 expected vs -6,000 actual =================== */
const K2: Key[] = [
  { t: 6.01, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 15.04, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const gK = seg(t, 6.2, 6.75, Easing.out(Easing.back(1.7)));
  const rK = seg(t, 9.3, 9.85, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 11.93, 12.48, Easing.out(Easing.back(1.7)));
  const greenH = 8.0 * seg(t, 6.01, 7.6, Easing.out(Easing.cubic));
  const redH = 1.3 * seg(t, 9.3, 10.6, Easing.out(Easing.cubic));
  return (<>
    <Cam t={t} keys={K2} impacts={[[6.7, 0.09], [10.0, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#101a14" b="#0c140e" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#14201a" line={0} />
    {/* expectation vs reality: tall green bar, stubby red bar on one baseline */}
    <Box p={[-4.2, greenH / 2, -8.2]} s={[3.2, Math.max(greenH, 0.05), 0.8]} color="#2fd46a" line={2} />
    <Box p={[-4.2, greenH + 0.35, -8.2]} s={[3.2, 0.7, 0.9]} color="#f5f7fa" line={1} />
    <Box p={[4.2, redH / 2, -8.2]} s={[3.2, Math.max(redH, 0.05), 0.8]} color="#e5233a" line={2} />
    <Box p={[4.2, redH + 0.35, -8.2]} s={[3.2, 0.7, 0.9]} color="#f5f7fa" line={1} />
    <Box p={[0, 0.18, -8.2]} s={[19.5, 0.36, 1.0]} color="#f5f7fa" line={1} />
    <Person p={[-6.0, 0, -4.2]} h={3.7} look={worker} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[6.0, 0, -4.2]} h={3.7} look={worker2} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.5, nerv: 0.45, sweat: 0.4 }} />
    {gK > 0.02 && t < 9.3 ? <group position={[-4.2, 12.9, -10.0]} scale={[gK, gK, 1]}><Board p={[0, 0, 0]} w={8.6} bg="#0e2418" frame="#2fd46a" lines={[{ t: "+90,000", s: 88, c: "#7df0a8" }, { t: "EXPECTED", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {rK > 0.02 && t < 11.93 ? <group position={[4.2, 12.9, -10.0]} scale={[rK, rK, 1]}><Board p={[0, 0, 0]} w={8.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "-6,000", s: 88, c: "#ff9a8a" }, { t: "ACTUAL", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 6.9, -9.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="SECOND TIME IN 5 MONTHS" bg="#101828" fg="#8ae8ff" size={62} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S3 15.04 – 23.78  revisions: October + September rewritten down, -78K =================== */
const K3: Key[] = [
  { t: 15.04, pos: [0, 4.4, 16.6], look: [0, 4.4, -6], fov: 60 },
  { t: 23.78, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 58 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 15.04, 15.59, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 18.79, 19.34, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 21.59, 22.14, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[15.2, 0.08], [21.7, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1a1626" b="#130f1d" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#201a30" line={0} />
    {/* the revision desk: paper stacks, a red pencil lying flat, an official rewriting */}
    <Box p={[0, 1.0, -4.6]} s={[9.2, 0.35, 2.2]} color="#3a2a3a" line={2} />
    <Box p={[-2.6, 1.5, -4.6]} s={[1.6, 0.9, 1.4]} color="#f5f7fa" line={1} />
    <Box p={[-2.5, 1.62, -4.5]} s={[1.4, 0.75, 1.2]} color="#e8e8f0" rot={[0, 0.15, 0]} line={1} />
    <Box p={[2.6, 1.5, -4.6]} s={[1.6, 0.9, 1.4]} color="#dfe8ff" line={1} />
    <Box p={[0.4, 1.28, -4.0]} s={[1.6, 0.16, 0.16]} color="#e5233a" rot={[0, 0.5, 0]} line={0} />
    <Person p={[-4.8, 0, -3.8]} h={3.7} look={official} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5, nerv: 0.3 }} />
    <Person p={[4.8, 0, -3.8]} h={3.7} look={worker2} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 && t < 18.79 ? <group position={[0, 13.2, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "OCTOBER: 165K", s: 76, c: "#ffd36a" }, { t: "DOWN TO 144K", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 && t < 21.59 ? <group position={[0, 9.6, -9.8]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "SEPTEMBER: 60K", s: 76, c: "#ffd36a" }, { t: "DOWN TO 3K", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 6.6, -9.4]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "-78,000", s: 84, c: "#ff9a8a" }, { t: "WIPED FROM THE RECORD", s: 56, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 23.78 – 33.8  payoff: unemployment fell to 4% because 178K left =================== */
const K4: Key[] = [
  { t: 23.78, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 33.8, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 24.68, 25.23, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 27.15, 27.7, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 32.65, 33.2, Easing.out(Easing.back(1.7)));
  const wk = seg(t, 27.15, 33.2, Easing.out(Easing.cubic));
  const px = lerp(-1.5, 6.2, wk);
  return (<>
    <Cam t={t} keys={K4} impacts={[[24.8, 0.09], [27.3, 0.09]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#14202e" b="#0f1824" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#182636" line={0} />
    {/* the exit door: dark opening, warm light spilling out, one worker walks out */}
    <Box p={[6.5, 2.2, -10.3]} s={[2.8, 4.4, 0.2]} color="#0a0a12" line={0} />
    <Box p={[6.5, 4.6, -10.25]} s={[3.4, 0.4, 0.3]} color="#c9a227" line={2} />
    <Box p={[4.9, 2.2, -10.25]} s={[0.4, 4.4, 0.3]} color="#c9a227" line={2} />
    <Box p={[8.1, 2.2, -10.25]} s={[0.4, 4.4, 0.3]} color="#c9a227" line={2} />
    <Glow p={[6.5, 2.4, -9.6]} r={2.6} color="#ffd36a" o={0.4} />
    <Chair p={[-7.2, 0, -6.2]} />
    <Chair p={[-4.6, 0, -6.6]} />
    <Chair p={[7.8, 0, -6.2]} />
    <Person p={[-5.0, 0, -4.2]} h={3.7} look={worker2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5, hunch: 0.3 }} />
    <Person p={[px, 0, -6.8]} h={3.7} look={worker} f={f} pose={{ mood: "deadpan", arms: "down", walk: wk > 0.05 && wk < 0.95 ? wk * WALK * 2.2 : 0, speed: wk > 0.05 && wk < 0.95 ? 0.6 : 0, lookX: 0.6 }} />
    {bK > 0.02 && t < 27.15 ? <group position={[0, 13.2, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "UNEMPLOYMENT: 4.0%", s: 80, c: "#8ae8ff" }, { t: "IT FELL. BUT WHY?", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 && t < 32.65 ? <group position={[0, 9.6, -9.8]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "178,000 LEFT", s: 80, c: "#ff9a8a" }, { t: "THE WORKFORCE", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 6.6, -9.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="THEY STOPPED LOOKING" bg="#101828" fg="#ffd36a" size={72} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S5 33.8 – 39.89  wages +3%, private hiring barely moved =================== */
const K5: Key[] = [
  { t: 33.8, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 39.89, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 33.8, 34.35, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 36.53, 37.08, Easing.out(Easing.back(1.7)));
  const barH = 2.6 * seg(t, 33.8, 35.4, Easing.out(Easing.cubic));
  return (<>
    <Cam t={t} keys={K5} impacts={[[33.9, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1c2416" b="#141a0f" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#232c1c" line={0} />
    {/* a small wage chart: three low bars, barely rising */}
    <Box p={[-5.0, 0.9, -8.2]} s={[2.4, 1.8, 0.8]} color="#2fd46a" line={2} />
    <Box p={[-1.6, 1.1, -8.2]} s={[2.4, 2.2, 0.8]} color="#2fd46a" line={2} />
    <Box p={[1.8, barH / 2, -8.2]} s={[2.4, Math.max(barH, 0.05), 0.8]} color="#2fd46a" line={2} />
    <Box p={[1.8, barH + 0.35, -8.2]} s={[2.4, 0.7, 0.9]} color="#f5f7fa" line={1} />
    <Box p={[-1.6, 0.18, -8.2]} s={[15.0, 0.36, 1.0]} color="#f5f7fa" line={1} />
    <DeskSet p={[6.0, 0, -6.2]} flip />
    <Person p={[-4.8, 0, -4.2]} h={3.7} look={worker} f={f} pose={{ mood: "deadpan", arms: "up", lookX: 0.5 }} />
    <Person p={[4.8, 0, -4.2]} h={3.7} look={worker2} f={f} pose={{ mood: "worry", arms: "head", lookX: -0.5, nerv: 0.35 }} />
    {bK > 0.02 && t < 36.53 ? <group position={[0, 13.2, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0e2418" frame="#2fd46a" lines={[{ t: "WAGES: +3% ONLY", s: 80, c: "#7df0a8" }, { t: "OVER THE YEAR", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="PRIVATE HIRING: +6,000" bg="#101828" fg="#8ae8ff" size={68} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S6 39.89 – 45.58  the Fed decides on rates next week =================== */
const K6: Key[] = [
  { t: 39.89, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 45.58, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 40.08, 40.63, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 43.37, 43.92, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[40.2, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#1a1a26" b="#12121c" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#20202e" line={0} />
    {/* the Fed: columns, entablature, steps, a worried chair at the table */}
    <Box p={[0, 1.0, -6.4]} s={[16.0, 0.5, 3.0]} color="#8a8a9a" line={2} />
    <Box p={[0, 0.5, -5.2]} s={[18.0, 0.5, 2.0]} color="#6a6a7a" line={2} />
    {[-6.0, -2.0, 2.0, 6.0].map((x, i) => (
      <Cyl key={i} p={[x, 4.6, -8.0]} rt={0.55} rb={0.65} h={7.2} color="#e8e8f0" line={2} />
    ))}
    <Box p={[0, 8.6, -8.0]} s={[17.0, 1.2, 1.2]} color="#d8d8e2" line={2} />
    <Box p={[0, 9.6, -8.0]} s={[12.0, 1.0, 1.2]} color="#c9a227" line={2} />
    <Person p={[0, 1.25, -4.6]} h={3.7} look={chairFed} f={f} pose={{ mood: "worry", arms: "down", lookX: 0, nerv: 0.35, hunch: 0.3 }} />
    <Person p={[-4.8, 0, -4.2]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[4.8, 0, -4.2]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 && t < 43.37 ? <group position={[0, 13.2, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "THE FED DECIDES", s: 80, c: "#ffd36a" }, { t: "NEXT WEEK", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="ONE REPORT. A HARDER CALL." bg="#2a0f14" fg="#ff9a8a" size={62} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S7 45.58 – 47.67  closing: cut, hold, or hike? + brand =================== */
const K7: Key[] = [
  { t: 45.58, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 47.67, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 45.58, 46.13, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 46.9, 47.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={3.2} color="#ffd36a" o={0.35} />
    {/* closing skyline kept low so the brand sign stays clear */}
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 6.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 7.5, 3]} color="#1d1d30" seed={7} />
    <Building p={[-4.6, 0, -12]} s={[3.0, 5.0, 3]} color="#282840" seed={5} />
    <Building p={[4.8, 0, -12]} s={[3.0, 5.6, 3]} color="#202038" seed={9} />
    <Person p={[-4.8, 0, -5.2]} h={3.85} look={worker} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[4.8, 0, -5.2]} h={3.85} look={worker2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 ? <group position={[0, 12.4, -10.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "CUT, HOLD,", s: 84, c: "#ff9a8a" }, { t: "OR HIKE?", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 6.01, 15.04, 23.78, 33.8, 39.89, 45.58, 47.67];
export const FbV27: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#120a0c">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c1410" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#120e1c" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0e1622" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#141a0e">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#12121c" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0c1626">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 6.01 ? "rgba(255,90,90,.05)" : t < 15.04 ? "rgba(90,255,140,.05)" : t < 23.78 ? "rgba(120,190,255,.06)" : t < 33.8 ? "rgba(255,200,110,.06)" : t < 39.89 ? "rgba(90,255,140,.05)" : t < 45.58 ? "rgba(255,200,110,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
