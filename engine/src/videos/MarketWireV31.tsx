// The Market Wire #31 — "Asia Follows the Rout":
// Korea's Kospi fell 5.01% on Friday 4 Dec 2026, wiping out a six-session
// winning streak, after a Wall Street Journal report that OpenAI ended
// November with about $50B in annualised revenue — nearly 20% below its
// own Q4 target. Samsung -6.07%, SK Hynix -6.28%; the Korea Exchange
// halted program trading for five minutes (sidecar). Nikkei -2.70% to
// 59,944.73, first close below 60,000 since 27 Nov. SoftBank surged as
// much as +15% in the morning, then reversed to down 7.5%. Shanghai
// -1.24%, Hang Seng -1.17%. Angle differs from MW #10 (the Korea +6.2%
// rally): this is the rout — one weak number cracking the AI trade
// across an entire continent. No price prediction; closes with NOT
// FINANCIAL ADVICE. Host: the channel's cartoon bull.
// Sources: Reuters 4 Dec 2026 (via Euronext); dpa-AFX via TradingView;
// MarketWatch; businessnews.com.my; AInvest (WSJ figures). Verified
// 5 Dec 2026.
// 9:16 720x1280 30fps, 1559 frames (51.9 s voiceover). Production only.
// CUTS = [0, 8.43, 17.24, 26.75, 42.76, 51.9].
// S1 hook DOWN 5% IN ONE DAY / S2 Seoul collapse: Samsung -6.07%,
// SK Hynix -6.28%, program trading halted / S3 MID PAYOFF: the trigger,
// OpenAI's $50B miss, 20% below target / S4 Nikkei -2.7%, SoftBank
// +15% to -7.5%, Shanghai & Hong Kong down / S5 closing + NFA board
// (bull stepped far aside, board clear — the reels #1-#4 pattern).
// NO chip/text overlay over the hook board (MW #18/#20 lesson).
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Lights, Grade, Sign, ChartScreen, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

/* ---------- scene wrapper (same pattern as MarketWireV16/V22/V28) ---------- */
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

