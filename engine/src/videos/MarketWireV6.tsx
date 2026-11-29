// The Market Wire #6 — "Gold & Silver Surge": at Friday's close (27 Nov 2026)
// gold jumped 3.75% to $3,668.50 and silver surged 9.1% to $43.70 (spot;
// dailymarket.report snapshot + goldpulse.live). Same day: Bitcoin funds were
// wrapping up their worst month ever (-$5.78B November, Farside via MW #4),
// crypto market cap -3.7%, S&P 500 +1.6% to 7,297.49. Context: gold still
// ~31% below its 29 Jan record $5,318; silver ~65% below its 26 Jan record
// close ~$115 (moatpeak.com; Vince Prince/Yahoo Finance). The angle: flight
// to hard assets while "digital gold" sat still — a bounce, not a coronation.
// Host: the channel's cartoon bull mascot (navy suit, sunglasses, gold SF
// emblem) — same as reels #1-#5.
// 9:16 720x1280 30fps, 1498 frames (49.85 s voiceover). Production only — parent releases.
// CUTS = [0, 2.63, 17.69, 25.66, 40.63, 49.85].
// S1 hook / S2 the surge: gold + silver tiles / S3 the other side: crypto bleed /
// S4 the contrast: something you can hold, still below the peak /
// S5 the question + NOT FINANCIAL ADVICE
// (bull stepped far aside, board clear — the reels #1-#5 closing pattern)
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Arrow3D } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/* ---------- scene wrapper (same pattern as MarketWireV1-V5) ---------- */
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

