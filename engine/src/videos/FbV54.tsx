// FB REEL #54 — "One Year After Bondi"
// FB 20:00 slot, premake 7 Dec 2026. About 15,000 people gathered Sunday
// evening 6 Dec 2026 at Bondi Beach, Sydney, for "We Are One — From
// Darkness to Light" (Chabad of Bondi), almost one year after the
// 14 Dec 2025 Hanukkah mass shooting — Australia's worst in ~3 decades.
// 15 killed aged 10-87, ~40 wounded; toll rose to 16 last month when
// 90-year-old Holocaust survivor Eva Geller died. Largest Jewish
// gathering in Australian history. Albanese: an attack on Jewish
// Australians is an attack on all Australians. Minute of silence,
// menorah lighting, phone torches. Sober memorial, no graphic imagery.
// Verified 7 Dec 2026 (Reuters; Sky News; Sydney Morning Herald; NY Post).
// Hook first frame, payoff (toll 16 / Eva Geller) middle. 1258 frames.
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

const p1: Look = { skin: "#e8b98d", body: "#2a4a6e", outfit: "shirt", shirt: "#7ab0e0", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const p2: Look = { skin: "#c98f5f", body: "#4a3a6e", outfit: "shirt", shirt: "#b09ae0", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const p3: Look = { skin: "#d9a06a", body: "#2e4a3a", outfit: "blazer", shirt: "#e8e2d2", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };
const elder: Look = { skin: "#e8c8a8", body: "#5e4a6e", outfit: "blazer", shirt: "#d8c8e8", hair: "grey", hairColor: "#d8d8e0", shoe: "#0c0c12" };
const official: Look = { skin: "#e8b98d", body: "#2a2a3a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };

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
const B = ({ k, lines, frame = "#c9a227", y = 10.4 }: { k: number; lines: { t: string; s?: number; c?: string }[]; frame?: string; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));

const Candle = ({ p }: { p: V3 }) => (
  <group position={p}>
    <Box p={[0, 0.35, 0]} s={[0.34, 0.7, 0.34]} color="#f5ead2" line={1} />
    <Box p={[0, 0.85, 0]} s={[0.14, 0.3, 0.14]} color="#ffb84a" line={0} />
    <Glow p={[0, 0.95, 0.2]} r={0.85} color="#ff9a3a" o={0.5} />
  </group>
);
const CandleRow = ({ n = 5, z = -2.2, spread = 1.6 }: { n?: number; z?: number; spread?: number }) => (<>
  {Array.from({ length: n }, (_, i) => <Candle key={i} p={[(i - (n - 1) / 2) * spread, 0, z]} />)}
</>);
// Bondi at dusk: sand, sea band, headland buildings, moon glow
const Beach = ({ sea = "#1d4a6e" }: { sea?: string }) => (<>
  <Floor kind="tile" a="#c9b088" b="#b89c72" unit={2.6} w={58} d={46} />
  <Box p={[0, 0.55, -11.5]} s={[34, 1.1, 5]} color={sea} line={0} />
  <Box p={[0, 1.15, -9.2]} s={[34, 0.18, 0.5]} color="#8ae8ff" line={0} />
  <Building p={[-10.5, 0, -12]} s={[4.2, 7, 3]} color="#26304a" seed={4} />
  <Building p={[10.5, 0, -12]} s={[4.2, 8, 3]} color="#202a42" seed={8} />
  <Glow p={[5.5, 9.5, -12]} r={1.6} color="#f5ead2" o={0.55} />
  <StreetLamp p={[-8.4, 0, -4]} /><StreetLamp p={[8.4, 0, -4]} />
  <Plant p={[-9.4, 0, -2.6]} /><Plant p={[9.4, 0, -2.6]} />
</>);
// Menorah: stem + 9 candle branches (chanukiah), lit flames
const Menorah = ({ p = [0, 0, -6.2] as V3, lit = 9 }: { p?: V3; lit?: number }) => (
  <group position={p}>
    <Box p={[0, 0.25, 0]} s={[2.6, 0.5, 0.8]} color="#8a6a2a" line={1} />
    <Box p={[0, 1.9, 0]} s={[0.42, 3.4, 0.42]} color="#c9a227" line={1} />
    <Box p={[0, 3.1, 0]} s={[7.6, 0.34, 0.34]} color="#c9a227" line={1} />
    {[-3.6, -2.7, -1.8, -0.9, 0, 0.9, 1.8, 2.7, 3.6].map((x, i) => (
      <group key={x} position={[x, i === 4 ? 3.55 : 3.27, 0]}>
        <Box p={[0, 0.3, 0]} s={[0.3, 0.62, 0.3]} color="#f5ead2" line={1} />
        {i < lit ? <><Box p={[0, 0.78, 0]} s={[0.15, 0.32, 0.15]} color="#ffb84a" line={0} /><Glow p={[0, 0.9, 0.2]} r={0.8} color="#ff9a3a" o={0.5} /></> : null}
      </group>
    ))}
  </group>
);
const PhoneLights = ({ y = 3.4 }: { y?: number }) => (<>
  {[-4.9, -3.5, -2.1, -0.7, 0.7, 2.1, 3.5, 4.9].map((x, i) => (
    <group key={x} position={[x, y + (i % 2) * 0.5, -4.8]}>
      <Box p={[0, 0, 0]} s={[0.34, 0.6, 0.1]} color="#1c1c28" line={1} />
      <Glow p={[0, 0.45, 0.2]} r={0.75} color="#fff2c0" o={0.65} />
    </group>
  ))}
</>);
const Crowd = ({ f, mood = "worry" }: { f: number; mood?: string }) => (<>
  <Person p={[-3.7, 0, -3.0]} h={3.9} look={p1} f={f} pose={{ mood: mood as never, arms: "chest", lookX: 0.5 }} />
  <Person p={[-1.25, 0, -3.6]} h={4.0} look={p2} f={f} pose={{ mood: mood as never, arms: "chest", lookX: 0.2 }} />
  <Person p={[1.25, 0, -3.6]} h={4.0} look={p3} f={f} pose={{ mood: mood as never, arms: "down", lookX: -0.2 }} />
  <Person p={[3.7, 0, -3.0]} h={3.9} look={elder} f={f} pose={{ mood: mood as never, arms: "chest", lookX: -0.5 }} />
</>);
const cam = (a: number, b: number): Key[] => [
  { t: a, pos: [0, 3.7, 11.0], look: [0, 4.1, -6], fov: 60 },
  { t: b, pos: [0, 3.6, 10.0], look: [0, 4.1, -6], fov: 58 },
];

/* S1 0-3.18 hook — board visible frame 1 */
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(0, 3.18)} impacts={[[0.4, 0.08]]} />
  <Lights warm="#ffdf9e" /><Stars p={[0, 10.5, -13]} s={[28, 10]} t={t} />
  <Beach /><Crowd f={f} /><CandleRow n={5} z={-1.7} />
  <B k={1} frame="#ffd36a" lines={[{ t: "15,000", s: 150, c: "#ffd36a" }, { t: "CAME BACK TO BONDI", s: 76, c: "#f5f7fa" }]} />
</>);
/* S2 3.18-7.06 almost one year */
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(3.18, 7.06)} impacts={[[3.3, 0.08], [5.4, 0.08]]} />
  <Lights warm="#ffe9c4" /><Stars p={[0, 10.5, -13]} s={[28, 10]} t={t} />
  <Beach sea="#163a58" /><Crowd f={f} /><Menorah lit={2} />
  {t < 5.3 ? <B k={pop(t, 3.3)} frame="#8ae8ff" lines={[{ t: "ALMOST ONE YEAR", s: 84, c: "#8ae8ff" }, { t: "LATER — SUNDAY", s: 84, c: "#f5f7fa" }]} />
    : <B k={pop(t, 5.35)} frame="#c9d4e8" lines={[{ t: "AUSTRALIA'S WORST", s: 80, c: "#c9d4e8" }, { t: "IN THREE DECADES", s: 80, c: "#f5f7fa" }]} />}
