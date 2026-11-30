// The Market Wire #12 — "From $500 Million to Zero in a Month: The AI Startup That Vanished":
// Rocket, the Indian AI "vibe-coding" startup that competed with Lovable
// and Replit, is shutting down on 31 Dec 2026, it told users in an email
// on 28 Nov. The company says investors cancelled a planned funding round
// after co-founder and CEO Vishal Virani suffered a near-fatal heart
// condition in late September, leaving only a couple of months of runway.
// But Moneycontrol reported the $40-50M raise at a ~$500M valuation fell
// through after EY due diligence put annual recurring revenue in the
// single-digit millions — against ~$60M presented to investors. Rocket
// disputes the discrepancy figures. The startup had raised a $15M seed
// round in Sept 2025 led by Salesforce Ventures, with Accel. Existing
// users can keep building only until 5 Dec; after that, building switches
// off, and all accounts and hosted sites go dark on 1 Jan.
// Payoff: the company blames a medical emergency; the auditors blamed the
// numbers. Both can be true — but only one of them explains why the money
// vanished. Close on the 5 Dec deadline for users to save their work.
// Sources: TechCrunch 29 Nov 2026; Inc42 30 Nov 2026. Verified 1 Dec 2026.
// CAUTION: the revenue-discrepancy claim is REPORTED (Moneycontrol) and
// DISPUTED by Rocket — present both sides, never as proven fraud. No fraud
// finding exists. Virani's health is stated factually, without
// sensationalism. Not financial advice.
// Host: the channel's cartoon bull mascot (navy suit, sunglasses, gold SF
// emblem) — same as reels #1-#8.
// 9:16 720x1280 30fps, 1625 frames (54.09 s voiceover). Production only — parent releases.
// CUTS = [0, 3.91, 11.55, 20.79, 33.27, 41.73, 54.09].
// S1 hook / S2 the shutdown email / S3 the medical emergency + cancelled round /
// S4 the auditors' numbers / S5 the payoff: emergency vs numbers /
// S6 the deadline + NOT FINANCIAL ADVICE (bull stepped far aside, board clear)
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

/* ---------- scene wrapper (same pattern as MarketWireV8) ---------- */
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

