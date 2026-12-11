// FB REEL #106 - "25 Dead. Two Buses. One Day."
// FB 04:00 slot, premake 12 Dec 2026. Zaporizhzhia 11 Dec: minibus 5 dead
// 7 wounded, municipal bus 20 dead, over a dozen injured incl. a child;
// Ukrainian officials attribute both strikes to Russia; Zelenskyy calls
// city-bus strike deliberate/"absolutely insane"; SBU war-crimes probe;
// Russia no public comment. Somber tone, no comedy about victims.
// Verified 12 Dec 2026: ZMINA + Kyiv Independent (>=2 sources).
// Hook-first, payoff middle (second bus). 9:16 720x1280 30fps, 1328 frames (44.18 s).
// CUTS=[0,6.6,12.22,17.94,25.08,33.74,44.18]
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
const prez: Look = { skin: "#c98f5f", body: "#2e3a2e", outfit: "shirt", shirt: "#3a4a3a", hair: "short", hairColor: "#14141c", shoe: "#0c0c12" };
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
const Bus = ({ x = 0, z = -6.4, c = "#3a6ea8" }: { x?: number; z?: number; c?: string }) => (<group position={[x, 0, z]}>
  <Box p={[0, 1.75, 0]} s={[7.6, 2.5, 1.6]} color={c} line={1} />
  <Box p={[0, 3.12, 0]} s={[7.6, 0.28, 1.65]} color="#d8dee8" line={1} />
  {[-3.1,-1.9,-0.7,0.5,1.7,2.9].map((wx)=><Box key={wx} p={[wx, 2.25, 0.83]} s={[0.95, 0.85, 0.06]} color="#aebfd4" line={1} />)}
  <Box p={[0, 1.05, 0.83]} s={[7.6, 0.35, 0.06]} color="#ffd36a" line={0} />
  {[-2.6, 2.6].map((wx)=><Box key={wx} p={[wx, 0.42, 0.85]} s={[0.85, 0.85, 0.18]} color="#101218" line={1} />)}
</group>);
const Candles = ({ t }: { t: number }) => (<>
  {[-3.6,-2.4,-1.2,0,1.2,2.4,3.6].map((x,i)=>(<group key={x} position={[x, 0, -2.6]}>
    <Box p={[0, 0.3, 0]} s={[0.34, 0.6, 0.34]} color="#e8e2d4" line={1} />
    <Glow p={[0, 0.85 + Math.sin(t*3+i)*0.05, 0]} r={0.32} color="#ffb84a" o={0.85} />
  </group>))}
</>);
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 6.6)} impacts={[[0.1, 0.1], [2.6, 0.08]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Street /><Bus /><Candles t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={mourner} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={woman} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.4 }} />
  {t < 2.6 ? <B k={pop(t, 0.05)} frame="#e0483e" lines={[{ t: "25 DEAD", s: 180, c: "#ff9a8a" }, { t: "TWO BUSES", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 2.6 && t < 4.6 ? <B k={pop(t, 2.65)} frame="#3a6ea8" lines={[{ t: "ONE DAY", s: 170, c: "#ffd36a" }, { t: "ZAPORIZHZHIA", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 4.6 ? <B k={pop(t, 4.65)} frame="#3a6ea8" lines={[{ t: "UKRAINIAN OFFICIALS", s: 88, c: "#a8c4e8" }, { t: "SAY: FRIDAY", s: 128, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(6.6, 12.22)} impacts={[[6.65, 0.08], [9.75, 0.1]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Street /><Bus x={-1.2} c="#7a8a3a" /><Candles t={t} />
  <Person p={[2.9, 0, -0.9]} h={4.3} look={elder} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  <Person p={[-3.2, 0, -0.9]} h={4.2} look={woman} f={f} pose={{ mood: "gulp", arms: "down", lookX: 0.5 }} />
  {t < 9.7 ? <B k={pop(t, 6.7)} frame="#ffd36a" lines={[{ t: "FIRST: MORNING", s: 104, c: "#ffd36a" }, { t: "MINIBUS HIT", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 9.7 ? <B k={pop(t, 9.8)} frame="#e0483e" lines={[{ t: "5 KILLED", s: 170, c: "#ff9a8a" }, { t: "7 WOUNDED", s: 140, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(12.22, 17.94)} impacts={[[12.3, 0.08], [14.9, 0.08]]} /><Lights warm="#e8eef7" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Street /><Bus x={1.4} c="#7a8a3a" /><Candles t={t} />
  <Person p={[-2.9, 0, -0.9]} h={4.4} look={mourner} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4 }} />
  <Person p={[0, 0, -1.7]} h={4.2} look={woman} f={f} pose={{ mood: "gulp", arms: "chest", lookX: 0 }} />
  <Person p={[2.9, 0, -0.9]} h={4.3} look={elder} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.4 }} />
  {t < 14.85 ? <B k={pop(t, 12.3)} frame="#3a6ea8" lines={[{ t: "ALL CIVILIANS", s: 120, c: "#a8c4e8" }, { t: "SBU SAYS", s: 150, c: "#f5f7fa" }]} /> : null}
  {t >= 14.85 ? <B k={pop(t, 14.9)} frame="#ffd36a" lines={[{ t: "TO WORK, SCHOOL", s: 100, c: "#ffd36a" }, { t: "PERSONAL BUSINESS", s: 92, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(17.94, 25.08)} impacts={[[18.0, 0.08], [20.55, 0.11], [22.55, 0.08]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Street /><Bus /><Candles t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={woman} f={f} pose={{ mood: "shock", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={mourner} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4 }} />
  {t < 20.5 ? <B k={pop(t, 18.05)} frame="#ffd36a" lines={[{ t: "HOURS LATER", s: 128, c: "#ffd36a" }, { t: "CITY BUS STRUCK", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 20.5 && t < 22.5 ? <B k={pop(t, 20.6)} frame="#e0483e" lines={[{ t: "20 MORE DEAD", s: 140, c: "#ff9a8a" }, { t: "25 IN ONE DAY", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 22.5 ? <B k={pop(t, 22.6)} frame="#e0483e" lines={[{ t: "OVER A DOZEN HURT", s: 92, c: "#ff9a8a" }, { t: "INCLUDING A CHILD", s: 100, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(25.08, 33.74)} impacts={[[25.15, 0.08], [27.65, 0.1], [30.35, 0.1]]} /><Lights warm="#fff0d8" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Street /><Bus x={-2.2} /><Candles t={t} />
  <Person p={[0.4, 0, -1.4]} h={4.7} look={prez} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.2 }} />
  <Person p={[3.1, 0, -0.9]} h={4.2} look={woman} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.5 }} />
  {t < 27.6 ? <B k={pop(t, 25.2)} frame="#3a6ea8" lines={[{ t: "ZELENSKYY:", s: 140, c: "#a8c4e8" }, { t: "ABSOLUTELY INSANE", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 27.6 && t < 30.3 ? <B k={pop(t, 27.7)} frame="#e0483e" lines={[{ t: "ABSOLUTELY INSANE", s: 96, c: "#ff9a8a" }, { t: "AND SAVAGE", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 30.3 ? <B k={pop(t, 30.4)} frame="#ffd36a" lines={[{ t: "DELIBERATE STRIKE", s: 104, c: "#ffd36a" }, { t: "HE SAYS", s: 150, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(33.74, 44.18)} impacts={[[33.8, 0.08], [36.7, 0.09], [38.25, 0.09], [40.65, 0.08]]} /><Lights warm="#e8eef7" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={60} d={52} /><Street /><Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} /><Candles t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={elder} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[0, 0, -1.8]} h={4.5} look={prez} f={f} pose={{ mood: "gulp", arms: "down", lookX: 0 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={woman} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4 }} />
  {t < 36.6 ? <B k={pop(t, 33.85)} frame="#ffd36a" lines={[{ t: "BLOCKING AID =", s: 112, c: "#ffd36a" }, { t: "COMPLICITY", s: 150, c: "#f5f7fa" }]} /> : null}
  {t >= 36.6 && t < 38.2 ? <B k={pop(t, 36.7)} frame="#e0483e" lines={[{ t: "COMPLICITY", s: 150, c: "#ff9a8a" }, { t: "IN MURDER", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 38.2 && t < 40.6 ? <B k={pop(t, 38.3)} frame="#3a6ea8" lines={[{ t: "WAR-CRIMES PROBE", s: 100, c: "#a8c4e8" }, { t: "OPENED", s: 160, c: "#f5f7fa" }]} /> : null}
  {t >= 40.6 && t < 42.7 ? <B k={pop(t, 40.7)} frame="#8a93a8" lines={[{ t: "RUSSIA: NO", s: 150, c: "#c8cfd8" }, { t: "PUBLIC COMMENT", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 42.7 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 42.8), pop(t, 42.8), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 6.6, 12.22, 17.94, 25.08, 33.74, 44.18];
export const FbV106: React.FC = () => {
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
