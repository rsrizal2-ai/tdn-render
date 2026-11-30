// The Market Wire #9 — "The $3.4 Trillion Merger: SpaceX + Tesla Could Become the Biggest Deal in History":
// SpaceX and Tesla closing in on an all-stock merger that would be the largest
// corporate deal in history, Wall Street Journal reported 30 Nov 2026, citing
// people familiar. SpaceX valued ~$1.8 trillion, Tesla ~$1.6 trillion — combined
// ~$3.4 trillion, dwarfing previous record Vodafone's $183 billion takeover of
// Mannesmann (2000). Special committees from both boards negotiating, aiming for
// agreement by year-end or soon after, though talks could drag on. Structure not
// set: SpaceX could absorb Tesla or both fold into a new holding company; Tesla
// shareholders would likely end up owning SpaceX stock. Deal needs approval from
// holders of more than half of Tesla's 3.95 billion shares. Nothing official yet.
// TALKS ONLY — no agreement announced. Valuations approximate ("roughly/about").
// Host: the channel's cartoon bull mascot (navy suit, sunglasses, gold SF emblem).
// 9:16 720x1280 30fps, 1722 frames (57.3 s voiceover). Production only — parent releases.
// CUTS = [0, 8.75, 18.22, 29.5, 36.04, 43.18, 50.98, 57.3].
// S1 hook / S2 the math / S3 the scale (19x payoff, mid-video) / S4 the talks /
// S5 the structure / S6 the catch / S7 close + NOT FINANCIAL ADVICE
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
/* a rocket: white body, red nose + fins, orange flame */
const Rocket: React.FC<{ p: V3; t: number; s?: number }> = ({ p, t, s = 1 }) => {
  const bob = Math.sin(t * 1.8) * 0.12;
  return (
    <group position={[p[0], p[1] + bob, p[2]]} scale={[s, s, s]}>
      <Cyl p={[0, 1.6, 0]} rt={0.7} rb={0.7} h={3.2} color="#f5f7fa" line={2} />
      <Cyl p={[0, 3.75, 0]} rt={0.08} rb={0.7} h={1.1} color="#e5233a" line={2} />
      <Ball p={[0, 2.2, 0.62]} r={0.28} color="#38b6d9" ink={0.02} />
      <Box p={[-0.75, 0.3, 0]} s={[0.28, 1.1, 0.9]} color="#e5233a" line={2} />
      <Box p={[0.75, 0.3, 0]} s={[0.28, 1.1, 0.9]} color="#e5233a" line={2} />
      <Cyl p={[0, -0.55, 0]} rt={0.5} rb={0.06} h={1.0} color="#ff9a3a" line={0} />
      <Glow p={[0, -1.2, 0.3]} r={1.6} color="#ff9a3a" o={0.4} />
    </group>
  );
};
/* a red electric car: low body, dark cabin, four wheels */
const ECar: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.85, 0]} s={[3.4, 0.85, 1.5]} color="#c22a2a" line={2} />
    <Box p={[-0.2, 1.55, 0]} s={[1.8, 0.7, 1.3]} color="#1d2a44" line={2} />
    <Box p={[1.55, 0.95, 0.78]} s={[0.3, 0.25, 0.06]} color="#ffd36a" line={1} />
    <Cyl p={[-1.05, 0.42, 0.78]} rt={0.38} rb={0.38} h={0.18} color="#14141f" line={1} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[1.05, 0.42, 0.78]} rt={0.38} rb={0.38} h={0.18} color="#14141f" line={1} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[-1.05, 0.42, -0.78]} rt={0.38} rb={0.38} h={0.18} color="#14141f" line={1} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[1.05, 0.42, -0.78]} rt={0.38} rb={0.38} h={0.18} color="#14141f" line={1} rot={[Math.PI / 2, 0, 0]} />
  </group>
);
/* a ballot box for the shareholder vote */
const VoteBox: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 1.1, 0]} s={[3.2, 2.2, 2.2]} color="#2c4a6e" line={2} />
    <Box p={[0, 2.3, 0]} s={[3.5, 0.25, 2.5]} color="#c9a227" line={2} />
    <Box p={[0, 2.42, 0]} s={[1.4, 0.08, 0.3]} color="#101828" line={0} />
    <Box p={[0.7, 2.9, 0.2]} s={[0.9, 1.2, 0.06]} color="#f5f7fa" line={1} rot={[0, 0, 0.12]} />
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