/* ---------- shared boards (same pattern as MarketWireV1-V5) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const Stamp: React.FC<{ p: V3; w: number; text: string; color?: string }> = ({ p, w, text, color = "#e5233a" }) => (
  <group position={p} rotation={[0, 0, -0.13]}>
    <CanvasPlane p={[0, 0, 0]} s={[w, w * 0.3]} px={[1024, 307]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.strokeStyle = color; c.lineWidth = 16; c.strokeRect(14, 14, W - 28, H - 28);
      c.fillStyle = color; c.textAlign = "center"; c.textBaseline = "middle";
      let fs = 118; c.font = `900 ${fs}px Inter, Arial`;
      while (c.measureText(text).width > W - 110 && fs > 30) { fs -= 6; c.font = `900 ${fs}px Inter, Arial`; }
      c.fillText(text, W / 2, H / 2 + 4);
    }} />
  </group>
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
/* a metal coin: gold disc with Au, silver disc with Ag, or a dim grey bitcoin */
const MetalCoin: React.FC<{ p: V3; s?: number; kind?: "gold" | "silver" | "dimBtc" }> = ({ p, s = 1, kind = "gold" }) => {
  const col = kind === "gold" ? "#c9a227" : kind === "silver" ? "#c7d0d8" : "#5a6472";
  const glyph = kind === "gold" ? "Au" : kind === "silver" ? "Ag" : "B";
  const fg = kind === "dimBtc" ? "#39404d" : "#14141f";
  return (
    <group position={p} scale={[s, s, s]}>
      <Cyl p={[0, 0, 0]} rt={0.55} h={0.16} color={col} rot={[Math.PI / 2, 0, 0]} />
      <CanvasPlane p={[0, 0, 0.1]} s={[0.92, 0.92]} px={[128, 128]} draw={(c, W, H) => {
        c.clearRect(0, 0, W, H);
        c.fillStyle = fg; c.textAlign = "center"; c.textBaseline = "middle";
        c.font = "900 58px Inter, Arial"; c.fillText(glyph, W / 2, H / 2 + 4);
      }} />
    </group>
  );
};
/* a stack of gold bars */
const GoldBars: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[-1.7, 0.26, 0]} s={[1.6, 0.52, 0.95]} color="#c9a227" line={2} />
    <Box p={[0, 0.26, 0]} s={[1.6, 0.52, 0.95]} color="#e3b93c" line={2} />
    <Box p={[1.7, 0.26, 0]} s={[1.6, 0.52, 0.95]} color="#c9a227" line={2} />
    <Box p={[-0.85, 0.78, 0]} s={[1.6, 0.52, 0.95]} color="#e3b93c" line={2} />
    <Box p={[0.85, 0.78, 0]} s={[1.6, 0.52, 0.95]} color="#c9a227" line={2} />
    <Box p={[0, 1.3, 0]} s={[1.6, 0.52, 0.95]} color="#f2cd5a" line={2} />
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
      {/* shoes + trousers */}
      <Box p={[-0.42, 0.12, 0.08]} s={[0.52, 0.24, 0.98]} color="#14141f" line={2} />
      <Box p={[0.42, 0.12, 0.08]} s={[0.52, 0.24, 0.98]} color="#14141f" line={2} />
      <Box p={[-0.42, 0.82, 0]} s={[0.54, 1.25, 0.62]} color="#23232e" line={2} />
      <Box p={[0.42, 0.82, 0]} s={[0.54, 1.25, 0.62]} color="#23232e" line={2} />
      {/* suit torso, shirt, gold tie */}
      <Box p={[0, 2.15, 0]} s={[1.95, 1.75, 1.02]} color="#1d2a44" line={3} />
      <Box p={[0, 2.18, 0.53]} s={[0.82, 1.5, 0.06]} color="#f5f7fa" line={1} />
      <Box p={[0, 2.2, 0.6]} s={[0.27, 1.15, 0.05]} color="#c9a227" line={1} />
      {/* gold SF chest emblem */}
      <CanvasPlane p={[0.63, 2.52, 0.56]} s={[0.54, 0.54]} px={[128, 128]} draw={(c, W, H) => {
        c.clearRect(0, 0, W, H); c.fillStyle = "#c9a227"; c.beginPath(); c.arc(W / 2, H / 2, 58, 0, 7); c.fill();
        c.fillStyle = "#14141f"; c.font = "900 52px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("SF", W / 2, H / 2 + 3);
      }} />
      {/* arms */}
      <group position={[1.08, 2.78, 0]} rotation={[0, 0, rzR]}>
        <Box p={[0, -0.58, 0]} s={[0.44, 1.3, 0.52]} color="#1d2a44" line={2} />
        <Ball p={[0, -1.32, 0]} r={0.22} color="#8a5a32" ink={0.03} />
        {pose === "thumb" ? <Box p={[0.05, -1.62, 0.05]} s={[0.16, 0.42, 0.16]} color="#8a5a32" line={1} /> : null}
      </group>
      <group position={[-1.08, 2.78, 0]} rotation={[0, 0, rzL]}>
        <Box p={[0, -0.58, 0]} s={[0.44, 1.3, 0.52]} color="#1d2a44" line={2} />
        <Ball p={[0, -1.32, 0]} r={0.22} color="#8a5a32" ink={0.03} />
      </group>
      {/* neck + head */}
      <Cyl p={[0, 3.12, 0]} rt={0.3} h={0.34} color="#7a4e2a" line={1} />
      <group position={[0, 3.92, 0]} rotation={[0, 0, headTilt]}>
        <Ball p={[0, 0, 0]} r={0.92} color="#8a5a32" s={[1.12, 0.98, 0.95]} ink={0.05} />
        {/* horns + ears */}
        <Cyl p={[-1.02, 0.44, -0.05]} rt={0.09} rb={0.17} h={0.95} color="#e9e4d8" line={2} rot={[0, 0, 0.85]} />
        <Cyl p={[1.02, 0.44, -0.05]} rt={0.09} rb={0.17} h={0.95} color="#e9e4d8" line={2} rot={[0, 0, -0.85]} />
        <Ball p={[-1.08, -0.02, 0]} r={0.3} color="#7a4e2a" s={[1, 0.55, 0.8]} ink={0.03} />
        <Ball p={[1.08, -0.02, 0]} r={0.3} color="#7a4e2a" s={[1, 0.55, 0.8]} ink={0.03} />
        {/* snout + nostrils */}
        <Ball p={[0, -0.34, 0.6]} r={0.5} color="#d9b98c" s={[1.25, 0.72, 0.8]} ink={0.04} />
        <Ball p={[-0.22, -0.3, 1.0]} r={0.07} color="#3a2415" ink={0.01} />
        <Ball p={[0.22, -0.3, 1.0]} r={0.07} color="#3a2415" ink={0.01} />
        {/* sunglasses */}
        <Box p={[-0.42, 0.14, 0.8]} s={[0.74, 0.42, 0.1]} color="#0b0d1a" line={2} />
        <Box p={[0.42, 0.14, 0.8]} s={[0.74, 0.42, 0.1]} color="#0b0d1a" line={2} />
        <Box p={[0, 0.14, 0.8]} s={[0.22, 0.09, 0.1]} color="#0b0d1a" line={1} />
      </group>
    </group>
  );
};