</>);
/* S3 7.06-11.52 We Are One */
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(7.06, 11.52)} impacts={[[7.9, 0.08], [10.6, 0.08]]} />
  <Lights warm="#ffdf9e" /><Stars p={[0, 10.5, -13]} s={[28, 10]} t={t} />
  <Beach /><Crowd f={f} mood="deadpan" /><PhoneLights />
  {t < 10.5 ? <B k={pop(t, 7.8)} frame="#ffd36a" lines={[{ t: "WE ARE ONE", s: 110, c: "#ffd36a" }, { t: "DARKNESS TO LIGHT", s: 76, c: "#f5f7fa" }]} />
    : <B k={pop(t, 10.55)} frame="#8ae8ff" lines={[{ t: "ORGANIZED BY", s: 80, c: "#8ae8ff" }, { t: "CHABAD OF BONDI", s: 88, c: "#f5f7fa" }]} />}
</>);
/* S4 11.52-14.39 largest gathering */
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(11.52, 14.39)} impacts={[[12.0, 0.09]]} />
  <Lights warm="#ffe9c4" /><Stars p={[0, 10.5, -13]} s={[28, 10]} t={t} />
  <Beach /><Crowd f={f} mood="deadpan" /><PhoneLights y={3.8} /><CandleRow n={7} z={-1.6} spread={1.35} />
  <B k={pop(t, 11.9)} frame="#ffd36a" lines={[{ t: "LARGEST JEWISH GATHERING", s: 64, c: "#ffd36a" }, { t: "IN AUSTRALIAN HISTORY", s: 70, c: "#f5f7fa" }]} />
