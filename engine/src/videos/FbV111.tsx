// FB REEL #111 - "General Killed by Car Bomb"
// FB 14:00 slot, premake 12 Dec 2026. Kyiv 11 Dec: car bomb killed 4
// incl. Brig. Gen. Serhii Sirchenko, 51, deputy commander Operational
// Command North, ex-11th Army Corps; prosecutors: terrorism; SBU
// ALLEGES Russian destabilization operation (not proven); Hromadske
// 24 Nov named him responsible for assault, >100 killed/missing.
// Verified 12 Dec 2026: AP/Military.com + The Times + Reuters/CNN.
// Hook-first, payoff middle (>100). Somber, no comedy. 720x1280 30fps, 1399 frames (46.55s).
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


const mourner: Look = { skin: "#e8b88a", body: "#1a1d26", outfit: "shirt", shirt: "#232733", hair: "short", hairColor: "#2a1a12", shoe: "#0c0c12" };
const woman: Look = { skin: "#d9a06a", body: "#26304a", outfit: "shirt", shirt: "#2e3a5c", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const official: Look = { skin: "#c98f5f", body: "#2e3a2e", outfit: "shirt", shirt: "#3a4a3a", hair: "short", hairColor: "#14141c", shoe: "#0c0c12" };
const elder: Look = { skin: "#a8764a", body: "#33302a", outfit: "shirt", shirt: "#4a4438", hair: "bob", hairColor: "#8a8a8a", shoe: "#0c0c12" };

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


const Street = () => (<>
  <Box p={[0, 1.6, -9.8]} s={[30, 3.2, 0.6]} color="#141a26" line={1} />
  <Box p={[0, 3.3, -9.8]} s={[30, 0.25, 0.7]} color="#3a6ea8" line={0} />
  {[-11,-7.5,-4,0,4,7.5,11].map((x,i)=><Box key={x} p={[x, 5.4+(i%3)*0.9, -11.8]} s={[1.6,2.6+(i%3),0.5]} color={i%2?"#1c2638":"#232f47"} line={1} />)}
  {[-9,-6,-3,0,3,6,9].map((x)=><Box key={x} p={[x, 0.06, -4.2]} s={[1.6, 0.12, 0.28]} color="#c8cfd8" line={0} />)}
</>);
const Car = ({ x = 0, z = -6.4 }: { x?: number; z?: number }) => (<group position={[x, 0, z]}>
  <Box p={[0, 1.05, 0]} s={[7.2, 1.35, 1.7]} color="#23262e" line={1} />
  <Box p={[-0.4, 2.15, 0]} s={[3.9, 1.15, 1.6]} color="#2e323c" line={1} />
  {[-1.6,-0.4,0.8].map((wx)=><Box key={wx} p={[wx, 2.2, 0.83]} s={[0.95, 0.8, 0.06]} color="#5a6678" line={1} />)}
  <Box p={[0, 0.55, 0.86]} s={[7.2, 0.3, 0.06]} color="#8a93a8" line={0} />
  {[-2.5, 2.5].map((wx)=><Box key={wx} p={[wx, 0.45, 0.85]} s={[0.95, 0.95, 0.18]} color="#0c0e12" line={1} />)}
  <Box p={[3.2, 1.5, 0]} s={[1.1, 0.7, 1.5]} color="#171a20" rot={[0,0,0.28]} line={1} />
</group>);
const Candles = ({ t }: { t: number }) => (<>
  {[-3.6,-2.4,-1.2,0,1.2,2.4,3.6].map((x,i)=>(<group key={x} position={[x, 0, -2.6]}>
    <Box p={[0, 0.3, 0]} s={[0.34, 0.6, 0.34]} color="#e8e2d4" line={1} />
    <Glow p={[0, 0.85 + Math.sin(t*3+i)*0.05, 0]} r={0.32} color="#ffb84a" o={0.85} />
  </group>))}
</>);
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];