/* =================== S1 0 – 8.75  hook: $3.4 trillion, one man, two companies =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.2, -6], fov: 60 },
  { t: 8.75, pos: [0, 4.2, 16.2], look: [0, 4.2, -6], fov: 58 },
];
const S1 = ({ t }: Ctx) => {
  const bK = seg(t, 0.4, 0.95, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 2.9, 3.45, Easing.out(Easing.back(1.7)));
  const b3K = seg(t, 5.5, 6.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.5, 0.08]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={56} />
    <Box p={[0, 6.2, -12.5]} s={[30, 12.4, 0.4]} color="#16233a" line={0} />
    <Rocket p={[-5.2, 1.2, -7.0]} t={t} s={0.95} />
    <ECar p={[4.6, 0, -6.4]} s={0.95} />
    <Glow p={[-5.2, 4.5, -6.6]} r={3.4} color="#ff9a3a" o={0.25} />
    <Glow p={[4.6, 2.2, -6.0]} r={3.0} color="#e5233a" o={0.2} />
    <Sign p={[0, 17.2, -12]} s={[11.8, 0.95]} text="THE MARKET WIRE" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" />
    {bK > 0.02 ? <group position={[0, 13.4, -10.5]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "$3.4 TRILLION", s: 96, c: "#ff9a8a" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 9.8, -10.4]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "ONE MAN.", s: 72, c: "#ffd36a" }, { t: "TWO COMPANIES.", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {b3K > 0.02 ? <group position={[0, 6.4, -10.2]} scale={[b3K, b3K, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="BIGGEST DEAL IN HISTORY" bg="#0d2f47" fg="#8ae8ff" size={76} frame="#38b6d9" /></group> : null}
    <Bull p={[-0.4, 0, -3.4]} t={t} pose="point" />
    <Plant p={[9.0, 0, -4.5]} />
  </>);
};

/* =================== S2 8.75 – 18.22  the math: $1.8T + $1.6T =================== */
const K2: Key[] = [
  { t: 8.75, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 18.22, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S2 = ({ t }: Ctx) => {
  const sK = seg(t, 13.0, 13.55, Easing.out(Easing.back(1.7)));
  const tK = seg(t, 16.3, 16.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[12.9, 0.09]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    <Rocket p={[-5.6, 1.2, -7.2]} t={t} s={0.8} />
    <ECar p={[4.6, 0, -6.6]} s={0.8} />
    <Sign p={[0, 17.2, -12]} s={[11.8, 0.95]} text="WALL STREET JOURNAL — 30 NOV" bg="#101828" fg="#ffd36a" size={72} frame="#c9a227" />
    {sK > 0.02 ? <group position={[-4.4, 12.4, -10.5]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={8.0} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "SPACEX", s: 64, c: "#8ae8ff" }, { t: "~$1.8 TRILLION", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {tK > 0.02 ? <group position={[4.4, 12.4, -10.5]} scale={[tK, tK, 1]}><Board p={[0, 0, 0]} w={8.0} bg="#2a0f14" frame="#e5233a" lines={[{ t: "TESLA", s: 64, c: "#ff9a8a" }, { t: "~$1.6 TRILLION", s: 56, c: "#f5f7fa" }]} /></group> : null}
    <Bull p={[-0.4, 0, -3.4]} t={t} pose="point" />
    <Plant p={[9.0, 0, -4.5]} />
  </>);
};

/* =================== S3 18.22 – 29.5  the scale: $183B vs $3.4T, 19x =================== */
const K3: Key[] = [
  { t: 18.22, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 29.5, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S3 = ({ t }: Ctx) => {
  const tK = seg(t, 18.6, 19.15, Easing.out(Easing.back(1.7)));
  const vK = seg(t, 21.5, 22.05, Easing.out(Easing.back(1.7)));
  const xK = seg(t, 28.0, 28.55, Easing.out(Easing.back(2.2)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[21.5, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2e2114" line={0} />
    {/* the old record vs the new one: a short blue bar, a towering gold bar */}
    <Box p={[-3.9, 0.7, -5.4]} s={[2.2, 1.4, 1.0]} color="#2f6fb2" line={2} />
    <Box p={[4.2, 3.9, -5.4]} s={[2.6, 7.8, 1.0]} color="#c9a227" line={2} />
    <Box p={[0, 0.12, -5.0]} s={[11.0, 0.24, 0.7]} color="#8a7bff" line={1} />
    <Sign p={[-3.9, 2.6, -5.0]} s={[4.6, 0.85]} text="VODAFONE 2000" bg="#0d2f47" fg="#8ae8ff" size={72} frame="#38b6d9" />
    <Sign p={[4.2, 8.6, -5.0]} s={[4.8, 0.85]} text="SPACEX + TESLA" bg="#1d1608" fg="#ffd36a" size={68} frame="#c9a227" />
    {tK > 0.02 ? <group position={[0, 13.6, -10.5]} scale={[tK, tK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "TOGETHER: $3.4 TRILLION", s: 62, c: "#ffd36a" }]} /></group> : null}
    {vK > 0.02 ? <group position={[0, 10.4, -10.4]} scale={[vK, vK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "BIGGEST EVER: $183 BILLION", s: 56, c: "#8ae8ff" }]} /></group> : null}
    {xK > 0.02 ? <group position={[0, 6.6, -10.2]} scale={[xK, xK, 1]}><Board p={[0, 0, 0]} w={10.6} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "NEARLY 19× BIGGER", s: 80, c: "#8affc1" }]} /></group> : null}
    <Bull p={[-0.4, 0, -3.2]} t={t} pose="down" s={0.8} />
  </>);
};

/* =================== S4 29.5 – 36.04  the talks: committees, year-end aim =================== */
const K4: Key[] = [
  { t: 29.5, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 36.04, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S4 = ({ t }: Ctx) => {
  const cK = seg(t, 30.0, 30.55, Easing.out(Easing.back(1.7)));
  const aK = seg(t, 32.5, 33.05, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 35.0, 35.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[32.5, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#1d1426" b="#150e1d" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#241430" line={0} />
    {cK > 0.02 ? <group position={[-4.3, 10.0, -10.5]} scale={[cK, cK, 1]}><CalBoard p={[0, 0, 0]} w={5.6} top="DECEMBER" day="2026" label="DEAL TARGET" col="#8a7bff" /></group> : null}
    {aK > 0.02 ? <group position={[3.4, 10.6, -10.5]} scale={[aK, aK, 1]}><Board p={[0, 0, 0]} w={9.0} bg="#101828" frame="#c9a227" lines={[{ t: "COMMITTEES", s: 64, c: "#8ae8ff" }, { t: "NEGOTIATING", s: 64, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 6.6, -10.2]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="STRUCTURE NOT SET" bg="#2a0f14" fg="#ff9a8a" size={80} frame="#e5233a" /></group> : null}
    <Bull p={[-0.4, 0, -3.4]} t={t} pose="point" />
    <Plant p={[9.0, 0, -4.5]} />
  </>);
};

/* =================== S5 36.04 – 43.18  the structure: absorb or holding company =================== */
const K5: Key[] = [
  { t: 36.04, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 43.18, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S5 = ({ t }: Ctx) => {
  const aK = seg(t, 36.5, 37.05, Easing.out(Easing.back(1.7)));
  const hK = seg(t, 38.5, 39.05, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 41.0, 41.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[38.5, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {/* two paths into one: rocket + car above, one gold box below */}
    <Rocket p={[-4.8, 4.6, -7.0]} t={t} s={0.55} />
    <ECar p={[4.4, 5.4, -6.6]} s={0.55} />
    <Box p={[0, 1.6, -6.0]} s={[5.4, 2.2, 1.6]} color="#c9a227" line={3} />
    <Sign p={[0, 1.6, -5.0]} s={[5.0, 0.9]} text="ONE COMPANY?" bg="#1d1608" fg="#ffd36a" size={76} frame="#c9a227" />
    {aK > 0.02 ? <group position={[0, 13.6, -10.5]} scale={[aK, aK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "SPACEX ABSORBS TESLA?", s: 60, c: "#8ae8ff" }]} /></group> : null}
    {hK > 0.02 ? <group position={[0, 10.4, -10.4]} scale={[hK, hK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "OR ONE NEW HOLDING COMPANY", s: 52, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 7.2, -10.2]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "TESLA HOLDERS GET", s: 60, c: "#8affc1" }, { t: "SPACEX STOCK", s: 64, c: "#f5f7fa" }]} /></group> : null}
    <Bull p={[4.6, 0, -3.3]} t={t} pose="shrug" s={0.8} />
  </>);
};

/* =================== S6 43.18 – 50.98  the catch: nothing signed, shareholders vote =================== */
const K6: Key[] = [
  { t: 43.18, pos: [0, 4.4, 17.6], look: [0, 4.2, -6], fov: 60 },
  { t: 50.98, pos: [0, 4.2, 15.6], look: [0, 4.2, -6], fov: 57 },
];
const S6 = ({ t }: Ctx) => {
  const nK = seg(t, 43.6, 44.15, Easing.out(Easing.back(1.7)));
  const hK = seg(t, 46.0, 46.55, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 48.0, 48.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[46.0, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2e2114" line={0} />
    <VoteBox p={[-4.6, 0, -5.0]} />
    <Bull p={[4.6, 0, -3.3]} t={t} pose="down" s={0.8} />
    <Plant p={[9.0, 0, -4.5]} />
    {nK > 0.02 ? <group position={[0, 13.6, -10.5]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOTHING IS SIGNED", s: 68, c: "#ff9a8a" }]} /></group> : null}
    {hK > 0.02 ? <group position={[0, 10.4, -10.4]} scale={[hK, hK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "HOLDERS MUST APPROVE", s: 60, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 7.2, -10.2]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "3.95 BILLION SHARES", s: 64, c: "#8ae8ff" }]} /></group> : null}
  </>);
};

/* =================== S7 50.98 – 57.3  close + NOT FINANCIAL ADVICE =================== */
const K7: Key[] = [
  { t: 50.98, pos: [0, 4.4, 17.6], look: [0, 4.2, -6], fov: 60 },
  { t: 57.3, pos: [0, 4.2, 15.6], look: [0, 4.2, -6], fov: 57 },
];
const S7 = ({ t }: Ctx) => {
  const vK = seg(t, 51.5, 52.05, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 54.0, 54.55, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 55.5, 56.0, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[55.5, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {vK > 0.02 ? <group position={[0.4, 11.4, -10.5]} scale={[vK, vK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "ONE VOTE AWAY", s: 72, c: "#ffd36a" }, { t: "FROM HISTORY", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {bK > 0.02 ? <group position={[-4.5, 7.0, -10.4]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[6.2, 0.9]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={92} frame="#c9a227" /></group> : null}
    {/* the closer: NOT FINANCIAL ADVICE, big and centred; the bull is stepped far
        left and small so nothing covers the board (the reels #1-#8 pattern) */}
    {nK > 0.02 ? <group position={[1.2, 4.35, -9.6]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={10.8} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 104, c: "#ff9a8a" }, { t: "ADVICE", s: 104, c: "#ff9a8a" }]} /></group> : null}
    <Bull p={[-4.85, 0, -3.5]} t={t} pose="shrug" s={0.72} />
  </>);
};

const CUTS = [0, 8.75, 18.22, 29.5, 36.04, 43.18, 50.98, 57.3];
export const MarketWireV9: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1120">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1120" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#160a10" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#12081f" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#241a12" trans="ghost">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1120" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a1120" trans="whip">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 8.75 ? "rgba(255,150,60,.06)" : t < 18.22 ? "rgba(120,190,255,.06)" : t < 29.5 ? "rgba(255,200,110,.06)" : t < 36.04 ? "rgba(150,90,255,.06)" : t < 43.18 ? "rgba(255,200,110,.06)" : t < 50.98 ? "rgba(255,80,60,.06)" : "rgba(255,200,110,.06)"} />
      {/* S1 chip: data basis */}
      {t > 0.4 && t < 2.3 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 360, textAlign: "center" }}>
          <span style={{ display: "inline-block", background: "rgba(10,16,30,.88)", color: "#ffd36a", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 38, padding: "16px 30px", borderRadius: 18 }}>
            30 NOV 2026 · WALL STREET JOURNAL
          </span>
        </div>
      ) : null}
      <Captions />
    </AbsoluteFill>
  );
};
