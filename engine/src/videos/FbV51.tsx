// FB REEL #51 — "The Jazz Legend Trump Just Pardoned"
// FB 14:00 slot, premake 7 Dec 2026. Story: President Donald Trump
// granted a posthumous pardon to jazz legend Billie Holiday, born
// Eleanora Fagan, for her 1947 federal narcotics-possession conviction
// in Pennsylvania (year and a day in prison after a hotel-room raid).
// Granted Wed 2 Dec 2026, made public Fri 4 Dec; one of 60+ pardons
// and commutations that week, incl. boxer Joe Louis. Holiday died in
// 1959 at 44 — 67 years before the pardon. Her 1939 "Strange Fruit"
// became a protest anthem; the conviction cost her the right to sing
// in New York nightclubs. Verified 7 Dec 2026 (AP, Reuters, NPR).
// Hook-first ("67 YEARS AFTER HER DEATH" first frame), payoff
// (conviction wiped away) in the middle. 9:16 720x1280 30fps,
// 1313 frames (43.67 s voiceover). Production only.
// CUTS = [0, 5.23, 10.82, 16.33, 19.66, 24.22, 29.19, 35.99, 43.67].
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Building, Curtain, SpotCone } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const billie: Look = { skin: "#6b3f22", body: "#8c1d40", outfit: "shirt", shirt: "#8c1d40", hair: "bob", hairColor: "#0c0c12", shoe: "#f5f7fa" };
const trump: Look = { skin: "#e8b98d", body: "#1a2a5e", outfit: "suit", shirt: "#f5f7fa", tie: "#c8102e", hair: "swept", hairColor: "#e8c85a", shoe: "#0c0c12" };
const official: Look = { skin: "#c98f5f", body: "#14141c", outfit: "suit", shirt: "#f5f7fa", tie: "#2a7ae8", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const boxer: Look = { skin: "#8a5a32", body: "#e8a020", outfit: "shirt", shirt: "#e8a020", hair: "short", hairColor: "#0c0c12", shoe: "#0c0c12" };
const fan1: Look = { skin: "#e8b98d", body: "#2a7a5e", outfit: "shirt", shirt: "#2a7a5e", hair: "bob", hairColor: "#3a2a1a", shoe: "#0c0c12" };
const fan2: Look = { skin: "#d9a06a", body: "#5e2a8c", outfit: "shirt", shirt: "#5e2a8c", hair: "short", hairColor: "#0c0c12", shoe: "#f5f7fa" };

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
const B = ({ k, frame, lines }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[] }) =>
  k > 0.02 ? <group position={[0, 10.0, -9.2]} scale={[k, k, 1]}><Board p={[0,0,0]} w={12.6} bg="#140a24" frame={frame} lines={lines} /></group> : null;

const Mic = ({ p }: { p: V3 }) => (
  <group position={p}>
    <Cyl p={[0, 1.5, 0]} rt={0.05} h={3.0} color="#2b3350" line={2} />
    <Ball p={[0, 3.15, 0]} r={0.30} color="#d8d8e0" />
    <Cyl p={[0, 0.06, 0]} rt={0.42} h={0.12} color="#2b3350" line={2} />
  </group>
);
const Piano = ({ p }: { p: V3 }) => (
  <group position={p}>
    <Box p={[0, 1.15, 0]} s={[3.4, 0.5, 1.6]} color="#14141c" line={1} />
    <Box p={[0, 1.48, 0.55]} s={[3.1, 0.14, 0.5]} color="#f5f7fa" line={2} />
    <Box p={[-1.45, 0.45, 0.6]} s={[0.18, 0.9, 0.18]} color="#14141c" line={2} />
    <Box p={[1.45, 0.45, 0.6]} s={[0.18, 0.9, 0.18]} color="#14141c" line={2} />
    <Box p={[1.45, 0.45, -0.6]} s={[0.18, 0.9, 0.18]} color="#14141c" line={2} />
  </group>
);
const Stage = ({ curtain = "#5e1030", floorA = "#4a2a18", floorB = "#3a2012" }: { curtain?: string; floorA?: string; floorB?: string }) => (<>
  <Floor kind="plank" a={floorA} b={floorB} unit={2.6} w={58} d={48} />
  <Curtain p={[0, 6.2, -12.5]} s={[30, 12.4]} color={curtain} folds={9} />
  <Glow p={[0, 8.6, -9.6]} r={3.6} color="#e8a020" o={0.35} />
  <SpotCone p={[0, 11.5, -3]} h={11} r={3.4} o={0.13} />
</>);
const Bars = () => (<>
  {[-2.4, -1.2, 0, 1.2, 2.4].map((x) => <Box key={x} p={[x, 3.4, -1.2]} s={[0.16, 6.8, 0.16]} color="#9aa0b8" line={1} />)}
  <Box p={[0, 6.6, -1.2]} s={[5.6, 0.22, 0.2]} color="#9aa0b8" line={1} />
</>);
const K = (a: number, b: number): Key[] => [
  { t: a, pos: [0, 4.0, 11.8], look: [0, 3.9, -5], fov: 60 },
  { t: b, pos: [0.0, 4.2, 13.4], look: [0, 4.4, -6], fov: 58 },
];
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));


