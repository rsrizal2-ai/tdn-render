// FB REEL #92 — "47 Points. 9 Threes. He's Back."
// FB 00:00 slot, premake 10 Dec 2026. Stephen Curry returned Mon 7 Dec
// after missing 9 games (torn right oblique): 47 pts, 9 threes,
// Warriors 120-119 Pelicans, 31 min, 14/21, 9/12, first 7 threes in,
// 50th career game with 9+ threes (no one else >14), age 38 season 18,
// 78th 40-pt game passing Oscar Robertson, first 9 pts, 21 by half,
// set up Charles Bassey winner with 30s left.
// Verified 10 Dec 2026: Field Level Media + USA TODAY + theScore/NBC.
// 9:16 720x1280 30fps, 1235 frames (41.05 s). Production only.
// CUTS=[0,7.89,12.64,17.71,25.85,31.5,41.05]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Ball, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";


const curry: Look = { skin: "#c98a5a", body: "#1d428a", outfit: "shirt", shirt: "#1d428a", hair: "short", hairColor: "#241a12", shoe: "#f5f0e6" };
const mate: Look = { skin: "#6e452a", body: "#f2c230", outfit: "shirt", shirt: "#f2c230", hair: "short", hairColor: "#14100c", shoe: "#1d428a" };
const opp: Look = { skin: "#8c5a3c", body: "#0a2240", outfit: "shirt", shirt: "#c8102e", hair: "short", hairColor: "#14100c", shoe: "#f5f0e6" };
const fan: Look = { skin: "#d8a878", body: "#2a6a4a", outfit: "shirt", shirt: "#e8e2d4", hair: "bob", hairColor: "#3a2418", shoe: "#222222" };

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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.15) contrast(1.07) brightness(1.0)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
      <ThreeCanvas width={720} height={1280} camera={{ fov: 60, position: [0, 2, 8], near: 0.1, far: 200 }} gl={{ antialias: true }}>
        <color attach="background" args={[bg]} />{children({ t, f })}
      </ThreeCanvas>
      {!first && trans === "flash" ? <AbsoluteFill style={{ background: "#fff", opacity: 1 - clamp(f / 7) }} /> : null}
    </AbsoluteFill>
  );
};

const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#141a22", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f0e6"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ k, frame, lines, y = 11.15 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#0d1b3a" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.4)));

