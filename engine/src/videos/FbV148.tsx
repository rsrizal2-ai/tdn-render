// FB REEL #148 - "5 Penalties Saved - Mary Earps Did It Days After Being Dropped" FB 18:00 premake 18 Dec 2026.
// BBC/The Sun/Sports Gazette/SPORTbible 17 Dec: London City 0-0 Bristol City, Players Cup bonus point,
// Earps saved 5 of 8 in sudden-death shootout, 4-3 win, Brzykcy saved 4, Earps benched for 1-5 Chelsea loss. 912 frames 30.4s.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Ball, Cyl, CanvasPlane } from "../style/toon";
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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.22) contrast(1.07) brightness(1.02)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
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
const B = ({ k, frame, lines, y = 10.9 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={13.9} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const keeper: Look = { skin: "#e8b88a", body: "#123a6e", outfit: "shirt", shirt: "#1e5aa8", hair: "bob", hairColor: "#3a2415", shoe: "#f5f7fa" };
const rival: Look = { skin: "#d9a06a", body: "#6e1220", outfit: "shirt", shirt: "#a81e32", hair: "bob", hairColor: "#14100c", shoe: "#f5f7fa" };
const shooter: Look = { skin: "#c98f5f", body: "#e8e2d2", outfit: "shirt", shirt: "#f5f7fa", hair: "bob", hairColor: "#2a1c12", shoe: "#e0483e" };

// Night football stadium: stands, floodlights, goal frame. Generic toon stand-ins, no logos.
const Stadium = () => (<>
  <Box p={[0, 3.2, -11.6]} s={[32, 6.4, 0.6]} color="#16263a" line={1} />
  {[-12, -8, -4, 0, 4, 8, 12].map((x, i) => <group key={x}>
    {[1.6, 3.0, 4.4, 5.8].map((y, j) => <Box key={y} p={[x + (j % 2 ? 0.7 : -0.7), y, -11.2]} s={[2.6, 0.55, 0.08]} color={(i + j) % 3 ? "#2e4a66" : "#c8ccd8"} line={0} />)}
  </group>)}
  {[-7.5, 7.5].map((x) => <group key={x}>
    <Cyl p={[x, 4.5, -9.5]} rt={0.09} h={9} color="#8a93a8" line={1} />
    <Glow p={[x, 9.2, -9.2]} r={2.2} color="#fff2c4" o={0.8} />
  </group>)}
  {/* goal frame behind keeper */}
  <Cyl p={[-3.4, 2.6, -6.4]} rt={0.11} h={5.2} color="#f5f7fa" line={1} />
  <Cyl p={[3.4, 2.6, -6.4]} rt={0.11} h={5.2} color="#f5f7fa" line={1} />
  <Box p={[0, 5.2, -6.4]} s={[7.0, 0.22, 0.22]} color="#f5f7fa" line={1} />
  {[-2.4, -1.2, 0, 1.2, 2.4].map((x) => <Box key={x} p={[x, 2.6, -6.55]} s={[0.05, 5.0, 0.05]} color="#8a93a8" line={0} />)}
  {[1.3, 2.6, 3.9].map((y) => <Box key={y} p={[0, y, -6.55]} s={[6.8, 0.05, 0.05]} color="#8a93a8" line={0} />)}
  <Box p={[0, 0.03, -2.2]} s={[16, 0.05, 0.18]} color="#f5f7fa" line={0} />
  <Box p={[0, 0.04, 1.8]} s={[5, 0.05, 0.16]} color="#f5f7fa" line={0} />
</>);
const Pitch = () => <Floor kind="tile" a="#1e7a3a" b="#17632e" unit={2.4} w={58} d={48} />;
const Football = ({ p }: { p: V3 }) => (<group position={p}>
  <Ball p={[0, 0, 0]} r={0.52} color="#f5f7fa" />
  <Ball p={[0.18, 0.2, 0.42]} r={0.17} color="#14141f" />
  <Ball p={[-0.3, -0.18, 0.4]} r={0.15} color="#14141f" />
</group>);

const S1 = ({ t, f }: Ctx) => {
  const k = seg(t, 0.7, 1.6);
  return (<>
    <Cam t={t} keys={K(0, 4.71)} impacts={[[0.7, 0.1], [3.16, 0.09]]} /><Lights warm="#ffe9c4" />
    <Pitch /><Stadium />
    <Person p={[-1.4, 0, -4.6]} h={5.2} look={keeper} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
    <Person p={[2.4, 0, -1.0]} h={4.6} look={shooter} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
    <Football p={[lerp(1.8, -2.6, k), lerp(0.55, 3.4, k), lerp(-0.6, -4.2, k)]} />
    {t < 3.16 ? <B k={1} frame="#ffd36a" lines={[{ t: "5 PENALTIES SAVED.", s: 104, c: "#ffd36a" }, { t: "ONE GOALKEEPER.", s: 96, c: "#f5f7fa" }]} /> : null}
    {t >= 3.16 ? <B k={pop(t, 3.16)} frame="#e0483e" lines={[{ t: "DAYS AFTER", s: 88, c: "#f5f7fa" }, { t: "BEING DROPPED", s: 92, c: "#ff6a4a" }]} /> : null}
  </>);
};
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(4.71, 10.46)} impacts={[[6.68, 0.09], [9.7, 0.1]]} /><Lights warm="#e8eef7" />
  <Pitch /><Stadium />
  <Person p={[-1.8, 0, -4.4]} h={5.0} look={keeper} f={f} pose={{ mood: "nerv", arms: "down", lookX: 0.4 }} />
  <Person p={[2.0, 0, -4.4]} h={5.0} look={rival} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  <Football p={[0.1, 0.55, -1.2]} />
  {t < 8.0 ? <B k={pop(t, 4.79)} frame="#8ae8ff" lines={[{ t: "LONDON CITY 0-0", s: 88, c: "#f5f7fa" }, { t: "BRISTOL CITY", s: 92, c: "#8ae8ff" }]} /> : null}
  {t >= 8.0 ? <B k={pop(t, 8.0)} frame="#ffd36a" lines={[{ t: "PLAYERS CUP", s: 88, c: "#f5f7fa" }, { t: "SUDDEN DEATH", s: 100, c: "#ffd36a" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => {
  const k = seg(t, 13.45, 14.4);
  return (<>
    <Cam t={t} keys={K(10.46, 16.38)} impacts={[[12.12, 0.09], [14.42, 0.1]]} /><Lights warm="#ffe9c4" />
    <Pitch /><Stadium />
    <Person p={[-1.6, 0, -4.6]} h={5.3} look={keeper} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
    <Person p={[2.4, 0, -1.2]} h={4.6} look={shooter} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
    <Football p={[lerp(1.8, -3.0, k), lerp(0.55, 2.8, k), lerp(-0.8, -4.4, k)]} />
    {t < 13.45 ? <B k={pop(t, 10.54)} frame="#e0483e" lines={[{ t: "BRZYKCY SAVED", s: 88, c: "#f5f7fa" }, { t: "FOUR HERSELF", s: 96, c: "#ff6a4a" }]} /> : null}
    {t >= 13.45 ? <B k={pop(t, 13.45)} frame="#2fd46a" lines={[{ t: "EARPS STOPPED", s: 88, c: "#f5f7fa" }, { t: "FIVE OF EIGHT", s: 100, c: "#2fd46a" }]} /> : null}
  </>);
};
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(16.38, 22.9)} impacts={[[16.58, 0.1], [19.43, 0.09]]} /><Lights warm="#e8eef7" />
  <Pitch /><Stadium /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[-1.7, 0, -3.2]} h={5.3} look={keeper} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.2 }} />
  <Person p={[2.2, 0, -3.6]} h={4.6} look={rival} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  {/* bench prop */}
  <Box p={[3.6, 1.0, -5.6]} s={[3.4, 0.28, 1.0]} color="#3a3a46" line={1} />
  <Box p={[3.6, 2.0, -6.05]} s={[3.4, 1.4, 0.2]} color="#2a2a36" line={1} />
  <Football p={[0.2, 0.55, -1.0]} />
  {t < 18.4 ? <B k={pop(t, 16.46)} frame="#2fd46a" lines={[{ t: "THE FIFTH SEALED", s: 84, c: "#f5f7fa" }, { t: "4-3 WIN", s: 124, c: "#ffd36a" }]} /> : null}
  {t >= 18.4 ? <B k={pop(t, 18.4)} frame="#e0483e" lines={[{ t: "WATCHED 5-1 LOSS", s: 80, c: "#f5f7fa" }, { t: "FROM THE BENCH", s: 88, c: "#ff6a4a" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(22.9, 30.4)} impacts={[[24.1, 0.09], [25.72, 0.09]]} /><Lights warm="#ffe9c4" />
  <Pitch /><Stadium /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[-1.7, 0, -3.4]} h={5.3} look={keeper} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.2 }} />
  <Person p={[2.1, 0, -3.8]} h={4.7} look={shooter} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.3 }} />
  <Football p={[0.2, 0.55, -1.0]} />
  {t < 25.38 ? <B k={pop(t, 22.98)} frame="#ffd36a" lines={[{ t: "BENCHED FOR CHELSEA,", s: 68, c: "#f5f7fa" }, { t: "HERO ON WEDNESDAY", s: 80, c: "#ffd36a" }]} /> : null}
  {t >= 25.38 ? <B k={pop(t, 25.38)} frame="#8ae8ff" lines={[{ t: "GREATEST EVER,", s: 88, c: "#2fd46a" }, { t: "OR DOESN'T COUNT?", s: 80, c: "#ff6a4a" }]} /> : null}
  {t >= 28.9 ? <group position={[0, 6.4, -5.2]} scale={[pop(t, 28.9), pop(t, 28.9), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 4.71, 10.46, 16.38, 22.9, 30.4];
export const FbV148: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#10241a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0e1e2e" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#10241a">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0e1e2e" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#10241a" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,220,140,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
