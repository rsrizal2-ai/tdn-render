// The Market Wire #17 — "Bitcoin Lost Its Crown":
// Bitcoin slipped back below $60,000 on Wednesday 2 Dec 2026, giving up
// Tuesday's rebound (topped $61,400) as the 10-year yield held above 5%
// (5.066%). ADP: private employers added 76,000 jobs in November, below
// the 80,000 forecast; October revised down to 67,000 from 86,000. Traders
// price a December hike at 91% (CME FedWatch, Binance market update);
// the Fed meets Dec 8-9, decision Dec 9. The twist: on the day Warren
// Buffett died, Berkshire Hathaway's market value ($1.218T) passed
// Bitcoin's ($1.199T). Gold rose past $3,640; Bitcoin funds lost $314.4M
// on Tuesday, a 10th straight day of outflows. Friday brings the jobs
// report. No price prediction, no financial advice beyond the closing board.
// Sources: Binance Market Update 2 Dec 2026; Bitcoin Magazine 2 Dec 2026;
// CryptoDisrupt 2 Dec 2026; NewsBTC 2 Dec 2026. Verified 3 Dec 2026.
// CAUTION: the 91% figure is the CME FedWatch reading in the Binance
// update (pre-ADP); another source put post-ADP odds near 94% — the script
// uses 91% and cites the Binance figure. Berkshire/Bitcoin values are the
// 8marketcap snapshot via ChainCatcher cited by Binance.
// Host: the channel's cartoon bull mascot (navy suit, sunglasses, gold SF
// emblem), same as reels #1-#16.
// 9:16 720x1280 30fps, 1657 frames (55.15 s voiceover). Production only — parent releases.
// CUTS = [0, 5.13, 10.85, 18.81, 26.83, 39.33, 47.85, 55.15].
// S1 hook / S2 the slip / S3 ADP jobs / S4 yield + hike odds /
// S5 Berkshire passes Bitcoin / S6 gold + ETF outflows /
// S7 Friday payrolls + NOT FINANCIAL ADVICE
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
/* a bitcoin coin: orange disc with the B mark drawn in code */
const BtcCoin: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 0, 0]} rt={0.55} h={0.16} color="#f7931a" rot={[Math.PI / 2, 0, 0]} />
    <CanvasPlane p={[0, 0, 0.1]} s={[0.92, 0.92]} px={[128, 128]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.fillStyle = "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle";
      c.font = "900 84px Inter, Arial"; c.fillText("₿", W / 2, H / 2 + 4);
    }} />
  </group>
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

/* =================== S1 0 – 5.13  hook: below $60K, again =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.2, -6], fov: 60 },
  { t: 5.13, pos: [0, 4.2, 16.2], look: [0, 4.2, -6], fov: 58 },
];
const S1 = ({ t }: Ctx) => {
  const bK = seg(t, 0.5, 1.05, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 2.6, 3.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.6, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={56} />
    <Box p={[0, 6.2, -12.5]} s={[30, 12.4, 0.4]} color="#2c1218" line={0} />
    <Sign p={[0, 17.2, -12]} s={[11.8, 0.95]} text="THE MARKET WIRE — DECEMBER 2" bg="#101828" fg="#ffd36a" size={72} frame="#c9a227" />
    <BtcCoin p={[0, 6.4, -7.0]} s={2.6} />
    <Glow p={[0, 6.4, -7.0]} r={3.0} color="#f7931a" o={0.3} />
    {bK > 0.02 ? <group position={[0, 11.9, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#2a0f14" frame="#e5233a" lines={[{ t: "BELOW $60K", s: 110, c: "#ff9a8a" }, { t: "AGAIN.", s: 88, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 7.5, -10.5]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.9]} text="BITCOIN LOST MORE THAN A PRICE LEVEL" bg="#101828" fg="#ffd36a" size={56} frame="#c9a227" /></group> : null}
    <Bull p={[-4.55, 0, -3.6]} t={t} pose="point" />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S2 5.13 – 10.85  the slip: rebound given up =================== */
