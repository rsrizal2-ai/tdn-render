// FB REEL #89 — "Bayern Conceded FIVE at Home"
// FB 18:00 slot, premake 10 Dec 2026. Slavia Prague won 5-3 at Bayern
// Munich Tue 8 Dec 2026 (UCL): ended Bayern's 40-match unbeaten home
// run in group/league phase since Dec 2013; Bayern never before
// conceded five at home in Europe; Slavia first UCL win since 2007
// (24 games winless); Jurasek + Kubiak two each, 19yo Suleiman
// sealed 5-3; Bayern 16th, 8 points, two matches left.
// Verified 10 Dec 2026: AFP via GeoSuper, TNT Sports, theScore.
// 9:16 720x1280 30fps, 1317 frames (43.79 s). Production only.
// CUTS=[0,9.28,15.32,23.81,28.53,36.12,43.79]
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

const slavia: Look = { skin: "#d8a878", body: "#c8102e", outfit: "shirt", shirt: "#c8102e", hair: "short", hairColor: "#241a12", shoe: "#f5f0e6" };
const mate: Look = { skin: "#8c5a3c", body: "#f5f0e6", outfit: "shirt", shirt: "#f5f0e6", hair: "short", hairColor: "#14100c", shoe: "#c8102e" };
const bayern: Look = { skin: "#e8b88a", body: "#a6192e", outfit: "shirt", shirt: "#7a1020", hair: "short", hairColor: "#3a2418", shoe: "#222222" };
const fan: Look = { skin: "#c98a5a", body: "#2a6a4a", outfit: "shirt", shirt: "#e8e2d4", hair: "bob", hairColor: "#3a2418", shoe: "#222222" };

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
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101a2e" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.4)));

