// FB REEL #1 — "Three Million Rials, One Sea Drone":
// On 29 Nov 2026 US forces destroyed an IRGC unmanned surface vessel that
// was attempting to lay sea mines in the Strait of Hormuz, before any mine
// was laid (CENTCOM/DVIDS; Fox News; Breitbart; Washington Examiner). The
// same weekend the rial crossed 3,000,000 per dollar for the first time
// (AlanChand via CryptoRank; Times of Israel/Bonbast; AInvest). In August
// US forces hit two mine-rocket launchers on Larak Island (CENTCOM via Fox
// News/Breitbart). The strait carries about a fifth of the world's oil (EIA,
// ~20% of global petroleum liquids). IRGC Aerospace Force commander Majid
// Mousavi vowed to break the US blockade (Breitbart; JKN; The News/Reuters).
// Verified 30 Nov 2026. FB-only reel; NOT a TDN Short bersama.
// 9:16 720x1280 30fps, 1296 frames (43.12 s voiceover). Production only — parent releases.
// CUTS = [0, 9.23, 20.51, 28.46, 39.03, 43.12].
// S1 hook / S2 the strike / S3 the stakes + August / S4 the squeeze / S5 closing question
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, ChartScreen, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const pilot: Look = { skin: "#e8b98d", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const guard: Look = { skin: "#d9a06a", body: "#2c3a24", outfit: "suit", tie: "#5a5a6e", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const crew: Look = { skin: "#f2c894", body: "#37455e", outfit: "suit", tie: "#2f8f6e", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as TdnV6–TdnV25) ---------- */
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

/* ---------- shared props ---------- */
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
/* a small unmanned boat: dark hull, mast, red blinking light */
const DroneBoat: React.FC<{ p: V3; s?: number; blink?: number }> = ({ p, s = 1, blink = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.5, 0]} s={[3.2, 0.9, 1.4]} color="#4a4a58" line={2} />
    <Box p={[0, 1.05, 0]} s={[2.6, 0.3, 1.1]} color="#c9c9d2" line={1} />
    <Box p={[0, 1.3, 0]} s={[1.6, 0.5, 1.0]} color="#3d3d4d" line={2} />
    <Cyl p={[0.6, 1.9, 0]} rt={0.09} rb={0.09} h={1.2} color="#8a8f9c" line={1} />
    <Ball p={[0.6, 2.6, 0]} r={0.22} color={blink > 0.5 ? "#ff3b3b" : "#5a1a1a"} />
    <Glow p={[0.6, 2.6, 0.3]} r={1.2} color="#ff3b3b" o={blink > 0.5 ? 0.5 : 0.1} />
  </group>
);
/* a spiked sea mine, floating */
const Mine: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Ball p={[0, 0, 0]} r={0.55} color="#1a1a22" line={2} />
    {[[0.55, 0, 0], [-0.55, 0, 0], [0, 0.55, 0], [0.4, 0.4, 0], [-0.4, 0.4, 0]].map(([x, y, z], i) => (
      <Cyl key={i} p={[x, y, z]} rt={0.07} rb={0.07} h={0.35} color="#8a8f9c" line={1} rot={[0, 0, Math.atan2(y, x) - Math.PI / 2]} />
    ))}
  </group>
);
/* a big oil tanker: red hull, light deck, gold tanks sitting ON the deck, white bridge */
const Tanker: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 1.0, 0]} s={[11.5, 2.0, 2.6]} color="#8a2a2a" line={2} />
    <Box p={[0, 2.15, 0]} s={[11.0, 0.3, 2.4]} color="#c9c9d2" line={1} />
    {[-3.4, 0, 3.4].map((x) => <Cyl key={x} p={[x, 2.85, 0]} rt={0.72} rb={0.72} h={2.0} color="#c9a227" line={2} rot={[0, 0, Math.PI / 2]} />)}
    <Box p={[4.9, 3.2, 0]} s={[1.6, 2.0, 2.0]} color="#f5f7fa" line={2} />
    <Box p={[4.9, 4.5, 0]} s={[1.2, 0.8, 1.6]} color="#2c2c38" line={2} />
  </group>
);
/* a simple jet silhouette, nose to the left */
const Jet: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]} rotation={[0, 0, 0.12]}>
    <Cyl p={[0, 0, 0]} rt={0.28} rb={0.28} h={3.4} color="#3a3a48" line={2} rot={[0, 0, Math.PI / 2]} />
    <Box p={[0.3, 0, 0]} s={[1.6, 0.12, 2.6]} color="#2c2c38" line={1} />
    <Box p={[1.5, 0.35, 0]} s={[0.9, 0.9, 0.1]} color="#2c2c38" line={1} />
  </group>
);

