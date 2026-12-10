// FB REEL #94 - "$1 Salary. $189 Million Gone."
// FB 04:00 slot, premake 11 Dec 2026. Nvidia CEO Jensen Huang base pay cut
// to $1/yr, forfeited $189M share awards; resigned Nov 11, reinstated 11
// days later; affair/spy/chip-smuggling claims alleged/reportedly only,
// denials included; shares down >40% since October.
// Verified 11 Dec 2026: NPR via KRPS + Brussels Signal (>=2 independent).
// Hook-first, payoff middle. 9:16 720x1280 30fps, 1398 frames (46.52 s).
// CUTS=[0,8.26,17.06,22.48,29.63,38.58,46.52]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";


const huang: Look = { skin: "#e8b88a", body: "#111111", outfit: "shirt", shirt: "#222222", hair: "short", hairColor: "#c8c8c8", shoe: "#0c0c12" };
const exec: Look = { skin: "#d9a06a", body: "#1c3a2a", outfit: "shirt", shirt: "#76b900", hair: "short", hairColor: "#2a1a12", shoe: "#0c0c12" };
const board: Look = { skin: "#c98f5f", body: "#24304a", outfit: "shirt", shirt: "#3a4a6e", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const exec2: Look = { skin: "#a8764a", body: "#333333", outfit: "shirt", shirt: "#555555", hair: "bob", hairColor: "#14141c", shoe: "#0c0c12" };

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

const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ k, frame, lines, y = 11.15 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));

const Pitch = () => (<>
  <Box p={[0, 1.5, -9.5]} s={[30, 3, 0.6]} color="#101a14" line={1} />
  <Box p={[0, 3.15, -9.5]} s={[30, 0.3, 0.7]} color="#76b900" line={0} />
  <Box p={[0, 0.06, -4.5]} s={[30, 0.12, 0.5]} color="#f5f7fa" line={0} />
  <Box p={[0, 0.06, -7.5]} s={[30, 0.12, 0.5]} color="#f5f7fa" line={0} />
  {[-9, -6, -3, 0, 3, 6, 9].map((x, i) => <Box key={x} p={[x, 5.6 + (i % 2) * 1.1, -11.5]} s={[1.1, 1.1, 0.4]} color={i % 3 === 0 ? "#76b900" : i % 3 === 1 ? "#f5f7fa" : "#ffd36a"} line={0} />)}
</>);
const Goal = ({ x = 4.6 }: { x?: number }) => (<group position={[x, 0, -6.2]}>
  <Box p={[-1.4, 1.4, 0]} s={[0.22, 2.8, 0.22]} color="#f5f7fa" line={1} />
  <Box p={[1.4, 1.4, 0]} s={[0.22, 2.8, 0.22]} color="#f5f7fa" line={1} />
  <Box p={[0, 2.85, 0]} s={[3.0, 0.22, 0.22]} color="#f5f7fa" line={1} />
  <Box p={[0, 1.4, -0.9]} s={[2.8, 2.7, 0.12]} color="#76b900" line={0} />
</group>);
const Ball = ({ t, x0 = -4 }: { t: number; x0?: number }) => {
  const x = x0 + ((t * 3.2) % 8);
  return <Box p={[x, 0.35, -3.2]} s={[0.7, 0.7, 0.7]} color="#f5f7fa" line={1} />;
};
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];


