// The Market Wire #29 — "Nvidia Down 8% as Its 10-Q Slips a Second Time":
// Nvidia fell ~8% on Fri 4 Dec 2026 after Semafor reported, citing sources,
// it was expected to miss its 10-Q filing deadline a second time (Nvidia had
// not confirmed). Earnings 17 Nov 2026: $115.8B revenue, +103%; the 10-Q never
// came, breaking five straight quarters of same-day filing, despite CFO Colette
// Kress saying earlier in the week it was nearly complete / on track. The 10-Q
// carries the risk factors and legal proceedings the earnings release does not.
// CEO Jensen Huang testified Thu 3 Dec before the Senate Banking Committee
// (chip smuggling to China; conceded advanced chips have likely been smuggled).
// D.A. Davidson's Gil Luria: delay most likely added disclosure; the concern is
// a possible restatement. Stock down ~40% in three months. No price prediction;
// closes with NOT FINANCIAL ADVICE. Host: the channel's cartoon bull.
// Sources: Barron's, WSJ live coverage, The Inference, Reuters via MSN, Motley
// Fool, Barchart, Seeking Alpha/TradingView, NY Post, Coinpaper. Verified 5 Dec 2026.
// 9:16 720x1280 30fps, 1675 frames (55.75 s voiceover). Production only.
// CUTS = [0, 8.09, 26.83, 37.51, 46.33, 55.75].
// S1 hook -8% + second missed deadline / S2 the filing that never came: $115.8B,
// no 10-Q, five-quarter streak broken, "on track" / S3 the hearing hangover:
// Senate testimony, smuggled chips / S4 MID PAYOFF: not pricing the earnings,
// pricing what the late filing might say / S5 closing + NFA board (bull stepped
// far aside, board clear — the reels #1-#4 pattern).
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

/* ---------- scene wrapper (same pattern as MarketWireV16/V22) ---------- */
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

/* ---------- shared boards (same pattern as MarketWireV16/V22) ---------- */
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

/* a stack of gold bitcoin coins */
const CoinStack: React.FC<{ p: V3; n?: number }> = ({ p, n = 3 }) => (
  <group position={p}>
    {Array.from({ length: n }).map((_, i) => (
      <Cyl key={i} p={[0, 0.35 + i * 0.62, 0]} rt={1.05} rb={1.05} h={0.6} color="#c9a227" line={2} />
    ))}
    <Cyl p={[0, 0.35 + n * 0.62, 0]} rt={0.95} rb={0.95} h={0.5} color="#ffd36a" line={2} />
  </group>
);


/* a GPU chip: dark green body, gold pins, gold die */
const Chip: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 0.35, 0]} s={[2.6, 0.7, 2.6]} color="#14532d" line={2} />
    <Box p={[0, 0.85, 0]} s={[1.5, 0.35, 1.5]} color="#c9a227" line={1} />
    <Box p={[-1.45, 0.35, 0]} s={[0.35, 0.3, 2.2]} color="#c9a227" line={1} />
    <Box p={[1.45, 0.35, 0]} s={[0.35, 0.3, 2.2]} color="#c9a227" line={1} />
  </group>
);

/* a stack of paper sheets: the filing, still unwritten */
const PaperStack: React.FC<{ p: V3; n?: number }> = ({ p, n = 3 }) => (
  <group position={p}>
    {Array.from({ length: n }).map((_, i) => (
      <Box key={i} p={[0, 0.18 + i * 0.36, 0]} s={[2.4, 0.32, 1.7]} color="#e8e4d8" line={1} />
    ))}
    <Box p={[0, 0.18 + n * 0.36, 0]} s={[2.4, 0.32, 1.7]} color="#c9a227" line={1} />
  </group>
);

