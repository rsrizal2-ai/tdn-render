// The Market Wire #22 — "America's Oil Reserve Is at Its Lowest Since 1982":
// The US Strategic Petroleum Reserve fell to 270.5 million barrels at the
// end of November, its lowest since August 1982 (Reuters/EIA), even as
// tanker attacks near the Strait of Hormuz pushed oil higher for a third
// straight day — Brent $95.53, WTI $87.16, Brent intraday high $96.55.
// IRGC said several tankers caught fire after striking naval mines near
// the strait. Hormuz flows are back above 80% of pre-war levels, but
// November's attacks sat near October's record. US commercial stockpiles
// rose 3.3M barrels. ANZ: refilling the SPR over the next 12-18 months
// will itself support demand and prices. No price prediction; closes
// with NOT FINANCIAL ADVICE. Host: the channel's cartoon bull mascot.
// Sources: Reuters 3 Dec 2026; SMM overnight market 3 Dec 2026; Ainance
// market wrap 3 Dec 2026; EIA via SMM; ANZ. Verified 3 Dec 2026.
// 9:16 720x1280 30fps, 1729 frames (57.54 s voiceover). Production only.
// CUTS = [0, 16.72, 31.31, 44.45, 52.07, 57.54].
// S1 hook + SPR payoff / S2 prices + tankers burning / S3 mid payoff
// recap + flows + stockpiles / S4 the refill / S5 closing + NFA board
// (bull stepped far aside, board clear — the reels #1-#4 pattern).
// NO chip/text overlay over the hook board (MW #18/#20 lesson).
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

