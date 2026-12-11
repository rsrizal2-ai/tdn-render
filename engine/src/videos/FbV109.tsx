// FB REEL #109 - "120,000 Tents Flooded" FB 10:00 premake 12 Dec 2026. SOMBER, no comedy.
// Gaza Thu 10 Dec: >120k tents flooded/damaged, >220k affected, >1,000 camps disaster areas;
// 11-day-old baby girl hypothermia Nasser Hospital Khan Younis, first newborn this winter;
// 4 others died incl 14yo wall collapse; Israel/COGAT >114k tents entered. Verified Reuters + CNN.
// Hook-first payoff middle. 720x1280 30fps 1322f. CUTS=[0,4.8,10.9,20.8,29.9,36.5,43.98]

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
const a1: Look = { skin: "#e8b88a", body: "#1a1d26", outfit: "shirt", shirt: "#232733", hair: "short", hairColor: "#2a1a12", shoe: "#0c0c12" };
const a2: Look = { skin: "#d9a06a", body: "#26304a", outfit: "shirt", shirt: "#2e3a5c", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const a3: Look = { skin: "#a8764a", body: "#33302a", outfit: "shirt", shirt: "#4a4438", hair: "bob", hairColor: "#8a8a8a", shoe: "#0c0c12" };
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
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; let fs = s; c.font = `900 ${fs}px Inter, Arial`; const tw = c.measureText(l.t).width; if (tw > W - 48) { fs = Math.floor(fs * (W - 48) / tw); c.font = `900 ${fs}px Inter, Arial`; } c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ k, frame, lines, y = 11.15 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];


