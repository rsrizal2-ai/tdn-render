// FB REEL #83 — "72 Dead. 3 Days of Attacks."
// FB 06:00 slot, premake 10 Dec 2026. Gunmen attacked villages in
// Barkin Ladi, Plateau State, Nigeria over three days from 3 Dec 2026.
// Amnesty International Nigeria confirmed at least 72 killed across
// seven villages; local leaders put toll at 80, then 98, later 106,
// people missing; >1,000 homes destroyed; local association says
// >10,000 displaced. President Bola Tinubu ordered investigation and
// more troops; five security operatives also killed (his office).
// No group claimed attacks; gunmen unidentified; final toll not
// officially confirmed. Verified 10 Dec 2026: AP + Amnesty via ANI
// (+ Reuters cited). Somber framing, no comedy, no victims identified.
// 9:16 720x1280 30fps, 1276 frames (42.44 s). Production only.
// CUTS=[0,8.71,13.87,22.51,28.01,34.45,42.44]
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

const villager: Look = { skin: "#8c5a3c", body: "#31556e", outfit: "shirt", shirt: "#3a6a86", hair: "short", hairColor: "#14100c", shoe: "#14100c" };
const villager2: Look = { skin: "#6e452a", body: "#6e4a2f", outfit: "shirt", shirt: "#a8764a", hair: "bob", hairColor: "#14100c", shoe: "#14100c" };
const official: Look = { skin: "#7a4e30", body: "#24303e", outfit: "shirt", shirt: "#f0ead8", hair: "short", hairColor: "#2a2a2a", shoe: "#101014" };
const aid: Look = { skin: "#9c6a44", body: "#e8e2d4", outfit: "shirt", shirt: "#e8e2d4", hair: "short", hairColor: "#1c1410", shoe: "#222222" };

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
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#10141c" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.4)));