/* ---------- shared boards (same pattern as MarketWireV16/V22/V28) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
/* a scoreboard tile: label, big value, coloured % pill */
const Tile: React.FC<{ p: V3; w?: number; label: string; value: string; pct: string; up: boolean; dim?: boolean }> = ({ p, w = 4.35, label, value, pct, up, dim }) => (
  <CanvasPlane p={p} s={[w, w * 0.78]} px={[560, 437]} frame={up ? "#2fd46a" : "#e5233a"} draw={(c, W, H) => {
    c.fillStyle = dim ? "#0b1220" : "#101828"; c.fillRect(0, 0, W, H);
    c.textAlign = "center"; c.textBaseline = "middle";
    c.fillStyle = dim ? "#5a7292" : "#8ae8ff"; c.font = "900 54px Inter, Arial"; c.fillText(label, W / 2, 58);
    c.fillStyle = dim ? "#7d8ea8" : "#f5f7fa"; let fs = 96; c.font = `900 ${fs}px Inter, Arial`;
    while (c.measureText(value).width > W - 40 && fs > 30) { fs -= 6; c.font = `900 ${fs}px Inter, Arial`; }
    c.fillText(value, W / 2, 168);
    const col = up ? "#2fd46a" : "#ff5a4c";
    c.fillStyle = col; const pw = 300, ph = 92, px = (W - pw) / 2, py = 268;
    c.beginPath(); c.roundRect(px, py, pw, ph, 40); c.fill();
    c.fillStyle = "#0b0d1a"; c.font = "900 62px Inter, Arial"; c.fillText((up ? "▲ " : "▼ ") + pct, W / 2, py + ph / 2 + 4);
    c.fillStyle = dim ? "#5a7292" : col; c.font = "900 44px Inter, Arial"; c.fillText(up ? "▲" : "▼", W / 2, H - 34);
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

/* a stack of gold bitcoin coins */
const CoinStack: React.FC<{ p: V3; n?: number }> = ({ p, n = 3 }) => (
  <group position={p}>
    {Array.from({ length: n }).map((_, i) => (
      <Cyl key={i} p={[0, 0.35 + i * 0.62, 0]} rt={1.05} rb={1.05} h={0.6} color="#c9a227" line={2} />
    ))}
    <Cyl p={[0, 0.35 + n * 0.62, 0]} rt={0.95} rb={0.95} h={0.5} color="#ffd36a" line={2} />
  </group>
);

/* =================== S1 0 – 8.43  hook: DOWN 5% IN ONE DAY =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.2, -6], fov: 60 },
  { t: 8.43, pos: [0, 4.2, 16.2], look: [0, 4.2, -6], fov: 58 },
];
const S1 = ({ t }: Ctx) => {
  const bK = seg(t, 0.3, 0.85, Easing.out(Easing.back(1.7)));
  const kK = seg(t, 2.2, 2.75, Easing.out(Easing.back(1.7)));
  const aK = seg(t, 5.2, 5.75, Easing.out(Easing.back(1.7)));
  const oK = seg(t, 6.8, 7.35, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#2a1210" b="#1d0c0a" unit={2.4} w={60} d={56} />
    <Box p={[0, 6.2, -12.5]} s={[30, 12.4, 0.4]} color="#3a1a12" line={0} />
    <Sign p={[0, 17.2, -12]} s={[11.8, 0.95]} text="THE MARKET WIRE — DECEMBER" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" />
    {/* descending red bars on the back wall: the rout, drawn as a chart */}
    <Box p={[-8, 3.0, -12.2]} s={[2.2, 6.0, 0.3]} color="#e5233a" line={2} />
    <Box p={[-4, 2.5, -12.2]} s={[2.2, 5.0, 0.3]} color="#e5233a" line={2} />
    <Box p={[0, 2.0, -12.2]} s={[2.2, 4.0, 0.3]} color="#c01a2e" line={2} />
    <Box p={[4, 1.5, -12.2]} s={[2.2, 3.0, 0.3]} color="#c01a2e" line={2} />
    <Box p={[8, 1.0, -12.2]} s={[2.2, 2.0, 0.3]} color="#8f1220" line={2} />
    <CoinStack p={[-5.4, 0, -6.5]} n={2} />
    <CoinStack p={[5.4, 0, -6.5]} n={2} />
    {bK > 0.02 && t < 2.2 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "DOWN 5%", s: 110, c: "#ffd36a" }, { t: "IN ONE DAY", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {kK > 0.02 && t < 5.2 ? <group position={[0, 12.4, -10.6]} scale={[kK, kK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "KOSPI WIPED OUT", s: 76, c: "#ff9a8a" }, { t: "SIX-DAY WINNING STREAK", s: 48, c: "#f5f7fa" }]} /></group> : null}
    {aK > 0.02 && t < 6.8 ? <group position={[0, 7.5, -10.5]} scale={[aK, aK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="ASIA FOLLOWED IT DOWN" bg="#101828" fg="#ffd36a" size={68} frame="#c9a227" /></group> : null}
    {oK > 0.02 ? <group position={[0, 7.5, -10.5]} scale={[oK, oK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="ONE REPORT DID ALL OF THIS" bg="#0d2f1a" fg="#8affc1" size={60} frame="#2fd46a" /></group> : null}
    <Glow p={[0, 10, -11]} r={7} color="#e5233a" o={0.1} />
    <Bull p={[-4.55, 0, -3.6]} t={t} pose="point" />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S2 8.43 – 17.24  Seoul collapses: Samsung, SK Hynix, trading halt =================== */
const K2: Key[] = [
  { t: 8.43, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 17.24, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S2 = ({ t }: Ctx) => {
  const prog = clamp((t - 8.43) / 8.81);
  const sK = seg(t, 8.5, 9.05, Easing.out(Easing.back(1.7)));
  const mK = seg(t, 10.5, 11.05, Easing.out(Easing.back(1.7)));
  const hK = seg(t, 12.1, 12.65, Easing.out(Easing.back(1.7)));
  const pK = seg(t, 14.7, 15.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[8.5, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#0d1b2e" b="#0a1424" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#12263f" line={0} />
    <ChartScreen p={[0, 6.0, -11.8]} s={[13, 6.5]} prog={prog} up={false} label="KOSPI" big="-5.01%" bigK={1} />
    {sK > 0.02 && t < 10.5 ? <group position={[0, 12.2, -10.5]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="SEOUL OPENED HIGHER — THEN COLLAPSED" bg="#101828" fg="#ffd36a" size={48} frame="#c9a227" /></group> : null}
    {mK > 0.02 && t < 14.7 ? <group position={[-3.1, 11.6, -10.6]} scale={[mK, mK, 1]}><Tile p={[0, 0, 0]} w={4.6} label="SAMSUNG" value="-6.07%" pct="6.07%" up={false} /></group> : null}
    {hK > 0.02 && t < 14.7 ? <group position={[3.1, 11.6, -10.6]} scale={[hK, hK, 1]}><Tile p={[0, 0, 0]} w={4.6} label="SK HYNIX" value="-6.28%" pct="6.28%" up={false} /></group> : null}
    {pK > 0.02 ? <group position={[0, 7.5, -10.5]} scale={[pK, pK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="PROGRAM TRADING HALTED 5 MINUTES" bg="#2a0f14" fg="#ff9a8a" size={52} frame="#e5233a" /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
    <Plant p={[-6.6, 0, -4.5]} />
  </>);
};

/* =================== S3 17.24 – 26.75  MID PAYOFF: the trigger — OpenAI's $50B miss =================== */
const K3: Key[] = [
  { t: 17.24, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 26.75, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S3 = ({ t }: Ctx) => {
  const tK = seg(t, 17.3, 17.85, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 19.3, 19.85, Easing.out(Easing.back(1.7)));
  const wK = seg(t, 19.3, 19.85, Easing.out(Easing.back(1.7)));
  const pK = seg(t, 24.8, 25.35, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[17.4, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2e2114" line={0} />
    <CoinStack p={[-5.6, 0, -6.2]} n={2} />
    <CoinStack p={[5.6, 0, -6.2]} n={2} />
    {/* THE PAYOFF, delivered mid-video: one WSJ report on OpenAI's revenue did all of this */}
    {tK > 0.02 && t < 19.3 ? <group position={[0, 7.5, -10.5]} scale={[tK, tK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="THE TRIGGER" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" /></group> : null}
    {bK > 0.02 && t < 24.8 ? <group position={[0, 12.2, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "OPENAI'S $50 BILLION", s: 76, c: "#ffd36a" }, { t: "REVENUE MISS", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {wK > 0.02 && t < 24.8 ? <group position={[0, 7.5, -10.5]} scale={[wK, wK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="WALL STREET JOURNAL REPORT" bg="#0d2f1a" fg="#8affc1" size={52} frame="#2fd46a" /></group> : null}
    {pK > 0.02 ? <group position={[0, 12.2, -10.6]} scale={[pK, pK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NEARLY 20% BELOW", s: 76, c: "#ff9a8a" }, { t: "ITS OWN TARGET", s: 64, c: "#f5f7fa" }]} /></group> : null}
    <Glow p={[0, 10, -11]} r={7} color="#c9a227" o={0.12} />
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="point" s={0.8} />
  </>);
};

/* =================== S4 26.75 – 42.76  Tokyo falls, SoftBank swings +15% to -7.5% =================== */
const K4: Key[] = [
  { t: 26.75, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 42.76, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S4 = ({ t }: Ctx) => {
  const nK = seg(t, 26.9, 27.45, Easing.out(Easing.back(1.7)));
  const fK = seg(t, 29.9, 30.45, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 32.4, 32.95, Easing.out(Easing.back(1.7)));
  const gK = seg(t, 35.0, 35.55, Easing.out(Easing.back(1.7)));
  const rK = seg(t, 37.2, 37.75, Easing.out(Easing.back(1.7)));
  const hK = seg(t, 40.0, 40.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[26.9, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {nK > 0.02 && t < 29.9 ? <group position={[0, 11.6, -10.6]} scale={[nK, nK, 1]}><Tile p={[0, 0, 0]} w={4.6} label="NIKKEI" value="-2.70%" pct="2.70%" up={false} /></group> : null}
    {fK > 0.02 && t < 32.4 ? <group position={[0, 7.5, -10.5]} scale={[fK, fK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="FIRST CLOSE BELOW 60,000 IN A WEEK" bg="#101828" fg="#ffd36a" size={52} frame="#c9a227" /></group> : null}
    {sK > 0.02 && t < 35.0 ? <group position={[0, 12.2, -10.5]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="SOFTBANK: THE WILDEST SWING" bg="#101828" fg="#ffd36a" size={60} frame="#c9a227" /></group> : null}
    {gK > 0.02 && t < 37.2 ? <group position={[0, 11.6, -10.6]} scale={[gK, gK, 1]}><Tile p={[0, 0, 0]} w={4.6} label="SOFTBANK" value="+15%" pct="15%" up /></group> : null}
    {rK > 0.02 && t < 40.0 ? <group position={[0, 11.6, -10.6]} scale={[rK, rK, 1]}><Tile p={[0, 0, 0]} w={4.6} label="SOFTBANK" value="-7.5%" pct="7.5%" up={false} /></group> : null}
    {hK > 0.02 ? <group position={[0, 7.5, -10.5]} scale={[hK, hK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="SHANGHAI & HONG KONG DOWN OVER 1% EACH" bg="#101828" fg="#8ae8ff" size={46} frame="#2b3350" /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
    <Plant p={[-6.6, 0, -4.5]} />
  </>);
};

/* =================== S5 42.76 – 51.9  closing: one weak number + NOT FINANCIAL ADVICE =================== */
const K5: Key[] = [
  { t: 42.76, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 51.9, pos: [0, 4.2, 15.6], look: [0, 4.3, -6], fov: 57 },
];
const S5 = ({ t }: Ctx) => {
  const bK = seg(t, 42.9, 43.45, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 47.3, 47.85, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 50.7, 51.2, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[50.8, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {bK > 0.02 && t < 50.65 ? <group position={[0, 11.9, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "ONE WEAK NUMBER", s: 92, c: "#ff9a8a" }, { t: "THE AI TRADE CRACKED", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {qK > 0.02 && t < 50.65 ? <group position={[0, 7.5, -10.5]} scale={[qK, qK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="WARNING, OR JUST A WOBBLE?" bg="#101828" fg="#ffd36a" size={64} frame="#c9a227" /></group> : null}
    {/* the closer: NOT FINANCIAL ADVICE, big and centred; the bull is stepped far
        left and small so nothing covers the board (the reels #1-#4 pattern) */}
    {nK > 0.02 ? <group position={[1.2, 4.35, -9.6]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={10.8} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 104, c: "#ff9a8a" }, { t: "ADVICE", s: 104, c: "#ff9a8a" }]} /></group> : null}
    <Bull p={[-4.85, 0, -3.5]} t={t} pose="shrug" s={0.72} />
  </>);
};

const CUTS = [0, 8.43, 17.24, 26.75, 42.76, 51.9];
export const MarketWireV31: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1d0c0a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1424" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#241a12" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1120" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 8.43 ? "rgba(255,120,80,.06)" : t < 17.24 ? "rgba(120,190,255,.06)" : t < 26.75 ? "rgba(255,200,110,.06)" : t < 42.76 ? "rgba(120,190,255,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
