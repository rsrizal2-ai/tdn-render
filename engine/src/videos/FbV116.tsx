// FB REEL #116 - "Won 10-9 With Three Turnovers" FB 00:00 slot, premake 12 Dec 2026.
// Vikings 10-9 at Patriots TNF: Cousins 266yd 2INT+fumble, Jefferson 7/83,
// Patriots 3 FG incl 60yd Gillette record, no TD; Mason 3yd TD only TD,
// Reichard 57yd FG; rookie Jacob Thomas INT DeVito 38s left; MIN 10-3,
// first win at NE since 2000, first Thu road win since 1978.
// Verified 12 Dec 2026: NBC Sports/PFT + theScore/AP. Hook-first, payoff
// middle (Thomas INT). 720x1280 30fps, 1153 frames (38.33s).
// CUTS=[0,5.26,12.96,19.47,25.38,30.34,38.33]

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

const qb: Look = { skin: "#e8b88a", body: "#3a2a6a", outfit: "shirt", shirt: "#4a3a8a", hair: "short", hairColor: "#2a1a12", shoe: "#0c0c12" };
const wr: Look = { skin: "#8a5a3a", body: "#3a2a6a", outfit: "shirt", shirt: "#5a4aa8", hair: "short", hairColor: "#14100c", shoe: "#0c0c12" };
const pat: Look = { skin: "#d9a06a", body: "#1a2a4a", outfit: "shirt", shirt: "#24365e", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const fan: Look = { skin: "#c98f5f", body: "#6a2a3a", outfit: "shirt", shirt: "#7a3444", hair: "bob", hairColor: "#2a1a12", shoe: "#0c0c12" };
const Stadium = () => (<>
  <Box p={[0, 3.4, -10.4]} s={[32, 6.8, 0.6]} color="#16233e" line={1} />
  {[-12,-8,-4,0,4,8,12].map((x,i)=><Box key={x} p={[x, 5.6+(i%2)*1.1, -10.0]} s={[2.6,1.6,0.3]} color={i%2?"#22345c":"#2a406e"} line={0} />)}
  {[-10,10].map((x)=>(<group key={x} position={[x, 0, -8.6]}>
    <Box p={[0, 5.5, 0]} s={[0.35, 11, 0.35]} color="#8a93a8" line={1} />
    <Glow p={[0, 11.2, 0]} r={1.1} color="#fff2c8" o={0.9} />
  </group>))}
  {[-9,-6,-3,0,3,6,9].map((x)=><Box key={x} p={[x, 0.06, -4.2]} s={[0.28, 0.12, 3.2]} color="#e8eef7" line={0} />)}
</>);
const Goalpost = () => (<group position={[0, 0, -7.4]}>
  <Box p={[0, 2.2, 0]} s={[0.28, 4.4, 0.28]} color="#ffd36a" line={1} />
  <Box p={[0, 4.4, 0]} s={[4.4, 0.28, 0.28]} color="#ffd36a" line={1} />
  {[-2.2, 2.2].map((x)=><Box key={x} p={[x, 6.0, 0]} s={[0.28, 3.2, 0.28]} color="#ffd36a" line={1} />)}
</group>);
const Ball = ({ x, y }: { x: number; y: number }) => <Box p={[x, y, -2.2]} s={[0.85, 0.55, 0.55]} color="#8a4a22" line={1} />;
const Fl = () => <Floor kind="tile" a="#1e4a2a" b="#173c21" unit={2.6} w={58} d={48} />;
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 5.26)} impacts={[[0.1, 0.1], [2.25, 0.09]]} /><Lights warm="#fff2d8" />
  <Fl /><Stadium /><Goalpost />
  <Person p={[-2.7, 0, -0.9]} h={4.5} look={qb} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [0.9, 0.6], lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.4} look={pat} f={f} pose={{ mood: "shock", arms: "chest", lookX: -0.4 }} />
  {t < 2.2 ? <B k={pop(t, 0.05)} frame="#7a5af8" lines={[{ t: "WON 10-9", s: 180, c: "#c9b8ff" }, { t: "THREE TURNOVERS", s: 116, c: "#f5f7fa" }]} /> : null}
  {t >= 2.2 ? <B k={pop(t, 2.3)} frame="#ffd36a" lines={[{ t: "VIKINGS SURVIVE", s: 116, c: "#ffd36a" }, { t: "THURSDAY NIGHT", s: 120, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(5.26, 12.96)} impacts={[[5.35, 0.08], [7.5, 0.1], [10.1, 0.09]]} /><Lights warm="#fff2d8" />
  <Fl /><Stadium /><Ball x={1.6} y={3.6} />
  <Person p={[-2.9, 0, -0.9]} h={4.5} look={qb} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.7], lookX: 0.5 }} />
  <Person p={[2.9, 0, -0.9]} h={4.4} look={wr} f={f} pose={{ mood: "grin", arms: "chest", lookX: -0.4 }} />
  {t < 7.45 ? <B k={pop(t, 5.35)} frame="#7a5af8" lines={[{ t: "COUSINS: 266 YARDS", s: 100, c: "#c9b8ff" }, { t: "BUT...", s: 150, c: "#f5f7fa" }]} /> : null}
  {t >= 7.45 && t < 10.0 ? <B k={pop(t, 7.55)} frame="#e0483e" lines={[{ t: "2 INTERCEPTIONS", s: 116, c: "#ff9a8a" }, { t: "+ LOST FUMBLE", s: 120, c: "#f5f7fa" }]} /> : null}
  {t >= 10.0 ? <B k={pop(t, 10.1)} frame="#ffd36a" lines={[{ t: "JEFFERSON: 7 CATCHES", s: 92, c: "#ffd36a" }, { t: "83 YARDS", s: 150, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(12.96, 19.47)} impacts={[[13.05, 0.08], [16.45, 0.1]]} /><Lights warm="#e8eef7" />
  <Fl /><Stadium /><Goalpost /><Ball x={0} y={5.6} />
  <Person p={[-2.9, 0, -0.9]} h={4.4} look={pat} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4 }} />
  <Person p={[2.9, 0, -0.9]} h={4.3} look={fan} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.4 }} />
  {t < 16.4 ? <B k={pop(t, 13.05)} frame="#3a6ea8" lines={[{ t: "PATRIOTS: NO TD", s: 124, c: "#a8c4e8" }, { t: "ONLY 3 FIELD GOALS", s: 100, c: "#f5f7fa" }]} /> : null}
  {t >= 16.4 ? <B k={pop(t, 16.5)} frame="#ffd36a" lines={[{ t: "60-YARDER!", s: 150, c: "#ffd36a" }, { t: "GILLETTE RECORD", s: 116, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(19.47, 25.38)} impacts={[[19.55, 0.1], [22.7, 0.09]]} /><Lights warm="#fff2d8" />
  <Fl /><Stadium /><Goalpost />
  <Person p={[0, 0, -1.2]} h={4.5} look={wr} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [0.9, 0.8], lookX: 0 }} />
  <Person p={[3.1, 0, -0.9]} h={4.4} look={qb} f={f} pose={{ mood: "smile", arms: "chest", lookX: -0.5 }} />
  {t < 22.65 ? <B k={pop(t, 19.55)} frame="#7a5af8" lines={[{ t: "MASON: ONLY TD", s: 124, c: "#c9b8ff" }, { t: "3-YARD RUN", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 22.65 ? <B k={pop(t, 22.75)} frame="#ffd36a" lines={[{ t: "REICHARD 57-YARD", s: 112, c: "#ffd36a" }, { t: "FIELD GOAL", s: 140, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(25.38, 30.34)} impacts={[[25.45, 0.09], [28.3, 0.12]]} /><Lights warm="#fff2d8" />
  <Fl /><Stadium /><Ball x={-1.4} y={3.9} />
  <Person p={[-2.9, 0, -0.9]} h={4.4} look={pat} f={f} pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [0.9, 0.7], lookX: 0.5 }} />
  <Person p={[2.9, 0, -0.9]} h={4.5} look={wr} f={f} pose={{ mood: "grin", arms: "chest", lookX: -0.4 }} />
  {t < 28.25 ? <B k={pop(t, 25.45)} frame="#e0483e" lines={[{ t: "38 SECONDS LEFT", s: 116, c: "#ff9a8a" }, { t: "PATRIOTS DRIVING", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 28.25 ? <B k={pop(t, 28.35)} frame="#7a5af8" lines={[{ t: "THOMAS INTERCEPTS", s: 104, c: "#c9b8ff" }, { t: "SEALED! 10-9", s: 140, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(30.34, 38.33)} impacts={[[30.45, 0.09], [33.45, 0.09], [36.25, 0.09]]} /><Lights warm="#e8eef7" />
  <Fl /><Stadium /><Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.5} look={qb} f={f} pose={{ mood: "grin", arms: "chest", lookX: 0.4 }} />
  <Person p={[0, 0, -1.8]} h={4.4} look={wr} f={f} pose={{ mood: "laugh", arms: "down", lookX: 0 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={fan} f={f} pose={{ mood: "shock", arms: "down", lookX: -0.4 }} />
  {t < 33.4 ? <B k={pop(t, 30.45)} frame="#7a5af8" lines={[{ t: "MINNESOTA 10-3", s: 128, c: "#c9b8ff" }, { t: "THIRD STRAIGHT WIN", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 33.4 && t < 36.2 ? <B k={pop(t, 33.5)} frame="#ffd36a" lines={[{ t: "FIRST WIN AT NE", s: 116, c: "#ffd36a" }, { t: "SINCE 2000", s: 150, c: "#f5f7fa" }]} /> : null}
  {t >= 36.2 && t < 37.05 ? <B k={pop(t, 36.3)} frame="#ffd36a" lines={[{ t: "THURSDAY ROAD WIN", s: 104, c: "#ffd36a" }, { t: "FIRST SINCE 1978", s: 112, c: "#f5f7fa" }]} /> : null}
  <Brand t={t} at={37.05} />
</>);
const CUTS = [0, 5.26, 12.96, 19.47, 25.38, 30.34, 38.33];
export const FbV116: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0d1a2e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0d1a2e" trans="whip">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#101c30">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#140f2c" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0d1a2e" trans="flash">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#111426" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(160,140,255,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
