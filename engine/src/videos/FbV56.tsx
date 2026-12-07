// FB REEL #56 — "Schumer Is Quitting in 2028"
// FB 00:00 slot, premake 7 Dec 2026. Senate Democratic leader Chuck
// Schumer, 76, announced Sunday 6 Dec (NYT interview + New York speech)
// he will not seek reelection in 2028, ending a career begun in 1974
// (NY State Assembly age 23; House 1981-1999; Senate since 1999).
// Days earlier Democrats reelected him leader 38-12 over Chris Van
// Hollen; in January he becomes majority leader of a 56-44 Senate.
// "It is time to pass the torch" — but not by throwing it: final two
// years mentoring the next generation, leaves Jan 2029 after 30 years
// as senator. Verified 7 Dec 2026: Reuters, USA Today, NY Post, Fox
// News, Democrat and Chronicle (>=2 independent, gate passed).
// Hook-first (76 / nearly 50 years / quitting), payoff (just reelected
// leader, majority leader in January — yet quitting) in the middle.
// 9:16 720x1280 30fps, 1163 frames (38.69 s voiceover). Production only.
// CUTS = [0, 4.72, 10.22, 12.98, 18.50, 22.83, 27.29, 32.98, 38.69].
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, CanvasPlane, Ball, Cyl } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Building, StreetLamp, Lectern, PressCam } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const senatorA: Look = { skin: "#e8b98d", body: "#2a4a8e", outfit: "blazer", shirt: "#3a5e9e", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const senatorB: Look = { skin: "#c98f5f", body: "#7a2a4a", outfit: "blazer", shirt: "#8e3a5e", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const schumer: Look = { skin: "#e8b98d", body: "#2a2a3a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV50/FbV48) ---------- */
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

const Capitol = () => (<>
  <Building p={[-8.6, 0, -12.5]} s={[4.6, 6.2, 3]} color="#2c3a5e" seed={4} />
  <Building p={[8.6, 0, -12.5]} s={[4.6, 6.2, 3]} color="#2c3a5e" seed={6} />
  <Box p={[0, 2.6, -12.8]} s={[11.5, 5.2, 2.6]} color="#d8deea" line={1} />
  {[-4.8,-3.2,-1.6,0,1.6,3.2,4.8].map((x)=><Box key={x} p={[x,2.6,-11.3]} s={[0.55,5.2,0.55]} color="#f2f5fa" line={0} />)}
  <Box p={[0, 5.55, -12.4]} s={[12.4, 0.7, 3.2]} color="#b9c4da" line={1} />
  <Cyl p={[0, 6.45, -12.6]} rt={1.85} rb={2.15} h={1.1} color="#c9d4e8" line={1} />
  <Ball p={[0, 7.85, -12.6]} r={1.95} color="#e8eef8" s={[1, 0.92, 0.72]} />
  <Cyl p={[0, 10.35, -12.6]} rt={0.16} h={1.5} color="#c9a227" line={0} />
  <Glow p={[0, 11.25, -12.4]} r={0.65} color="#ffd36a" o={0.55} />
  <Box p={[-6.9, 7.6, -10.8]} s={[0.14, 4.6, 0.14]} color="#8a94a8" line={0} />
  <Box p={[-6.05, 9.35, -10.8]} s={[1.6, 0.95, 0.08]} color="#2a4a9e" line={0} />
  <Box p={[-6.05, 8.95, -10.72]} s={[1.6, 0.22, 0.08]} color="#e5233a" line={0} />
  <Box p={[6.9, 7.6, -10.8]} s={[0.14, 4.6, 0.14]} color="#8a94a8" line={0} />
  <Box p={[6.05, 9.35, -10.8]} s={[1.6, 0.95, 0.08]} color="#e5233a" line={0} />
  <Box p={[6.05, 8.95, -10.72]} s={[1.6, 0.22, 0.08]} color="#f5f7fa" line={0} />
</>);
const Torch = ({ p }: { p: V3 }) => (
  <group position={p}>
    <Cyl p={[0, -0.25, 0]} rt={0.11} rb={0.17} h={2.1} color="#6e4520" line={1} />
    <Cyl p={[0, 0.85, 0]} rt={0.3} rb={0.16} h={0.35} color="#c9a227" line={1} />
    <Ball p={[0, 1.35, 0]} r={0.34} color="#ffb84a" s={[0.72, 1.45, 0.72]} />
    <Glow p={[0, 1.3, 0.25]} r={1.25} color="#ff9a3a" o={0.6} />
  </group>
);
const Trio = ({ f, moodA = "shock", moodB = "shock" }: { f: number; moodA?: string; moodB?: string }) => (<>
  <Person p={[0, 0, -3.4]} h={4.7} look={schumer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.45], lookX: 0 }} />
  <Lectern p={[0, 0, -2.35]} h={1.7} color="#1c2a4a" label="SENATE" />
  <Person p={[-3.35, 0, -2.8]} h={4.45} look={senatorA} f={f} pose={{ mood: moodA as never, arms: "chest", nerv: 0.45, lookX: 0.5 }} />
  <Person p={[3.35, 0, -2.8]} h={4.45} look={senatorB} f={f} pose={{ mood: moodB as never, arms: "chest", nerv: 0.45, lookX: -0.5 }} />
</>);
const B = ({ k, lines, frame = "#c9a227" }: { k: number; lines: { t: string; s?: number; c?: string }[]; frame?: string }) =>
  k > 0.02 ? <group position={[0, 11.9, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const camK = (a: number, b: number): Key[] => [
  { t: a, pos: [0, 4.35, 11.9], look: [0, 4.55, -6], fov: 60 },
  { t: b, pos: [0, 4.2, 10.9], look: [0, 4.55, -6], fov: 58 },
];

/* S1 0-4.72 hook */
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={camK(0, 4.72)} impacts={[[0.25, 0.1], [3.45, 0.11]]} />
  <Lights warm="#ffe9c4" />
  <Floor kind="marble" a="#3a4a72" b="#2c3a5c" unit={2.6} w={58} d={48} />
  <Capitol />
  <Trio f={f} />
  {t < 3.3 ? <B k={1} frame="#e5233a" lines={[{ t: "76 YEARS OLD", s: 118, c: "#ffd36a" }, { t: "NEARLY 50 YEARS IN OFFICE", s: 62, c: "#f5f7fa" }]} />
    : <B k={pop(t, 3.3)} frame="#e5233a" lines={[{ t: "CHUCK SCHUMER", s: 104, c: "#ffd36a" }, { t: "IS QUITTING", s: 118, c: "#ff9a8a" }]} />}
</>);
/* S2 4.72-10.22 announcement */
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={camK(4.72, 10.22)} impacts={[[4.9, 0.09], [8.5, 0.11]]} />
  <Lights warm="#ffe9c4" />
  <Floor kind="marble" a="#2a5e72" b="#20485c" unit={2.6} w={58} d={48} />
  <Capitol />
  <Trio f={f} moodA="worry" moodB="worry" />
  <PressCam p={[-6.3, 1.5, -1.6]} s={1.5} /><PressCam p={[6.3, 1.5, -1.6]} s={1.5} />
  {t < 8.4 ? <B k={pop(t, 4.85)} frame="#8ae8ff" lines={[{ t: "SUNDAY", s: 112, c: "#8ae8ff" }, { t: "NEW YORK TIMES", s: 84, c: "#f5f7fa" }]} />
    : <B k={pop(t, 8.4)} frame="#e5233a" lines={[{ t: "NO REELECTION", s: 100, c: "#ff9a8a" }, { t: "IN 2028", s: 122, c: "#f5f7fa" }]} />}
</>);
/* S3 10.22-12.98 since 1974 */
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={camK(10.22, 12.98)} impacts={[[11.5, 0.1]]} />
  <Lights warm="#ffdf9e" />
  <Floor kind="tile" a="#5e4a2a" b="#483820" unit={2.6} w={58} d={48} />
  <Capitol />
  <Trio f={f} moodA="gulp" moodB="gulp" />
  <B k={pop(t, 10.35)} lines={[{ t: "CAREER BEGAN", s: 96, c: "#ffd36a" }, { t: "1974", s: 150, c: "#f5f7fa" }]} />
</>);
/* S4 12.98-18.50 payoff twist: reelected leader */
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={camK(12.98, 18.5)} impacts={[[13.15, 0.09], [16.65, 0.12]]} />
  <Lights warm="#ffe9c4" />
  <Floor kind="marble" a="#2a6e4a" b="#205438" unit={2.6} w={58} d={48} />
  <Capitol />
  <Trio f={f} moodA="shock" moodB="shock" />
  {t < 15.4 ? <B k={pop(t, 13.1)} lines={[{ t: "HERE IS", s: 104, c: "#ffd36a" }, { t: "THE TWIST", s: 118, c: "#f5f7fa" }]} />
    : t < 16.6 ? <B k={pop(t, 15.4)} frame="#2fd46a" lines={[{ t: "DEMOCRATS JUST", s: 84, c: "#8ae8a8" }, { t: "REELECTED HIM LEADER", s: 72, c: "#f5f7fa" }]} />
    : <B k={pop(t, 16.6)} frame="#2fd46a" lines={[{ t: "38 VOTES", s: 124, c: "#8ae8a8" }, { t: "TO 12", s: 118, c: "#f5f7fa" }]} />}