const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 5.23)} impacts={[[0.20, 0.09], [2.95, 0.09]]} />
  <Lights warm="#fff2d8" /><Stage />
  <Mic p={[0.9, 0, -2.2]} /><Piano p={[-4.6, 0, -5.5]} />
  <Person p={[-3.9, 0, -3]} h={4.3} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.4] }} />
  <Person p={[0, 0, -3]} h={4.3} look={billie} f={f} pose={{ mood: "grin", arms: "head" }} />
  <Person p={[3.9, 0, -3]} h={4.3} look={trump} f={f} pose={{ mood: "grin", arms: "point", armK: 0.95, armR: [-0.9, 0.5] }} />
  {t < 2.75 ? <B k={pop(t, 0.05)} frame="#ffd36a" lines={[{ t: "67 YEARS AFTER", s: 104, c: "#ffd36a" }, { t: "HER DEATH", s: 118, c: "#f5f7fa" }]} /> : null}
  {t >= 2.75 ? <B k={pop(t, 2.85)} frame="#e8a020" lines={[{ t: "BILLIE HOLIDAY", s: 96, c: "#ffb8d0" }, { t: "PARDONED", s: 118, c: "#ffd36a" }]} /> : null}
</>);

const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(5.23, 10.82)} impacts={[[5.45, 0.09], [7.90, 0.09]]} />
  <Lights warm="#ffe8c8" /><Stage curtain="#3a1a5e" />
  <Mic p={[0.9, 0, -2.2]} /><Piano p={[4.6, 0, -5.5]} />
  <Person p={[-3.9, 0, -3]} h={4.3} look={fan1} f={f} pose={{ mood: "grin", arms: "head" }} />
  <Person p={[0, 0, -3]} h={4.3} look={billie} f={f} pose={{ mood: "smile", arms: "chest" }} />
  <Person p={[3.9, 0, -3]} h={4.3} look={fan2} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5, sweat: 0.7 }} />
  {t < 7.7 ? <B k={pop(t, 5.35)} frame="#b88aff" lines={[{ t: "BORN ELEANORA", s: 92, c: "#d8c8ff" }, { t: "FAGAN", s: 118, c: "#f5f7fa" }]} /> : null}
  {t >= 7.7 ? <B k={pop(t, 7.8)} frame="#8a96b8" lines={[{ t: "DIED 1959", s: 118, c: "#f5f7fa" }, { t: "ONLY 44", s: 104, c: "#ffb8d0" }]} /> : null}
</>);

const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(10.82, 16.33)} impacts={[[11.05, 0.09], [13.80, 0.09]]} />
  <Lights warm="#fff2d8" /><Stage curtain="#103a2a" />
  <Mic p={[-0.9, 0, -2.2]} />
  <Box p={[0, 2.2, -6.2]} s={[2.6, 3.6, 0.12]} color="#fbf4e2" line={1} />
  <Person p={[-3.9, 0, -3]} h={4.3} look={trump} f={f} pose={{ mood: "grin", arms: "point", armK: 0.95, armR: [0.9, 0.5] }} />
  <Person p={[0, 0, -3]} h={4.3} look={billie} f={f} pose={{ mood: "laugh", arms: "head" }} />
  <Person p={[3.9, 0, -3]} h={4.3} look={official} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.5, sweat: 0.8 }} />
  {t < 13.6 ? <B k={pop(t, 10.95)} frame="#2fd46a" lines={[{ t: "CONVICTION", s: 110, c: "#f5f7fa" }, { t: "WIPED AWAY", s: 110, c: "#7dffb0" }]} /> : null}
  {t >= 13.6 ? <B k={pop(t, 13.7)} frame="#2a7ae8" lines={[{ t: "1947 NARCOTICS", s: 92, c: "#8ab8ff" }, { t: "PENNSYLVANIA", s: 96, c: "#f5f7fa" }]} /> : null}
