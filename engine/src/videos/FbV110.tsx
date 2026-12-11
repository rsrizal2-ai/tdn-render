// FB REEL #110 - "Nine English Clubs. Zero Wins."
// FB 12:00 slot, premake 12 Dec 2026. Europe matchweek: nine English
// clubs, 0 wins, 4 draws, 5 defeats, 12-20 goals; Thursday Sunderland
// 0-3 Milan, Palace 2-2, Bournemouth lost 2-1, Brighton blew 2-0 lead
// vs Monaco; extra UCL place chance 96%->89% (Football Rankings via
// SPORTbible), Italy 32%->49%. Verified 12 Dec 2026: SPORTbible +
// Yardbarker/OptaJoe (>=2 sources). Hook-first, payoff middle.
// 9:16 720x1280 30fps, 1330 frames (44.24 s).
// CUTS=[0,9.36,16.32,25.09,35.15,39.27,44.24]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const red: Look = { skin: "#e8b88a", body: "#c8102e", outfit: "shirt", shirt: "#e5233a", hair: "short", hairColor: "#2a1a12", shoe: "#101218" };
const blue: Look = { skin: "#d9a06a", body: "#1d2a6e", outfit: "shirt", shirt: "#2743b8", hair: "bob", hairColor: "#1c1c22", shoe: "#101218" };
const white: Look = { skin: "#c98f5f", body: "#e8e8ee", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#14141c", shoe: "#101218" };
const gold: Look = { skin: "#a8764a", body: "#8c6a12", outfit: "shirt", shirt: "#c9a227", hair: "bob", hairColor: "#3a2415", shoe: "#101218" };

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

const Stadium = () => (<>
  <Box p={[0, 2.2, -11.5]} s={[32, 4.4, 0.6]} color="#16233a" line={1} />
  <Box p={[0, 4.55, -11.5]} s={[32, 0.3, 0.7]} color="#ffd36a" line={0} />
  {[-12,-9,-6,-3,0,3,6,9,12].map((x,i)=><Box key={x} p={[x, 2.6, -11.1]} s={[1.8, 1.1, 0.2]} color={i%3===0?"#e5233a":i%3===1?"#2743b8":"#e8e8ee"} line={0} />)}
  {[-10,10].map((x)=>(<group key={x} position={[x,0,-9]}><Box p={[0,5.2,0]} s={[0.28,10.4,0.28]} color="#8a93a8" line={1}/><Glow p={[0,10.7,0]} r={1.15} color="#fff3c4" o={0.9}/></group>))}
  {[-9,-6,-3,0,3,6,9].map((x)=><Box key={x} p={[x, 0.06, -3.4]} s={[1.8, 0.12, 0.3]} color="#f5f7fa" line={0} />)}
</>);
const Goal = ({ x = 0, z = -6.6 }: { x?: number; z?: number }) => (<group position={[x, 0, z]}>
  <Box p={[-3.4, 1.9, 0]} s={[0.24, 3.8, 0.24]} color="#f5f7fa" line={1} />
  <Box p={[3.4, 1.9, 0]} s={[0.24, 3.8, 0.24]} color="#f5f7fa" line={1} />
  <Box p={[0, 3.85, 0]} s={[7.05, 0.24, 0.24]} color="#f5f7fa" line={1} />
  {[-2.4,-1.2,0,1.2,2.4].map((wx)=><Box key={wx} p={[wx, 1.9, -0.55]} s={[0.07, 3.7, 0.07]} color="#aebfd4" line={0} />)}
  {[0.9,1.9,2.9].map((wy)=><Box key={wy} p={[0, wy, -0.55]} s={[6.7, 0.07, 0.07]} color="#aebfd4" line={0} />)}
</group>);
const Balls = ({ t }: { t: number }) => (<>
  {[-3.4,-1.7,0,1.7,3.4].map((x,i)=>(<group key={x} position={[x, 0.42 + Math.abs(Math.sin(t*2.4+i))*0.22, -2.4]}>
    <Ball p={[0,0,0]} r={0.42} color="#f5f7fa" ink={0.04} />
    <Ball p={[0.16,0.18,0.34]} r={0.15} color="#14141f" ink={0.01} />
  </group>))}
</>);
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 9.36)} impacts={[[0.1, 0.12], [2.4, 0.09], [5.4, 0.08]]} /><Lights warm="#e8f2ff" />
  <Floor kind="tile" a="#1e6b34" b="#17572a" unit={2.6} w={58} d={48} /><Stadium /><Goal /><Balls t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={red} f={f} pose={{ mood: "shock", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={blue} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.4 }} />
  {t < 2.36 ? <B k={1} frame="#e0483e" lines={[{ t: "0 / 9", s: 190, c: "#ff9a8a" }, { t: "ZERO WINS", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 2.36 && t < 5.35 ? <B k={pop(t, 2.45)} frame="#ffd36a" lines={[{ t: "NINE ENGLISH", s: 128, c: "#ffd36a" }, { t: "CLUBS IN EUROPE", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 5.35 ? <B k={pop(t, 5.45)} frame="#e0483e" lines={[{ t: "NEVER BEFORE", s: 132, c: "#ff9a8a" }, { t: "PREMIER LEAGUE ROUND", s: 84, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(9.36, 16.32)} impacts={[[9.45, 0.1], [11.0, 0.1], [13.95, 0.08]]} /><Lights warm="#e8f2ff" />
  <Floor kind="tile" a="#1e6b34" b="#17572a" unit={2.6} w={58} d={48} /><Stadium /><Goal x={-1.4} /><Balls t={t} />
  <Person p={[2.9, 0, -0.9]} h={4.3} look={white} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  <Person p={[-3.2, 0, -0.9]} h={4.2} look={gold} f={f} pose={{ mood: "gulp", arms: "down", lookX: 0.5 }} />
  {t < 10.95 ? <B k={pop(t, 9.45)} frame="#ffd36a" lines={[{ t: "4 DRAWS", s: 160, c: "#ffd36a" }, { t: "5 DEFEATS", s: 160, c: "#ff9a8a" }]} /> : null}
  {t >= 10.95 && t < 13.9 ? <B k={pop(t, 11.05)} frame="#e0483e" lines={[{ t: "12 SCORED", s: 140, c: "#f5f7fa" }, { t: "20 CONCEDED", s: 140, c: "#ff9a8a" }]} /> : null}
  {t >= 13.9 ? <B k={pop(t, 14.0)} frame="#3a6ea8" lines={[{ t: "CHAMPIONS + EUROPA", s: 88, c: "#a8c4e8" }, { t: "+ CONFERENCE", s: 120, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(16.32, 25.09)} impacts={[[16.4, 0.09], [18.1, 0.11], [20.25, 0.09], [23.3, 0.11]]} /><Lights warm="#fff0d8" />
  <Floor kind="tile" a="#1e6b34" b="#17572a" unit={2.6} w={58} d={48} /><Stadium /><Goal x={1.2} /><Balls t={t} />
  <Person p={[-2.9, 0, -0.9]} h={4.4} look={red} f={f} pose={{ mood: "shock", arms: "chest", lookX: 0.4 }} />
  <Person p={[0, 0, -1.7]} h={4.2} look={blue} f={f} pose={{ mood: "gulp", arms: "down", lookX: 0 }} />
  <Person p={[2.9, 0, -0.9]} h={4.3} look={white} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.4 }} />
  {t < 19.35 ? <B k={pop(t, 16.42)} frame="#e0483e" lines={[{ t: "THURSDAY SEALED IT", s: 92, c: "#ffd36a" }, { t: "SUNDERLAND 0-3 MILAN", s: 92, c: "#ff9a8a" }]} /> : null}
  {t >= 19.35 && t < 22.55 ? <B k={pop(t, 19.45)} frame="#ffd36a" lines={[{ t: "PALACE 2-2", s: 140, c: "#f5f7fa" }, { t: "BOURNEMOUTH LOST 1-2", s: 88, c: "#ff9a8a" }]} /> : null}
  {t >= 22.55 ? <B k={pop(t, 22.65)} frame="#e0483e" lines={[{ t: "BRIGHTON BLEW 2-0", s: 104, c: "#ff9a8a" }, { t: "LEAD VS MONACO", s: 112, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(25.09, 35.15)} impacts={[[25.2, 0.1], [28.95, 0.12], [32.7, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#17572a" b="#12451f" unit={2.6} w={58} d={48} /><Stadium /><Goal /><Balls t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={white} f={f} pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={gold} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.4 }} />
  {t < 28.3 ? <B k={pop(t, 25.2)} frame="#ffd36a" lines={[{ t: "HERE IS THE PAYOFF", s: 92, c: "#ffd36a" }, { t: "EXTRA UCL PLACE?", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 28.3 && t < 32.36 ? <B k={pop(t, 28.95)} frame="#e0483e" lines={[{ t: "ENGLAND 96% TO 89%", s: 104, c: "#ff9a8a" }, { t: "FOOTBALL RANKINGS", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 32.36 ? <B k={pop(t, 32.7)} frame="#3a6ea8" lines={[{ t: "ITALY JUMPED", s: 120, c: "#a8c4e8" }, { t: "32% TO 49%", s: 150, c: "#ffd36a" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(35.15, 39.27)} impacts={[[35.25, 0.08], [37.45, 0.09]]} /><Lights warm="#e8f2ff" />
  <Floor kind="tile" a="#1e6b34" b="#17572a" unit={2.6} w={58} d={48} /><Stadium /><Goal x={-1.6} /><Balls t={t} />
  <Person p={[2.8, 0, -0.9]} h={4.4} look={blue} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4 }} />
  <Person p={[-3.0, 0, -0.9]} h={4.2} look={red} f={f} pose={{ mood: "gulp", arms: "chest", lookX: 0.5 }} />
  {t < 37.4 ? <B k={pop(t, 35.25)} frame="#3a6ea8" lines={[{ t: "STILL IN QUALIFYING", s: 96, c: "#a8c4e8" }, { t: "PLACES — FOR NOW", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 37.4 ? <B k={pop(t, 37.5)} frame="#e0483e" lines={[{ t: "THE CUSHION IS", s: 112, c: "#f5f7fa" }, { t: "SHRINKING FAST", s: 128, c: "#ff9a8a" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(39.27, 44.24)} impacts={[[39.35, 0.08], [41.05, 0.09], [42.85, 0.09]]} /><Lights warm="#e8f2ff" />
  <Floor kind="tile" a="#17572a" b="#12451f" unit={2.6} w={60} d={52} /><Stadium /><Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} /><Goal /><Balls t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={red} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[0, 0, -1.8]} h={4.5} look={white} f={f} pose={{ mood: "gulp", arms: "down", lookX: 0 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={blue} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4 }} />
  {t < 40.71 ? <B k={pop(t, 39.37)} frame="#ffd36a" lines={[{ t: "ONE BAD WEEK?", s: 132, c: "#ffd36a" }, { t: "0 WINS FROM 9", s: 120, c: "#f5f7fa" }]} /> : null}
  {t >= 40.71 && t < 42.75 ? <B k={pop(t, 41.1)} frame="#e0483e" lines={[{ t: "OR IS ENGLISH", s: 120, c: "#f5f7fa" }, { t: "DOMINANCE CRACKING?", s: 96, c: "#ff9a8a" }]} /> : null}
  {t >= 42.75 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 42.85), pop(t, 42.85), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 9.36, 16.32, 25.09, 35.15, 39.27, 44.24];
export const FbV110: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0d2b18">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0d2b18" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#10281c">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1c1408" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0d2b18">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0d1c2b" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(120,240,160,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
