// The Market Wire #8 — "ETH's Longest Oversold RSI Streak Since 2018":
// ETH daily RSI below 30 for 18 straight days (Brave New Coin, 28 Nov 2026,
// citing @MaxCrypto/X), the longest oversold stretch since December 2018.
// ETH near $1,645, down ~27% in November, RSI ~28.3. Second source:
// TradingView (29 Nov) — RSI below 30 every day since Nov 10, only two longer
// streaks since 2017 (23 days Mar-Apr 2018, 28 days Nov-Dec 2018); ETH fell
// from $2,053 to a low of $1,538 during the streak. In Nov 2018 ETH kept
// falling after day 19 and found its low on day 27, ~12% lower. Third check:
// CoinSeekly (29 Nov close RSI 26.0, oversold 20 days, entered 10 Nov at
// $2,053.21); Mercatus (28 Nov close $1,645.85, RSI 27.14, below 20/50/200-day
// MAs). No price prediction, no financial advice beyond the closing board.
// Host: the channel's cartoon bull mascot (navy suit, sunglasses, gold SF
// emblem) — same as reels #1-#4.
// 9:16 720x1280 30fps, 1441 frames (47.95 s voiceover). Production only — parent releases.
// CUTS = [0, 9.55, 16.46, 20.07, 28.97, 36.29, 42.45, 47.95].
// S1 hook / S2 the gauge / S3 what oversold means / S4 the fall /
// S5 the 2018 warning / S6 momentum, not a bottom / S7 the question + NOT FINANCIAL ADVICE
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
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/* ---------- scene wrapper (same pattern as MarketWireV1-V4) ---------- */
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

