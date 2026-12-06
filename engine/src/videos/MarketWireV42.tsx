// The Market Wire #42 — "The Fed Hikes While Jobs Shrink":
// Fed week: FOMC meets Dec 8-9, decision Wed Dec 9; CME FedWatch puts a
// 94.6% probability on a 25bp hike, taking the funds rate to 4.00-4.25%.
// November payrolls fell 6,000 vs ~90,000 expected; hotels and restaurants
// alone cut 31,000; Sep+Oct revised down 78,000. Unemployment fell to 4.0%
// as 178,000 left the workforce. The payoff, mid-video: inflation will not
// cool — October CPI rose 0.4% — so the Fed picks the inflation fight even
// as hiring stalls. Friday's selloff: S&P 500 7,297.07 (-1.47%), Nasdaq
// 24,186.78 (-2.37%), Dow 50,760.79 (-0.77%). Week ahead: November CPI
// lands Thursday Dec 10; federal funding runs out Friday Dec 11 (lapse
// Dec 12 if Congress does not act). Three days, three shocks.
// Host: the channel's cartoon bull mascot (navy suit, sunglasses, gold SF
// emblem) — same as reels #1-#20.
// Sources: CME Group 4 Dec (94.6% 25bp, 5.4% 50bp); Reuters 3 Dec (91%,
// meeting Dec 8-9); BLS via CNN/AP/USA Today/Investopedia 4 Dec (-6,000
// vs +90,000 expected, unemployment 4.0%, labor force -178,000, revisions
// -78,000, Oct +144,000, leisure/hospitality -31,000); AP/Barchart 4 Dec
// (S&P 7,297.07 -1.47%, Nasdaq 24,186.78 -2.37%, Dow 50,760.79 -0.77%);
// BLS/CNBC week-ahead 6-7 Dec (Nov CPI Thu Dec 10, funding expires Fri
// Dec 11, Oct CPI +0.4%). Verified 7 Dec 2026.
// 9:16 720x1280 30fps, 1704 frames (56.70 s voiceover). Production only — parent releases.
// CUTS = [0, 7.03, 19.86, 28.85, 40.77, 48.11, 56.70].
// S1 hook / S2 the jobs miss: -6,000 vs +90,000 expected /
// S3 the payoff: inflation will not cool — the Fed picks the inflation fight /
// S4 the hike: Dec 8-9, 94.6%, 4.00-4.25% /
// S5 Friday's fear: S&P -1.47%, Nasdaq -2.37%, Dow -0.77% /
// S6 the week ahead + NOT FINANCIAL ADVICE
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

/* =================== S1 0 – 7.03  hook: minus 6,000 jobs, Fed hikes anyway =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.2, -6], fov: 60 },
  { t: 7.03, pos: [0, 4.2, 16.2], look: [0, 4.2, -6], fov: 58 },
];
const S1 = ({ t }: Ctx) => {
  const bK = seg(t, 0.05, 0.6, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 1.98, 2.53, Easing.out(Easing.back(1.7)));
  const wK = seg(t, 4.61, 5.16, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={56} />
    <Box p={[0, 6.2, -12.5]} s={[30, 12.4, 0.4]} color="#2c1218" line={0} />
    <Sign p={[0, 17.2, -12]} s={[11.8, 0.95]} text="THE MARKET WIRE — DECEMBER" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" />
    {bK > 0.02 && t < 1.98 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#2a0f14" frame="#e5233a" lines={[{ t: "MINUS 6,000", s: 120, c: "#ff9a8a" }, { t: "JOBS", s: 104, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 4.03 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#101828" frame="#c9a227" lines={[{ t: "FED HIKES", s: 120, c: "#ffd36a" }, { t: "ANYWAY", s: 104, c: "#f5f7fa" }]} /></group> : null}
    {wK > 0.02 ? <group position={[0, 7.6, -10.5]} scale={[wK, wK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.9]} text="THE STRANGEST WEEK OF THE YEAR" bg="#2a0f14" fg="#ff9a8a" size={52} frame="#e5233a" /></group> : null}
    <Glow p={[0, 10, -11]} r={7} color="#e5233a" o={0.12} />
    <Bull p={[-4.55, 0, -3.6]} t={t} pose="point" />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S2 7.03 – 19.86  the jobs miss: -6,000 vs +90,000 expected =================== */
