// The Market Wire #20 — "BlackRock Flips Back to Overweight in Seven Weeks":
// BlackRock Investment Institute upgraded US equities from neutral to
// overweight on 1 Dec 2026 in its 2027 outlook, reversing its mid-October
// downgrade (~7 weeks earlier). Reason: the next AI phase is adoption,
// not building — early adopters could grow earnings faster than the market
// expects, and November's tech selloff made valuations more attractive.
// Tactical view, 6-12 month horizon. Hyperscaler AI capex projected at
// ~$1.25 trillion by 2030. But the payoff is not guaranteed: ADP private
// payrolls added just 76,000 jobs in November (vs 80,000 expected);
// October revised down from 86,000 to 67,000. Next tests: the official
// BLS payrolls report on Friday, then the Fed meets December 8-9.
// No price prediction, no financial advice beyond the closing board.
// Host: the channel's cartoon bull mascot (navy suit, sunglasses, gold SF
// emblem) — same as reels #1-#16.
// Sources: Barron's; Funds Europe; CryptoBriefing; ADP release 2 Dec 2026;
// Reuters via TradingView; FXStreet. Verified 3 Dec 2026.
// 9:16 720x1280 30fps, 1623 frames (54.00 s voiceover). Production only — parent releases.
// CUTS = [0, 11.43, 21.59, 29.57, 39.11, 46.36, 54.00].
// S1 hook / S2 why now: AI adoption / S3 the $1.25T number /
// S4 ADP comes in soft / S5 the next tests / S6 closing + NOT FINANCIAL ADVICE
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
/* a calendar board (same pattern as MarketWireV16) */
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

/* =================== S1 0 – 11.43  hook: seven weeks of doubt, then the flip =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.2, -6], fov: 60 },
  { t: 11.43, pos: [0, 4.2, 16.2], look: [0, 4.2, -6], fov: 58 },
];
const S1 = ({ t }: Ctx) => {
  const bK = seg(t, 0.3, 0.85, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 5.2, 5.75, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 8.4, 8.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={56} />
    <Box p={[0, 6.2, -12.5]} s={[30, 12.4, 0.4]} color="#2e2114" line={0} />
    <Sign p={[0, 17.2, -12]} s={[11.8, 0.95]} text="THE MARKET WIRE — DECEMBER" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" />
    {bK > 0.02 && t < 5.2 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#2a0f14" frame="#e5233a" lines={[{ t: "7 WEEKS", s: 120, c: "#ff9a8a" }, { t: "OF DOUBT", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 8.4 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "BLACKROCK FLIPS", s: 76, c: "#8affc1" }, { t: "TO OVERWEIGHT", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 ? <group position={[0, 7.5, -10.5]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.9]} text="NEUTRAL → OVERWEIGHT · DEC 1" bg="#101828" fg="#ffd36a" size={72} frame="#c9a227" /></group> : null}
    <Glow p={[0, 10, -11]} r={7} color="#2fd46a" o={0.12} />
    <Bull p={[-4.55, 0, -3.6]} t={t} pose="point" />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S2 11.43 – 21.59  why now: AI, from building to using =================== */
