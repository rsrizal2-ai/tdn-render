// The Market Wire #40 — "21 Breaches in One Month":
// Hong Kong recorded 21 named data breaches in November 2026 alone
// (PTS Consulting tracker, updated 5 Dec). Biggest: URBTIX ticketing,
// about 1.3 million users. OneDegree insurer: about 110,000 people,
// HKID copies and photos taken; 429 complaints + 114 inquiries to the
// Privacy Commissioner. Construction Industry Council app: about 500,000
// workers. Fresh 5 Dec: HKICPA, about 110,000 members and students.
// Police + Privacy Commissioner, 27 Nov: 30 AI-assisted cyber incidents
// handled since October (14 ransomware, 11 API exploits, 5 phishing).
// Breach notifications to the Commissioner: 339 in 2026 as of 29 Nov,
// up 51% year-on-year (225 in the same period of 2025). Government
// answered 30 Nov with 18 measures. The payoff, mid-video: a password
// can be reset in minutes, an ID number lasts a lifetime.
// Host: the channel's cartoon bull mascot (navy suit, sunglasses, gold SF
// emblem) — same as reels #1-#20.
// Sources: PTS Consulting tracker (21 Nov breaches, URBTIX 1.3M, CIC
// 500k, 339 notifications +51%, HKCPA 110k); NGlobe News 2 Dec (OneDegree
// 429 complaints + 114 inquiries, 110k, URBTIX 1.3M, 339 +51%);
// Dim Sum Daily 2 Dec (CIC 500k, OneDegree HKID copies/photos, Quality
// HealthCare 300k); Winzheng / ChinaTechNews / CLB (30 AI incidents,
// 14 ransomware / 11 API / 5 phishing, disclosed 27 Nov); HKICPA own
// notice 5 Dec (110k members/students, ID numbers). Verified 6 Dec 2026.
// 9:16 720x1280 30fps, 1726 frames (57.45 s voiceover). Production only — parent releases.
// CUTS = [0, 8.76, 25.75, 34.98, 50.86, 57.45].
// S1 hook / S2 the biggest hits / S3 the payoff: ID numbers last a lifetime /
// S4 the wave goes on + police: 30 AI-assisted attacks /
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

/* =================== S1 0 – 8.76  hook: 21 breaches, one month, one city =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.2, -6], fov: 60 },
  { t: 8.76, pos: [0, 4.2, 16.2], look: [0, 4.2, -6], fov: 58 },
];
const S1 = ({ t }: Ctx) => {
  const bK = seg(t, 0.3, 0.85, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 1.62, 2.17, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 2.67, 3.22, Easing.out(Easing.back(1.7)));
  const wK = seg(t, 4.55, 5.1, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={56} />
    <Box p={[0, 6.2, -12.5]} s={[30, 12.4, 0.4]} color="#2c1218" line={0} />
    <Sign p={[0, 17.2, -12]} s={[11.8, 0.95]} text="THE MARKET WIRE — DECEMBER" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" />
    {bK > 0.02 && t < 1.62 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#2a0f14" frame="#e5233a" lines={[{ t: "21 BREACHES", s: 120, c: "#ff9a8a" }]} /></group> : null}
    {sK > 0.02 && t < 2.67 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#101828" frame="#c9a227" lines={[{ t: "IN ONE MONTH", s: 104, c: "#ffd36a" }]} /></group> : null}
    {s2K > 0.02 && t < 4.55 ? <group position={[0, 12.4, -10.6]} scale={[s2K, s2K, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#2a0f14" frame="#e5233a" lines={[{ t: "IN ONE CITY", s: 104, c: "#ff9a8a" }]} /></group> : null}
    {wK > 0.02 ? <group position={[0, 7.6, -10.5]} scale={[wK, wK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.9]} text="HONG KONG'S WORST LEAK WAVE" bg="#2a0f14" fg="#ff9a8a" size={58} frame="#e5233a" /></group> : null}
    <Glow p={[0, 10, -11]} r={7} color="#e5233a" o={0.12} />
    <Bull p={[-4.55, 0, -3.6]} t={t} pose="point" />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S2 8.76 – 25.75  the biggest hits: URBTIX 1.3M, OneDegree 110k =================== */
