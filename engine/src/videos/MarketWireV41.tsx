// The Market Wire #41 — "Bitcoin Bounced $6,000 in 48 Hours":
// Bitcoin bounced from a Saturday low near $40,800 — its lowest since
// January 2024 — to about $47,200 on Sunday 6 Dec 2026, a $6,000+ move
// in 48 hours. The crash: Friday $3.62B liquidated, Saturday $4.34B,
// nearly 600,000 traders liquidated Saturday alone; spot BTC ETFs lost
// about $1.25B in two sessions; Fear & Greed 9 (5 Dec) / 8 (6 Dec).
// The trigger was a question about math, not a hack: on 2 Dec the NSA,
// CISA and the White House cyber office warned AI advances could weaken
// some cryptography; on 4 Dec a rumor (Martin Shkreli, citing unnamed
// sources) claimed OpenAI had proved P = BQP — denied by OpenAI the
// same evening. On Saturday 5 Dec OpenAI and Anthropic said together
// there is no immediate threat; Bitcoin jumped about 3% in minutes.
// Sunday's short squeeze peaked near $47,247 with $120M+ of shorts
// liquidated in an hour. Even so, Standard Chartered cut its year-end
// target from $100,000 to $60,000. The payoff, mid-video: no exchange
// failed, no one was hacked — the trigger was a question about math.
// Host: the channel's cartoon bull mascot (navy suit, sunglasses, gold SF
// emblem) — same as reels #1-#20.
// Sources: TradingView/CryptoBriefing 6 Dec (low $40,700-40,900, recovery
// $46,000-47,000, ETF outflows $1.25-1.80B, StanChart $100k->$60k);
// SeekingAlpha 6 Dec (Sunday rebound above $46,336, low $40,833 Binance,
// StanChart cut); AskTraders 6 Dec (low ~$40,900, recovered ~$46,200);
// Bitcoin.com News 4-5 Dec (Coinglass $3.62B Fri / $4.34B Sat, 497,530 /
// 591,214 traders, ETF -$1.25B two sessions, Fear & Greed 6 on 4 Dec);
// Kaupr 6 Dec ($3.62B Fri / $4.34B Sat); alternative.me via CoinStats /
// BlockchainBubbles / Datawallet (Fear & Greed 9 on 5 Dec, 8 on 6 Dec);
// Briefly/Bitcoin Magazine 6 Dec (peak $47,247, +$6,000 above $40,000,
// joint statement 12:21 p.m. ET, NSA 2 Dec warning); AInvest / dev.to /
// Medium (Shkreli P=BQP rumor 4 Dec, denied same evening by Dan Roberts
// and Mark Chen). Verified 7 Dec 2026.
// 9:16 720x1280 30fps, 1671 frames (55.61 s voiceover). Production only — parent releases.
// CUTS = [0, 7.10, 20.18, 32.56, 38.82, 51.64, 55.61].
// S1 hook / S2 the crash: $40,800, $8B wiped, fear 9 /
// S3 the payoff: no hack — a question about math /
// S4 the turn: OpenAI + Anthropic, no immediate threat /
// S5 the bounce: $47,200, $120M shorts, StanChart cuts /
// S6 the question + NOT FINANCIAL ADVICE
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

/* =================== S1 0 – 7.10  hook: $6,000 in 48 hours =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.2, -6], fov: 60 },
  { t: 7.10, pos: [0, 4.2, 16.2], look: [0, 4.2, -6], fov: 58 },
];
const S1 = ({ t }: Ctx) => {
  const bK = seg(t, 0.05, 0.6, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 1.22, 1.77, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 3.33, 3.88, Easing.out(Easing.back(1.7)));
  const wK = seg(t, 5.61, 6.16, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={56} />
    <Box p={[0, 6.2, -12.5]} s={[30, 12.4, 0.4]} color="#2c1218" line={0} />
    <Sign p={[0, 17.2, -12]} s={[11.8, 0.95]} text="THE MARKET WIRE — DECEMBER" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" />
    {bK > 0.02 && t < 1.22 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#2a0f14" frame="#e5233a" lines={[{ t: "$6,000", s: 150, c: "#ff9a8a" }]} /></group> : null}
    {sK > 0.02 && t < 3.33 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#101828" frame="#c9a227" lines={[{ t: "IN 48 HOURS", s: 104, c: "#ffd36a" }]} /></group> : null}
    {s2K > 0.02 && t < 5.61 ? <group position={[0, 12.4, -10.6]} scale={[s2K, s2K, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#2a0f14" frame="#e5233a" lines={[{ t: "LOWEST SINCE", s: 96, c: "#ff9a8a" }, { t: "JANUARY 2024", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {wK > 0.02 ? <group position={[0, 7.6, -10.5]} scale={[wK, wK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.9]} text="AND THE REASON MAY SURPRISE YOU" bg="#2a0f14" fg="#ff9a8a" size={52} frame="#e5233a" /></group> : null}
    <Glow p={[0, 10, -11]} r={7} color="#e5233a" o={0.12} />
    <Bull p={[-4.55, 0, -3.6]} t={t} pose="point" />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S2 7.10 – 20.18  the crash: $40,800, $8B wiped, fear 9 =================== */
