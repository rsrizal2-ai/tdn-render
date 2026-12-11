// FB #113 - "419-4. Trump Won't Sign." FB 18:00, premake 12 Dec 2026.
// Justice/process framing only. House 419-4 Dec 1, Senate unanimous;
// Trump Dec 10 called Epstein Files Transparency Act II "a lot of time
// wasted", "I wasn't his friend", reportedly signed 6 other bills since;
// 10 days excl. Sundays -> law anyway. Verified 12 Dec 2026
// (Mandatory 11 Dec; Morning Honey 10 Dec). 720x1280 30fps, 1210 frames.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor } from "../style/props";
import { Cam, Key } from "../style/extra";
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#141824", frame = "#e8a33a" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#fff4e0"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ t, at, until, frame, lines }: { t: number; at: number; until: number; frame: string; lines: { t: string; s?: number; c?: string }[] }) => {
  const k = at <= 0 ? 1 : seg(t, at, at + 0.55, Easing.out(Easing.back(1.7)));
  return k > 0.02 && t < until ? <group position={[0, 12.8, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} frame={frame} lines={lines} /></group> : null;
};
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.6, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: b, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 58 }];

const Capitol = ({ t }: { t: number }) => (<group position={[0, 0, -7.5]}>
  <Box p={[0, 1.0, 0]} s={[15, 2.0, 2.2]} color="#d8d2c2" line={1} />
  {[-6,-4,-2,0,2,4,6].map((x) => <Cyl key={x} p={[x, 4.6, 0.6]} rt={0.42} rb={0.42} h={5.4} color="#f2ead2" line={1} />)}
  <Box p={[0, 7.6, 0]} s={[15.4, 0.8, 2.4]} color="#c8c0aa" line={1} />
  <Box p={[0, 8.7, -0.3]} s={[7.5, 1.5, 2.0]} color="#e6dfca" line={1} />
  <Ball p={[0, 9.9, -0.3]} r={1.9} color="#f2ead2" s={[1.9, 0.75, 0.8]} />
  <Cyl p={[0, 11.5, -0.3]} rt={0.09} rb={0.09} h={1.4} color="#8c7048" line={0} />
  <Box p={[0.55, 12.05, -0.3]} s={[1.15, 0.62, 0.05]} color="#b03a3a" line={0} />
  <Box p={[-0.28, 12.05, -0.26]} s={[0.5, 0.62, 0.05]} color="#2a3a8c" line={0} />
  {[-5,-3,-1,1,3,5].map((x) => <Box key={x} p={[x, 3.4, 1.12]} s={[1.1, 2.6, 0.06]} color="#7ab8ff" line={0} />)}
</group>);
const Doc = ({ t, x = 3.6, y = 3.4 }: { t: number; x?: number; y?: number }) => {
  const bob = Math.sin(t * 2.0) * 0.12;
  return (<group position={[x, y + bob, -3.4]} rotation={[0, -0.18, Math.sin(t * 1.4) * 0.04]}>
    <Box p={[0, 0, 0]} s={[3.1, 4.3, 0.14]} color="#fff8e6" line={1} />
    {[1.55, 1.05, 0.55, 0.05, -0.45].map((yy, i) => <Box key={i} p={[0, yy, 0.09]} s={[2.4 - (i % 2) * 0.5, 0.16, 0.04]} color="#5a6478" line={0} />)}
    <Box p={[0, -1.35, 0.09]} s={[2.2, 0.1, 0.04]} color="#b03a3a" line={0} />
    <Sign p={[0, -1.85, 0.1]} s={[2.5, 0.55]} text="UNSIGNED" bg="#b03a3a" fg="#ffffff" size={120} frame="#7a1f1f" />
    <group position={[1.9, -0.9, 0.5]} rotation={[0, 0, -0.7]}>
      <Cyl p={[0, 0, 0]} rt={0.13} rb={0.17} h={2.6} color="#1c2a5a" line={1} />
      <Cyl p={[0, -1.55, 0]} rt={0.02} rb={0.14} h={0.55} color="#ffd36a" line={0} />
    </group>
  </group>);
};
const law1: Look = { skin: "#e8b08a", body: "#1c2a5a", outfit: "suit", shirt: "#ffffff", hair: "short", hairColor: "#3a2a18", shoe: "#1c1c22" };
const law2: Look = { skin: "#8a5a3b", body: "#5a1c2a", outfit: "suit", shirt: "#f2ead2", hair: "bob", hairColor: "#14100c", shoe: "#1c1c22" };
const Cast = ({ t, f, seed }: { t: number; f: number; seed: number }) => (<>
  <Lights warm="#ffe8c8" />
  <Floor kind="marble" a="#8a94a8" b="#6e7890" unit={2.8} w={58} d={48} />
  <Ball p={[-7.5, 11.5, -13]} r={1.3} color="#ffd36a" />
  {Array.from({ length: 10 }, (_, i) => <Ball key={i} p={[-9 + i * 2, 9.5 + (i % 3), -12]} r={0.55 + (i % 3) * 0.22} color="#dfe8f5" />)}
  <Capitol t={t} />
  <Doc t={t} />
  <Person p={[-4.6, 0, -2.8]} h={3.4} look={law1} f={f} pose={{ mood: "shock", arms: "point", lookX: 0.7 }} />
  <Person p={[-1.6, 0, -2.5]} h={3.2} look={law2} f={f} pose={{ mood: "grin", arms: "chest", lookX: 0.6 }} />
  {Array.from({ length: 8 }, (_, i) => <Box key={i} p={[-7.5 + i * 2.15, 0.35, -5.2]} s={[1.3, 0.7, 0.9]} color={i % 2 ? "#2a9ad8" : "#c8452c"} line={1} />)}
</>);
const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 5.62)} /><Cast t={t} f={f} seed={1} />
  <B t={t} at={0} until={2.8} frame="#ffd36a" lines={[{ t: "419-4", s: 150, c: "#ffd36a" }, { t: "HOUSE VOTE", s: 84, c: "#fff4e0" }]} />
  <B t={t} at={2.9} until={5.55} frame="#ff5a5a" lines={[{ t: "STILL NO", s: 104, c: "#fff4e0" }, { t: "SIGNATURE", s: 104, c: "#ff9a9a" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(5.62, 12.59)} /><Cast t={t} f={f} seed={2} />
  <B t={t} at={5.72} until={9.0} frame="#7ab8ff" lines={[{ t: "EPSTEIN FILES", s: 92, c: "#fff4e0" }, { t: "TRANSPARENCY ACT II", s: 62, c: "#8ae8ff" }]} />
  <B t={t} at={9.1} until={12.52} frame="#ff7a2a" lines={[{ t: "\u201CA LOT OF TIME", s: 84, c: "#ffb27a" }, { t: "WASTED\u201D - DEC 10", s: 84, c: "#fff4e0" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(12.59, 18.65)} /><Cast t={t} f={f} seed={3} />
  <B t={t} at={12.69} until={15.2} frame="#ffd36a" lines={[{ t: "\u201CI WASN'T", s: 104, c: "#fff4e0" }, { t: "HIS FRIEND\u201D", s: 104, c: "#ffd36a" }]} />
  <B t={t} at={15.3} until={18.58} frame="#2fd46a" lines={[{ t: "HOUSE DEC 1", s: 92, c: "#fff4e0" }, { t: "SENATE: UNANIMOUS", s: 72, c: "#8ae8a8" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(18.65, 22.76)} /><Cast t={t} f={f} seed={4} />
  <B t={t} at={18.75} until={22.69} frame="#ff5a5a" lines={[{ t: "ENOUGH TO", s: 104, c: "#fff4e0" }, { t: "OVERRIDE A VETO", s: 80, c: "#ff9a9a" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(22.76, 30.45)} /><Cast t={t} f={f} seed={5} />
  <B t={t} at={22.86} until={26.5} frame="#7ab8ff" lines={[{ t: "SURVIVORS CAN", s: 88, c: "#fff4e0" }, { t: "CHALLENGE IN COURT", s: 68, c: "#8ae8ff" }]} />
  <B t={t} at={26.6} until={30.38} frame="#ffd36a" lines={[{ t: "WITHHELD OR", s: 96, c: "#ffd36a" }, { t: "REDACTED RECORDS", s: 72, c: "#fff4e0" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(30.45, 38.6)} /><Cast t={t} f={f} seed={6} />
  <B t={t} at={30.55} until={34.2} frame="#ff7a2a" lines={[{ t: "6 OTHER BILLS", s: 96, c: "#ffb27a" }, { t: "SIGNED SINCE", s: 88, c: "#fff4e0" }]} />
  <B t={t} at={34.3} until={38.53} frame="#2fd46a" lines={[{ t: "10 DAYS:", s: 112, c: "#fff4e0" }, { t: "LAW ANYWAY", s: 104, c: "#8ae8a8" }]} />
</>);
const S7 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 38.75, 39.3, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(38.6, 40.32)} /><Cast t={t} f={f} seed={7} />
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#141824" fg="#ffd36a" size={130} frame="#e8a33a" /></group> : null}
  </>);
};

const CUTS = [0, 5.62, 12.59, 18.65, 22.76, 30.45, 38.6, 40.32];
export const FbV113: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#2a3a5e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#243254">{(c) => <S2 {...c} />}</Scene>
      <Scene trans="zoom" start={CUTS[2]} end={CUTS[3]} bg="#1e2a48">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#2a3a5e">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#243254">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#1e2a48">{(c) => <S6 {...c} />}</Scene>
      <Scene trans="zoom" start={CUTS[6]} end={CUTS[7]} bg="#2a3a5e">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,210,140,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