</>);

const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(16.33, 19.66)} impacts={[[16.55, 0.09], [18.35, 0.09]]} />
  <Lights warm="#fff2d8" />
  <Floor kind="marble" a="#2a3550" b="#1e283e" unit={2.6} w={58} d={48} />
  <Building p={[-9.0, 0, -12]} s={[3.8, 8.0, 3]} color="#1a2a5e" seed={3} />
  <Building p={[9.2, 0, -12]} s={[3.6, 9.5, 3]} color="#2a1a3e" seed={7} />
  <Glow p={[0, 8.6, -9.6]} r={3.4} color="#2a7ae8" o={0.35} />
  <Person p={[-3.9, 0, -3]} h={4.3} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.4] }} />
  <Person p={[0, 0, -3]} h={4.3} look={trump} f={f} pose={{ mood: "grin", arms: "head" }} />
  <Person p={[3.9, 0, -3]} h={4.3} look={fan1} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.5, sweat: 0.7 }} />
  {t < 18.2 ? <B k={pop(t, 16.45)} frame="#ffd36a" lines={[{ t: "GRANTED", s: 118, c: "#f5f7fa" }, { t: "WEDNESDAY", s: 104, c: "#ffd36a" }]} /> : null}
  {t >= 18.2 ? <B k={pop(t, 18.25)} frame="#2a7ae8" lines={[{ t: "MADE PUBLIC", s: 104, c: "#8ab8ff" }, { t: "FRIDAY", s: 118, c: "#f5f7fa" }]} /> : null}
</>);

const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(19.66, 24.22)} impacts={[[19.90, 0.09], [22.70, 0.09]]} />
  <Lights warm="#d8e4ff" /><Stage curtain="#232838" floorA="#2e3444" floorB="#232838" />
  <Bars />
  <Person p={[-3.9, 0, -3]} h={4.3} look={official} f={f} pose={{ mood: "angry", arms: "point", armK: 0.95, armR: [0.9, 0.4] }} />
  <Person p={[0, 0, -3.4]} h={4.3} look={billie} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.6, sweat: 0.9 }} />
  <Person p={[3.9, 0, -3]} h={4.3} look={fan2} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.5, sweat: 0.8 }} />
  {t < 22.5 ? <B k={pop(t, 19.8)} frame="#e5233a" lines={[{ t: "A YEAR AND A DAY", s: 88, c: "#ff8a8a" }, { t: "IN PRISON", s: 110, c: "#f5f7fa" }]} /> : null}
  {t >= 22.5 ? <B k={pop(t, 22.6)} frame="#e8a020" lines={[{ t: "HOTEL ROOM", s: 104, c: "#ffd36a" }, { t: "RAIDED", s: 118, c: "#f5f7fa" }]} /> : null}
</>);