const Arena = () => (<>
  <Box p={[0, 5.5, -11]} s={[26, 11, 0.8]} color="#16264d" line={1} />
  {[-8, -4, 0, 4, 8].map((x) => <Box key={x} p={[x, 7.6, -10.5]} s={[3.2, 1.1, 0.3]} color="#f2c230" line={0} />)}
  {[-8, -4, 0, 4, 8].map((x) => <Box key={x} p={[x, 5.9, -10.5]} s={[3.2, 1.1, 0.3]} color="#24407c" line={0} />)}
</>);
const Hoop = ({ x }: { x: number }) => (
  <group position={[x, 0, -6.4]}>
    <Box p={[0, 3.4, -0.5]} s={[0.35, 6.8, 0.35]} color="#2a3350" line={1} />
    <Box p={[0, 6.6, 0]} s={[3.0, 1.9, 0.18]} color="#f5f0e6" line={1} />
    <Box p={[0, 6.45, 0.12]} s={[1.3, 1.0, 0.1]} color="#f2c230" line={0} />
    <Cyl p={[0, 5.85, 0.55]} rt={0.62} h={0.14} color="#e86a1e" line={1} />
    <Cyl p={[0, 5.25, 0.55]} rt={0.48} rb={0.34} h={1.0} color="#ffffff" line={0} />
  </group>
);
const Court = ({ t }: { t: number }) => (<>
  <Floor kind="plank" a="#c98a4a" b="#b57838" unit={2.6} w={58} d={48} /><Arena />
  <Hoop x={-4.3} /><Hoop x={4.3} />
  <Ball p={[1.35, 1.15 + Math.abs(Math.sin(t * 3.2)) * 1.5, 0.4]} r={0.52} color="#e86a1e" />
  <Glow p={[0, 8.6, -4]} r={1.2} color="#ffe9a8" o={0.25} />
</>);
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 7.89)} impacts={[[0.2, 0.1], [2.2, 0.08], [3.4, 0.08], [5.6, 0.08]]} /><Lights warm="#fff2d8" />
  <Court t={t} />
  <Person p={[0, 0, -1.4]} h={4.6} look={curry} f={f} pose={{ mood: "grin", arms: "up", lookX: 0 }} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={mate} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={opp} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.5 }} />
  {t < 2.1 ? <B k={pop(t, 0.1)} frame="#f2c230" lines={[{ t: "47 POINTS", s: 170, c: "#f5f0e6" }, { t: "9 THREES", s: 120, c: "#f2c230" }]} /> : null}
  {t >= 2.1 && t < 3.3 ? <B k={pop(t, 2.2)} frame="#f2c230" lines={[{ t: "HE'S BACK", s: 150, c: "#f5f0e6" }, { t: "STEPHEN CURRY", s: 92, c: "#f2c230" }]} /> : null}
  {t >= 3.3 && t < 5.6 ? <B k={pop(t, 3.4)} frame="#7ec8ff" lines={[{ t: "MISSED 9 GAMES", s: 104, c: "#f5f0e6" }, { t: "TORN RIGHT OBLIQUE", s: 82, c: "#bfe2ff" }]} /> : null}
  {t >= 5.6 ? <B k={pop(t, 5.7)} frame="#f2c230" lines={[{ t: "MONDAY NIGHT", s: 112, c: "#f5f0e6" }, { t: "TORCHED NEW ORLEANS", s: 78, c: "#f2c230" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(7.89, 12.64)} impacts={[[8.0, 0.08], [9.2, 0.09], [11.6, 0.08]]} /><Lights warm="#fff2d8" />
  <Court t={t} />
  <Person p={[0, 0, -1.4]} h={4.6} look={curry} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0 }} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={mate} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={opp} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  {t < 10.6 ? <B k={pop(t, 8.0)} frame="#f2c230" lines={[{ t: "GOLDEN STATE 120", s: 96, c: "#f5f0e6" }, { t: "PELICANS 119", s: 112, c: "#f2c230" }]} /> : null}
  {t >= 10.6 ? <B k={pop(t, 10.7)} frame="#7ec8ff" lines={[{ t: "JUST 31 MINUTES", s: 104, c: "#f5f0e6" }, { t: "THAT'S ALL HE NEEDED", s: 80, c: "#bfe2ff" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(12.64, 17.71)} impacts={[[12.8, 0.08], [14.6, 0.09], [16.5, 0.09]]} /><Lights warm="#fff2d8" />
  <Court t={t} />
  <Person p={[0, 0, -1.4]} h={4.6} look={curry} f={f} pose={{ mood: "grin", arms: "up", lookX: 0 }} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={fan} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={opp} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.5 }} />
  {t < 14.5 ? <B k={pop(t, 12.75)} frame="#f2c230" lines={[{ t: "14 OF 21", s: 150, c: "#f5f0e6" }, { t: "FROM THE FIELD", s: 92, c: "#f2c230" }]} /> : null}
  {t >= 14.5 && t < 16.0 ? <B k={pop(t, 14.6)} frame="#f2c230" lines={[{ t: "9 OF 12", s: 150, c: "#f2c230" }, { t: "FROM DEEP", s: 110, c: "#f5f0e6" }]} /> : null}
  {t >= 16.0 ? <B k={pop(t, 16.1)} frame="#7ec8ff" lines={[{ t: "FIRST 7 THREES", s: 104, c: "#f5f0e6" }, { t: "ALL WENT IN", s: 110, c: "#bfe2ff" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(17.71, 25.85)} impacts={[[17.8, 0.1], [19.1, 0.09], [21.5, 0.09], [22.4, 0.1], [24.7, 0.08]]} /><Lights warm="#ffe9a8" />
  <Court t={t} />
  <Person p={[0, 0, -1.4]} h={4.7} look={curry} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0 }} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={mate} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={fan} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.5 }} />
  {t < 19.0 ? <B k={pop(t, 17.85)} frame="#f2c230" lines={[{ t: "HERE'S THE", s: 110, c: "#f5f0e6" }, { t: "PAYOFF", s: 160, c: "#f2c230" }]} /> : null}
  {t >= 19.0 && t < 21.4 ? <B k={pop(t, 19.1)} frame="#f2c230" lines={[{ t: "50TH GAME", s: 140, c: "#f2c230" }, { t: "WITH 9+ THREES", s: 100, c: "#f5f0e6" }]} /> : null}
  {t >= 21.4 && t < 22.3 ? <B k={pop(t, 21.5)} frame="#7ec8ff" lines={[{ t: "NINE THREES", s: 120, c: "#f5f0e6" }, { t: "AGAIN", s: 130, c: "#bfe2ff" }]} /> : null}
  {t >= 22.3 ? <B k={pop(t, 22.45)} frame="#f2c230" lines={[{ t: "NOBODY ELSE", s: 118, c: "#f5f0e6" }, { t: "MORE THAN 14", s: 118, c: "#f2c230" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(25.85, 31.5)} impacts={[[26.0, 0.08], [28.5, 0.08], [29.8, 0.09]]} /><Lights warm="#fff2d8" />
  <Court t={t} />
  <Person p={[0, 0, -1.4]} h={4.6} look={curry} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0 }} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={mate} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={fan} f={f} pose={{ mood: "laugh", arms: "up", lookX: -0.5 }} />
  {t < 27.86 ? <B k={pop(t, 26.0)} frame="#7ec8ff" lines={[{ t: "AGE 38", s: 150, c: "#f5f0e6" }, { t: "SEASON 18", s: 120, c: "#bfe2ff" }]} /> : null}
  {t >= 27.86 && t < 29.5 ? <B k={pop(t, 28.0)} frame="#f2c230" lines={[{ t: "PASSED OSCAR", s: 110, c: "#f5f0e6" }, { t: "ROBERTSON", s: 120, c: "#f2c230" }]} /> : null}
  {t >= 29.5 ? <B k={pop(t, 29.65)} frame="#f2c230" lines={[{ t: "78TH GAME", s: 130, c: "#f2c230" }, { t: "WITH 40+ POINTS", s: 96, c: "#f5f0e6" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(31.5, 41.05)} impacts={[[31.6, 0.08], [33.0, 0.08], [34.0, 0.08], [35.6, 0.08], [36.8, 0.1], [38.5, 0.08]]} /><Lights warm="#ffe9a8" />
  <Court t={t} />
  <Person p={[0, 0, -1.4]} h={4.6} look={curry} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0 }} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={mate} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={fan} f={f} pose={{ mood: "laugh", arms: "up", lookX: -0.5 }} />
  {t < 33.55 ? <B k={pop(t, 31.65)} frame="#f2c230" lines={[{ t: "FIRST 9 POINTS", s: 104, c: "#f5f0e6" }, { t: "ALL CURRY", s: 130, c: "#f2c230" }]} /> : null}
  {t >= 33.55 && t < 35.13 ? <B k={pop(t, 33.7)} frame="#7ec8ff" lines={[{ t: "21 BY HALFTIME", s: 104, c: "#f5f0e6" }, { t: "ALREADY COOKING", s: 88, c: "#bfe2ff" }]} /> : null}
  {t >= 35.13 && t < 37.1 ? <B k={pop(t, 35.3)} frame="#f2c230" lines={[{ t: "BASSEY WINNER", s: 110, c: "#f2c230" }, { t: "CURRY SET IT UP", s: 96, c: "#f5f0e6" }]} /> : null}
  {t >= 37.1 && t < 38.4 ? <B k={pop(t, 37.25)} frame="#7ec8ff" lines={[{ t: "30 SECONDS", s: 130, c: "#f5f0e6" }, { t: "LEFT", s: 130, c: "#bfe2ff" }]} /> : null}
  {t >= 38.4 && t < 39.68 ? <B k={pop(t, 38.55)} frame="#f2c230" lines={[{ t: "RUST?", s: 150, c: "#f5f0e6" }, { t: "WHAT RUST?", s: 120, c: "#f2c230" }]} /> : null}
  {t >= 39.68 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 39.8), pop(t, 39.8), 1]}><Sign p={[0, 0, 0]} s={[12.6, 2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 7.89, 12.64, 17.71, 25.85, 31.5, 41.05];
export const FbV92: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0d1b3a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#10224a" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0d1b3a">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#16264d" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#10224a">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0d1b3a" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,210,120,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
