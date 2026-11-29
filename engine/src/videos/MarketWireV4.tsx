// The Market Wire #4 — "The Record Exodus": November 2026 became the worst month
// in Bitcoin ETF history. US spot Bitcoin ETFs lost $5.78B in November, smashing
// June's record $4.51B (Farside via news.bitcoin.com, crypto.news, Cryptonomist,
// TradingView News). Friday 27 Nov alone: -$389M, the 8th straight outflow
// session, BlackRock's IBIT -$327.2M of it. BTC ~$59,300 (coinbell snapshot,
// below $60K), -26.3% Oct 28 -> Nov 27. Fear & Greed Index 11 = Extreme Fear
// (alternative.me, live 29 Nov). The other way: gold $3,668.50-3,669 +2.9%,
// silver $43.70 +7.8% (coinbell), S&P 500 +1.6% to 7,297.49. Whale wallets
// (1K-10K BTC) added ~121,117 BTC Sep 30 - Nov 21 (CryptoQuant). US payrolls
// land Dec 4. One November session remains (Mon Nov 30).
// Host: the channel's cartoon bull mascot (navy suit, sunglasses, gold SF
// emblem) — same as reels #1-#3.
// 9:16 720x1280 30fps, 1501 frames (49.96 s voiceover). Production only — parent releases.
// CUTS = [0, 3.54, 11.86, 20.89, 28.63, 42.76, 49.99].
// S1 hook / S2 the record / S3 Friday's exodus / S4 price + fear /
// S5 the other way: gold, silver, whales / S6 one session left + NOT FINANCIAL ADVICE
// (bull stepped far aside, board clear — the reels #1-#3 closing pattern)
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Arrow3D } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/* ---------- scene wrapper (same pattern as MarketWireV1-V3) ---------- */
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

/* ---------- shared boards (same pattern as MarketWireV1-V3) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const Stamp: React.FC<{ p: V3; w: number; text: string; color?: string }> = ({ p, w, text, color = "#e5233a" }) => (
  <group position={p} rotation={[0, 0, -0.13]}>
    <CanvasPlane p={[0, 0, 0]} s={[w, w * 0.3]} px={[1024, 307]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.strokeStyle = color; c.lineWidth = 16; c.strokeRect(14, 14, W - 28, H - 28);
      c.fillStyle = color; c.textAlign = "center"; c.textBaseline = "middle";
      let fs = 118; c.font = `900 ${fs}px Inter, Arial`;
      while (c.measureText(text).width > W - 110 && fs > 30) { fs -= 6; c.font = `900 ${fs}px Inter, Arial`; }
      c.fillText(text, W / 2, H / 2 + 4);
    }} />
  </group>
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
/* a Bitcoin coin: orange disc with the B glyph drawn in code */
const BtcCoin: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 0, 0]} rt={0.55} h={0.16} color="#f7931a" rot={[Math.PI / 2, 0, 0]} />
    <CanvasPlane p={[0, 0, 0.1]} s={[0.92, 0.92]} px={[128, 128]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H);
      c.fillStyle = "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle";
      c.font = "900 84px Inter, Arial"; c.fillText("B", W / 2 + 4, H / 2 + 4);
      c.fillRect(W / 2 - 13, 16, 7, 96); c.fillRect(W / 2 + 8, 16, 7, 96);
    }} />
  </group>
);
/* a descending cliff line-chart board (S4): the October peak down to ~$59.3K */
const BtcCliff: React.FC<{ p: V3; w: number }> = ({ p, w }) => (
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
    c.font = "900 44px Inter, Arial"; c.fillText("OCT PEAK · $126K", 40, 52);
    c.fillStyle = "#ff9a8a"; c.textAlign = "right"; c.fillText("NOW · $59.3K", W - 36, 386);
    c.fillStyle = "#ff5a4c"; c.textAlign = "left"; c.font = "900 40px Inter, Arial"; c.fillText("BITCOIN — ONE MONTH", 40, H - 52);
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

/* =================== S1 0 – 3.54  hook: the worst month in Bitcoin ETF history =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.2, -6], fov: 60 },
  { t: 3.54, pos: [0, 4.2, 16.2], look: [0, 4.2, -6], fov: 58 },
];
const S1 = ({ t }: Ctx) => {
  const bK = seg(t, 0.4, 0.95, Easing.out(Easing.back(1.7)));
  const spin = t * 0.7;
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.5, 0.08]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={56} />
    <Box p={[0, 6.2, -12.5]} s={[30, 12.4, 0.4]} color="#16233a" line={0} />
    {/* the giant bitcoin coin, slowly turning */}
    <group position={[3.9, 6.6, -10.8]} rotation={[0, spin, 0]}>
      <Cyl p={[0, 0, 0]} rt={2.5} h={0.5} color="#f7931a" rot={[Math.PI / 2, 0, 0]} />
      <CanvasPlane p={[0, 0, 0.28]} s={[4.1, 4.1]} px={[256, 256]} draw={(c, W, H) => {
        c.clearRect(0, 0, W, H);
        c.fillStyle = "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle";
        c.font = "900 168px Inter, Arial"; c.fillText("B", W / 2 + 8, H / 2 + 8);
        c.fillRect(W / 2 - 26, 30, 14, 196); c.fillRect(W / 2 + 16, 30, 14, 196);
      }} />
    </group>
    <Glow p={[3.9, 6.6, -10.2]} r={4.6} color="#f7931a" o={0.28} />
    <Sign p={[0, 17.2, -12]} s={[11.8, 0.95]} text="THE MARKET WIRE — NOVEMBER" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" />
    {bK > 0.02 ? <group position={[-0.9, 11.6, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "WORST MONTH EVER", s: 92, c: "#ff9a8a" }, { t: "FOR BITCOIN ETFs", s: 76, c: "#f5f7fa" }]} /></group> : null}
    <Bull p={[-4.55, 0, -3.6]} t={t} pose="point" />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S2 3.54 – 11.86  the record: $5.78B out =================== */
