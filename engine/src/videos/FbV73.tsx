// FB REEL #73 — "65 Years. 18 Rigged Pitches."
// FB 10:00 slot, premake 9 Dec 2026. Emmanuel Clase (Cleveland Guardians,
// 3x All-Star, 28) guilty Mon 7 Dec in Brooklyn federal court on all 4
// counts (wire fraud, honest services, sports bribery, money laundering
// conspiracies) after month-long trial; rigged 18 pitches 2023-2025
// (deliberate balls / slower pitches, bettors tipped in advance), bettors
// won at least $460,000, kickbacks collected; Luis Ortiz guilty 1 of 4;
// faces up to 65 years, sentencing not yet set, likely lifetime ban;
// first MLB player convicted of sports-gambling crimes.
// Verified 9 Dec 2026: USA Today + Sports Illustrated + NY Post (>=2).
// Hook-first, payoff (how it worked) middle. 9:16 720x1280 30fps,
// 1328 frames (44.20 s). Production only.
// CUTS=[0,6.51,13.94,18.5,25.18,31.64,35.0,40.86,44.2]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, StreetLamp } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const pitcher: Look = { skin: "#8c5a34", body: "#c8102e", outfit: "shirt", shirt: "#e8e8ee", hair: "short", hairColor: "#14141a", shoe: "#0c0c12" };
const bettor: Look = { skin: "#d9a06a", body: "#1e5a3a", outfit: "hoodie", shirt: "#2e7d4f", hair: "swept", hairColor: "#2a1c12", shoe: "#0c0c12" };
const judge: Look = { skin: "#e8b98d", body: "#1a1a24", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };
const fan: Look = { skin: "#c98f5f", body: "#0c2340", outfit: "shirt", shirt: "#1a4a7d", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };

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
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));