/* ---------- shared boards (same pattern as MarketWireV1-V4) ---------- */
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
/* a calendar board (same pattern as MarketWireV2/V3) */
const CalBoard: React.FC<{ p: V3; w: number; top: string; day: string; label: string; col: string }> = ({ p, w, top, day, label, col }) => (
  <CanvasPlane p={p} s={[w, w * 0.92]} px={[512, 471]} frame={col} draw={(c, W, H) => {
    c.fillStyle = "#f5f7fa"; c.fillRect(0, 0, W, H);
    c.fillStyle = col; c.fillRect(0, 0, W, 108);
    c.fillStyle = "#ffffff"; c.font = "900 62px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText(top, W / 2, 56);
    c.fillStyle = "#14141f"; c.font = "900 150px Inter, Arial"; c.fillText(day, W / 2, 245);
    c.fillStyle = col; c.font = "900 47px Inter, Arial"; c.fillText(label, W / 2, H - 52);
  }} />
);
/* the Ethereum diamond mark, drawn in code on a canvas */
const ethMark = (c: CanvasRenderingContext2D, W: number, H: number, col: string) => {
  c.fillStyle = col;
  c.beginPath(); c.moveTo(W * 0.5, H * 0.05); c.lineTo(W * 0.86, H * 0.42); c.lineTo(W * 0.5, H * 0.58); c.lineTo(W * 0.14, H * 0.42); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(W * 0.14, H * 0.5); c.lineTo(W * 0.5, H * 0.66); c.lineTo(W * 0.5, H * 0.95); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(W * 0.86, H * 0.5); c.lineTo(W * 0.5, H * 0.66); c.lineTo(W * 0.5, H * 0.95); c.closePath(); c.fill();
};
/* an Ethereum coin: purple disc with the diamond mark drawn in code */
const EthCoin: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 0, 0]} rt={0.55} h={0.16} color="#627eea" rot={[Math.PI / 2, 0, 0]} />
    <CanvasPlane p={[0, 0, 0.1]} s={[0.92, 0.92]} px={[128, 128]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); ethMark(c, W, H, "#ffffff");
    }} />
  </group>
);
/* an RSI gauge board: 0-100 scale, red zone under 30, needle pinned at 28 */
const RsiGauge: React.FC<{ p: V3; w: number }> = ({ p, w }) => (
  <CanvasPlane p={p} s={[w, w * 0.62]} px={[900, 558]} frame="#8a7bff" draw={(c, W, H) => {
    c.fillStyle = "#0d1524"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#f5f7fa"; c.textAlign = "left"; c.textBaseline = "middle";
    c.font = "900 46px Inter, Arial"; c.fillText("DAILY RSI — 14 DAY", 40, 52);
    c.fillStyle = "#8ae8ff"; c.textAlign = "right"; c.fillText("ETH", W - 40, 52);
    const bx = 60, bw = W - 120, by = 150, bh = 90;
    c.fillStyle = "#e5233a"; c.fillRect(bx, by, bw * 0.3, bh);
    c.fillStyle = "#3a4a63"; c.fillRect(bx + bw * 0.3, by, bw * 0.4, bh);
    c.fillStyle = "#2fd46a"; c.fillRect(bx + bw * 0.7, by, bw * 0.3, bh);
    c.strokeStyle = "#f5f7fa"; c.lineWidth = 4; c.strokeRect(bx, by, bw, bh);
    const nx = bx + bw * 0.28;
    c.fillStyle = "#ffd36a"; c.beginPath(); c.moveTo(nx, by - 34); c.lineTo(nx - 22, by - 78); c.lineTo(nx + 22, by - 78); c.closePath(); c.fill();
    c.fillStyle = "#ffd36a"; c.fillRect(nx - 5, by - 6, 10, bh + 12);
    c.fillStyle = "#ff9a8a"; c.font = "900 44px Inter, Arial"; c.textAlign = "center";
    c.fillText("OVERSOLD", bx + bw * 0.15, by + bh + 52);
    c.fillStyle = "#8ae8ff"; c.fillText("30", bx + bw * 0.3, by + bh + 52);
    c.fillStyle = "#8affc1"; c.fillText("70", bx + bw * 0.7, by + bh + 52);
    c.fillStyle = "#5a7292"; c.textAlign = "left"; c.fillText("0", bx, by + bh + 52);
    c.textAlign = "right"; c.fillText("100", bx + bw, by + bh + 52);
    c.fillStyle = "#ffd36a"; c.textAlign = "center"; c.font = "900 92px Inter, Arial";
    c.fillText("RSI 28", W / 2, 440);
    c.fillStyle = "#ff9a8a"; c.font = "900 44px Inter, Arial";
    c.fillText("PINNED BELOW 30", W / 2, H - 44);
  }} />
);
/* a descending cliff line-chart board (S4): $2,053 down to the $1,538 low */
const EthCliff: React.FC<{ p: V3; w: number }> = ({ p, w }) => (
  <CanvasPlane p={p} s={[w, w * 0.62]} px={[900, 558]} frame="#e5233a" draw={(c, W, H) => {
    c.fillStyle = "#0d1524"; c.fillRect(0, 0, W, H);
    c.strokeStyle = "#22314e"; c.lineWidth = 2;
    for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(0, (H / 5) * i); c.lineTo(W, (H / 5) * i); c.stroke(); }
    const pts: [number, number][] = [[46, 96], [150, 118], [250, 104], [350, 176], [450, 214], [545, 268], [640, 322], [730, 384], [830, 442]];
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (const [x, y] of pts.slice(1)) c.lineTo(x, y);
    c.lineTo(830, H - 6); c.lineTo(46, H - 6); c.closePath();
    c.fillStyle = "rgba(229,35,58,0.20)"; c.fill();
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (const [x, y] of pts.slice(1)) c.lineTo(x, y);
    c.strokeStyle = "#ff5a4c"; c.lineWidth = 9; c.lineJoin = "round"; c.stroke();
    for (const [x, y] of [pts[0], pts[pts.length - 1]]) { c.fillStyle = "#ffd36a"; c.beginPath(); c.arc(x, y, 13, 0, 7); c.fill(); }
    c.fillStyle = "#f5f7fa"; c.textAlign = "left"; c.textBaseline = "middle";
    c.font = "900 44px Inter, Arial"; c.fillText("NOV 10 · $2,053", 40, 52);
    c.fillStyle = "#ff9a8a"; c.textAlign = "right"; c.fillText("LOW · $1,538", W - 36, 386);
    c.fillStyle = "#ff5a4c"; c.textAlign = "left"; c.font = "900 40px Inter, Arial"; c.fillText("ETHEREUM — THE STREAK", 40, H - 52);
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
      {/* shoes + trousers */}
      <Box p={[-0.42, 0.12, 0.08]} s={[0.52, 0.24, 0.98]} color="#14141f" line={2} />
      <Box p={[0.42, 0.12, 0.08]} s={[0.52, 0.24, 0.98]} color="#14141f" line={2} />
      <Box p={[-0.42, 0.82, 0]} s={[0.54, 1.25, 0.62]} color="#23232e" line={2} />
      <Box p={[0.42, 0.82, 0]} s={[0.54, 1.25, 0.62]} color="#23232e" line={2} />
      {/* suit torso, shirt, gold tie */}
      <Box p={[0, 2.15, 0]} s={[1.95, 1.75, 1.02]} color="#1d2a44" line={3} />
      <Box p={[0, 2.18, 0.53]} s={[0.82, 1.5, 0.06]} color="#f5f7fa" line={1} />
      <Box p={[0, 2.2, 0.6]} s={[0.27, 1.15, 0.05]} color="#c9a227" line={1} />
      {/* gold SF chest emblem */}
      <CanvasPlane p={[0.63, 2.52, 0.56]} s={[0.54, 0.54]} px={[128, 128]} draw={(c, W, H) => {
        c.clearRect(0, 0, W, H); c.fillStyle = "#c9a227"; c.beginPath(); c.arc(W / 2, H / 2, 58, 0, 7); c.fill();
        c.fillStyle = "#14141f"; c.font = "900 52px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("SF", W / 2, H / 2 + 3);
      }} />
      {/* arms */}
      <group position={[1.08, 2.78, 0]} rotation={[0, 0, rzR]}>
        <Box p={[0, -0.58, 0]} s={[0.44, 1.3, 0.52]} color="#1d2a44" line={2} />
        <Ball p={[0, -1.32, 0]} r={0.22} color="#8a5a32" ink={0.03} />
        {pose === "thumb" ? <Box p={[0.05, -1.62, 0.05]} s={[0.16, 0.42, 0.16]} color="#8a5a32" line={1} /> : null}
      </group>
      <group position={[-1.08, 2.78, 0]} rotation={[0, 0, rzL]}>
        <Box p={[0, -0.58, 0]} s={[0.44, 1.3, 0.52]} color="#1d2a44" line={2} />
        <Ball p={[0, -1.32, 0]} r={0.22} color="#8a5a32" ink={0.03} />
      </group>
      {/* neck + head */}
      <Cyl p={[0, 3.12, 0]} rt={0.3} h={0.34} color="#7a4e2a" line={1} />
      <group position={[0, 3.92, 0]} rotation={[0, 0, headTilt]}>
        <Ball p={[0, 0, 0]} r={0.92} color="#8a5a32" s={[1.12, 0.98, 0.95]} ink={0.05} />
        {/* horns + ears */}
        <Cyl p={[-1.02, 0.44, -0.05]} rt={0.09} rb={0.17} h={0.95} color="#e9e4d8" line={2} rot={[0, 0, 0.85]} />
        <Cyl p={[1.02, 0.44, -0.05]} rt={0.09} rb={0.17} h={0.95} color="#e9e4d8" line={2} rot={[0, 0, -0.85]} />
        <Ball p={[-1.08, -0.02, 0]} r={0.3} color="#7a4e2a" s={[1, 0.55, 0.8]} ink={0.03} />
        <Ball p={[1.08, -0.02, 0]} r={0.3} color="#7a4e2a" s={[1, 0.55, 0.8]} ink={0.03} />
        {/* snout + nostrils */}
        <Ball p={[0, -0.34, 0.6]} r={0.5} color="#d9b98c" s={[1.25, 0.72, 0.8]} ink={0.04} />
        <Ball p={[-0.22, -0.3, 1.0]} r={0.07} color="#3a2415" ink={0.01} />
        <Ball p={[0.22, -0.3, 1.0]} r={0.07} color="#3a2415" ink={0.01} />
        {/* sunglasses */}
        <Box p={[-0.42, 0.14, 0.8]} s={[0.74, 0.42, 0.1]} color="#0b0d1a" line={2} />
        <Box p={[0.42, 0.14, 0.8]} s={[0.74, 0.42, 0.1]} color="#0b0d1a" line={2} />
        <Box p={[0, 0.14, 0.8]} s={[0.22, 0.09, 0.1]} color="#0b0d1a" line={1} />
      </group>
    </group>
  );
};

