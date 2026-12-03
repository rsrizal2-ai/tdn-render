// FB REEL #23 — "Four Killed in a Mall":
// On Thursday 3 Dec 2026 a Russian missile hit the roof of a shopping
// centre in Obolon, northern Kyiv, killing four people and setting the
// building on fire (Mayor Vitali Klitschko); at least seven people were
// wounded (Kyiv City Military Administration). It was the third day in a
// row of heavy attacks on the capital. The day before, a wave of Russian
// strikes killed at least 21 people across Ukraine and damaged the German
// embassy and Kyiv's National Opera building. US Secretary of State Marco
// Rubio warned on Wednesday that the war risks spreading to other
// countries, in ways he called "almost unimaginable".
// Verified 4 Dec 2026 (Reuters, 3 Dec 2026, via syndication; Al Jazeera,
// 3 Dec 2026; AP via Military.com, 2 Dec 2026; CNN, 2 Dec 2026).
// Deliberately excluded: the mall's name (single source, Guardian only);
// the "no air-raid warning" detail (single source); the wounded count of
// 26 (city police via Guardian) vs 7 (KCMA via Reuters) vs 20 taken for
// treatment (Al Jazeera) — script uses Reuters' "at least seven";
// the "fifth person killed elsewhere in Kyiv" (single source chain).
// 9:16 720x1280 30fps, 1165 frames (38.74 s voiceover). Production only — parent releases.
// CUTS = [0, 4.41, 10.36, 15.21, 19.47, 22.89, 32.43, 38.74].
// S1 hook / S2 the missile hits the roof / S3 the wounded + the mayor /
// S4 the day before: 21 killed / S5 embassy + opera damaged /
// S6 payoff: Rubio's warning / S7 closing tally + brand
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane, BrickWall } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Arrow3D, Lectern, PressCam, Building, StreetLamp, Barrier } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const civilian: Look = { skin: "#e8b98d", body: "#7a2e2e", outfit: "hoodie", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const civilian2: Look = { skin: "#d9a06a", body: "#2a5e8f", outfit: "hoodie", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const mayor: Look = { skin: "#f2c894", body: "#1d2f4d", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#3a3a44", shoe: "#0c0c12" };
const official: Look = { skin: "#e8b98d", body: "#23233a", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const resident: Look = { skin: "#c98f5f", body: "#5a3a1e", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };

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
/* a small flame: stacked orange cones + glow, flicker is a pure function of t */
const Flame: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => {
  const fl = 1 + 0.12 * Math.sin(t * 9) + 0.06 * Math.sin(t * 23);
  return (
    <group position={p} scale={[s, s * fl, s]}>
      <Cyl p={[0, 0.8, 0]} rt={0.12} rb={0.55} h={1.7} color="#ff7a1a" line={1} />
      <Cyl p={[0, 0.6, 0]} rt={0.08} rb={0.34} h={1.1} color="#ffd23a" line={1} />
      <Glow p={[0, 0.9, 0]} r={1.6} color="#ff7a1a" o={0.4} />
    </group>
  );
};
/* grey smoke puffs rising above a fire, deterministic drift */
const Smoke: React.FC<{ p: V3; t: number; t0: number }> = ({ p, t, t0 }) => {
  const k = clamp((t - t0) / 3);
  return (
    <group position={[p[0] + k * 0.8, p[1] + k * 2.2, p[2]]} scale={[0.75 + k * 0.5, 0.75 + k * 0.5, 1]}>
      <Ball p={[0, 0, 0]} r={0.6} color="#43434e" />
      <Ball p={[0.5, 0.35, 0]} r={0.42} color="#4e4e5a" />
      <Ball p={[-0.42, 0.42, 0]} r={0.38} color="#38383f" />
    </group>
  );
};

/* =================== S1 0 – 4.41  hook: four killed in a mall, third day in a row =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 4.41, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 3.3, 3.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.6, 0.09]]} />
    <Lights warm="#dfe8ff" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#141428" b="#101024" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#131328" line={0} />
    {/* the shopping centre at night: glass front, fascia sign, fire on the roof */}
    <Box p={[0, 3.6, -8.2]} s={[15, 6.4, 2.2]} color="#2a2a44" line={2} />
    <Box p={[0, 2.4, -7.0]} s={[12.5, 3.2, 0.2]} color="#7fb8d9" line={2} />
    <Box p={[-4.2, 2.4, -7.0]} s={[0.9, 3.2, 0.24]} color="#2a2a44" line={1} />
    <Box p={[0, 2.4, -7.0]} s={[0.9, 3.2, 0.24]} color="#2a2a44" line={1} />
    <Box p={[4.2, 2.4, -7.0]} s={[0.9, 3.2, 0.24]} color="#2a2a44" line={1} />
    <Box p={[0, 7.0, -8.2]} s={[16, 0.5, 2.6]} color="#1d1d30" line={2} />
    <Sign p={[0, 5.6, -6.9]} s={[10.5, 0.95]} text="SHOPPING CENTRE" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" />
    <Flame p={[5.2, 7.2, -7.6]} s={1.1} t={t} />
    <Flame p={[6.6, 7.2, -7.8]} s={0.8} t={t} />
    <Smoke p={[5.9, 8.6, -7.8]} t={t} t0={0} />
    <Glow p={[5.9, 7.8, -7.2]} r={3.0} color="#ff7a1a" o={0.45} />
    <Person p={[-4.2, 0, -4.2]} h={3.7} look={civilian} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.5, nerv: 0.5, sweat: 0.5 }} />
    <Person p={[4.2, 0, -4.2]} h={3.7} look={civilian2} f={f} pose={{ mood: "shock", arms: "up", lookX: -0.5, nerv: 0.4 }} />
    {bK > 0.02 && t < 3.3 ? <group position={[0, 12.6, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "4 KILLED", s: 96, c: "#ff9a8a" }, { t: "IN A MALL", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 8.6, -9.6]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "THIRD DAY", s: 76, c: "#8ae8ff" }, { t: "IN A ROW", s: 76, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 4.41 – 10.36  the strike: missile hits the roof, building on fire =================== */
const K2: Key[] = [
  { t: 4.41, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 10.36, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 4.98, 5.53, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 6.6, 7.15, Easing.out(Easing.back(1.7)));
  /* the missile dives from the sky to the roof between 4.6 and 5.6, then the fire takes over */
  const mk = seg(t, 4.6, 5.6);
  const mx = lerp(7.5, 0.8, mk), my = lerp(15.5, 7.6, mk);
  const fireK = seg(t, 5.6, 6.4);
  return (<>
    <Cam t={t} keys={K2} impacts={[[5.6, 0.14]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#1a1428" b="#140f20" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1c1830" line={0} />
    {/* the mall roof, struck: the missile, then flames where it landed */}
    <Box p={[0, 3.6, -8.2]} s={[15, 6.4, 2.2]} color="#2a2a44" line={2} />
    <Box p={[0, 7.0, -8.2]} s={[16, 0.5, 2.6]} color="#1d1d30" line={2} />
    <Box p={[0.8, 7.35, -8.2]} s={[2.6, 0.5, 2.2]} color="#0c0c14" line={1} />
    {t < 5.6 ? <group position={[mx, my, -7.0]} rotation={[0, 0, -0.85]}>
      <Cyl p={[0, 0, 0]} rt={0.34} rb={0.34} h={2.6} color="#c0c6d4" line={2} />
      <Cyl p={[0, 1.6, 0]} rt={0.02} rb={0.34} h={0.9} color="#8a8a9a" line={2} />
      <Glow p={[0, -1.7, 0]} r={1.1} color="#ff7a1a" o={0.6} />
    </group> : null}
    {fireK > 0.02 ? <group scale={[fireK, fireK, 1]}>
      <Flame p={[0.2, 7.2, -7.6]} s={1.3} t={t} />
      <Flame p={[1.8, 7.2, -7.8]} s={1.0} t={t} />
      <Flame p={[-1.2, 7.2, -7.8]} s={0.9} t={t} />
      <Smoke p={[0.8, 8.6, -7.8]} t={t} t0={5.6} />
      <Glow p={[0.8, 7.8, -7.2]} r={3.6} color="#ff7a1a" o={0.5} />
    </group> : null}
    <Person p={[-4.4, 0, -4.2]} h={3.7} look={civilian} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.5, nerv: 0.5, sweat: 0.5 }} />
    <Person p={[4.6, 0, -4.2]} h={3.7} look={civilian2} f={f} pose={{ mood: "worry", arms: "up", lookX: -0.5, hunch: 0.3, nerv: 0.4 }} />
    {bK > 0.02 && t < 6.6 ? <group position={[0, 13.2, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "MISSILE HIT", s: 80, c: "#ff9a8a" }, { t: "THE ROOF", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.4, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="OBOLON · NORTHERN KYIV" bg="#101828" fg="#8ae8ff" size={72} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S3 10.36 – 15.21  the toll: at least seven wounded, the mayor confirms =================== */
const K3: Key[] = [
  { t: 10.36, pos: [1.2, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 15.21, pos: [0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 11.64, 12.19, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 13.59, 14.14, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[11.7, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#14202e" b="#0f1824" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#182636" line={0} />
    {/* the street outside the mall: lamps, a barrier, the mayor at the lectern */}
    <StreetLamp p={[-8.4, 0, -5.0]} h={5.2} />
    <StreetLamp p={[8.4, 0, -5.0]} h={5.2} flip />
    <Barrier p={[-3.4, 0, -3.2]} w={3.4} />
    <Barrier p={[3.6, 0, -3.2]} w={3.4} rotY={0.12} />
    <Lectern p={[2.9, 0, -4.6]} h={2.3} color="#1d2f4d" label="KYIV" />
    <Person p={[-1.9, 0, -5.0]} h={3.85} look={mayor} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.4 }} />
    <Person p={[-5.2, 0, -4.4]} h={3.7} look={civilian2} f={f} pose={{ mood: "worry", arms: "head", lookX: 0.5, nerv: 0.4, sweat: 0.4 }} />
    <Person p={[5.2, 0, -4.4]} h={3.7} look={civilian} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5, hunch: 0.3 }} />
    <PressCam p={[-8.6, 1.4, -3.4]} s={1.6} />
    <PressCam p={[8.6, 1.4, -3.4]} s={1.6} />
    {bK > 0.02 && t < 13.59 ? <group position={[0, 13.2, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "AT LEAST 7", s: 80, c: "#ff9a8a" }, { t: "WOUNDED", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.2, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="KLITSCHKO: 4 DEAD" bg="#101828" fg="#ffd36a" size={80} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S4 15.21 – 19.47  the day before: 21 killed across Ukraine =================== */
const K4: Key[] = [
  { t: 15.21, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 19.47, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 17.56, 18.11, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[17.6, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={58} d={48} />
    <BrickWall p={[0, 5.8, -10.4]} s={[27, 11.6]} a="#4a3421" b="#38260f" />
    {/* a somber wall of remembrance: one candle flame for each of the 21 */}
    <Box p={[0, 1.6, -5.2]} s={[11.5, 0.4, 1.6]} color="#3a2a1a" line={2} />
    {[-4.8, -2.4, 0, 2.4, 4.8].map((x, i) => (
      <group key={i}>
        <Cyl p={[x, 2.1, -5.2]} rt={0.22} rb={0.26} h={0.9} color="#f5f2e6" line={1} />
        <Flame p={[x, 2.55, -5.2]} s={0.32} t={t} />
      </group>
    ))}
    <Glow p={[0, 3.4, -4.6]} r={3.2} color="#ffd36a" o={0.28} />
    <Person p={[-4.5, 0, -4.2]} h={3.7} look={resident} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5, hunch: 0.4 }} />
    <Person p={[4.5, 0, -4.2]} h={3.7} look={civilian2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5, hunch: 0.4 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "21 KILLED", s: 84, c: "#ff9a8a" }, { t: "THE DAY BEFORE", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 19.47 – 22.89  embassy and opera damaged =================== */
const K5: Key[] = [
  { t: 19.47, pos: [-1.0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 22.89, pos: [-0.6, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const sK = seg(t, 20.01, 20.56, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 21.6, 22.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[20.1, 0.08]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#200f16" b="#180a10" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2a1218" line={0} />
    {/* two damaged landmarks: the embassy (flag pole snapped) and the opera house (dome cracked) */}
    <Building p={[-5.4, 0, -8.0]} s={[5.5, 6.5, 3]} color="#23233a" seed={3} />
    <Cyl p={[-5.4, 7.6, -8.0]} rt={0.06} rb={0.06} h={2.2} color="#8a8a9a" line={1} rot={[0, 0, 0.5]} />
    <Box p={[-4.6, 8.2, -8.0]} s={[1.3, 0.8, 0.1]} color="#2a2a44" line={1} rot={[0, 0, 0.5]} />
    <Building p={[5.4, 0, -8.0]} s={[5.5, 5.5, 3]} color="#282840" seed={7} />
    <Ball p={[5.4, 6.2, -8.0]} r={1.7} color="#3a3a55" />
    <Box p={[5.4, 5.4, -8.0]} s={[3.6, 0.7, 3.1]} color="#23233a" line={2} />
    <Box p={[3.4, 4.6, -7.6]} s={[1.4, 0.5, 0.4]} color="#0c0c14" line={1} rot={[0, 0, 0.4]} />
    <Glow p={[-5.4, 7.0, -7.2]} r={2.0} color="#ff7a1a" o={0.25} />
    <Glow p={[5.4, 6.2, -7.2]} r={2.0} color="#ff7a1a" o={0.25} />
    <Person p={[-4.6, 0, -4.0]} h={3.7} look={civilian} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.5, nerv: 0.5 }} />
    <Person p={[4.6, 0, -4.0]} h={3.7} look={resident} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5, hunch: 0.3 }} />
    {sK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="GERMAN EMBASSY DAMAGED" bg="#2a0f14" fg="#ff9a8a" size={70} frame="#e5233a" /></group> : null}
    {s2K > 0.02 ? <group position={[0, 9.4, -9.6]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="NATIONAL OPERA DAMAGED" bg="#101828" fg="#8ae8ff" size={70} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S6 22.89 – 32.43  payoff: Rubio warns the war could spread =================== */
const K6: Key[] = [
  { t: 22.89, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 32.43, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 23.76, 24.31, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 26.73, 27.28, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 31.57, 32.12, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[23.9, 0.08], [26.8, 0.09]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#14202e" b="#0f1824" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#182636" line={0} />
    {/* the briefing room: a big dark screen, the US diplomat at the lectern */}
    <Box p={[0, 7.2, -9.8]} s={[10.5, 5.2, 0.3]} color="#0b0d1a" line={2} />
    <Glow p={[0, 7.2, -9.2]} r={3.4} color="#38b6d9" o={0.25} />
    <Lectern p={[2.9, 0, -4.6]} h={2.3} color="#1d2f4d" label="USA" />
    <Person p={[-1.9, 0, -5.0]} h={3.85} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.4 }} />
    <Person p={[-5.2, 0, -4.4]} h={3.7} look={civilian2} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.2, 0, -4.4]} h={3.7} look={civilian} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    <PressCam p={[-8.6, 1.4, -3.4]} s={1.6} />
    <PressCam p={[8.6, 1.4, -3.4]} s={1.6} />
    {bK > 0.02 && t < 26.73 ? <group position={[0, 13.2, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "WARNING FROM", s: 72, c: "#8ae8ff" }, { t: "WASHINGTON", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 && t < 31.57 ? <group position={[0, 12.9, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "THE WAR COULD", s: 76, c: "#ff9a8a" }, { t: "SPREAD", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 8.4, -9.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="ALMOST UNIMAGINABLE" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S7 32.43 – 38.74  closing tally + brand =================== */
const K7: Key[] = [
  { t: 32.43, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 38.74, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 32.61, 33.16, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 36.5, 37.05, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 37.52, 38.07, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[6.5, 8.5, -9.5]} r={3.2} color="#ffd36a" o={0.4} />
    {/* dawn over the skyline: the city stands, battered */}
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Building p={[-4.6, 0, -12]} s={[3.0, 5.5, 3]} color="#282840" seed={5} />
    <Building p={[4.8, 0, -12]} s={[3.0, 6.2, 3]} color="#202038" seed={9} />
    <Flame p={[0, 1.1, -5.2]} s={1.0} t={t} />
    <Smoke p={[0, 2.4, -5.2]} t={t} t0={32.43} />
    <Person p={[-5.4, 0, -5.2]} h={3.85} look={civilian} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5, hunch: 0.35 }} />
    <Person p={[5.4, 0, -5.2]} h={3.85} look={civilian2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5, hunch: 0.35 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 36.5 ? <group position={[0, 12.4, -10.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "4 DEAD IN A MALL", s: 68, c: "#ff9a8a" }, { t: "21 THE DAY BEFORE", s: 64, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 && t < 37.52 ? <group position={[0, 8.4, -9.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="REACHING FURTHER" bg="#101828" fg="#ff9a8a" size={76} frame="#e5233a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 3.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 4.41, 10.36, 15.21, 19.47, 22.89, 32.43, 38.74];
export const FbV23: React.FC = () => {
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
      <Grade t={t} shaft={false} tint={t < 4.41 ? "rgba(255,90,90,.05)" : t < 10.36 ? "rgba(255,90,90,.05)" : t < 15.21 ? "rgba(120,190,255,.06)" : t < 19.47 ? "rgba(255,200,110,.06)" : t < 22.89 ? "rgba(255,90,90,.05)" : t < 32.43 ? "rgba(120,190,255,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