</>);
/* S5 18.50-22.83 majority leader */
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={camK(18.5, 22.83)} impacts={[[19.9, 0.1], [21.05, 0.11]]} />
  <Lights warm="#ffe9c4" />
  <Floor kind="marble" a="#2a3a8e" b="#202c6e" unit={2.6} w={58} d={48} />
  <Capitol />
  <Trio f={f} moodA="worry" moodB="worry" />
  {t < 21.0 ? <B k={pop(t, 18.65)} frame="#8ae8ff" lines={[{ t: "MAJORITY LEADER", s: 92, c: "#8ae8ff" }, { t: "IN JANUARY", s: 104, c: "#f5f7fa" }]} />
    : <B k={pop(t, 21.0)} frame="#8ae8ff" lines={[{ t: "56 TO 44", s: 140, c: "#8ae8ff" }, { t: "SENATE", s: 104, c: "#f5f7fa" }]} />}
</>);
/* S6 22.83-27.29 why / pass the torch */
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={camK(22.83, 27.29)} impacts={[[23.0, 0.09], [26.15, 0.11]]} />
  <Lights warm="#ffdf9e" />
  <Floor kind="tile" a="#6e3a2a" b="#542c20" unit={2.6} w={58} d={48} />
  <Capitol />
  <Trio f={f} moodA="shock" moodB="shock" />
  <Torch p={[2.55, 2.35, -2.5]} />
  {t < 25.3 ? <B k={pop(t, 22.95)} frame="#e5233a" lines={[{ t: "WHY WALK AWAY", s: 96, c: "#ff9a8a" }, { t: "AT THE TOP?", s: 104, c: "#f5f7fa" }]} />
    : <B k={pop(t, 25.3)} lines={[{ t: "IT IS TIME TO", s: 80, c: "#ffd36a" }, { t: "PASS THE TORCH", s: 104, c: "#ffb84a" }]} />}
