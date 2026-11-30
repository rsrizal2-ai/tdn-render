// The Market Wire #10 — "Korea's Market Jumped 6.2% in ONE Day":
// Asian markets surged Monday 30 Nov 2026, led by a chip-stock rebound.
// South Korea's Kospi jumped 6.2% to 5,221.17 — its biggest move in months,
// exactly reversing a 6.2% drop the previous Wednesday — after financial
// firms agreed to expand the stock-market stabilisation fund, with a capital
// call of about 10.76 trillion won (~$8B). SK hynix soared 11.4% and Samsung
// Electronics rose 7.0%. Japan's Nikkei 225 reclaimed 60,000, up 2.3% to
// 60,070.75; Taiwan's Taiex jumped 4.6% and Shanghai rose 1.9%. The rally
// followed Wall Street's best week since April 2025: the S&P 500 gained 5.6%
// on the week (Friday +1.6% to 7,297.49) and the Nasdaq 6.7%. Foreign
// investors bought a net 2.87 trillion won of Korean stocks. One-day move,
// not a trend — November overall was still negative. The 10.76 trillion won
// figure is used, not the ~$8B conversion. No price prediction, no financial
// advice beyond the closing board.
// Host: the channel's cartoon bull mascot (navy suit, sunglasses, gold SF
// emblem) — same as reels #1-#8. Boards/signs: top slot y>=13.2 at z=-11,
// low boards at z=-9.8 — never coplanar with the back wall (TdnV27 lesson).
// 9:16 720x1280 30fps, 1516 frames (50.43 s voiceover). Production only — parent releases.
// CUTS = [0, 8.06, 15.32, 19.4, 27.37, 37.68, 45.86, 50.43].
// S1 hook / S2 Kospi +6.2% / S3 the trigger / S4 the chip rally + Nikkei /
// S5 Taiwan, Shanghai, Wall Street / S6 the payoff: +6.2% cancelled -6.2% /
// S7 the question + NOT FINANCIAL ADVICE (bull stepped far aside, board clear)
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
/* the Kospi round-trip chart: -6.2% Wednesday, +6.2% Monday — a V that ends flat */
const RoundTripChart: React.FC<{ p: V3; w: number }> = ({ p, w }) => (
  <CanvasPlane p={p} s={[w, w * 0.62]} px={[900, 558]} frame="#2fd46a" draw={(c, W, H) => {
    c.fillStyle = "#0d1524"; c.fillRect(0, 0, W, H);
    c.strokeStyle = "#22314e"; c.lineWidth = 2;
    for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(0, (H / 5) * i); c.lineTo(W, (H / 5) * i); c.stroke(); }
    const pts: [number, number][] = [[46, 130], [300, 130], [450, 430], [620, 430], [850, 130]];
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (const [x, y] of pts.slice(1)) c.lineTo(x, y);
    c.lineTo(850, H - 6); c.lineTo(46, H - 6); c.closePath();
    c.fillStyle = "rgba(47,212,106,0.16)"; c.fill();
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (const [x, y] of pts.slice(1)) c.lineTo(x, y);
    c.strokeStyle = "#2fd46a"; c.lineWidth = 9; c.lineJoin = "round"; c.stroke();
    for (const [x, y] of [pts[0], pts[2], pts[4]]) { c.fillStyle = "#ffd36a"; c.beginPath(); c.arc(x, y, 13, 0, 7); c.fill(); }
    c.fillStyle = "#f5f7fa"; c.textAlign = "left"; c.textBaseline = "middle";
    c.font = "900 44px Inter, Arial"; c.fillText("KOSPI — THE ROUND TRIP", 40, 52);
    c.fillStyle = "#ff9a8a"; c.textAlign = "center"; c.fillText("WED · -6.2%", 450, 490);
    c.fillStyle = "#8affc1"; c.textAlign = "right"; c.fillText("MON · +6.2%", W - 36, 90);
    c.fillStyle = "#8ae8ff"; c.textAlign = "left"; c.font = "900 40px Inter, Arial"; c.fillText("BACK WHERE IT STARTED", 40, H - 52);
  }} />
);
/* a big green rising arrow, built from boxes */
const GreenArrow: React.FC<{ p: V3; t: number }> = ({ p, t }) => {
  const k = clamp(seg(t, 0.4, 1.2));
  return (
    <group position={p} scale={[k, k, 1]}>
      <Box p={[-2.2, -1.2, 0]} s={[3.4, 0.9, 0.5]} color="#2fd46a" line={2} rot={[0, 0, 0.55]} />
      <Box p={[0.4, 0.4, 0]} s={[3.4, 0.9, 0.5]} color="#2fd46a" line={2} rot={[0, 0, 0.55]} />
      <Box p={[2.6, 2.0, 0]} s={[1.8, 1.8, 0.5]} color="#2fd46a" line={2} rot={[0, 0, 0.78]} />
    </group>
  );
};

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