</>);
/* S5 14.39-18.20 Dec 14 Hanukkah — sober, menorah */
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(14.39, 18.2)} impacts={[[14.6, 0.08], [17.1, 0.08]]} />
  <Lights warm="#ffdf9e" /><Stars p={[0, 10.5, -13]} s={[28, 10]} t={t} />
  <Beach sea="#122e48" /><Menorah lit={9} />
  <Person p={[-3.7, 0, -3.0]} h={3.9} look={p1} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.5 }} />
  <Person p={[3.7, 0, -3.0]} h={3.9} look={p2} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  {t < 17.0 ? <B k={pop(t, 14.55)} frame="#c9d4e8" lines={[{ t: "DECEMBER 14", s: 104, c: "#c9d4e8" }, { t: "LAST YEAR", s: 96, c: "#f5f7fa" }]} />
    : <B k={pop(t, 17.05)} frame="#ffd36a" lines={[{ t: "A HANUKKAH", s: 96, c: "#ffd36a" }, { t: "CELEBRATION HERE", s: 80, c: "#f5f7fa" }]} />}
</>);
/* S6 18.20-22.49 fifteen, aged 10-87, forty wounded */
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(18.2, 22.49)} impacts={[[18.7, 0.09], [20.0, 0.08], [21.5, 0.08]]} />
  <Lights warm="#ffe9c4" /><Stars p={[0, 10.5, -13]} s={[28, 10]} t={t} />
  <Beach sea="#122e48" /><Crowd f={f} />
  <CandleRow n={8} z={-1.5} spread={1.15} /><CandleRow n={7} z={-2.6} spread={1.15} />
  {t < 19.95 ? <B k={pop(t, 18.6)} frame="#ff9a8a" lines={[{ t: "FIFTEEN KILLED", s: 92, c: "#ff9a8a" }, { t: "THAT DAY", s: 92, c: "#f5f7fa" }]} />
    : t < 21.45 ? <B k={pop(t, 19.95)} frame="#c9d4e8" lines={[{ t: "AGED 10 TO 87", s: 104, c: "#c9d4e8" }, { t: "REMEMBERED", s: 92, c: "#f5f7fa" }]} />
    : <B k={pop(t, 21.45)} frame="#8ae8ff" lines={[{ t: "FORTY", s: 120, c: "#8ae8ff" }, { t: "WOUNDED", s: 104, c: "#f5f7fa" }]} />}
</>);
/* S7 22.49-27.80 payoff: toll sixteen, Eva Geller */
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(22.49, 27.8)} impacts={[[23.8, 0.1], [26.3, 0.08]]} />
  <Lights warm="#ffdf9e" /><Stars p={[0, 10.5, -13]} s={[28, 10]} t={t} />
  <Beach sea="#163a58" />
  <Person p={[0, 0, -3.4]} h={4.0} look={elder} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0 }} />
  <Person p={[-3.7, 0, -3.0]} h={3.9} look={p1} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.5 }} />
  <Person p={[3.7, 0, -3.0]} h={3.9} look={p2} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  <CandleRow n={5} z={-1.6} />
  {t < 25.7 ? <B k={pop(t, 23.65)} frame="#ff9a8a" lines={[{ t: "LAST MONTH, THE TOLL", s: 72, c: "#ff9a8a" }, { t: "ROSE TO SIXTEEN", s: 92, c: "#f5f7fa" }]} />
    : <B k={pop(t, 26.15)} frame="#ffd36a" lines={[{ t: "EVA GELLER, 90", s: 96, c: "#ffd36a" }, { t: "HOLOCAUST SURVIVOR", s: 72, c: "#f5f7fa" }]} />}
