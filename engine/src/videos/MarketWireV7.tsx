// The Market Wire #7 — "Fed December Hike Priced ~98% After Hot PCE"
// October PCE came in hot (headline 3.8%, core 3.3% YoY, BEA 25 Nov 2026) and
// CME FedWatch puts a December 25bp hike at ~98% (TheStreet 97-98%, BigGo
// Finance 98.1%, TalkMarkets 99.4% on 26 Nov; Reuters on the hot PCE data).
// Meeting Dec 8-9, decision Dec 9; current range 3.75-4.00%, hike to
// 4.00-4.25%. Q3 GDP revised up to 4.3%. January: another hike already eyed
// (~40% per CME FedWatch via TheStreet). Twist: stocks rallied anyway —
// Nasdaq's best week since April. Host: the channel's cartoon bull mascot
// (navy suit, sunglasses, gold SF emblem) — same as reels #1-#4.
// 9:16 720x1280 30fps, 1358 frames (45.20 s voiceover). Production only — parent releases.
// CUTS = [0, 3.54, 17.01, 26.16, 33.82, 41.4, 45.20].
// S1 hook / S2 the hot PCE print / S3 the 98% hike / S4 growth + January /
// S5 the twist: stocks rallied anyway / S6 the warning + NOT FINANCIAL ADVICE
// (bull stepped far aside, board clear — the reels #1-#4 closing pattern)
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
/* a stat tile without a direction arrow: label + big value */
const Stat: React.FC<{ p: V3; w?: number; label: string; value: string; sub?: string; frame?: string }> = ({ p, w = 4.35, label, value, sub, frame = "#e5233a" }) => (
  <CanvasPlane p={p} s={[w, w * 0.78]} px={[560, 437]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = "#101828"; c.fillRect(0, 0, W, H);
    c.textAlign = "center"; c.textBaseline = "middle";
    c.fillStyle = "#8ae8ff"; c.font = "900 54px Inter, Arial"; c.fillText(label, W / 2, 58);
    c.fillStyle = "#f5f7fa"; let fs = 96; c.font = `900 ${fs}px Inter, Arial`;
    while (c.measureText(value).width > W - 40 && fs > 30) { fs -= 6; c.font = `900 ${fs}px Inter, Arial`; }
    c.fillText(value, W / 2, 168);
    if (sub) { c.fillStyle = "#ffd36a"; c.font = "900 46px Inter, Arial"; c.fillText(sub, W / 2, 300); }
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
/* an odds gauge: semicircle dial with the needle pinned near the top */
const Gauge: React.FC<{ p: V3; w: number }> = ({ p, w }) => (
  <CanvasPlane p={p} s={[w, w * 0.62]} px={[900, 558]} frame="#c9a227" draw={(c, W, H) => {
    c.fillStyle = "#0d1524"; c.fillRect(0, 0, W, H);
    const cx = W / 2, cy = H - 90, R = 330;
    /* dial arc */
    c.lineWidth = 34; c.lineCap = "round";
    c.beginPath(); c.arc(cx, cy, R, Math.PI, 0); c.strokeStyle = "#22314e"; c.stroke();
    c.beginPath(); c.arc(cx, cy, R, -0.5, 0); c.strokeStyle = "#2fd46a"; c.stroke();
    c.beginPath(); c.arc(cx, cy, R, Math.PI, Math.PI + 0.5); c.strokeStyle = "#e5233a"; c.stroke();
    /* ticks */
    c.strokeStyle = "#8ae8ff"; c.lineWidth = 6;
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI - (i / 10) * Math.PI;
      c.beginPath();
      c.moveTo(cx + Math.cos(a) * (R - 34), cy + Math.sin(a) * (R - 34));
      c.lineTo(cx + Math.cos(a) * (R - 62), cy + Math.sin(a) * (R - 62));
      c.stroke();
    }
    /* needle at 98% */
    const na = Math.PI * (1 - 0.98);
    c.strokeStyle = "#ff5a4c"; c.lineWidth = 16; c.lineCap = "round";
    c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(na) * (R - 70), cy - Math.sin(na) * (R - 70)); c.stroke();
    c.fillStyle = "#ffd36a"; c.beginPath(); c.arc(cx, cy, 26, 0, 7); c.fill();
    c.fillStyle = "#f5f7fa"; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = "900 110px Inter, Arial"; c.fillText("98%", cx, cy - 150);
    c.fillStyle = "#8ae8ff"; c.font = "900 44px Inter, Arial"; c.fillText("ODDS OF A DECEMBER HIKE", cx, H - 34);
  }} />
);
/* a rising line-chart board (Nasdaq's best week since April) */
const RallyChart: React.FC<{ p: V3; w: number }> = ({ p, w }) => (
  <CanvasPlane p={p} s={[w, w * 0.62]} px={[900, 558]} frame="#2fd46a" draw={(c, W, H) => {
    c.fillStyle = "#0d1f14"; c.fillRect(0, 0, W, H);
    c.strokeStyle = "#1e3a28"; c.lineWidth = 2;
    for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(0, (H / 5) * i); c.lineTo(W, (H / 5) * i); c.stroke(); }
    const pts: [number, number][] = [[46, 442], [150, 420], [250, 436], [350, 360], [450, 322], [545, 268], [640, 196], [730, 150], [830, 96]];
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (const [x, y] of pts.slice(1)) c.lineTo(x, y);
    c.lineTo(830, H - 6); c.lineTo(46, H - 6); c.closePath();
    c.fillStyle = "rgba(47,212,106,0.20)"; c.fill();
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (const [x, y] of pts.slice(1)) c.lineTo(x, y);
    c.strokeStyle = "#2fd46a"; c.lineWidth = 9; c.lineJoin = "round"; c.stroke();
    for (const [x, y] of [pts[0], pts[pts.length - 1]]) { c.fillStyle = "#ffd36a"; c.beginPath(); c.arc(x, y, 13, 0, 7); c.fill(); }
    c.fillStyle = "#f5f7fa"; c.textAlign = "left"; c.textBaseline = "middle";
    c.font = "900 44px Inter, Arial"; c.fillText("NASDAQ", 40, 52);
    c.fillStyle = "#8affc1"; c.textAlign = "right"; c.fillText("+6.7% THIS WEEK", W - 36, 52);
    c.fillStyle = "#2fd46a"; c.textAlign = "left"; c.font = "900 40px Inter, Arial"; c.fillText("BEST WEEK SINCE APRIL", 40, H - 52);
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

/* =================== S1 0 – 3.54  hook: inflation hot, hike locked in =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.2, -6], fov: 60 },
  { t: 3.54, pos: [0, 4.2, 16.2], look: [0, 4.2, -6], fov: 58 },
];
const S1 = ({ t }: Ctx) => {
  const bK = seg(t, 0.4, 0.95, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 1.9, 2.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.5, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={56} />
    <Box p={[0, 6.2, -12.5]} s={[30, 12.4, 0.4]} color="#16233a" line={0} />
    <Sign p={[0, 17.2, -12]} s={[11.8, 0.95]} text="THE MARKET WIRE — THE FED" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" />
    {bK > 0.02 ? <group position={[-0.9, 11.6, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "INFLATION CAME IN HOT", s: 92, c: "#ff9a8a" }, { t: "THE HIKE IS LOCKED IN", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0.6, 7.4, -10.4]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={7.4} text="98% ODDS" color="#e5233a" /></group> : null}
    <Bull p={[-4.55, 0, -3.6]} t={t} pose="point" />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S2 3.54 – 17.01  the hot PCE print =================== */
const K2: Key[] = [
  { t: 3.54, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 17.01, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S2 = ({ t }: Ctx) => {
  const sK = seg(t, 3.8, 4.35, Easing.out(Easing.back(1.7)));
  const hK = seg(t, 5.9, 6.45, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 10.2, 10.75, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 14.6, 15.15, Easing.out(Easing.back(1.7)));
  /* a flame flicker behind the core tile */
  const fl = 0.85 + Math.sin(t * 9) * 0.15;
  return (<>
    <Cam t={t} keys={K2} impacts={[[5.95, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2c1218" line={0} />
    <Glow p={[4.7, 10.6, -10.8]} r={3.4} color="#ff7a3c" o={0.22 * fl} />
    {sK > 0.02 ? <group position={[0.2, 13.6, -10.9]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.9]} text="OCTOBER INFLATION CAME IN HOT" bg="#2a0f14" fg="#ff9a8a" size={84} frame="#e5233a" /></group> : null}
    {hK > 0.02 ? <group position={[-4.7, 10.6, -10.6]} scale={[hK, hK, 1]}><Stat p={[0, 0, 0]} label="HEADLINE PCE" value="3.8%" sub="YEAR OVER YEAR" /></group> : null}
    {cK > 0.02 ? <group position={[4.7, 10.6, -10.6]} scale={[cK, cK, 1]}><Stat p={[0, 0, 0]} label="CORE PCE" value="3.3%" sub="HOTTEST IN 3 YEARS" /></group> : null}
    {bK > 0.02 ? <group position={[0.4, 6.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={11.2} bg="#160d18" frame="#e5233a" lines={[{ t: "THE FED'S FAVOURITE GAUGE", s: 54, c: "#8ae8ff" }, { t: "RUNNING HOT", s: 84, c: "#ff9a8a" }]} /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
  </>);
};

/* =================== S3 17.01 – 26.16  the 98% hike =================== */
const K3: Key[] = [
  { t: 17.01, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 26.16, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S3 = ({ t }: Ctx) => {
  const gK = seg(t, 17.3, 17.85, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 19.6, 20.15, Easing.out(Easing.back(1.7)));
  const rK = seg(t, 22.4, 22.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[17.35, 0.09]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {gK > 0.02 ? <group position={[0, 10.4, -10.7]} scale={[gK, gK, 1]}><Gauge p={[0, 0, 0]} w={12.4} /></group> : null}
    {cK > 0.02 ? <group position={[-4.35, 5.6, -10.5]} scale={[cK, cK, 1]}><CalBoard p={[0, 0, 0]} w={4.6} top="DEC" day="9" label="THE DECISION" col="#e5233a" /></group> : null}
    {rK > 0.02 ? <group position={[3.6, 5.6, -10.5]} scale={[rK, rK, 1]}><Board p={[0, 0, 0]} w={8.8} bg="#101828" frame="#c9a227" lines={[{ t: "RATES TO", s: 56, c: "#8ae8ff" }, { t: "4.00–4.25%", s: 76, c: "#ffd36a" }]} /></group> : null}
    <Bull p={[-4.6, 0, -3.4]} t={t} pose="point" s={0.8} />
  </>);
};

/* =================== S4 26.16 – 33.82  growth + January =================== */
const K4: Key[] = [
  { t: 26.16, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 33.82, pos: [0, 4.2, 15.6], look: [0, 4.2, -6], fov: 58 },
];
const S4 = ({ t }: Ctx) => {
  const gK = seg(t, 26.4, 26.95, Easing.out(Easing.back(1.7)));
  const jK = seg(t, 30.6, 31.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[30.65, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#1d1426" b="#150e1d" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#241430" line={0} />
    {gK > 0.02 ? <group position={[0, 11.4, -10.7]} scale={[gK, gK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "GROWTH REVISED UP", s: 60, c: "#8ae8ff" }, { t: "4.3%", s: 96, c: "#ffd36a" }]} /></group> : null}
    {jK > 0.02 ? <group position={[0.4, 6.6, -10.6]} scale={[jK, jK, 1]}><Board p={[0, 0, 0]} w={11.6} bg="#160d18" frame="#e5233a" lines={[{ t: "JANUARY: ANOTHER HIKE", s: 60, c: "#ff9a8a" }, { t: "ALREADY EYED", s: 72, c: "#f5f7fa" }]} /></group> : null}
    <Glow p={[0, 8, -11]} r={7} color="#b04aff" o={0.13} />
    <Bull p={[4.45, 0, -3.4]} t={t} pose="shrug" s={0.78} />
  </>);
};

/* =================== S5 33.82 – 41.4  the twist: stocks rallied anyway =================== */
const K5: Key[] = [
  { t: 33.82, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 41.4, pos: [0, 4.2, 15.8], look: [0, 4.3, -6], fov: 58 },
];
const S5 = ({ t }: Ctx) => {
  const sK = seg(t, 34.05, 34.6, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 35.6, 36.15, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 38.6, 39.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#14261c" b="#0f2016" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#12291a" line={0} />
    {sK > 0.02 ? <group position={[0.2, 13.6, -10.9]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.9]} text="BUT STOCKS RALLIED ANYWAY" bg="#0d2f1a" fg="#8affc1" size={88} frame="#2fd46a" /></group> : null}
    {cK > 0.02 ? <group position={[0, 9.6, -10.7]} scale={[cK, cK, 1]}><RallyChart p={[0, 0, 0]} w={13.2} /></group> : null}
    {bK > 0.02 ? <group position={[0.4, 5.2, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={11.4} bg="#0d2018" frame="#2fd46a" lines={[{ t: "A HIKE EVERYONE EXPECTS", s: 56, c: "#8ae8ff" }, { t: "IS A HIKE MARKETS CAN LIVE WITH", s: 52, c: "#8affc1" }]} /></group> : null}
    <group position={[5.9, 2.2, -8.6]}><Arrow3D p={[0, 0, 0]} L={2.4} color="#2fd46a" rot={[0, 0, 2.25]} /></group>
    <Bull p={[4.6, 0, -3.3]} t={t} pose="thumb" s={0.8} />
  </>);
};

/* =================== S6 41.4 – 45.20  the warning + NFA =================== */
const K6: Key[] = [
  { t: 41.4, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 45.2, pos: [0, 4.2, 15.6], look: [0, 4.3, -6], fov: 57 },
];
const S6 = ({ t }: Ctx) => {
  const wK = seg(t, 41.6, 42.15, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 43.2, 43.7, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 44.1, 44.6, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[44.15, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {wK > 0.02 && t < 43.1 ? <group position={[0.4, 11.2, -10.7]} scale={[wK, wK, 1]}><Board p={[0, 0, 0]} w={11.8} bg="#2a0f14" frame="#e5233a" lines={[{ t: "IF THE FED SURPRISES", s: 62, c: "#ff9a8a" }, { t: "AND HOLDS — WATCH OUT", s: 62, c: "#f5f7fa" }]} /></group> : null}
    {bK > 0.02 ? <group position={[-4.5, 7.0, -10.4]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[6.2, 0.9]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={92} frame="#c9a227" /></group> : null}
    {/* the closer: NOT FINANCIAL ADVICE, big and centred; the bull is stepped far
        left and small so nothing covers the board (the reels #1-#4 pattern) */}
    {nK > 0.02 ? <group position={[1.7, 4.35, -9.6]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={11.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 104, c: "#ff9a8a" }, { t: "ADVICE", s: 104, c: "#ff9a8a" }]} /></group> : null}
    <Bull p={[-4.85, 0, -3.5]} t={t} pose="shrug" s={0.72} />
  </>);
};

const CUTS = [0, 3.54, 17.01, 26.16, 33.82, 41.4, 45.2];
export const MarketWireV7: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1120">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#160a10" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0a1120" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#12081f" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0c1f14" trans="flash">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1120" trans="whip">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 3.54 ? "rgba(255,150,60,.06)" : t < 17.01 ? "rgba(255,80,60,.07)" : t < 26.16 ? "rgba(120,190,255,.06)" : t < 33.82 ? "rgba(150,90,255,.06)" : t < 41.4 ? "rgba(80,255,150,.05)" : "rgba(255,200,110,.06)"} />
      {/* S1 chip: data basis */}
      {t > 0.4 && t < 2.3 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center" }}>
          <span style={{ display: "inline-block", background: "rgba(10,16,30,.88)", color: "#ffd36a", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 46, padding: "16px 30px", borderRadius: 18 }}>
            DATA: OCT PCE · CME FEDWATCH
          </span>
        </div>
      ) : null}
      <Captions />
    </AbsoluteFill>
  );
};