const Hills = () => (<>
  <Box p={[-9, 2.2, -11]} s={[16, 4.4, 0.8]} color="#3d4a3a" line={1} />
  <Box p={[9, 3.0, -11.5]} s={[16, 6.0, 0.8]} color="#46543f" line={1} />
  <Box p={[0, 1.4, -10.5]} s={[18, 2.8, 0.7]} color="#55634c" line={1} />
  {[-8, -5.5, 5.5, 8].map((x) => <group key={x} position={[x, 0, -7.5]}>
    <Box p={[0, 1.0, 0]} s={[0.28, 2.0, 0.28]} color="#4a3626" line={1} />
    <Box p={[0, 2.7, 0]} s={[1.7, 1.7, 1.2]} color="#3f5a38" line={1} />
  </group>)}
</>);
const House = ({ x, z = -6.2, damaged = false }: { x: number; z?: number; damaged?: boolean }) => (
  <group position={[x, 0, z]}>
    <Box p={[0, 1.5, 0]} s={[3.2, 3.0, 2.2]} color={damaged ? "#8a7a68" : "#d8c8a8"} line={1} />
    <group position={[0, 3.35, 0]} rotation={[0, 0, damaged ? 0.28 : 0]}>
      <Box p={[0, 0, 0]} s={[3.9, 0.35, 2.8]} color={damaged ? "#5a4034" : "#9c4a34"} line={1} />
    </group>
    <Box p={[0, 1.05, 1.15]} s={[0.95, 2.1, 0.12]} color="#3a2a1e" line={1} />
    <Box p={[-1.05, 2.05, 1.15]} s={[0.7, 0.7, 0.12]} color={damaged ? "#2a2420" : "#ffe9a8"} line={0} />
    <Box p={[1.05, 2.05, 1.15]} s={[0.7, 0.7, 0.12]} color={damaged ? "#2a2420" : "#ffe9a8"} line={0} />
  </group>
);
const Village = ({ damaged = false }: { damaged?: boolean }) => (<>
  <House x={-4.9} damaged={damaged} /><House x={4.9} damaged={damaged} /><House x={0} z={-8.4} damaged={damaged} />
</>);
const Tent = ({ x, z = -5.8 }: { x: number; z?: number }) => (
  <group position={[x, 0, z]}>
    <Box p={[0, 1.15, 0]} s={[3.4, 2.3, 2.6]} color="#e6ddc8" line={1} />
    <Box p={[0, 2.55, 0]} s={[3.8, 0.35, 3.0]} color="#b8a888" line={1} />
    <Box p={[0, 0.95, 1.35]} s={[1.0, 1.9, 0.12]} color="#4a4034" line={1} />
  </group>
);
const Candles = ({ t }: { t: number }) => (<>
  {[-2.4, -1.2, 0, 1.2, 2.4].map((x, i) => <group key={x} position={[x, 0, -3.4]}>
    <Box p={[0, 0.35, 0]} s={[0.32, 0.7, 0.32]} color="#f2ead8" line={1} />
    <Glow p={[0, 0.95 + Math.sin(t * 3 + i) * 0.05, 0.2]} r={0.42} color="#ffca7a" o={0.85} />
  </group>)}
</>);
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 8.71)} impacts={[[0.2, 0.1], [2.6, 0.08], [4.9, 0.08], [7.2, 0.08]]} /><Lights warm="#d8dde8" />
  <Floor kind="tile" a="#7a7a62" b="#666652" unit={2.6} w={58} d={48} /><Hills /><Village damaged /><Candles t={t} />
  <Stars p={[0, 10.5, -12]} s={[26, 9]} t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={villager} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={villager2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4 }} />
  {t < 2.5 ? <B k={pop(t, 0.1)} frame="#c8b88a" lines={[{ t: "72 DEAD", s: 170, c: "#f5f0e6" }, { t: "3 DAYS OF ATTACKS", s: 84, c: "#e8c88a" }]} /> : null}
  {t >= 2.5 && t < 4.9 ? <B k={pop(t, 2.6)} frame="#8a9aaa" lines={[{ t: "VILLAGES STRUCK", s: 96, c: "#f5f0e6" }, { t: "BARKIN LADI", s: 120, c: "#e8c88a" }]} /> : null}
  {t >= 4.9 && t < 7.1 ? <B k={pop(t, 5.0)} frame="#8a9aaa" lines={[{ t: "PLATEAU STATE", s: 110, c: "#f5f0e6" }, { t: "CENTRAL NIGERIA", s: 92, c: "#c8d4de" }]} /> : null}
  {t >= 7.1 ? <B k={pop(t, 7.2)} frame="#c8b88a" lines={[{ t: "FROM THE NIGHT OF", s: 88, c: "#c8d4de" }, { t: "DECEMBER 3", s: 130, c: "#f5f0e6" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(8.71, 13.87)} impacts={[[8.8, 0.08], [11.3, 0.1]]} /><Lights warm="#e2e6ee" />
  <Floor kind="tile" a="#80806a" b="#6c6c58" unit={2.6} w={58} d={48} /><Hills /><Village damaged /><Candles t={t} />
  <Person p={[0, 0, -1.6]} h={4.4} look={aid} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0 }} />
  <Person p={[-3.0, 0, -0.9]} h={4.2} look={villager} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5 }} />
  <Person p={[3.0, 0, -0.9]} h={4.2} look={villager2} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.5 }} />
  {t < 11.2 ? <B k={pop(t, 8.8)} frame="#e8e2d4" lines={[{ t: "AMNESTY", s: 130, c: "#f5f0e6" }, { t: "CONFIRMED AT LEAST", s: 80, c: "#c8d4de" }]} /> : null}
  {t >= 11.2 ? <B k={pop(t, 11.3)} frame="#c8b88a" lines={[{ t: "72 KILLED", s: 140, c: "#e8c88a" }, { t: "ACROSS 7 VILLAGES", s: 88, c: "#f5f0e6" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(13.87, 22.51)} impacts={[[13.9, 0.08], [15.6, 0.09], [17.7, 0.09], [20.0, 0.1]]} /><Lights warm="#d8dde8" />
  <Floor kind="tile" a="#7a7a62" b="#666652" unit={2.6} w={58} d={48} /><Hills /><Village damaged />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={villager} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={villager2} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  {t < 15.5 ? <B k={pop(t, 13.95)} frame="#8a9aaa" lines={[{ t: "LOCAL LEADERS", s: 104, c: "#f5f0e6" }, { t: "PUT TOLL HIGHER", s: 96, c: "#c8d4de" }]} /> : null}
  {t >= 15.5 && t < 17.6 ? <B k={pop(t, 15.6)} frame="#c8b88a" lines={[{ t: "80, THEN 98", s: 124, c: "#e8c88a" }, { t: "AND RISING", s: 96, c: "#f5f0e6" }]} /> : null}
  {t >= 17.6 && t < 19.9 ? <B k={pop(t, 17.7)} frame="#c8b88a" lines={[{ t: "LATER 106", s: 140, c: "#e8c88a" }, { t: "PEOPLE STILL MISSING", s: 78, c: "#f5f0e6" }]} /> : null}
  {t >= 19.9 ? <B k={pop(t, 20.0)} frame="#a85a4a" lines={[{ t: "1,000+ HOMES", s: 126, c: "#f0b8a0" }, { t: "DESTROYED", s: 120, c: "#f5f0e6" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(22.51, 28.01)} impacts={[[22.6, 0.09], [24.2, 0.08], [25.7, 0.11]]} /><Lights warm="#e8e2d4" />
  <Floor kind="tile" a="#8a8468" b="#74705a" unit={2.6} w={60} d={52} /><Hills />
  <Tent x={-4.9} /><Tent x={4.9} /><Tent x={0} z={-8.4} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={villager} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4 }} />
  <Person p={[0, 0, -1.8]} h={4.4} look={aid} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={villager2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4 }} />
  {t < 24.1 ? <B k={pop(t, 22.6)} frame="#c8b88a" lines={[{ t: "THE DEVASTATING", s: 96, c: "#f5f0e6" }, { t: "SCALE", s: 140, c: "#e8c88a" }]} /> : null}
  {t >= 24.1 && t < 25.6 ? <B k={pop(t, 24.2)} frame="#8a9aaa" lines={[{ t: "LOCAL ASSOCIATION", s: 92, c: "#f5f0e6" }, { t: "SAYS MORE THAN", s: 96, c: "#c8d4de" }]} /> : null}
  {t >= 25.6 ? <B k={pop(t, 25.7)} frame="#c8b88a" lines={[{ t: "10,000 DISPLACED", s: 118, c: "#e8c88a" }, { t: "NOW HOMELESS", s: 96, c: "#f5f0e6" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(28.01, 34.45)} impacts={[[28.1, 0.08], [29.9, 0.08], [31.5, 0.09]]} /><Lights warm="#e2e6ee" />
  <Floor kind="tile" a="#7c7c66" b="#686856" unit={2.6} w={58} d={48} /><Hills /><Village damaged />
  <Person p={[0, 0, -1.6]} h={4.5} look={official} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0 }} />
  <Person p={[-3.0, 0, -0.9]} h={4.2} look={villager} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5 }} />
  <Person p={[3.0, 0, -0.9]} h={4.2} look={villager2} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  {t < 29.8 ? <B k={pop(t, 28.1)} frame="#8a9aaa" lines={[{ t: "PRESIDENT TINUBU", s: 98, c: "#f5f0e6" }, { t: "ORDERED", s: 110, c: "#c8d4de" }]} /> : null}
  {t >= 29.8 && t < 31.4 ? <B k={pop(t, 29.9)} frame="#c8b88a" lines={[{ t: "INVESTIGATION", s: 110, c: "#e8c88a" }, { t: "+ MORE TROOPS", s: 104, c: "#f5f0e6" }]} /> : null}
  {t >= 31.4 ? <B k={pop(t, 31.5)} frame="#a85a4a" lines={[{ t: "5 SECURITY", s: 124, c: "#f0b8a0" }, { t: "ALSO KILLED", s: 110, c: "#f5f0e6" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(34.45, 42.44)} impacts={[[34.5, 0.08], [36.3, 0.08], [38.1, 0.08], [41.2, 0.08]]} /><Lights warm="#d8dde8" />
  <Floor kind="tile" a="#7a7a62" b="#666652" unit={2.6} w={60} d={52} /><Hills /><Village damaged /><Candles t={t} />
  <Stars p={[0, 10.5, -12]} s={[26, 9]} t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={villager} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={villager2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4 }} />
  {t < 36.2 ? <B k={pop(t, 34.55)} frame="#8a9aaa" lines={[{ t: "NO GROUP HAS", s: 104, c: "#f5f0e6" }, { t: "CLAIMED IT", s: 120, c: "#c8d4de" }]} /> : null}
  {t >= 36.2 && t < 38.0 ? <B k={pop(t, 36.3)} frame="#8a9aaa" lines={[{ t: "GUNMEN REMAIN", s: 104, c: "#f5f0e6" }, { t: "UNIDENTIFIED", s: 118, c: "#e8c88a" }]} /> : null}
  {t >= 38.0 && t < 41.1 ? <B k={pop(t, 38.1)} frame="#c8b88a" lines={[{ t: "FINAL TOLL NOT", s: 104, c: "#f5f0e6" }, { t: "CONFIRMED TONIGHT", s: 92, c: "#e8c88a" }]} /> : null}
  {t >= 41.1 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 41.25), pop(t, 41.25), 1]}><Sign p={[0, 0, 0]} s={[12.6, 2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 8.71, 13.87, 22.51, 28.01, 34.45, 42.44];
export const FbV83: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1a2028">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1c222c" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1a2028">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#22241e" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1c222c">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#181e28" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(180,190,210,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