const K2: Key[] = [
  { t: 7.10, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 20.18, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S2 = ({ t }: Ctx) => {
  const bK = seg(t, 7.15, 7.7, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 10.85, 11.4, Easing.out(Easing.back(1.7)));
  const fK = seg(t, 17.50, 18.05, Easing.out(Easing.back(1.7)));
  const gK = seg(t, 18.96, 19.51, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[7.15, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {bK > 0.02 && t < 10.85 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "$40,800", s: 120, c: "#ff9a8a" }, { t: "SATURDAY'S LOW", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 17.50 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "$3.62B FRIDAY", s: 84, c: "#ffd36a" }, { t: "$4.34B SATURDAY", s: 84, c: "#ff9a8a" }]} /></group> : null}
    {fK > 0.02 && t < 18.96 ? <group position={[0, 12.4, -10.6]} scale={[fK, fK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "FEAR INDEX: 9", s: 104, c: "#8ae8ff" }]} /></group> : null}
    {gK > 0.02 ? <group position={[0, 7.6, -10.5]} scale={[gK, gK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.9]} text="EXTREME FEAR" bg="#101828" fg="#8ae8ff" size={76} frame="#38b6d9" /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
    <Plant p={[-6.6, 0, -4.5]} />
  </>);
};

/* =================== S3 20.18 – 32.56  the payoff: no hack — a question about math =================== */
const K3: Key[] = [
  { t: 20.18, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 32.56, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S3 = ({ t }: Ctx) => {
  const bK = seg(t, 20.78, 21.33, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 23.69, 24.24, Easing.out(Easing.back(1.7)));
  const tK = seg(t, 25.96, 26.51, Easing.out(Easing.back(1.7)));
  const rK = seg(t, 29.25, 29.8, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 31.27, 31.82, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[20.78, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2c1218" line={0} />
    {bK > 0.02 && t < 23.69 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#8a7bff" lines={[{ t: "NO EXCHANGE FAILED", s: 76, c: "#c9b8ff" }, { t: "NO ONE WAS HACKED", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 25.96 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "A QUESTION", s: 96, c: "#ff9a8a" }, { t: "ABOUT MATH", s: 96, c: "#f5f7fa" }]} /></group> : null}
    {tK > 0.02 && t < 29.25 ? <group position={[0, 12.4, -10.6]} scale={[tK, tK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "NSA WARNING", s: 96, c: "#ffd36a" }, { t: "DECEMBER 2", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {rK > 0.02 && t < 31.27 ? <group position={[0, 12.4, -10.6]} scale={[rK, rK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "RUMOR: OPENAI", s: 84, c: "#ff9a8a" }, { t: "CRACKED THE CODE", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {dK > 0.02 ? <group position={[0, 7.6, -10.5]} scale={[dK, dK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.9]} text="DENIED THE SAME EVENING" bg="#101828" fg="#8ae8ff" size={58} frame="#38b6d9" /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="shrug" s={0.8} />
  </>);
};

/* =================== S4 32.56 – 38.82  the turn: OpenAI + Anthropic, no immediate threat =================== */
const K4: Key[] = [
  { t: 32.56, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 38.82, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S4 = ({ t }: Ctx) => {
  const bK = seg(t, 33.14, 33.69, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 35.34, 35.89, Easing.out(Easing.back(1.7)));
  const gK = seg(t, 36.93, 37.48, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[33.14, 0.09]]} />
    <Lights warm="#d8ffd8" />
    <Floor kind="tile" a="#0f2418" b="#0b1a12" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#122e1c" line={0} />
    {bK > 0.02 && t < 35.34 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0f2418" frame="#3ecf6e" lines={[{ t: "OPENAI +", s: 104, c: "#8affab" }, { t: "ANTHROPIC", s: 104, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 36.93 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#3ecf6e" lines={[{ t: "NO IMMEDIATE", s: 96, c: "#8affab" }, { t: "THREAT", s: 96, c: "#f5f7fa" }]} /></group> : null}
    {gK > 0.02 ? <group position={[0, 7.6, -10.5]} scale={[gK, gK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.9]} text="BITCOIN JUMPED 3% IN MINUTES" bg="#0f2418" fg="#8affab" size={58} frame="#3ecf6e" /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="thumb" s={0.8} />
    <Plant p={[-6.6, 0, -4.5]} />
  </>);
};

/* =================== S5 38.82 – 51.64  the bounce: $47,200, $120M shorts, StanChart cuts =================== */
const K5: Key[] = [
  { t: 38.82, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 51.64, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S5 = ({ t }: Ctx) => {
  const bK = seg(t, 39.37, 39.92, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 41.52, 42.07, Easing.out(Easing.back(1.7)));
  const tK = seg(t, 43.60, 44.15, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 47.90, 48.45, Easing.out(Easing.back(1.7)));
  const gK = seg(t, 49.29, 49.84, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[39.37, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {bK > 0.02 && t < 41.52 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0f2418" frame="#3ecf6e" lines={[{ t: "SHORTS", s: 104, c: "#8affab" }, { t: "SQUEEZED", s: 104, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 43.60 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "$47,200", s: 120, c: "#ffd36a" }, { t: "SUNDAY PEAK", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {tK > 0.02 && t < 47.90 ? <group position={[0, 12.4, -10.6]} scale={[tK, tK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "$120M SHORTS", s: 96, c: "#ff9a8a" }, { t: "GONE IN 1 HOUR", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {cK > 0.02 && t < 49.29 ? <group position={[0, 7.6, -10.5]} scale={[cK, cK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.9]} text="STANDARD CHARTERED CUTS TARGET" bg="#2a0f14" fg="#ff9a8a" size={52} frame="#e5233a" /></group> : null}
    {gK > 0.02 ? <group position={[0, 12.4, -10.6]} scale={[gK, gK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "$100K TO $60K", s: 104, c: "#ffd36a" }]} /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="point" s={0.8} />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S6 51.64 – 55.61  the question + NOT FINANCIAL ADVICE =================== */
const K6: Key[] = [
  { t: 51.64, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 55.61, pos: [0, 4.2, 15.6], look: [0, 4.3, -6], fov: 57 },
];
const S6 = ({ t }: Ctx) => {
  const bK = seg(t, 51.70, 52.25, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 53.21, 53.76, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 54.50, 55.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[54.50, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {bK > 0.02 && t < 53.21 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#101828" frame="#c9a227" lines={[{ t: "A $6,000 BOUNCE", s: 96, c: "#ffd36a" }]} /></group> : null}
    {qK > 0.02 && t < 54.50 ? <group position={[0, 12.4, -10.6]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#101828" frame="#8a7bff" lines={[{ t: "BOTTOM IN?", s: 104, c: "#c9b8ff" }, { t: "OR JUST THE EYE OF THE STORM?", s: 52, c: "#f5f7fa" }]} /></group> : null}
    {/* the closer: NOT FINANCIAL ADVICE, big and centred; the bull is stepped far
        left and small so nothing covers the board (the reels #1-#4 pattern) */}
    {nK > 0.02 ? <group position={[1.2, 4.35, -9.6]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={10.8} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 104, c: "#ff9a8a" }, { t: "ADVICE", s: 104, c: "#ff9a8a" }]} /></group> : null}
    <Bull p={[-4.85, 0, -3.5]} t={t} pose="shrug" s={0.72} />
  </>);
};

const CUTS = [0, 7.10, 20.18, 32.56, 38.82, 51.64, 55.61];
export const MarketWireV41: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#160a10">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1120" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#160a10" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1a10" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1120" trans="ghost">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 7.10 ? "rgba(255,80,60,.07)" : t < 20.18 ? "rgba(120,190,255,.06)" : t < 32.56 ? "rgba(255,80,60,.07)" : t < 38.82 ? "rgba(80,255,140,.06)" : t < 51.64 ? "rgba(120,190,255,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