const K2: Key[] = [
  { t: 11.43, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 21.59, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S2 = ({ t }: Ctx) => {
  const bK = seg(t, 15.3, 15.85, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 18.5, 19.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[15.4, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {/* an AI chip board: crane builds it on the left, a worker uses it on the right */}
    <CanvasPlane p={[0, 7.4, -10.8]} s={[10.0, 5.0]} px={[900, 450]} frame="#8a7bff" draw={(c, W, H) => {
      c.fillStyle = "#0d1524"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#8a7bff"; c.fillRect(90, 110, 300, 220);
      c.fillStyle = "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 110px Inter, Arial";
      c.fillText("AI", 240, 220);
      c.strokeStyle = "#8a7bff"; c.lineWidth = 8;
      for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(90 + i * 70, 330); c.lineTo(90 + i * 70, 380); c.stroke(); }
      c.fillStyle = "#f5f7fa"; c.font = "900 44px Inter, Arial"; c.textAlign = "left";
      c.fillText("BUILD IT  →", 480, 180);
      c.fillStyle = "#8affc1"; c.fillText("USE IT  →", 480, 260);
      c.fillStyle = "#ffd36a"; c.fillText("EARN MORE", 480, 340);
    }} />
    {bK > 0.02 && t < 18.5 ? <group position={[0, 13.2, -10.7]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#8a7bff" lines={[{ t: "AI: FROM BUILDING", s: 64, c: "#c9b8ff" }, { t: "TO USING", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.4, -10.5]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "EARLY ADOPTERS", s: 64, c: "#8affc1" }, { t: "FASTER EARNINGS", s: 64, c: "#f5f7fa" }]} /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="thumb" s={0.8} />
    <Plant p={[-6.6, 0, -4.5]} />
  </>);
};

/* =================== S3 21.59 – 29.57  the number: $1.25 trillion by 2030 =================== */
const K3: Key[] = [
  { t: 21.59, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 29.57, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S3 = ({ t }: Ctx) => {
  const bK = seg(t, 23.2, 23.75, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 22.0, 22.55, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 28.0, 28.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[23.3, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2e2114" line={0} />
    {/* server towers for the hyperscalers, lights blinking deterministically */}
    {[0, 1, 2].map((i) => (
      <group key={i} position={[-4.4 + i * 4.4, 0, -5.4]}>
        <Box p={[0, 2.2, 0]} s={[2.6, 4.4, 1.6]} color="#22314e" line={2} />
        {[0, 1, 2, 3].map((r) => (
          <Box key={r} p={[-0.6 + (r % 2) * 1.2, 0.8 + r * 0.9, 0.85]} s={[0.9, 0.4, 0.08]} color={((i + r) % 2 === 0) ? "#2fd46a" : "#38b6d9"} line={0} />
        ))}
      </group>
    ))}
    {sK > 0.02 && t < 23.2 ? <group position={[0, 13.8, -10.7]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.9]} text="AI SPENDING — BIG TECH" bg="#101828" fg="#8ae8ff" size={80} frame="#38b6d9" /></group> : null}
    {bK > 0.02 && t < 28.0 ? <group position={[0, 11.6, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "$1.25 TRILLION", s: 88, c: "#ffd36a" }, { t: "BY 2030", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 7.6, -10.4]} scale={[stK, stK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.9]} text="BUT THE PAYOFF IS NOT GUARANTEED" bg="#2a0f14" fg="#ff9a8a" size={62} frame="#e5233a" /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="shrug" s={0.8} />
  </>);
};

/* =================== S4 29.57 – 39.11  ADP comes in soft: 76K vs 80K =================== */
const K4: Key[] = [
  { t: 29.57, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 39.11, pos: [0, 4.2, 15.6], look: [0, 4.2, -6], fov: 58 },
];
const S4 = ({ t }: Ctx) => {
  const sK = seg(t, 29.7, 30.25, Easing.out(Easing.back(1.7)));
  const tK = seg(t, 33.0, 33.55, Easing.out(Easing.back(1.7)));
  const rK = seg(t, 37.6, 38.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[33.1, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2c1218" line={0} />
    {sK > 0.02 && t < 33.0 ? <group position={[0, 15.2, -10.7]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="ADP — DECEMBER 2" bg="#101828" fg="#ffd36a" size={84} frame="#c9a227" /></group> : null}
    {tK > 0.02 && t < 37.6 ? <group position={[0, 11.4, -10.6]} scale={[tK, tK, 1]}><Tile p={[0, 0, 0]} w={4.6} label="ADP · NOV JOBS" value="+76K" pct="4K SHORT" up={false} /></group> : null}
    {tK > 0.02 && t < 37.6 ? <group position={[5.0, 11.4, -10.6]} scale={[tK, tK, 1]}><Tile p={[0, 0, 0]} w={4.6} label="EXPECTED" value="+80K" pct="MISS" up={false} dim /></group> : null}
    {rK > 0.02 ? <group position={[0, 7.2, -10.4]} scale={[rK, rK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="OCTOBER REVISED DOWN: 86K → 67K" bg="#101828" fg="#ff9a8a" size={64} frame="#e5233a" /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
    <Plant p={[-6.6, 0, -4.5]} />
  </>);
};

/* =================== S5 39.11 – 46.36  the next tests: Friday payrolls, Dec 8-9 Fed =================== */
const K5: Key[] = [
  { t: 39.11, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 46.36, pos: [0, 4.2, 15.8], look: [0, 4.3, -6], fov: 58 },
];
const S5 = ({ t }: Ctx) => {
  const cK = seg(t, 40.5, 41.05, Easing.out(Easing.back(1.7)));
  const fK = seg(t, 44.1, 44.65, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 39.4, 39.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {sK > 0.02 ? <group position={[0, 15.6, -10.7]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="THE NEXT TESTS" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" /></group> : null}
    {cK > 0.02 ? <group position={[-3.4, 10.2, -10.6]} scale={[cK, cK, 1]}><CalBoard p={[0, 0, 0]} w={5.6} top="DECEMBER" day="4" label="PAYROLLS" col="#2fd46a" /></group> : null}
    {fK > 0.02 ? <group position={[3.4, 10.2, -10.6]} scale={[fK, fK, 1]}><CalBoard p={[0, 0, 0]} w={5.6} top="DECEMBER" day="8–9" label="FED MEETS" col="#c9a227" /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="point" s={0.8} />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S6 46.36 – 54.00  closing + NOT FINANCIAL ADVICE =================== */
const K6: Key[] = [
  { t: 46.36, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 54.00, pos: [0, 4.2, 15.6], look: [0, 4.3, -6], fov: 57 },
];
const S6 = ({ t }: Ctx) => {
  const cK = seg(t, 46.6, 47.15, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 48.0, 48.55, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 52.6, 53.1, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[52.7, 0.09]]} />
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

const CUTS = [0, 11.43, 21.59, 29.57, 39.11, 46.36, 54.00];
export const MarketWireV20: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1120">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1120" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#241a12" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#160a10" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="ghost">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1120" trans="whip">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 11.43 ? "rgba(255,200,110,.06)" : t < 21.59 ? "rgba(120,190,255,.06)" : t < 29.57 ? "rgba(255,200,110,.06)" : t < 39.11 ? "rgba(255,80,60,.07)" : t < 46.36 ? "rgba(120,190,255,.06)" : "rgba(255,200,110,.06)"} />
      {/* S1 chip: data basis */}
      {t > 0.4 && t < 2.3 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 180, textAlign: "center" }}>
          <span style={{ display: "inline-block", background: "rgba(10,16,30,.88)", color: "#ffd36a", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 38, padding: "16px 30px", borderRadius: 18 }}>
            1 DEC 2026 · BLACKROCK 2027 OUTLOOK
          </span>
        </div>
      ) : null}
      <Captions />
    </AbsoluteFill>
  );
};
