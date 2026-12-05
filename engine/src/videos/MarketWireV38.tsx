// The Market Wire #38 — "$1.5 Trillion. The Biggest Military Budget Ever.":
// Trump pushes his $1.5 trillion FY2027 defense budget at the Reagan
// National Defense Forum (Fri 4 Dec 2026) — the largest in US history in
// dollar terms. $1.15T regular base funding + $350B for the defense
// industrial base, ~42% more than FY26; funds the Golden Dome shield, a
// Golden Fleet with a new Trump-class battleship, and a troop pay raise.
// The twist: Trump claims China spends "over $4 trillion" on its military;
// China's official 2026 budget is ~$277 billion. Democrats, who won both
// houses on 3 Nov, say they will block it; Politico (29 Oct) reported the
// Pentagon is quietly planning for a ~$400B cut (fallback ~$1.1T). Twenty
// top military leaders signed a letter (3 Dec, the "80 Star Letter")
// urging Congress to fund it in full. No price prediction, no financial
// advice beyond the closing board. Same Reagan Forum speech as the tariffs
// story (FB #37) — different topic, different numbers; no tariff figures
// used here. The "$4 trillion" line is Trump's CLAIM, never stated as fact.
// Host: the channel's cartoon bull mascot (navy suit, sunglasses, gold SF
// emblem) — same as reels #1-#20.
// Sources: Military.com (4 Dec: $1.5T push, $1.15T+$350B, Jan 7 floated,
// OMB Apr 3, House ~$1.15T NDAA +28% from $900.6B, Dems to reject, China
// official ~$277B); Reuters via Devdiscourse (5 Dec: first sitting
// president at the forum, largest in dollar terms, behind Reagan as %
// GDP); Fox News (4 Dec: 20 leaders, letter dated 3 Dec, ~42% increase);
// Politico 29 Oct via Yahoo Finance + others (~$400B cut, ~$1.1T
// fallback); WSJ + The Times (Golden Dome / Golden Fleet / Trump-class
// battleship in the request). Verified 6 Dec 2026.
// 9:16 720x1280 30fps, 1632 frames (54.33 s voiceover). Production only — parent releases.
// CUTS = [0, 6.92, 30.08, 39.19, 50.13, 54.33].
// S1 hook / S2 the plan: Forum + split + what it funds /
// S3 the twist: China claim vs official budget /
// S4 the fight: Democrats block, Pentagon cut plan, generals' letter /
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

/* =================== S1 0 – 6.92  hook: $1.5 trillion, biggest ever, cannot be cut =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.2, -6], fov: 60 },
  { t: 6.92, pos: [0, 4.2, 16.2], look: [0, 4.2, -6], fov: 58 },
];
const S1 = ({ t }: Ctx) => {
  const bK = seg(t, 0.3, 0.85, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 2.3, 2.85, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 5.15, 5.7, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={56} />
    <Box p={[0, 6.2, -12.5]} s={[30, 12.4, 0.4]} color="#2c1218" line={0} />
    <Sign p={[0, 17.2, -12]} s={[11.8, 0.95]} text="THE MARKET WIRE — DECEMBER" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" />
    {bK > 0.02 && t < 2.3 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#2a0f14" frame="#e5233a" lines={[{ t: "$1.5 TRILLION", s: 104, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 && t < 5.15 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#101828" frame="#c9a227" lines={[{ t: "BIGGEST IN", s: 96, c: "#ffd36a" }, { t: "AMERICAN HISTORY", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 ? <group position={[0, 12.4, -10.6]} scale={[s2K, s2K, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#2a0f14" frame="#e5233a" lines={[{ t: "IT CANNOT", s: 96, c: "#ff9a8a" }, { t: "BE CUT", s: 96, c: "#ff9a8a" }]} /></group> : null}
    <Glow p={[0, 10, -11]} r={7} color="#e5233a" o={0.12} />
    <Bull p={[-4.55, 0, -3.6]} t={t} pose="point" />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S2 6.92 – 30.08  the plan: Reagan Forum, the split, what it funds =================== */
