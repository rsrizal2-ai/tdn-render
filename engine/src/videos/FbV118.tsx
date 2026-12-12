// FB REEL #118 - "1,700 Injured. It Registered as an Earthquake."
// FB 04:00 slot, premake 13 Dec 2026. Serbia Prva Iskra explosives
// factory blasts, Baric near Belgrade, Sat 12 Dec ~03:30: at least
// 11 killed incl. firefighter, >1,700 injured (Reuters official
// figures; Times: 1,600 sought medical help), >10 detonations in
// 15 min, 2.8 tremor, town of 6,000 evacuated, state of emergency,
// sabotage/accident/human error not ruled out, 3 days mourning.
// Hook-first, payoff middle, somber tone, no victim comedy.
// 9:16 720x1280 30fps, 1281 frames (42.61 s).
// CUTS=[0,10.6,14.27,21.0,24.97,30.05,34.26,38.23,42.61]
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

const suit: Look = { skin: "#e8b88a", body: "#1a2340", outfit: "shirt", shirt: "#24304f", hair: "short", hairColor: "#2a2a2a", shoe: "#0c0c12" };
const official: Look = { skin: "#c98f5f", body: "#26262e", outfit: "shirt", shirt: "#33333d", hair: "short", hairColor: "#3a3a3a", shoe: "#0c0c12" };
const woman: Look = { skin: "#d9a06a", body: "#5c2436", outfit: "shirt", shirt: "#6e2c42", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };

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