/* =================== S1 0 – 8.06  hook: +6.2% in one day, Japan took back 60,000 =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.2, -6], fov: 60 },
  { t: 8.06, pos: [0, 4.2, 16.2], look: [0, 4.2, -6], fov: 58 },
];
const S1 = ({ t }: Ctx) => {
  const bK = seg(t, 0.4, 0.95, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 3.07, 3.62, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[1.1, 0.08]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#0d2f1a" b="#0a2412" unit={2.4} w={60} d={56} />
    <Box p={[0, 6.2, -12.5]} s={[30, 12.4, 0.4]} color="#12291a" line={0} />
    <GreenArrow p={[2.8, 7.0, -10.8]} t={t} />
    <Glow p={[2.8, 7.0, -10.2]} r={4.6} color="#2fd46a" o={0.28} />
    <Sign p={[0, 17.2, -12]} s={[11.8, 0.95]} text="THE MARKET WIRE — 30 NOVEMBER" bg="#101828" fg="#ffd36a" size={80} frame="#c9a227" />
    {bK > 0.02 && t < 3.07 ? <group position={[-0.9, 13.2, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "+6.2% IN ONE DAY", s: 76, c: "#8affc1" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 9.8, -9.8]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "JAPAN TOOK BACK", s: 64, c: "#8ae8ff" }, { t: "60,000", s: 92, c: "#ffd36a" }]} /></group> : null}
    <Bull p={[-4.55, 0, -3.6]} t={t} pose="thumb" />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S2 8.06 – 15.32  Kospi +6.2%, the exact reversal =================== */
