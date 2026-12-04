// FB REEL #30 — "$2.8 Billion. The Gap Between Life and Death."
// On 2 Dec 2026 UN Secretary-General Antonio Guterres warned the famine
// warning signs are "flashing red" across Sudan, South Sudan and Somalia,
// and appealed for donors to close a $2.8 billion funding gap: the three
// countries' life-saving humanitarian plans are not even half funded. The
// UN has allocated $118M from its emergency fund (CERF) and $640M more via
// OCHA country funds. Sudan: 19M+ face acute food insecurity. South Sudan:
// more than half the population in crisis hunger or worse. Somalia: 1.5M
// at emergency levels. FAO/WFP Hunger Hotspots: 13 areas of North Darfur
// and South Kordofan at famine risk through January. In 2017 early warnings
// saved lives; Guterres: "The world must act before it is too late."
// Verified 5 Dec 2026 (UN News 2 Dec; AP 2 Dec via WCIA/Reflector;
// People Daily 3 Dec). FRAMING: the warning is 2 Dec, not 4 Dec (seed
// date was the assignment date); famine RISK, not a declared famine.
// 9:16 720x1280 30fps, 1389 frames (46.22 s voiceover). Production only — parent releases.
// CUTS = [0, 6.19, 13.12, 17.49, 24.7, 32.62, 40.29, 46.22].
// S1 hook / S2 the warning / S3 Sudan 19M / S4 South Sudan + Somalia /
// S5 the money given / S6 payoff: not even half funded / S7 2017 + closing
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

