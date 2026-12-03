// The Market Wire #21 — "Salesforce Beat Everything — and Lost 11%":
// Salesforce beat Q3 estimates (revenue +13% to $11.63B; adj EPS $4.14 vs
// $3.44 expected) yet the stock fell ~11% in extended trading because the
// Q4 guide missed: revenue $12.14-12.29B vs $12.34B consensus, adj EPS
// guide $3.39-3.41 vs $3.55. Free cash flow fell 33% to $1.47B. Wednesday
// close $192 (-1.12%); YTD about -28% as investors ask whether AI is
// eating the software business Salesforce built. No price prediction, no
// financial advice beyond the closing board.
// Host: the channel's cartoon bull mascot (navy suit, sunglasses, gold SF
// emblem) — same as reels #1-#20.
// Sources: Reuters 2 Dec 2026; COINOTAG / CoinStats / TradingKey 3 Dec 2026.
// Verified 3 Dec 2026 (facts supplied verified in the production brief).
// 9:16 720x1280 30fps, 1603 frames (53.36 s voiceover). Production only — parent releases.
// CUTS = [0, 5.93, 16.70, 29.41, 41.67, 49.37, 53.36].
// S1 hook -11% / S2 the beat in numbers / S3 the payoff: the guide missed (MIDDLE) /
// S4 cash flow + the close / S5 -28% YTD + the AI question / S6 closing + NOT FINANCIAL ADVICE
// (bull stepped far aside, board clear — the reels #1-#4 closing pattern)
// NO DOM chips/overlays anywhere (MW #18/#20 lesson: stills misplace DOM
// overlays; all text lives on in-world boards/signs/tiles).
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

/* =================== S1 0 – 5.93  hook: beat everything, lost 11% =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.2, -6], fov: 60 },
  { t: 5.93, pos: [0, 4.2, 16.2], look: [0, 4.2, -6], fov: 58 },
];
const S1 = ({ t }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 3.55, 4.1, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.35, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={56} />
    <Box p={[0, 6.2, -12.5]} s={[30, 12.4, 0.4]} color="#2e2114" line={0} />
    <Sign p={[0, 17.2, -12]} s={[11.8, 0.95]} text="THE MARKET WIRE — DECEMBER" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" />
    {bK > 0.02 ? <group position={[0, 12.2, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "-11%", s: 150, c: "#ff5a4c" }, { t: "BEAT EVERYTHING", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 7.5, -10.5]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.9]} text="SALESFORCE · Q3 EARNINGS" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" /></group> : null}
    <Glow p={[0, 10, -11]} r={7} color="#e5233a" o={0.12} />
    <Bull p={[-4.55, 0, -3.6]} t={t} pose="point" />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S2 5.93 – 16.70  the beat, in numbers =================== */
