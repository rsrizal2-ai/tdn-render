// The Market Wire #11 — "Oil Up, Month Down 18%: OPEC+ Just Punted Its Biggest Decision to Next Year":
// Oil rose Monday 30 Nov as traders digested OPEC+'s decision to defer key
// 2027 production decisions: Brent January futures up ~0.8% at $96.16 a barrel
// and WTI up ~0.9% at $83.81. But both benchmarks are headed for their first
// monthly loss since June — Brent down ~18% and WTI ~19% in November, cooling
// from multi-month highs above $110 in October. OPEC+ said consultations on
// members' production capacities will continue through end-March, with a
// decision due at its next ministerial meeting on 6 June (or earlier). Iraq is
// pushing to raise its quota to 5.9 million barrels per day, and the dispute
// has left 2027 output policy unclear. Gulf exports kept flowing despite
// tanker attacks in the Strait of Hormuz and strikes on Saudi energy
// facilities. Prices rose on the day OPEC+ admitted it cannot agree —
// "no decision" is itself the news. No price prediction, no financial advice
// beyond the closing board. The separate US-Venezuela tanker pursuit is NOT
// used. Host: the channel's cartoon bull mascot (navy suit, sunglasses, gold
// SF emblem) — same as reels #1-#8.
// Sources: Wall Street Journal 30 Nov 2026; Reuters 30 Nov 2026.
// Verified 1 Dec 2026.
// 9:16 720x1280 30fps, 1473 frames (49.01 s voiceover). Production only — parent releases.
// CUTS = [0, 5.15, 16.98, 28.09, 40.8, 49.01].
// S1 hook / S2 the day: Brent + WTI up / S3 the month: -18% / -19% /
// S4 the twist: no decision is the news / S5 the June deadline + NOT FINANCIAL ADVICE
// (bull stepped far aside, board clear — the reels #1-#8 closing pattern)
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

/* ---------- scene wrapper (same pattern as MarketWireV1-V8) ---------- */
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