const K2: Key[] = [
  { t: 8.76, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 25.75, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S2 = ({ t }: Ctx) => {
  const bK = seg(t, 9.88, 10.43, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 16.97, 17.52, Easing.out(Easing.back(1.7)));
  const fK = seg(t, 23.26, 23.81, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[9.88, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {bK > 0.02 && t < 16.97 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "URBTIX", s: 120, c: "#ff9a8a" }, { t: "1.3 MILLION USERS", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 23.26 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "ONEDEGREE", s: 104, c: "#ffd36a" }, { t: "110,000 CUSTOMERS", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {fK > 0.02 ? <group position={[0, 7.6, -10.5]} scale={[fK, fK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.9]} text="429 COMPLAINTS ALREADY" bg="#101828" fg="#8ae8ff" size={62} frame="#38b6d9" /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
    <Plant p={[-6.6, 0, -4.5]} />
  </>);
};

/* =================== S3 25.75 – 34.98  the payoff: a password resets, an ID lasts a lifetime =================== */
const K3: Key[] = [
  { t: 25.75, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 34.98, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S3 = ({ t }: Ctx) => {
  const bK = seg(t, 27.51, 28.06, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 29.98, 30.53, Easing.out(Easing.back(1.7)));
  const fK = seg(t, 32.07, 32.62, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[27.51, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2c1218" line={0} />
    {bK > 0.02 && t < 29.98 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#8a7bff" lines={[{ t: "A PASSWORD", s: 96, c: "#c9b8ff" }, { t: "RESET IN MINUTES", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 32.07 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "AN ID NUMBER", s: 96, c: "#ff9a8a" }, { t: "LASTS A LIFETIME", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {fK > 0.02 ? <group position={[0, 7.6, -10.5]} scale={[fK, fK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.9]} text="USEFUL TO CRIMINALS FOREVER" bg="#2a0f14" fg="#ff9a8a" size={58} frame="#e5233a" /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
  </>);
};

/* =================== S4 34.98 – 50.86  the wave goes on: workers, accountants, 30 AI attacks =================== */
const K4: Key[] = [
  { t: 34.98, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 50.86, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S4 = ({ t }: Ctx) => {
  const bK = seg(t, 35.88, 36.43, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 39.92, 40.47, Easing.out(Easing.back(1.7)));
  const tK = seg(t, 43.53, 44.08, Easing.out(Easing.back(1.7)));
  const gK = seg(t, 46.65, 47.2, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[35.88, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {bK > 0.02 && t < 39.92 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "HALF A MILLION", s: 96, c: "#ffd36a" }, { t: "CONSTRUCTION WORKERS", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 43.53 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "ACCOUNTANTS", s: 104, c: "#ff9a8a" }, { t: "110,000 MORE", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {tK > 0.02 && t < 46.65 ? <group position={[0, 12.4, -10.6]} scale={[tK, tK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#8a7bff" lines={[{ t: "30 AI-ASSISTED", s: 96, c: "#c9b8ff" }, { t: "ATTACKS", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {gK > 0.02 ? <group position={[0, 7.6, -10.5]} scale={[gK, gK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.9]} text={"14 RANSOMWARE\n11 API · 5 PHISHING"} bg="#2a0f14" fg="#ff9a8a" size={76} frame="#e5233a" /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
    <Plant p={[-6.6, 0, -4.5]} />
  </>);
};

/* =================== S5 50.86 – 57.45  the question + NOT FINANCIAL ADVICE =================== */
const K5: Key[] = [
  { t: 50.86, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 57.45, pos: [0, 4.2, 15.6], look: [0, 4.3, -6], fov: 57 },
];
const S5 = ({ t }: Ctx) => {
  const bK = seg(t, 51.9, 52.45, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 53.25, 53.8, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 54.69, 55.24, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 56.0, 56.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[56.0, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {bK > 0.02 && t < 54.69 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#101828" frame="#c9a227" lines={[{ t: "18 NEW MEASURES", s: 96, c: "#ffd36a" }, { t: "FROM THE GOVERNMENT", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[-4.5, 7.0, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[6.2, 0.9]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={92} frame="#c9a227" /></group> : null}
    {qK > 0.02 && t < 56.0 ? <group position={[0, 12.4, -10.6]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#101828" frame="#8a7bff" lines={[{ t: "IS YOUR DATA", s: 96, c: "#c9b8ff" }, { t: "ALREADY OUT THERE?", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {/* the closer: NOT FINANCIAL ADVICE, big and centred; the bull is stepped far
        left and small so nothing covers the board (the reels #1-#4 pattern) */}
    {nK > 0.02 ? <group position={[1.2, 4.35, -9.6]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={10.8} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 104, c: "#ff9a8a" }, { t: "ADVICE", s: 104, c: "#ff9a8a" }]} /></group> : null}
    <Bull p={[-4.85, 0, -3.5]} t={t} pose="shrug" s={0.72} />
  </>);
};

const CUTS = [0, 8.76, 25.75, 34.98, 50.86, 57.45];
export const MarketWireV40: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#160a10">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1120" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#160a10" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1120" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 8.76 ? "rgba(255,80,60,.07)" : t < 25.75 ? "rgba(120,190,255,.06)" : t < 34.98 ? "rgba(255,80,60,.07)" : t < 50.86 ? "rgba(120,190,255,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
