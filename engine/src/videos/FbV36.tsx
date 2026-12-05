// FB REEL #36 — "12 Camps Underwater" (FALLBACK F1 for the FB 08:00 slot, 6 Dec 2026)
// TIMING GATE: the assigned story (Nidal Hasan firing-squad execution, scheduled
// 1:00 pm CT Sat 5 Dec = 03:00 WITA Sun 6 Dec) had NO confirmed outcome at run
// start (~02:49 WITA — the execution was still ~11 min away; every live source
// only confirmed it was "set to proceed"). Per the gate, the Hasan story was NOT
// scripted as done. Fallback F1 used instead.
// Story: heavy rain flooded 12 displacement camps across Gaza overnight, hitting
// 4,000+ displaced people (Gaza Government Media Office, Saturday statement;
// reported by Al Jazeera + Madhyamam + Demócrata + Particle). WHO (Geneva briefing
// Fri 4 Dec, Dr Reinhilde Van De Weerdt): 570+ suspected meningitis cases since
// mid-October — 4x last year's total — 3 deaths, 70% babies under one (UN News,
// UNOG Newsroom, Petra/Fana, PressTV). ~1.4M people in tents (UNICEF via CBS).
// NOT used: the single-source "20,000 tents" figure. Tone: respectful, no comedy,
// no victim identification, no graphic detail.
// 9:16 720x1280 30fps, 1362 frames (45.30 s voiceover). Production only — parent releases.
// CUTS = [0, 3.84, 9.30, 15.77, 25.62, 30.32, 34.72, 39.24, 43.85, 45.30].
// S1 hook 12 CAMPS UNDERWATER / S2 4,000+ hit as they slept / S3 soaked mattresses,
// sewage water, rain keeps falling / S4 PAYOFF (middle): WHO 570 meningitis cases,
// 4x last year / S5 3 died, 70% babies under one / S6 more than a million still in
// tents / S7 aid: shelter supplies must get in now / S8 winter is already here /
// S9 closing recap + brand sign.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane, BrickWall } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Building, Extrude } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const reporter: Look = { skin: "#d9a06a", body: "#2a5e8f", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const mother: Look = { skin: "#c98f5f", body: "#7a2a4a", outfit: "shirt", shirt: "#ffd36a", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const medic: Look = { skin: "#f2c894", body: "#2a5e8f", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const child: Look = { skin: "#e8b98d", body: "#5a7a2a", outfit: "shirt", shirt: "#e8e0c8", hair: "short", hairColor: "#4a3520", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV33) ---------- */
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

/* ---------- shared props (same as FbV33) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);

/* deterministic rain streaks: pure function of t, no Math.random */
const RainStreaks: React.FC<{ t: number; n?: number }> = ({ t, n = 22 }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const x = -9.5 + ((i * 37) % 19);
      const fall = (t * 7 + i * 1.7) % 12;
      const y = 11.5 - fall;
      const zz = -9 + (i % 4);
      return <Box key={i} p={[x, y, zz]} s={[0.07, 1.0, 0.07]} color="#9fc8e8" line={0} />;
    })}
  </>
);

/* an A-frame tent: triangular prism + dark entrance flap */
const Tent: React.FC<{ p: V3; color?: string; s?: number }> = ({ p, color = "#d8c690", s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Extrude pts={[[-2.2, 0], [2.2, 0], [0, 2.6]]} depth={2.6} color={color} line={2} />
    <Box p={[0, 0.85, 1.35]} s={[1.1, 1.7, 0.1]} color="#2c2c34" line={1} />
  </group>
);

/* flood water slab */
const Water: React.FC<{ p: V3; w: number; d: number }> = ({ p, w, d }) => (
  <Box p={p} s={[w, 0.7, d]} color="#1e5e8f" line={2} />
);

/* =================== S1 0 – 3.84  hook: 12 camps underwater =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 3.84, pos: [0, 4.2, 16.6], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.55, 0.09]]} />
    <Lights warm="#cfe8ff" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#0e1a28" b="#0a141f" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#12233a" line={0} />
    <Glow p={[0, 8.6, -10.6]} r={4.6} color="#38b6d9" o={0.35} />
    <RainStreaks t={t} />
    {/* tents half-sunk in flood water */}
    <Tent p={[-5.6, 0.7, -8.6]} color="#8a7a5a" s={0.9} />
    <Tent p={[5.8, 0.7, -8.8]} color="#7a6a4a" s={0.85} />
    <Water p={[0, 0.35, -5.4]} w={24} d={9} />
    <Person p={[-4.6, 0.7, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0.7, -4.2]} h={3.7} look={mother} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5, sweat: 0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.7, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#0a2436" frame="#38b6d9" lines={[{ t: "12 CAMPS", s: 100, c: "#8ae8ff" }, { t: "UNDERWATER", s: 84, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 3.84 – 9.30  4,000+ hit as they slept =================== */
