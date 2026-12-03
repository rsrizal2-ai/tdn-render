// FB REEL #26 — "$21.95 Billion. The Rebuild Bill."
// On 3 Dec 2026 Venezuela put the recovery bill for the twin earthquakes
// at $21.95 billion (government + UN estimate, Reuters 3 Dec 2026). The
// twin quakes (7.2 and 7.5, 39 seconds apart) struck the northern coast on
// 24 June 2026, killing at least 6,500 people (official figures). Housing
// needs are $17 billion — nearly 8 in every 10 dollars of the bill. The
// quakes will cut expected 2026 GDP growth by 0.38 points, from 7% to
// 6.62%. The figure is a technical benchmark, not approved budgets or
// financing commitments. FRAMING: the quakes happened in JUNE — the news
// is the December bill. Timeline is explicit in the script.
// Verified 4 Dec 2026 (Reuters 3 Dec; The Daily Journal / UNDP PDNA;
// International Medical Corps three-month update; UN News).
// 9:16 720x1280 30fps, 1284 frames (42.73 s voiceover). Production only — parent releases.
// CUTS = [0, 5.88, 13.34, 15.97, 25.09, 30.20, 35.23, 42.73].
// S1 hook / S2 the twin quakes / S3 the toll / S4 payoff: homes alone $17B /
// S5 the joint assessment / S6 growth cut / S7 caveat + closing
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane, BrickWall } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Building } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const resident: Look = { skin: "#d9a06a", body: "#8a5a2a", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const resident2: Look = { skin: "#e8b98d", body: "#2a5e8f", outfit: "hoodie", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const official: Look = { skin: "#f2c894", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const official2: Look = { skin: "#c98f5f", body: "#3a3a4a", outfit: "blazer", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV20) ---------- */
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

/* ---------- shared props (same as FbV20) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
/* a cracked-earth slab: dark plate with a jagged red fissure */
const CrackSlab: React.FC<{ p: V3; w?: number; d?: number }> = ({ p, w = 9, d = 5 }) => (
  <group position={p}>
    <Box p={[0, 0.12, 0]} s={[w, 0.24, d]} color="#3a2a22" line={2} />
    <Box p={[-1.2, 0.28, 0]} s={[1.4, 0.08, 0.5]} color="#e5233a" rot={[0, 0.5, 0]} line={0} />
    <Box p={[0.9, 0.28, 0.2]} s={[1.8, 0.08, 0.5]} color="#e5233a" rot={[0, -0.4, 0]} line={0} />
    <Box p={[2.6, 0.28, -0.3]} s={[1.2, 0.08, 0.5]} color="#e5233a" rot={[0, 0.9, 0]} line={0} />
  </group>
);
/* a small toon house: box + prism roof */
const House: React.FC<{ p: V3; w?: number; h?: number; color?: string; roof?: string; broken?: boolean }> = ({ p, w = 3.2, h = 2.6, color = "#e8b98d", roof = "#a03a2a", broken = false }) => (
  <group position={p}>
    <Box p={[0, h / 2, 0]} s={[w, h, 2.4]} color={color} line={2} />
    <Box p={[0, h + 0.55, 0]} s={[w + 0.5, 1.1, 2.9]} color={roof} line={2} rot={[0, 0, broken ? 0.22 : 0]} />
    <Box p={[-w / 4, 0.9, 1.25]} s={[0.7, 1.1, 0.1]} color="#ffd36a" line={1} />
    <Box p={[w / 4, 0.9, 1.25]} s={[0.7, 1.1, 0.1]} color="#8ae8ff" line={1} />
  </group>
);

/* =================== S1 0 – 5.88  hook: $21.95 billion, the rebuild bill =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 5.88, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 2.7, 3.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.6, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    {/* the ruined street: a leaning house, rubble, a cracked slab */}
    <House p={[-6.4, 0, -7.6]} w={3.4} h={2.8} color="#c98f5f" roof="#6e2a1e" broken />
    <House p={[6.6, 0, -7.8]} w={3.0} h={2.4} color="#8a7a5a" roof="#5a2a20" broken />
    <Box p={[-2.2, 0.35, -5.6]} s={[1.6, 0.7, 1.2]} color="#4a3a2a" rot={[0, 0.4, 0.1]} line={2} />
    <Box p={[2.4, 0.3, -5.2]} s={[1.4, 0.6, 1.1]} color="#4a3a2a" rot={[0, -0.5, -0.08]} line={2} />
    <CrackSlab p={[0, 0, -4.6]} w={10} d={5} />
    <Glow p={[0, 1.2, -4.6]} r={3.2} color="#e5233a" o={0.22} />
    <Person p={[-4.2, 0, -4.2]} h={3.7} look={resident} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.5, nerv: 0.5, sweat: 0.5 }} />
    <Person p={[4.2, 0, -4.2]} h={3.7} look={resident2} f={f} pose={{ mood: "shock", arms: "up", lookX: -0.5, nerv: 0.4 }} />
    {bK > 0.02 && t < 2.7 ? <group position={[0, 12.6, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "$21.95 BILLION", s: 88, c: "#ff9a8a" }, { t: "THE REBUILD BILL", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 8.6, -9.6]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "VENEZUELA", s: 76, c: "#ffd36a" }, { t: "JUST PRICED IT", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 5.88 – 13.34  the twin quakes: June 24, 7.2 and 7.5 =================== */
const K2: Key[] = [
  { t: 5.88, pos: [-1.2, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 13.34, pos: [-0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const sK = seg(t, 6.28, 6.83, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 8.11, 8.66, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 11.73, 12.28, Easing.out(Easing.back(1.7)));
  const shake = (t > 6.28 && t < 13.34) ? Math.sin(t * 22) * 0.09 * seg(t, 6.28, 6.6) * (1 - seg(t, 12.6, 13.34)) : 0;
  return (<>
    <Cam t={t} keys={K2} impacts={[[6.4, 0.1], [8.2, 0.1]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1a1428" b="#140f20" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1c1830" line={0} />
    {/* the shaking ground: two cracked slabs, dust glow, a toppling tower */}
    <group position={[shake, 0, 0]}>
      <CrackSlab p={[-3.4, 0, -5.4]} w={8} d={4.6} />
      <CrackSlab p={[3.6, 0, -5.8]} w={7} d={4.2} />
      <Building p={[-7.8, 0, -8.6]} s={[3.4, 8.2, 3]} color="#23233a" seed={3} />
      <group rotation={[0, 0, 0.06]}><Building p={[7.8, 0, -8.8]} s={[3.2, 6.4, 3]} color="#1d1d30" seed={7} /></group>
    </group>
    <Glow p={[0, 2.2, -5.4]} r={3.6} color="#e5233a" o={0.25} />
    <Person p={[-4.4, 0, -4.2]} h={3.7} look={resident} f={f} pose={{ mood: "shock", arms: "up", lookX: 0.5, nerv: 0.55, sweat: 0.5 }} />
    <Person p={[4.6, 0, -4.2]} h={3.7} look={resident2} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.5, nerv: 0.5 }} />
    {sK > 0.02 && t < 8.11 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[9.6, 0.95]} text="JUNE 24" bg="#2a0f14" fg="#ff9a8a" size={96} frame="#e5233a" /></group> : null}
    {bK > 0.02 && t < 11.73 ? <group position={[0, 10.4, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "7.2 AND 7.5", s: 84, c: "#ff9a8a" }, { t: "TWO QUAKES", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 ? <group position={[0, 6.9, -9.4]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="39 SECONDS APART" bg="#101828" fg="#8ae8ff" size={72} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S3 13.34 – 15.97  the toll: at least 6,500 killed =================== */
const K3: Key[] = [
  { t: 13.34, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 15.97, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 13.34, 13.89, Easing.out(Easing.back(1.7)));
  const candles = [-3.6, -1.2, 1.2, 3.6];
  return (<>
    <Cam t={t} keys={K3} impacts={[[13.5, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#14202e" b="#0f1824" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#182636" line={0} />
    {/* a quiet memorial: four candles in a row, bowed residents */}
    {candles.map((x, i) => (
      <group key={i}>
        <Cyl p={[x, 0.35, -5.0]} rt={0.22} rb={0.22} h={0.7} color="#f5f7fa" line={1} />
        <Glow p={[x, 0.95, -5.0]} r={0.9} color="#ffd36a" o={0.55} />
      </group>
    ))}
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={resident} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5, hunch: 0.4 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={resident2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5, hunch: 0.4 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "AT LEAST 6,500", s: 76, c: "#ffd36a" }, { t: "KILLED", s: 84, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 15.97 – 25.09  payoff: homes alone need $17 billion =================== */
const K4: Key[] = [
  { t: 15.97, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 25.09, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 17.73, 18.28, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 21.5, 22.05, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 23.38, 23.93, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[17.8, 0.09], [21.6, 0.09]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#241708" b="#1a1005" unit={2.6} w={60} d={52} />
    <BrickWall p={[0, 5.8, -10.4]} s={[27, 11.6]} a="#4a3421" b="#38260f" />
    {/* the street of homes: most standing, one highlighted in gold */}
    <House p={[-7.6, 0, -7.4]} w={3.0} h={2.4} color="#b98a5a" roof="#5a2a20" broken />
    <House p={[-3.8, 0, -7.8]} w={3.2} h={2.6} color="#e8b98d" roof="#a03a2a" />
    <House p={[0, 0, -8.0]} w={3.4} h={2.8} color="#ffd36a" roof="#c9a227" />
    <House p={[3.8, 0, -7.8]} w={3.2} h={2.6} color="#c98f5f" roof="#a03a2a" />
    <House p={[7.6, 0, -7.4]} w={3.0} h={2.4} color="#8a7a5a" roof="#5a2a20" broken />
    <Glow p={[0, 2.6, -7.6]} r={3.0} color="#ffd36a" o={0.35} />
    <Person p={[-5.2, 0, -4.2]} h={3.7} look={resident} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5, nerv: 0.35 }} />
    <Person p={[5.2, 0, -4.2]} h={3.7} look={resident2} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 && t < 21.5 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "$21.95 BILLION", s: 84, c: "#ff9a8a" }, { t: "THE BILL IS IN", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 23.38 ? <group position={[0, 9.9, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="HOMES ALONE: $17 BILLION" bg="#101828" fg="#ffd36a" size={64} frame="#c9a227" /></group> : null}
    {s2K > 0.02 ? <group position={[0, 6.9, -9.4]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="8 IN EVERY 10 DOLLARS" bg="#2a0f14" fg="#ff9a8a" size={68} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S5 25.09 – 30.20  the joint assessment: government + UN + World Bank + EU =================== */
const K5: Key[] = [
  { t: 25.09, pos: [-1.0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 30.2, pos: [-0.6, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 25.18, 25.73, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 27.14, 27.69, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[25.3, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#14202e" b="#0f1824" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#182636" line={0} />
    {/* the assessment table: a long table, a report stack, four officials */}
    <Box p={[0, 1.0, -5.2]} s={[9.2, 0.35, 2.2]} color="#3a2a3a" line={2} />
    <Box p={[-2.6, 1.5, -5.2]} s={[1.6, 0.9, 1.4]} color="#f5f7fa" line={1} />
    <Box p={[-2.5, 1.62, -5.1]} s={[1.4, 0.75, 1.2]} color="#e8e8f0" rot={[0, 0.15, 0]} line={1} />
    <Box p={[2.6, 1.5, -5.2]} s={[1.6, 0.9, 1.4]} color="#dfe8ff" line={1} />
    <Person p={[-5.6, 0, -4.4]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[-1.9, 0, -4.0]} h={3.7} look={official2} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.4 }} />
    <Person p={[1.9, 0, -4.0]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.4 }} />
    <Person p={[5.6, 0, -4.4]} h={3.7} look={official2} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 && t < 27.14 ? <group position={[0, 13.2, -10.2]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[11.4, 0.95]} text="JOINT ASSESSMENT" bg="#101828" fg="#8ae8ff" size={84} frame="#38b6d9" /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.8]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "UN + WORLD BANK", s: 72, c: "#ffd36a" }, { t: "+ EUROPEAN UNION", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 30.20 – 35.23  the growth cut: 7% to 6.62% =================== */
const K6: Key[] = [
  { t: 30.2, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 35.23, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const sK = seg(t, 31.04, 31.59, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 33.03, 33.58, Easing.out(Easing.back(1.7)));
  const drop = seg(t, 33.03, 34.5, Easing.out(Easing.cubic));
  return (<>
    <Cam t={t} keys={K6} impacts={[[33.1, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#200f16" b="#180a10" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2a1218" line={0} />
    {/* the growth chart: a tall green 7% bar, then the red 6.62% bar sinks */}
    <Box p={[-4.2, 4.0, -8.2]} s={[3.2, 8.0, 0.8]} color="#2fd46a" line={2} />
    <Box p={[-4.2, 8.35, -8.2]} s={[3.2, 0.7, 0.9]} color="#f5f7fa" line={1} />
    <Box p={[4.2, 3.31 - drop * 0.69, -8.2]} s={[3.2, 6.62, 0.8]} color="#e5233a" line={2} />
    <Box p={[4.2, 6.97 - drop * 1.38, -8.2]} s={[3.2, 0.7, 0.9]} color="#f5f7fa" line={1} />
    <Box p={[0, 0.18, -8.2]} s={[19.5, 0.36, 1.0]} color="#f5f7fa" line={1} />
    <Person p={[-7.6, 0, -4.2]} h={3.7} look={resident} f={f} pose={{ mood: "worry", arms: "head", lookX: 0.5, nerv: 0.4, sweat: 0.4 }} />
    <Person p={[7.6, 0, -4.2]} h={3.7} look={resident2} f={f} pose={{ mood: "worry", arms: "head", lookX: -0.5, nerv: 0.4 }} />
    {sK > 0.02 && t < 33.03 ? <group position={[0, 13.2, -10.2]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="EXPECTED GROWTH CUT" bg="#101828" fg="#8ae8ff" size={70} frame="#38b6d9" /></group> : null}
    {bK > 0.02 ? <group position={[0, 10.2, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "7% TO 6.62%", s: 84, c: "#ff9a8a" }, { t: "GROWTH THIS YEAR", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S7 35.23 – 42.73  caveat + closing: only an estimate, rebuilding barely begun =================== */
const K7: Key[] = [
  { t: 35.23, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 42.73, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 35.23, 35.78, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 37.58, 38.13, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 39.23, 39.78, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 41.25, 41.8, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[6.5, 8.5, -9.5]} r={3.2} color="#ffd36a" o={0.4} />
    {/* dawn over the skyline: cranes and scaffolds, the rebuild ahead — kept
        clear of the brand sign, which now sits high at y=8.2 */}
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Building p={[-4.6, 0, -12]} s={[3.0, 5.5, 3]} color="#282840" seed={5} />
    <Building p={[4.8, 0, -12]} s={[3.0, 6.2, 3]} color="#202038" seed={9} />
    <Box p={[-1.2, 2.6, -5.2]} s={[0.5, 5.2, 0.5]} color="#c9a227" line={2} />
    <Box p={[-1.2, 5.0, -5.2]} s={[3.4, 0.45, 0.45]} color="#c9a227" line={2} />
    <Box p={[1.6, 1.4, -5.2]} s={[2.6, 2.8, 0.4]} color="#8a7a5a" line={2} />
    <Person p={[-5.4, 0, -5.2]} h={3.85} look={resident} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5, hunch: 0.35 }} />
    <Person p={[5.4, 0, -5.2]} h={3.85} look={resident2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5, hunch: 0.35 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 37.58 ? <group position={[0, 12.4, -10.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "TECHNICAL", s: 76, c: "#ffd36a" }, { t: "ESTIMATE ONLY", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 39.23 ? <group position={[0, 9.4, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="NOT MONEY PROMISED" bg="#2a0f14" fg="#ff9a8a" size={72} frame="#e5233a" /></group> : null}
    {s2K > 0.02 && t < 41.25 ? <group position={[0, 6.6, -9.2]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="REBUILDING BARELY BEGUN" bg="#101828" fg="#8ae8ff" size={64} frame="#38b6d9" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 5.88, 13.34, 15.97, 25.09, 30.2, 35.23, 42.73];
export const FbV26: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a0a18">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#120e20" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0e1622" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d1608" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0e1622">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#180a10" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0c1626">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 5.88 ? "rgba(255,90,90,.05)" : t < 13.34 ? "rgba(255,90,90,.05)" : t < 15.97 ? "rgba(120,190,255,.06)" : t < 25.09 ? "rgba(255,200,110,.06)" : t < 30.2 ? "rgba(120,190,255,.06)" : t < 35.23 ? "rgba(255,90,90,.05)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
