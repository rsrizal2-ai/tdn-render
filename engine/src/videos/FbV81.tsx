// FB REEL #81 — "9-2. First Time Ever."
// FB 02:00 slot, premake 9 Dec 2026. New Jersey Devils beat New York
// Rangers 9-2 at Madison Square Garden, Monday 7 Dec 2026: first time
// Devils scored 9 vs Rangers, first 9-goal game since 2000, 6 straight
// goals in 12:10 after 1-1, Evangelista 6 points tying Kirk Muller 1986,
// Hischier 5 points, Hughes 2 third-period goals, 8th straight win,
// fans chanted "we want 10". Verified 9 Dec 2026: NHL.com + Reuters +
// AP via theScore (>=2 independent). Hook-first, payoff middle.
// 9:16 720x1280 30fps, 1137 frames (37.83 s). Production only.
// CUTS=[0,7.81,14.12,20.96,27.73,31.8,37.83]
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

const devil: Look = { skin: "#e8b98d", body: "#c8102e", outfit: "shirt", shirt: "#e01a36", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const devil2: Look = { skin: "#c98f5f", body: "#a80e26", outfit: "shirt", shirt: "#c8102e", hair: "bob", hairColor: "#2a1a12", shoe: "#0c0c12" };
const ranger: Look = { skin: "#d9a06a", body: "#0038a8", outfit: "shirt", shirt: "#1a5ac8", hair: "short", hairColor: "#3a2a1a", shoe: "#0c0c12" };
const fan: Look = { skin: "#a8764a", body: "#c8102e", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };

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

const Rink = () => (<>
  <Box p={[0, 1.5, -9.5]} s={[30, 3, 0.6]} color="#f5f7fa" line={1} />
  <Box p={[0, 3.15, -9.5]} s={[30, 0.3, 0.7]} color="#e8b84a" line={0} />
  <Box p={[0, 0.06, -4.5]} s={[30, 0.12, 0.5]} color="#c8102e" line={0} />
  <Box p={[0, 0.06, -7.5]} s={[30, 0.12, 0.5]} color="#1a5ac8" line={0} />
  {[-9, -6, -3, 0, 3, 6, 9].map((x, i) => <Box key={x} p={[x, 5.6 + (i % 2) * 1.1, -11.5]} s={[1.1, 1.1, 0.4]} color={i % 3 === 0 ? "#c8102e" : i % 3 === 1 ? "#f5f7fa" : "#1a5ac8"} line={0} />)}
</>);
const Goal = ({ x = 4.6 }: { x?: number }) => (<group position={[x, 0, -6.2]}>
  <Box p={[-1.4, 1.4, 0]} s={[0.22, 2.8, 0.22]} color="#e01a36" line={1} />
  <Box p={[1.4, 1.4, 0]} s={[0.22, 2.8, 0.22]} color="#e01a36" line={1} />
  <Box p={[0, 2.85, 0]} s={[3.0, 0.22, 0.22]} color="#e01a36" line={1} />
  <Box p={[0, 1.4, -0.9]} s={[2.8, 2.7, 0.12]} color="#cfeaf8" line={0} />
</group>);
const Puck = ({ t, x0 = -4 }: { t: number; x0?: number }) => {
  const x = x0 + ((t * 3.2) % 8);
  return <Box p={[x, 0.22, -3.2]} s={[0.75, 0.32, 0.75]} color="#14141c" line={1} />;
};
const Stick = ({ x, tilt = 0.7 }: { x: number; tilt?: number }) => (
  <group position={[x, 1.1, -1.7]} rotation={[0, 0, tilt]}><Box p={[0, 0, 0]} s={[0.16, 3.0, 0.16]} color="#8c6a44" line={1} /></group>
);
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 7.81)} impacts={[[0.2, 0.12], [2.6, 0.09], [6.3, 0.09]]} /><Lights warm="#eaf4ff" />
  <Floor kind="tile" a="#dfeaf4" b="#c8dcea" unit={2.6} w={58} d={48} /><Rink /><Goal /><Puck t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={devil} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.5 }} /><Stick x={-1.5} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={ranger} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.5 }} />
  {t < 2.5 ? <B k={pop(t, 0.1)} frame="#e01a36" lines={[{ t: "9-2", s: 170, c: "#ffd36a" }, { t: "FIRST TIME EVER", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 2.5 && t < 6.2 ? <B k={pop(t, 2.6)} frame="#e01a36" lines={[{ t: "DEVILS HUMILIATED", s: 88, c: "#ff8a9a" }, { t: "THE RANGERS", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 6.2 ? <B k={pop(t, 6.3)} frame="#ffd36a" lines={[{ t: "RECORD BOOKS", s: 104, c: "#ffd36a" }, { t: "BROKE", s: 128, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(7.81, 14.12)} impacts={[[8.0, 0.08], [10.6, 0.11], [12.3, 0.09]]} /><Lights warm="#eaf4ff" />
  <Floor kind="tile" a="#d8e6f2" b="#c2d6e8" unit={2.6} w={58} d={48} /><Rink /><Goal x={-4.6} /><Puck t={t} x0={-2} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={devil} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} /><Stick x={-1.5} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={ranger} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  {t < 10.5 ? <B k={pop(t, 8.0)} frame="#8ac8e8" lines={[{ t: "1-1 EARLY", s: 124, c: "#a8d8f0" }, { t: "SECOND PERIOD", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 10.5 && t < 12.2 ? <B k={pop(t, 10.6)} frame="#e01a36" lines={[{ t: "SIX STRAIGHT", s: 112, c: "#ffd36a" }, { t: "GOALS", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 12.2 ? <B k={pop(t, 12.3)} frame="#ffd36a" lines={[{ t: "12 MINUTES", s: 112, c: "#ffd36a" }, { t: "10 SECONDS", s: 112, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(14.12, 20.96)} impacts={[[14.3, 0.09], [16.3, 0.09], [18.3, 0.1]]} /><Lights warm="#fff2d8" />
  <Floor kind="tile" a="#e2ecf6" b="#ccdcee" unit={2.6} w={58} d={48} /><Rink /><Goal /><Puck t={t} x0={-3} />
  <Glow p={[0, 6.4, -5]} r={1.1} color="#ffd36a" o={0.7} />
  <Person p={[0, 0, -1.6]} h={4.5} look={devil} f={f} pose={{ mood: "grin", arms: "up", lookX: 0 }} /><Stick x={1.4} tilt={-0.7} />
  <Person p={[-3.4, 0, -0.9]} h={4.2} look={devil2} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0.5 }} />
  <Person p={[3.4, 0, -0.9]} h={4.2} look={ranger} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.5 }} />
  {t < 16.2 ? <B k={pop(t, 14.3)} frame="#e01a36" lines={[{ t: "EVANGELISTA", s: 104, c: "#ffd36a" }, { t: "6 POINTS", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 16.2 && t < 18.2 ? <B k={pop(t, 16.3)} frame="#ffd36a" lines={[{ t: "1 GOAL", s: 120, c: "#ffd36a" }, { t: "5 ASSISTS", s: 120, c: "#f5f7fa" }]} /> : null}
  {t >= 18.2 ? <B k={pop(t, 18.3)} frame="#8ac8e8" lines={[{ t: "TYING MULLER", s: 104, c: "#a8d8f0" }, { t: "1986 RECORD", s: 104, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(20.96, 27.73)} impacts={[[22.1, 0.12], [23.7, 0.1], [25.6, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#e8eef4" b="#d2dee8" unit={2.6} w={58} d={48} /><Rink /><Goal /><Puck t={t} />
  <Glow p={[4.6, 3.4, -5.6]} r={1.3} color="#ff5a6a" o={0.8} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={devil} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0.5 }} /><Stick x={-1.5} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={ranger} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.5 }} />
  {t < 23.6 ? <B k={pop(t, 22.1)} frame="#e01a36" lines={[{ t: "9 GOALS", s: 140, c: "#ffd36a" }, { t: "VS THE RANGERS", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 23.6 && t < 25.5 ? <B k={pop(t, 23.7)} frame="#ffd36a" lines={[{ t: "FIRST TIME", s: 120, c: "#ffd36a" }, { t: "EVER", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 25.5 ? <B k={pop(t, 25.6)} frame="#8ac8e8" lines={[{ t: "FIRST 9-GOAL GAME", s: 84, c: "#a8d8f0" }, { t: "SINCE 2000", s: 120, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(27.73, 31.8)} impacts={[[28.0, 0.09], [30.0, 0.1]]} /><Lights warm="#eaf4ff" />
  <Floor kind="tile" a="#dfeaf4" b="#c8dcea" unit={2.6} w={58} d={48} /><Rink /><Goal x={-4.6} /><Puck t={t} x0={-2} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={devil2} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={devil} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.5 }} /><Stick x={3.9} tilt={-0.7} />
  {t < 29.9 ? <B k={pop(t, 28.0)} frame="#e01a36" lines={[{ t: "CAPTAIN HISCHIER", s: 88, c: "#ffd36a" }, { t: "5 POINTS", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 29.9 ? <B k={pop(t, 30.0)} frame="#ffd36a" lines={[{ t: "HUGHES SCORED", s: 100, c: "#ffd36a" }, { t: "TWICE", s: 140, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(31.8, 37.83)} impacts={[[32.0, 0.1], [34.7, 0.11], [36.5, 0.08]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#e2ecf6" b="#ccdcee" unit={2.6} w={60} d={52} /><Rink /><Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={fan} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0.4 }} />
  <Person p={[0, 0, -1.8]} h={4.4} look={devil} f={f} pose={{ mood: "grin", arms: "up", lookX: 0 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={fan} f={f} pose={{ mood: "laugh", arms: "up", lookX: -0.4 }} />
  {t < 34.6 ? <B k={pop(t, 32.0)} frame="#e01a36" lines={[{ t: "8 STRAIGHT", s: 124, c: "#ffd36a" }, { t: "WINS", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 34.6 && t < 36.4 ? <B k={pop(t, 34.7)} frame="#ffd36a" lines={[{ t: "FANS CHANTING", s: 96, c: "#ffd36a" }, { t: "WE WANT TEN!", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 36.4 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 36.55), pop(t, 36.55), 1]}><Sign p={[0, 0, 0]} s={[12.6, 2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 7.81, 14.12, 20.96, 27.73, 31.8, 37.83];
export const FbV81: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#101c2c">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0e1a2a" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#141c2c">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1c1420" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0e1a2a">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#141426" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(160,200,240,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