/* =================== S1 0 – 9.55  hook: eighteen straight days oversold =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.2, -6], fov: 60 },
  { t: 9.55, pos: [0, 4.2, 16.2], look: [0, 4.2, -6], fov: 58 },
];
const S1 = ({ t }: Ctx) => {
  const bK = seg(t, 0.4, 0.95, Easing.out(Easing.back(1.7)));
  const lK = seg(t, 7.4, 7.95, Easing.out(Easing.back(1.7)));
  const spin = t * 0.7;
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.5, 0.08]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={56} />
    <Box p={[0, 6.2, -12.5]} s={[30, 12.4, 0.4]} color="#16233a" line={0} />
    {/* the giant ethereum coin, slowly turning */}
    <group position={[3.9, 6.6, -10.8]} rotation={[0, spin, 0]}>
      <Cyl p={[0, 0, 0]} rt={2.5} h={0.5} color="#627eea" rot={[Math.PI / 2, 0, 0]} />
      <CanvasPlane p={[0, 0, 0.28]} s={[4.1, 4.1]} px={[256, 256]} draw={(c, W, H) => {
        c.clearRect(0, 0, W, H); ethMark(c, W, H, "#ffffff");
      }} />
      <CanvasPlane p={[0, 0, -0.28]} s={[4.1, 4.1]} px={[256, 256]} rot={[0, Math.PI, 0]} draw={(c, W, H) => {
        c.clearRect(0, 0, W, H); ethMark(c, W, H, "#ffffff");
      }} />
    </group>
    <Glow p={[3.9, 6.6, -10.2]} r={4.6} color="#627eea" o={0.28} />
    <Sign p={[0, 17.2, -12]} s={[11.8, 0.95]} text="THE MARKET WIRE — NOVEMBER" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" />
    {bK > 0.02 ? <group position={[-0.9, 11.6, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "EIGHTEEN STRAIGHT DAYS", s: 66, c: "#ff9a8a" }, { t: "DAILY RSI BELOW 30", s: 62, c: "#f5f7fa" }]} /></group> : null}
    {lK > 0.02 ? <group position={[0, 7.4, -10.5]} scale={[lK, lK, 1]}><Board p={[0, 0, 0]} w={11.4} bg="#101828" frame="#8a7bff" lines={[{ t: "LONGEST SINCE", s: 62, c: "#8ae8ff" }, { t: "DECEMBER 2018", s: 88, c: "#ffd36a" }]} /></group> : null}
    <Bull p={[-4.55, 0, -3.6]} t={t} pose="point" />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S2 9.55 – 16.46  the gauge: $1,645, -27%, RSI 28 =================== */