const K2: Key[] = [
  { t: 6.92, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 30.08, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S2 = ({ t }: Ctx) => {
  const bK = seg(t, 7.0, 7.55, Easing.out(Easing.back(1.7)));
  const fK = seg(t, 10.05, 10.6, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 14.39, 14.94, Easing.out(Easing.back(1.7)));
  const tK = seg(t, 18.31, 18.86, Easing.out(Easing.back(1.7)));
  const pK = seg(t, 21.74, 22.29, Easing.out(Easing.back(1.7)));
  const gK = seg(t, 23.87, 24.42, Easing.out(Easing.back(1.7)));
  const hK = seg(t, 28.09, 28.64, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[7.0, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {bK > 0.02 && t < 10.05 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#8a7bff" lines={[{ t: "FIRST SITTING", s: 84, c: "#c9b8ff" }, { t: "PRESIDENT", s: 96, c: "#f5f7fa" }]} /></group> : null}
    {fK > 0.02 && t < 14.39 ? <group position={[0, 7.6, -10.5]} scale={[fK, fK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.9]} text="REAGAN DEFENSE FORUM" bg="#101828" fg="#8ae8ff" size={72} frame="#38b6d9" /></group> : null}
    {sK > 0.02 && t < 18.31 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "$1.15 TRILLION", s: 96, c: "#ffd36a" }, { t: "REGULAR FUNDING", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {tK > 0.02 && t < 21.74 ? <group position={[0, 12.4, -10.6]} scale={[tK, tK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "+ $350 BILLION", s: 96, c: "#ffd36a" }, { t: "WEAPONS FACTORIES", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {pK > 0.02 && t < 23.87 ? <group position={[0, 7.6, -10.5]} scale={[pK, pK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.9]} text="42% MORE THAN THIS YEAR" bg="#101828" fg="#8ae8ff" size={64} frame="#38b6d9" /></group> : null}
    {gK > 0.02 && t < 28.09 ? <group position={[0, 12.4, -10.6]} scale={[gK, gK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "GOLDEN DOME", s: 84, c: "#8affc1" }, { t: "GOLDEN FLEET", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {hK > 0.02 ? <group position={[0, 7.6, -10.5]} scale={[hK, hK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.9]} text="TRUMP-CLASS BATTLESHIP" bg="#0d2f1a" fg="#8affc1" size={62} frame="#2fd46a" /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="point" s={0.8} />
    <Plant p={[-6.6, 0, -4.5]} />
  </>);
};

/* =================== S3 30.08 – 39.19  the twist: China claim vs official budget =================== */
const K3: Key[] = [
  { t: 30.08, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 39.19, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S3 = ({ t }: Ctx) => {
  const sK = seg(t, 30.08, 30.63, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 31.4, 31.95, Easing.out(Easing.back(1.7)));
  const oK = seg(t, 35.67, 36.22, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[30.08, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2c1218" line={0} />
    {sK > 0.02 && t < 31.4 ? <group position={[0, 15.3, -10.7]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 1.5]} text={"BUT HERE IS\nTHE TWIST"} bg="#2a0f14" fg="#ff9a8a" size={92} frame="#e5233a" /></group> : null}
    {cK > 0.02 && t < 35.67 ? <group position={[0, 12.4, -10.6]} scale={[cK, cK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "TRUMP CLAIMS", s: 64, c: "#ffd36a" }, { t: "CHINA: $4 TRILLION", s: 84, c: "#ff9a8a" }]} /></group> : null}
    {oK > 0.02 ? <group position={[0, 12.4, -10.6]} scale={[oK, oK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "OFFICIAL BUDGET", s: 64, c: "#8affc1" }, { t: "$277 BILLION", s: 110, c: "#f5f7fa" }]} /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
  </>);
};

/* =================== S4 39.19 – 50.13  the fight: Democrats block, Pentagon cut plan, generals' letter =================== */
const K4: Key[] = [
  { t: 39.19, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 50.13, pos: [0, 4.2, 15.6], look: [0, 4.2, -6], fov: 58 },
];
const S4 = ({ t }: Ctx) => {
  const bK = seg(t, 39.19, 39.74, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 42.71, 43.26, Easing.out(Easing.back(1.7)));
  const gK = seg(t, 46.55, 47.1, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[39.19, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#0f1e14" b="#0b1710" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#12291a" line={0} />
    {bK > 0.02 && t < 42.71 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "DEMOCRATS SAY", s: 76, c: "#ff9a8a" }, { t: "THEY WILL BLOCK IT", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 46.55 ? <group position={[0, 15.3, -10.7]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 1.5]} text={"PENTAGON PLANS\nA $400 BILLION CUT"} bg="#2a0f14" fg="#ff9a8a" size={88} frame="#e5233a" /></group> : null}
    {gK > 0.02 ? <group position={[0, 12.4, -10.6]} scale={[gK, gK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "20 TOP GENERALS", s: 96, c: "#ffd36a" }, { t: "BEG CONGRESS", s: 76, c: "#f5f7fa" }]} /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
    <Plant p={[-6.6, 0, -4.5]} />
  </>);
};

/* =================== S5 50.13 – 54.33  the question + NOT FINANCIAL ADVICE =================== */
const K5: Key[] = [
  { t: 50.13, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 54.33, pos: [0, 4.2, 15.6], look: [0, 4.3, -6], fov: 57 },
];
const S5 = ({ t }: Ctx) => {
  const bK = seg(t, 50.13, 50.68, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 50.5, 51.05, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 53.02, 53.57, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[53.02, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {bK > 0.02 && t < 53.02 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#101828" frame="#c9a227" lines={[{ t: "SURVIVE OR", s: 96, c: "#ffd36a" }, { t: "DIE IN CONGRESS?", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[-4.5, 7.0, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[6.2, 0.9]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={92} frame="#c9a227" /></group> : null}
    {/* the closer: NOT FINANCIAL ADVICE, big and centred; the bull is stepped far
        left and small so nothing covers the board (the reels #1-#4 pattern) */}
    {nK > 0.02 ? <group position={[1.2, 4.35, -9.6]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={10.8} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 104, c: "#ff9a8a" }, { t: "ADVICE", s: 104, c: "#ff9a8a" }]} /></group> : null}
    <Bull p={[-4.85, 0, -3.5]} t={t} pose="shrug" s={0.72} />
  </>);
};

const CUTS = [0, 6.92, 30.08, 39.19, 50.13, 54.33];
export const MarketWireV38: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#160a10">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1120" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#160a10" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0b1710" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 6.92 ? "rgba(255,80,60,.07)" : t < 30.08 ? "rgba(120,190,255,.06)" : t < 39.19 ? "rgba(255,80,60,.07)" : t < 50.13 ? "rgba(120,255,150,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