/* ---------- shared boards (same pattern as MarketWireV1-V8) ---------- */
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
/* a calendar board (same pattern as MarketWireV2/V3/V8) */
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
/* a descending line-chart board (S3): Brent above $110 in October down to $96.16 */
const OilCliff: React.FC<{ p: V3; w: number }> = ({ p, w }) => (
  <CanvasPlane p={p} s={[w, w * 0.62]} px={[900, 558]} frame="#e5233a" draw={(c, W, H) => {
    c.fillStyle = "#0d1524"; c.fillRect(0, 0, W, H);
    c.strokeStyle = "#22314e"; c.lineWidth = 2;
    for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(0, (H / 5) * i); c.lineTo(W, (H / 5) * i); c.stroke(); }
    const pts: [number, number][] = [[46, 120], [180, 150], [320, 190], [450, 240], [580, 300], [700, 360], [830, 430]];
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (const [x, y] of pts.slice(1)) c.lineTo(x, y);
    c.lineTo(830, H - 6); c.lineTo(46, H - 6); c.closePath();
    c.fillStyle = "rgba(229,35,58,0.20)"; c.fill();
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (const [x, y] of pts.slice(1)) c.lineTo(x, y);
    c.strokeStyle = "#ff5a4c"; c.lineWidth = 9; c.lineJoin = "round"; c.stroke();
    for (const [x, y] of [pts[0], pts[pts.length - 1]]) { c.fillStyle = "#ffd36a"; c.beginPath(); c.arc(x, y, 13, 0, 7); c.fill(); }
    c.fillStyle = "#f5f7fa"; c.textAlign = "left"; c.textBaseline = "middle";
    c.font = "900 44px Inter, Arial"; c.fillText("OCT · ABOVE $110", 40, 52);
    c.fillStyle = "#ff9a8a"; c.textAlign = "right"; c.fillText("NOV 30 · $96.16", W - 36, 386);
    c.fillStyle = "#ff5a4c"; c.textAlign = "left"; c.font = "900 40px Inter, Arial"; c.fillText("BRENT — NOVEMBER", 40, H - 52);
  }} />
);
/* a crude-oil barrel: dark drum with a gold band and an OIL label */
const OilBarrel: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 1.3, 0]} rt={1.15} rb={1.15} h={2.6} color="#1b1b2a" line={2} />
    <Cyl p={[0, 2.0, 0]} rt={1.18} rb={1.18} h={0.3} color="#c9a227" line={1} />
    <Cyl p={[0, 0.6, 0]} rt={1.18} rb={1.18} h={0.3} color="#c9a227" line={1} />
    <CanvasPlane p={[0, 1.3, 1.18]} s={[1.9, 0.95]} px={[256, 128]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.fillStyle = "#ffd36a"; c.font = "900 64px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("OIL", W / 2, H / 2);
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

/* =================== S1 0 – 5.15  hook: up today, down 18% this month =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.2, -6], fov: 60 },
  { t: 5.15, pos: [0, 4.2, 16.2], look: [0, 4.2, -6], fov: 58 },
];
const S1 = ({ t }: Ctx) => {
  const bK = seg(t, 0.4, 0.95, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 1.3, 1.85, Easing.out(Easing.back(1.7)));
  const oK = seg(t, 3.0, 3.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.5, 0.08]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={56} />
    <Box p={[0, 6.2, -12.5]} s={[30, 12.4, 0.4]} color="#16233a" line={0} />
    {/* two oil barrels flank the host, a third tipped over */}
    <OilBarrel p={[4.4, 0, -5.2]} s={1.15} />
    <OilBarrel p={[-5.9, 0, -5.6]} s={0.95} />
    <group position={[5.9, 0.6, -3.4]} rotation={[0, 0, 1.35]}>
      <Cyl p={[0, 0, 0]} rt={0.9} rb={0.9} h={2.2} color="#1b1b2a" line={2} />
    </group>
    <Glow p={[4.4, 3.0, -4.6]} r={3.4} color="#c9a227" o={0.22} />
    <Sign p={[0, 17.2, -12]} s={[11.8, 0.95]} text="THE MARKET WIRE — NOVEMBER" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" />
    {bK > 0.02 && t < 1.3 ? <group position={[-0.9, 10.5, -9.8]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "OIL IS UP TODAY", s: 84, c: "#8affc1" }]} /></group> : null}
    {dK > 0.02 && t < 3.0 ? <group position={[-0.9, 10.5, -9.8]} scale={[dK, dK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "DOWN 18%", s: 96, c: "#ff9a8a" }, { t: "THIS MONTH", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {oK > 0.02 ? <group position={[0, 7.4, -9.8]} scale={[oK, oK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "OPEC+ COULDN'T", s: 72, c: "#ffd36a" }, { t: "DECIDE", s: 96, c: "#f5f7fa" }]} /></group> : null}
    <Bull p={[-4.55, 0, -3.6]} t={t} pose="point" />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S2 5.15 – 16.98  the day: Brent $96.16, WTI $83.81 =================== */
const K2: Key[] = [
  { t: 5.15, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 16.98, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S2 = ({ t }: Ctx) => {
  const bK = seg(t, 6.0, 6.55, Easing.out(Easing.back(1.7)));
  const wK = seg(t, 9.5, 10.05, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 13.0, 13.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[6.1, 0.09]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {bK > 0.02 ? <group position={[-4.75, 11.0, -9.8]} scale={[bK, bK, 1]}><Tile p={[0, 0, 0]} label="BRENT" value="$96.16" pct="+0.8%" up={true} /></group> : null}
    {wK > 0.02 ? <group position={[4.55, 11.0, -9.8]} scale={[wK, wK, 1]}><Tile p={[0, 0, 0]} label="WTI" value="$83.81" pct="+0.9%" up={true} /></group> : null}
    {dK > 0.02 ? <group position={[0, 6.6, -9.8]} scale={[dK, dK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#2fd46a" lines={[{ t: "2027 PRODUCTION CALLS", s: 62, c: "#8affc1" }, { t: "DEFERRED", s: 84, c: "#f5f7fa" }]} /></group> : null}
    <OilBarrel p={[6.4, 0, -4.8]} s={0.9} />
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="thumb" s={0.8} />
  </>);
};

/* =================== S3 16.98 – 28.09  the month: -18% / -19%, first loss since June =================== */
const K3: Key[] = [
  { t: 16.98, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 28.09, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S3 = ({ t }: Ctx) => {
  const cK = seg(t, 17.3, 17.85, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 19.6, 20.15, Easing.out(Easing.back(1.7)));
  const wK = seg(t, 21.8, 22.35, Easing.out(Easing.back(1.7)));
  const lK = seg(t, 24.5, 25.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[19.7, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2c1218" line={0} />
    {cK > 0.02 && t < 24.5 ? <group position={[0, 7.2, -9.8]} scale={[cK, cK, 1]}><OilCliff p={[0, 0, 0]} w={13.2} /></group> : null}
    {bK > 0.02 ? <group position={[-4.75, 13.2, -9.8]} scale={[bK, bK, 1]}><Tile p={[0, 0, 0]} label="BRENT · NOV" value="-18%" pct="-18%" up={false} /></group> : null}
    {wK > 0.02 ? <group position={[4.55, 13.2, -9.8]} scale={[wK, wK, 1]}><Tile p={[0, 0, 0]} label="WTI · NOV" value="-19%" pct="-19%" up={false} /></group> : null}
    {lK > 0.02 ? <group position={[0, 3.6, -9.4]} scale={[lK, lK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="FIRST MONTHLY LOSS SINCE JUNE" bg="#2a0f14" fg="#ff9a8a" size={96} frame="#e5233a" /></group> : null}
    <Glow p={[0, 9, -11]} r={7} color="#ff4a3c" o={0.13} />
    <Bull p={[-4.6, 0, -3.4]} t={t} pose="down" s={0.8} />
  </>);
};

/* =================== S4 28.09 – 40.8  the twist: no decision is itself the news =================== */
const K4: Key[] = [
  { t: 28.09, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 40.8, pos: [0, 4.2, 15.6], look: [0, 4.2, -6], fov: 58 },
];
const S4 = ({ t }: Ctx) => {
  const rK = seg(t, 28.5, 29.05, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 32.0, 32.55, Easing.out(Easing.back(1.7)));
  const iK = seg(t, 34.0, 34.55, Easing.out(Easing.back(1.7)));
  const uK = seg(t, 38.0, 38.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[32.1, 0.1]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#1d1426" b="#150e1d" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#241430" line={0} />
    {/* a meeting table with empty chairs: the ministers could not agree */}
    <Box p={[0, 1.1, -4.6]} s={[11.0, 0.5, 2.6]} color="#5a3a1e" line={2} />
    <Box p={[-4.6, 0.55, -4.6]} s={[0.5, 1.1, 2.4]} color="#3a2415" line={1} />
    <Box p={[4.6, 0.55, -4.6]} s={[0.5, 1.1, 2.4]} color="#3a2415" line={1} />
    <Box p={[-3.4, 1.9, -5.2]} s={[1.6, 1.6, 0.5]} color="#2c4a6e" line={2} />
    <Box p={[3.4, 1.9, -5.2]} s={[1.6, 1.6, 0.5]} color="#2c4a6e" line={2} />
    <Box p={[0, 1.9, -5.2]} s={[1.6, 1.6, 0.5]} color="#5a3a1e" line={2} />
    <Glow p={[0, 8, -11]} r={7} color="#b04aff" o={0.13} />
    {rK > 0.02 && t < 32.0 ? <group position={[0, 13.2, -9.8]} scale={[rK, rK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "PRICES ROSE", s: 76, c: "#8affc1" }, { t: "THE DAY THEY PUNTED", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {nK > 0.02 && t < 34.0 ? <group position={[0, 9.8, -9.8]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "NO DECISION", s: 80, c: "#ffd36a" }, { t: "IS ITSELF THE NEWS", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {iK > 0.02 && t < 38.0 ? <group position={[0, 13.2, -9.8]} scale={[iK, iK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#1d1608" frame="#c9a227" lines={[{ t: "IRAQ WANTS MORE:", s: 64, c: "#ffd36a" }, { t: "5.9M BARRELS A DAY", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {uK > 0.02 ? <group position={[0, 9.8, -9.8]} scale={[uK, uK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="2027 POLICY: UNCLEAR" bg="#2a0f14" fg="#ff9a8a" size={100} frame="#e5233a" /></group> : null}
    <Bull p={[4.45, 0, -3.4]} t={t} pose="shrug" s={0.78} />
  </>);
};

/* =================== S5 40.8 – 49.01  the June deadline + NOT FINANCIAL ADVICE =================== */
const K5: Key[] = [
  { t: 40.8, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 49.01, pos: [0, 4.2, 15.6], look: [0, 4.3, -6], fov: 57 },
];
const S5 = ({ t }: Ctx) => {
  const cK = seg(t, 41.2, 41.75, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 44.0, 44.55, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 46.2, 46.7, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 46.9, 47.4, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[46.8, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {cK > 0.02 && t < 44.0 ? <group position={[-4.3, 10.0, -9.8]} scale={[cK, cK, 1]}><CalBoard p={[0, 0, 0]} w={5.6} top="JUNE" day="6" label="DECISION DUE" col="#2f6fb2" /></group> : null}
    {cK > 0.02 && t < 44.0 ? <group position={[3.4, 10.6, -9.8]} scale={[cK, cK, 1]}><Board p={[0, 0, 0]} w={9.0} bg="#101828" frame="#38b6d9" lines={[{ t: "TALKS RUN", s: 64, c: "#8ae8ff" }, { t: "THROUGH MARCH", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {bK > 0.02 && t < 46.2 ? <group position={[0.4, 9.9, -9.8]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={11.6} lines={[{ t: "AIRLINES + SHIPPERS", s: 64, c: "#8ae8ff" }, { t: "BUDGET BLIND", s: 84, c: "#ffd36a" }]} bg="#101828" frame="#c9a227" /></group> : null}
    {sK > 0.02 ? <group position={[-4.5, 7.0, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[6.2, 0.9]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={92} frame="#c9a227" /></group> : null}
    {/* the closer: NOT FINANCIAL ADVICE, big and centred; the bull is stepped far
        left and small so nothing covers the board (the reels #1-#8 pattern) */}
    {nK > 0.02 ? <group position={[1.2, 4.35, -9.6]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={10.8} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 104, c: "#ff9a8a" }, { t: "ADVICE", s: 104, c: "#ff9a8a" }]} /></group> : null}
    <Bull p={[-4.85, 0, -3.5]} t={t} pose="shrug" s={0.72} />
  </>);
};

const CUTS = [0, 5.15, 16.98, 28.09, 40.8, 49.01];
export const MarketWireV11: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1120">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1120" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#160a10" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#12081f" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 5.15 ? "rgba(255,150,60,.06)" : t < 16.98 ? "rgba(120,190,255,.06)" : t < 28.09 ? "rgba(255,80,60,.07)" : t < 40.8 ? "rgba(150,90,255,.06)" : "rgba(255,200,110,.06)"} />
      {/* S1 chip: data basis */}
      {t > 0.4 && t < 2.3 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 260, textAlign: "center" }}>
          <span style={{ display: "inline-block", background: "rgba(10,16,30,.88)", color: "#ffd36a", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 38, padding: "16px 30px", borderRadius: 18 }}>
            30 NOV 2026 · WSJ + REUTERS
          </span>
        </div>
      ) : null}
      <Captions />
    </AbsoluteFill>
  );
};