const K2: Key[] = [
  { t: 7.03, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 19.86, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S2 = ({ t }: Ctx) => {
  const bK = seg(t, 7.08, 7.63, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 10.34, 10.89, Easing.out(Easing.back(1.7)));
  const hK = seg(t, 13.12, 13.67, Easing.out(Easing.back(1.7)));
  const rK = seg(t, 16.31, 16.86, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[7.08, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {bK > 0.02 && t < 10.34 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOVEMBER", s: 96, c: "#ff9a8a" }, { t: "-6,000 JOBS", s: 96, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 13.12 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "EXPECTED", s: 96, c: "#ffd36a" }, { t: "+90,000", s: 104, c: "#f5f7fa" }]} /></group> : null}
    {hK > 0.02 && t < 16.31 ? <group position={[0, 12.4, -10.6]} scale={[hK, hK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "HOTELS CUT", s: 96, c: "#ff9a8a" }, { t: "31,000", s: 104, c: "#f5f7fa" }]} /></group> : null}
    {rK > 0.02 ? <group position={[0, 7.6, -10.5]} scale={[rK, rK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.9]} text="REVISED DOWN 78,000 MORE" bg="#101828" fg="#8ae8ff" size={58} frame="#38b6d9" /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
    <Plant p={[-6.6, 0, -4.5]} />
  </>);
};

/* =================== S3 19.86 – 28.85  the payoff: inflation will not cool =================== */
const K3: Key[] = [
  { t: 19.86, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 28.85, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S3 = ({ t }: Ctx) => {
  const bK = seg(t, 19.91, 20.46, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 22.21, 22.76, Easing.out(Easing.back(1.7)));
  const fK = seg(t, 25.0, 25.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[19.91, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2c1218" line={0} />
    {bK > 0.02 && t < 22.21 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#8a7bff" lines={[{ t: "INFLATION", s: 104, c: "#c9b8ff" }, { t: "WILL NOT COOL", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 25.0 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "OCTOBER: +0.4%", s: 104, c: "#ff9a8a" }]} /></group> : null}
    {fK > 0.02 ? <group position={[0, 12.4, -10.6]} scale={[fK, fK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "FED PICKS THE", s: 84, c: "#ffd36a" }, { t: "INFLATION FIGHT", s: 76, c: "#f5f7fa" }]} /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="shrug" s={0.8} />
  </>);
};

/* =================== S4 28.85 – 40.77  the hike: Dec 8-9, 94.6%, 4.00-4.25% =================== */
const K4: Key[] = [
  { t: 28.85, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 40.77, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S4 = ({ t }: Ctx) => {
  const bK = seg(t, 28.9, 29.45, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 31.83, 32.38, Easing.out(Easing.back(1.7)));
  const pK = seg(t, 34.11, 34.66, Easing.out(Easing.back(1.7)));
  const rK = seg(t, 38.31, 38.86, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[28.9, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {bK > 0.02 && t < 31.83 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0f2418" frame="#3ecf6e" lines={[{ t: "HIKE EXPECTED", s: 88, c: "#8affab" }, { t: "WEDNESDAY", s: 96, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 34.11 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "DECEMBER 8-9", s: 96, c: "#ffd36a" }, { t: "THE MEETING", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {pK > 0.02 && t < 38.31 ? <group position={[0, 12.4, -10.6]} scale={[pK, pK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "94.6% CHANCE", s: 96, c: "#8ae8ff" }, { t: "OF A 25BP HIKE", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {rK > 0.02 ? <group position={[0, 7.6, -10.5]} scale={[rK, rK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.9]} text="RATES TO 4.00-4.25%" bg="#101828" fg="#8ae8ff" size={64} frame="#38b6d9" /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="point" s={0.8} />
    <Plant p={[-6.6, 0, -4.5]} />
  </>);
};

/* =================== S5 40.77 – 48.11  Friday's fear: S&P -1.47%, Nasdaq -2.37%, Dow -0.77% =================== */
const K5: Key[] = [
  { t: 40.77, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 48.11, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S5 = ({ t }: Ctx) => {
  const bK = seg(t, 40.82, 41.37, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 42.43, 42.98, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 45.12, 45.67, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[40.82, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2c1218" line={0} />
    {bK > 0.02 && t < 42.43 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "FRIDAY'S", s: 104, c: "#ff9a8a" }, { t: "FEAR", s: 104, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 45.12 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "S&P 500: 7,297", s: 84, c: "#ffd36a" }, { t: "-1.47%", s: 104, c: "#ff9a8a" }]} /></group> : null}
    {nK > 0.02 ? <group position={[0, 12.4, -10.6]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NASDAQ: 24,187", s: 76, c: "#ff9a8a" }, { t: "-2.37% · DOW -0.77%", s: 56, c: "#f5f7fa" }]} /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S6 48.11 – 56.70  the week ahead + NOT FINANCIAL ADVICE =================== */
const K6: Key[] = [
  { t: 48.11, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 56.7, pos: [0, 4.2, 15.6], look: [0, 4.3, -6], fov: 57 },
];
const S6 = ({ t }: Ctx) => {
  const bK = seg(t, 48.16, 48.71, Easing.out(Easing.back(1.7)));
  const gK = seg(t, 51.41, 51.96, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 53.35, 53.9, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 55.34, 55.89, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[55.34, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {bK > 0.02 && t < 51.41 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#101828" frame="#c9a227" lines={[{ t: "INFLATION", s: 104, c: "#ffd36a" }, { t: "LANDS THURSDAY", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {gK > 0.02 && t < 53.35 ? <group position={[0, 12.4, -10.6]} scale={[gK, gK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#2a0f14" frame="#e5233a" lines={[{ t: "FUNDING RUNS OUT", s: 72, c: "#ff9a8a" }, { t: "FRIDAY", s: 96, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 55.34 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#101828" frame="#8a7bff" lines={[{ t: "THREE DAYS", s: 96, c: "#c9b8ff" }, { t: "THREE SHOCKS", s: 96, c: "#f5f7fa" }]} /></group> : null}
    {/* the closer: NOT FINANCIAL ADVICE, big and centred; the bull is stepped far
        left and small so nothing covers the board (the reels #1-#4 pattern) */}
    {nK > 0.02 ? <group position={[1.2, 4.35, -9.6]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={10.8} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 104, c: "#ff9a8a" }, { t: "ADVICE", s: 104, c: "#ff9a8a" }]} /></group> : null}
    <Bull p={[-4.85, 0, -3.5]} t={t} pose="shrug" s={0.72} />
  </>);
};

const CUTS = [0, 7.03, 19.86, 28.85, 40.77, 48.11, 56.7];
export const MarketWireV42: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#160a10">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1120" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#160a10" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1120" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#160a10" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1120" trans="ghost">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 7.03 ? "rgba(255,80,60,.07)" : t < 19.86 ? "rgba(120,190,255,.06)" : t < 28.85 ? "rgba(255,80,60,.07)" : t < 40.77 ? "rgba(120,190,255,.06)" : t < 48.11 ? "rgba(255,80,60,.07)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
