// FB REEL #58 - "883 Dead. 520 Still Missing."
// FB 04:00 slot, batch 8 Dec 2026. Cyclone Senyar Sumatra: BNPB toll
// 883 dead / 520 missing across Aceh, North + West Sumatra (reported
// 6 Dec, up from 770 on 3 Dec); ~3.3M affected, ~1.1M displaced; fresh
// Bener Meriah flash floods before dawn 6 Dec (7 bridges cut, 184 homes
// damaged, ~4,489 affected, 14-day emergency 6-19 Dec); Aceh governor
// hunger warning for unreachable villages. Verified 8 Dec 2026: AP + AFP
// (toll, governor), Bernama/Antara/CNN Indonesia via BNPB (Bener Meriah).
// Hook-first, payoff (hunger, not floodwater) middle ~19s. Respectful,
// no graphic detail. 9:16 720x1280 30fps, 1301 frames (43.28s voice).
// CUTS = [0, 5.25, 14.7, 20.6, 28.16, 37.08, 43.28].
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Building, StreetLamp } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const rescuer: Look = { skin: "#c98f5f", body: "#e86a17", outfit: "shirt", shirt: "#f58220", hair: "short", hairColor: "#0c0c12", shoe: "#0c0c12" };
const villager: Look = { skin: "#e8b98d", body: "#2e6a8c", outfit: "shirt", shirt: "#4aa8d8", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const mother: Look = { skin: "#d9a06a", body: "#2e6a8c", outfit: "shirt", shirt: "#4aa8d8", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const official: Look = { skin: "#e8b98d", body: "#2a2a3a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };
const elder: Look = { skin: "#c98f5f", body: "#3a2a4e", outfit: "leather", shirt: "#5e3a7a", hair: "short", hairColor: "#0c0c12", shoe: "#0c0c12" };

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
const B = ({ k, frame, lines, y = 10.55 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={13.2} bg="#101828" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));

const Servers = () => (<>
  {[-7.5, -2.6, 2.6, 7.5].map((x, i) => (<group key={x}>
    <Box p={[x, 3.6, -8.6]} s={[3.4, 7.2, 1.6]} color="#1d2a42" line={1} />
    {[1.6, 3.2, 4.8, 6.2].map((y) => <Box key={y} p={[x, y, -7.72]} s={[2.7, 0.85, 0.12]} color="#2c425e" line={0} />)}
    <Glow p={[x - 1.0, 6.2, -7.5]} r={0.42} color={i % 2 ? "#ff5a4a" : "#2fd46a"} o={0.75} />
    <Glow p={[x + 0.2, 4.8, -7.5]} r={0.36} color="#8ae8ff" o={0.7} />
  </group>))}
</>);
const House = ({ x = 0, z = -8.8 }: { x?: number; z?: number }) => (<group position={[x, 0, z]}>
  <Box p={[0, 2.4, 0]} s={[7.6, 4.8, 2.2]} color="#f2e2c4" line={1} />
  <group position={[0, 5.6, 0]} rotation={[0, 0, 0.62]}><Box p={[-2.15, 0, 0]} s={[5.4, 0.5, 2.9]} color="#b03a2e" line={1} /></group>
  <group position={[0, 5.6, 0]} rotation={[0, 0, -0.62]}><Box p={[2.15, 0, 0]} s={[5.4, 0.5, 2.9]} color="#b03a2e" line={1} /></group>
  <Box p={[0, 1.7, 1.16]} s={[1.7, 3.4, 0.14]} color="#6e4a2e" line={1} />
  <Box p={[-2.6, 3.0, 1.16]} s={[1.6, 1.6, 0.14]} color="#ffe9a8" line={1} />
  <Box p={[2.6, 3.0, 1.16]} s={[1.6, 1.6, 0.14]} color="#ffe9a8" line={1} />
</group>);
const City = () => (<>
  <Building p={[-9.4, 0, -12]} s={[4.2, 7.5, 3]} color="#22304e" seed={3} />
  <Building p={[9.4, 0, -12]} s={[4.2, 8.5, 3]} color="#1d2a42" seed={7} />
  <Building p={[0, 0, -14]} s={[6.5, 9.5, 3.5]} color="#26365a" seed={5} />
</>);


const Water = ({y=0.55}:{y?:number}) => (<>
  <Box p={[0,y,-4.6]} s={[30,1.1,9]} color="#1d6fb8" line={0} />
  <Box p={[-4,y+0.62,-3.4]} s={[7,0.22,1.4]} color="#7fd0ff" line={0} />
  <Box p={[4.5,y+0.62,-5.6]} s={[8,0.22,1.4]} color="#5cb8f0" line={0} />
</>);
const Hills = () => (<>
  <Box p={[-9,2.6,-12]} s={[11,5.2,2]} color="#1e4a38" line={1} />
  <Box p={[9,3.1,-12.5]} s={[11,6.2,2]} color="#265c44" line={1} />
  <Box p={[0,2.0,-13.5]} s={[12,4.0,2]} color="#173d2e" line={1} />
</>);
const Bridge = () => (<>
  <Box p={[-5.6,2.5,-6.5]} s={[6.4,0.55,2.2]} color="#8a6a4a" line={1} />
  <group position={[5.2,2.1,-6.5]} rotation={[0,0,-0.28]}><Box p={[0,0,0]} s={[6.0,0.55,2.2]} color="#8a6a4a" line={1} /></group>
  <Box p={[-8.2,1.1,-6.5]} s={[0.8,2.8,1.8]} color="#6e5238" line={1} />
  <Box p={[8.0,0.8,-6.5]} s={[0.8,2.2,1.8]} color="#6e5238" line={1} />
</>);

/* S1 0-5.25 hook */
const K1: Key[] = [{ t: 0, pos: [0, 4.4, 11.9], look: [0, 4.6, -6], fov: 60 }, { t: 5.25, pos: [0, 4.2, 10.5], look: [0, 4.6, -6], fov: 58 }];
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.2, 0.1], [1.4, 0.1]]} /><Lights warm="#cfe8ff" />
  <Floor kind="tile" a="#2c4a5e" b="#223a4a" unit={2.6} w={56} d={46} />
  <Hills /><House /><Water />
  <Person p={[-2.65, 0.9, -1.7]} h={4.55} look={rescuer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.65, 0.9, -1.7]} h={4.55} look={villager} f={f} pose={{ mood: "shock", arms: "chest", nerv: 0.5, lookX: -0.5 }} />
  {t < 1.35 ? <B k={pop(t, 0.05)} frame="#e5233a" lines={[{ t: "883 DEAD", s: 150, c: "#ff9a8a" }, { t: "IN SUMATRA", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 1.35 && t < 3.1 ? <B k={pop(t, 1.4)} frame="#ffb84a" lines={[{ t: "520 STILL", s: 128, c: "#ffb84a" }, { t: "MISSING", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 3.1 ? <B k={pop(t, 3.15)} frame="#e5233a" lines={[{ t: "STILL", s: 128, c: "#ff9a8a" }, { t: "GROWING", s: 128, c: "#f5f7fa" }]} /> : null}
</>);

/* S2 5.25-14.7 toll by Dec 6, provinces, up from 770 */
const K2: Key[] = [{ t: 5.25, pos: [-1.2, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 14.7, pos: [-0.4, 4.2, 9.9], look: [0, 4.4, -6], fov: 58 }];
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K2} impacts={[[5.4, 0.09], [9.4, 0.09], [12.6, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#3a3428" b="#2c281e" unit={2.6} w={58} d={48} />
  <Hills /><House x={-4.5} /><House x={4.5} /><Water y={0.35} />
  <Person p={[-2.65, 0.7, -1.7]} h={4.55} look={official} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.65, 0.7, -1.7]} h={4.55} look={mother} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: -0.5 }} />
  {t < 9.3 ? <B k={pop(t, 5.4)} frame="#8ae8ff" lines={[{ t: "BY DECEMBER 6", s: 96, c: "#8ae8ff" }, { t: "TOLL CONFIRMED", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 9.3 && t < 12.5 ? <B k={pop(t, 9.4)} frame="#ffb84a" lines={[{ t: "ACEH + NORTH", s: 96, c: "#ffb84a" }, { t: "+ WEST SUMATRA", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 12.5 ? <B k={pop(t, 12.6)} frame="#e5233a" lines={[{ t: "770 TO 883", s: 128, c: "#ff9a8a" }, { t: "IN 3 DAYS", s: 104, c: "#f5f7fa" }]} /> : null}
</>);

/* S3 14.7-20.6 payoff: hunger, not floodwater */
const K3: Key[] = [{ t: 14.7, pos: [0, 4.4, 11.1], look: [0, 4.4, -6], fov: 60 }, { t: 20.6, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[14.85, 0.1], [17.0, 0.09], [19.0, 0.12]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#4a3428" b="#38281e" unit={2.6} w={58} d={48} />
  <Hills /><House /><Bridge />
  <Person p={[0, 0, -2.3]} h={4.4} look={official} f={f} pose={{ mood: "worry", arms: "point", armK: 0.95, armR: [0.95, 0.5], lookX: 0 }} />
  <Person p={[-2.65, 0, -1.7]} h={4.55} look={elder} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: 0.5 }} />
  <Person p={[2.65, 0, -1.7]} h={4.55} look={mother} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: -0.5 }} />
  {t < 16.9 ? <B k={pop(t, 14.85)} frame="#ffd36a" lines={[{ t: "THE DANGER", s: 112, c: "#ffd36a" }, { t: "NOW", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 16.9 && t < 18.9 ? <B k={pop(t, 17.0)} frame="#ffb84a" lines={[{ t: "VILLAGES CUT OFF", s: 88, c: "#ffb84a" }, { t: "UNREACHABLE", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 18.9 ? <B k={pop(t, 19.0)} frame="#e5233a" lines={[{ t: "NOT FLOODWATER", s: 84, c: "#ff9a8a" }, { t: "HUNGER", s: 140, c: "#f5f7fa" }]} /> : null}
</>);

/* S4 20.6-28.16 cyclone scale */
const K4: Key[] = [{ t: 20.6, pos: [0, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 28.16, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[20.75, 0.1], [24.6, 0.09], [26.8, 0.1]]} /><Lights warm="#cfe8ff" />
  <Floor kind="tile" a="#243a5e" b="#1a2c48" unit={2.6} w={58} d={48} />
  <Hills /><House x={-4.5} /><House x={4.5} /><Water y={0.7} />
  <Glow p={[0, 8.2, -10]} r={3.6} color="#8ae8ff" o={0.4} />
  <Person p={[-2.65, 1.05, -1.7]} h={4.55} look={rescuer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.65, 1.05, -1.7]} h={4.55} look={villager} f={f} pose={{ mood: "shock", arms: "chest", nerv: 0.5, lookX: -0.5 }} />
  {t < 24.5 ? <B k={pop(t, 20.75)} frame="#8ae8ff" lines={[{ t: "CYCLONE SENYAR", s: 96, c: "#8ae8ff" }, { t: "FLOODS + LANDSLIDES", s: 72, c: "#f5f7fa" }]} /> : null}
  {t >= 24.5 && t < 26.7 ? <B k={pop(t, 24.6)} frame="#ffb84a" lines={[{ t: "3.3 MILLION", s: 112, c: "#ffb84a" }, { t: "PEOPLE AFFECTED", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 26.7 ? <B k={pop(t, 26.8)} frame="#e5233a" lines={[{ t: "1.1 MILLION", s: 112, c: "#ff9a8a" }, { t: "DISPLACED", s: 112, c: "#f5f7fa" }]} /> : null}
</>);

/* S5 28.16-37.08 Bener Meriah fresh floods */
const K5: Key[] = [{ t: 28.16, pos: [0, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 37.08, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K5} impacts={[[28.3, 0.09], [31.0, 0.1], [33.7, 0.1], [35.7, 0.09]]} /><Lights warm="#d8e8ff" />
  <Floor kind="tile" a="#2c3a4a" b="#202c38" unit={2.6} w={58} d={48} />
  <Hills /><House /><Bridge /><Water y={0.3} />
  <Person p={[-2.65, 0.65, -1.7]} h={4.55} look={rescuer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.65, 0.65, -1.7]} h={4.55} look={mother} f={f} pose={{ mood: "shock", arms: "chest", nerv: 0.5, lookX: -0.5 }} />
  {t < 30.9 ? <B k={pop(t, 28.3)} frame="#8ae8ff" lines={[{ t: "BEFORE DAWN", s: 104, c: "#8ae8ff" }, { t: "DECEMBER 6", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 30.9 && t < 33.6 ? <B k={pop(t, 31.0)} frame="#ffb84a" lines={[{ t: "FRESH FLOODS HIT", s: 84, c: "#ffb84a" }, { t: "BENER MERIAH", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 33.6 && t < 35.6 ? <B k={pop(t, 33.7)} frame="#e5233a" lines={[{ t: "7 BRIDGES", s: 128, c: "#ff9a8a" }, { t: "CUT OFF", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 35.6 ? <B k={pop(t, 35.7)} frame="#e5233a" lines={[{ t: "184 HOMES", s: 128, c: "#ff9a8a" }, { t: "DAMAGED", s: 112, c: "#f5f7fa" }]} /> : null}
</>);

/* S6 37.08-43.28 emergency + rescuers + brand */
const K6: Key[] = [{ t: 37.08, pos: [0, 4.5, 11.5], look: [0, 4.5, -6], fov: 60 }, { t: 43.28, pos: [0, 4.3, 10.1], look: [0, 4.5, -6], fov: 58 }];
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K6} impacts={[[37.2, 0.1], [39.4, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#3a3428" b="#2c281e" unit={2.6} w={60} d={52} />
  <Box p={[0, 5.8, -11]} s={[27, 11.6, 0.4]} color="#14202e" line={0} />
  <Hills /><House /><Bridge />
  <StreetLamp p={[-8.6, 0, -3.6]} /><StreetLamp p={[8.6, 0, -3.6]} />
  <Plant p={[-6.8, 0, -2.6]} /><Plant p={[6.8, 0, -2.6]} />
  <Person p={[-2.65, 0, -1.9]} h={4.55} look={rescuer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.95, armR: [0.95, 0.5], lookX: 0.5 }} />
  <Person p={[2.65, 0, -1.9]} h={4.55} look={villager} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: -0.5 }} />
  {t < 39.3 ? <B k={pop(t, 37.2)} frame="#ffb84a" lines={[{ t: "14-DAY EMERGENCY", s: 84, c: "#ffb84a" }, { t: "TO DECEMBER 19", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 39.3 && t < 41.5 ? <B k={pop(t, 39.4)} frame="#2fd46a" lines={[{ t: "RESCUERS RACING", s: 88, c: "#8ae8a8" }, { t: "CUT ROADS", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 41.5 ? <group position={[0, 7.7, -5.2]} scale={[pop(t, 41.65), pop(t, 41.65), 1]}><Sign p={[0, 0, 0]} s={[12.6, 2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 5.25, 14.7, 20.6, 28.16, 37.08, 43.28];
export const FbV58: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#16262e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#2c2816" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#2c1e16">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#14263e" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#16222e" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#1e1a14" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 5.25 ? "rgba(120,190,255,.06)" : t < 14.7 ? "rgba(255,180,110,.05)" : t < 20.6 ? "rgba(255,210,110,.06)" : t < 28.16 ? "rgba(120,190,255,.06)" : t < 37.08 ? "rgba(140,200,255,.05)" : "rgba(255,200,130,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