/* =================== S1 0 – 2.63  hook: while crypto bled, real gold rushed in =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.2, -6], fov: 60 },
  { t: 2.63, pos: [0, 4.2, 16.2], look: [0, 4.2, -6], fov: 58 },
];
const S1 = ({ t }: Ctx) => {
  const bK = seg(t, 0.4, 0.95, Easing.out(Easing.back(1.7)));
  const spin = t * 0.7;
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.5, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241d10" b="#1b150a" unit={2.4} w={60} d={56} />
    <Box p={[0, 6.2, -12.5]} s={[30, 12.4, 0.4]} color="#2a2113" line={0} />
    {/* the giant gold coin, slowly turning */}
    <group position={[3.9, 6.6, -10.8]} rotation={[0, spin, 0]}>
      <Cyl p={[0, 0, 0]} rt={2.5} h={0.5} color="#c9a227" rot={[Math.PI / 2, 0, 0]} />
      <CanvasPlane p={[0, 0, 0.28]} s={[4.1, 4.1]} px={[256, 256]} draw={(c, W, H) => {
        c.clearRect(0, 0, W, H);
        c.fillStyle = "#14141f"; c.textAlign = "center"; c.textBaseline = "middle";
        c.font = "900 110px Inter, Arial"; c.fillText("Au", W / 2, H / 2 + 6);
      }} />
    </group>
    <Glow p={[3.9, 6.6, -10.2]} r={4.6} color="#c9a227" o={0.3} />
    {/* a silver coin turning the other way, back left */}
    <group position={[-4.6, 8.6, -10.8]} rotation={[0, -spin * 1.2, 0]}>
      <Cyl p={[0, 0, 0]} rt={1.5} h={0.4} color="#c7d0d8" rot={[Math.PI / 2, 0, 0]} />
      <CanvasPlane p={[0, 0, 0.22]} s={[2.4, 2.4]} px={[128, 128]} draw={(c, W, H) => {
        c.clearRect(0, 0, W, H);
        c.fillStyle = "#14141f"; c.textAlign = "center"; c.textBaseline = "middle";
        c.font = "900 64px Inter, Arial"; c.fillText("Ag", W / 2, H / 2 + 4);
      }} />
    </group>
    <Sign p={[0, 17.2, -12]} s={[11.8, 0.95]} text="THE MARKET WIRE — FRIDAY CLOSE" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" />
    {bK > 0.02 ? <group position={[-0.9, 11.6, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={13.0} bg="#241a08" frame="#c9a227" lines={[{ t: "WHILE CRYPTO BLED", s: 80, c: "#ffd36a" }, { t: "REAL GOLD RUSHED IN", s: 72, c: "#f5f7fa" }]} /></group> : null}
    <Bull p={[-4.55, 0, -3.6]} t={t} pose="point" />
    <Plant p={[6.6, 0, -4.5]} />
  </>);
};