const K2: Key[] = [
  { t: 3.84, pos: [-1.2, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 9.3, pos: [-0.8, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 4.1, 4.65, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[4.25, 0.08]]} />
    <Lights warm="#cfe8ff" />
    <Floor kind="tile" a="#0e1a28" b="#0a141f" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#12233a" line={0} />
    <RainStreaks t={t} />
    <Tent p={[-6.0, 0.7, -8.4]} color="#8a7a5a" s={1.0} />
    <Tent p={[6.2, 0.7, -8.6]} color="#6a5a42" s={0.95} />
    <Tent p={[0, 0.7, -9.6]} color="#7a6a4a" s={0.8} />
    <Water p={[0, 0.35, -5.2]} w={25} d={10} />
    {/* a mattress floating in the water */}
    <Box p={[-1.8, 0.85, -5.0]} s={[3.4, 0.35, 1.8]} color="#b8a888" line={2} />
    <Person p={[-5.2, 0.7, -4.2]} h={3.7} look={mother} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0.5, sweat: 0.6 }} />
    <Person p={[1.6, 0.7, -4.0]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.6 }} />
    <Person p={[5.4, 0.7, -4.2]} h={1.9} look={child} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0a2436" frame="#38b6d9" lines={[{ t: "4,000+ PEOPLE", s: 88, c: "#8ae8ff" }, { t: "HIT AS THEY SLEPT", s: 60, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 9.30 – 15.77  soaked mattresses, sewage water, rain keeps falling =================== */