/* =================== S1 0 – 8.09  hook: Nvidia down 8%, second missed 10-Q deadline =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.2, -6], fov: 60 },
  { t: 8.09, pos: [0, 4.2, 16.2], look: [0, 4.2, -6], fov: 58 },
];
const S1 = ({ t }: Ctx) => {
  const bK = seg(t, 0.3, 0.85, Easing.out(Easing.back(1.7)));
  const tK = seg(t, 2.9, 3.45, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 5.6, 6.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={56} />
    <Box p={[0, 6.2, -12.5]} s={[30, 12.4, 0.4]} color="#2e2114" line={0} />
    <Sign p={[0, 17.2, -12]} s={[11.8, 0.95]} text="THE MARKET WIRE — DECEMBER" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" />
    {/* a chip on the left, a big red down arrow on the right */}
    <Chip p={[-5.4, 0, -6.5]} />
    <group position={[5.4, 2.2, -6.2]}>
      <Box p={[0, 0.9, 0]} s={[0.9, 3.4, 0.5]} color="#e5233a" line={2} />
      <Box p={[0, -1.2, 0]} s={[2.6, 1.6, 0.5]} color="#e5233a" line={2} rot={[0, 0, Math.PI]} />
    </group>
    {bK > 0.02 && t < 2.79 ? <group position={[0, 12.4, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "-8%", s: 110, c: "#ff9a8a" }, { t: "IN ONE DAY", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {tK > 0.02 && t < 5.6 ? <group position={[0, 11.6, -10.6]} scale={[tK, tK, 1]}><Tile p={[0, 0, 0]} w={4.6} label="NVIDIA" value="$138" pct="-8.0%" up={false} /></group> : null}
    {dK > 0.02 ? <group position={[0, 12.2, -10.6]} scale={[dK, dK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "SECOND MISSED", s: 76, c: "#ff9a8a" }, { t: "10-Q DEADLINE", s: 72, c: "#f5f7fa" }]} /></group> : null}
    <Glow p={[0, 10, -11]} r={7} color="#e5233a" o={0.12} />
    <Bull p={[-4.55, 0, -3.6]} t={t} pose="point" />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S2 8.09 – 26.83  the filing that never came =================== */
const K2: Key[] = [
  { t: 8.09, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 26.83, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S2 = ({ t }: Ctx) => {
  const bK = seg(t, 8.4, 8.95, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 16.0, 16.55, Easing.out(Easing.back(1.7)));
  const fK = seg(t, 18.0, 18.55, Easing.out(Easing.back(1.7)));
  const zK = seg(t, 21.7, 22.25, Easing.out(Easing.back(1.7)));
  const oK = seg(t, 23.0, 23.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[8.2, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#0d1b2e" b="#0a1424" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#12263f" line={0} />
    {/* stacks of paper: the filing, in triplicate, still unwritten */}
    <PaperStack p={[-5.6, 0, -6.2]} n={3} />
    <PaperStack p={[5.6, 0, -6.2]} n={3} />
    {bK > 0.02 && t < 15.91 ? <group position={[0, 12.2, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "$115.8 BILLION", s: 88, c: "#ffd36a" }, { t: "DOUBLE LAST YEAR", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {nK > 0.02 && t < 17.82 ? <group position={[0, 7.5, -10.5]} scale={[nK, nK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 1.8]} text="BUT THE TEN Q NEVER CAME" bg="#2a0f14" fg="#ff9a8a" size={130} frame="#e5233a" /></group> : null}
    {fK > 0.02 && t < 21.55 ? <group position={[0, 12.2, -10.6]} scale={[fK, fK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "FIVE STRAIGHT QUARTERS", s: 64, c: "#ffd36a" }, { t: "SAME-DAY FILING", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {zK > 0.02 && t < 23.0 ? <group position={[0, 7.5, -10.5]} scale={[zK, zK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 1.8]} text="THIS TIME: NOTHING" bg="#101828" fg="#ffd36a" size={130} frame="#c9a227" /></group> : null}
    {oK > 0.02 ? <group position={[0, 12.2, -10.6]} scale={[oK, oK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "NEARLY COMPLETE", s: 72, c: "#ffd36a" }, { t: "ON TRACK", s: 92, c: "#f5f7fa" }]} /></group> : null}
    <Bull p={[4.5, 0, -3.4]} t={t} pose="down" s={0.8} />
    <Plant p={[-6.6, 0, -4.5]} />
  </>);
};

/* =================== S3 26.83 – 37.51  the hearing hangover =================== */
const K3: Key[] = [
  { t: 26.83, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 37.51, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S3 = ({ t }: Ctx) => {
  const hK = seg(t, 27.9, 28.45, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 32.9, 33.45, Easing.out(Easing.back(1.7)));
  const mK = seg(t, 34.5, 35.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[27.0, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2e2114" line={0} />
    {/* a hearing desk with a microphone */}
    <group position={[0, 0, -6.4]}>
      <Box p={[0, 1.2, 0]} s={[10, 2.4, 1.2]} color="#4a3220" line={2} />
      <Box p={[0, 2.6, 0]} s={[10.4, 0.3, 1.5]} color="#2e2114" line={1} />
    </group>
    <Cyl p={[0, 3.6, -6.0]} rt={0.09} rb={0.09} h={1.6} color="#3a3f4a" line={1} />
    <Ball p={[0, 4.5, -6.0]} r={0.32} color="#1d2a44" ink={0.05} />
    {hK > 0.02 && t < 32.9 ? <group position={[0, 12.2, -10.6]} scale={[hK, hK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "SENATE HEARING", s: 76, c: "#ffd36a" }, { t: "CHIPS REACHING CHINA", s: 48, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 34.42 ? <group position={[0, 12.2, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "SOME LIKELY", s: 92, c: "#ff9a8a" }, { t: "SMUGGLED", s: 104, c: "#f5f7fa" }]} /></group> : null}
    {mK > 0.02 ? <group position={[0, 7.4, -10.5]} scale={[mK, mK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 1.8]} text="NEW MATERIAL FOR THE DRAFTERS" bg="#101828" fg="#ff9a8a" size={130} frame="#e5233a" /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="point" s={0.8} />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S4 37.51 – 46.33  MID PAYOFF: not the earnings — what the filing might say =================== */
const K4: Key[] = [
  { t: 37.51, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 46.33, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S4 = ({ t }: Ctx) => {
  const pK = seg(t, 37.7, 38.25, Easing.out(Easing.back(1.7)));
  const uK = seg(t, 41.2, 41.75, Easing.out(Easing.back(1.7)));
  const wK = seg(t, 44.3, 44.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[37.6, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    <Chip p={[-5.6, 0, -6.2]} />
    <Chip p={[5.6, 0, -6.2]} />
    {/* THE PAYOFF, delivered mid-video: the market prices the late filing, not the earnings */}
    {pK > 0.02 && t < 41.13 ? <group position={[0, 12.3, -10.6]} scale={[pK, pK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "THE PAYOFF", s: 92, c: "#ffd36a" }, { t: "NOT THE EARNINGS", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {uK > 0.02 && t < 43.51 ? <group position={[0, 7.4, -10.5]} scale={[uK, uK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 1.8]} text="PUBLIC SINCE NOVEMBER 17" bg="#0d2f1a" fg="#8affc1" size={130} frame="#2fd46a" /></group> : null}
    {wK > 0.02 ? <group position={[0, 12.2, -10.6]} scale={[wK, wK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "PRICING WHAT", s: 92, c: "#ffd36a" }, { t: "THE FILING MIGHT SAY", s: 52, c: "#f5f7fa" }]} /></group> : null}
    <Bull p={[-4.5, 0, -3.4]} t={t} pose="point" s={0.8} />
  </>);
};

/* =================== S5 46.33 – 55.75  closing: restatement fear + down 40% + NOT FINANCIAL ADVICE =================== */
const K5: Key[] = [
  { t: 46.33, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 55.75, pos: [0, 4.2, 15.6], look: [0, 4.3, -6], fov: 57 },
];
const S5 = ({ t }: Ctx) => {
  const bK = seg(t, 46.5, 47.05, Easing.out(Easing.back(1.7)));
  const mK = seg(t, 47.9, 48.45, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 51.2, 51.75, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 46.6, 47.15, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 54.45, 54.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[54.5, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {bK > 0.02 && t < 47.85 ? <group position={[0, 11.9, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "THE FEAR:", s: 92, c: "#ff9a8a" }, { t: "A RESTATEMENT", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {mK > 0.02 && t < 50.8 ? <group position={[0, 12.2, -10.6]} scale={[mK, mK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "MOST LIKELY", s: 76, c: "#ffd36a" }, { t: "EXTRA DISCLOSURE", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {dK > 0.02 && t < 54.28 ? <group position={[0, 12.2, -10.6]} scale={[dK, dK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "DOWN 40%", s: 104, c: "#ff9a8a" }, { t: "IN THREE MONTHS", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 54.45 ? <group position={[-4.5, 7.0, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[6.2, 0.9]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={92} frame="#c9a227" /></group> : null}
    {/* the closer: NOT FINANCIAL ADVICE, big and centred; the bull is stepped far
        left and small so nothing covers the board (the reels #1-#4 pattern) */}
    {nK > 0.02 ? <group position={[1.2, 4.35, -9.6]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={10.8} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 104, c: "#ff9a8a" }, { t: "ADVICE", s: 104, c: "#ff9a8a" }]} /></group> : null}
    <Bull p={[-4.2, 0, -3.5]} t={t} pose="shrug" s={0.72} />
  </>);
};

const CUTS = [0, 8.09, 26.83, 37.51, 46.33, 55.75];
export const MarketWireV29: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1120">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1424" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#241a12" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1120" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 8.09 ? "rgba(255,120,80,.06)" : t < 26.83 ? "rgba(120,190,255,.06)" : t < 37.51 ? "rgba(255,200,110,.06)" : t < 46.33 ? "rgba(120,190,255,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
