// FB REEL #20 — "Bitcoin Below $51,000":
// On Thursday 3 Dec 2026 Bitcoin crashed below $51,000: it opened near
// $60,000 and touched $50,855 on Binance, the lowest since August 2024.
// The trigger was fear after the U.S. NSA, CISA and the White House's
// Office of the National Cyber Director (backed by the biggest tech firms)
// urged immediate migration to post-quantum cryptography — the warnings
// never named Bitcoin, but Bitcoin's locks use elliptic-curve maths a
// quantum computer could one day pick. $1.82B in crypto bets were
// liquidated in 24 hours, $1.65B of it longs (CoinGlass). The same morning,
// four Satoshi-era wallets from 2010 moved 50 BTC each (200 BTC total),
// untouched for ~16 years; owners unknown.
// Verified 3 Dec 2026 (CoinDesk live coverage + quantum-crash article;
// Cointelegraph; FXStreet; CoinGlass figures via Cointelegraph/CoinStats;
// Satoshi-era wallets via CoinDesk).
// 9:16 720x1280 30fps, 1356 frames (45.12 s voiceover). Production only — parent releases.
// CUTS = [0, 4.67, 12.33, 18.25, 24.46, 33.35, 40.52, 45.12].
// S1 hook / S2 the fall / S3 the warning / S4 payoff: never named Bitcoin /
// S5 liquidations / S6 the 2010 wallets / S7 closing tally
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane, BrickWall } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Arrow3D, Lectern, PressCam, ChipStack, Building } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const trader: Look = { skin: "#d9a06a", body: "#1d7a4a", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const trader2: Look = { skin: "#e8b98d", body: "#2a5e8f", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const official: Look = { skin: "#f2c894", body: "#1d2f4d", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const keeper: Look = { skin: "#c98f5f", body: "#5a3a1e", outfit: "suit", tie: "#f5f7fa", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV19) ---------- */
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

/* ---------- shared props (same as FbV19) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const Stamp: React.FC<{ p: V3; w: number; text: string; color?: string }> = ({ p, w, text, color = "#e5233a" }) => (
  <group position={p} rotation={[0, 0, -0.16]}>
    <CanvasPlane p={[0, 0, 0]} s={[w, w * 0.3]} px={[1024, 307]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.strokeStyle = color; c.lineWidth = 16; c.strokeRect(14, 14, W - 28, H - 28);
      c.fillStyle = color; c.textAlign = "center"; c.textBaseline = "middle";
      let fs = 118; c.font = `900 ${fs}px Inter, Arial`;
      while (c.measureText(text).width > W - 110 && fs > 30) { fs -= 6; c.font = `900 ${fs}px Inter, Arial`; }
      c.fillText(text, W / 2, H / 2 + 4);
    }} />
  </group>
);
/* a big gold Bitcoin coin, face to camera */
const Coin: React.FC<{ p: V3; r?: number; tilt?: number }> = ({ p, r = 2.0, tilt = 0 }) => (
  <group position={p} rotation={[0, 0, tilt]}>
    <Cyl p={[0, 0, 0]} rt={r} rb={r} h={0.45} color="#f5b921" rot={[Math.PI / 2, 0, 0]} line={2} />
    <CanvasPlane p={[0, 0, 0.26]} s={[r * 1.45, r * 1.45]} px={[256, 256]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.fillStyle = "#8a5a00"; c.textAlign = "center"; c.textBaseline = "middle";
      c.font = `900 168px Inter, Arial`; c.fillText("₿", W / 2, H / 2 + 10);
    }} />
  </group>
);

/* =================== S1 0 – 4.67  hook: below $51,000, and it was a warning =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 4.67, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 3.73, 4.28, Easing.out(Easing.back(1.7)));
  const tilt = seg(t, 0.6, 4.4) * 0.38;
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.6, 0.09]]} />
    <Lights warm="#dfe8ff" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#141428" b="#101024" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#131328" line={0} />
    {/* the coin teeters on its ledge, tipping further as the seconds pass */}
    <Box p={[0, 2.2, -5.5]} s={[5.4, 0.5, 3.0]} color="#2b2b45" line={2} />
    <Coin p={[0, 4.5, -5.5]} r={2.0} tilt={tilt} />
    <Arrow3D p={[5.6, 5.2, -5.5]} rot={[0, 0, Math.PI]} L={4.2} color="#e5233a" />
    <Glow p={[0, 4.5, -6.5]} r={3.4} color="#f5b921" o={0.3} />
    <Person p={[-4.2, 0, -4.2]} h={3.7} look={trader} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.5, nerv: 0.5, sweat: 0.5 }} />
    <Person p={[4.2, 0, -4.2]} h={3.7} look={trader2} f={f} pose={{ mood: "shock", arms: "up", lookX: -0.5, nerv: 0.4 }} />
    {bK > 0.02 && t < 3.73 ? <group position={[0, 12.6, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "BITCOIN BELOW", s: 80, c: "#ff9a8a" }, { t: "$51,000", s: 96, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 8.6, -9.6]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "IT WAS", s: 72, c: "#8ae8ff" }, { t: "A WARNING", s: 80, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 4.67 – 12.33  the fall: $60,000 open, $50,855 low =================== */
const K2: Key[] = [
  { t: 4.67, pos: [-1.2, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 12.33, pos: [-0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const sK = seg(t, 5.5, 6.05, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 7.56, 8.11, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 10.04, 10.59, Easing.out(Easing.back(1.7)));
  const cols: [number, number, string][] = [
    [-8.6, 8.6, "#2fd46a"], [-6.7, 8.3, "#2fd46a"], [-4.8, 7.9, "#e8c25a"],
    [-2.9, 5.2, "#e5233a"], [-1.0, 4.4, "#e5233a"], [0.9, 3.7, "#c22e2e"],
    [2.8, 3.1, "#c22e2e"], [4.7, 2.6, "#a01a2a"], [6.6, 2.3, "#a01a2a"], [8.5, 2.1, "#8a1420"],
  ];
  return (<>
    <Cam t={t} keys={K2} impacts={[[7.6, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#1a1428" b="#140f20" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1c1830" line={0} />
    {/* the giant chart: three calm columns, then the cliff */}
    {cols.map(([x, h, col], i) => <Box key={i} p={[x, h / 2, -8.2]} s={[1.6, h, 0.8]} color={col} line={2} />)}
    <Box p={[0, 0.18, -8.2]} s={[19.5, 0.36, 1.0]} color="#f5f7fa" line={1} />
    <Coin p={[8.5, 3.35, -6.8]} r={1.05} tilt={0.5} />
    <Person p={[-4.4, 0, -4.2]} h={3.7} look={trader} f={f} pose={{ mood: "shock", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5, nerv: 0.4 }} />
    <Person p={[4.6, 0, -4.2]} h={3.7} look={trader2} f={f} pose={{ mood: "worry", arms: "head", lookX: -0.5, hunch: 0.3, nerv: 0.4, sweat: 0.4 }} />
    {sK > 0.02 && t < 7.56 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[9.6, 0.95]} text="$60,000" bg="#101828" fg="#2fd46a" size={96} frame="#2fd46a" /></group> : null}
    {bK > 0.02 && t < 10.04 ? <group position={[0, 10.4, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "$50,855", s: 84, c: "#ff9a8a" }, { t: "ON BINANCE", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 ? <group position={[0, 6.9, -9.4]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="LOWEST SINCE AUG 2024" bg="#101828" fg="#8ae8ff" size={72} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S3 12.33 – 18.25  the warning: NSA and the tech giants =================== */
const K3: Key[] = [
  { t: 12.33, pos: [1.2, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 18.25, pos: [0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const sK = seg(t, 12.72, 13.27, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 15.7, 16.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[12.8, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#14202e" b="#0f1824" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#182636" line={0} />
    {/* the briefing room: a big dark screen, the official at the lectern */}
    <Box p={[0, 7.2, -9.8]} s={[10.5, 5.2, 0.3]} color="#0b0d1a" line={2} />
    <Glow p={[0, 7.2, -9.2]} r={3.4} color="#38b6d9" o={0.25} />
    <Lectern p={[2.9, 0, -4.6]} h={2.3} color="#1d2f4d" label="NSA" />
    <Person p={[-1.9, 0, -5.0]} h={3.85} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.4 }} />
    <Person p={[-5.2, 0, -4.4]} h={3.7} look={trader2} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.2, 0, -4.4]} h={3.7} look={trader} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    <PressCam p={[-8.6, 1.4, -3.4]} s={1.6} />
    <PressCam p={[8.6, 1.4, -3.4]} s={1.6} />
    {sK > 0.02 && t < 15.7 ? <group position={[0, 13.2, -10.2]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.4, 0.95]} text="NSA WARNING" bg="#2a0f14" fg="#ff9a8a" size={92} frame="#e5233a" /></group> : null}
    {bK > 0.02 ? <group position={[0, 8.2, -9.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "SWITCH TO", s: 72, c: "#ffd36a" }, { t: "QUANTUM-PROOF", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 18.25 – 24.46  payoff: the warnings never named Bitcoin =================== */
const K4: Key[] = [
  { t: 18.25, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 24.46, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 18.32, 18.87, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 22.52, 23.07, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[18.6, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    {/* the giant padlock: Bitcoin's lock, and the machine that could pick it */}
    <Cyl p={[-1.55, 5.7, -5.5]} rt={0.3} rb={0.3} h={2.0} color="#c0c6d4" line={2} />
    <Cyl p={[1.55, 5.7, -5.5]} rt={0.3} rb={0.3} h={2.0} color="#c0c6d4" line={2} />
    <Cyl p={[0, 6.7, -5.5]} rt={0.3} rb={0.3} h={3.4} color="#c0c6d4" rot={[0, 0, Math.PI / 2]} line={2} />
    <Box p={[0, 3.1, -5.5]} s={[4.8, 3.8, 1.2]} color="#b8912a" line={2} />
    <Cyl p={[0, 3.6, -4.85]} rt={0.42} rb={0.42} h={0.25} color="#14141f" rot={[Math.PI / 2, 0, 0]} line={1} />
    <Box p={[0, 2.6, -4.85]} s={[0.5, 1.1, 0.2]} color="#14141f" line={1} />
    <Box p={[6.3, 1.7, -5.2]} s={[2.8, 3.4, 1.6]} color="#23233a" line={2} />
    <Box p={[6.3, 2.2, -4.35]} s={[2.2, 1.8, 0.15]} color="#38b6d9" line={1} />
    <Glow p={[6.3, 2.2, -4.2]} r={2.0} color="#38b6d9" o={0.45} />
    <Person p={[-4.5, 0, -4.2]} h={3.7} look={trader} f={f} pose={{ mood: "gulp", arms: "hold", lookX: 0.5, nerv: 0.35 }} />
    <Coin p={[-4.5, 1.15, -3.6]} r={0.85} />
    {bK > 0.02 && t < 22.52 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "NEVER NAMED", s: 76, c: "#ffd36a" }, { t: "BITCOIN", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 8.4, -9.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="COULD PICK THIS LOCK" bg="#2a0f14" fg="#ff9a8a" size={72} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S5 24.46 – 33.35  liquidations: $1.82B gone, longs wiped out =================== */
const K5: Key[] = [
  { t: 24.46, pos: [-1.0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 33.35, pos: [-0.6, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 26.58, 27.13, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 31.12, 31.67, Easing.out(Easing.back(2.2)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[26.7, 0.09], [31.3, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#200f16" b="#180a10" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2a1218" line={0} />
    {/* the trading floor in chaos: desks, flying paper, toppled bets */}
    <Box p={[-5.4, 1.0, -5.2]} s={[4.6, 0.35, 2.0]} color="#3a2a3a" line={2} />
    <Box p={[5.4, 1.0, -5.2]} s={[4.6, 0.35, 2.0]} color="#3a2a3a" line={2} />
    <Box p={[-3.4, 3.4, -4.6]} s={[1.1, 0.75, 0.06]} color="#f5f7fa" rot={[0.3, 0.2, 0.5]} line={1} />
    <Box p={[0.8, 4.3, -4.2]} s={[1.1, 0.75, 0.06]} color="#f5f7fa" rot={[-0.2, -0.3, -0.4]} line={1} />
    <Box p={[4.2, 3.0, -4.8]} s={[1.1, 0.75, 0.06]} color="#e8e8f0" rot={[0.4, 0.1, 0.9]} line={1} />
    <ChipStack p={[-7.6, 0, -4.6]} n={5} color="#2fd46a" />
    <ChipStack p={[7.8, 0, -4.6]} n={3} color="#e5233a" />
    <Cyl p={[2.2, 0.1, -3.2]} rt={0.55} rb={0.55} h={0.17} color="#2fd46a" line={2} />
    <Cyl p={[-1.8, 0.1, -3.0]} rt={0.55} rb={0.55} h={0.17} color="#e5233a" line={2} />
    <Person p={[-4.6, 0, -4.0]} h={3.7} look={trader} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.5, nerv: 0.55, sweat: 0.6 }} />
    <Person p={[0, 0, -3.6]} h={3.7} look={trader2} f={f} pose={{ mood: "shock", arms: "up", lookX: 0.2, nerv: 0.5 }} />
    <Person p={[4.6, 0, -4.0]} h={3.7} look={keeper} f={f} pose={{ mood: "worry", arms: "head", lookX: -0.5, nerv: 0.5, sweat: 0.5 }} />
    {bK > 0.02 && t < 31.12 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "$1.82 BILLION", s: 76, c: "#ff9a8a" }, { t: "LIQUIDATED", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 7.2, -9.4]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={11.5} text="LONGS WIPED OUT" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S6 33.35 – 40.52  the twist: four wallets from 2010 wake up =================== */
const K6: Key[] = [
  { t: 33.35, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 40.52, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 33.96, 34.51, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 36.33, 36.88, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 39.16, 39.71, Easing.out(Easing.back(1.7)));
  const chests: number[] = [-6.6, -2.2, 2.2, 6.6];
  return (<>
    <Cam t={t} keys={K6} impacts={[[36.4, 0.08]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#241708" b="#1a1005" unit={2.6} w={60} d={52} />
    <BrickWall p={[0, 5.8, -10.4]} s={[27, 11.6]} a="#4a3421" b="#38260f" />
    {/* the old vault: four dusty chests, each with a coin from 2010 */}
    {chests.map((x, i) => (
      <group key={i}>
        <Box p={[x, 0.8, -5.2]} s={[3.0, 1.6, 2.0]} color="#5a3a1e" line={2} />
        <Box p={[x, 1.78, -5.2]} s={[3.25, 0.36, 2.25]} color="#6e4525" line={2} />
        <Box p={[x, 0.95, -4.15]} s={[0.55, 0.7, 0.12]} color="#c9a227" line={1} />
        <Coin p={[x, 2.85, -5.2]} r={0.8} />
      </group>
    ))}
    <Glow p={[0, 3.2, -4.6]} r={3.6} color="#ffd36a" o={0.3} />
    <Person p={[0, 0, -3.4]} h={3.8} look={keeper} f={f} pose={{ mood: "shock", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.4, nerv: 0.3 }} />
    {bK > 0.02 && t < 36.33 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "4 WALLETS", s: 80, c: "#ffd36a" }, { t: "FROM 2010", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 39.16 ? <group position={[0, 9.9, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.95]} text="200 BTC MOVED" bg="#101828" fg="#ffd36a" size={84} frame="#c9a227" /></group> : null}
    {s2K > 0.02 ? <group position={[0, 6.9, -9.4]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="NOBODY KNOWS WHOSE" bg="#2a0f14" fg="#ff9a8a" size={74} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S7 40.52 – 45.12  closing tally: below $51,000 in a single day =================== */
const K7: Key[] = [
  { t: 40.52, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 45.12, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 40.52, 41.07, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 43.66, 44.21, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[6.5, 8.5, -9.5]} r={3.2} color="#ffd36a" o={0.4} />
    {/* dawn over the skyline: the coin sits small and battered at the bottom */}
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Building p={[-4.6, 0, -12]} s={[3.0, 5.5, 3]} color="#282840" seed={5} />
    <Building p={[4.8, 0, -12]} s={[3.0, 6.2, 3]} color="#202038" seed={9} />
    <Coin p={[0, 1.35, -5.2]} r={1.3} tilt={0.55} />
    <Person p={[-5.4, 0, -5.2]} h={3.85} look={trader} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5, hunch: 0.35 }} />
    <Person p={[5.4, 0, -5.2]} h={3.85} look={trader2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5, hunch: 0.35 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 43.66 ? <group position={[0, 12.4, -10.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "BELOW $51,000", s: 72, c: "#ff9a8a" }, { t: "IN A SINGLE DAY", s: 64, c: "#ffd36a" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 3.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 4.67, 12.33, 18.25, 24.46, 33.35, 40.52, 45.12];
export const FbV20: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a0a18">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#120e20" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0e1622">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d1608" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#180a10" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#170e04">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0c1626">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 4.67 ? "rgba(255,90,90,.05)" : t < 12.33 ? "rgba(255,90,90,.05)" : t < 18.25 ? "rgba(120,190,255,.06)" : t < 24.46 ? "rgba(255,200,110,.06)" : t < 33.35 ? "rgba(255,90,90,.05)" : t < 40.52 ? "rgba(255,200,110,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