const K2: Key[] = [
  { t: 3.54, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 11.86, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S2 = ({ t }: Ctx) => {
  const bK = seg(t, 4.1, 4.65, Easing.out(Easing.back(1.7)));
  const jK = seg(t, 9.0, 9.55, Easing.out(Easing.back(1.7)));
  /* bitcoin coins stream right, out through the exit door */
  const flee = (i: number) => {
    const ph = ((t * 1.25 + i * 1.75) % 7.2);
    return <BtcCoin key={i} p={[-6.4 + ph * 1.8, 3.0 + Math.sin(ph * 1.6) * 0.25, -8.2]} s={0.85} />;
  };
  return (<>
    <Cam t={t} keys={K2} impacts={[[8.6, 0.09]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {/* the exit door, back right */}
    <Box p={[6.3, 3.3, -11.4]} s={[2.3, 6.6, 0.2]} color="#04060c" line={0} />
    <Box p={[5.0, 3.4, -11.1]} s={[0.5, 6.9, 0.5]} color="#31435f" line={2} />
    <Box p={[7.6, 3.4, -11.1]} s={[0.5, 6.9, 0.5]} color="#31435f" line={2} />
    <Box p={[6.3, 7.05, -11.1]} s={[3.1, 0.5, 0.5]} color="#31435f" line={2} />
    <group position={[6.3, 7.85, -10.9]}><Sign p={[0, 0, 0]} s={[2.3, 0.72]} text="EXIT" bg="#2a0f14" fg="#ff9a8a" size={92} frame="#e5233a" /></group>
    {[0, 1, 2, 3, 4].map(flee)}
    {bK > 0.02 ? <group position={[0, 11.2, -10.7]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.8} bg="#160d18" frame="#e5233a" lines={[{ t: "PULLED OUT IN NOVEMBER", s: 62, c: "#8ae8ff" }, { t: "$5.78 BILLION", s: 96, c: "#ff9a8a" }]} /></group> : null}
    {jK > 0.02 ? <group position={[-1.9, 6.7, -10.5]} scale={[jK, jK, 1]}><Board p={[0, 0, 0]} w={10.2} bg="#101828" frame="#c9a227" lines={[{ t: "JUNE'S OLD RECORD: $4.51B", s: 58, c: "#ffd36a" }, { t: "SMASHED", s: 84, c: "#ff9a8a" }]} /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="point" s={0.8} />
  </>);
};

/* =================== S3 11.86 – 20.89  Friday's exodus =================== */
const K3: Key[] = [
  { t: 11.86, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 20.89, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S3 = ({ t }: Ctx) => {
  const bK = seg(t, 12.4, 12.95, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 15.2, 15.75, Easing.out(Easing.back(1.7)));
  const tK = seg(t, 17.2, 17.75, Easing.out(Easing.back(1.7)));
  /* a few bitcoin coins sink slowly in front of the back wall */
  const sink = (i: number) => {
    const y = 11.5 - ((t * 0.85 + i * 2.6) % 9.5);
    return <BtcCoin key={i} p={[2.4 + rnd(i * 5.1) * 5.2, y, -9.4]} s={0.7} />;
  };
  return (<>
    <Cam t={t} keys={K3} impacts={[[11.95, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2c1218" line={0} />
    {[0, 1, 2].map(sink)}
    {bK > 0.02 ? <group position={[0.8, 11.6, -10.7]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#160d18" frame="#e5233a" lines={[{ t: "FRIDAY ALONE", s: 66, c: "#8ae8ff" }, { t: "$389M WALKED OUT", s: 84, c: "#ff9a8a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[-1.2, 8.2, -10.5]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="8TH STRAIGHT SESSION OF OUTFLOWS" bg="#2a0f14" fg="#ff9a8a" size={76} frame="#e5233a" /></group> : null}
    {tK > 0.02 ? <group position={[3.4, 5.4, -10.5]} scale={[tK, tK, 1]}><Tile p={[0, 0, 0]} label="BLACKROCK'S IBIT" value="$327M" pct="OUT" up={false} /></group> : null}
    <Glow p={[0.8, 9, -11]} r={7} color="#ff4a3c" o={0.13} />
    <Bull p={[-4.6, 0, -3.4]} t={t} pose="down" s={0.8} />
  </>);
};

/* =================== S4 20.89 – 28.63  the price, and the fear gauge =================== */
const K4: Key[] = [
  { t: 20.89, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 28.63, pos: [0, 4.2, 15.6], look: [0, 4.2, -6], fov: 58 },
];
const S4 = ({ t }: Ctx) => {
  const cK = seg(t, 21.2, 21.75, Easing.out(Easing.back(1.7)));
  const tK = seg(t, 23.8, 24.35, Easing.out(Easing.back(1.7)));
  const fK = seg(t, 26.3, 26.85, Easing.out(Easing.back(1.7)));
  const headShake = t > 26.9 && t < 28.3 ? Math.sin(t * 7) * 0.09 : 0;
  /* rain streaks over the back wall */
  const rain = (i: number) => {
    const y = 13.5 - ((t * 6.5 + i * 1.37) % 13);
    return <Box key={i} p={[-8.5 + rnd(i * 3.9) * 17, y, -11.6]} s={[0.07, 0.85, 0.04]} color="#7fa8c9" line={0} rot={[0, 0, 0.18]} />;
  };
  return (<>
    <Cam t={t} keys={K4} impacts={[[26.4, 0.1]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#1d1426" b="#150e1d" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#241430" line={0} />
    {Array.from({ length: 16 }, (_, i) => rain(i))}
    {cK > 0.02 ? <group position={[0, 6.1, -12.2]} scale={[cK, cK, 1]}><BtcCliff p={[0, 0, 0]} w={13.2} /></group> : null}
    {tK > 0.02 ? <group position={[-4.75, 11.6, -10.6]} scale={[tK, tK, 1]}><Tile p={[0, 0, 0]} label="BITCOIN" value="$59,300" pct="-26%" up={false} /></group> : null}
    {fK > 0.02 ? <group position={[4.55, 11.35, -10.6]} scale={[fK, fK, 1]}><Board p={[0, 0, 0]} w={8.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "FEAR & GREED: 11", s: 66, c: "#ff9a8a" }, { t: "EXTREME FEAR", s: 72, c: "#f5f7fa" }]} /></group> : null}
    <Glow p={[0, 8, -11]} r={7} color="#b04aff" o={0.13} />
    <Bull p={[4.45, 0, -3.4]} t={t} pose="down" headTilt={headShake} s={0.78} />
  </>);
};

/* =================== S5 28.63 – 42.76  the other way: gold, silver, and the whales =================== */
const K5: Key[] = [
  { t: 28.63, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 42.76, pos: [0, 4.2, 15.8], look: [0, 4.3, -6], fov: 58 },
];
const S5 = ({ t }: Ctx) => {
  const sK = seg(t, 28.85, 29.4, Easing.out(Easing.back(1.7)));
  const gK = seg(t, 30.4, 30.95, Easing.out(Easing.back(1.7)));
  const vK = seg(t, 34.5, 35.05, Easing.out(Easing.back(1.7)));
  const wK = seg(t, 39.5, 40.05, Easing.out(Easing.back(1.7)));
  /* bitcoin coins stream left, INTO the vault door, while the ETF money runs out */
  const enter = (i: number) => {
    const ph = ((t * 1.4 + i * 1.6) % 7);
    return <BtcCoin key={i} p={[7.5 - ph * 1.85, 2.3 + Math.sin(ph * 1.6) * 0.25, -8.2]} s={0.85} />;
  };
  return (<>
    <Cam t={t} keys={K5} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#14261c" b="#0f2016" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#12291a" line={0} />
    {/* the vault door, back left, glowing green */}
    <Box p={[-5.9, 3.3, -11.4]} s={[2.6, 6.6, 0.2]} color="#0a1408" line={0} />
    <Box p={[-7.45, 3.4, -11.1]} s={[0.5, 6.9, 0.5]} color="#2c5f43" line={2} />
    <Box p={[-4.35, 3.4, -11.1]} s={[0.5, 6.9, 0.5]} color="#2c5f43" line={2} />
    <Box p={[-5.9, 7.05, -11.1]} s={[3.6, 0.5, 0.5]} color="#2c5f43" line={2} />
    <group position={[-5.9, 7.85, -10.9]}><Sign p={[0, 0, 0]} s={[2.6, 0.72]} text="VAULT" bg="#0d2f1a" fg="#8affc1" size={92} frame="#2fd46a" /></group>
    <Glow p={[-5.9, 3.4, -10.6]} r={3.2} color="#2fd46a" o={0.3} />
    {t > 36.2 ? [0, 1, 2, 3, 4].map(enter) : null}
    {sK > 0.02 ? <group position={[0.2, 13.6, -10.9]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.9]} text="BUT LOOK THE OTHER WAY" bg="#0d2f1a" fg="#8affc1" size={88} frame="#2fd46a" /></group> : null}
    {gK > 0.02 ? <group position={[-4.7, 10.6, -10.6]} scale={[gK, gK, 1]}><Tile p={[0, 0, 0]} label="GOLD" value="$3,669" pct="+2.9%" up /></group> : null}
    {vK > 0.02 ? <group position={[4.7, 10.6, -10.6]} scale={[vK, vK, 1]}><Tile p={[0, 0, 0]} label="SILVER" value="$43.70" pct="+7.8%" up /></group> : null}
    {wK > 0.02 ? <group position={[0.4, 6.4, -10.6]} scale={[wK, wK, 1]}><Board p={[0, 0, 0]} w={10.8} bg="#0d2018" frame="#2fd46a" lines={[{ t: "THE BIGGEST WALLETS ADDED", s: 54, c: "#8ae8ff" }, { t: "+121,117 BTC", s: 84, c: "#8affc1" }]} /></group> : null}
    <group position={[5.9, 2.2, -8.6]}><Arrow3D p={[0, 0, 0]} L={2.4} color="#2fd46a" rot={[0, 0, 2.25]} /></group>
    <Bull p={[4.6, 0, -3.3]} t={t} pose="thumb" s={0.8} />
  </>);
};

/* =================== S6 42.76 – 49.99  one session left, the question + NFA =================== */
const K6: Key[] = [
  { t: 42.76, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 49.99, pos: [0, 4.2, 15.6], look: [0, 4.3, -6], fov: 57 },
];
const S6 = ({ t }: Ctx) => {
  const sK = seg(t, 42.95, 43.5, Easing.out(Easing.back(1.7)));
  const pK = seg(t, 44.4, 44.95, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 46.4, 46.95, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 47.3, 47.8, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 48.7, 49.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[48.75, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {sK > 0.02 ? <group position={[0, 13.5, -10.9]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.6, 0.9]} text="ONE SESSION LEFT IN NOVEMBER" bg="#101828" fg="#8ae8ff" size={84} frame="#38b6d9" /></group> : null}
    {pK > 0.02 && t < 46.35 ? <group position={[0.4, 9.9, -10.7]} scale={[pK, pK, 1]}><Board p={[0, 0, 0]} w={11.6} lines={[{ t: "NEXT CATALYST: US PAYROLLS", s: 60, c: "#8ae8ff" }, { t: "DECEMBER 4", s: 84, c: "#ffd36a" }]} bg="#101828" frame="#c9a227" /></group> : null}
    {qK > 0.02 && t < 48.65 ? <group position={[0.4, 9.9, -10.7]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={11.6} lines={[{ t: "CAPITULATION?", s: 80, c: "#ff9a8a" }, { t: "OR THE SALE OF THE YEAR?", s: 62, c: "#ffd36a" }]} bg="#101828" frame="#c9a227" /></group> : null}
    {bK > 0.02 ? <group position={[-4.5, 7.0, -10.4]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[6.2, 0.9]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={92} frame="#c9a227" /></group> : null}
    {/* the closer: NOT FINANCIAL ADVICE, big and centred; the bull is stepped far
        left and small so nothing covers the board (the reels #1-#3 pattern) */}
    {nK > 0.02 ? <group position={[1.7, 4.35, -9.6]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={11.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 104, c: "#ff9a8a" }, { t: "ADVICE", s: 104, c: "#ff9a8a" }]} /></group> : null}
    <Bull p={[-4.85, 0, -3.5]} t={t} pose="shrug" s={0.72} />
  </>);
};

const CUTS = [0, 3.54, 11.86, 20.89, 28.63, 42.76, 49.99];
export const MarketWireV4: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1120">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1120" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#160a10">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#12081f" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0c1f14" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1120" trans="whip">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 3.54 ? "rgba(255,150,60,.06)" : t < 11.86 ? "rgba(120,190,255,.06)" : t < 20.89 ? "rgba(255,80,60,.07)" : t < 28.63 ? "rgba(150,90,255,.06)" : t < 42.76 ? "rgba(80,255,150,.05)" : "rgba(255,200,110,.06)"} />
      {/* S1 chip: data basis */}
      {t > 0.4 && t < 2.3 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center" }}>
          <span style={{ display: "inline-block", background: "rgba(10,16,30,.88)", color: "#ffd36a", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 46, padding: "16px 30px", borderRadius: 18 }}>
            DATA: NOVEMBER 2026 · FARSIDE
          </span>
        </div>
      ) : null}
      <Captions />
    </AbsoluteFill>
  );
};