/* ---------- shared boards (same pattern as MarketWireV8) ---------- */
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
/* a calendar board (same pattern as MarketWireV8) */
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
/* a rocket, drawn in code on a canvas, nose-down as it falls */
const RocketDraw: React.FC<{ p: V3; w?: number; rot?: number }> = ({ p, w = 5.0, rot = 0.5 }) => (
  <CanvasPlane p={p} s={[w, w * 1.15]} px={[512, 589]} rot={[0, 0, rot]} draw={(c, W, H) => {
    c.clearRect(0, 0, W, H);
    const cx = W / 2;
    // flame
    c.fillStyle = "#ff9a3a";
    c.beginPath(); c.moveTo(cx - 34, H - 130); c.lineTo(cx, H - 20); c.lineTo(cx + 34, H - 130); c.closePath(); c.fill();
    c.fillStyle = "#ffd36a";
    c.beginPath(); c.moveTo(cx - 20, H - 130); c.lineTo(cx, H - 60); c.lineTo(cx + 20, H - 130); c.closePath(); c.fill();
    // fins
    c.fillStyle = "#e5233a";
    c.beginPath(); c.moveTo(cx - 78, H - 260); c.lineTo(cx - 78, H - 130); c.lineTo(cx - 30, H - 130); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(cx + 78, H - 260); c.lineTo(cx + 78, H - 130); c.lineTo(cx + 30, H - 130); c.closePath(); c.fill();
    // body
    c.fillStyle = "#f5f7fa"; c.strokeStyle = "#14141f"; c.lineWidth = 8;
    c.beginPath(); c.moveTo(cx - 78, H - 130); c.lineTo(cx - 78, 150); c.quadraticCurveTo(cx - 78, 40, cx, 20); c.quadraticCurveTo(cx + 78, 40, cx + 78, 150); c.lineTo(cx + 78, H - 130); c.closePath(); c.fill(); c.stroke();
    // window
    c.fillStyle = "#2f6fb2"; c.beginPath(); c.arc(cx, 220, 44, 0, 7); c.fill();
    c.strokeStyle = "#14141f"; c.lineWidth = 6; c.beginPath(); c.arc(cx, 220, 44, 0, 7); c.stroke();
    // stripe + name
    c.fillStyle = "#e5233a"; c.fillRect(cx - 78, 330, 156, 34);
    c.fillStyle = "#14141f"; c.font = "900 52px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText("ROCKET", cx, 440);
  }} />
);
/* a valuation cliff line-chart board: $500M down to zero */
const ValuationCliff: React.FC<{ p: V3; w: number }> = ({ p, w }) => (
  <CanvasPlane p={p} s={[w, w * 0.62]} px={[900, 558]} frame="#e5233a" draw={(c, W, H) => {
    c.fillStyle = "#0d1524"; c.fillRect(0, 0, W, H);
    c.strokeStyle = "#22314e"; c.lineWidth = 2;
    for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(0, (H / 5) * i); c.lineTo(W, (H / 5) * i); c.stroke(); }
    const pts: [number, number][] = [[46, 120], [200, 130], [350, 150], [500, 200], [640, 300], [760, 430], [850, 500]];
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (const [x, y] of pts.slice(1)) c.lineTo(x, y);
    c.lineTo(850, H - 6); c.lineTo(46, H - 6); c.closePath();
    c.fillStyle = "rgba(229,35,58,0.20)"; c.fill();
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (const [x, y] of pts.slice(1)) c.lineTo(x, y);
    c.strokeStyle = "#ff5a4c"; c.lineWidth = 9; c.lineJoin = "round"; c.stroke();
    for (const [x, y] of [pts[0], pts[pts.length - 1]]) { c.fillStyle = "#ffd36a"; c.beginPath(); c.arc(x, y, 13, 0, 7); c.fill(); }
    c.fillStyle = "#f5f7fa"; c.textAlign = "left"; c.textBaseline = "middle";
    c.font = "900 44px Inter, Arial"; c.fillText("SEPT 2025 · $500M", 40, 52);
    c.fillStyle = "#ff9a8a"; c.textAlign = "right"; c.fillText("DEC 2026 · $0", W - 36, 460);
    c.fillStyle = "#ff5a4c"; c.textAlign = "left"; c.font = "900 40px Inter, Arial"; c.fillText("ROCKET — THE VALUATION", 40, H - 52);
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

/* =================== S1 0 – 3.91  hook: five hundred million, gone =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.2, -6], fov: 60 },
  { t: 3.91, pos: [0, 4.2, 16.2], look: [0, 4.2, -6], fov: 58 },
];
const S1 = ({ t }: Ctx) => {
  const bK = seg(t, 0.4, 0.95, Easing.out(Easing.back(1.7)));
  const gK = seg(t, 2.11, 2.66, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 2.61, 3.16, Easing.out(Easing.back(1.7)));
  const fall = clamp((t - 0.4) / 3.0) * 1.6;
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.5, 0.08]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={56} />
    <Box p={[0, 6.2, -12.5]} s={[30, 12.4, 0.4]} color="#16233a" line={0} />
    {/* the rocket, falling nose-down as the valuation collapses */}
    <group position={[3.9, 9.2 - fall, -10.8]} rotation={[0, 0, 0.5]}>
      <RocketDraw p={[0, 0, 0]} w={4.6} rot={0} />
    </group>
    <Glow p={[3.9, 7.0, -10.2]} r={4.0} color="#ff5a3c" o={0.25} />
    <Sign p={[0, 17.2, -12]} s={[11.8, 0.95]} text="THE MARKET WIRE — ROCKET" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" />
    {bK > 0.02 && t < 2.11 ? <group position={[-0.9, 11.6, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "FIVE HUNDRED", s: 66, c: "#ff9a8a" }, { t: "MILLION DOLLARS", s: 66, c: "#f5f7fa" }]} /></group> : null}
    {gK > 0.02 && t < 2.61 ? <group position={[0, 7.6, -10.5]} scale={[gK, gK, 1]}><Board p={[0, 0, 0]} w={9.0} bg="#101828" frame="#e5233a" lines={[{ t: "GONE", s: 108, c: "#ff3b3b" }]} /></group> : null}
    {dK > 0.02 ? <group position={[0, 4.6, -10.2]} scale={[dK, dK, 1]}><Sign p={[0, 0, 0]} s={[10.4, 0.9]} text="31 DAYS LEFT" bg="#1d1608" fg="#ffd36a" size={92} frame="#c9a227" /></group> : null}
    <Bull p={[-4.55, 0, -3.6]} t={t} pose="point" />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S2 3.91 – 11.55  the shutdown email =================== */
