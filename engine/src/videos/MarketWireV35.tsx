// The Market Wire #35 — "Friday Wiped the Week Out":
// Wall Street closed Friday 4 Dec 2026 sharply lower at INDEX level: Nasdaq
// -2.37% to 24,186.78, Dow -396.08 (-0.77%) to 50,760.79, S&P 500 -1.47% to
// 7,297.07; Philadelphia Semiconductor Index -6.40% to 9,362.48, losing the
// 10,000 level. Broadcom and AMD each fell about 8%, CoreWeave -12.23%.
// November payrolls unexpectedly fell 6,000 (vs +86,000 expected); October
// revised down to +144,000. Fed still seen hiking 25 bps on 9 Dec (CME
// FedWatch >94%); traders pared bets on further hikes next year. The week's
// gains were erased: Nasdaq ended the week only +0.2%, S&P and Dow roughly
// flat. Framed at index level — NOT the Nvidia -8% / 10-Q delay angle, which
// is MW #29's. No price prediction, no financial advice beyond the closing
// board. Differs from MW #34 (SpaceX below IPO price): this is the Friday
// close wiping out the week.
// Host: the channel's cartoon bull mascot (navy suit, sunglasses, gold SF
// emblem) — same as reels #1-#20.
// Sources: Reuters via Devdiscourse (S&P -1.47% / 7,297.07, Nasdaq -2.37% /
// 24,186.78, Dow -0.77% / 50,760.79, PHLX -6.4%, week flat/+0.2%, Fed 25bp,
// pared hike bets); Dimsum Daily (Dow -396.08, payrolls -6,000 vs +86,000,
// FedWatch >94%, Broadcom/AMD ~8%, CoreWeave -12%, Micron -4%); Techflow
// Post (index table, PHLX 9,362.48 -6.40%, Nasdaq -586.24, payrolls -6,000,
// October +144,000, Fed >94%). Verified 6 Dec 2026. Correction vs the
// scout brief: Micron fell 4.47%, NOT 8-12% — excluded from the 8% group.
// 9:16 720x1280 30fps, 1604 frames (53.38 s voiceover). Production only — parent releases.
// CUTS = [0, 12.76, 23.9, 34.95, 48.33, 53.38].
// S1 hook: Nasdaq -2.37% / Dow -396 / chips -6.4% / S2 chips selling /
// S3 the trigger: payrolls / S4 Fed + the week ended flat /
// S5 the question + NOT FINANCIAL ADVICE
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
const Tile: React.FC<{ p: V3; w?: number; label: string; value: string; pct: string; up: boolean; dim?: boolean; flat?: boolean }> = ({ p, w = 4.35, label, value, pct, up, dim, flat }) => (
  <CanvasPlane p={p} s={[w, w * 0.78]} px={[560, 437]} frame={flat ? "#c9a227" : up ? "#2fd46a" : "#e5233a"} draw={(c, W, H) => {
    c.fillStyle = dim ? "#0b1220" : "#101828"; c.fillRect(0, 0, W, H);
    c.textAlign = "center"; c.textBaseline = "middle";
    c.fillStyle = dim ? "#5a7292" : "#8ae8ff"; c.font = "900 54px Inter, Arial"; c.fillText(label, W / 2, 58);
    c.fillStyle = dim ? "#7d8ea8" : "#f5f7fa"; let fs = 96; c.font = `900 ${fs}px Inter, Arial`;
    while (c.measureText(value).width > W - 40 && fs > 30) { fs -= 6; c.font = `900 ${fs}px Inter, Arial`; }
    c.fillText(value, W / 2, 168);
    const col = flat ? "#c9a227" : up ? "#2fd46a" : "#ff5a4c";
    c.fillStyle = col; const pw = 300, ph = 92, px = (W - pw) / 2, py = 268;
    c.beginPath(); c.roundRect(px, py, pw, ph, 40); c.fill();
    c.fillStyle = "#0b0d1a"; c.font = "900 62px Inter, Arial"; c.fillText((flat ? "— " : up ? "▲ " : "▼ ") + pct, W / 2, py + ph / 2 + 4);
    c.fillStyle = dim ? "#5a7292" : col; c.font = "900 44px Inter, Arial"; c.fillText(flat ? "—" : up ? "▲" : "▼", W / 2, H - 34);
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

/* =================== S1 0 – 12.76  hook: Nasdaq -2.37%, Dow -396, chips -6.4% =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.2, -6], fov: 60 },
  { t: 12.76, pos: [0, 4.2, 16.2], look: [0, 4.2, -6], fov: 58 },
];
const S1 = ({ t }: Ctx) => {
  const bK = seg(t, 0.3, 0.85, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 4.4, 4.95, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 6.6, 7.15, Easing.out(Easing.back(1.7)));
  const wK = seg(t, 10.8, 11.35, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={56} />
    <Box p={[0, 6.2, -12.5]} s={[30, 12.4, 0.4]} color="#2c1218" line={0} />
    <Sign p={[0, 17.2, -12]} s={[11.8, 0.95]} text="THE MARKET WIRE — DECEMBER" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" />
    {bK > 0.02 && t < 4.4 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NASDAQ -2.37%", s: 104, c: "#ff9a8a" }, { t: "ON FRIDAY", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {dK > 0.02 && t < 6.6 ? <group position={[0, 12.4, -10.6]} scale={[dK, dK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#101828" frame="#c9a227" lines={[{ t: "DOW -396", s: 120, c: "#ffd36a" }, { t: "POINTS", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {cK > 0.02 && t < 10.8 ? <group position={[0, 12.4, -10.6]} scale={[cK, cK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#2a0f14" frame="#e5233a" lines={[{ t: "CHIP INDEX -6.4%", s: 92, c: "#ff9a8a" }, { t: "BELOW 10,000", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {wK > 0.02 ? <group position={[0, 7.6, -10.5]} scale={[wK, wK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.9]} text={"THE WEEK'S GAINS\nGONE"} bg="#2a0f14" fg="#ff9a8a" size={80} frame="#e5233a" /></group> : null}
    <Glow p={[0, 10, -11]} r={7} color="#e5233a" o={0.12} />
    <Bull p={[-4.55, 0, -3.6]} t={t} pose="point" />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S2 12.76 – 23.90  the selling started in chips =================== */
const K2: Key[] = [
  { t: 12.76, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 23.9, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S2 = ({ t }: Ctx) => {
  const sK = seg(t, 12.9, 13.45, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 14.3, 14.85, Easing.out(Easing.back(1.7)));
  const aK = seg(t, 15.3, 15.85, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 17.6, 18.15, Easing.out(Easing.back(1.7)));
  const pK = seg(t, 19.7, 20.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[12.9, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2c1218" line={0} />
    {sK > 0.02 && t < 19.7 ? <group position={[0, 15.3, -10.7]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 1.5]} text={"THE SELLING\nSTARTED IN CHIPS"} bg="#2a0f14" fg="#ff9a8a" size={80} frame="#e5233a" /></group> : null}
    {pK > 0.02 ? <group position={[0, 15.3, -10.7]} scale={[pK, pK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 1.5]} text="PHLX: 9,362" bg="#101828" fg="#ffd36a" size={92} frame="#c9a227" /></group> : null}
    {bK > 0.02 ? <group position={[-2.55, 11.4, -10.6]} scale={[bK, bK, 1]}><Tile p={[0, 0, 0]} w={4.6} label="BROADCOM" value="-8%" pct="8%" up={false} /></group> : null}
    {aK > 0.02 ? <group position={[2.55, 11.4, -10.6]} scale={[aK, aK, 1]}><Tile p={[0, 0, 0]} w={4.6} label="AMD" value="-8%" pct="8%" up={false} /></group> : null}
    {cK > 0.02 ? <group position={[0, 7.2, -10.4]} scale={[cK, cK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.9]} text="COREWEAVE -12%" bg="#2a0f14" fg="#ff9a8a" size={72} frame="#e5233a" /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
    <Plant p={[-6.6, 0, -4.5]} />
  </>);
};

/* =================== S3 23.90 – 34.95  the trigger: payrolls =================== */
const K3: Key[] = [
  { t: 23.9, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 34.95, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S3 = ({ t }: Ctx) => {
  const tK = seg(t, 24.0, 24.55, Easing.out(Easing.back(1.7)));
  const pK = seg(t, 27.3, 27.85, Easing.out(Easing.back(1.7)));
  const eK = seg(t, 31.9, 32.45, Easing.out(Easing.back(1.7)));
  const oK = seg(t, 33.4, 33.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[24.0, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {tK > 0.02 && t < 27.3 ? <group position={[0, 12.4, -10.6]} scale={[tK, tK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#8a7bff" lines={[{ t: "NOT ONE COMPANY", s: 84, c: "#c9b8ff" }, { t: "EVERYTHING AT ONCE", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {pK > 0.02 ? <group position={[0, 12.4, -10.6]} scale={[pK, pK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "PAYROLLS -6,000", s: 96, c: "#ff9a8a" }, { t: "IN NOVEMBER", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {eK > 0.02 && t < 33.4 ? <group position={[0, 7.6, -10.5]} scale={[eK, eK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.9]} text="EXPECTED +86,000" bg="#101828" fg="#8ae8ff" size={72} frame="#38b6d9" /></group> : null}
    {oK > 0.02 ? <group position={[0, 7.6, -10.5]} scale={[oK, oK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.9]} text="OCTOBER REVISED DOWN" bg="#2a0f14" fg="#ff9a8a" size={64} frame="#e5233a" /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
  </>);
};

/* =================== S4 34.95 – 48.33  the Fed + the week ended flat =================== */
const K4: Key[] = [
  { t: 34.95, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 48.33, pos: [0, 4.2, 15.6], look: [0, 4.2, -6], fov: 58 },
];
const S4 = ({ t }: Ctx) => {
  const fK = seg(t, 35.1, 35.65, Easing.out(Easing.back(1.7)));
  const oK = seg(t, 40.3, 40.85, Easing.out(Easing.back(1.7)));
  const wK = seg(t, 42.2, 42.75, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 43.5, 44.05, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 43.5, 44.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[35.1, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#0f1e14" b="#0b1710" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#12291a" line={0} />
    {fK > 0.02 && t < 42.2 ? <group position={[0, 12.4, -10.6]} scale={[fK, fK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "FED +25 BPS", s: 96, c: "#ffd36a" }, { t: "ON TUESDAY", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {oK > 0.02 && t < 42.2 ? <group position={[0, 7.6, -10.5]} scale={[oK, oK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.9]} text="ODDS OVER 94%" bg="#101828" fg="#8ae8ff" size={72} frame="#38b6d9" /></group> : null}
    {wK > 0.02 ? <group position={[0, 15.3, -10.7]} scale={[wK, wK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 1.5]} text={"THE WEEK\nENDED FLAT"} bg="#0d2f1a" fg="#8affc1" size={92} frame="#2fd46a" /></group> : null}
    {nK > 0.02 ? <group position={[-2.55, 11.4, -10.6]} scale={[nK, nK, 1]}><Tile p={[0, 0, 0]} w={4.6} label="NASDAQ" value="+0.2%" pct="WEEK" up={true} /></group> : null}
    {dK > 0.02 ? <group position={[2.55, 11.4, -10.6]} scale={[dK, dK, 1]}><Tile p={[0, 0, 0]} w={4.6} label="DOW" value="FLAT" pct="WEEK" flat={true} /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="shrug" s={0.8} />
    <Plant p={[-6.6, 0, -4.5]} />
  </>);
};

/* =================== S5 48.33 – 53.38  the question + NOT FINANCIAL ADVICE =================== */
const K5: Key[] = [
  { t: 48.33, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 53.38, pos: [0, 4.2, 15.6], look: [0, 4.3, -6], fov: 57 },
];
const S5 = ({ t }: Ctx) => {
  const bK = seg(t, 48.4, 48.95, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 50.6, 51.15, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 52.1, 52.6, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[52.1, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {bK > 0.02 && t < 52.1 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#101828" frame="#c9a227" lines={[{ t: "BUYING CHANCE", s: 96, c: "#ffd36a" }, { t: "OR SOMETHING BIGGER?", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[-4.5, 7.0, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[6.2, 0.9]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={92} frame="#c9a227" /></group> : null}
    {/* the closer: NOT FINANCIAL ADVICE, big and centred; the bull is stepped far
        left and small so nothing covers the board (the reels #1-#4 pattern) */}
    {nK > 0.02 ? <group position={[1.2, 4.35, -9.6]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={10.8} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 104, c: "#ff9a8a" }, { t: "ADVICE", s: 104, c: "#ff9a8a" }]} /></group> : null}
    <Bull p={[-4.85, 0, -3.5]} t={t} pose="shrug" s={0.72} />
  </>);
};

const CUTS = [0, 12.76, 23.9, 34.95, 48.33, 53.38];
export const MarketWireV35: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#160a10">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#160a10" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0a1120" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0b1710" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 12.76 ? "rgba(255,80,60,.07)" : t < 23.9 ? "rgba(255,80,60,.07)" : t < 34.95 ? "rgba(120,190,255,.06)" : t < 48.33 ? "rgba(120,255,150,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