/* =================== S1 0 – 9.23  hook: three million rials, a sea drone =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 9.23, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 1.31, 1.86, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 4.5, 5.05, Easing.out(Easing.back(2.2)));
  const b2K = seg(t, 6.62, 7.17, Easing.out(Easing.back(1.7)));
  const blink = Math.sin(t * 6) > 0 ? 1 : 0;
  const bob = Math.sin(t * 1.6) * 0.12;
  return (<>
    <Cam t={t} keys={K1} impacts={[[4.6, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#0d1a2e" b="#0a1424" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#101d33" line={0} />
    {/* the drone boat on the water, mines bobbing beside it */}
    <DroneBoat p={[0, 0.4 + bob, -5.2]} s={1.1} blink={blink} />
    <Mine p={[-4.4, 0.9 - bob, -4.6]} s={1.0} />
    <Mine p={[4.6, 0.9 + bob, -4.8]} s={0.9} />
    <Mine p={[2.8, 0.9 - bob * 0.5, -6.4]} s={0.8} />
    {/* a tanker far behind, lights on */}
    <Tanker p={[-1.5, 0, -9.0]} s={0.7} />
    <Glow p={[3.4, 3.4, -8.6]} r={1.4} color="#ffd36a" o={0.35} />
    <Glow p={[7.5, 10.5, -9.8]} r={2.6} color="#dfe8ff" o={0.3} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "1 DOLLAR = 3,000,000 RIALS", s: 62, c: "#ffd36a" }, { t: "IN IRAN", s: 54, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 9.6, -10]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={10.8} text="SEA DRONE" /></group> : null}
    {b2K > 0.02 ? <group position={[0, 6.2, -9.6]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "HOW CLOSE WE CAME", s: 64, c: "#ff9a8a" }, { t: "TO ANOTHER OIL SHOCK", s: 54, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 9.23 – 20.51  the strike =================== */
const K2: Key[] = [
  { t: 9.23, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 20.51, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 9.37, 9.92, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 12.66, 13.21, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 16.24, 16.79, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 17.95, 18.5, Easing.out(Easing.back(2.2)));
  const boom = clamp(seg(t, 17.95, 19.5));
  const jetX = lerp(9.5, -9.5, clamp(seg(t, 9.23, 20.51)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[18.0, 0.1]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    {/* the jet crosses the sky, the drone boat below */}
    <Jet p={[jetX, 10.5, -7.5]} s={1.0} />
    <DroneBoat p={[0, 0.4, -5.2]} s={1.1} blink={1} />
    {/* explosion is glow only — a solid ball would cover the DESTROYED stamp */}
    {boom > 0.02 ? <Glow p={[0, 2.2, -4.6]} r={1.5 + boom * 5.5} color="#ff7a2a" o={0.55} /> : null}
    {/* the pilot watches from the deck */}
    <Person p={[-5.2, 0, -5.4]} h={3.9} look={pilot} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -5.6]} h={3.85} look={guard} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3, nerv: 0.25 }} />
    {/* name tags only until the munition board arrives, so they never sit on it */}
    {t < 16.24 ? <>
      <Sign p={[-5.2, 5.9, -7.4]} s={[3.6, 0.72]} text="US FORCES" bg="#0d2f47" fg="#8ae8ff" size={84} frame="#38b6d9" />
      <Sign p={[5.4, 5.9, -7.6]} s={[3.6, 0.72]} text="THE GUARD" bg="#2a0f14" fg="#ff9a8a" size={84} frame="#e5233a" />
    </> : null}
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "SUNDAY — STRAIT OF HORMUZ", s: 60, c: "#8ae8ff" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 10.0, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.8, 0.95]} text="THE GUARD LAUNCHES THE DRONE" bg="#2a0f14" fg="#ff9a8a" size={72} frame="#e5233a" /></group> : null}
    {b2K > 0.02 ? <group position={[0, 6.6, -9.4]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "ONE PRECISION MUNITION", s: 64, c: "#8ae8ff" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 3.6, -8.6]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={10.5} text="DESTROYED" /></group> : null}
  </>);
};

