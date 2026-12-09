// FB REEL #87 — "$300 Million for an Arch?"
// FB 14:00 slot, premake 10 Dec 2026. Trump administration plans to tap
// $300M from the TikTok DOJ settlement ($400M, August, children's
// privacy; $300M paid immediately to the Treasurer of the United
// States, money to an Interior Department account) for Washington
// projects incl. a 250-foot triumphal arch; Vance confirmed 7 Dec;
// Democrats call it illegal without Congress, administration says DOJ
// vetted it as legal; two federal judges blocked the arch.
// Verified 10 Dec 2026: AP + CNN (>=2 independent). Hook-first,
// payoff middle. 9:16 720x1280 30fps, 1239 frames (41.23 s).
// CUTS=[0,8.62,17.17,25.12,30.63,37.32,41.23]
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


const trump: Look = { skin: "#e8b98d", body: "#1a2a4a", outfit: "suit", shirt: "#f5f7fa", tie: "#c8102e", hair: "swept", hairColor: "#e8c85a", shoe: "#0c0c12" };
const vance: Look = { skin: "#d9a06a", body: "#2a2a3a", outfit: "suit", shirt: "#dfeaf4", tie: "#1a5ac8", hair: "short", hairColor: "#2a1a12", shoe: "#0c0c12" };
const critic: Look = { skin: "#a8764a", body: "#5a2a6a", outfit: "blazer", shirt: "#f5f7fa", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const judge: Look = { skin: "#c98f5f", body: "#14141c", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#c9c9c9", shoe: "#0c0c12" };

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

const Arch = ({ blocked = false }: { blocked?: boolean }) => (<group position={[0, 0, -7.2]} scale={[0.82, 0.82, 1]}>
  <Box p={[-3.4, 3.6, 0]} s={[1.9, 7.2, 1.4]} color="#e8e2d4" line={1} />
  <Box p={[3.4, 3.6, 0]} s={[1.9, 7.2, 1.4]} color="#e8e2d4" line={1} />
  <Box p={[0, 7.9, 0]} s={[8.8, 1.5, 1.5]} color="#f2ecdc" line={1} />
  <Box p={[0, 9.0, 0]} s={[5.4, 0.8, 1.3]} color="#d8cfae" line={1} />
  <Box p={[0, 9.9, 0]} s={[0.5, 1.4, 0.5]} color="#c9a227" line={1} />
  <Glow p={[0, 10.9, 0.4]} r={0.85} color="#ffd36a" o={0.85} />
  <Box p={[-3.4, 0.35, 0.4]} s={[2.5, 0.7, 2.0]} color="#c8bfa4" line={1} />
  <Box p={[3.4, 0.35, 0.4]} s={[2.5, 0.7, 2.0]} color="#c8bfa4" line={1} />
  {blocked ? <>
    <Box p={[0, 1.5, 1.6]} s={[8.6, 0.55, 0.3]} color="#c8102e" line={1} />
    <Box p={[0, 2.5, 1.6]} s={[8.6, 0.55, 0.3]} color="#f5f7fa" line={1} />
    <Box p={[-4.1, 1.5, 1.6]} s={[0.35, 3.0, 0.35]} color="#2a2a3a" line={1} />
    <Box p={[4.1, 1.5, 1.6]} s={[0.35, 3.0, 0.35]} color="#2a2a3a" line={1} />
  </> : null}
</group>);
const Columns = () => (<>
  {[-8.6, -6.9, 6.9, 8.6].map((x) => <Box key={x} p={[x, 3.4, -9.6]} s={[0.9, 6.8, 0.9]} color="#d8d2c2" line={1} />)}
  <Box p={[0, 0.07, -4.2]} s={[30, 0.14, 0.6]} color="#c9a227" line={0} />
  <Box p={[0, 0.07, -6.4]} s={[30, 0.14, 0.6]} color="#8a94a4" line={0} />
</>);
const Coins = ({ t }: { t: number }) => (<>
  {[-4.6, -2.2, 0.4, 2.8, 5.0].map((x, i) => {
    const y = 6.4 - ((t * 1.5 + i * 1.37) % 5.6);
    return <Box key={x} p={[x, y, -3.6]} s={[0.72, 0.72, 0.18]} color="#ffd36a" line={1} />;
  })}
</>);
const Money = ({ x = -3.95 }: { x?: number }) => (<group position={[x, 0, -2.4]}>
  <Box p={[0, 0.45, 0]} s={[1.9, 0.9, 1.2]} color="#2e7a3a" line={1} />
  <Box p={[0.15, 1.25, 0]} s={[1.7, 0.7, 1.1]} color="#3a9a4a" line={1} />
  <Box p={[-0.1, 1.9, 0]} s={[1.5, 0.6, 1.0]} color="#2e7a3a" line={1} />
</group>);
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 8.62)} impacts={[[0.2, 0.12], [2.8, 0.1], [5.8, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#d8dce2" b="#bcc2cc" unit={2.6} w={58} d={48} /><Columns /><Arch /><Coins t={t} />
  <Person p={[-2.45, 0, -0.9]} h={4.3} look={trump} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.5, 0, -0.9]} h={4.2} look={critic} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.5 }} />
  {t < 2.7 ? <B k={pop(t, 0.1)} frame="#c9a227" lines={[{ t: "$300 MILLION", s: 132, c: "#ffd36a" }, { t: "FOR AN ARCH?", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 2.7 && t < 5.7 ? <B k={pop(t, 2.8)} frame="#e01a36" lines={[{ t: "TIKTOK SETTLEMENT", s: 84, c: "#ff8a9a" }, { t: "MONEY", s: 132, c: "#f5f7fa" }]} /> : null}
  {t >= 5.7 ? <B k={pop(t, 5.8)} frame="#ffd36a" lines={[{ t: "250-FOOT", s: 132, c: "#ffd36a" }, { t: "TRIUMPHAL ARCH", s: 92, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(8.62, 17.17)} impacts={[[8.8, 0.09], [11.4, 0.1], [15.7, 0.1]]} /><Lights warm="#eaf4ff" />
  <Floor kind="tile" a="#d2d8e0" b="#b4bcc8" unit={2.6} w={58} d={48} /><Columns /><Arch />
  <Person p={[-2.45, 0, -0.9]} h={4.3} look={vance} f={f} pose={{ mood: "smile", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.5, 0, -0.9]} h={4.2} look={critic} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  <Money />
  {t < 11.3 ? <B k={pop(t, 8.8)} frame="#8ac8e8" lines={[{ t: "VANCE CONFIRMED", s: 92, c: "#a8d8f0" }, { t: "IT MONDAY", s: 116, c: "#f5f7fa" }]} /> : null}
  {t >= 11.3 && t < 15.6 ? <B k={pop(t, 11.4)} frame="#e01a36" lines={[{ t: "CHILDREN'S PRIVACY", s: 80, c: "#ff8a9a" }, { t: "LAWSUIT", s: 124, c: "#f5f7fa" }]} /> : null}
  {t >= 15.6 ? <B k={pop(t, 15.7)} frame="#ffd36a" lines={[{ t: "$400 MILLION", s: 124, c: "#ffd36a" }, { t: "SETTLEMENT", s: 116, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(17.17, 25.12)} impacts={[[17.4, 0.11], [20.4, 0.12], [23.5, 0.1]]} /><Lights warm="#fff2d8" />
  <Floor kind="tile" a="#dcd8ce" b="#c2bcac" unit={2.6} w={58} d={48} /><Columns /><Arch /><Coins t={t} />
  <Person p={[0, 0, -1.6]} h={4.5} look={trump} f={f} pose={{ mood: "grin", arms: "up", lookX: 0 }} />
  <Person p={[-2.85, 0, -0.9]} h={4.2} look={vance} f={f} pose={{ mood: "smile", arms: "up", lookX: 0.5 }} />
  <Person p={[2.85, 0, -0.9]} h={4.2} look={critic} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.5 }} />
  <Money x={-3.8} /><Money x={3.8} />
  {t < 20.3 ? <B k={pop(t, 17.4)} frame="#ffd36a" lines={[{ t: "$300 MILLION", s: 124, c: "#ffd36a" }, { t: "PAID AT ONCE", s: 108, c: "#f5f7fa" }]} /> : null}
  {t >= 20.3 && t < 23.4 ? <B k={pop(t, 20.4)} frame="#e01a36" lines={[{ t: "WIRE IT TO THE", s: 100, c: "#ff8a9a" }, { t: "TREASURER", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 23.4 ? <B k={pop(t, 23.5)} frame="#8ac8e8" lines={[{ t: "OF THE UNITED", s: 108, c: "#a8d8f0" }, { t: "STATES", s: 132, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(25.12, 30.63)} impacts={[[25.3, 0.12], [28.9, 0.11]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#d8dce2" b="#bcc2cc" unit={2.6} w={58} d={48} /><Columns /><Arch />
  <Glow p={[0, 6.2, -5]} r={1.2} color="#ffd36a" o={0.7} />
  <Person p={[-2.45, 0, -0.9]} h={4.3} look={trump} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0.5 }} />
  <Person p={[2.5, 0, -0.9]} h={4.2} look={critic} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.5 }} />
  <Money />
  {t < 28.8 ? <B k={pop(t, 25.3)} frame="#ffd36a" lines={[{ t: "INTERIOR DEPT", s: 108, c: "#ffd36a" }, { t: "ACCOUNT", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 28.8 ? <B k={pop(t, 28.9)} frame="#e01a36" lines={[{ t: "NO CONGRESS", s: 116, c: "#ff8a9a" }, { t: "APPROVAL", s: 124, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(30.63, 37.32)} impacts={[[30.8, 0.1], [32.7, 0.11], [34.4, 0.1]]} /><Lights warm="#eaf4ff" />
  <Floor kind="tile" a="#d2d8e0" b="#b4bcc8" unit={2.6} w={58} d={48} /><Columns /><Arch />
  <Person p={[-2.45, 0, -0.9]} h={4.3} look={trump} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.5, 0, -0.9]} h={4.2} look={critic} f={f} pose={{ mood: "angry", arms: "point", armK: 0.9, armR: [-0.9, 0.5], lookX: -0.5 }} />
  {t < 32.6 ? <B k={pop(t, 30.8)} frame="#ffd36a" lines={[{ t: "\"ENTITLED\"", s: 124, c: "#ffd36a" }, { t: "SAYS TRUMP", s: 108, c: "#f5f7fa" }]} /> : null}
  {t >= 32.6 && t < 34.3 ? <B k={pop(t, 32.7)} frame="#e01a36" lines={[{ t: "DEMOCRATS:", s: 112, c: "#ff8a9a" }, { t: "ILLEGAL", s: 136, c: "#f5f7fa" }]} /> : null}
  {t >= 34.3 ? <B k={pop(t, 34.4)} frame="#8ac8e8" lines={[{ t: "DOJ VETTED IT", s: 104, c: "#a8d8f0" }, { t: "AS LEGAL", s: 124, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(37.32, 41.23)} impacts={[[37.5, 0.12], [40.0, 0.08]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#dcd8ce" b="#c2bcac" unit={2.6} w={60} d={52} /><Columns /><Arch blocked /><Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
  <Person p={[-2.45, 0, -0.9]} h={4.3} look={judge} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.4 }} />
  <Person p={[2.5, 0, -0.9]} h={4.2} look={trump} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.4 }} />
  {t < 39.9 ? <B k={pop(t, 37.5)} frame="#e01a36" lines={[{ t: "TWO JUDGES", s: 120, c: "#ff8a9a" }, { t: "BLOCKED IT", s: 124, c: "#f5f7fa" }]} /> : null}
  {t >= 39.9 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 40.0), pop(t, 40.0), 1]}><Sign p={[0, 0, 0]} s={[12.6, 2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 8.62, 17.17, 25.12, 30.63, 37.32, 41.23];
export const FbV87: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1c1a14">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101c2c" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1a1610">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#201408" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#101c2c">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#181020" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(240,210,140,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