</>);
/* S7 27.29-32.98 don't throw it / mentoring */
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={camK(27.29, 32.98)} impacts={[[28.9, 0.09], [30.6, 0.1]]} />
  <Lights warm="#ffe9c4" />
  <Floor kind="marble" a="#4a2a6e" b="#382054" unit={2.6} w={58} d={48} />
  <Capitol />
  <Trio f={f} moodA="worry" moodB="worry" />
  <Torch p={[2.55, 2.35, -2.5]} />
  <Plant p={[-8.4, 0, -3.4]} /><Plant p={[8.4, 0, -3.4]} />
  {t < 30.5 ? <B k={pop(t, 27.45)} lines={[{ t: "BUT NOT BY", s: 92, c: "#ffd36a" }, { t: "THROWING IT", s: 112, c: "#f5f7fa" }]} />
    : <B k={pop(t, 30.5)} frame="#2fd46a" lines={[{ t: "FINAL TWO YEARS", s: 88, c: "#8ae8a8" }, { t: "MENTORING THE NEXT", s: 76, c: "#f5f7fa" }]} />}
</>);
/* S8 32.98-38.69 leaves 2029 + brand */
const S8 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={camK(32.98, 38.69)} impacts={[[34.5, 0.1], [35.4, 0.09]]} />
  <Lights warm="#ffe9c4" />
  <Stars p={[0, 10.5, -13]} s={[26, 10]} t={t} />
  <Floor kind="marble" a="#24304e" b="#1a243c" unit={2.6} w={60} d={52} />
  <Box p={[0, 5.8, -13.2]} s={[30, 11.6, 0.4]} color="#121c34" line={0} />
  <Capitol />
  <Trio f={f} moodA="worry" moodB="worry" />
  <Torch p={[2.55, 2.35, -2.5]} />
  {t < 35.3 ? <B k={pop(t, 33.1)} frame="#8ae8ff" lines={[{ t: "LEAVES", s: 104, c: "#8ae8ff" }, { t: "JANUARY 2029", s: 100, c: "#f5f7fa" }]} />
    : t < 37.0 ? <B k={pop(t, 35.3)} lines={[{ t: "30 YEARS", s: 140, c: "#ffd36a" }, { t: "AS A SENATOR", s: 92, c: "#f5f7fa" }]} />
    : <group position={[0, 8.7, -5.4]} scale={[pop(t, 37.0), pop(t, 37.0), 1]}><Sign p={[0, 0, 0]} s={[12.8, 1.9]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group>}
</>);

const CUTS = [0, 4.72, 10.22, 12.98, 18.5, 22.83, 27.29, 32.98, 38.69];
export const FbV56: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1a2440">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#12303e" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#332612">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#123324" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#141e4e">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#3a1e14" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#281640">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#101826" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,210,130,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
