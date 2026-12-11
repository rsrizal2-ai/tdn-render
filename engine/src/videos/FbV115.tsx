// FB REEL #115 - "6,000 Dead. He Denies It." FB 22:00 slot, premake 12 Dec 2026.
// UN: >6,000 killed in 3 days el-Fasher Oct 2025, >=460 at Saudi Hospital;
// survivor Ibrahim Hassan told AP forced to bury ~250 in ~8 graves; Hemedti
// first interview since, denies personal responsibility, admits abuses, blames
// army, says fighters punished; RSF members reportedly dispute scale.
// Verified 12 Dec 2026: Clash Report (AP) + The Vitoria Post (AP). Somber.
// Hook-first, payoff middle (denial). 720x1280 30fps, 1343 frames (44.66s).
// CUTS=[0,4.05,11.71,17.65,25.31,36.46,44.66]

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
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];
const Brand = ({ t, at }: { t: number; at: number }) => t >= at ? <group position={[0, 8.2, -5.2]} scale={[pop(t, at + 0.1), pop(t, at + 0.1), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null;

const mourner: Look = { skin: "#8a5a3a", body: "#1a1d26", outfit: "shirt", shirt: "#232733", hair: "short", hairColor: "#14100c", shoe: "#0c0c12" };
const woman: Look = { skin: "#a8764a", body: "#26304a", outfit: "shirt", shirt: "#2e3a5c", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const chief: Look = { skin: "#8a5a3a", body: "#3a3a2a", outfit: "shirt", shirt: "#4a4a34", hair: "short", hairColor: "#14100c", shoe: "#0c0c12" };
const elder: Look = { skin: "#7a4e30", body: "#33302a", outfit: "shirt", shirt: "#4a4438", hair: "bob", hairColor: "#8a8a8a", shoe: "#0c0c12" };
const Town = () => (<>
  <Box p={[0, 1.6, -9.8]} s={[30, 3.2, 0.6]} color="#2a2118" line={1} />
  <Box p={[0, 3.3, -9.8]} s={[30, 0.25, 0.7]} color="#8a6a3a" line={0} />
  {[-11,-7.5,-4,0,4,7.5,11].map((x,i)=><Box key={x} p={[x, 5.2+(i%3)*0.8, -11.8]} s={[1.8,2.4+(i%3)*0.8,0.5]} color={i%2?"#33291c":"#3d3122"} line={1} />)}
  {[-9,-6,-3,0,3,6,9].map((x)=><Box key={x} p={[x, 0.06, -4.2]} s={[1.6, 0.12, 0.28]} color="#c8b898" line={0} />)}
</>);
const Candles = ({ t }: { t: number }) => (<>
  {[-3.6,-2.4,-1.2,0,1.2,2.4,3.6].map((x,i)=>(<group key={x} position={[x, 0, -2.6]}>
    <Box p={[0, 0.3, 0]} s={[0.34, 0.6, 0.34]} color="#e8e2d4" line={1} />
    <Glow p={[0, 0.85 + Math.sin(t*3+i)*0.05, 0]} r={0.32} color="#ffb84a" o={0.85} />
  </group>))}
</>);
const Hospital = () => (<group position={[0, 0, -6.6]}>
  <Box p={[0, 2.2, 0]} s={[9.5, 4.4, 1.4]} color="#d8d2c4" line={1} />
  <Box p={[0, 4.6, 0]} s={[9.5, 0.4, 1.5]} color="#8a93a8" line={1} />
  <Box p={[0, 3.4, 0.75]} s={[0.5, 1.6, 0.08]} color="#c0392b" line={0} />
  <Box p={[0, 3.4, 0.75]} s={[1.6, 0.5, 0.08]} color="#c0392b" line={0} />
  {[-3.4,-1.8,1.8,3.4].map((x)=><Box key={x} p={[x, 2.4, 0.73]} s={[1.1, 1.3, 0.06]} color="#5a6a7a" line={1} />)}
  <Box p={[0, 0.9, 0.73]} s={[1.6, 1.8, 0.06]} color="#3a4452" line={1} />
</group>);
const Graves = () => (<>
  {[-4.5,-3,-1.5,0,1.5,3,4.5].map((x,i)=>(<group key={x} position={[x, 0, -4.6-(i%2)*1.2]}>
    <Box p={[0, 0.18, 0]} s={[1.1, 0.36, 2.0]} color="#6a5638" line={1} />
    <Box p={[0, 0.75, -0.85]} s={[0.55, 0.8, 0.12]} color="#9a8a72" line={1} />
  </group>))}
</>);
const Fl = ({ a, b }: { a: string; b: string }) => <Floor kind="tile" a={a} b={b} unit={2.6} w={58} d={48} />;
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 4.05)} impacts={[[0.1, 0.1], [2.35, 0.08]]} /><Lights warm="#f0e2c8" />
  <Fl a="#2e281e" b="#262017" /><Town /><Candles t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={mourner} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={woman} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.4 }} />
  {t < 2.3 ? <B k={pop(t, 0.05)} frame="#e0483e" lines={[{ t: "6,000 DEAD", s: 170, c: "#ff9a8a" }, { t: "IN THREE DAYS", s: 120, c: "#f5f7fa" }]} /> : null}
  {t >= 2.3 ? <B k={pop(t, 2.35)} frame="#ffd36a" lines={[{ t: "HE DENIES IT", s: 140, c: "#ffd36a" }, { t: "EL-FASHER, SUDAN", s: 104, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(4.05, 11.71)} impacts={[[4.1, 0.08], [8.9, 0.09]]} /><Lights warm="#f0e2c8" />
  <Fl a="#2e281e" b="#262017" /><Town /><Candles t={t} />
  <Person p={[2.9, 0, -0.9]} h={4.3} look={elder} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  <Person p={[-3.2, 0, -0.9]} h={4.2} look={woman} f={f} pose={{ mood: "gulp", arms: "down", lookX: 0.5 }} />
  {t < 8.85 ? <B k={pop(t, 4.15)} frame="#3a6ea8" lines={[{ t: "UN ACCOUNT:", s: 120, c: "#a8c4e8" }, { t: "EL-FASHER", s: 150, c: "#f5f7fa" }]} /> : null}
  {t >= 8.85 ? <B k={pop(t, 8.95)} frame="#e0483e" lines={[{ t: "CITY OVERRUN", s: 128, c: "#ff9a8a" }, { t: "OCTOBER 2025", s: 120, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(11.71, 17.65)} impacts={[[11.8, 0.08], [14.4, 0.1]]} /><Lights warm="#e8eef7" />
  <Fl a="#2e281e" b="#262017" /><Town /><Hospital /><Candles t={t} />
  <Person p={[-2.9, 0, -0.9]} h={4.4} look={mourner} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4 }} />
  <Person p={[2.9, 0, -0.9]} h={4.2} look={woman} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.4 }} />
  {t < 14.35 ? <B k={pop(t, 11.8)} frame="#3a6ea8" lines={[{ t: "UN SAYS AT LEAST", s: 96, c: "#a8c4e8" }, { t: "460 SHOT DEAD", s: 132, c: "#f5f7fa" }]} /> : null}
  {t >= 14.35 ? <B k={pop(t, 14.45)} frame="#e0483e" lines={[{ t: "PATIENTS + RELATIVES", s: 88, c: "#ff9a8a" }, { t: "SAUDI HOSPITAL", s: 120, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(17.65, 25.31)} impacts={[[17.7, 0.08], [21.5, 0.1]]} /><Lights warm="#f0e2c8" />
  <Fl a="#2e281e" b="#262017" /><Town /><Graves /><Candles t={t} />
  <Person p={[0, 0, -1.2]} h={4.4} look={mourner} f={f} pose={{ mood: "gulp", arms: "chest", lookX: 0 }} />
  <Person p={[3.1, 0, -0.9]} h={4.2} look={elder} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
  {t < 21.45 ? <B k={pop(t, 17.75)} frame="#ffd36a" lines={[{ t: "SURVIVOR TOLD AP:", s: 100, c: "#ffd36a" }, { t: "FORCED TO BURY", s: 120, c: "#f5f7fa" }]} /> : null}
  {t >= 21.45 ? <B k={pop(t, 21.55)} frame="#e0483e" lines={[{ t: "ABOUT 250 BODIES", s: 104, c: "#ff9a8a" }, { t: "ROUGHLY 8 GRAVES", s: 104, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(25.31, 36.46)} impacts={[[25.4, 0.08], [31.5, 0.1], [33.5, 0.1]]} /><Lights warm="#fff0d8" />
  <Fl a="#2e281e" b="#262017" /><Town /><Candles t={t} />
  <Person p={[0.2, 0, -1.4]} h={4.7} look={chief} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.2 }} />
  <Person p={[3.1, 0, -0.9]} h={4.2} look={woman} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  {t < 30.7 ? <B k={pop(t, 25.4)} frame="#3a6ea8" lines={[{ t: "FIRST INTERVIEW", s: 112, c: "#a8c4e8" }, { t: "SINCE THE KILLINGS", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 30.7 && t < 33.4 ? <B k={pop(t, 30.8)} frame="#ffd36a" lines={[{ t: "HEMEDTI DENIES", s: 120, c: "#ffd36a" }, { t: "RESPONSIBILITY", s: 120, c: "#f5f7fa" }]} /> : null}
  {t >= 33.4 ? <B k={pop(t, 33.5)} frame="#e0483e" lines={[{ t: "\u201cI DID MY DUTY.", s: 110, c: "#ff9a8a" }, { t: "I DID NOT FALL SHORT\u201d", s: 88, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(36.46, 44.66)} impacts={[[36.55, 0.08], [40.05, 0.09], [41.6, 0.09]]} /><Lights warm="#e8eef7" />
  <Fl a="#2e281e" b="#262017" /><Town /><Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} /><Candles t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={elder} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[0, 0, -1.8]} h={4.5} look={chief} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={woman} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.4 }} />
  {t < 40.0 ? <B k={pop(t, 36.55)} frame="#ffd36a" lines={[{ t: "ADMITTED ABUSES", s: 112, c: "#ffd36a" }, { t: "BLAMED THE ARMY", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 40.0 && t < 41.55 ? <B k={pop(t, 40.1)} frame="#3a6ea8" lines={[{ t: "FIGHTERS PUNISHED", s: 104, c: "#a8c4e8" }, { t: "HE SAYS", s: 150, c: "#f5f7fa" }]} /> : null}
  {t >= 41.55 && t < 43.35 ? <B k={pop(t, 41.65)} frame="#8a93a8" lines={[{ t: "RSF REPORTEDLY", s: 112, c: "#c8cfd8" }, { t: "DISPUTES THE SCALE", s: 96, c: "#f5f7fa" }]} /> : null}
  <Brand t={t} at={43.35} />
</>);
const CUTS = [0, 4.05, 11.71, 17.65, 25.31, 36.46, 44.66];
export const FbV115: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1c1710">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1c1710" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#141a24">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1c1710" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#201a12">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#14161f" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(240,210,160,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
