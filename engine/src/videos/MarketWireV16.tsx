// The Market Wire #16 — "The Fed Hike Is Nearly a Done Deal":
// A December Fed hike is ~94% priced for a 25bp rise on 9 Dec per the CME
// FedWatch Tool (FXStreet; Reuters via Oilprice; 92% in the morning, 94% in
// the later update). The US 10-year yield jumped back above 5% (5.04-5.07%,
// highest in two weeks) after strong data: ISM manufacturing 55.4 (Nov) and
// JOLTS job openings 7.739M (Oct, most since May 2024) — both beating
// forecasts (TradingEconomics; FXStreet; Freekonomist). Gold slipped to
// ~$3,606/oz (-0.57% close; futures -1% to $3,600) and silver held near $43
// (Ausecure close $43.15; Investopedia). Brent +4%+ on reports of a possible
// strike on Iran (Freekonomist; Cointelegraph). Fed meets Dec 8-9, decision
// Dec 9. No price prediction, no financial advice beyond the closing board.
// Host: the channel's cartoon bull mascot (navy suit, sunglasses, gold SF
// emblem) — same as reels #1-#8.
// 9:16 720x1280 30fps, 1703 frames (56.68 s voiceover). Production only — parent releases.
// CUTS = [0, 11.06, 18.14, 30.87, 40.92, 53.01, 56.68].
// S1 hook / S2 the yield / S3 the data / S4 gold and silver /
// S5 oil and the message / S6 the meeting date + NOT FINANCIAL ADVICE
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
    c.fillStyle = "#ff9a8a"; c.font = "900 36px Inter, Arial"; c.textAlign = "center";
    c.fillText("OVERSOLD", bx + bw * 0.15, by + bh + 52);
    c.fillStyle = "#8ae8ff"; c.font = "900 44px Inter, Arial";
    c.fillText("30", bx + bw * 0.32, by + bh + 52);
    c.fillStyle = "#8affc1"; c.fillText("70", bx + bw * 0.7, by + bh + 52);
    c.fillStyle = "#5a7292"; c.textAlign = "right"; c.fillText("100", bx + bw, by + bh + 52);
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

/* =================== S1 0 – 11.06  hook: a hike is 94% certain =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.2, -6], fov: 60 },
  { t: 11.06, pos: [0, 4.2, 16.2], look: [0, 4.2, -6], fov: 58 },
];
const S1 = ({ t }: Ctx) => {
  const bK = seg(t, 1.9, 2.45, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 6.3, 6.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[2.0, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={56} />
    <Box p={[0, 6.2, -12.5]} s={[30, 12.4, 0.4]} color="#2e2114" line={0} />
    <Sign p={[0, 17.2, -12]} s={[11.8, 0.95]} text="THE MARKET WIRE — DECEMBER" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" />
    {bK > 0.02 ? <group position={[0, 11.9, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#2a0f14" frame="#e5233a" lines={[{ t: "94%", s: 148, c: "#ff9a8a" }, { t: "CERTAIN", s: 88, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 7.5, -10.5]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.9]} text="DECEMBER 9 · CME FEDWATCH" bg="#101828" fg="#ffd36a" size={72} frame="#c9a227" /></group> : null}
    <Glow p={[0, 10, -11]} r={7} color="#e5233a" o={0.12} />
    <Bull p={[-4.55, 0, -3.6]} t={t} pose="point" />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S2 11.06 – 18.14  the yield jumps back above 5% =================== */
