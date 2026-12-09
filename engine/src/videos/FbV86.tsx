// FB REEL #86 — "Executed for $331 Million"
// FB 12:00 slot, premake 10 Dec 2026. China executed former Nanjing
// development-zone deputy director Yang Youlin, 69, on Wednesday
// 9 Dec 2026 in Jiangsu after a rare corruption death sentence:
// 2.214 billion yuan (~$331.7m), bribery/embezzlement/abuse of power/
// money laundering 1993-2023; appeal rejected September, top court
// approved; met close relatives first; method not disclosed.
// Verified 10 Dec 2026: Reuters + AFP (>=2 independent).
// Hook-first, payoff middle. Somber courtroom, no execution depiction.
// 9:16 720x1280 30fps, 1319 frames (43.86 s). Production only.
// CUTS=[0,10.52,18.6,25.69,33.48,37.94,43.86]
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


const official: Look = { skin: "#e0aa7e", body: "#2a2f3a", outfit: "suit", shirt: "#3a4152", hair: "grey", hairColor: "#9aa0a8", shoe: "#0c0c12" };
const judge: Look = { skin: "#c98f5f", body: "#14141c", outfit: "suit", shirt: "#1e2430", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const reporter: Look = { skin: "#a8764a", body: "#5a1f24", outfit: "blazer", shirt: "#7a2a30", hair: "bob", hairColor: "#2a1a12", shoe: "#0c0c12" };
const family: Look = { skin: "#d9a06a", body: "#24344a", outfit: "shirt", shirt: "#2e4460", hair: "short", hairColor: "#3a2a1a", shoe: "#0c0c12" };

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

const Court = () => (<>
  <Box p={[0, 7.6, -11]} s={[30, 15.2, 0.6]} color="#2e3444" line={1} />
  {[-7.5, -4.5, 4.5, 7.5].map((x) => <Box key={x} p={[x, 4.6, -10.4]} s={[1.15, 9.2, 0.7]} color="#8a93a6" line={1} />)}
  <Box p={[0, 8.55, -10.4]} s={[30, 0.55, 0.8]} color="#c9a227" line={0} />
  <Box p={[0, 1.05, -6.4]} s={[13, 2.1, 1.5]} color="#4a3220" line={1} />
  <Box p={[0, 2.2, -6.4]} s={[13.6, 0.28, 1.8]} color="#6a4a2c" line={1} />
  {[-5.4, -3.6, 3.6, 5.4].map((x, i) => <Box key={x} p={[x, 6.4 + (i % 2), -10.6]} s={[1.2, 1.7, 0.3]} color={i % 2 ? "#7a2a30" : "#c9a227"} line={0} />)}
</>);
const Money = ({ x, h = 3 }: { x: number; h?: number }) => (<group position={[x, 0, -3.4]}>
  {Array.from({ length: h }).map((_, i) => <group key={i} position={[0, 0.35 + i * 0.68, 0]}>
    <Box p={[0, 0, 0]} s={[2.1, 0.62, 1.25]} color={i % 2 ? "#2e7a4a" : "#35945a"} line={1} />
    <Box p={[0, 0, 0.66]} s={[0.5, 0.64, 0.06]} color="#ffd36a" line={0} />
  </group>)}
</group>);
const Gavel = ({ t }: { t: number }) => {
  const a = -0.5 + Math.max(0, Math.sin(t * 2.2)) * 0.35;
  return <group position={[3.35, 2.7, -4.6]} rotation={[0, 0, a]}>
    <Box p={[0, 0.55, 0]} s={[1.7, 0.62, 0.62]} color="#6a4a2c" line={1} />
    <Box p={[0.55, -0.65, 0]} s={[0.3, 1.9, 0.3]} color="#8c6a44" line={1} />
  </group>;
};
const Scales = () => (<group position={[-3.55, 0, -4.8]}>
  <Box p={[0, 2.4, 0]} s={[0.28, 4.8, 0.28]} color="#c9a227" line={1} />
  <Box p={[0, 4.75, 0]} s={[3.4, 0.24, 0.24]} color="#c9a227" line={1} />
  <Box p={[-1.55, 3.85, 0]} s={[0.12, 1.6, 0.12]} color="#e8c85a" line={0} />
  <Box p={[1.55, 3.85, 0]} s={[0.12, 1.6, 0.12]} color="#e8c85a" line={0} />
  <Box p={[-1.55, 3.0, 0]} s={[1.5, 0.22, 0.9]} color="#e8c85a" line={1} />
  <Box p={[1.55, 3.0, 0]} s={[1.5, 0.22, 0.9]} color="#e8c85a" line={1} />
</group>);
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 10.52)} impacts={[[0.2, 0.12], [3.1, 0.09], [8.0, 0.1]]} /><Lights warm="#f0e2cc" />
  <Floor kind="tile" a="#3a4152" b="#2e3444" unit={2.6} w={58} d={48} /><Court /><Scales /><Money x={3.85} h={4} />
  <Person p={[-1.7, 0, -1.2]} h={4.3} look={official} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.3 }} />
  <Person p={[1.9, 0, -1.2]} h={4.2} look={judge} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: -0.4 }} />
  {t < 3.0 ? <B k={pop(t, 0.1)} frame="#c0392b" lines={[{ t: "EXECUTED FOR", s: 104, c: "#ff8a7a" }, { t: "$331 MILLION", s: 124, c: "#ffd36a" }]} /> : null}
  {t >= 3.0 && t < 7.9 ? <B k={pop(t, 3.1)} frame="#c9a227" lines={[{ t: "YANG YOULIN", s: 116, c: "#ffd36a" }, { t: "NANJING OFFICIAL", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 7.9 ? <B k={pop(t, 8.0)} frame="#c0392b" lines={[{ t: "RARE DEATH", s: 120, c: "#ff8a7a" }, { t: "SENTENCE", s: 128, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(10.52, 18.6)} impacts={[[10.7, 0.1], [14.7, 0.09], [17.0, 0.1]]} /><Lights warm="#e8eef4" />
  <Floor kind="tile" a="#343c4e" b="#2a3040" unit={2.6} w={58} d={48} /><Court /><Gavel t={t} />
  <Person p={[-1.8, 0, -1.2]} h={4.3} look={official} f={f} pose={{ mood: "gulp", arms: "down", lookX: 0.3 }} />
  <Person p={[1.8, 0, -1.2]} h={4.2} look={reporter} f={f} pose={{ mood: "shock", arms: "chest", lookX: -0.4 }} />
  {t < 14.6 ? <B k={pop(t, 10.65)} frame="#c9a227" lines={[{ t: "AGE 69", s: 140, c: "#ffd36a" }, { t: "WEDNESDAY MORNING", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 14.6 && t < 16.9 ? <B k={pop(t, 14.7)} frame="#8ac8e8" lines={[{ t: "TOP COURT", s: 124, c: "#a8d8f0" }, { t: "APPROVED IT", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 16.9 ? <B k={pop(t, 17.0)} frame="#c0392b" lines={[{ t: "APPEAL REJECTED", s: 100, c: "#ff8a7a" }, { t: "SEPTEMBER", s: 120, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(18.6, 25.69)} impacts={[[18.8, 0.1], [20.2, 0.12], [23.1, 0.11]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#3a4152" b="#2e3444" unit={2.6} w={58} d={48} /><Court /><Money x={-3.7} h={5} /><Money x={3.7} h={5} />
  <Glow p={[0, 6.6, -5]} r={1.15} color="#ffd36a" o={0.65} />
  <Person p={[0, 0, -1.5]} h={4.4} look={official} f={f} pose={{ mood: "worry", arms: "head", lookX: 0 }} />
  {t < 20.1 ? <B k={pop(t, 18.75)} frame="#ffd36a" lines={[{ t: "THE PAYOFF", s: 124, c: "#ffd36a" }, { t: "COURTS FOUND", s: 100, c: "#f5f7fa" }]} /> : null}
  {t >= 20.1 && t < 23.0 ? <B k={pop(t, 20.2)} frame="#35945a" lines={[{ t: "2.214 BILLION", s: 112, c: "#8ae8ae" }, { t: "YUAN", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 23.0 ? <B k={pop(t, 23.1)} frame="#ffd36a" lines={[{ t: "$331.7", s: 156, c: "#ffd36a" }, { t: "MILLION", s: 124, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(25.69, 33.48)} impacts={[[26.2, 0.1], [28.2, 0.1], [30.0, 0.11]]} /><Lights warm="#f0e2cc" />
  <Floor kind="tile" a="#343c4e" b="#2a3040" unit={2.6} w={58} d={48} /><Court /><Scales /><Money x={3.85} h={3} />
  <Person p={[-1.7, 0, -1.2]} h={4.3} look={judge} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.4 }} />
  <Person p={[1.9, 0, -1.2]} h={4.2} look={official} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.4 }} />
  {t < 28.1 ? <B k={pop(t, 25.85)} frame="#c0392b" lines={[{ t: "BRIBERY +", s: 120, c: "#ff8a7a" }, { t: "EMBEZZLEMENT", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 28.1 && t < 29.9 ? <B k={pop(t, 28.2)} frame="#c9a227" lines={[{ t: "ABUSE OF POWER", s: 96, c: "#ffd36a" }, { t: "MONEY LAUNDERING", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 29.9 ? <B k={pop(t, 30.0)} frame="#8ac8e8" lines={[{ t: "30 YEARS", s: 136, c: "#a8d8f0" }, { t: "1993 - 2023", s: 112, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(33.48, 37.94)} impacts={[[33.7, 0.08], [35.7, 0.09]]} /><Lights warm="#e8eef4" />
  <Floor kind="tile" a="#3a4152" b="#2e3444" unit={2.6} w={58} d={48} /><Court />
  <Person p={[-1.7, 0, -1.2]} h={4.3} look={official} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4 }} />
  <Person p={[1.7, 0, -1.2]} h={4.2} look={family} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.4 }} />
  {t < 35.6 ? <B k={pop(t, 33.65)} frame="#8ac8e8" lines={[{ t: "MET CLOSE FAMILY", s: 92, c: "#a8d8f0" }, { t: "FIRST", s: 136, c: "#f5f7fa" }]} /> : null}
  {t >= 35.6 ? <B k={pop(t, 35.7)} frame="#c9a227" lines={[{ t: "METHOD NOT", s: 116, c: "#ffd36a" }, { t: "DISCLOSED", s: 120, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(37.94, 43.86)} impacts={[[38.1, 0.1], [40.5, 0.12], [42.7, 0.08]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#343c4e" b="#2a3040" unit={2.6} w={60} d={52} /><Court /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} /><Gavel t={t} />
  <Person p={[-1.8, 0, -1.2]} h={4.3} look={reporter} f={f} pose={{ mood: "shock", arms: "chest", lookX: 0.3 }} />
  <Person p={[1.8, 0, -1.2]} h={4.2} look={judge} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: -0.3 }} />
  {t < 40.4 ? <B k={pop(t, 38.1)} frame="#8ac8e8" lines={[{ t: "RARE, AND OFTEN", s: 96, c: "#a8d8f0" }, { t: "SUSPENDED", s: 120, c: "#f5f7fa" }]} /> : null}
  {t >= 40.4 && t < 42.55 ? <B k={pop(t, 40.5)} frame="#c0392b" lines={[{ t: "NO", s: 170, c: "#ff8a7a" }, { t: "REPRIEVE", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 42.55 ? <group position={[0, 7.35, -5.2]} scale={[pop(t, 42.65), pop(t, 42.65), 1]}><Sign p={[0, 0, 0]} s={[12.6, 2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 10.52, 18.6, 25.69, 33.48, 37.94, 43.86];
export const FbV86: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1a1e2a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#161c28" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1e1a24" trans="zoom">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1a1e2a">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#161c28">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#1c1620" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(200,180,140,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