</>);
/* S8 27.80-33.86 Albanese quote */
const S8 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(27.8, 33.86)} impacts={[[28.9, 0.08], [30.3, 0.08], [32.2, 0.09]]} />
  <Lights warm="#ffe9c4" /><Stars p={[0, 10.5, -13]} s={[28, 10]} t={t} />
  <Beach />
  <Person p={[0, 0, -3.4]} h={4.1} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0 }} />
  <Person p={[-3.7, 0, -3.0]} h={3.9} look={p1} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
  <Person p={[3.7, 0, -3.0]} h={3.9} look={p3} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
  <PhoneLights />
  {t < 30.2 ? <B k={pop(t, 28.85)} frame="#8ae8ff" lines={[{ t: "PM ALBANESE", s: 100, c: "#8ae8ff" }, { t: "TOLD THE CROWD", s: 84, c: "#f5f7fa" }]} />
    : t < 32.1 ? <B k={pop(t, 30.2)} frame="#ffd36a" lines={[{ t: "AN ATTACK ON", s: 88, c: "#ffd36a" }, { t: "JEWISH AUSTRALIANS", s: 76, c: "#f5f7fa" }]} />
    : <B k={pop(t, 32.1)} frame="#ffd36a" lines={[{ t: "IS AN ATTACK ON", s: 84, c: "#ffd36a" }, { t: "ALL AUSTRALIANS", s: 92, c: "#f5f7fa" }]} />}
</>);
/* S9 33.86-38.46 silence, menorah, torches */
const S9 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(33.86, 38.46)} impacts={[[34.0, 0.06], [35.0, 0.08], [36.7, 0.08]]} />
  <Lights warm="#ffdf9e" /><Stars p={[0, 10.5, -13]} s={[28, 10]} t={t} />
  <Beach /><Crowd f={f} mood="deadpan" /><Menorah lit={9} p={[0, 0, -7.0]} /><PhoneLights y={3.9} />
  {t < 34.9 ? <B k={pop(t, 33.95)} frame="#c9d4e8" lines={[{ t: "A MINUTE", s: 108, c: "#c9d4e8" }, { t: "OF SILENCE", s: 104, c: "#f5f7fa" }]} />
    : t < 36.6 ? <B k={pop(t, 34.95)} frame="#ffd36a" lines={[{ t: "A MENORAH", s: 104, c: "#ffd36a" }, { t: "LIGHTING", s: 104, c: "#f5f7fa" }]} />
    : <B k={pop(t, 36.65)} frame="#fff2c0" lines={[{ t: "THOUSANDS OF", s: 88, c: "#fff2c0" }, { t: "PHONE TORCHES", s: 92, c: "#f5f7fa" }]} />}
</>);
/* S10 38.46-41.91 chose light + brand */
const S10 = ({ t, f }: Ctx) => {
  const brandK = pop(t, 40.55);
  return (<>
    <Cam t={t} keys={cam(38.46, 41.91)} impacts={[[39.5, 0.08]]} />
    <Lights warm="#ffe9c4" /><Stars p={[0, 10.5, -13]} s={[28, 10]} t={t} />
    <Beach /><Crowd f={f} mood="deadpan" /><Menorah lit={9} p={[0, 0, -7.0]} /><PhoneLights y={3.9} />
    <Glow p={[0, 6.5, -9]} r={4.6} color="#ffcf7a" o={0.35} />
    {t < 40.45 ? <B k={pop(t, 38.55)} frame="#ffd36a" lines={[{ t: "ONE YEAR ON", s: 100, c: "#ffd36a" }, { t: "BONDI CHOSE LIGHT", s: 80, c: "#f5f7fa" }]} /> : null}
    {brandK > 0.02 ? <group position={[0, 9.2, -5.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[10.6, 1.5]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 3.18, 7.06, 11.52, 14.39, 18.2, 22.49, 27.8, 33.86, 38.46, 41.91];
export const FbV54: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#16243e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#12203a">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1a2a4a" trans="zoom">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#16243e">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#101c34">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#101c34">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#142238" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#16243e">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#1a2a4a" trans="zoom">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#1e2e50">{(c) => <S10 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,210,130,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