const Town = ({fire=0}:{fire?:number}) => (<>
  <Box p={[0,1.2,-10.4]} s={[30,2.4,0.6]} color="#101623" line={1} />
  {[-11,-7.5,-4,4,7.5,11].map((x,i)=><group key={x}>
    <Box p={[x,2.2+(i%3)*0.5,-11.6]} s={[2.4,4.4+(i%3),0.5]} color={i%2?"#1a2438":"#222f47"} line={1} />
    <Box p={[x,4.7+(i%3)*0.5,-11.6]} s={[2.8,0.5,0.6]} color="#3a2a2e" line={1} />
  </group>)}
  <Box p={[0,3.4,-9.6]} s={[7.5,6.8,1.2]} color="#2c2f38" line={2} />
  <Box p={[-2.2,8.6,-9.6]} s={[1.1,3.8,1.1]} color="#3d414c" line={1} />
  <Box p={[2.2,8.2,-9.6]} s={[1.1,3.0,1.1]} color="#343945" line={1} />
  {fire>0 ? <><Glow p={[0,5.2,-8.6]} r={4.6*fire} color="#ff7a2a" o={0.55} /><Glow p={[-1.8,4.0,-8.4]} r={2.8*fire} color="#ffb03a" o={0.5} /><Glow p={[2.0,6.0,-8.4]} r={2.4*fire} color="#ff5a1e" o={0.45} /></> : null}
</>);
const Seismo = ({t}:{t:number}) => (<group position={[0,1.5,-4.6]}>
  <Box p={[0,0,0]} s={[7.6,3.0,0.5]} color="#e8e2d2" line={2} />
  {[-3,-2,-1,0,1,2,3].map((x,i)=><Box key={x} p={[x, Math.sin(t*9+i*1.7)*(i===0||i===6?0.15:0.85), 0.32]} s={[0.55,0.55,0.08]} color="#c22e2e" line={0} />)}
</group>);
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 10.6)} impacts={[[0.1, 0.12], [2.2, 0.1], [5.8, 0.12]]} /><Lights warm="#ffd9b0" />
  <Floor kind="tile" a="#161a26" b="#11141f" unit={2.6} w={58} d={48} /><Town fire={t<3.9?0.6:1} />
  <Person p={[-3.1, 0, -0.9]} h={4.4} look={official} f={f} pose={{ mood: "shock", arms: "chest", lookX: 0.4 }} />
  <Person p={[3.1, 0, -0.9]} h={4.2} look={woman} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.4 }} />
  {t < 2.12 ? <B k={pop(t, 0.05)} frame="#e0483e" lines={[{ t: "1,700+ INJURED", s: 150, c: "#ff6a4a" }, { t: "SERBIA FACTORY BLAST", s: 72, c: "#f5f7fa" }]} /> : null}
  {t >= 2.12 && t < 3.98 ? <B k={pop(t, 2.2)} frame="#ffd36a" lines={[{ t: "IT REGISTERED AS", s: 92, c: "#f5f7fa" }, { t: "AN EARTHQUAKE", s: 118, c: "#ffd36a" }]} /> : null}
  {t >= 3.98 && t < 8.55 ? <B k={pop(t, 4.05)} frame="#e0483e" lines={[{ t: "SATURDAY 3:30 AM", s: 92, c: "#ff9a8a" }, { t: "PRVA ISKRA EXPLOSIVES", s: 70, c: "#f5f7fa" }]} /> : null}
  {t >= 8.55 ? <B k={pop(t, 8.62)} frame="#3a6ea8" lines={[{ t: "BARIC, NEAR BELGRADE", s: 72, c: "#a8c4e8" }, { t: "SERBIA", s: 150, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(10.6, 14.27)} impacts={[[10.7, 0.08]]} /><Lights warm="#e8dcc8" />
  <Floor kind="tile" a="#161a26" b="#11141f" unit={2.6} w={58} d={48} /><Town fire={0.8} />
  <Person p={[-2.9, 0, -0.9]} h={4.4} look={official} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4 }} />
  <Person p={[2.9, 0, -0.9]} h={4.2} look={woman} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.4 }} />
  {t < 12.98 ? <B k={pop(t, 10.68)} frame="#e0483e" lines={[{ t: "AT LEAST 11 KILLED", s: 96, c: "#ff6a4a" }, { t: "OFFICIALS SAY", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 12.98 ? <B k={pop(t, 13.05)} frame="#ffd36a" lines={[{ t: "INCLUDING A", s: 110, c: "#f5f7fa" }, { t: "FIREFIGHTER", s: 128, c: "#ffd36a" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(14.27, 21.0)} impacts={[[14.35, 0.1], [17.25, 0.12], [20.1, 0.09]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#141a2a" b="#10141f" unit={2.6} w={58} d={48} /><Town fire={0.5} /><Seismo t={t} />
  <Person p={[-3.4, 0, -0.6]} h={4.3} look={official} f={f} pose={{ mood: "shock", arms: "point", armK: 0.8, lookX: 0.5 }} />
  {t < 16.28 ? <B k={pop(t, 14.35)} frame="#ffd36a" lines={[{ t: "HERE IS THE PAYOFF", s: 76, c: "#ffd36a" }, { t: "SEISMOLOGISTS RECORDED", s: 64, c: "#f5f7fa" }]} /> : null}
  {t >= 16.28 && t < 19.33 ? <B k={pop(t, 16.36)} frame="#e0483e" lines={[{ t: "10+ DETONATIONS", s: 108, c: "#ff6a4a" }, { t: "IN 15 MINUTES", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 19.33 ? <B k={pop(t, 19.4)} frame="#ffd36a" lines={[{ t: "TREMOR: 2.8", s: 160, c: "#ffd36a" }, { t: "ON THE RICHTER SCALE", s: 66, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(21.0, 24.97)} impacts={[[21.1, 0.09], [23.3, 0.08]]} /><Lights warm="#e8dcc8" />
  <Floor kind="tile" a="#161a26" b="#11141f" unit={2.6} w={58} d={48} /><Town fire={0.4} />
  <Person p={[-2.9, 0, -0.9]} h={4.3} look={woman} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.9, 0, -0.9]} h={4.4} look={official} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.4 }} />
  {t < 23.23 ? <B k={pop(t, 21.08)} frame="#e0483e" lines={[{ t: "WINDOWS. DOORS.", s: 104, c: "#ff9a8a" }, { t: "ROOF TILES: GONE", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 23.23 ? <B k={pop(t, 23.3)} frame="#3a6ea8" lines={[{ t: "ACROSS A TOWN OF", s: 84, c: "#a8c4e8" }, { t: "6,000 PEOPLE", s: 128, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(24.97, 30.05)} impacts={[[25.05, 0.09], [28.15, 0.09]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#161a26" b="#11141f" unit={2.6} w={58} d={48} /><Town fire={0.7} />
  <Person p={[-3.0, 0, -0.7]} h={4.3} look={official} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, lookX: 0.5 }} />
  <Person p={[0.4, 0, -1.4]} h={4.2} look={woman} f={f} pose={{ mood: "gulp", arms: "chest", lookX: 0 }} />
  <Person p={[3.2, 0, -0.7]} h={4.4} look={suit} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4 }} />
  {t < 28.09 ? <B k={pop(t, 25.05)} frame="#ffd36a" lines={[{ t: "ENTIRE TOWN", s: 128, c: "#ffd36a" }, { t: "EVACUATED", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 28.09 ? <B k={pop(t, 28.16)} frame="#e0483e" lines={[{ t: "STATE OF EMERGENCY", s: 78, c: "#ff9a8a" }, { t: "MORE BLASTS FEARED", s: 84, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(30.05, 34.26)} impacts={[[30.15, 0.08], [32.3, 0.08]]} /><Lights warm="#e8dcc8" />
  <Floor kind="tile" a="#161a26" b="#11141f" unit={2.6} w={58} d={48} /><Town fire={0.55} />
  <Person p={[-2.9, 0, -0.9]} h={4.3} look={official} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4 }} />
  <Person p={[2.9, 0, -0.9]} h={4.2} look={woman} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.4 }} />
  {t < 32.26 ? <B k={pop(t, 30.13)} frame="#e0483e" lines={[{ t: "FACTORY COMPLEX", s: 96, c: "#ff9a8a" }, { t: "LEFT SMOLDERING", s: 100, c: "#f5f7fa" }]} /> : null}
  {t >= 32.26 ? <B k={pop(t, 32.34)} frame="#3a6ea8" lines={[{ t: "DO NOT DRINK", s: 128, c: "#a8c4e8" }, { t: "THE WATER", s: 140, c: "#f5f7fa" }]} /> : null}
</>);
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(34.26, 38.23)} impacts={[[34.35, 0.08], [35.85, 0.09]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#141a2a" b="#10141f" unit={2.6} w={58} d={48} /><Town fire={0.35} />
  <Person p={[-2.9, 0, -0.9]} h={4.4} look={official} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.9, 0, -0.9]} h={4.3} look={suit} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.4 }} />
  {t < 35.79 ? <B k={pop(t, 34.34)} frame="#ffd36a" lines={[{ t: "INVESTIGATORS:", s: 104, c: "#ffd36a" }, { t: "NOTHING RULED OUT", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 35.79 ? <B k={pop(t, 35.87)} frame="#e0483e" lines={[{ t: "SABOTAGE? ACCIDENT?", s: 76, c: "#ff9a8a" }, { t: "HUMAN ERROR?", s: 116, c: "#f5f7fa" }]} /> : null}
</>);
const S8 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(38.23, 42.61)} impacts={[[38.3, 0.08], [41.25, 0.08]]} /><Lights warm="#e8eef7" />
  <Floor kind="tile" a="#141824" b="#0f121c" unit={2.6} w={60} d={52} /><Town fire={0.25} /><Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
  <Person p={[-2.9, 0, -0.9]} h={4.4} look={official} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4 }} />
  <Person p={[2.9, 0, -0.9]} h={4.2} look={woman} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.4 }} />
  {t < 41.17 ? <B k={pop(t, 38.31)} frame="#3a6ea8" lines={[{ t: "SERBIA: 3 DAYS OF", s: 88, c: "#a8c4e8" }, { t: "NATIONAL MOURNING", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 41.17 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 41.27), pop(t, 41.27), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 10.6, 14.27, 21.0, 24.97, 30.05, 34.26, 38.23, 42.61];
export const FbV118: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#120f18">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#120f18" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0d1424" trans="zoom">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#120f18">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#16101a" trans="flash">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#120f18">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0d1424" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0d1018">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,110,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