const K2: Key[] = [
  { t: 5.13, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 10.85, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S2 = ({ t }: Ctx) => {
  const bK = seg(t, 5.6, 6.15, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 8.2, 8.75, Easing.out(Easing.back(1.7)));
  const prog = clamp(seg(t, 5.3, 10.4));
  return (<>
    <Cam t={t} keys={K2} impacts={[[5.7, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {/* a falling line chart: $61,400 down to $59,600 */}
    <CanvasPlane p={[0, 8.6, -10.6]} s={[11.0, 5.4]} px={[900, 442]} frame="#e5233a" draw={(c, W, H) => {
      c.fillStyle = "#0d1524"; c.fillRect(0, 0, W, H);
      c.strokeStyle = "#22314e"; c.lineWidth = 2;
      for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(0, (H / 5) * i); c.lineTo(W, (H / 5) * i); c.stroke(); }
      const pts: [number, number][] = [[46, 96], [180, 84], [320, 130], [470, 190], [620, 260], [770, 330], [854, 380]];
      const n = Math.max(2, Math.round(1 + prog * (pts.length - 1)));
      const shown = pts.slice(0, n);
      c.beginPath(); c.moveTo(shown[0][0], shown[0][1]);
      for (const [x, y] of shown.slice(1)) c.lineTo(x, y);
      c.strokeStyle = "#ff5a4c"; c.lineWidth = 9; c.lineJoin = "round"; c.stroke();
      c.fillStyle = "#ffd36a"; c.beginPath(); c.arc(shown[0][0], shown[0][1], 13, 0, 7); c.fill();
      c.beginPath(); c.arc(shown[shown.length - 1][0], shown[shown.length - 1][1], 13, 0, 7); c.fill();
      c.fillStyle = "#f5f7fa"; c.textAlign = "left"; c.textBaseline = "middle";
      c.font = "900 44px Inter, Arial"; c.fillText("TUE · $61,400", 40, 52);
      c.fillStyle = "#ff9a8a"; c.textAlign = "right"; c.fillText("WED · $59,600", W - 36, H - 52);
    }} />
    {bK > 0.02 && t < 8.2 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#e5233a" lines={[{ t: "TUESDAY'S REBOUND", s: 60, c: "#ff9a8a" }, { t: "GIVEN UP", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 5.6, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="YIELDS HELD ABOVE 5%" bg="#2a0f14" fg="#ff9a8a" size={80} frame="#e5233a" /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
  </>);
};

/* =================== S3 10.85 – 18.81  ADP jobs: 76K, below forecast =================== */
const K3: Key[] = [
  { t: 10.85, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 18.81, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S3 = ({ t }: Ctx) => {
  const bK = seg(t, 11.4, 11.95, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 14.2, 14.75, Easing.out(Easing.back(1.7)));
  const rK = seg(t, 16.5, 17.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[11.5, 0.09]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2e2114" line={0} />
    {/* two jobs bars: forecast 80K vs actual 76K */}
    <CanvasPlane p={[0, 7.6, -10.6]} s={[10.0, 5.2]} px={[768, 400]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#0d1524"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#5a7292"; c.fillRect(90, 120, 250, 120);
      c.fillStyle = "#f5f7fa"; c.font = "900 52px Inter, Arial"; c.textAlign = "left"; c.textBaseline = "middle";
      c.fillText("FORECAST", 90, 90); c.fillText("80,000", 360, 180);
      c.fillStyle = "#e5233a"; c.fillRect(90, 260, 237, 120);
      c.fillStyle = "#ff9a8a"; c.fillText("ACTUAL", 90, 320); c.fillText("76,000", 347, 320);
      c.fillStyle = "#ffd36a"; c.font = "900 44px Inter, Arial"; c.textAlign = "center"; c.fillText("ADP · NOVEMBER JOBS", W / 2, H - 28);
    }} />
    {bK > 0.02 && t < 14.2 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "ADP: 76,000 JOBS", s: 68, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 && t < 16.5 ? <group position={[0, 10.0, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="BELOW THE 80,000 FORECAST" bg="#101828" fg="#ffd36a" size={72} frame="#c9a227" /></group> : null}
    {rK > 0.02 ? <group position={[0, 6.6, -10.4]} scale={[rK, rK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="OCTOBER REVISED DOWN TO 67,000" bg="#0d2f47" fg="#8ae8ff" size={64} frame="#38b6d9" /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="thumb" s={0.8} />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S4 18.81 – 26.83  the yield + 91% hike odds =================== */
const K4: Key[] = [
  { t: 18.81, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 26.83, pos: [0, 4.2, 15.6], look: [0, 4.2, -6], fov: 58 },
];
const S4 = ({ t }: Ctx) => {
  const bK = seg(t, 19.3, 19.85, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 22.5, 23.05, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 24.9, 25.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[19.4, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2c1218" line={0} />
    {bK > 0.02 && t < 22.5 ? <group position={[0, 12.2, -10.7]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#e5233a" lines={[{ t: "10-YEAR YIELD", s: 76, c: "#8ae8ff" }, { t: "5.06%", s: 120, c: "#ff9a8a" }]} /></group> : null}
    {sK > 0.02 && t < 24.9 ? <group position={[0, 8.2, -10.5]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#2a0f14" frame="#e5233a" lines={[{ t: "DECEMBER HIKE: 91%", s: 64, c: "#ff9a8a" }]} /></group> : null}
    {cK > 0.02 ? <group position={[0, 5.4, -10.4]} scale={[cK, cK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.9]} text="FED MEETS DECEMBER 8–9" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="point" s={0.8} />
    <Plant p={[-6.6, 0, -4.5]} />
  </>);
};

/* =================== S5 26.83 – 39.33  Berkshire passes Bitcoin (payoff) =================== */
const K5: Key[] = [
  { t: 26.83, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 39.33, pos: [0, 4.2, 15.8], look: [0, 4.3, -6], fov: 58 },
];
const S5 = ({ t }: Ctx) => {
  const bK = seg(t, 27.4, 27.95, Easing.out(Easing.back(1.7)));
  const t1K = seg(t, 30.0, 30.55, Easing.out(Easing.back(1.7)));
  const t2K = seg(t, 32.5, 33.05, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 35.6, 36.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[27.5, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {bK > 0.02 && t < 30.0 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "BERKSHIRE PASSED", s: 64, c: "#ffd36a" }, { t: "BITCOIN", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {t1K > 0.02 ? <group position={[-4.55, 10.4, -10.6]} scale={[t1K, t1K, 1]}><Tile p={[0, 0, 0]} w={4.6} label="BERKSHIRE" value="$1.218T" pct="RANK 17" up /></group> : null}
    {t2K > 0.02 ? <group position={[4.55, 10.4, -10.6]} scale={[t2K, t2K, 1]}><Tile p={[0, 0, 0]} w={4.6} label="BITCOIN" value="$1.199T" pct="RANK 18" up={false} /></group> : null}
    {sK > 0.02 ? <group position={[0, 6.6, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="ON THE DAY BUFFETT DIED" bg="#2a0f14" fg="#ff9a8a" size={76} frame="#e5233a" /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="shrug" s={0.8} />
  </>);
};

/* =================== S6 39.33 – 47.85  gold up, ETF outflows day 10 =================== */
const K6: Key[] = [
  { t: 39.33, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 47.85, pos: [0, 4.2, 15.8], look: [0, 4.3, -6], fov: 58 },
];
const S6 = ({ t }: Ctx) => {
  const gK = seg(t, 40.0, 40.55, Easing.out(Easing.back(1.7)));
  const eK = seg(t, 42.5, 43.05, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 45.0, 45.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[40.1, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2e2114" line={0} />
    {gK > 0.02 ? <group position={[-4.55, 11.6, -10.6]} scale={[gK, gK, 1]}><Tile p={[0, 0, 0]} w={4.0} label="GOLD" value="$3,644" pct="+1.0%" up /></group> : null}
    {eK > 0.02 ? <group position={[4.55, 11.6, -10.6]} scale={[eK, eK, 1]}><Tile p={[0, 0, 0]} w={4.0} label="BTC FUNDS" value="-$314M" pct="DAY 10" up={false} /></group> : null}
    {sK > 0.02 ? <group position={[0, 6.6, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="TENTH STRAIGHT DAY OF OUTFLOWS" bg="#101828" fg="#ffd36a" size={64} frame="#c9a227" /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
    <Plant p={[-6.6, 0, -4.5]} />
  </>);
};

/* =================== S7 47.85 – 55.15  Friday payrolls + NFA =================== */
const K7: Key[] = [
  { t: 47.85, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 55.15, pos: [0, 4.2, 15.6], look: [0, 4.3, -6], fov: 57 },
];
const S7 = ({ t }: Ctx) => {
  const cK = seg(t, 48.3, 48.85, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 49.8, 50.35, Easing.out(Easing.back(1.7)));
  const mK = seg(t, 52.4, 52.95, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 54.2, 54.7, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[54.2, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {cK > 0.02 && t < 49.8 ? <group position={[0, 10.4, -10.6]} scale={[cK, cK, 1]}><CalBoard p={[0, 0, 0]} w={5.4} top="DECEMBER" day="4" label="PAYROLLS" col="#c9a227" /></group> : null}
    {bK > 0.02 && t < 52.4 ? <group position={[-2.2, 12.2, -10.7]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={8.6} bg="#101828" frame="#e5233a" lines={[{ t: "IF IT COMES IN HOT", s: 56, c: "#ff9a8a" }, { t: "THE HIKE IS LOCKED IN", s: 44, c: "#f5f7fa" }]} /></group> : null}
    {mK > 0.02 && t < 54.2 ? <group position={[-4.5, 7.0, -10.4]} scale={[mK, mK, 1]}><Sign p={[0, 0, 0]} s={[6.2, 0.9]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={92} frame="#c9a227" /></group> : null}
    {/* the closer: NOT FINANCIAL ADVICE, big and centred; the bull is stepped far
        left and small so nothing covers the board (the reels #1-#4 pattern) */}
    {nK > 0.02 ? <group position={[1.2, 4.35, -9.6]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={10.8} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 104, c: "#ff9a8a" }, { t: "ADVICE", s: 104, c: "#ff9a8a" }]} /></group> : null}
    <Bull p={[-4.85, 0, -3.5]} t={t} pose="shrug" s={0.72} />
  </>);
};

const CUTS = [0, 5.13, 10.85, 18.81, 26.83, 39.33, 47.85, 55.15];
export const MarketWireV17: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#160a10">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1120" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#241a12" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#160a10" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#241a12" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a1120" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 5.13 ? "rgba(255,80,60,.07)" : t < 10.85 ? "rgba(120,190,255,.06)" : t < 18.81 ? "rgba(255,200,110,.06)" : t < 26.83 ? "rgba(255,80,60,.07)" : t < 39.33 ? "rgba(120,190,255,.06)" : t < 47.85 ? "rgba(255,200,110,.06)" : "rgba(255,200,110,.06)"} />
      {/* S1 chip: data basis */}
      {t > 0.4 && t < 2.3 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 260, textAlign: "center" }}>
          <span style={{ display: "inline-block", background: "rgba(10,16,30,.88)", color: "#ffd36a", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 38, padding: "16px 30px", borderRadius: 18 }}>
            2 DEC 2026 · BINANCE MARKET UPDATE
          </span>
        </div>
      ) : null}
      <Captions />
    </AbsoluteFill>
  );
};
