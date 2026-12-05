// The Market Wire #37 — "80% of Tesla's Future Is a Robot":
// At Tesla's 2026 annual shareholder meeting (Austin, Thursday 3 Dec 2026),
// Elon Musk said humanoid robot Optimus could eventually account for roughly
// 80% of Tesla's long-term revenue. Robotaxis about 15%; everything else
// (cars, batteries, chargers) just 5%. Musk called the figures "rough
// guesses". Tesla began Optimus production at its Fremont factory (Oct 2026);
// the line is designed for 1 million robots a year. Musk expects a "very
// useful" robot made at scale around Q4 2027; consumers could get one "in
// about a year"; AI5 chip (to power Optimus) at volume production Q2 2027.
// Scaling production is "at least 10x harder" than designing it. Tesla
// currently reports zero Optimus revenue; Q3 2026 revenue was ~$28 billion,
// flat year-on-year, while R&D costs jumped ~69%. Model S and Model X
// production has ended. No price prediction, no financial advice beyond the
// closing board.
// Host: the channel's cartoon bull mascot (navy suit, sunglasses, gold SF
// emblem) — same as reels #1-#20.
// Sources: Motley Fool (80/15/5, "rough guesses", Fremont 1M/yr, 10x harder);
// Inc. (80/15/5, Q3 ~73% auto sales, volume production Q2 next year, "very
// useful" Q4, "about a year", Model S/X ended); Not a Tesla App (80/15/5,
// Fremont Oct start, 1M/yr, AI5 Q2 2027, "very useful" Q4 2027, "about a
// year", 10x harder, harmonic drives); Electrek/GlobalData (Q3 revenue
// $28.05B flat, R&D +69% to $2.76B). Verified 6 Dec 2026.
// 9:16 720x1280 30fps, 1651 frames (54.96 s voiceover). Production only — parent releases.
// CUTS = [0, 8.04, 23.94, 40.36, 50.88, 54.96].
// S1 hook / S2 the split 80-15-5 / S3 the build (payoff: the timeline) /
// S4 the hard part + today / S5 the bet + NOT FINANCIAL ADVICE
// (bull stepped far aside, board clear — the reels #1-#4 closing pattern)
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

/* ---------- scene wrapper (same pattern as MarketWireV16) ---------- */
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

/* ---------- shared boards (same pattern as MarketWireV16) ---------- */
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

/* =================== S1 0 – 8.04  hook: 80% of Tesla's future is a robot =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.2, -6], fov: 60 },
  { t: 8.04, pos: [0, 4.2, 16.2], look: [0, 4.2, -6], fov: 58 },
];
const S1 = ({ t }: Ctx) => {
  const bK = seg(t, 0.3, 0.85, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 5.0, 5.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={56} />
    <Box p={[0, 6.2, -12.5]} s={[30, 12.4, 0.4]} color="#2c1218" line={0} />
    <Sign p={[0, 17.2, -12]} s={[11.8, 0.95]} text="THE MARKET WIRE — DECEMBER" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" />
    {bK > 0.02 && t < 5.0 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#2a0f14" frame="#e5233a" lines={[{ t: "80%", s: 120, c: "#ff9a8a" }, { t: "OF TESLA'S FUTURE", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#101828" frame="#c9a227" lines={[{ t: "A ROBOT", s: 104, c: "#ffd36a" }, { t: "EARNS $0", s: 96, c: "#f5f7fa" }]} /></group> : null}
    <Glow p={[0, 10, -11]} r={7} color="#e5233a" o={0.12} />
    <Bull p={[-4.55, 0, -3.6]} t={t} pose="point" />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S2 8.04 – 23.94  the split: Optimus 80%, robotaxis 15%, everything else 5% =================== */