const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(24.22, 29.19)} impacts={[[24.45, 0.09], [27.50, 0.09]]} />
  <Lights warm="#ffe8c8" /><Stage curtain="#5e1030" />
  <Mic p={[0.9, 0, -2.2]} /><Piano p={[-4.6, 0, -5.5]} />
  <Box p={[3.9, 2.6, -6.0]} s={[1.8, 5.2, 0.18]} color="#3a2012" line={1} />
  <Person p={[-3.9, 0, -3]} h={4.3} look={fan1} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5, sweat: 0.7 }} />
  <Person p={[0, 0, -3]} h={4.3} look={billie} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.6, sweat: 0.9 }} />
  <Person p={[3.9, 0, -3]} h={4.3} look={official} f={f} pose={{ mood: "deadpan", arms: "down" }} />
  {t < 27.3 ? <B k={pop(t, 24.35)} frame="#e5233a" lines={[{ t: "BANNED FROM", s: 104, c: "#ff8a8a" }, { t: "NY NIGHTCLUBS", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 27.3 ? <B k={pop(t, 27.4)} frame="#ffd36a" lines={[{ t: "THE ROOMS THAT", s: 88, c: "#ffd36a" }, { t: "MADE HER FAMOUS", s: 84, c: "#f5f7fa" }]} /> : null}
</>);

const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(29.19, 35.99)} impacts={[[29.40, 0.09], [32.50, 0.09], [33.90, 0.09]]} />
  <Lights warm="#fff2d8" /><Stage curtain="#3a1a5e" />
  <Mic p={[0.9, 0, -2.2]} /><Piano p={[4.6, 0, -5.5]} />
  <Person p={[-3.9, 0, -3]} h={4.3} look={fan2} f={f} pose={{ mood: "grin", arms: "head" }} />
  <Person p={[0, 0, -3]} h={4.3} look={billie} f={f} pose={{ mood: "laugh", arms: "head" }} />
  <Person p={[3.9, 0, -3]} h={4.3} look={fan1} f={f} pose={{ mood: "grin", arms: "head" }} />
  {t < 32.3 ? <B k={pop(t, 29.3)} frame="#ffb8d0" lines={[{ t: "STRANGE FRUIT", s: 104, c: "#ffb8d0" }, { t: "1939", s: 118, c: "#f5f7fa" }]} /> : null}
  {t >= 32.3 && t < 33.7 ? <B k={pop(t, 32.4)} frame="#b88aff" lines={[{ t: "A PROTEST", s: 110, c: "#d8c8ff" }, { t: "ANTHEM", s: 118, c: "#f5f7fa" }]} /> : null}
  {t >= 33.7 ? <B k={pop(t, 33.8)} frame="#ffd36a" lines={[{ t: "HER VOICE CHANGED", s: 84, c: "#ffd36a" }, { t: "JAZZ FOREVER", s: 104, c: "#f5f7fa" }]} /> : null}
</>);

const S8 = ({ t, f }: Ctx) => {
  const brandK = pop(t, 42.15);
  return (<>
  <Cam t={t} keys={[{ t: 35.99, pos: [0, 4.5, 15.6], look: [0, 4.5, -6], fov: 60 }, { t: 43.67, pos: [0, 4.3, 13.6], look: [0, 4.5, -6], fov: 58 }]} impacts={[[36.20, 0.09], [39.00, 0.09], [40.90, 0.09]]} />
  <Lights warm="#fff2d8" />
  <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
  <Floor kind="plank" a="#4a2a18" b="#3a2012" unit={2.6} w={60} d={52} />
  <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1a0a2e" line={0} />
  <Glow p={[0, 6.8, -10.6]} r={4.4} color="#e8a020" o={0.4} />
  <Curtain p={[-10.5, 6.2, -9.8]} s={[7, 12.4]} color="#5e1030" folds={5} />
  <Curtain p={[10.5, 6.2, -9.8]} s={[7, 12.4]} color="#5e1030" folds={5} />
  <Mic p={[0.9, 0, -4.2]} />
  <Person p={[-3.9, 0, -5.2]} h={4.2} look={billie} f={f} pose={{ mood: "smile", arms: "chest" }} />
  <Person p={[3.9, 0, -5.2]} h={4.2} look={boxer} f={f} pose={{ mood: "grin", arms: "head" }} />
  <Plant p={[-9.2, 0, -3.6]} /><Plant p={[9.2, 0, -3.6]} />
  {t < 38.8 ? <B k={pop(t, 36.1)} frame="#ffd36a" lines={[{ t: "60+ PARDONS", s: 110, c: "#ffd36a" }, { t: "THIS WEEK", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 38.8 && t < 40.7 ? <B k={pop(t, 38.9)} frame="#e8a020" lines={[{ t: "ALONGSIDE", s: 104, c: "#f5f7fa" }, { t: "JOE LOUIS", s: 118, c: "#ffd36a" }]} /> : null}
  {t >= 40.7 && t < 42.05 ? <B k={pop(t, 40.8)} frame="#ffb8d0" lines={[{ t: "SHE NEVER LIVED", s: 92, c: "#ffb8d0" }, { t: "TO HEAR IT", s: 110, c: "#f5f7fa" }]} /> : null}
  {brandK > 0.02 && t >= 42.05 ? <group position={[0, 9.4, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[10.6, 1.15]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 5.23, 10.82, 16.33, 19.66, 24.22, 29.19, 35.99, 43.67];
export const FbV51: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1a0a1e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#140a2e" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0a1e16">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1428" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#141824">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#1a0a1e" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#140a2e">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#12081f" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 16.33 ? "rgba(255,180,80,.05)" : t < 29.19 ? "rgba(120,160,255,.05)" : "rgba(255,140,190,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
