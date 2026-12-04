// The Market Wire #32 — "One Hundred Percent":
// The Fed's Dec 9 rate hike is now ~100% priced; the dollar index hit
// 105.16, a 21-month high (highest since March 2025); the euro slid to
// $1.08 and sterling broke below $1.30, both lowest since April 2025;
// the 10-year yield pushed back above 5%. The fuse: jobless claims hit
// a 57-year low, services grew at their fastest pace in 9 months, and
// markets price three hikes by summer. The twist: Friday's payrolls
// FELL 6,000 against 90,000 expected — yet the hike next week still
// looks like a done deal. Closes with the question (how many more hikes?)
// and NOT FINANCIAL ADVICE. Host: the channel's cartoon bull.
// Sources (verified 5 Dec 2026): Barchart 4 Dec 2026 (100% priced +25bp
// Dec 8-9; DXY 1.75-year high; jobless claims 57-year low; ISM services
// fastest in 9 months); FXStreet 4 Dec 2026 (EUR below $1.08 first time
// since early Apr 2025; GBP $1.2920 lowest since Apr 2025; NFP -6K vs
// +90K); Reuters via MarketRadar 4 Dec 2026 (DXY 105.16, highest since
// Mar 2025, sixth straight weekly gain; 25bp fully priced, 8.7% for
// 50bp); WSJ/Dow Jones 4 Dec 2026 (DXY 21-month high 105.26; hike
// near-certainty; three hikes priced by Jun 2027); Motley Fool 4 Dec
// 2026 (100% chance of a Dec hike); Convera 4 Dec 2026 (EUR/USD fresh
// 20-month low 1.0807; GBP below 1.30); VolFlash 4 Dec 2026 (10-year
// 5.076%). Payrolls -6,000 vs +90,000 expected also: Reuters, CNN,
// WSJ, CoinDesk, AP, 4 Dec 2026 (BLS).
// 9:16 720x1280 30fps, 1715 frames (57.16 s voiceover). Production only.
// CUTS = [0, 14.58, 26.53, 36.10, 47.29, 57.16].
// S1 hook 100% + DXY 105.16 / S2 euro $1.08 + sterling below $1.30 +
// 10y above 5% / S3 MID PAYOFF: the fuse — 57-year low + three hikes
// by summer / S4 the twist: payrolls fell 6,000 vs 90,000 expected,
// dollar eased, hike still a done deal / S5 closing question + NFA
// board (bull stepped far aside, board clear — the reels #1-#4 pattern).
// NO chip/text overlay over the hook board (MW #18/#20 lesson).
// DRAFT — written in the kit folder because the repo worktree checkout
// is blocked; move to engine/src/videos/MarketWireV32.tsx and register
// in engine/src/Root.tsx (import + <Composition id="MarketWireV32"
// component={MarketWireV32} width={720} height={1280} fps={30}
// durationInFrames={1715} />) once cleared.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

/* ---------- scene wrapper (same pattern as MarketWireV28) ---------- */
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