const K2: Key[] = [
  { t: 9.55, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 16.46, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S2 = ({ t }: Ctx) => {
  const gK = seg(t, 9.9, 10.45, Easing.out(Easing.back(1.7)));
  const mK = seg(t, 12.9, 13.45, Easing.out(Easing.back(1.7)));
  const rK = seg(t, 14.9, 15.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[12.9, 0.09]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {gK > 0.02 ? <group position={[0, 6.9, -12.2]} scale={[gK, gK, 1]}><RsiGauge p={[0, 0, 0]} w={13.0} /></group> : null}
    {mK > 0.02 ? <group position={[-4.75, 12.6, -10.6]} scale={[mK, mK, 1]}><Tile p={[0, 0, 0]} label="NOVEMBER" value="-27%" pct="-27%" up={false} /></group> : null}
    {rK > 0.02 ? <group position={[4.55, 12.6, -10.6]} scale={[rK, rK, 1]}><Tile p={[0, 0, 0]} label="DAILY RSI" value="28" pct="OVERSOLD" up={false} /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
  </>);
};

/* =================== S3 16.46 – 20.07  what oversold means =================== */
const K3: Key[] = [
  { t: 16.46, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 20.07, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S3 = ({ t }: Ctx) => {
  const bK = seg(t, 16.9, 17.45, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 19.1, 19.65, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[16.6, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2c1218" line={0} />
    {bK > 0.02 ? <group position={[0, 11.4, -10.7]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#160d18" frame="#e5233a" lines={[{ t: "THE SELLING HAS BEEN", s: 62, c: "#8ae8ff" }, { t: "RELENTLESS", s: 96, c: "#ff9a8a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 7.0, -10.5]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="NOT THAT IT IS OVER" bg="#2a0f14" fg="#ff9a8a" size={84} frame="#e5233a" /></group> : null}
    <Glow p={[0, 9, -11]} r={7} color="#ff4a3c" o={0.13} />
    <Bull p={[-4.6, 0, -3.4]} t={t} pose="down" s={0.8} />
  </>);
};

/* =================== S4 20.07 – 28.97  the fall: $2,053 to $1,538 =================== */
const K4: Key[] = [
  { t: 20.07, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 28.97, pos: [0, 4.2, 15.6], look: [0, 4.2, -6], fov: 58 },
];
const S4 = ({ t }: Ctx) => {
  const cK = seg(t, 20.4, 20.95, Easing.out(Easing.back(1.7)));
  const tK = seg(t, 22.0, 22.55, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 22.9, 23.45, Easing.out(Easing.back(1.7)));
  const headShake = t > 26.9 && t < 28.3 ? Math.sin(t * 7) * 0.09 : 0;
  const rain = (i: number) => {
    const y = 13.5 - ((t * 6.5 + i * 1.37) % 13);
    return <Box key={i} p={[-8.5 + rnd(i * 3.9) * 17, y, -11.6]} s={[0.07, 0.85, 0.04]} color="#7fa8c9" line={0} rot={[0, 0, 0.18]} />;
  };
  return (<>
    <Cam t={t} keys={K4} impacts={[[22.9, 0.1]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#1d1426" b="#150e1d" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#241430" line={0} />
    {Array.from({ length: 16 }, (_, i) => rain(i))}
    {cK > 0.02 ? <group position={[0, 6.1, -12.2]} scale={[cK, cK, 1]}><EthCliff p={[0, 0, 0]} w={13.2} /></group> : null}
    {tK > 0.02 ? <group position={[-4.75, 12.4, -10.6]} scale={[tK, tK, 1]}><Tile p={[0, 0, 0]} label="ETHER" value="$1,645" pct="-27%" up={false} /></group> : null}
    {bK > 0.02 ? <group position={[4.55, 12.2, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={8.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "FROM $2,053", s: 60, c: "#8ae8ff" }, { t: "LOW $1,538", s: 78, c: "#ff9a8a" }]} /></group> : null}
    <Glow p={[0, 8, -11]} r={7} color="#b04aff" o={0.13} />
    <Bull p={[4.45, 0, -3.4]} t={t} pose="down" headTilt={headShake} s={0.78} />
  </>);
};

/* =================== S5 28.97 – 36.29  the 2018 warning =================== */
const K5: Key[] = [
  { t: 28.97, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 36.29, pos: [0, 4.2, 15.8], look: [0, 4.3, -6], fov: 58 },
];
const S5 = ({ t }: Ctx) => {
  const cK = seg(t, 29.4, 29.95, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 32.6, 33.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2e2114" line={0} />
    {cK > 0.02 ? <group position={[-4.3, 10.0, -10.6]} scale={[cK, cK, 1]}><CalBoard p={[0, 0, 0]} w={5.6} top="NOVEMBER" day="2018" label="THE BEAR MARKET" col="#8a5a32" /></group> : null}
    {bK > 0.02 ? <group position={[2.4, 11.0, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={10.6} bg="#160d18" frame="#e5233a" lines={[{ t: "KEPT FALLING AFTER DAY 19", s: 54, c: "#8ae8ff" }, { t: "LOW ON DAY 27 · -12%", s: 62, c: "#ff9a8a" }]} /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S6 36.29 – 42.45  momentum, not a bottom =================== */
const K6: Key[] = [
  { t: 36.29, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 42.45, pos: [0, 4.2, 15.8], look: [0, 4.3, -6], fov: 58 },
];
const S6 = ({ t }: Ctx) => {
  const sK = seg(t, 36.6, 37.15, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 37.4, 37.95, Easing.out(Easing.back(1.7)));
  const mK = seg(t, 39.2, 39.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {sK > 0.02 ? <group position={[0, 13.5, -10.9]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.9]} text="OVERSOLD IS NOT A BOTTOM" bg="#101828" fg="#ff9a8a" size={84} frame="#e5233a" /></group> : null}
    {bK > 0.02 ? <group position={[0, 10.2, -10.7]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} lines={[{ t: "OVERSOLD MEASURES", s: 72, c: "#8ae8ff" }, { t: "MOMENTUM, NOT A BOTTOM", s: 62, c: "#ffd36a" }]} bg="#101828" frame="#c9a227" /></group> : null}
    {mK > 0.02 ? <group position={[0, 6.4, -10.5]} scale={[mK, mK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="IT HAS STAYED OVERSOLD LONGER" bg="#0d2f1a" fg="#8affc1" size={76} frame="#2fd46a" /></group> : null}
    <Bull p={[4.6, 0, -3.3]} t={t} pose="shrug" s={0.8} />
  </>);
};

/* =================== S7 42.45 – 47.95  the question + NFA =================== */
const K7: Key[] = [
  { t: 42.45, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 47.95, pos: [0, 4.2, 15.6], look: [0, 4.3, -6], fov: 57 },
];
const S7 = ({ t }: Ctx) => {
  const pK = seg(t, 42.8, 43.35, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 45.2, 45.75, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 45.9, 46.4, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 46.9, 47.4, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[46.8, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {pK > 0.02 && t < 45.1 ? <group position={[0.4, 9.9, -10.7]} scale={[pK, pK, 1]}><Board p={[0, 0, 0]} w={11.6} lines={[{ t: "NOT WHETHER IT", s: 72, c: "#8ae8ff" }, { t: "LOOKS CHEAP", s: 84, c: "#ffd36a" }]} bg="#101828" frame="#c9a227" /></group> : null}
    {qK > 0.02 && t < 46.75 ? <group position={[0.4, 9.9, -10.7]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={11.6} lines={[{ t: "IS THE SELLING", s: 80, c: "#ff9a8a" }, { t: "DONE?", s: 96, c: "#ffd36a" }]} bg="#101828" frame="#c9a227" /></group> : null}
    {bK > 0.02 ? <group position={[-4.5, 7.0, -10.4]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[6.2, 0.9]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={92} frame="#c9a227" /></group> : null}
    {/* the closer: NOT FINANCIAL ADVICE, big and centred; the bull is stepped far
        left and small so nothing covers the board (the reels #1-#4 pattern) */}
    {nK > 0.02 ? <group position={[1.2, 4.35, -9.6]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={10.8} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 104, c: "#ff9a8a" }, { t: "ADVICE", s: 104, c: "#ff9a8a" }]} /></group> : null}
    <Bull p={[-4.85, 0, -3.5]} t={t} pose="shrug" s={0.72} />
  </>);
};

const CUTS = [0, 9.55, 16.46, 20.07, 28.97, 36.29, 42.45, 47.95];
export const MarketWireV8: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1120">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1120" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#160a10" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#12081f" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#241a12" trans="ghost">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1120" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a1120" trans="whip">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 9.55 ? "rgba(255,150,60,.06)" : t < 16.46 ? "rgba(120,190,255,.06)" : t < 20.07 ? "rgba(255,80,60,.07)" : t < 28.97 ? "rgba(150,90,255,.06)" : t < 36.29 ? "rgba(255,200,110,.06)" : t < 42.45 ? "rgba(80,255,150,.05)" : "rgba(255,200,110,.06)"} />
      {/* S1 chip: data basis */}
      {t > 0.4 && t < 2.3 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center" }}>
          <span style={{ display: "inline-block", background: "rgba(10,16,30,.88)", color: "#ffd36a", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 46, padding: "16px 30px", borderRadius: 18 }}>
            DATA: 28 NOV 2026 · BRAVE NEW COIN
          </span>
        </div>
      ) : null}
      <Captions />
    </AbsoluteFill>
  );
};