const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 8.26)} impacts={[[0.1, 0.12], [2.6, 0.09], [5.2, 0.11]]} /><Lights warm="#eaf4ff" />
  <Floor kind="tile" a="#1c2a22" b="#16211a" unit={2.6} w={58} d={48} /><Pitch /><Goal /><Ball t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.5} look={huang} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={exec} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.5 }} />
  {t < 2.6 ? <B k={pop(t, 0.05)} frame="#76b900" lines={[{ t: "$1 A YEAR", s: 170, c: "#ffd36a" }, { t: "JENSEN HUANG", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 2.6 && t < 5.2 ? <B k={pop(t, 2.65)} frame="#76b900" lines={[{ t: "NVIDIA CEO", s: 140, c: "#a8e063" }, { t: "NEW SALARY", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 5.2 ? <B k={pop(t, 5.25)} frame="#e0483e" lines={[{ t: "$189 MILLION", s: 128, c: "#ffd36a" }, { t: "GONE", s: 170, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(8.26, 17.06)} impacts={[[8.3, 0.09], [10.7, 0.1], [13.5, 0.1]]} /><Lights warm="#eaf4ff" />
  <Floor kind="tile" a="#222a33" b="#1a2129" unit={2.6} w={58} d={48} /><Pitch /><Goal x={-4.6} /><Ball t={t} x0={-2} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={board} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.5} look={huang} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.5 }} />
  {t < 10.7 ? <B k={pop(t, 8.35)} frame="#76b900" lines={[{ t: "FILING DISCLOSED", s: 96, c: "#a8e063" }, { t: "WEDNESDAY", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 10.7 && t < 13.45 ? <B k={pop(t, 10.75)} frame="#ffd36a" lines={[{ t: "$1.5M CUT", s: 150, c: "#ffd36a" }, { t: "TO $1", s: 170, c: "#f5f7fa" }]} /> : null}
  {t >= 13.45 ? <B k={pop(t, 13.5)} frame="#e0483e" lines={[{ t: "NO BONUS", s: 150, c: "#ff9a8a" }, { t: "THROUGH 2028", s: 112, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(17.06, 22.48)} impacts={[[17.1, 0.1], [18.3, 0.11], [20.6, 0.11]]} /><Lights warm="#fff2d8" />
  <Floor kind="tile" a="#1c2a22" b="#16211a" unit={2.6} w={58} d={48} /><Pitch /><Goal /><Ball t={t} x0={-3} />
  <Glow p={[0, 6.4, -5]} r={1.2} color="#ffd36a" o={0.75} />
  <Person p={[0, 0, -1.6]} h={4.6} look={huang} f={f} pose={{ mood: "shock", arms: "up", lookX: 0 }} />
  <Person p={[-3.0, 0, -0.9]} h={4.2} look={board} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.5 }} />
  <Person p={[3.0, 0, -0.9]} h={4.2} look={exec2} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.5 }} />
  {t < 18.3 ? <B k={pop(t, 17.15)} frame="#ffd36a" lines={[{ t: "THE PAYOFF", s: 140, c: "#ffd36a" }, { t: "HE RESIGNED", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 18.3 && t < 20.6 ? <B k={pop(t, 18.35)} frame="#e0483e" lines={[{ t: "RESIGNED", s: 150, c: "#ff9a8a" }, { t: "NOVEMBER 11", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 20.6 ? <B k={pop(t, 20.65)} frame="#76b900" lines={[{ t: "BROUGHT BACK", s: 100, c: "#a8e063" }, { t: "11 DAYS LATER", s: 112, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(22.48, 29.63)} impacts={[[22.5, 0.1], [24.8, 0.09], [27.3, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#222a33" b="#1a2129" unit={2.6} w={58} d={48} /><Pitch /><Goal /><Ball t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.5} look={huang} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={exec2} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.5 }} />
  {t < 24.8 ? <B k={pop(t, 22.55)} frame="#e0483e" lines={[{ t: "THE SCANDAL", s: 140, c: "#ff9a8a" }, { t: "AN AFFAIR", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 24.8 && t < 27.3 ? <B k={pop(t, 24.85)} frame="#ffd36a" lines={[{ t: "FORMER MEGASPEED", s: 92, c: "#ffd36a" }, { t: "EXECUTIVE", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 27.3 ? <B k={pop(t, 27.35)} frame="#e0483e" lines={[{ t: "REPORTEDLY", s: 128, c: "#ff9a8a" }, { t: "SUSPECTED LINKS", s: 96, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(29.63, 38.58)} impacts={[[29.7, 0.09], [32.5, 0.1], [35.2, 0.1]]} /><Lights warm="#eaf4ff" />
  <Floor kind="tile" a="#1c2a22" b="#16211a" unit={2.6} w={58} d={48} /><Pitch /><Goal x={-4.6} /><Ball t={t} x0={-2} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={exec} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.5} look={huang} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.5 }} />
  {t < 32.5 ? <B k={pop(t, 29.7)} frame="#76b900" lines={[{ t: "CHIPS SUSPECTED", s: 100, c: "#a8e063" }, { t: "REACHING CHINA", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 32.5 && t < 35.2 ? <B k={pop(t, 32.55)} frame="#ffd36a" lines={[{ t: "DESPITE EXPORT", s: 104, c: "#ffd36a" }, { t: "CONTROLS", s: 150, c: "#f5f7fa" }]} /> : null}
  {t >= 35.2 ? <B k={pop(t, 35.25)} frame="#e0483e" lines={[{ t: "ADMITTED AFFAIR", s: 104, c: "#ff9a8a" }, { t: "DENIED LEAKING", s: 104, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(38.58, 46.52)} impacts={[[38.65, 0.1], [41.85, 0.11], [44.95, 0.08]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#222a33" b="#1a2129" unit={2.6} w={60} d={52} /><Pitch /><Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={board} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[0, 0, -1.8]} h={4.6} look={huang} f={f} pose={{ mood: "gulp", arms: "down", lookX: 0 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={exec} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.4 }} />
  {t < 41.8 ? <B k={pop(t, 38.65)} frame="#76b900" lines={[{ t: "ALL DENY", s: 150, c: "#a8e063" }, { t: "WRONGDOING", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 41.8 && t < 44.85 ? <B k={pop(t, 41.85)} frame="#e0483e" lines={[{ t: "SHARES DOWN", s: 128, c: "#ff9a8a" }, { t: "OVER 40%", s: 160, c: "#f5f7fa" }]} /> : null}
  {t >= 44.85 ? <group position={[-1.2, 8.2, -5.2]} scale={[pop(t, 44.95), pop(t, 44.95), 1]}><Sign p={[0, 0, 0]} s={[11.2, 2.2]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 8.26, 17.06, 22.48, 29.63, 38.58, 46.52];
export const FbV94: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0d2138">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0d1e33" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#10243a">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1c1420" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0d1e33">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#141426" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(160,200,240,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
