// FB REEL #108 - "Bitcoin Below $47,000. Fear: 4." FB 08:00 premake 12 Dec 2026.
// Fri 11 Dec 10:35 ET intraday $46,392 -2.6%/24h; CMC Fear 4, Alt.me 5 record-low tie;
// $404M BTC futures liquidated/24h from near $51k Wed; ETF -$41M Thu. Verified crypto.news + Cranes.
// Hook-first payoff middle. 720x1280 30fps 1301f. CUTS=[0,4,12.1,20.9,29.8,37.1,43.28]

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


const Back = ({ t }: { t: number }) => (<>
  <Box p={[0, 1.6, -9.8]} s={[30, 3.2, 0.6]} color="#141a26" line={1} />
  {[-9,-6,-3,0,3,6,9].map((x,i)=>{ const h=6.5-i*0.75; return <Box key={x} p={[x, h/2, -8.6]} s={[2.0, h, 0.5]} color={i<3?"#2e7a4a":"#a8322a"} line={1} />; })}
  <Glow p={[-4.8, 6.4 + Math.sin(t*2)*0.15, -6]} r={1.3} color="#f7931a" o={0.9} />
  <Box p={[-4.8, 6.4 + Math.sin(t*2)*0.15, -6]} s={[1.9, 1.9, 0.25]} color="#f7931a" line={1} />
  {[-9,-6,-3,0,3,6,9].map((x)=><Box key={x} p={[x, 0.06, -4.2]} s={[1.6, 0.12, 0.28]} color="#c8cfd8" line={0} />)}
</>);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 4.0)} impacts={[[0.1, 0.08]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Back t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={a1} f={f} pose={{ mood: "shock", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={a2} f={f} pose={{ mood: "shock", arms: "down", lookX: -0.4 }} />
  {t < 2.1 ? <B k={pop(t, 0.05)} frame="#e0483e" lines={[{ t: "BELOW $47,000", s: 150, c: "#ff9a8a" }, { t: "BITCOIN", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 2.1 && t < 4.0 ? <B k={pop(t, 2.15)} frame="#e0483e" lines={[{ t: "FEAR: 4", s: 180, c: "#ff9a8a" }, { t: "OUT OF 100", s: 120, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(4.0, 12.1)} impacts={[[4.1, 0.08]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Back t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={a1} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={a2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4 }} />
  {t >= 4.0 && t < 9.5 ? <B k={pop(t, 4.05)} frame="#f7931a" lines={[{ t: "FRI 10:35 ET", s: 120, c: "#ffd36a" }, { t: "$46,392", s: 170, c: "#f5f7fa" }]} /> : null}
  {t >= 9.5 && t < 12.1 ? <B k={pop(t, 9.55)} frame="#e0483e" lines={[{ t: "DOWN 2.6%", s: 150, c: "#ff9a8a" }, { t: "24 HOURS", s: 130, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(12.1, 20.9)} impacts={[[12.2, 0.08]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Back t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={a1} f={f} pose={{ mood: "gulp", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={a2} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.4 }} />
  {t >= 12.1 && t < 16.6 ? <B k={pop(t, 12.15)} frame="#e0483e" lines={[{ t: "FEAR INDEX", s: 140, c: "#a8c4e8" }, { t: "HIT 4", s: 180, c: "#ff9a8a" }]} /> : null}
  {t >= 16.6 && t < 20.9 ? <B k={pop(t, 16.65)} frame="#e0483e" lines={[{ t: "ANOTHER INDEX: 5", s: 110, c: "#ff9a8a" }, { t: "RECORD-LOW TIE", s: 110, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(20.9, 29.8)} impacts={[[21.0, 0.08]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Back t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={a1} f={f} pose={{ mood: "shock", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={a2} f={f} pose={{ mood: "shock", arms: "down", lookX: -0.4 }} />
  {t >= 20.9 && t < 24.8 ? <B k={pop(t, 20.95)} frame="#ffd36a" lines={[{ t: "HERE'S THE PAYOFF", s: 100, c: "#ffd36a" }, { t: "$404M", s: 190, c: "#f5f7fa" }]} /> : null}
  {t >= 24.8 && t < 27.0 ? <B k={pop(t, 24.85)} frame="#e0483e" lines={[{ t: "$404M LIQUIDATED", s: 110, c: "#ff9a8a" }, { t: "24 HOURS", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 27.0 && t < 29.8 ? <B k={pop(t, 27.05)} frame="#3a6ea8" lines={[{ t: "FROM NEAR $51,000", s: 100, c: "#a8c4e8" }, { t: "WEDNESDAY", s: 140, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(29.8, 37.1)} impacts={[[29.900000000000002, 0.08]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Back t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={a1} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={a2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4 }} />
  {t >= 29.8 && t < 32.5 ? <B k={pop(t, 29.85)} frame="#ffd36a" lines={[{ t: "STICKY INFLATION", s: 110, c: "#ffd36a" }, { t: "FED RATE HIKE", s: 120, c: "#f5f7fa" }]} /> : null}
  {t >= 32.5 && t < 37.1 ? <B k={pop(t, 32.55)} frame="#e0483e" lines={[{ t: "$41M LEFT", s: 160, c: "#ff9a8a" }, { t: "BTC ETFs THURSDAY", s: 96, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(37.1, 43.28)} impacts={[[37.2, 0.08]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Back t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={a1} f={f} pose={{ mood: "gulp", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={a2} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.4 }} />
  <Person p={[0, 0, -1.9]} h={4.3} look={a3} f={f} pose={{ mood: "gulp", arms: "chest", lookX: 0 }} />
  {t >= 37.1 && t < 40.3 ? <B k={pop(t, 37.15)} frame="#2e7a4a" lines={[{ t: "STOCKS BOUNCED", s: 120, c: "#8ae8a8" }, { t: "BITCOIN DIDN'T", s: 120, c: "#f5f7fa" }]} /> : null}
  {t >= 40.3 && t < 42.0 ? <B k={pop(t, 40.35)} frame="#8a93a8" lines={[{ t: "NOT FINANCIAL", s: 130, c: "#c8cfd8" }, { t: "ADVICE", s: 150, c: "#f5f7fa" }]} /> : null}
  {t >= 42.0 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 42.1), pop(t, 42.1), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);
const CUTS = [0, 4.0, 12.1, 20.9, 29.8, 37.1, 43.28];
export const FbV108: React.FC = () => {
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