const Tent = ({ x, z, c }: { x: number; z: number; c: string }) => (<group position={[x, 0, z]}>
  <group rotation={[0, 0, 0.62]}><Box p={[-1.05, 1.15, 0]} s={[2.9, 0.16, 2.4]} color={c} line={1} /></group>
  <group rotation={[0, 0, -0.62]}><Box p={[1.05, 1.15, 0]} s={[2.9, 0.16, 2.4]} color={c} line={1} /></group>
  <Box p={[0, 0.55, 1.15]} s={[1.1, 1.1, 0.08]} color="#10141c" line={1} />
</group>);
const Back = ({ t }: { t: number }) => (<>
  <Box p={[0, 2.2, -11]} s={[32, 4.4, 0.6]} color="#1a2230" line={1} />
  {[-10,-6.5,-3,0.5,4,7.5,11].map((x,i)=><Box key={x} p={[x, 5.6+(i%3)*0.8, -12]} s={[1.8, 3.4+(i%3), 0.5]} color="#232f42" line={1} />)}
  <group position={[0,0.4,0]} scale={[1.35,1.5,1]}><Tent x={-3.6} z={-6.0} c="#a8906a" /><Tent x={0} z={-6.8} c="#7a8a9a" /><Tent x={3.6} z={-6.0} c="#9a8662" /></group>
  <Box p={[0, 0.1, -3.4]} s={[30, 0.2, 7]} color="#2a5a8a" line={0} />
  {Array.from({length:26},(_,i)=>{ const x=-11+(i*0.87)%22; const y=9.5-((t*3.2+i*1.37)%8); return <Box key={i} p={[x, y, -5.5-(i%4)]} s={[0.05, 0.65, 0.05]} color="#a8c8e8" line={0} />; })}
  {[-3.6,-1.2,1.2,3.6].map((x,i)=>(<group key={x} position={[x, 0, -2.2]}><Box p={[0, 0.3, 0]} s={[0.34, 0.6, 0.34]} color="#e8e2d4" line={1} /><Glow p={[0, 0.85 + Math.sin(t*3+i)*0.05, 0]} r={0.3} color="#ffb84a" o={0.8} /></group>))}
</>);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 4.8)} impacts={[[0.1, 0.08]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Back t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={a1} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={a2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4 }} />
  {t < 2.4 ? <B k={pop(t, 0.05)} frame="#3a6ea8" lines={[{ t: "120,000 TENTS", s: 140, c: "#a8c4e8" }, { t: "FLOODED", s: 170, c: "#f5f7fa" }]} /> : null}
  {t >= 2.4 && t < 4.8 ? <B k={pop(t, 2.45)} frame="#8a93a8" lines={[{ t: "11-DAY-OLD BABY", s: 110, c: "#c8cfd8" }, { t: "HYPOTHERMIA", s: 130, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(4.8, 10.9)} impacts={[[4.8999999999999995, 0.08]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Back t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={a1} f={f} pose={{ mood: "gulp", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={a2} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.4 }} />
  {t >= 4.8 && t < 7.0 ? <B k={pop(t, 4.85)} frame="#3a6ea8" lines={[{ t: "GAZA", s: 190, c: "#a8c4e8" }, { t: "THURSDAY", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 7.0 && t < 10.9 ? <B k={pop(t, 7.05)} frame="#3a6ea8" lines={[{ t: "WINTER RAIN", s: 140, c: "#a8c4e8" }, { t: "STRONG WINDS", s: 130, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(10.9, 20.8)} impacts={[[11.0, 0.08]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Back t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={a1} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={a2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4 }} />
  {t >= 10.9 && t < 15.1 ? <B k={pop(t, 10.95)} frame="#3a6ea8" lines={[{ t: "120,000+ TENTS", s: 130, c: "#a8c4e8" }, { t: "FLOODED OR DAMAGED", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 15.1 && t < 18.5 ? <B k={pop(t, 15.15)} frame="#3a6ea8" lines={[{ t: "220,000+ PEOPLE", s: 120, c: "#a8c4e8" }, { t: "AFFECTED", s: 150, c: "#f5f7fa" }]} /> : null}
  {t >= 18.5 && t < 20.8 ? <B k={pop(t, 18.55)} frame="#e0483e" lines={[{ t: "1,000+ CAMPS", s: 140, c: "#ff9a8a" }, { t: "DISASTER AREAS", s: 110, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(20.8, 29.9)} impacts={[[20.900000000000002, 0.08]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Back t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={a1} f={f} pose={{ mood: "gulp", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={a2} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.4 }} />
  {t >= 20.8 && t < 24.6 ? <B k={pop(t, 20.85)} frame="#8a93a8" lines={[{ t: "THE HEART OF IT", s: 110, c: "#c8cfd8" }, { t: "BABY GIRL", s: 160, c: "#f5f7fa" }]} /> : null}
  {t >= 24.6 && t < 27.1 ? <B k={pop(t, 24.65)} frame="#3a6ea8" lines={[{ t: "NASSER HOSPITAL", s: 110, c: "#a8c4e8" }, { t: "KHAN YOUNIS", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 27.1 && t < 29.9 ? <B k={pop(t, 27.15)} frame="#8a93a8" lines={[{ t: "FIRST NEWBORN", s: 130, c: "#c8cfd8" }, { t: "HYPOTHERMIA DEATH", s: 104, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(29.9, 36.5)} impacts={[[30.0, 0.08]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Back t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={a1} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={a2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4 }} />
  {t >= 29.9 && t < 32.9 ? <B k={pop(t, 29.95)} frame="#8a93a8" lines={[{ t: "FOUR OTHERS DIED", s: 110, c: "#c8cfd8" }, { t: "THURSDAY", s: 150, c: "#f5f7fa" }]} /> : null}
  {t >= 32.9 && t < 36.5 ? <B k={pop(t, 32.95)} frame="#e0483e" lines={[{ t: "AGE 14", s: 180, c: "#ff9a8a" }, { t: "WALL COLLAPSED", s: 120, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(36.5, 43.98)} impacts={[[36.6, 0.08]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Back t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={a1} f={f} pose={{ mood: "gulp", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={a2} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.4 }} />
  <Person p={[0, 0, -1.9]} h={4.3} look={a3} f={f} pose={{ mood: "gulp", arms: "chest", lookX: 0 }} />
  {t >= 36.5 && t < 40.4 ? <B k={pop(t, 36.55)} frame="#3a6ea8" lines={[{ t: "ISRAEL: 114,000+", s: 110, c: "#a8c4e8" }, { t: "TENTS ENTERED", s: 130, c: "#f5f7fa" }]} /> : null}
  {t >= 40.4 && t < 42.8 ? <B k={pop(t, 40.45)} frame="#3a6ea8" lines={[{ t: "STILL SLEEPING", s: 130, c: "#a8c4e8" }, { t: "IN FLOODWATER", s: 130, c: "#f5f7fa" }]} /> : null}
  {t >= 42.8 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 42.9), pop(t, 42.9), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);
const CUTS = [0, 4.8, 10.9, 20.8, 29.9, 36.5, 43.98];
export const FbV109: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0d1626">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0d1626" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0d1626">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0d1626" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0d1626">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0d1626" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(160,200,240,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