const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 6.5)} impacts={[[0.1, 0.1], [3.2, 0.08]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Street /><Car /><Candles t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={mourner} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={woman} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.4 }} />
  {t < 3.15 ? <B k={pop(t, 0.02)} frame="#e0483e" lines={[{ t: "GENERAL KILLED", s: 128, c: "#ff9a8a" }, { t: "BY CAR BOMB", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 3.15 && t < 4.55 ? <B k={pop(t, 3.2)} frame="#e0483e" lines={[{ t: "4 DEAD", s: 190, c: "#ff9a8a" }, { t: "CENTRAL KYIV", s: 120, c: "#f5f7fa" }]} /> : null}
  {t >= 4.55 ? <B k={pop(t, 4.6)} frame="#3a6ea8" lines={[{ t: "PROSECUTORS SAY:", s: 104, c: "#a8c4e8" }, { t: "TERRORISM", s: 160, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(6.5, 15.1)} impacts={[[6.6, 0.08], [12.3, 0.08]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Street /><Car x={-1.4} /><Candles t={t} />
  <Person p={[2.9, 0, -0.9]} h={4.5} look={official} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
  <Person p={[-3.2, 0, -0.9]} h={4.2} look={woman} f={f} pose={{ mood: "gulp", arms: "chest", lookX: 0.5 }} />
  {t < 9.35 ? <B k={pop(t, 6.6)} frame="#ffd36a" lines={[{ t: "BRIG. GEN. SIRCHENKO", s: 84, c: "#ffd36a" }, { t: "AGE 51", s: 160, c: "#f5f7fa" }]} /> : null}
  {t >= 9.35 && t < 12.25 ? <B k={pop(t, 9.45)} frame="#3a6ea8" lines={[{ t: "DEPUTY COMMANDER", s: 96, c: "#a8c4e8" }, { t: "OPERATIONAL COMMAND NORTH", s: 62, c: "#f5f7fa" }]} /> : null}
  {t >= 12.25 ? <B k={pop(t, 12.35)} frame="#ffd36a" lines={[{ t: "FORMER COMMANDER", s: 96, c: "#ffd36a" }, { t: "11TH ARMY CORPS", s: 112, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(15.1, 20.5)} impacts={[[15.2, 0.08], [17.7, 0.09]]} /><Lights warm="#e8eef7" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Street /><Car x={1.2} /><Candles t={t} />
  <Person p={[-2.9, 0, -0.9]} h={4.4} look={mourner} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4 }} />
  <Person p={[0, 0, -1.7]} h={4.2} look={woman} f={f} pose={{ mood: "gulp", arms: "chest", lookX: 0 }} />
  <Person p={[2.9, 0, -0.9]} h={4.3} look={elder} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.4 }} />
  {t < 17.65 ? <B k={pop(t, 15.2)} frame="#e0483e" lines={[{ t: "TWO OTHER OFFICERS", s: 92, c: "#ff9a8a" }, { t: "ALSO KILLED", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 17.65 ? <B k={pop(t, 17.75)} frame="#ffd36a" lines={[{ t: "WHY HIS NAME WAS", s: 104, c: "#ffd36a" }, { t: "ALREADY CONTROVERSIAL", s: 84, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(20.5, 31.1)} impacts={[[20.6, 0.08], [23.9, 0.09], [28.1, 0.12]]} /><Lights warm="#fff0d8" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Street /><Car x={-2.0} /><Candles t={t} />
  <Person p={[0.4, 0, -1.4]} h={4.5} look={official} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.2 }} />
  <Person p={[3.1, 0, -0.9]} h={4.2} look={woman} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.5 }} />
  {t < 23.85 ? <B k={pop(t, 20.6)} frame="#3a6ea8" lines={[{ t: "NOV 24 INVESTIGATION", s: 84, c: "#a8c4e8" }, { t: "BY HROMADSKE", s: 120, c: "#f5f7fa" }]} /> : null}
  {t >= 23.85 && t < 28.05 ? <B k={pop(t, 23.95)} frame="#ffd36a" lines={[{ t: "NAMED HIM RESPONSIBLE", s: 80, c: "#ffd36a" }, { t: "FOR AN ASSAULT", s: 120, c: "#f5f7fa" }]} /> : null}
  {t >= 28.05 ? <B k={pop(t, 28.15)} frame="#e0483e" lines={[{ t: "MORE THAN 100 TROOPS", s: 84, c: "#ff9a8a" }, { t: "KILLED OR MISSING", s: 112, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(31.1, 38.9)} impacts={[[31.2, 0.08], [34.1, 0.09], [36.9, 0.09]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Street /><Car /><Candles t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={woman} f={f} pose={{ mood: "shock", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={mourner} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4 }} />
  {t < 34.05 ? <B k={pop(t, 31.2)} frame="#3a6ea8" lines={[{ t: "UKRAINE'S SBU", s: 120, c: "#a8c4e8" }, { t: "ALLEGES:", s: 150, c: "#f5f7fa" }]} /> : null}
  {t >= 34.05 && t < 36.85 ? <B k={pop(t, 34.15)} frame="#ffd36a" lines={[{ t: "ALLEGED RUSSIAN", s: 112, c: "#ffd36a" }, { t: "OPERATION", s: 150, c: "#f5f7fa" }]} /> : null}
  {t >= 36.85 ? <B k={pop(t, 36.95)} frame="#8a93a8" lines={[{ t: "NOT YET", s: 150, c: "#c8cfd8" }, { t: "PROVEN", s: 170, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(38.9, 46.65)} impacts={[[39.0, 0.08], [43.5, 0.08]]} /><Lights warm="#e8eef7" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={60} d={52} /><Street /><Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} /><Candles t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={elder} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[0, 0, -1.8]} h={4.5} look={official} f={f} pose={{ mood: "gulp", arms: "down", lookX: 0 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={woman} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4 }} />
  {t < 41.65 ? <B k={pop(t, 39.0)} frame="#3a6ea8" lines={[{ t: "KYIV MAYOR:", s: 130, c: "#a8c4e8" }, { t: "NOT LINKED TO", s: 120, c: "#f5f7fa" }]} /> : null}
  {t >= 41.65 && t < 43.45 ? <B k={pop(t, 41.75)} frame="#ffd36a" lines={[{ t: "OVERNIGHT MISSILE", s: 100, c: "#ffd36a" }, { t: "AND DRONE ATTACKS", s: 100, c: "#f5f7fa" }]} /> : null}
  {t >= 43.45 && t < 44.95 ? <B k={pop(t, 43.55)} frame="#8a93a8" lines={[{ t: "INVESTIGATION", s: 130, c: "#c8cfd8" }, { t: "CONTINUES", s: 150, c: "#f5f7fa" }]} /> : null}
  {t >= 44.95 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 45.05), pop(t, 45.05), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);
const CUTS = [0, 6.5, 15.1, 20.5, 31.1, 38.9, 46.65];
export const FbV111: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0d1626">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0d1626" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#101a2c">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#140f1c" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0d1626">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#111426" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(160,200,240,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