/* =================== S1 0 – 16.72  hook: lowest since 1982 + the SPR number =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.2, -6], fov: 60 },
  { t: 16.72, pos: [0, 4.2, 16.2], look: [0, 4.2, -6], fov: 58 },
];
const S1 = ({ t }: Ctx) => {
  const bK = seg(t, 0.3, 0.85, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 6.8, 7.35, Easing.out(Easing.back(1.7)));
  const hK = seg(t, 11.2, 11.75, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 14.6, 15.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={56} />
    <Box p={[0, 6.2, -12.5]} s={[30, 12.4, 0.4]} color="#2e2114" line={0} />
    <Sign p={[0, 17.2, -12]} s={[11.8, 0.95]} text="THE MARKET WIRE — DECEMBER" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" />
    {/* oil barrels stacked behind the board */}
    {[-5.2, 5.2].map((x, i) => (
      <group key={i} position={[x, 0, -6.5]}>
        <Cyl p={[0, 1.1, 0]} rt={0.85} rb={0.85} h={2.2} color="#8a2f1d" line={2} />
        <Cyl p={[0, 3.3, 0]} rt={0.85} rb={0.85} h={2.2} color="#b0401f" line={2} />
      </group>
    ))}
    {bK > 0.02 && t < 6.8 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "LOWEST SINCE 1982", s: 96, c: "#ff9a8a" }, { t: "AMERICA'S OIL RESERVE", s: 62, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 11.2 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "SPR: 270.5M BARRELS", s: 80, c: "#ffd36a" }, { t: "STRATEGIC PETROLEUM RESERVE", s: 50, c: "#f5f7fa" }]} /></group> : null}
    {hK > 0.02 && t < 14.6 ? <group position={[0, 12.2, -10.6]} scale={[hK, hK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "TANKERS ATTACKED", s: 76, c: "#ff9a8a" }, { t: "NEAR HORMUZ", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {dK > 0.02 ? <group position={[0, 7.5, -10.5]} scale={[dK, dK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="OIL UP EVERY DAY OF DECEMBER" bg="#0d2f1a" fg="#8affc1" size={68} frame="#2fd46a" /></group> : null}
    <Glow p={[0, 10, -11]} r={7} color="#e5233a" o={0.12} />
    <Bull p={[-4.55, 0, -3.6]} t={t} pose="point" />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S2 16.72 – 31.31  prices, then tankers catch fire on mines =================== */
const K2: Key[] = [
  { t: 16.72, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 31.31, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S2 = ({ t }: Ctx) => {
  const bK = seg(t, 17.0, 17.55, Easing.out(Easing.back(1.7)));
  const hK = seg(t, 20.9, 21.45, Easing.out(Easing.back(1.7)));
  const wK = seg(t, 23.2, 23.75, Easing.out(Easing.back(1.7)));
  const fK = seg(t, 27.5, 28.05, Easing.out(Easing.back(1.7)));
  const mK = seg(t, 29.5, 30.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[17.1, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#0d1b2e" b="#0a1424" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#12263f" line={0} />
    {/* the strait: two tanker silhouettes on dark water, one burning */}
    <group position={[-3.6, 0, -6.2]}>
      <Box p={[0, 0.9, 0]} s={[4.6, 1.1, 1.4]} color="#3a3f4a" line={2} />
      <Box p={[1.2, 1.9, 0]} s={[1.6, 1.0, 1.1]} color="#565d6b" line={2} />
      <Ball p={[-1.2, 2.2, 0]} r={0.55} color="#ff7a2f" s={[1, 1.5, 1]} ink={0.02} />
      <Ball p={[-0.7, 2.9, 0]} r={0.38} color="#ffb02f" s={[1, 1.5, 1]} ink={0.02} />
    </group>
    <group position={[4.4, 0, -7.0]}>
      <Box p={[0, 0.9, 0]} s={[4.2, 1.1, 1.4]} color="#3a3f4a" line={2} />
      <Box p={[1.0, 1.9, 0]} s={[1.5, 1.0, 1.1]} color="#565d6b" line={2} />
    </group>
    {bK > 0.02 && t < 20.9 ? <group position={[-2.9, 11.6, -10.6]} scale={[bK, bK, 1]}><Tile p={[0, 0, 0]} w={4.6} label="BRENT CRUDE" value="$95.53" pct="DAY 3 UP" up /></group> : null}
    {hK > 0.02 && t < 23.2 ? <group position={[3.1, 11.6, -10.6]} scale={[hK, hK, 1]}><Tile p={[0, 0, 0]} w={4.6} label="BRENT HIGH" value="$96.55" pct="INTRADAY" up /></group> : null}
    {wK > 0.02 && t < 27.5 ? <group position={[0, 11.6, -10.6]} scale={[wK, wK, 1]}><Tile p={[0, 0, 0]} w={4.6} label="WEST TEXAS · WTI" value="$87.16" pct="DAY 3 UP" up /></group> : null}
    {fK > 0.02 && t < 29.5 ? <group position={[0, 12.2, -10.6]} scale={[fK, fK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "TANKERS CAUGHT FIRE", s: 72, c: "#ff9a8a" }, { t: "IRGC — STRAIT OF HORMUZ", s: 54, c: "#f5f7fa" }]} /></group> : null}
    {mK > 0.02 ? <group position={[0, 7.4, -10.5]} scale={[mK, mK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="AFTER STRIKING NAVAL MINES" bg="#101828" fg="#ff9a8a" size={70} frame="#e5233a" /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
    <Plant p={[-6.6, 0, -4.5]} />
  </>);
};

/* =================== S3 31.31 – 44.45  MID PAYOFF recap + flows back, attacks near record, stockpiles =================== */
const K3: Key[] = [
  { t: 31.31, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 44.45, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S3 = ({ t }: Ctx) => {
  const pK = seg(t, 31.5, 32.05, Easing.out(Easing.back(1.7)));
  const fK = seg(t, 33.5, 34.05, Easing.out(Easing.back(1.7)));
  const aK = seg(t, 35.8, 36.35, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 40.5, 41.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[31.6, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2e2114" line={0} />
    {/* a near-empty reserve tank: the gauge sits low */}
    <group position={[5.6, 0, -6.0]}>
      <Cyl p={[0, 2.0, 0]} rt={1.5} rb={1.5} h={4.0} color="#6b7280" line={2} />
      <Cyl p={[0, 0.55, 0]} rt={1.52} rb={1.52} h={1.1} color="#b0401f" line={1} />
    </group>
    <group position={[-5.8, 0, -6.0]}>
      <Cyl p={[0, 2.0, 0]} rt={1.5} rb={1.5} h={4.0} color="#6b7280" line={2} />
      <Cyl p={[0, 0.55, 0]} rt={1.52} rb={1.52} h={1.1} color="#b0401f" line={1} />
    </group>
    {/* THE PAYOFF, delivered mid-video: the SPR number + the Hormuz context */}
    {pK > 0.02 && t < 33.5 ? <group position={[0, 12.3, -10.6]} scale={[pK, pK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "270.5M BARRELS", s: 92, c: "#ffd36a" }, { t: "LOWEST SINCE 1982", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {fK > 0.02 && t < 35.8 ? <group position={[0, 12.2, -10.6]} scale={[fK, fK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "HORMUZ FLOWS: 80%+", s: 70, c: "#8affc1" }, { t: "OF PRE-WAR LEVELS", s: 62, c: "#f5f7fa" }]} /></group> : null}
    {aK > 0.02 && t < 40.5 ? <group position={[0, 11.8, -10.6]} scale={[aK, aK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOVEMBER ATTACKS", s: 72, c: "#ff9a8a" }, { t: "NEAR OCTOBER'S RECORD", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 7.5, -10.5]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.9]} text="US STOCKPILES +3.3M BARRELS — BARELY NOTICED" bg="#101828" fg="#8ae8ff" size={56} frame="#38b6d9" /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="point" s={0.8} />
  </>);
};

/* =================== S4 44.45 – 52.07  refilling the empty reserve supports prices =================== */
const K4: Key[] = [
  { t: 44.45, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 52.07, pos: [0, 4.2, 15.6], look: [0, 4.2, -6], fov: 58 },
];
const S4 = ({ t }: Ctx) => {
  const rK = seg(t, 45.2, 45.75, Easing.out(Easing.back(1.7)));
  const tK = seg(t, 47.5, 48.05, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 49.9, 50.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[45.3, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {/* a tanker hose refilling the reserve tank */}
    <group position={[0, 0, -6.2]}>
      <Cyl p={[2.8, 2.0, 0]} rt={1.5} rb={1.5} h={4.0} color="#6b7280" line={2} />
      <Cyl p={[2.8, 1.1, 0]} rt={1.52} rb={1.52} h={2.2} color="#b0401f" line={1} />
      <Box p={[-1.6, 3.6, 0]} s={[6.0, 0.35, 0.35]} color="#38b6d9" line={1} />
      <Box p={[-4.4, 1.1, 0]} s={[3.4, 1.0, 1.3]} color="#3a3f4a" line={2} />
    </group>
    {rK > 0.02 && t < 47.5 ? <group position={[0, 12.3, -10.6]} scale={[rK, rK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "REFILLING THE RESERVE", s: 66, c: "#8ae8ff" }, { t: "THE CUSHION IS EMPTY", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {tK > 0.02 && t < 49.9 ? <group position={[0, 12.2, -10.6]} scale={[tK, tK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#101828" frame="#c9a227" lines={[{ t: "12–18 MONTHS", s: 88, c: "#ffd36a" }, { t: "OF REFILLING AHEAD", s: 58, c: "#f5f7fa" }]} /></group> : null}
    {dK > 0.02 ? <group position={[0, 7.5, -10.5]} scale={[dK, dK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="THAT KEEPS DEMAND — AND PRICES — SUPPORTED" bg="#0d2f1a" fg="#8affc1" size={54} frame="#2fd46a" /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="thumb" s={0.8} />
    <Plant p={[-6.6, 0, -4.5]} />
  </>);
};

/* =================== S5 52.07 – 57.54  closing: thin cushion, burning strait + NOT FINANCIAL ADVICE =================== */
const K5: Key[] = [
  { t: 52.07, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 57.54, pos: [0, 4.2, 15.6], look: [0, 4.3, -6], fov: 57 },
];
const S5 = ({ t }: Ctx) => {
  const bK = seg(t, 52.3, 52.85, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 52.5, 53.05, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 56.3, 56.8, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[56.4, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {bK > 0.02 && t < 56.3 ? <group position={[0, 11.9, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "THE CUSHION IS THIN", s: 72, c: "#ff9a8a" }, { t: "THE STRAIT IS STILL BURNING", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 56.3 ? <group position={[-4.5, 7.0, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[6.2, 0.9]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={92} frame="#c9a227" /></group> : null}
    {/* the closer: NOT FINANCIAL ADVICE, big and centred; the bull is stepped far
        left and small so nothing covers the board (the reels #1-#4 pattern) */}
    {nK > 0.02 ? <group position={[1.2, 4.35, -9.6]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={10.8} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 104, c: "#ff9a8a" }, { t: "ADVICE", s: 104, c: "#ff9a8a" }]} /></group> : null}
    <Bull p={[-4.85, 0, -3.5]} t={t} pose="shrug" s={0.72} />
  </>);
};

const CUTS = [0, 16.72, 31.31, 44.45, 52.07, 57.54];
export const MarketWireV22: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1120">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1424" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#241a12" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1120" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 16.72 ? "rgba(255,120,80,.06)" : t < 31.31 ? "rgba(120,190,255,.06)" : t < 44.45 ? "rgba(255,200,110,.06)" : t < 52.07 ? "rgba(120,190,255,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