const K2: Key[] = [
  { t: 8.04, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 23.94, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S2 = ({ t }: Ctx) => {
  const bK = seg(t, 10.3, 10.85, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 14.47, 15.02, Easing.out(Easing.back(1.7)));
  const tK = seg(t, 16.53, 17.08, Easing.out(Easing.back(1.7)));
  const gK = seg(t, 20.27, 20.82, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[10.4, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {bK > 0.02 && t < 14.47 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "OPTIMUS", s: 96, c: "#ffd36a" }, { t: "80% OF REVENUE", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 16.53 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#8a7bff" lines={[{ t: "ROBOTAXIS", s: 96, c: "#c9b8ff" }, { t: "15%", s: 120, c: "#f5f7fa" }]} /></group> : null}
    {tK > 0.02 && t < 20.27 ? <group position={[0, 12.4, -10.6]} scale={[tK, tK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "EVERYTHING ELSE", s: 76, c: "#ff9a8a" }, { t: "JUST 5%", s: 104, c: "#f5f7fa" }]} /></group> : null}
    {gK > 0.02 ? <group position={[0, 12.4, -10.6]} scale={[gK, gK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "ROUGH GUESSES", s: 84, c: "#ffd36a" }, { t: "BUT THE BET IS REAL", s: 64, c: "#f5f7fa" }]} /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="point" s={0.8} />
    <Plant p={[-6.6, 0, -4.5]} />
  </>);
};

/* =================== S3 23.94 – 40.36  the build: Fremont, 1M a year, end of 2027, AI5, buy in a year =================== */
const K3: Key[] = [
  { t: 23.94, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 40.36, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S3 = ({ t }: Ctx) => {
  const sK = seg(t, 26.0, 26.55, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 29.72, 30.27, Easing.out(Easing.back(1.7)));
  const xK = seg(t, 34.64, 35.19, Easing.out(Easing.back(1.7)));
  const pK = seg(t, 38.0, 38.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[26.0, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2c1218" line={0} />
    {sK > 0.02 && t < 29.72 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "FREMONT", s: 104, c: "#ffd36a" }, { t: "1 MILLION A YEAR", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {nK > 0.02 && t < 34.64 ? <group position={[0, 12.4, -10.6]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#8a7bff" lines={[{ t: "USEFUL ROBOT", s: 84, c: "#c9b8ff" }, { t: "END OF 2027", s: 96, c: "#f5f7fa" }]} /></group> : null}
    {xK > 0.02 && t < 38.0 ? <group position={[0, 12.4, -10.6]} scale={[xK, xK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "AI5 CHIP", s: 104, c: "#ffd36a" }, { t: "VOLUME Q2 2027", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {pK > 0.02 ? <group position={[0, 12.4, -10.6]} scale={[pK, pK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "BUY ONE", s: 104, c: "#8affc1" }, { t: "IN ABOUT A YEAR", s: 72, c: "#f5f7fa" }]} /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
  </>);
};

/* =================== S4 40.36 – 50.88  the hard part + today: 10x harder, revenue flat $28B, R&D +69% =================== */
const K4: Key[] = [
  { t: 40.36, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 50.88, pos: [0, 4.2, 15.6], look: [0, 4.2, -6], fov: 58 },
];
const S4 = ({ t }: Ctx) => {
  const bK = seg(t, 40.5, 41.05, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 44.5, 45.05, Easing.out(Easing.back(1.7)));
  const tK = seg(t, 48.06, 48.61, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[40.5, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {bK > 0.02 && t < 44.5 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "10x HARDER", s: 104, c: "#ff9a8a" }, { t: "TO MAKE THAN DESIGN", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 48.06 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "REVENUE FLAT", s: 84, c: "#ffd36a" }, { t: "$28 BILLION", s: 96, c: "#f5f7fa" }]} /></group> : null}
    {tK > 0.02 ? <group position={[0, 12.4, -10.6]} scale={[tK, tK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#8a7bff" lines={[{ t: "RESEARCH SPENDING", s: 72, c: "#c9b8ff" }, { t: "UP 69%", s: 104, c: "#f5f7fa" }]} /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
    <Plant p={[-6.6, 0, -4.5]} />
  </>);
};

/* =================== S5 50.88 – 54.96  the bet + NOT FINANCIAL ADVICE =================== */
const K5: Key[] = [
  { t: 50.88, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 54.96, pos: [0, 4.2, 15.6], look: [0, 4.3, -6], fov: 57 },
];
const S5 = ({ t }: Ctx) => {
  const bK = seg(t, 50.9, 51.45, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 52.0, 52.55, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 53.5, 54.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[53.5, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {bK > 0.02 && t < 53.5 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#101828" frame="#c9a227" lines={[{ t: "BETTING", s: 104, c: "#ffd36a" }, { t: "EVERYTHING", s: 96, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[-4.5, 7.0, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[6.2, 0.9]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={92} frame="#c9a227" /></group> : null}
    {/* the closer: NOT FINANCIAL ADVICE, big and centred; the bull is stepped far
        left and small so nothing covers the board (the reels #1-#4 pattern) */}
    {nK > 0.02 ? <group position={[1.2, 4.35, -9.6]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={10.8} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 104, c: "#ff9a8a" }, { t: "ADVICE", s: 104, c: "#ff9a8a" }]} /></group> : null}
    <Bull p={[-4.85, 0, -3.5]} t={t} pose="shrug" s={0.72} />
  </>);
};

const CUTS = [0, 8.04, 23.94, 40.36, 50.88, 54.96];
export const MarketWireV37: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#160a10">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1120" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#160a10" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1120" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 8.04 ? "rgba(255,80,60,.07)" : t < 23.94 ? "rgba(120,190,255,.06)" : t < 40.36 ? "rgba(255,80,60,.07)" : t < 50.88 ? "rgba(120,190,255,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