const K2: Key[] = [
  { t: 11.06, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 18.14, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S2 = ({ t }: Ctx) => {
  const bK = seg(t, 13.0, 13.55, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 15.4, 15.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[13.0, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2c1218" line={0} />
    {bK > 0.02 ? <group position={[0, 11.8, -10.7]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#e5233a" lines={[{ t: "10-YEAR YIELD", s: 76, c: "#8ae8ff" }, { t: "5.05%", s: 120, c: "#ff9a8a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 7.4, -10.5]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="HIGHEST IN TWO WEEKS" bg="#2a0f14" fg="#ff9a8a" size={80} frame="#e5233a" /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
  </>);
};

/* =================== S3 18.14 – 30.87  the data: ISM beats, jobs surge =================== */
const K3: Key[] = [
  { t: 18.14, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 30.87, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S3 = ({ t }: Ctx) => {
  const bK = seg(t, 22.4, 22.95, Easing.out(Easing.back(1.7)));
  const jK = seg(t, 26.0, 26.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[22.4, 0.09]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {bK > 0.02 ? <group position={[0, 12.2, -10.7]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "ISM MANUFACTURING 55.4", s: 64, c: "#8ae8ff" }, { t: "BEAT FORECASTS", s: 76, c: "#ffd36a" }]} /></group> : null}
    {jK > 0.02 ? <group position={[0, 8.2, -10.5]} scale={[jK, jK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#101828" frame="#2fd46a" lines={[{ t: "JOB OPENINGS 7.74 MILLION", s: 60, c: "#8affc1" }, { t: "MOST SINCE MAY 2024", s: 72, c: "#f5f7fa" }]} /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="thumb" s={0.8} />
    <Plant p={[-6.6, 0, -4.5]} />
  </>);
};

/* =================== S4 30.87 – 40.92  gold feels it, silver holds =================== */
const K4: Key[] = [
  { t: 30.87, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 40.92, pos: [0, 4.2, 15.6], look: [0, 4.2, -6], fov: 58 },
];
const S4 = ({ t }: Ctx) => {
  const gK = seg(t, 35.4, 35.95, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 39.3, 39.85, Easing.out(Easing.back(1.7)));
  const fK = seg(t, 33.6, 34.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[35.4, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2e2114" line={0} />
    {fK > 0.02 ? <group position={[0, 15.6, -10.9]} scale={[fK, fK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="A HOT ECONOMY, A HAWKISH FED" bg="#101828" fg="#ffd36a" size={68} frame="#c9a227" /></group> : null}
    {gK > 0.02 ? <group position={[-4.55, 11.6, -10.6]} scale={[gK, gK, 1]}><Tile p={[0, 0, 0]} w={4.0} label="GOLD" value="$3,606" pct="-0.6%" up={false} /></group> : null}
    {sK > 0.02 ? <group position={[4.55, 11.6, -10.6]} scale={[sK, sK, 1]}><Tile p={[0, 0, 0]} w={4.0} label="SILVER" value="$43" pct="+0.4%" up /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
  </>);
};

/* =================== S5 40.92 – 53.01  oil jumps, but the message is the yield =================== */
const K5: Key[] = [
  { t: 40.92, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 53.01, pos: [0, 4.2, 15.8], look: [0, 4.3, -6], fov: 58 },
];
const S5 = ({ t }: Ctx) => {
  const bK = seg(t, 41.8, 42.35, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 46.2, 46.75, Easing.out(Easing.back(1.7)));
  const mK = seg(t, 49.7, 50.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2c1218" line={0} />
    {bK > 0.02 ? <group position={[0, 12.2, -10.7]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#e5233a" lines={[{ t: "BRENT +4% ON REPORTS", s: 64, c: "#ff9a8a" }, { t: "OF A POSSIBLE IRAN STRIKE", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 8.8, -10.5]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="STOCKS STILL ROSE" bg="#0d2f1a" fg="#8affc1" size={84} frame="#2fd46a" /></group> : null}
    {mK > 0.02 ? <group position={[0, 5.6, -10.4]} scale={[mK, mK, 1]}><Board p={[0, 0, 0]} w={11.8} bg="#160d18" frame="#c9a227" lines={[{ t: "CHEAP MONEY IS", s: 76, c: "#8ae8ff" }, { t: "NOT COMING BACK", s: 80, c: "#ffd36a" }]} /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="shrug" s={0.8} />
  </>);
};

/* =================== S6 53.01 – 56.68  the meeting date + NFA =================== */
const K6: Key[] = [
  { t: 53.01, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 56.68, pos: [0, 4.2, 15.6], look: [0, 4.3, -6], fov: 57 },
];
const S6 = ({ t }: Ctx) => {
  const cK = seg(t, 53.3, 53.85, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 54.6, 55.1, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 55.3, 55.8, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[55.2, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {cK > 0.02 ? <group position={[2.2, 10.4, -10.6]} scale={[cK, cK, 1]}><CalBoard p={[0, 0, 0]} w={5.4} top="DECEMBER" day="8–9" label="FED MEETS" col="#c9a227" /></group> : null}
    {bK > 0.02 ? <group position={[-4.5, 7.0, -10.4]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[6.2, 0.9]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={92} frame="#c9a227" /></group> : null}
    {/* the closer: NOT FINANCIAL ADVICE, big and centred; the bull is stepped far
        left and small so nothing covers the board (the reels #1-#4 pattern) */}
    {nK > 0.02 ? <group position={[1.2, 4.35, -9.6]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={10.8} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 104, c: "#ff9a8a" }, { t: "ADVICE", s: 104, c: "#ff9a8a" }]} /></group> : null}
    <Bull p={[-4.85, 0, -3.5]} t={t} pose="shrug" s={0.72} />
  </>);
};

const CUTS = [0, 11.06, 18.14, 30.87, 40.92, 53.01, 56.68];
export const MarketWireV16: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1120">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#160a10" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0a1120" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#241a12" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#160a10" trans="ghost">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1120" trans="whip">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 11.06 ? "rgba(255,200,110,.06)" : t < 18.14 ? "rgba(255,80,60,.07)" : t < 30.87 ? "rgba(120,190,255,.06)" : t < 40.92 ? "rgba(255,200,110,.06)" : t < 53.01 ? "rgba(255,80,60,.07)" : "rgba(255,200,110,.06)"} />
      {/* S1 chip: data basis */}
      {t > 0.4 && t < 2.3 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 260, textAlign: "center" }}>
          <span style={{ display: "inline-block", background: "rgba(10,16,30,.88)", color: "#ffd36a", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 38, padding: "16px 30px", borderRadius: 18 }}>
            1 DEC 2026 · CME FEDWATCH
          </span>
        </div>
      ) : null}
      <Captions />
    </AbsoluteFill>
  );
};
