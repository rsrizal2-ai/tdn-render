// FB REEL #117 - "Trump's Prize Nobody Else Got"
// FB 02:00 slot, premake 12 Dec 2026. Reportedly FIFA will not
// present its Peace Prize in 2026 (Guardian via USA Today + The
// Comeback/Yardbarker), decision pushed to 2027, no Doha council
// resolution expected; Trump inaugural recipient Dec 2025 from
// Infantino, prize said to be annual; FIFA not officially
// confirmed, no sign of a return ask. Reportedly framing kept.
// Hook-first, payoff middle. 9:16 720x1280 30fps, 1391 frames (46.29 s).
// CUTS=[0,9.85,18.06,28.17,34.74,40.22,46.29]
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


const suit: Look = { skin: "#e8b88a", body: "#1a2340", outfit: "shirt", shirt: "#24304f", hair: "short", hairColor: "#d9b84a", shoe: "#0c0c12" };
const official: Look = { skin: "#c98f5f", body: "#26262e", outfit: "shirt", shirt: "#33333d", hair: "short", hairColor: "#3a3a3a", shoe: "#0c0c12" };
const woman: Look = { skin: "#d9a06a", body: "#5c2436", outfit: "shirt", shirt: "#6e2c42", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };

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



const Stage = () => (<>
  <Box p={[0,1.6,-9.8]} s={[30,3.2,0.6]} color="#141c30" line={1} />
  <Box p={[0,3.3,-9.8]} s={[30,0.25,0.7]} color="#c9a227" line={0} />
  {[-11,-7.5,-4,0,4,7.5,11].map((x,i)=><Box key={x} p={[x,5.4+(i%3)*0.9,-11.8]} s={[1.6,2.6+(i%3),0.5]} color={i%2?"#1c2a48":"#24365c"} line={1} />)}
</>);
const Trophy = ({x=0,z=-5.2}:{x?:number;z?:number}) => (<group position={[x,0,z]}>
  <Box p={[0,0.5,0]} s={[2.4,1.0,1.4]} color="#24304f" line={1} />
  <Box p={[0,1.35,0]} s={[0.5,0.7,0.5]} color="#c9a227" line={1} />
  <Box p={[0,2.35,0]} s={[1.7,1.5,1.0]} color="#e8c84a" line={2} />
  <Box p={[-1.15,2.5,0]} s={[0.35,0.9,0.35]} color="#c9a227" line={1} />
  <Box p={[1.15,2.5,0]} s={[0.35,0.9,0.35]} color="#c9a227" line={1} />
  <Glow p={[0,2.6,0.8]} r={1.6} color="#ffd36a" o={0.35} />
</group>);
const BallProp = ({x=3.4}:{x?:number}) => (<group position={[x,0.75,-3.2]}>
  <Box p={[0,0,0]} s={[1.5,1.5,1.5]} color="#f5f7fa" line={2} />
  <Box p={[0,0,0.78]} s={[0.55,0.55,0.06]} color="#14141f" line={1} />
</group>);
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 9.85)} impacts={[[0.1, 0.1], [2.0, 0.09], [6.1, 0.09]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#1a2030" b="#141926" unit={2.6} w={58} d={48} /><Stage /><Trophy /><BallProp />
  <Person p={[-2.9, 0, -0.9]} h={4.5} look={suit} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.4 }} />
  <Person p={[2.9, 0, -0.9]} h={4.3} look={official} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.4 }} />
  {t < 1.82 ? <B k={pop(t, 0.05)} frame="#ffd36a" lines={[{ t: "ONE WINNER", s: 150, c: "#ffd36a" }, { t: "NO SECOND AWARD", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 1.82 && t < 5.93 ? <B k={pop(t, 1.9)} frame="#e0483e" lines={[{ t: "REPORTEDLY: NO 2026", s: 88, c: "#ff9a8a" }, { t: "FIFA PEACE PRIZE", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 5.93 ? <B k={pop(t, 6.0)} frame="#ffd36a" lines={[{ t: "TRUMP: FIRST...", s: 120, c: "#ffd36a" }, { t: "POSSIBLY ONLY", s: 124, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(9.85, 18.06)} impacts={[[9.95, 0.08], [13.2, 0.08], [16.6, 0.08]]} /><Lights warm="#fff0d8" />
  <Floor kind="tile" a="#1a2030" b="#141926" unit={2.6} w={58} d={48} /><Stage /><Trophy x={-1.4} /><BallProp x={-3.6} />
  <Person p={[0.6, 0, -1.2]} h={4.5} look={suit} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: -0.3 }} />
  <Person p={[3.2, 0, -0.9]} h={4.3} look={official} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.5 }} />
  {t < 13.08 ? <B k={pop(t, 9.95)} frame="#ffd36a" lines={[{ t: "INAUGURAL PRIZE", s: 104, c: "#ffd36a" }, { t: "FROM INFANTINO", s: 116, c: "#f5f7fa" }]} /> : null}
  {t >= 13.08 && t < 16.49 ? <B k={pop(t, 13.15)} frame="#3a6ea8" lines={[{ t: "WORLD CUP DRAW", s: 112, c: "#a8c4e8" }, { t: "WASHINGTON, DEC 2025", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 16.49 ? <B k={pop(t, 16.55)} frame="#ffd36a" lines={[{ t: "FIFA SAID:", s: 130, c: "#ffd36a" }, { t: "ANNUAL", s: 160, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(18.06, 28.17)} impacts={[[18.15, 0.1], [21.05, 0.09], [24.85, 0.09]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#201a2e" b="#181423" unit={2.6} w={58} d={48} /><Stage /><Trophy x={1.6} />
  <Person p={[-2.9, 0, -0.9]} h={4.4} look={official} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[0, 0, -1.7]} h={4.2} look={woman} f={f} pose={{ mood: "shock", arms: "chest", lookX: 0 }} />
  <Person p={[3.1, 0, -0.9]} h={4.3} look={suit} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.4 }} />
  {t < 20.96 ? <B k={pop(t, 18.15)} frame="#ffd36a" lines={[{ t: "HERE IS THE PAYOFF", s: 88, c: "#ffd36a" }, { t: "WIDESPREAD BACKLASH", s: 88, c: "#ff9a8a" }]} /> : null}
  {t >= 20.96 && t < 24.75 ? <B k={pop(t, 21.05)} frame="#e0483e" lines={[{ t: "COMMITTEE: ZURICH", s: 96, c: "#ff9a8a" }, { t: "REPORTEDLY MET", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 24.75 ? <B k={pop(t, 24.85)} frame="#ffd36a" lines={[{ t: "HANDED BACK TO", s: 112, c: "#ffd36a" }, { t: "INFANTINO", s: 140, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(28.17, 34.74)} impacts={[[28.25, 0.09], [31.3, 0.08]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#1a2030" b="#141926" unit={2.6} w={58} d={48} /><Stage /><Trophy /><BallProp />
  <Person p={[-2.9, 0, -0.9]} h={4.4} look={official} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4 }} />
  <Person p={[2.9, 0, -0.9]} h={4.3} look={woman} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.4 }} />
  {t < 31.19 ? <B k={pop(t, 28.25)} frame="#3a6ea8" lines={[{ t: "DECISION PUSHED", s: 112, c: "#a8c4e8" }, { t: "TO 2027", s: 160, c: "#ffd36a" }]} /> : null}
  {t >= 31.19 ? <B k={pop(t, 31.3)} frame="#e0483e" lines={[{ t: "NO RESOLUTION EXPECTED", s: 76, c: "#ff9a8a" }, { t: "DOHA COUNCIL", s: 124, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(34.74, 40.22)} impacts={[[34.85, 0.08], [37.45, 0.08]]} /><Lights warm="#e8eef7" />
  <Floor kind="tile" a="#1a2030" b="#141926" unit={2.6} w={58} d={48} /><Stage /><Trophy x={-1.6} />
  <Person p={[0.8, 0, -1.2]} h={4.5} look={suit} f={f} pose={{ mood: "grin", arms: "chest", lookX: -0.3 }} />
  <Person p={[3.2, 0, -0.9]} h={4.3} look={official} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
  {t < 37.36 ? <B k={pop(t, 34.85)} frame="#ffd36a" lines={[{ t: "NOT OFFICIALLY", s: 116, c: "#ffd36a" }, { t: "CONFIRMED", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 37.36 ? <B k={pop(t, 37.45)} frame="#3a6ea8" lines={[{ t: "NO RETURN ASK", s: 116, c: "#a8c4e8" }, { t: "REPORTED", s: 140, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(40.22, 46.29)} impacts={[[40.3, 0.09], [43.0, 0.1], [44.85, 0.08]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#1a2030" b="#141926" unit={2.6} w={60} d={52} /><Stage /><Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} /><Trophy />
  <Person p={[-2.9, 0, -0.9]} h={4.5} look={suit} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.4 }} />
  <Person p={[2.9, 0, -0.9]} h={4.3} look={official} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.4 }} />
  {t < 42.94 ? <B k={pop(t, 40.3)} frame="#e0483e" lines={[{ t: "IF SCRAPPED...", s: 124, c: "#ff9a8a" }, { t: "ENTIRE HISTORY:", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 42.94 && t < 44.75 ? <B k={pop(t, 43.0)} frame="#ffd36a" lines={[{ t: "ONE MAN", s: 160, c: "#ffd36a" }, { t: "ONE TROPHY", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 44.75 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 44.85), pop(t, 44.85), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 9.85, 18.06, 28.17, 34.74, 40.22, 46.29];
export const FbV117: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#141021">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#141021" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1c1428" trans="zoom">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0d1626">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0d1626" trans="flash">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#141021" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,210,110,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