const K2: Key[] = [
  { t: 5.93, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 16.70, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S2 = ({ t }: Ctx) => {
  const sK = seg(t, 6.15, 6.7, Easing.out(Easing.back(1.7)));
  const tK = seg(t, 7.95, 8.5, Easing.out(Easing.back(1.7)));
  const eK = seg(t, 13.6, 14.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[8.05, 0.09], [13.7, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {sK > 0.02 ? <group position={[0, 15.4, -10.7]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="Q3: BEAT ON EVERY LINE" bg="#0d2f1a" fg="#8affc1" size={76} frame="#2fd46a" /></group> : null}
    {tK > 0.02 ? <group position={[-2.55, 11.0, -10.6]} scale={[tK, tK, 1]}><Tile p={[0, 0, 0]} w={4.7} label="Q3 REVENUE" value="$11.63B" pct="13%" up /></group> : null}
    {eK > 0.02 ? <group position={[2.55, 11.0, -10.6]} scale={[eK, eK, 1]}><Tile p={[0, 0, 0]} w={4.7} label="PROFIT / SHARE" value="$4.14" pct="EST $3.44" up /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="thumb" s={0.8} />
    <Plant p={[-6.6, 0, -4.5]} />
  </>);
};

/* =================== S3 16.70 – 29.41  THE PAYOFF (middle): the guide missed =================== */
const K3: Key[] = [
  { t: 16.70, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 29.41, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S3 = ({ t }: Ctx) => {
  const sK = seg(t, 16.95, 17.5, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 19.1, 19.65, Easing.out(Easing.back(1.7)));
  const tK = seg(t, 21.4, 21.95, Easing.out(Easing.back(1.7)));
  const mK = seg(t, 28.05, 28.6, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[19.2, 0.09], [21.5, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2e2114" line={0} />
    {sK > 0.02 && t < 19.1 ? <group position={[0, 13.4, -10.7]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="WHY DID TRADERS RUN?" bg="#101828" fg="#ffd36a" size={80} frame="#c9a227" /></group> : null}
    {bK > 0.02 && t < 21.4 ? <group position={[0, 12.6, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "THE FUTURE:", s: 84, c: "#ff9a8a" }, { t: "THE Q4 GUIDE", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {tK > 0.02 ? <group position={[-2.55, 11.0, -10.6]} scale={[tK, tK, 1]}><Tile p={[0, 0, 0]} w={4.7} label="Q4 GUIDE" value="$12.14-12.29B" pct="MISS" up={false} /></group> : null}
    {tK > 0.02 ? <group position={[2.55, 11.0, -10.6]} scale={[tK, tK, 1]}><Tile p={[0, 0, 0]} w={4.7} label="ANALYSTS WANTED" value="$12.34B" pct="EST" up={false} dim /></group> : null}
    {mK > 0.02 ? <group position={[0, 6.9, -10.4]} scale={[mK, mK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="PROFIT GUIDE MISSED TOO" bg="#2a0f14" fg="#ff9a8a" size={72} frame="#e5233a" /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="shrug" s={0.8} />
  </>);
};

/* =================== S4 29.41 – 41.67  cash flow falls, the close, the plunge =================== */
const K4: Key[] = [
  { t: 29.41, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 41.67, pos: [0, 4.2, 15.6], look: [0, 4.2, -6], fov: 58 },
];
const S4 = ({ t }: Ctx) => {
  const tK = seg(t, 30.2, 30.75, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 34.85, 35.4, Easing.out(Easing.back(1.7)));
  const pK = seg(t, 38.6, 39.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[30.3, 0.09], [38.7, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2c1218" line={0} />
    {tK > 0.02 && t < 34.85 ? <group position={[0, 11.2, -10.6]} scale={[tK, tK, 1]}><Tile p={[0, 0, 0]} w={4.7} label="FREE CASH FLOW" value="$1.47B" pct="33%" up={false} /></group> : null}
    {cK > 0.02 && t < 38.6 ? <group position={[0, 11.6, -10.6]} scale={[cK, cK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#e5233a" lines={[{ t: "WED CLOSE $192", s: 84, c: "#f5f7fa" }, { t: "DOWN 1%", s: 84, c: "#ff9a8a" }]} /></group> : null}
    {pK > 0.02 ? <group position={[0, 8.6, -10.4]} scale={[pK, pK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="AFTER-HOURS PLUNGE · NASDAQ FUTURES DOWN" bg="#2a0f14" fg="#ff9a8a" size={58} frame="#e5233a" /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
    <Plant p={[-6.6, 0, -4.5]} />
  </>);
};

/* =================== S5 41.67 – 49.37  -28% this year; is AI eating software? =================== */
const K5: Key[] = [
  { t: 41.67, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 49.37, pos: [0, 4.2, 15.8], look: [0, 4.3, -6], fov: 58 },
];
const S5 = ({ t }: Ctx) => {
  const bK = seg(t, 42.9, 43.45, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 46.85, 47.4, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[43.0, 0.09]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {bK > 0.02 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "-28% THIS YEAR", s: 88, c: "#ff9a8a" }, { t: "SALESFORCE YTD", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {qK > 0.02 ? <group position={[0, 7.4, -10.4]} scale={[qK, qK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="IS AI EATING SOFTWARE?" bg="#101828" fg="#8ae8ff" size={76} frame="#38b6d9" /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="shrug" s={0.8} />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S6 49.37 – 53.36  closing + NOT FINANCIAL ADVICE =================== */
const K6: Key[] = [
  { t: 49.37, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 53.36, pos: [0, 4.2, 15.6], look: [0, 4.3, -6], fov: 57 },
];
const S6 = ({ t }: Ctx) => {
  const wK = seg(t, 49.55, 50.1, Easing.out(Easing.back(1.7)));
  const oK = seg(t, 50.7, 51.25, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 52.15, 52.65, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[52.25, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {wK > 0.02 && t < 52.15 ? <group position={[0, 13.6, -10.6]} scale={[wK, wK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="THE QUARTER WAS A WIN" bg="#0d2f1a" fg="#8affc1" size={80} frame="#2fd46a" /></group> : null}
    {oK > 0.02 && t < 52.15 ? <group position={[0, 11.9, -10.6]} scale={[oK, oK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="THE OUTLOOK WAS THE WARNING" bg="#2a0f14" fg="#ff9a8a" size={68} frame="#e5233a" /></group> : null}
    {/* the closer: NOT FINANCIAL ADVICE, big and centred; the bull is stepped far
        left and small so nothing covers the board (the reels #1-#4 pattern) */}
    {nK > 0.02 ? <group position={[1.2, 4.35, -9.6]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={10.8} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 104, c: "#ff9a8a" }, { t: "ADVICE", s: 104, c: "#ff9a8a" }]} /></group> : null}
    <Bull p={[-4.85, 0, -3.5]} t={t} pose="shrug" s={0.72} />
  </>);
};

const CUTS = [0, 5.93, 16.70, 29.41, 41.67, 49.37, 53.36];
export const MarketWireV21: React.FC = () => {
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
      <Grade t={t} shaft={false} tint={t < 5.93 ? "rgba(255,80,60,.07)" : t < 16.70 ? "rgba(120,190,255,.06)" : t < 29.41 ? "rgba(255,80,60,.07)" : t < 41.67 ? "rgba(255,80,60,.07)" : t < 49.37 ? "rgba(120,190,255,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