/* =================== S3 20.51 – 28.46  the stakes + August =================== */
const K3: Key[] = [
  { t: 20.51, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 28.46, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 20.9, 21.45, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 23.47, 24.02, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 26.71, 27.26, Easing.out(Easing.back(1.7)));
  const sail = clamp(seg(t, 20.51, 28.46));
  return (<>
    <Cam t={t} keys={K3} impacts={[[24.3, 0.08]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#14263e" b="#101e33" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* the tanker sails through the strait */}
    <Tanker p={[lerp(-2.2, 1.2, sail), 0, -6.4]} s={0.85} />
    {/* Larak Island launchers on the right, kept inside the frame */}
    <Box p={[5.6, 0.5, -6.2]} s={[3.4, 1.0, 2.4]} color="#8a6a3a" line={2} />
    <Cyl p={[5.0, 1.9, -6.2]} rt={0.28} rb={0.28} h={2.6} color="#3a3a48" line={2} rot={[0.5, 0, -0.5]} />
    <Cyl p={[6.2, 1.9, -6.2]} rt={0.28} rb={0.28} h={2.6} color="#3a3a48" line={2} rot={[0.5, 0, -0.5]} />
    <Sign p={[5.6, 4.6, -7.4]} s={[3.8, 0.72]} text="LARAK ISLAND" bg="#1d1608" fg="#ffd36a" size={80} frame="#c9a227" />
    <Person p={[-5.4, 0, -5.4]} h={3.85} look={crew} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.8, 0.5], lookX: 0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "A FIFTH OF", s: 72, c: "#f5f7fa" }, { t: "THE WORLD'S OIL", s: 64, c: "#ffd36a" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 9.8, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#1d1608" frame="#c9a227" lines={[{ t: "TWO LAUNCHERS", s: 72, c: "#ffd36a" }, { t: "HIT IN AUGUST", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 6.6, -9.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.8, 0.95]} text="ROCKETS CARRYING SEA MINES" bg="#2a0f14" fg="#ff9a8a" size={72} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S4 28.46 – 39.03  the squeeze =================== */
const K4: Key[] = [
  { t: 28.46, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 39.03, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const stK = seg(t, 29.65, 30.2, Easing.out(Easing.back(2.2)));
  const bK = seg(t, 32.9, 33.45, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 35.39, 35.94, Easing.out(Easing.back(1.7)));
  const st2K = seg(t, 37.3, 37.85, Easing.out(Easing.back(2.2)));
  const chartProg = clamp(seg(t, 32.9, 38.2));
  return (<>
    <Cam t={t} keys={K4} impacts={[[33.0, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#2b2417" b="#211b10" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3d2f1c" line={0} />
    {/* the rial chart crashes on the wall screen */}
    <ChartScreen p={[0, 4.6, -7.6]} s={[11.5, 5.6]} prog={chartProg} up={false} label="RIALS PER DOLLAR" big="3,000,000" bigK={0.62} />
    <Person p={[-5.6, 0, -5.4]} h={3.85} look={guard} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4, hunch: 0.35, nerv: 0.3 }} />
    <Person p={[5.6, 0, -5.6]} h={3.85} look={crew} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
    {/* no name tags here — they would sit on the chart screen */}
    <Plant p={[-9.2, 0, -3.6]} />
    {stK > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={11.0} text="ZERO TOLERANCE" /></group> : null}
    {bK > 0.02 ? <group position={[0, 10.2, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "CURRENCY COLLAPSED", s: 68, c: "#ff9a8a" }, { t: "RECORD LOW", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 7.6, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="OIL EXPORTS BLOCKED" bg="#101828" fg="#8ae8ff" size={80} frame="#38b6d9" /></group> : null}
    {st2K > 0.02 ? <group position={[0, 4.4, -8.8]} scale={[st2K, st2K, 1]}><Stamp p={[0, 0, 0]} w={12.4} text="VOWS TO BREAK THE BLOCKADE" /></group> : null}
  </>);
};

/* =================== S5 39.03 – 43.12  closing: the question =================== */
const K5: Key[] = [
  { t: 39.03, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 43.12, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 39.46, 40.01, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 40.32, 40.87, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 41.7, 42.25, Easing.out(Easing.back(1.7)));
  const sail = clamp(seg(t, 39.03, 43.12));
  return (<>
    <Cam t={t} keys={K5} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* dawn over the strait: the tanker sails on, mines gone */}
    <Glow p={[6.5, 8.5, -9.5]} r={3.2} color="#ffd36a" o={0.4} />
    <Tanker p={[lerp(-1.5, 1.5, sail), 0, -6.2]} s={0.9} />
    <Person p={[-5.4, 0, -5.4]} h={3.9} look={pilot} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.4 }} />
    <Person p={[5.4, 0, -5.6]} h={3.85} look={crew} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 ? <group position={[0, 13.3, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "THE MINES NEVER WENT IN", s: 68, c: "#8affc1" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 10.2, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "WHAT DOES IRAN", s: 72, c: "#f5f7fa" }, { t: "TRY NEXT?", s: 72, c: "#ffd36a" }]} /></group> : null}
    {/* brand sign sits above the tanker so the ship never hides it */}
    {brandK > 0.02 ? <group position={[0, 4.6, -8.4]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 9.23, 20.51, 28.46, 39.03, 43.12];
export const FbV01: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1424">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101c30" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#101c30">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d1608" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0c1626" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 9.23 ? "rgba(120,190,255,.06)" : t < 20.51 ? "rgba(255,200,110,.06)" : t < 28.46 ? "rgba(120,190,255,.06)" : t < 39.03 ? "rgba(255,200,110,.06)" : "rgba(120,190,255,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