const K2: Key[] = [
  { t: 8.06, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 15.32, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S2 = ({ t }: Ctx) => {
  const bK = seg(t, 8.65, 9.2, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 9.9, 10.45, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 12.01, 12.56, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[12.1, 0.09]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {bK > 0.02 && t < 9.9 ? <group position={[0, 13.2, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "KOSPI +6.2%", s: 80, c: "#8affc1" }, { t: "BIGGEST MOVE IN MONTHS", s: 52, c: "#f5f7fa" }]} /></group> : null}
    {cK > 0.02 ? <group position={[0, 6.2, -9.8]} scale={[cK, cK, 1]}><RoundTripChart p={[0, 0, 0]} w={13.0} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.4, -9.8]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={11.6} bg="#101828" frame="#c9a227" lines={[{ t: "EXACTLY REVERSED", s: 64, c: "#ffd36a" }, { t: "WEDNESDAY'S -6.2%", s: 60, c: "#ff9a8a" }]} /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="point" s={0.8} />
  </>);
};

/* =================== S3 15.32 – 19.4  the trigger: 10.76 trillion won =================== */
const K3: Key[] = [
  { t: 15.32, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 19.4, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S3 = ({ t }: Ctx) => {
  const bK = seg(t, 15.6, 16.15, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 17.22, 17.77, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 18.8, 19.3, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[17.3, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2e2114" line={0} />
    {/* gold bars: the stabilisation fund, stacked */}
    <Box p={[-2.4, 0.35, -4.6]} s={[2.2, 0.7, 1.2]} color="#c9a227" line={2} />
    <Box p={[0, 0.35, -4.6]} s={[2.2, 0.7, 1.2]} color="#c9a227" line={2} />
    <Box p={[2.4, 0.35, -4.6]} s={[2.2, 0.7, 1.2]} color="#c9a227" line={2} />
    <Box p={[-1.2, 1.05, -4.6]} s={[2.2, 0.7, 1.2]} color="#e8c84a" line={2} />
    <Box p={[1.2, 1.05, -4.6]} s={[2.2, 0.7, 1.2]} color="#e8c84a" line={2} />
    <Box p={[0, 1.75, -4.6]} s={[2.2, 0.7, 1.2]} color="#ffd36a" line={2} />
    <Glow p={[0, 1.4, -4.2]} r={3.4} color="#ffd36a" o={0.25} />
    {bK > 0.02 && t < 17.22 ? <group position={[0, 13.2, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "THE TRIGGER", s: 84, c: "#ffd36a" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 9.8, -9.8]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "10.76 TRILLION WON", s: 64, c: "#8affc1" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 6.4, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.8, 0.95]} text="STABILISATION FUND" bg="#101828" fg="#ffd36a" size={84} frame="#c9a227" /></group> : null}
    <Bull p={[-4.6, 0, -3.4]} t={t} pose="down" s={0.8} />
  </>);
};

/* =================== S4 19.4 – 27.37  the chip rally + Nikkei 60,000 =================== */
const K4: Key[] = [
  { t: 19.4, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 27.37, pos: [0, 4.2, 15.6], look: [0, 4.2, -6], fov: 58 },
];
const S4 = ({ t }: Ctx) => {
  const t1K = seg(t, 19.76, 20.31, Easing.out(Easing.back(1.7)));
  const t2K = seg(t, 22.39, 22.94, Easing.out(Easing.back(1.7)));
  const t3K = seg(t, 23.97, 24.52, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[24.0, 0.1]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#0d2f1a" b="#0a2412" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#12291a" line={0} />
    <Sign p={[0, 17.2, -12]} s={[11.8, 0.95]} text="CHIPS LED THE RALLY" bg="#0d2f1a" fg="#8affc1" size={84} frame="#2fd46a" />
    {t1K > 0.02 ? <group position={[-4.6, 12.2, -10.6]} scale={[t1K, t1K, 1]}><Tile p={[0, 0, 0]} label="SK HYNIX" value="+11.4%" pct="+11.4%" up /></group> : null}
    {t2K > 0.02 ? <group position={[0, 12.2, -10.6]} scale={[t2K, t2K, 1]}><Tile p={[0, 0, 0]} label="SAMSUNG" value="+7.0%" pct="+7.0%" up /></group> : null}
    {t3K > 0.02 ? <group position={[4.6, 12.2, -10.6]} scale={[t3K, t3K, 1]}><Tile p={[0, 0, 0]} label="NIKKEI" value="60,000" pct="+2.3%" up /></group> : null}
    <Glow p={[0, 10, -11]} r={7} color="#2fd46a" o={0.12} />
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="thumb" s={0.8} />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S5 27.37 – 37.68  Taiwan, Shanghai, Wall Street =================== */
const K5: Key[] = [
  { t: 27.37, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 37.68, pos: [0, 4.2, 15.8], look: [0, 4.3, -6], fov: 58 },
];
const S5 = ({ t }: Ctx) => {
  const bK = seg(t, 27.84, 28.39, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 31.36, 31.91, Easing.out(Easing.back(1.7)));
  const t1K = seg(t, 33.3, 33.85, Easing.out(Easing.back(1.7)));
  const t2K = seg(t, 35.92, 36.47, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {bK > 0.02 && t < 31.36 ? <group position={[0, 13.2, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "TAIWAN +4.6%", s: 72, c: "#8affc1" }, { t: "SHANGHAI +1.9%", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 && t < 33.3 ? <group position={[0, 13.2, -11]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "WALL STREET'S BEST", s: 64, c: "#ffd36a" }, { t: "WEEK SINCE APRIL", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {t1K > 0.02 ? <group position={[-2.6, 8.6, -10.6]} scale={[t1K, t1K, 1]}><Tile p={[0, 0, 0]} label="S&P 500" value="+5.6%" pct="+5.6%" up /></group> : null}
    {t2K > 0.02 ? <group position={[2.6, 8.6, -10.6]} scale={[t2K, t2K, 1]}><Tile p={[0, 0, 0]} label="NASDAQ" value="+6.7%" pct="+6.7%" up /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="point" s={0.8} />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S6 37.68 – 45.86  PAYOFF: +6.2% cancelled -6.2% =================== */
const K6: Key[] = [
  { t: 37.68, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 45.86, pos: [0, 4.2, 15.8], look: [0, 4.3, -6], fov: 58 },
];
const S6 = ({ t }: Ctx) => {
  const bK = seg(t, 37.9, 38.45, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 39.64, 40.19, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 43.97, 44.52, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2e2114" line={0} />
    {bK > 0.02 && t < 39.64 ? <group position={[0, 13.2, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "HERE IS THE TWIST", s: 68, c: "#ffd36a" }]} /></group> : null}
    {cK > 0.02 ? <group position={[0, 6.2, -9.8]} scale={[cK, cK, 1]}><RoundTripChart p={[0, 0, 0]} w={13.0} /></group> : null}
    {sK > 0.02 ? <group position={[0, 12.4, -9.8]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={11.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "IT TOOK A GOVERNMENT", s: 56, c: "#ff9a8a" }, { t: "FUND CALL TO DO IT", s: 60, c: "#f5f7fa" }]} /></group> : null}
    <Bull p={[4.6, 0, -3.3]} t={t} pose="shrug" s={0.8} />
  </>);
};

/* =================== S7 45.86 – 50.43  the question + NFA =================== */
const K7: Key[] = [
  { t: 45.86, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 50.43, pos: [0, 4.2, 15.6], look: [0, 4.3, -6], fov: 57 },
];
const S7 = ({ t }: Ctx) => {
  const pK = seg(t, 46.03, 46.58, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 47.87, 48.42, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 49.23, 49.73, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[49.3, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {pK > 0.02 && t < 47.87 ? <group position={[0.4, 11.6, -10.7]} scale={[pK, pK, 1]}><Board p={[0, 0, 0]} w={11.6} lines={[{ t: "REBOUND", s: 88, c: "#8affc1" }, { t: "OR RESCUE?", s: 84, c: "#ffd36a" }]} bg="#101828" frame="#c9a227" /></group> : null}
    {qK > 0.02 && t < 49.23 ? <group position={[0.4, 11.6, -10.7]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={11.6} lines={[{ t: "ONE DAY", s: 84, c: "#8ae8ff" }, { t: "IS NO TREND", s: 84, c: "#f5f7fa" }]} bg="#101828" frame="#2fd46a" /></group> : null}
    {/* the closer: NOT FINANCIAL ADVICE, big and centred; the bull is stepped far
        left and small so nothing covers the board (the reels #1-#8 pattern) */}
    {nK > 0.02 ? <group position={[1.2, 4.35, -9.6]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={10.8} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 104, c: "#ff9a8a" }, { t: "ADVICE", s: 104, c: "#ff9a8a" }]} /></group> : null}
    <Bull p={[-4.85, 0, -3.5]} t={t} pose="shrug" s={0.72} />
  </>);
};

const CUTS = [0, 8.06, 15.32, 19.4, 27.37, 37.68, 45.86, 50.43];
export const MarketWireV10: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1120">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1120" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#241a12" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1120" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="ghost">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#241a12" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a1120" trans="whip">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 8.06 ? "rgba(80,255,150,.06)" : t < 15.32 ? "rgba(120,190,255,.06)" : t < 19.4 ? "rgba(255,200,110,.06)" : t < 27.37 ? "rgba(80,255,150,.06)" : t < 37.68 ? "rgba(120,190,255,.06)" : t < 45.86 ? "rgba(255,200,110,.06)" : "rgba(255,200,110,.06)"} />
      {/* S1 chip: data basis */}
      {t > 0.4 && t < 2.3 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 260, textAlign: "center" }}>
          <span style={{ display: "inline-block", background: "rgba(10,16,30,.88)", color: "#ffd36a", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 38, padding: "16px 30px", borderRadius: 18 }}>
            30 NOV 2026 · SHARECAST / AP
          </span>
        </div>
      ) : null}
      <Captions />
    </AbsoluteFill>
  );
};