const K2: Key[] = [
  { t: 3.91, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 11.55, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S2 = ({ t }: Ctx) => {
  const bK = seg(t, 4.2, 4.75, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 8.2, 8.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[4.2, 0.09]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {/* a laptop on a desk, the shutdown email on screen */}
    <Box p={[-1.2, 1.0, -5.2]} s={[5.2, 2.0, 2.2]} color="#5a3a1e" line={2} />
    <Box p={[0.4, 2.0, -5.0]} s={[3.4, 0.18, 2.4]} color="#2c2c38" line={2} />
    <Box p={[0.4, 3.1, -5.9]} s={[3.4, 2.4, 0.16]} color="#14141f" line={2} rot={[-0.22, 0, 0]} />
    <CanvasPlane p={[0.4, 3.12, -5.78]} s={[3.0, 2.0]} px={[512, 341]} rot={[-0.22, 0, 0]} draw={(c, W, H) => {
      c.fillStyle = "#f5f7fa"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#e5233a"; c.fillRect(0, 0, W, 64);
      c.fillStyle = "#ffffff"; c.font = "900 36px Inter, Arial"; c.textAlign = "left"; c.textBaseline = "middle";
      c.fillText("FROM: ROCKET", 24, 34);
      c.fillStyle = "#14141f"; c.font = "900 44px Inter, Arial";
      c.fillText("WE ARE SHUTTING", 24, 130);
      c.fillText("DOWN", 24, 190);
      c.fillStyle = "#e5233a"; c.font = "900 40px Inter, Arial"; c.fillText("DECEMBER 31, 2026", 24, 270);
    }} />
    <Glow p={[0.4, 3.1, -4.4]} r={2.6} color="#ff5a4c" o={0.2} />
    {bK > 0.02 && t < 8.2 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "ROCKET IS", s: 68, c: "#ff9a8a" }, { t: "SHUTTING DOWN", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {dK > 0.02 ? <group position={[0, 7.4, -10.5]} scale={[dK, dK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.9]} text="TOLD USERS NOVEMBER 28" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
  </>);
};

/* =================== S3 11.55 – 20.79  the medical emergency + cancelled round =================== */
const K3: Key[] = [
  { t: 11.55, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 20.79, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S3 = ({ t }: Ctx) => {
  const bK = seg(t, 11.9, 12.45, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 16.4, 16.95, Easing.out(Easing.back(1.7)));
  const rK = seg(t, 18.6, 19.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[11.7, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2c1218" line={0} />
    {/* a September calendar and a sober red heart on the wall */}
    <CalBoard p={[-4.4, 9.6, -10.6]} w={5.4} top="SEPTEMBER" day="2026" label="LATE SEPTEMBER" col="#8a5a32" />
    <CanvasPlane p={[4.2, 9.6, -10.6]} s={[5.0, 5.0]} px={[512, 512]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H);
      c.fillStyle = "#e5233a";
      c.beginPath(); c.moveTo(W / 2, H - 80);
      c.bezierCurveTo(60, H - 260, 60, 140, W / 2, 220);
      c.bezierCurveTo(W - 60, 140, W - 60, H - 260, W / 2, H - 80);
      c.fill();
      c.fillStyle = "#ffffff"; c.font = "900 120px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText("+", W / 2, 250);
    }} />
    {bK > 0.02 && t < 16.4 ? <group position={[0, 13.6, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#160d18" frame="#e5233a" lines={[{ t: "FUNDING ROUND", s: 64, c: "#ff9a8a" }, { t: "CANCELLED", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {cK > 0.02 && t < 18.6 ? <group position={[0, 6.2, -10.5]} scale={[cK, cK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="CEO: NEAR-FATAL HEART CONDITION" bg="#101828" fg="#ffd36a" size={64} frame="#c9a227" /></group> : null}
    {rK > 0.02 ? <group position={[0, 3.6, -10.2]} scale={[rK, rK, 1]}><Board p={[0, 0, 0]} w={11.6} bg="#1d1608" frame="#c9a227" lines={[{ t: "RUNWAY: A COUPLE", s: 56, c: "#ffd36a" }, { t: "OF MONTHS", s: 56, c: "#f5f7fa" }]} /></group> : null}
    <Bull p={[-4.6, 0, -3.4]} t={t} pose="down" s={0.8} />
  </>);
};

/* =================== S4 20.79 – 33.27  the auditors' numbers =================== */
const K4: Key[] = [
  { t: 20.79, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 33.27, pos: [0, 4.2, 15.6], look: [0, 4.2, -6], fov: 58 },
];
const S4 = ({ t }: Ctx) => {
  const cK = seg(t, 21.1, 21.65, Easing.out(Easing.back(1.7)));
  const pK = seg(t, 24.2, 24.75, Easing.out(Easing.back(1.7)));
  const aK = seg(t, 27.0, 27.55, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 31.92, 32.47, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[24.2, 0.1]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#1d1426" b="#150e1d" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#241430" line={0} />
    {cK > 0.02 ? <group position={[0, 6.1, -12.2]} scale={[cK, cK, 1]}><ValuationCliff p={[0, 0, 0]} w={13.2} /></group> : null}
    {pK > 0.02 ? <group position={[-4.75, 12.4, -10.6]} scale={[pK, pK, 1]}><Tile p={[0, 0, 0]} label="PRESENTED" value="$60M" pct="CLAIMED" up={false} /></group> : null}
    {aK > 0.02 ? <group position={[4.55, 12.4, -10.6]} scale={[aK, aK, 1]}><Tile p={[0, 0, 0]} label="EY FOUND" value="1-DIGIT" pct="MILLIONS" up={false} /></group> : null}
    {dK > 0.02 ? <group position={[0, 3.4, -10.0]} scale={[dK, dK, 1]}><Sign p={[0, 0, 0]} s={[11.4, 0.9]} text="ROCKET DISPUTES THE FIGURES" bg="#2a0f14" fg="#ff9a8a" size={72} frame="#e5233a" /></group> : null}
    <Glow p={[0, 8, -11]} r={7} color="#b04aff" o={0.13} />
    <Bull p={[4.45, 0, -3.4]} t={t} pose="down" s={0.78} />
  </>);
};

/* =================== S5 33.27 – 41.73  the payoff: emergency vs numbers =================== */
const K5: Key[] = [
  { t: 33.27, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 41.73, pos: [0, 4.2, 15.8], look: [0, 4.3, -6], fov: 58 },
];
const S5 = ({ t }: Ctx) => {
  const eK = seg(t, 34.97, 35.52, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 36.69, 37.24, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 38.08, 38.63, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2e2114" line={0} />
    {/* two explanations side by side on the wall */}
    {eK > 0.02 && t < 36.69 ? <group position={[-4.4, 10.6, -10.6]} scale={[eK, eK, 1]}><Board p={[0, 0, 0]} w={8.8} bg="#160d18" frame="#e5233a" lines={[{ t: "THE COMPANY", s: 52, c: "#8ae8ff" }, { t: "BLAMES A MEDICAL", s: 44, c: "#f5f7fa" }, { t: "EMERGENCY", s: 52, c: "#ff9a8a" }]} /></group> : null}
    {nK > 0.02 && t < 38.08 ? <group position={[4.4, 10.6, -10.6]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={8.8} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "THE AUDITORS", s: 52, c: "#8ae8ff" }, { t: "BLAMED THE", s: 52, c: "#f5f7fa" }, { t: "NUMBERS", s: 56, c: "#ffd36a" }]} /></group> : null}
    {bK > 0.02 ? <group position={[0, 5.6, -10.5]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "ONLY ONE EXPLAINS", s: 56, c: "#ffd36a" }, { t: "WHY THE MONEY VANISHED", s: 48, c: "#f5f7fa" }]} /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="shrug" s={0.8} />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S6 41.73 – 54.09  the deadline + NOT FINANCIAL ADVICE =================== */
const K6: Key[] = [
  { t: 41.73, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 54.09, pos: [0, 4.2, 15.6], look: [0, 4.3, -6], fov: 57 },
];
const S6 = ({ t }: Ctx) => {
  const cK = seg(t, 42.1, 42.65, Easing.out(Easing.back(1.7)));
  const jK = seg(t, 44.9, 45.45, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 49.79, 50.34, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 50.9, 51.45, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 51.6, 52.1, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[51.6, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {cK > 0.02 && t < 44.9 ? <group position={[-4.3, 10.4, -10.6]} scale={[cK, cK, 1]}><CalBoard p={[0, 0, 0]} w={5.6} top="DECEMBER" day="5" label="SAVE YOUR WORK" col="#e5233a" /></group> : null}
    {jK > 0.02 && t < 49.79 ? <group position={[3.6, 10.4, -10.6]} scale={[jK, jK, 1]}><Board p={[0, 0, 0]} w={9.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "JANUARY 1:", s: 60, c: "#ff9a8a" }, { t: "EVERYTHING", s: 60, c: "#f5f7fa" }, { t: "GOES DARK", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 50.9 ? <group position={[0, 9.9, -10.7]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={11.6} lines={[{ t: "SAVE YOUR WORK", s: 72, c: "#ffd36a" }, { t: "BEFORE DECEMBER 5", s: 56, c: "#f5f7fa" }]} bg="#101828" frame="#c9a227" /></group> : null}
    {bK > 0.02 ? <group position={[-4.5, 7.0, -10.4]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[6.2, 0.9]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={92} frame="#c9a227" /></group> : null}
    {/* the closer: NOT FINANCIAL ADVICE, big and centred; the bull is stepped far
        left and small so nothing covers the board (the reels #1-#8 pattern) */}
    {nK > 0.02 ? <group position={[1.2, 4.35, -9.6]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={10.8} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 104, c: "#ff9a8a" }, { t: "ADVICE", s: 104, c: "#ff9a8a" }]} /></group> : null}
    <Bull p={[-4.85, 0, -3.5]} t={t} pose="shrug" s={0.72} />
  </>);
};

const CUTS = [0, 3.91, 11.55, 20.79, 33.27, 41.73, 54.09];
export const MarketWireV12: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1120">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1120" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#160a10" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#12081f" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#241a12" trans="ghost">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1120" trans="whip">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 3.91 ? "rgba(255,150,60,.06)" : t < 11.55 ? "rgba(120,190,255,.06)" : t < 20.79 ? "rgba(255,80,60,.07)" : t < 33.27 ? "rgba(150,90,255,.06)" : t < 41.73 ? "rgba(255,200,110,.06)" : "rgba(255,200,110,.06)"} />
      {/* S1 chip: data basis */}
      {t > 0.4 && t < 2.3 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 260, textAlign: "center" }}>
          <span style={{ display: "inline-block", background: "rgba(10,16,30,.88)", color: "#ffd36a", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 38, padding: "16px 30px", borderRadius: 18 }}>
            29 NOV 2026 · TECHCRUNCH
          </span>
        </div>
      ) : null}
      <Captions />
    </AbsoluteFill>
  );
};