/* ---------- shared boards (same pattern as MarketWireV28) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);

/* ---------- the host: cartoon bull in a suit, from the channel avatar ---------- */
type BullPose = "point" | "down" | "shrug" | "thumb";
const Bull: React.FC<{ p: V3; t: number; pose?: BullPose; flip?: boolean; headTilt?: number; s?: number }> = ({ p, t, pose = "point", flip, headTilt = 0, s = 0.82 }) => {
  const bob = Math.sin(t * 2.1) * 0.045;
  const armRz: Record<BullPose, [number, number]> = {
    point: [-1.5, 0.14], down: [0.14, 0.14], shrug: [-2.25, 2.25], thumb: [-0.55, 0.14],
  };
  const [rzR, rzL] = armRz[pose];
  return (
    <group position={[p[0], p[1] + bob, p[2]]} scale={[s * (flip ? -1 : 1), s, s]}>
      <Box p={[-0.42, 0.12, 0.08]} s={[0.52, 0.24, 0.98]} color="#14141f" line={2} />
      <Box p={[0.42, 0.12, 0.08]} s={[0.52, 0.24, 0.98]} color="#14141f" line={2} />
      <Box p={[-0.42, 0.82, 0]} s={[0.54, 1.25, 0.62]} color="#23232e" line={2} />
      <Box p={[0.42, 0.82, 0]} s={[0.54, 1.25, 0.62]} color="#23232e" line={2} />
      <Box p={[0, 2.15, 0]} s={[1.95, 1.75, 1.02]} color="#1d2a44" line={3} />
      <Box p={[0, 2.18, 0.53]} s={[0.82, 1.5, 0.06]} color="#f5f7fa" line={1} />
      <Box p={[0, 2.2, 0.6]} s={[0.27, 1.15, 0.05]} color="#c9a227" line={1} />
      <CanvasPlane p={[0.63, 2.52, 0.56]} s={[0.54, 0.54]} px={[128, 128]} draw={(c, W, H) => {
        c.clearRect(0, 0, W, H); c.fillStyle = "#c9a227"; c.beginPath(); c.arc(W / 2, H / 2, 58, 0, 7); c.fill();
        c.fillStyle = "#14141f"; c.font = "900 52px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("SF", W / 2, H / 2 + 3);
      }} />
      <group position={[1.08, 2.78, 0]} rotation={[0, 0, rzR]}>
        <Box p={[0, -0.58, 0]} s={[0.44, 1.3, 0.52]} color="#1d2a44" line={2} />
        <Ball p={[0, -1.32, 0]} r={0.22} color="#8a5a32" ink={0.03} />
        {pose === "thumb" ? <Box p={[0.05, -1.62, 0.05]} s={[0.16, 0.42, 0.16]} color="#8a5a32" line={1} /> : null}
      </group>
      <group position={[-1.08, 2.78, 0]} rotation={[0, 0, rzL]}>
        <Box p={[0, -0.58, 0]} s={[0.44, 1.3, 0.52]} color="#1d2a44" line={2} />
        <Ball p={[0, -1.32, 0]} r={0.22} color="#8a5a32" ink={0.03} />
      </group>
      <Cyl p={[0, 3.12, 0]} rt={0.3} h={0.34} color="#7a4e2a" line={1} />
      <group position={[0, 3.92, 0]} rotation={[0, 0, headTilt]}>
        <Ball p={[0, 0, 0]} r={0.92} color="#8a5a32" s={[1.12, 0.98, 0.95]} ink={0.05} />
        <Cyl p={[-1.02, 0.44, -0.05]} rt={0.09} rb={0.17} h={0.95} color="#e9e4d8" line={2} rot={[0, 0, 0.85]} />
        <Cyl p={[1.02, 0.44, -0.05]} rt={0.09} rb={0.17} h={0.95} color="#e9e4d8" line={2} rot={[0, 0, -0.85]} />
        <Ball p={[-1.08, -0.02, 0]} r={0.3} color="#7a4e2a" s={[1, 0.55, 0.8]} ink={0.03} />
        <Ball p={[1.08, -0.02, 0]} r={0.3} color="#7a4e2a" s={[1, 0.55, 0.8]} ink={0.03} />
        <Ball p={[0, -0.34, 0.6]} r={0.5} color="#d9b98c" s={[1.25, 0.72, 0.8]} ink={0.04} />
        <Ball p={[-0.22, -0.3, 1.0]} r={0.07} color="#3a2415" ink={0.01} />
        <Ball p={[0.22, -0.3, 1.0]} r={0.07} color="#3a2415" ink={0.01} />
        <Box p={[-0.42, 0.14, 0.8]} s={[0.74, 0.42, 0.1]} color="#0b0d1a" line={2} />
        <Box p={[0.42, 0.14, 0.8]} s={[0.74, 0.42, 0.1]} color="#0b0d1a" line={2} />
        <Box p={[0, 0.14, 0.8]} s={[0.22, 0.09, 0.1]} color="#0b0d1a" line={1} />
      </group>
    </group>
  );
};

/* a stack of gold coins */
const CoinStack: React.FC<{ p: V3; n?: number }> = ({ p, n = 3 }) => (
  <group position={p}>
    {Array.from({ length: n }).map((_, i) => (
      <Cyl key={i} p={[0, 0.35 + i * 0.62, 0]} rt={1.05} rb={1.05} h={0.6} color="#c9a227" line={2} />
    ))}
    <Cyl p={[0, 0.35 + n * 0.62, 0]} rt={0.95} rb={0.95} h={0.5} color="#ffd36a" line={2} />
  </group>
);