const Stadium = () => (<>
  <Box p={[0, 6.4, -13]} s={[34, 3.2, 1.6]} color="#14304e" line={1} />
  {[-11, -5.5, 0, 5.5, 11].map((x) => <Glow key={x} p={[x, 8.6, -12]} r={0.9} color="#fff2c4" o={0.9} />)}
  <Box p={[0, 0.35, -7]} s={[32, 0.7, 7]} color="#2e6a34" line={0} />
  <Box p={[0, 0.75, -6.2]} s={[7.5, 0.5, 3.4]} color="#b07a4a" line={1} />
  <Box p={[0, 1.05, -6.2]} s={[2.2, 0.18, 0.7]} color="#f5f7fa" line={1} />
</>);
const Ball = ({ t, x0 = -2.4, y0 = 4.4, dx = 6.5, dy = -1.6, period = 2.2 }: { t: number; x0?: number; y0?: number; dx?: number; dy?: number; period?: number }) => {
  const k = (t % period) / period;
  return <group position={[x0 + dx * k, y0 + dy * k + Math.sin(k * Math.PI) * 0.7, -3.2]}>
    <Box p={[0, 0, 0]} s={[0.95, 0.95, 0.95]} color="#f5f7fa" line={1} />
    <Box p={[0, 0, 0.49]} s={[0.75, 0.16, 0.05]} color="#c8102e" line={0} />
  </group>;
};
const Court = () => (<>
  <Box p={[0, 8.3, -12.4]} s={[26, 1.6, 1.8]} color="#d8cfba" line={1} />
  <Box p={[0, 0.4, -8]} s={[30, 0.8, 6]} color="#8a7d64" line={1} />
  {[-9.5, -5.7, -1.9, 1.9, 5.7, 9.5].map((x) => <Box key={x} p={[x, 4.4, -11.6]} s={[1.5, 7.6, 1.5]} color="#e8dfca" line={1} />)}
  <Box p={[0, 2.0, -6.4]} s={[9, 1.6, 2.2]} color="#5e3d24" line={1} />
</>);
const Money = ({ t }: { t: number }) => (<>
  {[-4.4, -2.2, 0, 2.2, 4.4].map((x, i) => (
    <group key={x} position={[x, 2.6 + Math.abs(Math.sin(t * 2.4 + i)) * 0.5, -3.4]}>
      <Box p={[0, 0, 0]} s={[1.7, 0.85, 0.16]} color="#3f9e5f" line={1} />
      <Box p={[0, 0, 0.1]} s={[0.55, 0.55, 0.05]} color="#d8f2de" line={0} />
    </group>))}
</>);
const Bars = () => (<>
  {[-5.4, -3.6, -1.8, 0, 1.8, 3.6, 5.4].map((x) => <Box key={x} p={[x, 3.4, -4.6]} s={[0.34, 6.8, 0.34]} color="#3a3f4a" line={1} />)}
  <Box p={[0, 6.7, -4.6]} s={[12.4, 0.4, 0.4]} color="#3a3f4a" line={1} />
</>);
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 6.51)} impacts={[[0.3, 0.12], [2.4, 0.09], [4.4, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#24522c" b="#1c4224" unit={2.6} w={58} d={48} /><Stadium /><Ball t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={pitcher} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={fan} f={f} pose={{ mood: "shock", arms: "chest", lookX: -0.5 }} />
  {t < 2.3 ? <B k={pop(t, 0.1)} frame="#e8b84a" lines={[{ t: "65 YEARS", s: 148, c: "#ffd36a" }, { t: "18 RIGGED PITCHES", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 2.3 && t < 4.3 ? <B k={pop(t, 2.4)} frame="#c8102e" lines={[{ t: "3-TIME ALL-STAR", s: 96, c: "#ffb08a" }, { t: "CONVICTED", s: 124, c: "#f5f7fa" }]} /> : null}
  {t >= 4.3 ? <B k={pop(t, 4.4)} frame="#8ac8e8" lines={[{ t: "FIRST MLB PLAYER", s: 92, c: "#a8d8f0" }, { t: "GAMBLING CRIMES", s: 96, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(6.51, 13.94)} impacts={[[6.6, 0.08], [9.7, 0.12], [12.0, 0.08]]} /><Lights warm="#e8dcc8" />
  <Floor kind="tile" a="#3e3428" b="#30281e" unit={2.6} w={58} d={48} /><Court />
  <Plant p={[-7.6, 0, -2.4]} /><Plant p={[7.6, 0, -2.4]} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={pitcher} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={judge} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: -0.5 }} />
  {t < 9.5 ? <B k={pop(t, 6.6)} frame="#8ac8e8" lines={[{ t: "EMMANUEL CLASE", s: 92, c: "#a8d8f0" }, { t: "GUARDIANS CLOSER", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 9.5 && t < 11.9 ? <B k={pop(t, 9.6)} frame="#c8102e" lines={[{ t: "GUILTY", s: 140, c: "#ffd36a" }, { t: "ALL 4 COUNTS", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 11.9 ? <B k={pop(t, 12.0)} frame="#e8b84a" lines={[{ t: "BROOKLYN · MONDAY", s: 84, c: "#ffd36a" }, { t: "MONTH-LONG TRIAL", s: 88, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(13.94, 18.5)} impacts={[[14.1, 0.09], [16.0, 0.09], [17.9, 0.1]]} /><Lights warm="#d8e8f4" />
  <Floor kind="tile" a="#2c3644" b="#222a36" unit={2.6} w={58} d={48} /><Court />
  <Person p={[0, 0, -2.0]} h={4.4} look={judge} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0 }} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={pitcher} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={fan} f={f} pose={{ mood: "shock", arms: "chest", lookX: -0.5 }} />
  {t < 15.8 ? <B k={pop(t, 14.1)} frame="#8ac8e8" lines={[{ t: "WIRE FRAUD +", s: 100, c: "#a8d8f0" }, { t: "SPORTS BRIBERY", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 15.8 && t < 17.7 ? <B k={pop(t, 15.9)} frame="#3f9e5f" lines={[{ t: "MONEY", s: 120, c: "#9fe8b4" }, { t: "LAUNDERING", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 17.7 ? <B k={pop(t, 17.8)} frame="#e8b84a" lines={[{ t: "HERE IS HOW", s: 108, c: "#ffd36a" }, { t: "IT WORKED", s: 116, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(18.5, 25.18)} impacts={[[18.6, 0.08], [21.0, 0.12], [23.8, 0.09]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#24522c" b="#1c4224" unit={2.6} w={58} d={48} /><Stadium /><Ball t={t} dy={-2.6} />
  <Box p={[4.6, 2.6, -3.4]} s={[0.18, 3.4, 0.18]} color="#f5f7fa" line={0} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={pitcher} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={bettor} f={f} pose={{ mood: "shock", arms: "chest", lookX: -0.5 }} />
  {t < 20.9 ? <B k={pop(t, 18.6)} frame="#8ac8e8" lines={[{ t: "2023 TO 2025", s: 112, c: "#a8d8f0" }, { t: "18 PITCHES RIGGED", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 20.9 && t < 23.6 ? <B k={pop(t, 21.0)} frame="#c8102e" lines={[{ t: "DELIBERATE BALLS", s: 92, c: "#ffb08a" }, { t: "OR SLOWER PITCHES", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 23.6 ? <B k={pop(t, 23.7)} frame="#e8b84a" lines={[{ t: "BETTORS TIPPED", s: 100, c: "#ffd36a" }, { t: "IN ADVANCE", s: 108, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(25.18, 31.64)} impacts={[[25.3, 0.09], [28.2, 0.12], [31.0, 0.1]]} /><Lights warm="#d8f2de" />
  <Floor kind="tile" a="#1e3a2a" b="#162c20" unit={2.6} w={58} d={48} /><Stadium /><Money t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={bettor} f={f} pose={{ mood: "shock", arms: "chest", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.4} look={pitcher} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  {t < 27.9 ? <B k={pop(t, 25.3)} frame="#3f9e5f" lines={[{ t: "BET ON THOSE", s: 104, c: "#9fe8b4" }, { t: "EXACT PITCHES", s: 100, c: "#f5f7fa" }]} /> : null}
  {t >= 27.9 && t < 30.8 ? <B k={pop(t, 28.0)} frame="#e8b84a" lines={[{ t: "WON $460,000+", s: 112, c: "#ffd36a" }, { t: "AT LEAST", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 30.8 ? <B k={pop(t, 30.9)} frame="#c8102e" lines={[{ t: "HE COLLECTED", s: 104, c: "#ffb08a" }, { t: "KICKBACKS", s: 120, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(31.64, 35.0)} impacts={[[31.8, 0.09], [33.8, 0.09]]} /><Lights warm="#e8dcc8" />
  <Floor kind="tile" a="#3e3428" b="#30281e" unit={2.6} w={58} d={48} /><Court />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={pitcher} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={fan} f={f} pose={{ mood: "shock", arms: "chest", lookX: -0.5 }} />
  {t < 33.5 ? <B k={pop(t, 31.8)} frame="#8ac8e8" lines={[{ t: "TEAMMATE", s: 112, c: "#a8d8f0" }, { t: "LUIS ORTIZ", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 33.5 ? <B k={pop(t, 33.6)} frame="#e8b84a" lines={[{ t: "GUILTY ON JUST", s: 92, c: "#ffd36a" }, { t: "1 OF 4 COUNTS", s: 104, c: "#f5f7fa" }]} /> : null}
</>);
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(35.0, 40.86)} impacts={[[35.2, 0.09], [36.3, 0.12], [39.9, 0.09]]} /><Lights warm="#cfd8e8" />
  <Floor kind="tile" a="#262a36" b="#1c202a" unit={2.6} w={58} d={48} /><Court /><Bars />
  <Person p={[0, 0, -2.2]} h={4.4} look={pitcher} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0 }} />
  <Person p={[-3.4, 0, -0.9]} h={4.3} look={judge} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: 0.5 }} />
  <Person p={[3.4, 0, -0.9]} h={4.2} look={fan} f={f} pose={{ mood: "shock", arms: "chest", lookX: -0.5 }} />
  {t < 37.9 ? <B k={pop(t, 35.2)} frame="#c8102e" lines={[{ t: "FACES UP TO", s: 104, c: "#ffb08a" }, { t: "65 YEARS", s: 140, c: "#ffd36a" }]} /> : null}
  {t >= 37.9 && t < 39.6 ? <B k={pop(t, 38.0)} frame="#8ac8e8" lines={[{ t: "SENTENCING", s: 112, c: "#a8d8f0" }, { t: "STILL TO COME", s: 100, c: "#f5f7fa" }]} /> : null}
  {t >= 39.6 ? <B k={pop(t, 39.7)} frame="#e8b84a" lines={[{ t: "LIKELY LIFETIME", s: 96, c: "#ffd36a" }, { t: "BAN", s: 140, c: "#f5f7fa" }]} /> : null}
</>);
const S8 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(40.86, 44.2)} impacts={[[41.0, 0.1], [43.2, 0.08]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#1a2a3e" b="#14202e" unit={2.6} w={60} d={52} /><Stadium />
  <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
  <StreetLamp p={[-8.4, 0, -3.6]} /><StreetLamp p={[8.4, 0, -3.6]} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={pitcher} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={fan} f={f} pose={{ mood: "shock", arms: "chest", lookX: -0.4 }} />
  {t < 43.0 ? <B k={pop(t, 41.0)} frame="#c8102e" lines={[{ t: "CAREER", s: 132, c: "#ffb08a" }, { t: "EFFECTIVELY OVER", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 43.0 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 43.15), pop(t, 43.15), 1]}><Sign p={[0, 0, 0]} s={[12.6, 2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 6.51, 13.94, 18.5, 25.18, 31.64, 35.0, 40.86, 44.2];
export const FbV73: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#10222e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#241e16" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1c222c">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#10222e" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#12261c">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#241e16" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#161a24">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#101c2a" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,210,140,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