const Stadium = () => (<>
  <Box p={[0, 5.5, -11]} s={[26, 11, 0.8]} color="#1a2a4d" line={1} />
  {[-8, -4, 0, 4, 8].map((x) => <Box key={x} p={[x, 7.6, -10.5]} s={[3.2, 1.1, 0.3]} color="#c8102e" line={0} />)}
  {[-8, -4, 0, 4, 8].map((x) => <Box key={x} p={[x, 5.9, -10.5]} s={[3.2, 1.1, 0.3]} color="#24407c" line={0} />)}
</>);
const Goal = ({ x }: { x: number }) => (
  <group position={[x, 0, -6.2]}>
    <Cyl p={[-2.2, 2.2, 0]} rt={0.14} h={4.4} color="#f5f0e6" line={1} />
    <Cyl p={[2.2, 2.2, 0]} rt={0.14} h={4.4} color="#f5f0e6" line={1} />
    <Box p={[0, 4.45, 0]} s={[4.7, 0.28, 0.28]} color="#f5f0e6" line={1} />
    <Box p={[0, 4.45, -0.7]} s={[4.4, 0.18, 0.18]} color="#c8dcea" line={0} />
  </group>
);
const Pitch = ({ t }: { t: number }) => (<>
  <Floor kind="tile" a="#2e8b4a" b="#26753e" unit={2.6} w={58} d={48} /><Stadium />
  <Goal x={-3.6} /><Goal x={3.6} />
  <Ball p={[1.35, 0.55 + Math.abs(Math.sin(t * 3.2)) * 0.9, 0.6]} r={0.52} color="#f5f0e6" />
  <Glow p={[0, 8.6, -4]} r={1.2} color="#ffe9a8" o={0.22} />
</>);
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 9.28)} impacts={[[0.2, 0.1], [2.1, 0.1], [2.9, 0.08], [4.8, 0.08], [6.9, 0.08], [8.8, 0.09]]} /><Lights warm="#fff2d8" />
  <Pitch t={t} />
  <Person p={[0, 0, -1.4]} h={4.6} look={slavia} f={f} pose={{ mood: "grin", arms: "up", lookX: 0 }} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={mate} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={bayern} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.5 }} />
  {t < 2.8 ? <B k={pop(t, 0.1)} frame="#ffcf3f" lines={[{ t: "BAYERN CONCEDED", s: 92, c: "#f5f0e6" }, { t: "FIVE AT HOME", s: 150, c: "#ffcf3f" }]} /> : null}
  {t >= 2.8 && t < 4.7 ? <B k={pop(t, 2.9)} frame="#ffcf3f" lines={[{ t: "SLAVIA PRAGUE", s: 118, c: "#f5f0e6" }, { t: "STUNNED BAYERN", s: 104, c: "#ff8a8a" }]} /> : null}
  {t >= 4.7 && t < 6.8 ? <B k={pop(t, 4.8)} frame="#7ec8ff" lines={[{ t: "5 - 3", s: 190, c: "#ffcf3f" }, { t: "IN MUNICH · TUESDAY", s: 80, c: "#bfe2ff" }]} /> : null}
  {t >= 6.8 ? <B k={pop(t, 6.9)} frame="#ffcf3f" lines={[{ t: "13-YEAR FORTRESS", s: 104, c: "#f5f0e6" }, { t: "FINALLY FELL", s: 124, c: "#ffcf3f" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(9.28, 15.32)} impacts={[[9.4, 0.08], [11.5, 0.09], [13.9, 0.08]]} /><Lights warm="#fff2d8" />
  <Pitch t={t} />
  <Person p={[0, 0, -1.4]} h={4.6} look={bayern} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0 }} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={fan} f={f} pose={{ mood: "gulp", arms: "down", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={slavia} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: -0.5 }} />
  {t < 11.4 ? <B k={pop(t, 9.4)} frame="#7ec8ff" lines={[{ t: "40 HOME GAMES", s: 118, c: "#f5f0e6" }, { t: "UNBEATEN IN EUROPE", s: 84, c: "#bfe2ff" }]} /> : null}
  {t >= 11.4 && t < 13.8 ? <B k={pop(t, 11.5)} frame="#7ec8ff" lines={[{ t: "GROUP + LEAGUE", s: 104, c: "#f5f0e6" }, { t: "PHASE FORTRESS", s: 104, c: "#bfe2ff" }]} /> : null}
  {t >= 13.8 ? <B k={pop(t, 13.9)} frame="#ffcf3f" lines={[{ t: "SINCE DECEMBER", s: 104, c: "#f5f0e6" }, { t: "2013", s: 170, c: "#ffcf3f" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(15.32, 23.81)} impacts={[[15.4, 0.08], [17.0, 0.09], [19.3, 0.1], [21.0, 0.08], [22.2, 0.08]]} /><Lights warm="#fff2d8" />
  <Pitch t={t} />
  <Person p={[0, 0, -1.4]} h={4.6} look={slavia} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0 }} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={mate} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={bayern} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.5 }} />
  {t < 17.7 ? <B k={pop(t, 15.45)} frame="#ffcf3f" lines={[{ t: "WINLESS IN 24", s: 124, c: "#f5f0e6" }, { t: "STRAIGHT GAMES", s: 104, c: "#ffcf3f" }]} /> : null}
  {t >= 17.7 && t < 20.8 ? <B k={pop(t, 19.3)} frame="#ffcf3f" lines={[{ t: "THREE GOALS", s: 124, c: "#ffcf3f" }, { t: "BEFORE HALF-TIME", s: 92, c: "#f5f0e6" }]} /> : null}
  {t >= 20.8 && t < 22.1 ? <B k={pop(t, 21.0)} frame="#7ec8ff" lines={[{ t: "JURASEK", s: 140, c: "#f5f0e6" }, { t: "TWO GOALS", s: 110, c: "#bfe2ff" }]} /> : null}
  {t >= 22.1 ? <B k={pop(t, 22.25)} frame="#7ec8ff" lines={[{ t: "KUBIAK", s: 150, c: "#f5f0e6" }, { t: "TWO GOALS TOO", s: 104, c: "#bfe2ff" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(23.81, 28.53)} impacts={[[23.9, 0.08], [25.5, 0.08], [27.0, 0.1]]} /><Lights warm="#ffe9a8" />
  <Pitch t={t} />
  <Person p={[0, 0, -1.4]} h={4.6} look={slavia} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0 }} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={bayern} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={mate} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.5 }} />
  {t < 25.4 ? <B k={pop(t, 23.95)} frame="#7ec8ff" lines={[{ t: "BAYERN TWICE", s: 118, c: "#f5f0e6" }, { t: "FOUGHT BACK", s: 118, c: "#bfe2ff" }]} /> : null}
  {t >= 25.4 && t < 27.5 ? <B k={pop(t, 25.55)} frame="#ffcf3f" lines={[{ t: "19-YEAR-OLD", s: 118, c: "#ffcf3f" }, { t: "SULEIMAN SEALED IT", s: 92, c: "#f5f0e6" }]} /> : null}
  {t >= 27.5 ? <B k={pop(t, 27.6)} frame="#ffcf3f" lines={[{ t: "5 - 3", s: 200, c: "#ffcf3f" }, { t: "FULL-TIME SHOCK", s: 92, c: "#f5f0e6" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(28.53, 36.12)} impacts={[[28.6, 0.1], [30.0, 0.09], [32.6, 0.08], [34.8, 0.09]]} /><Lights warm="#ffe9a8" />
  <Pitch t={t} />
  <Person p={[0, 0, -1.4]} h={4.7} look={slavia} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0 }} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={mate} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={bayern} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.5 }} />
  {t < 29.5 ? <B k={pop(t, 28.65)} frame="#ffcf3f" lines={[{ t: "HERE'S THE", s: 110, c: "#f5f0e6" }, { t: "PAYOFF", s: 160, c: "#ffcf3f" }]} /> : null}
  {t >= 29.5 && t < 32.5 ? <B k={pop(t, 29.65)} frame="#ffcf3f" lines={[{ t: "NEVER CONCEDED FIVE", s: 76, c: "#f5f0e6" }, { t: "AT HOME IN EUROPE", s: 84, c: "#ffcf3f" }]} /> : null}
  {t >= 32.5 && t < 34.7 ? <B k={pop(t, 32.65)} frame="#7ec8ff" lines={[{ t: "SLAVIA HAD NOT WON", s: 78, c: "#f5f0e6" }, { t: "IN THIS COMPETITION", s: 76, c: "#bfe2ff" }]} /> : null}
  {t >= 34.7 ? <B k={pop(t, 34.85)} frame="#ffcf3f" lines={[{ t: "SINCE", s: 110, c: "#f5f0e6" }, { t: "2007", s: 190, c: "#ffcf3f" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(36.12, 43.79)} impacts={[[36.2, 0.08], [37.5, 0.08], [39.7, 0.08], [41.1, 0.09], [42.5, 0.08]]} /><Lights warm="#fff2d8" />
  <Pitch t={t} />
  <Person p={[0, 0, -1.4]} h={4.6} look={bayern} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0 }} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={fan} f={f} pose={{ mood: "gulp", arms: "down", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={slavia} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.5 }} />
  {t < 38.1 ? <B k={pop(t, 36.25)} frame="#7ec8ff" lines={[{ t: "BAYERN SIT 16TH", s: 110, c: "#f5f0e6" }, { t: "WITH 8 POINTS", s: 118, c: "#bfe2ff" }]} /> : null}
  {t >= 38.1 && t < 39.6 ? <B k={pop(t, 38.25)} frame="#7ec8ff" lines={[{ t: "TWO MATCHES", s: 124, c: "#f5f0e6" }, { t: "REMAIN", s: 140, c: "#bfe2ff" }]} /> : null}
  {t >= 39.6 && t < 42.4 ? <B k={pop(t, 39.75)} frame="#ffcf3f" lines={[{ t: "TOP-EIGHT HOPES", s: 104, c: "#f5f0e6" }, { t: "HANGING BY A THREAD", s: 76, c: "#ffcf3f" }]} /> : null}
  {t >= 42.4 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 42.55), pop(t, 42.55), 1]}><Sign p={[0, 0, 0]} s={[12.6, 2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={148} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 9.28, 15.32, 23.81, 28.53, 36.12, 43.79];
export const FbV89: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#10224a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0d1b3a" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#10224a">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#16264d" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#10224a" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0d1b3a">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,210,120,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