/* =================== S1 0 – 14.58  hook: 100% priced, dollar 105.16, 21-month high =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.2, -6], fov: 60 },
  { t: 14.58, pos: [0, 4.2, 16.2], look: [0, 4.2, -6], fov: 58 },
];
const S1 = ({ t }: Ctx) => {
  const hK = seg(t, 0.3, 0.85, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 7.5, 8.05, Easing.out(Easing.back(1.7)));
  const gK = seg(t, 13.1, 13.65, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#12241a" b="#0d1a12" unit={2.4} w={60} d={56} />
    <Box p={[0, 6.2, -12.5]} s={[30, 12.4, 0.4]} color="#1a2f22" line={0} />
    <Sign p={[0, 17.2, -12]} s={[11.8, 0.95]} text="THE MARKET WIRE — DECEMBER" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" />
    {/* rising steps: the dollar climbing */}
    <Box p={[-2.7, 0.6, -6.2]} s={[1.6, 1.2, 0.5]} color="#2f7a4d" line={2} />
    <Box p={[0, 1.2, -6.2]} s={[1.6, 2.4, 0.5]} color="#2f7a4d" line={2} />
    <Box p={[2.7, 1.8, -6.2]} s={[1.6, 3.6, 0.5]} color="#37a05e" line={2} />
    <CoinStack p={[-5.6, 0, -6.5]} n={3} />
    <CoinStack p={[5.6, 0, -6.5]} n={4} />
    {hK > 0.02 && t < 7.5 ? <group position={[0, 12.4, -10.6]} scale={[hK, hK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "100%", s: 150, c: "#8affc1" }, { t: "FED HIKE PRICED IN", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {dK > 0.02 && t < 13.1 ? <group position={[0, 12.4, -10.6]} scale={[dK, dK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "DOLLAR INDEX 105.16", s: 76, c: "#ffd36a" }, { t: "21-MONTH HIGH", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {gK > 0.02 ? <group position={[0, 7.5, -10.5]} scale={[gK, gK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="SIXTH WEEKLY GAIN" bg="#0d2f1a" fg="#8affc1" size={72} frame="#2fd46a" /></group> : null}
    <Glow p={[0, 10, -11]} r={7} color="#2fd46a" o={0.12} />
    <Bull p={[-4.55, 0, -3.6]} t={t} pose="point" />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S2 14.58 – 26.53  euro $1.08, sterling below $1.30, 10y above 5% =================== */
const K2: Key[] = [
  { t: 14.58, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 26.53, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S2 = ({ t }: Ctx) => {
  const eK = seg(t, 14.7, 15.25, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 19.5, 20.05, Easing.out(Easing.back(1.7)));
  const yK = seg(t, 23.4, 23.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[14.7, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#0d1b2e" b="#0a1424" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#12263f" line={0} />
    {/* falling steps: the euro and sterling sliding */}
    <Box p={[-2.7, 1.8, -6.2]} s={[1.6, 3.6, 0.5]} color="#8a2f3a" line={2} />
    <Box p={[0, 1.2, -6.2]} s={[1.6, 2.4, 0.5]} color="#8a2f3a" line={2} />
    <Box p={[2.7, 0.6, -6.2]} s={[1.6, 1.2, 0.5]} color="#a03a46" line={2} />
    <CoinStack p={[-5.6, 0, -6.2]} n={2} />
    <CoinStack p={[5.6, 0, -6.2]} n={2} />
    {eK > 0.02 && t < 19.5 ? <group position={[0, 12.2, -10.6]} scale={[eK, eK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "EURO $1.08", s: 92, c: "#ff9a8a" }, { t: "LOWEST SINCE APRIL 2025", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 23.4 ? <group position={[0, 7.4, -10.5]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="STERLING BELOW $1.30" bg="#2a0f14" fg="#ff9a8a" size={64} frame="#e5233a" /></group> : null}
    {yK > 0.02 ? <group position={[0, 12.2, -10.6]} scale={[yK, yK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "10-YEAR YIELD", s: 72, c: "#ffd36a" }, { t: "ABOVE 5%", s: 92, c: "#f5f7fa" }]} /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
    <Plant p={[-6.6, 0, -4.5]} />
  </>);
};

/* =================== S3 26.53 – 36.10  MID PAYOFF: the fuse — 57-year low + three hikes by summer =================== */
const K3: Key[] = [
  { t: 26.53, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 36.10, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S3 = ({ t }: Ctx) => {
  const jK = seg(t, 27.4, 27.95, Easing.out(Easing.back(1.7)));
  const vK = seg(t, 30.4, 30.95, Easing.out(Easing.back(1.7)));
  const pK = seg(t, 33.4, 33.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[27.5, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2e2114" line={0} />
    {/* a lit fuse: golden sparks climbing the wall */}
    <Box p={[-5.6, 1.4, -6.0]} s={[0.5, 2.8, 0.5]} color="#c9a227" line={2} />
    <Ball p={[-5.6, 3.1, -6.0]} r={0.42} color="#ffd36a" ink={0.03} />
    <Box p={[5.6, 1.4, -6.0]} s={[0.5, 2.8, 0.5]} color="#c9a227" line={2} />
    <Ball p={[5.6, 3.1, -6.0]} r={0.42} color="#ffd36a" ink={0.03} />
    <CoinStack p={[-5.6, 0, -6.2]} n={2} />
    <CoinStack p={[5.6, 0, -6.2]} n={2} />
    {jK > 0.02 && t < 30.4 ? <group position={[0, 12.2, -10.6]} scale={[jK, jK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "JOBLESS CLAIMS", s: 72, c: "#8affc1" }, { t: "57-YEAR LOW", s: 92, c: "#f5f7fa" }]} /></group> : null}
    {vK > 0.02 && t < 33.4 ? <group position={[0, 7.4, -10.5]} scale={[vK, vK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="SERVICES: FASTEST IN 9 MONTHS" bg="#101828" fg="#ffd36a" size={56} frame="#c9a227" /></group> : null}
    {/* THE PAYOFF, delivered mid-video: why the dollar is soaring — three more hikes are priced in */}
    {pK > 0.02 ? <group position={[0, 12.3, -10.6]} scale={[pK, pK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "THREE HIKES", s: 92, c: "#ffd36a" }, { t: "PRICED BY SUMMER", s: 72, c: "#f5f7fa" }]} /></group> : null}
    <Glow p={[0, 10, -11]} r={7} color="#c9a227" o={0.12} />
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="thumb" s={0.8} />
  </>);
};

/* =================== S4 36.10 – 47.29  the twist: payrolls fell 6,000 vs 90,000 expected =================== */
const K4: Key[] = [
  { t: 36.10, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 47.29, pos: [0, 4.2, 15.6], look: [0, 4.2, -6], fov: 58 },
];
const S4 = ({ t }: Ctx) => {
  const pK = seg(t, 36.1, 36.65, Easing.out(Easing.back(1.7)));
  const eK = seg(t, 42.4, 42.95, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 44.3, 44.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[36.2, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {/* a red arrow points down: the jobs miss */}
    <CoinStack p={[-3.4, 0, -6.2]} n={2} />
    <group position={[2.8, 2.2, -6.2]}>
      <Box p={[0, 0.9, 0]} s={[0.9, 3.4, 0.5]} color="#e5233a" line={2} />
      <Box p={[0, -1.2, 0]} s={[2.6, 1.6, 0.5]} color="#e5233a" line={2} rot={[0, 0, Math.PI]} />
    </group>
    {pK > 0.02 && t < 42.4 ? <group position={[0, 12.3, -10.6]} scale={[pK, pK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "PAYROLLS FELL 6,000", s: 76, c: "#ff9a8a" }, { t: "VS 90,000 EXPECTED", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {eK > 0.02 && t < 44.3 ? <group position={[0, 7.4, -10.5]} scale={[eK, eK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="DOLLAR EASED OFF ITS HIGH" bg="#101828" fg="#ff9a8a" size={60} frame="#e5233a" /></group> : null}
    {dK > 0.02 ? <group position={[0, 12.3, -10.6]} scale={[dK, dK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "BUT THE HIKE", s: 92, c: "#8affc1" }, { t: "STILL A DONE DEAL", s: 72, c: "#f5f7fa" }]} /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
    <Plant p={[-6.6, 0, -4.5]} />
  </>);
};

/* =================== S5 47.29 – 57.16  closing: how many more? + NOT FINANCIAL ADVICE =================== */
const K5: Key[] = [
  { t: 47.29, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 57.16, pos: [0, 4.2, 15.6], look: [0, 4.3, -6], fov: 57 },
];
const S5 = ({ t }: Ctx) => {
  const qK = seg(t, 47.3, 47.85, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 49.0, 49.55, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 51.5, 52.05, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 55.9, 56.4, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[55.9, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {qK > 0.02 && t < 55.9 ? <group position={[0, 11.9, -10.6]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "THE QUESTION:", s: 92, c: "#ffd36a" }, { t: "HOW MANY MORE?", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 55.9 ? <group position={[-4.5, 7.0, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[6.2, 0.9]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={92} frame="#c9a227" /></group> : null}
    {dK > 0.02 && t < 55.9 ? <group position={[0, 7.4, -10.5]} scale={[dK, dK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="DECEMBER: USUALLY ITS WORST" bg="#2a0f14" fg="#ff9a8a" size={60} frame="#e5233a" /></group> : null}
    {/* the closer: NOT FINANCIAL ADVICE, big and centred; the bull is stepped far
        left and small so nothing covers the board (the reels #1-#4 pattern) */}
    {nK > 0.02 ? <group position={[1.2, 4.35, -9.6]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={10.8} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 104, c: "#ff9a8a" }, { t: "ADVICE", s: 104, c: "#ff9a8a" }]} /></group> : null}
    <Bull p={[-4.85, 0, -3.5]} t={t} pose="shrug" s={0.72} />
  </>);
};

const CUTS = [0, 14.58, 26.53, 36.10, 47.29, 57.16];
export const MarketWireV32: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1a12">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1424" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#241a12" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1120" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 14.58 ? "rgba(80,255,140,.06)" : t < 26.53 ? "rgba(120,190,255,.06)" : t < 36.10 ? "rgba(255,200,110,.06)" : t < 47.29 ? "rgba(120,190,255,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