const parent: Look = { skin: "#c98f5f", body: "#5a3a2a", outfit: "shirt", shirt: "#e8dcc8", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const parent2: Look = { skin: "#a06a42", body: "#3a5a3a", outfit: "hoodie", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const official: Look = { skin: "#f2c894", body: "#1d3a6e", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#4a4a55", shoe: "#0c0c12" };
const aidWorker: Look = { skin: "#e8b98d", body: "#5a6e2a", outfit: "shirt", shirt: "#e8e8d8", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV26) ---------- */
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

/* ---------- shared props (same as FbV26) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
/* a cracked dry-earth slab: pale plate with a dark fissure */
const DrySlab: React.FC<{ p: V3; w?: number; d?: number }> = ({ p, w = 9, d = 5 }) => (
  <group position={p}>
    <Box p={[0, 0.12, 0]} s={[w, 0.24, d]} color="#8a6a42" line={2} />
    <Box p={[-1.2, 0.28, 0]} s={[1.4, 0.08, 0.5]} color="#3a2418" rot={[0, 0.5, 0]} line={0} />
    <Box p={[0.9, 0.28, 0.2]} s={[1.8, 0.08, 0.5]} color="#3a2418" rot={[0, -0.4, 0]} line={0} />
    <Box p={[2.6, 0.28, -0.3]} s={[1.2, 0.08, 0.5]} color="#3a2418" rot={[0, 0.9, 0]} line={0} />
  </group>
);
/* an aid crate: wooden box with a pale cross */
const AidCrate: React.FC<{ p: V3; s?: number }> = ({ p, s = 1.6 }) => (
  <group position={p}>
    <Box p={[0, s / 2, 0]} s={[s, s, s]} color="#b98a5a" line={2} />
    <Box p={[0, s / 2, s / 2 + 0.05]} s={[s * 0.5, s * 0.16, 0.08]} color="#f5f7fa" line={0} />
    <Box p={[0, s / 2, s / 2 + 0.05]} s={[s * 0.16, s * 0.5, 0.08]} color="#f5f7fa" line={0} />
  </group>
);

/* =================== S1 0 – 6.19  hook: $2.8 billion, the gap between life and death =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 6.19, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 2.39, 2.94, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.6, 0.09]]} />
    <Lights warm="#ffd9a0" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#3a2a18" b="#2c2012" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#4a3418" line={0} />
    {/* the parched land: cracked slabs, a harsh low sun, three worried figures */}
    <Glow p={[6.5, 8.8, -9.5]} r={3.4} color="#ffb84d" o={0.55} />
    <DrySlab p={[-3.4, 0, -5.4]} w={8} d={4.6} />
    <DrySlab p={[3.6, 0, -5.8]} w={7} d={4.2} />
    <Box p={[-7.6, 0.9, -7.6]} s={[1.2, 1.8, 1.2]} color="#6e5232" rot={[0, 0.3, 0.08]} line={2} />
    <Box p={[7.8, 0.7, -7.4]} s={[1.0, 1.4, 1.0]} color="#6e5232" rot={[0, -0.4, -0.06]} line={2} />
    <Person p={[-4.4, 0, -4.2]} h={3.7} look={parent} f={f} pose={{ mood: "worry", arms: "head", lookX: 0.5, nerv: 0.45, sweat: 0.5 }} />
    <Person p={[0, 0, -4.6]} h={3.85} look={parent2} f={f} pose={{ mood: "worry", arms: "down", lookX: 0, nerv: 0.4, hunch: 0.3 }} />
    <Person p={[4.4, 0, -4.2]} h={3.7} look={aidWorker} f={f} pose={{ mood: "worry", arms: "up", lookX: -0.5, nerv: 0.4 }} />
    {bK > 0.02 && t < 2.39 ? <group position={[0, 12.6, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "$2.8 BILLION", s: 88, c: "#ff9a8a" }, { t: "THE GAP", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 8.6, -9.6]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "BETWEEN LIFE", s: 72, c: "#ffd36a" }, { t: "AND DEATH", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 6.19 – 13.12  the warning: UN chief, signs flashing red =================== */
const K2: Key[] = [
  { t: 6.19, pos: [-1.2, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 13.12, pos: [-0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 9.26, 9.81, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 10.76, 11.31, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[6.4, 0.08]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#14202e" b="#0f1824" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d3a6e" line={0} />
    {/* two UN-blue flags flanking the podium, breaking the empty wall */}
    <Box p={[-7.5, 4.0, -9.8]} s={[0.35, 8.0, 0.35]} color="#8a7a5a" line={1} />
    <Box p={[-7.5, 7.2, -9.8]} s={[1.6, 1.0, 0.15]} color="#38b6d9" line={1} />
    <Box p={[7.5, 4.0, -9.8]} s={[0.35, 8.0, 0.35]} color="#8a7a5a" line={1} />
    <Box p={[7.5, 7.2, -9.8]} s={[1.6, 1.0, 0.15]} color="#38b6d9" line={1} />
    {/* the UN podium: blue backdrop, a desk, the chief speaking */}
    <Box p={[0, 1.1, -5.2]} s={[6.4, 2.2, 2.0]} color="#2a4a8a" line={2} />
    <Box p={[0, 2.35, -5.2]} s={[6.4, 0.3, 2.0]} color="#1d3a6e" line={2} />
    <Box p={[-2.2, 2.65, -5.0]} s={[0.5, 0.6, 0.5]} color="#38b6d9" line={1} />
    <Box p={[2.2, 2.65, -5.0]} s={[0.5, 0.6, 0.5]} color="#38b6d9" line={1} />
    <Person p={[0, 0, -3.4]} h={3.9} look={official} f={f} pose={{ mood: "deadpan", arms: "up", lookX: 0 }} />
    <Person p={[-5.6, 0, -4.2]} h={3.7} look={parent} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, nerv: 0.35 }} />
    <Person p={[5.6, 0, -4.2]} h={3.7} look={parent2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.35 }} />
    {bK > 0.02 && t < 10.76 ? <group position={[0, 13.2, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "FLASHING RED", s: 88, c: "#ff9a8a" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 10.4, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "SUDAN", s: 64, c: "#8ae8ff" }, { t: "SOUTH SUDAN + SOMALIA", s: 56, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 13.12 – 17.49  Sudan: 19 million face acute hunger =================== */
const K3: Key[] = [
  { t: 13.12, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 17.49, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S3 = ({ t, f }: Ctx) => {
  const sK = seg(t, 13.12, 13.67, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 14.46, 15.01, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[13.3, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#33241a" b="#261a12" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3a2418" line={0} />
    {/* a dry field at noon: cracked slabs, empty jerrycans, bowed figures */}
    <DrySlab p={[0, 0, -5.6]} w={11} d={5} />
    <Cyl p={[-6.8, 0.55, -5.0]} rt={0.55} rb={0.55} h={1.1} color="#8a7a5a" line={2} />
    <Cyl p={[6.8, 0.55, -5.0]} rt={0.55} rb={0.55} h={1.1} color="#8a7a5a" line={2} />
    <Person p={[-5.2, 0, -4.2]} h={3.7} look={parent} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.45, nerv: 0.35 }} />
    <Person p={[5.2, 0, -4.2]} h={3.7} look={parent2} f={f} pose={{ mood: "worry", arms: "head", lookX: -0.5, nerv: 0.4, sweat: 0.4 }} />
    {sK > 0.02 && t < 14.46 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.95]} text="IN SUDAN ALONE" bg="#101828" fg="#ffd36a" size={84} frame="#c9a227" /></group> : null}
    {bK > 0.02 ? <group position={[0, 10.2, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "19 MILLION", s: 84, c: "#ff9a8a" }, { t: "ACUTE HUNGER", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 17.49 – 24.70  South Sudan: more than half / Somalia: 1.5M emergency =================== */
const K4: Key[] = [
  { t: 17.49, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 24.7, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 18.8, 19.35, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 20.59, 21.14, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 23.3, 23.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[17.6, 0.08], [20.7, 0.08]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#2c2410" b="#201a0a" unit={2.6} w={60} d={52} />
    <BrickWall p={[0, 5.8, -10.4]} s={[27, 11.6]} a="#4a3421" b="#38260f" />
    {/* two households under one roofline: a queue for aid, crates waiting */}
    <AidCrate p={[-7.4, 0, -7.2]} />
    <AidCrate p={[-5.6, 0, -7.6]} />
    <AidCrate p={[7.4, 0, -7.2]} />
    <AidCrate p={[5.6, 0, -7.6]} />
    <Person p={[-4.6, 0, -4.2]} h={3.7} look={parent} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.35, nerv: 0.35 }} />
    <Person p={[-1.6, 0, -4.6]} h={3.7} look={parent2} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0.3, nerv: 0.3 }} />
    <Person p={[1.6, 0, -4.6]} h={3.7} look={parent} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.3, hunch: 0.35 }} />
    <Person p={[4.6, 0, -4.2]} h={3.7} look={aidWorker} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.7, armR: [0.9, 0.4], lookX: -0.5 }} />
    {bK > 0.02 && t < 20.59 ? <group position={[0, 13.2, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "MORE THAN HALF", s: 76, c: "#ffd36a" }, { t: "THE COUNTRY", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 23.3 ? <group position={[0, 9.9, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.4, 0.95]} text="1.5 MILLION" bg="#2a0f14" fg="#ff9a8a" size={88} frame="#e5233a" /></group> : null}
    {s2K > 0.02 ? <group position={[0, 6.9, -9.4]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="EMERGENCY LEVELS" bg="#101828" fg="#8ae8ff" size={68} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S5 24.70 – 32.62  the money given: $118M + $640M =================== */
const K5: Key[] = [
  { t: 24.7, pos: [-1.0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 32.62, pos: [-0.6, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 26.04, 26.59, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 30.17, 30.72, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[26.1, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1a2432" b="#121a26" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#182636" line={0} />
    {/* the aid warehouse: crates and money stacks on a long table */}
    <Box p={[0, 1.0, -5.2]} s={[9.2, 0.35, 2.2]} color="#3a2a3a" line={2} />
    <Box p={[-3.2, 1.6, -5.2]} s={[2.2, 0.85, 1.6]} color="#2fd46a" line={2} />
    <Box p={[-3.2, 2.15, -5.2]} s={[2.0, 0.5, 1.4]} color="#27ae5a" line={1} />
    <Box p={[3.2, 1.6, -5.2]} s={[2.2, 0.85, 1.6]} color="#2fd46a" line={2} />
    <Box p={[3.2, 2.15, -5.2]} s={[2.0, 0.5, 1.4]} color="#27ae5a" line={1} />
    <AidCrate p={[-7.6, 0, -7.4]} />
    <AidCrate p={[7.6, 0, -7.4]} />
    <Person p={[-5.6, 0, -4.4]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.6, 0, -4.4]} h={3.7} look={aidWorker} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    {bK > 0.02 && t < 30.17 ? <group position={[0, 13.2, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#2fd46a" lines={[{ t: "$118 MILLION", s: 84, c: "#7ae8a0" }, { t: "EMERGENCY FUND", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.8]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "$640 MILLION", s: 84, c: "#ffd36a" }, { t: "MORE FROM AID OFFICES", s: 56, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 32.62 – 40.29  payoff: not even half funded — the $2.8B gap =================== */
const K6: Key[] = [
  { t: 32.62, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 40.29, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 34.0, 34.55, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 35.71, 36.26, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 37.99, 38.54, Easing.out(Easing.back(1.7)));
  const fill = seg(t, 35.71, 38.5, Easing.out(Easing.cubic));
  return (<>
    <Cam t={t} keys={K6} impacts={[[34.1, 0.09], [35.8, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#200f16" b="#180a10" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2a1218" line={0} />
    {/* the funding bar: a tall outline, barely a third filled in green */}
    <Box p={[0, 4.0, -8.2]} s={[7.0, 8.0, 0.8]} color="#101828" line={2} />
    <Box p={[0, 1.4 + fill * 1.3, -8.2]} s={[6.2, 0.6 + fill * 2.6, 0.9]} color="#2fd46a" line={1} />
    <Box p={[0, 0.18, -8.2]} s={[19.5, 0.36, 1.0]} color="#f5f7fa" line={1} />
    <Person p={[-5.8, 0, -4.2]} h={3.7} look={parent} f={f} pose={{ mood: "worry", arms: "head", lookX: 0.5, nerv: 0.4, sweat: 0.4 }} />
    <Person p={[5.8, 0, -4.2]} h={3.7} look={parent2} f={f} pose={{ mood: "worry", arms: "head", lookX: -0.5, nerv: 0.4 }} />
    {bK > 0.02 && t < 35.71 ? <group position={[0, 13.2, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT EVEN HALF", s: 76, c: "#ff9a8a" }, { t: "FUNDED", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 37.99 ? <group position={[0, 10.2, -10]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "$2.8 BILLION GAP", s: 80, c: "#ff9a8a" }, { t: "STILL OPEN", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 ? <group position={[0, 6.9, -9.4]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="THE WORLD MUST ACT NOW" bg="#101828" fg="#ffd36a" size={62} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S7 40.29 – 46.22  2017: early warnings saved lives + closing =================== */
const K7: Key[] = [
  { t: 40.29, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 46.22, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 40.4, 40.95, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 44.0, 44.55, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 45.03, 45.58, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[6.5, 8.5, -9.5]} r={3.2} color="#ffd36a" o={0.4} />
    {/* dawn over the skyline: green shoots in the foreground, the warning answered — brand sign kept high at y=8.2, clear of all props */}
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Building p={[-4.6, 0, -12]} s={[3.0, 5.5, 3]} color="#282840" seed={5} />
    <Building p={[4.8, 0, -12]} s={[3.0, 6.2, 3]} color="#202038" seed={9} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    <Plant p={[-2.4, 0, -5.4]} />
    <Plant p={[2.4, 0, -5.4]} />
    <Person p={[-5.4, 0, -5.2]} h={3.85} look={parent} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5, hunch: 0.3 }} />
    <Person p={[5.4, 0, -5.2]} h={3.85} look={parent2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    {bK > 0.02 && t < 44.0 ? <group position={[0, 12.4, -10.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#2fd46a" lines={[{ t: "IN 2017, EARLY WARNING", s: 64, c: "#7ae8a0" }, { t: "SAVED LIVES", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 45.03 ? <group position={[0, 9.4, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="THE WARNING IS HERE" bg="#2a0f14" fg="#ff9a8a" size={68} frame="#e5233a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 6.19, 13.12, 17.49, 24.7, 32.62, 40.29, 46.22];
export const FbV30: React.FC = () => {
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
      <Grade t={t} shaft={false} tint={t < 6.19 ? "rgba(255,180,80,.05)" : t < 13.12 ? "rgba(120,190,255,.06)" : t < 17.49 ? "rgba(255,180,80,.05)" : t < 24.7 ? "rgba(255,200,110,.06)" : t < 32.62 ? "rgba(120,190,255,.06)" : t < 40.29 ? "rgba(255,90,90,.05)" : "rgba(120,220,140,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