/* =================== S2 2.63 – 17.69  the surge: gold +3.75%, silver +9.1% =================== */
const K2: Key[] = [
  { t: 2.63, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 17.69, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S2 = ({ t }: Ctx) => {
  const gK = seg(t, 3.4, 3.95, Easing.out(Easing.back(1.7)));
  const vK = seg(t, 8.9, 9.45, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 13.8, 14.35, Easing.out(Easing.back(1.7)));
  const mK = seg(t, 16.4, 16.95, Easing.out(Easing.back(1.7)));
  /* gold coins rise slowly in front of the back wall */
  const rise = (i: number) => {
    const y = 1.5 + ((t * 0.85 + i * 2.6) % 9.5);
    return <MetalCoin key={i} p={[-6.5 + rnd(i * 3.7) * 13, y, -9.6]} s={0.7} kind={i % 2 === 0 ? "gold" : "silver"} />;
  };
  return (<>
    <Cam t={t} keys={K2} impacts={[[8.7, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241d10" b="#1b150a" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2a2113" line={0} />
    {[0, 1, 2, 3].map(rise)}
    {gK > 0.02 ? <group position={[-4.7, 10.6, -10.6]} scale={[gK, gK, 1]}><Tile p={[0, 0, 0]} label="GOLD" value="$3,668.50" pct="+3.75%" up /></group> : null}
    {vK > 0.02 ? <group position={[4.7, 10.6, -10.6]} scale={[vK, vK, 1]}><Tile p={[0, 0, 0]} label="SILVER" value="$43.70" pct="+9.1%" up /></group> : null}
    {sK > 0.02 ? <group position={[0, 6.9, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={11.2} bg="#101828" frame="#2fd46a" lines={[{ t: "STOCKS RALLIED TOO", s: 64, c: "#8affc1" }, { t: "S&P 500 +1.6%", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {mK > 0.02 ? <group position={[0.2, 13.9, -10.9]} scale={[mK, mK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.9]} text="BUT THE METALS STOLE THE DAY" bg="#241a08" fg="#ffd36a" size={80} frame="#c9a227" /></group> : null}
    <Glow p={[0, 8, -11]} r={7} color="#c9a227" o={0.14} />
    <Bull p={[4.6, 0, -3.3]} t={t} pose="thumb" s={0.8} />
  </>);
};

/* =================== S3 17.69 – 25.66  the other side: crypto bled =================== */
const K3: Key[] = [
  { t: 17.69, pos: [0, 4.4, 17.4], look: [0, 4.2, -6], fov: 60 },
  { t: 25.66, pos: [0, 4.2, 15.4], look: [0, 4.2, -6], fov: 57 },
];
const S3 = ({ t }: Ctx) => {
  const bK = seg(t, 19.6, 20.15, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 22.4, 22.95, Easing.out(Easing.back(1.7)));
  /* dim bitcoin coins sink slowly in front of the back wall */
  const sink = (i: number) => {
    const y = 11.5 - ((t * 0.85 + i * 2.6) % 9.5);
    return <MetalCoin key={i} p={[2.4 + rnd(i * 5.1) * 5.2, y, -9.4]} s={0.7} kind="dimBtc" />;
  };
  return (<>
    <Cam t={t} keys={K3} impacts={[[17.8, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#2c1218" line={0} />
    {[0, 1, 2].map(sink)}
    {bK > 0.02 ? <group position={[0.8, 11.6, -10.7]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#160d18" frame="#e5233a" lines={[{ t: "BITCOIN FUNDS", s: 66, c: "#8ae8ff" }, { t: "WORST MONTH EVER", s: 76, c: "#ff9a8a" }]} /></group> : null}
    {cK > 0.02 ? <group position={[-1.2, 7.6, -10.5]} scale={[cK, cK, 1]}><Board p={[0, 0, 0]} w={11.6} bg="#101828" frame="#e5233a" lines={[{ t: "CRYPTO LOST 3.7% OF", s: 58, c: "#ff9a8a" }, { t: "ITS MARKET VALUE", s: 72, c: "#f5f7fa" }]} /></group> : null}
    <Glow p={[0.8, 9, -11]} r={7} color="#ff4a3c" o={0.13} />
    <Bull p={[-4.6, 0, -3.4]} t={t} pose="down" s={0.8} />
  </>);
};

/* =================== S4 25.66 – 40.63  the contrast: hold it, but still below the peak =================== */
const K4: Key[] = [
  { t: 25.66, pos: [0, 4.4, 17.4], look: [0, 4.3, -6], fov: 60 },
  { t: 40.63, pos: [0, 4.2, 15.6], look: [0, 4.3, -6], fov: 58 },
];
const S4 = ({ t }: Ctx) => {
  const hK = seg(t, 28.7, 29.25, Easing.out(Easing.back(1.7)));
  const pK = seg(t, 33.3, 33.85, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 38.4, 38.95, Easing.out(Easing.back(1.7)));
  const headShake = t > 33.4 && t < 35.2 ? Math.sin(t * 7) * 0.09 : 0;
  return (<>
    <Cam t={t} keys={K4} impacts={[[33.4, 0.1]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1d1a26" b="#150e1d" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#241430" line={0} />
    {/* gold bars, centre-left; one dim bitcoin coin, right, sinking slowly */}
    <GoldBars p={[-2.6, 0, -9.2]} s={1.05} />
    <Glow p={[-2.6, 2, -9]} r={4.2} color="#c9a227" o={0.25} />
    <MetalCoin p={[4.6, 5.2 - ((t - 25.66) * 0.22), -9.4]} s={1.1} kind="dimBtc" />
    <group position={[4.6, 8.6, -10.4]}><Arrow3D p={[0, 0, 0]} L={2.2} color="#ff5a4c" rot={[0, 0, -0.6]} /></group>
    {hK > 0.02 ? <group position={[0, 13.6, -10.9]} scale={[hK, hK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.9]} text="SOMETHING YOU CAN HOLD" bg="#241a08" fg="#ffd36a" size={84} frame="#c9a227" /></group> : null}
    {pK > 0.02 && t < 38.35 ? <group position={[0.4, 9.9, -10.7]} scale={[pK, pK, 1]}><Board p={[0, 0, 0]} w={11.8} bg="#101828" frame="#c9a227" lines={[{ t: "STILL BELOW THE PEAK", s: 64, c: "#8ae8ff" }, { t: "GOLD -31% · SILVER -65%", s: 66, c: "#ffd36a" }]} /></group> : null}
    {bK > 0.02 ? <group position={[0.4, 9.9, -10.7]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={11.8} bg="#241a08" frame="#c9a227" lines={[{ t: "A BOUNCE,", s: 84, c: "#ffd36a" }, { t: "NOT A CORONATION", s: 68, c: "#f5f7fa" }]} /></group> : null}
    <Bull p={[-4.6, 0, -3.4]} t={t} pose="point" headTilt={headShake} s={0.8} />
  </>);
};

/* =================== S5 40.63 – 49.85  the question + NFA =================== */
const K5: Key[] = [
  { t: 40.63, pos: [0, 4.4, 17.6], look: [0, 4.3, -6], fov: 60 },
  { t: 49.85, pos: [0, 4.2, 15.6], look: [0, 4.3, -6], fov: 57 },
];
const S5 = ({ t }: Ctx) => {
  const mK = seg(t, 41.2, 41.75, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 45.1, 45.65, Easing.out(Easing.back(1.7)));
  const rK = seg(t, 47.0, 47.55, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 47.3, 47.8, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 48.7, 49.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[48.75, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52} />
    <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16233a" line={0} />
    {mK > 0.02 && t < 45.0 ? <group position={[0, 13.5, -10.9]} scale={[mK, mK, 1]}><Sign p={[0, 0, 0]} s={[12.6, 0.9]} text="HARD ASSETS MOVED" bg="#0d2f1a" fg="#8affc1" size={84} frame="#2fd46a" /></group> : null}
    {qK > 0.02 && t < 46.9 ? <group position={[0.4, 11.4, -10.7]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={11.8} lines={[{ t: "WAS FRIDAY", s: 84, c: "#ffd36a" }, { t: "THE TURN?", s: 84, c: "#f5f7fa" }]} bg="#101828" frame="#c9a227" /></group> : null}
    {rK > 0.02 && t < 48.65 ? <group position={[0.4, 11.4, -10.7]} scale={[rK, rK, 1]}><Board p={[0, 0, 0]} w={11.8} lines={[{ t: "OR JUST A", s: 84, c: "#ff9a8a" }, { t: "ONE-DAY RUSH?", s: 76, c: "#ffd36a" }]} bg="#101828" frame="#c9a227" /></group> : null}
    {bK > 0.02 ? <group position={[-4.5, 7.0, -10.4]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[6.2, 0.9]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={92} frame="#c9a227" /></group> : null}
    {/* the closer: NOT FINANCIAL ADVICE, big and centred; the bull is stepped far
        left and small so nothing covers the board (the reels #1-#5 pattern) */}
    {nK > 0.02 ? <group position={[1.7, 4.35, -9.6]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={11.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 104, c: "#ff9a8a" }, { t: "ADVICE", s: 104, c: "#ff9a8a" }]} /></group> : null}
    <Bull p={[-4.85, 0, -3.5]} t={t} pose="shrug" s={0.72} />
  </>);
};

const CUTS = [0, 2.63, 17.69, 25.66, 40.63, 49.85];
export const MarketWireV6: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1b150a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1b150a" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#160a10">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#12081f" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 2.63 ? "rgba(255,200,60,.06)" : t < 17.69 ? "rgba(255,200,60,.06)" : t < 25.66 ? "rgba(255,80,60,.07)" : t < 40.63 ? "rgba(200,160,60,.06)" : "rgba(255,200,110,.06)"} />
      {/* S1 chip: data basis */}
      {t > 0.4 && t < 2.3 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center" }}>
          <span style={{ display: "inline-block", background: "rgba(10,16,30,.88)", color: "#ffd36a", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 46, padding: "16px 30px", borderRadius: 18 }}>
            DATA: FRIDAY CLOSE · 27 NOV 2026
          </span>
        </div>
      ) : null}
      <Captions />
    </AbsoluteFill>
  );
};