const K3: Key[] = [
  { t: 9.3, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 15.77, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 9.6, 10.15, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 13.4, 13.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[9.85, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#3a2c1c" b="#2c2114" unit={2.6} w={58} d={48} />
    <BrickWall p={[0, 5.8, -10.4]} s={[27, 11.6]} a="#4a3826" b="#382a1c" />
    <RainStreaks t={t} n={14} />
    {/* inside the tent: a soaked mattress, murky water pooling on the floor */}
    <Tent p={[0, 0, -9.2]} color="#a8906a" s={1.6} />
    <Water p={[0, 0.2, -5.6]} w={20} d={8} />
    <Box p={[-3.4, 0.55, -5.2]} s={[4.2, 0.4, 2.2]} color="#8a7a5a" line={2} />
    <Box p={[3.6, 0.55, -5.4]} s={[3.6, 0.4, 2.0]} color="#6a5a42" line={2} />
    <Person p={[-5.2, 0.4, -4.0]} h={3.7} look={mother} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0.5, sweat: 0.7, hunch: 0.25 }} />
    <Person p={[5.2, 0.4, -4.0]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 13.4 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#241a08" frame="#e8a33c" lines={[{ t: "SOAKED", s: 96, c: "#ffcf7a" }, { t: "MATTRESSES", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.7, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="RAIN WILL KEEP FALLING" bg="#0a2436" fg="#8ae8ff" size={62} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S4 15.77 – 25.62  PAYOFF (middle): WHO 570 meningitis cases, 4x last year =================== */
const K4: Key[] = [
  { t: 15.77, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 25.62, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 17.7, 18.25, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 21.6, 22.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[17.85, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={58} d={48} />
    {/* the clinic: pale building with a cross sign — NO back wall here, the
        wall hid the building in stills round 1 (empty payoff scene) */}
    <Building p={[-8.5, 0, -12.5]} s={[3.5, 7.0, 3]} color="#2a3550" seed={2} />
    <Building p={[8.5, 0, -12.5]} s={[3.5, 7.5, 3]} color="#2a3550" seed={8} />
    <Building p={[0, 0, -12.2]} s={[8.5, 8.5, 3]} color="#e8e4d8" seed={5} />
    <Box p={[-1.2, 6.4, -10.6]} s={[1.6, 0.5, 0.3]} color="#e5233a" line={1} />
    <Box p={[-1.2, 6.4, -10.6]} s={[0.5, 1.6, 0.3]} color="#e5233a" line={1} />
    <Box p={[0, 0.25, -8.2]} s={[10.5, 0.5, 2.4]} color="#3a3a4a" line={1} />
    <Glow p={[0, 8.6, -9.6]} r={3.0} color="#ffd36a" o={0.3} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={medic} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "570 CASES", s: 96, c: "#ff9a8a" }, { t: "MENINGITIS", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="FOUR TIMES LAST YEAR" bg="#101828" fg="#ffd36a" size={68} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S5 25.62 – 30.32  three died; 70% are babies under one =================== */
const K5: Key[] = [
  { t: 25.62, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 30.32, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 25.9, 26.45, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 28.3, 28.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[26.05, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1c1430" b="#150e24" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2246" line={0} />
    <Glow p={[0, 5.5, -9.6]} r={3.5} color="#ffd36a" o={0.25} />
    <Glow p={[0, 8.6, -10.6]} r={4.0} color="#ffd36a" o={0.3} />
    {/* tents flank the family — round 1 was a near-empty dark void */}
    <Tent p={[-6.6, 0, -8.4]} color="#8a7a5a" s={0.9} />
    <Tent p={[6.6, 0, -8.4]} color="#7a6a4a" s={0.9} />
    <Plant p={[-7.0, 0, -5.0]} />
    <Plant p={[7.0, 0, -5.0]} />
    <Person p={[-4.8, 0, -4.2]} h={3.7} look={mother} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0.5, sweat: 0.5 }} />
    <Person p={[-1.6, 0, -3.8]} h={1.9} look={child} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0.5 }} />
    <Person p={[4.8, 0, -4.2]} h={3.7} look={medic} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 28.3 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "3 PEOPLE DIED", s: 88, c: "#ff9a8a" }, { t: "SO FAR", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "70% ARE BABIES", s: 84, c: "#ffd36a" }, { t: "UNDER ONE YEAR OLD", s: 58, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 30.32 – 34.72  more than a million still in tents =================== */
const K6: Key[] = [
  { t: 30.32, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 34.72, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 30.6, 31.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[30.75, 0.09]]} />
    <Lights warm="#cfe8ff" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#0e1a28" b="#0a141f" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#12233a" line={0} />
    <RainStreaks t={t} n={16} />
    {/* the tent city stretches to the horizon */}
    <Tent p={[-6.6, 0.7, -8.4]} color="#8a7a5a" s={0.95} />
    <Tent p={[-3.4, 0.7, -9.4]} color="#6a5a42" s={0.85} />
    <Tent p={[0.6, 0.7, -8.6]} color="#a8906a" s={1.0} />
    <Tent p={[4.8, 0.7, -9.6]} color="#7a6a4a" s={0.8} />
    <Tent p={[6.8, 0.7, -8.6]} color="#8a7a5a" s={0.9} />
    <Water p={[0, 0.35, -5.4]} w={25} d={9} />
    <Person p={[-5.4, 0.7, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0.7, -4.2]} h={3.7} look={mother} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#0a2436" frame="#38b6d9" lines={[{ t: "MORE THAN A MILLION", s: 62, c: "#8ae8ff" }, { t: "STILL IN TENTS", s: 80, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S7 34.72 – 39.24  aid: shelter supplies must get in now =================== */
const K7: Key[] = [
  { t: 34.72, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 39.24, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const sK = seg(t, 35.0, 35.55, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 37.2, 37.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[35.15, 0.08], [37.35, 0.08]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#3a4a14" b="#2c380e" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2c3a10" line={0} />
    {/* the aid road + truck with supply crates */}
    <Box p={[0, 0.07, -5.4]} s={[27, 0.14, 3.2]} color="#2c2c34" line={0} />
    {[-10, -5.5, -1, 3.5, 8].map((x, i) => (
      <Box key={i} p={[x, 0.16, -5.4]} s={[2.0, 0.05, 0.35]} color="#ffd36a" line={0} />
    ))}
    <Box p={[2.1, 2.6, -7.8]} s={[5.0, 3.0, 2.2]} color="#f5f7fa" line={2} />
    <Box p={[5.6, 2.0, -7.8]} s={[1.7, 1.9, 2.1]} color="#2a5e8f" line={2} />
    <Box p={[3.3, 0.85, -7.8]} s={[7.6, 0.5, 2.0]} color="#22222c" line={1} />
    <Box p={[0.2, 0.45, -7.8]} s={[0.95, 0.9, 2.25]} color="#101016" line={1} />
    <Box p={[3.4, 0.45, -7.8]} s={[0.95, 0.9, 2.25]} color="#101016" line={1} />
    <Box p={[6.0, 0.45, -7.8]} s={[0.95, 0.9, 2.25]} color="#101016" line={1} />
    {/* red cross on the cargo — marks it as an aid truck */}
    <Box p={[2.1, 2.6, -6.65]} s={[1.4, 0.45, 0.1]} color="#e5233a" line={1} />
    <Box p={[2.1, 2.6, -6.65]} s={[0.45, 1.4, 0.1]} color="#e5233a" line={1} />
    <Box p={[-6.4, 0.6, -7.6]} s={[1.6, 1.2, 1.6]} color="#c9a227" line={2} />
    <Box p={[-6.4, 1.8, -7.6]} s={[1.3, 1.2, 1.3]} color="#8a6a1a" line={2} />
    <Box p={[-4.4, 0.6, -7.8]} s={[1.6, 1.2, 1.6]} color="#2f8c5a" line={2} />
    <Person p={[-4.4, 0, -3.5]} h={3.7} look={medic} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.9, 0, -3.5]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.6 }} />
    {sK > 0.02 && t < 37.2 ? <group position={[0, 12.9, -10.2]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 1.0]} text="SHELTER SUPPLIES" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" /></group> : null}
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#0a2436" frame="#38b6d9" lines={[{ t: "MUST GET IN NOW", s: 80, c: "#8ae8ff" }, { t: "BEFORE THE NEXT STORM", s: 56, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S8 39.24 – 43.85  winter is not coming — it is already here =================== */
const K8: Key[] = [
  { t: 39.24, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 43.85, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S8 = ({ t, f }: Ctx) => {
  const bK = seg(t, 39.5, 40.05, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 42.4, 42.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} impacts={[[39.65, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#0e1a28" b="#0a141f" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#12233a" line={0} />
    <Glow p={[0, 6.8, -10.6]} r={4.4} color="#38b6d9" o={0.35} />
    <RainStreaks t={t} n={18} />
    <Tent p={[-5.8, 0.7, -8.6]} color="#8a7a5a" s={0.95} />
    <Tent p={[5.9, 0.7, -8.8]} color="#7a6a4a" s={0.9} />
    <Water p={[0, 0.35, -5.4]} w={24} d={9} />
    <Person p={[-5.2, 0.7, -4.2]} h={3.7} look={mother} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0.5, sweat: 0.5 }} />
    <Person p={[5.2, 0.7, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 42.4 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0a2436" frame="#38b6d9" lines={[{ t: "WINTER IS NOT COMING", s: 64, c: "#8ae8ff" }, { t: "IT IS ALREADY HERE", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="IT IS ALREADY HERE" bg="#101828" fg="#8ae8ff" size={72} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S9 43.85 – 45.30  closing recap + brand =================== */
const K9: Key[] = [
  { t: 43.85, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 45.3, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S9 = ({ t, f }: Ctx) => {
  const bK = seg(t, 44.0, 44.4, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 44.5, 44.9, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K9} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[0, 6.8, -10.6]} r={4.4} color="#38b6d9" o={0.4} />
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Building p={[0, 0, -13]} s={[4.2, 5.0, 3]} color="#1a2440" seed={11} />
    <Person p={[-5.2, 0, -5.2]} h={3.85} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.2, 0, -5.2]} h={3.85} look={mother} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 44.5 ? <group position={[0, 12.6, -10.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0a2436" frame="#38b6d9" lines={[{ t: "12 CAMPS", s: 88, c: "#8ae8ff" }, { t: "UNDERWATER", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 3.84, 9.3, 15.77, 25.62, 30.32, 34.72, 39.24, 43.85, 45.3];
export const FbV36: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a141f">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a141f" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#2c2114" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#121c30">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#150e24" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a141f">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#1a2008" trans="flash">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0a141f" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#121c30">{(c) => <S9 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 3.84 ? "rgba(56,182,217,.07)" : t < 9.3 ? "rgba(56,182,217,.07)" : t < 15.77 ? "rgba(255,190,90,.05)" : t < 25.62 ? "rgba(255,200,110,.05)" : t < 30.32 ? "rgba(255,150,140,.05)" : t < 34.72 ? "rgba(56,182,217,.06)" : t < 39.24 ? "rgba(140,220,120,.05)" : t < 43.85 ? "rgba(56,182,217,.07)" : "rgba(56,182,217,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
