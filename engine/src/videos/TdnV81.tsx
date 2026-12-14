// TDN #81 — "96.35%! Jeremiah Smith Broke Burrow's Heisman Record"
// SHORT 22:00 slot, premake 14 Dec 2026. YouTube ONLY.
// Ohio State receiver Jeremiah Smith won the 2026 Heisman on 96.35%
// of ballots (897/931), breaking Joe Burrow's 95.47% (2019).
// Sports Illustrated + USA TODAY 12 Dec 2026, verified 14 Dec.
// Hook-first, payoff near end. 720x1280 30fps, 2257 frames.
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#1a0a12", frame = "#38b6d9" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#eaf7ff"; c.font = `900 ${s}px Inter, Arial`; const tw = c.measureText(l.t).width; const fs = tw > W - 56 ? Math.floor(s * (W - 56) / tw) : s; c.font = `900 ${fs}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ t, at, until, frame, lines }: { t: number; at: number; until: number; frame: string; lines: { t: string; s?: number; c?: string }[] }) => {
  const k = at <= 0 ? 1 : seg(t, at, at + 0.55, Easing.out(Easing.back(1.7)));
  return k > 0.02 && t < until ? <group position={[0, 12.4, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} frame={frame} lines={lines} /></group> : null;
};
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.9, 11.4], look: [0, 5.0, -6], fov: 60 }, { t: b, pos: [0, 4.7, 10.3], look: [0, 5.0, -6], fov: 58 }];

const smith: Look = { skin: "#8a5a3a", body: "#bb0000", outfit: "shirt", shirt: "#bb0000", hair: "short", hairColor: "#100a06", shoe: "#111111" };
const burrow: Look = { skin: "#f0c8a8", body: "#461d7c", outfit: "shirt", shirt: "#461d7c", hair: "short", hairColor: "#3a2410", shoe: "#111111" };
const dampier: Look = { skin: "#8a5a3a", body: "#cc0000", outfit: "shirt", shirt: "#222222", hair: "short", hairColor: "#100a06", shoe: "#111111" };
const fan1: Look = { skin: "#c98a5e", body: "#e8e8e8", outfit: "shirt", shirt: "#bb0000", hair: "short", hairColor: "#1b1b2a", shoe: "#111111" };
const fan2: Look = { skin: "#f0c8a8", body: "#666666", outfit: "shirt", shirt: "#e8e8e8", hair: "grey", hairColor: "#888888", shoe: "#111111" };

const Stadium = ({ t, night = false }: { t: number; night?: boolean }) => (<>
  <Lights warm={night ? "#ffe8c8" : "#fff2d8"} />
  <Box p={[0, 7.5, -15]} s={[34, 15, 0.4]} color={night ? "#141a33" : "#7ec8e8"} line={0} />
  {[-9.5, 9.5].map((x) => <group key={x} position={[x, 0, -13]}>
    <Cyl p={[0, 6.5, 0]} rt={0.14} h={13} color="#888888" line={0} />
    <Box p={[0, 13.2, 0]} s={[3.2, 1.5, 0.3]} color="#222222" line={1} />
    {[-1.1, 0, 1.1].map((lx) => <Ball key={lx} p={[lx, 13.2, 0.3]} r={0.34} color="#fff6c8" />)}
  </group>)}
  <Box p={[0, 3.6, -12.6]} s={[30, 5.4, 1.6]} color="#5a5a66" line={1} />
  {Array.from({ length: 44 }, (_, i) => {
    const x = -13 + (i % 22) * 1.24, y = 2.6 + Math.floor(i / 22) * 1.7 + Math.abs(Math.sin(t * 3 + i * 1.7)) * 0.22;
    return <Ball key={i} p={[x, y, -11.6]} r={0.34} color={["#bb0000", "#e8e8e8", "#ffd36a", "#38b6d9"][i % 4]} />;
  })}
  <Floor kind="tile" a="#1e7a3a" b="#176331" unit={2.4} w={60} d={48} />
  {[-7.5, -2.5, 2.5, 7.5].map((x) => <Box key={x} p={[x, 0.06, -4]} s={[0.28, 0.08, 15]} color="#ffffff" line={0} />)}
  <group position={[0, 0, -10.8]}>
    <Cyl p={[0, 2.6, 0]} rt={0.13} h={5.2} color="#ffd36a" line={0} />
    <Box p={[0, 5.2, 0]} s={[4.4, 0.22, 0.22]} color="#ffd36a" line={0} />
    {[-2.1, 2.1].map((x) => <Cyl key={x} p={[x, 6.6, 0]} rt={0.11} h={3} color="#ffd36a" line={0} />)}
  </group>
</>);

const Trophy = ({ t, x = 0, z = -5.4, s = 1 }: { t: number; x?: number; z?: number; s?: number }) => (
  <group position={[x, Math.sin(t * 2) * 0.08, z]} scale={[s, s, s]}>
    <Box p={[0, 0.55, 0]} s={[2.6, 1.1, 1.7]} color="#3a2410" line={1} />
    <Cyl p={[0, 1.6, 0]} rt={0.34} h={1.0} color="#c9971c" line={1} />
    <Cyl p={[0, 3.1, 0]} rt={1.25} h={2.1} color="#ffd36a" line={1} />
    <Ball p={[0, 4.55, 0]} r={0.62} color="#ffe8a0" s={[1.6, 0.55, 1]} />
    {[-1.55, 1.55].map((hx) => <Ball key={hx} p={[hx, 3.4, 0]} r={0.55} color="#c9971c" s={[0.45, 1.15, 0.45]} />)}
    <Ball p={[0, 3.2, 1.18]} r={0.42} color="#7a4a22" s={[1.35, 0.8, 0.5]} />
  </group>
);

const Football = ({ p, t }: { p: V3; t: number }) => (
  <group position={p} rotation={[0, 0, Math.sin(t * 3) * 0.3]}>
    <Ball p={[0, 0, 0]} r={0.52} color="#7a4a22" s={[1.5, 0.85, 0.85]} />
    <Box p={[0, 0, 0.42]} s={[0.7, 0.1, 0.08]} color="#ffffff" line={0} />
  </group>
);

const Catch = ({ t, f }: Ctx) => {
  const jump = Math.abs(Math.sin(t * 1.6)) * 1.1;
  return (<>
    <Person p={[0, jump, -4.2]} h={5.0} look={smith} f={f} pose={{ mood: "smile", arms: "up", lookX: 0 }} />
    <Football p={[0.9, 5.9 + jump, -3.8]} t={t} />
    <Person p={[-3.9, 0, -5.2]} h={4.2} look={fan1} f={f} pose={{ mood: "shock", arms: "up", lookX: 0.7 }} />
    <Person p={[3.9, 0, -5.2]} h={4.2} look={fan2} f={f} pose={{ mood: "smile", arms: "up", lookX: -0.7 }} />
  </>);
};

const Ballots = ({ t, f, red = 9 }: { t: number; f: number; red?: number }) => (<>
  {Array.from({ length: 10 }, (_, i) => {
    const x = -4.8 + (i % 5) * 2.4, y = 1.4 + Math.floor(i / 5) * 2.6 + Math.sin(t * 2.4 + i) * 0.08;
    return <group key={i} position={[x, y, -6.4]}>
      <Box p={[0, 0, 0]} s={[1.9, 2.3, 0.18]} color={i < red ? "#ffffff" : "#444455"} line={1} />
      {i < red ? <><Box p={[0, 0.55, 0.16]} s={[1.3, 0.28, 0.08]} color="#bb0000" line={0} /><Box p={[0, -0.25, 0.16]} s={[0.9, 0.2, 0.08]} color="#222222" line={0} rot={[0, 0, 0.6]} /><Box p={[0.25, -0.35, 0.16]} s={[0.7, 0.2, 0.08]} color="#222222" line={0} rot={[0, 0, -0.7]} /></> : null}
    </group>;
  })}
  <Person p={[0, 0, -3.4]} h={4.6} look={smith} f={f} pose={{ mood: "smile", arms: "up" }} />
</>);

const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 7.66)} /><Stadium t={t} night /><Trophy t={t} x={3.4} z={-5.6} />
  <Person p={[-1.2, 0, -4.0]} h={5.4} look={smith} f={f} pose={{ mood: "smile", arms: "up" }} />
  <Football p={[-0.2, 6.2, -3.6]} t={t} />
  <Person p={[-4.3, 0, -5.4]} h={4.0} look={burrow} f={f} pose={{ mood: "shock", arms: "shrug", lookX: 0.8, hunch: 0.35 }} />
  <B t={t} at={0} until={4.6} frame="#ffd36a" lines={[{ t: "96.35%", s: 150, c: "#ffd36a" }, { t: "JEREMIAH SMITH", s: 88, c: "#ffffff" }, { t: "BROKE BURROW'S RECORD", s: 62, c: "#ff9a9a" }]} />
  <B t={t} at={4.7} until={7.59} frame="#ff5a5a" lines={[{ t: "AND HIS TEAM DID NOT", s: 72, c: "#ffffff" }, { t: "EVEN MAKE THE PLAYOFFS", s: 66, c: "#ff9a9a" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(7.66, 14.48)} /><Stadium t={t} night />
  <Box p={[0, 0.5, -5.0]} s={[9, 1.0, 3.4]} color="#22222e" line={1} />
  <Person p={[-1.6, 1.0, -4.6]} h={5.0} look={smith} f={f} pose={{ mood: "smile", arms: "up" }} />
  <Trophy t={t} x={2.2} z={-4.8} s={0.95} />
  <Sign p={[0, 8.9, -11.2]} s={[7.6, 1.0]} text="NEW YORK" bg="#141a33" fg="#ffd36a" size={140} frame="#ffd36a" />
  <B t={t} at={7.76} until={11.2} frame="#ffd36a" lines={[{ t: "SATURDAY NIGHT, NEW YORK", s: 64, c: "#ffd36a" }, { t: "2026 HEISMAN TROPHY", s: 80, c: "#ffffff" }]} />
  <B t={t} at={11.3} until={14.41} frame="#ff5a5a" lines={[{ t: "THE BROADEST SUPPORT", s: 72, c: "#ffffff" }, { t: "IN THE AWARD'S HISTORY", s: 68, c: "#ff9a9a" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(14.48, 23.22)} /><Stadium t={t} />
  <Person p={[-3.2, 0, -4.4]} h={5.2} look={smith} f={f} pose={{ mood: "smile", arms: "up", lookX: 0.6 }} />
  <Trophy t={t} x={0} z={-6.2} s={0.9} />
  <Person p={[3.6, 0, -4.8]} h={4.6} look={dampier} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.7, hunch: 0.4 }} />
  <B t={t} at={14.58} until={18.6} frame="#ffd36a" lines={[{ t: "BEAT DEVON DAMPIER", s: 76, c: "#ffffff" }, { t: "BY 497 POINTS", s: 96, c: "#ffd36a" }]} />
  <B t={t} at={18.7} until={23.15} frame="#2fd46a" lines={[{ t: "618 FIRST-PLACE VOTES", s: 70, c: "#8ae8a8" }, { t: "2,341 POINTS", s: 104, c: "#ffffff" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(23.22, 32.85)} /><Stadium t={t} /><Catch t={t} f={f} />
  <B t={t} at={23.32} until={26.3} frame="#ffd36a" lines={[{ t: "IMPOSSIBLE TO IGNORE:", s: 72, c: "#ffffff" }, { t: "94 CATCHES", s: 110, c: "#ffd36a" }]} />
  <B t={t} at={26.4} until={29.9} frame="#2fd46a" lines={[{ t: "NATION-LEADING", s: 84, c: "#8ae8a8" }, { t: "1,572 RECEIVING YARDS", s: 70, c: "#ffffff" }]} />
  <B t={t} at={30.0} until={32.78} frame="#ff5a5a" lines={[{ t: "BIG TEN RECORD", s: 88, c: "#ff9a9a" }, { t: "20 TOUCHDOWN CATCHES", s: 70, c: "#ffffff" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(32.85, 39.17)} /><Stadium t={t} /><Catch t={t} f={f} />
  <B t={t} at={32.95} until={35.9} frame="#ffd36a" lines={[{ t: "SCORED IN 9 STRAIGHT GAMES", s: 60, c: "#ffd36a" }, { t: "A SCHOOL RECORD", s: 88, c: "#ffffff" }]} />
  <B t={t} at={36.0} until={39.10} frame="#ff5a5a" lines={[{ t: "3 TOUCHDOWNS", s: 100, c: "#ff9a9a" }, { t: "45-0 ROUT OF MICHIGAN", s: 72, c: "#ffffff" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(39.17, 44.85)} /><Stadium t={t} night />
  <Person p={[0, 0, -4.2]} h={5.0} look={smith} f={f} pose={{ mood: "worry", arms: "shrug", hunch: 0.3 }} />
  <Box p={[4.2, 3.2, -7.0]} s={[3.4, 6.4, 0.4]} color="#333340" line={1} />
  <Sign p={[4.2, 5.4, -6.7]} s={[3.0, 1.6]} text="PLAYOFF" bg="#14141c" fg="#777788" size={110} frame="#555566" />
  <Box p={[4.2, 3.4, -6.6]} s={[3.6, 0.35, 0.15]} color="#e23b3b" line={0} rot={[0, 0, 0.7]} />
  <Box p={[4.2, 3.4, -6.6]} s={[3.6, 0.35, 0.15]} color="#e23b3b" line={0} rot={[0, 0, -0.7]} />
  <B t={t} at={39.27} until={42.2} frame="#ff5a5a" lines={[{ t: "YET OHIO STATE", s: 84, c: "#ffffff" }, { t: "FINISHED JUST 8-4", s: 84, c: "#ff9a9a" }]} />
  <B t={t} at={42.3} until={44.78} frame="#ffd36a" lines={[{ t: "MISSED THE PLAYOFF", s: 80, c: "#ffd36a" }, { t: "NO BOWL GAME EITHER", s: 76, c: "#ffffff" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(44.85, 50.0)} /><Stadium t={t} night />
  <Person p={[-2.6, 0, -4.4]} h={5.2} look={smith} f={f} pose={{ mood: "smile", arms: "up" }} />
  <Trophy t={t} x={2.4} z={-5.2} />
  <B t={t} at={44.95} until={47.7} frame="#ffd36a" lines={[{ t: "ONLY THE 6TH FULL-TIME", s: 70, c: "#ffd36a" }, { t: "RECEIVER TO WIN", s: 92, c: "#ffffff" }]} />
  <B t={t} at={47.8} until={49.93} frame="#38b6d9" lines={[{ t: "FIRST SINCE DEVONTA SMITH", s: 62, c: "#8ae8ff" }, { t: "IN 2020", s: 110, c: "#ffffff" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(50.0, 56.77)} /><Stadium t={t} night />
  {[-5.6, -3.4, 3.4, 5.6].map((x, i) => <Trophy key={x} t={t + i} x={x} z={-7.2} s={0.72} />)}
  <Person p={[0, 0, -4.0]} h={5.2} look={smith} f={f} pose={{ mood: "smile", arms: "up" }} />
  <Trophy t={t} x={0} z={-6.6} s={1.05} />
  <B t={t} at={50.1} until={53.2} frame="#ff5a5a" lines={[{ t: "OHIO STATE'S FIRST WINNER", s: 62, c: "#ff9a9a" }, { t: "SINCE 2006", s: 110, c: "#ffffff" }]} />
  <B t={t} at={53.3} until={56.70} frame="#ffd36a" lines={[{ t: "8 TROPHIES", s: 120, c: "#ffd36a" }, { t: "TYING USC FOR MOST ALL TIME", s: 56, c: "#ffffff" }]} />
</>);
const S9 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(56.77, 61.02)} /><Stadium t={t} night /><Ballots t={t} f={f} red={9} />
  <B t={t} at={56.87} until={58.6} frame="#ffd36a" lines={[{ t: "AND HERE IS", s: 92, c: "#ffffff" }, { t: "THE PAYOFF:", s: 110, c: "#ffd36a" }]} />
  <B t={t} at={58.7} until={60.95} frame="#ff5a5a" lines={[{ t: "ONLY 34 VOTERS", s: 100, c: "#ff9a9a" }, { t: "LEFT HIM OFF THEIR BALLOT", s: 60, c: "#ffffff" }]} />
</>);
const S10 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(61.02, 69.18)} /><Stadium t={t} night /><Ballots t={t} f={f} red={10} />
  <B t={t} at={61.12} until={65.0} frame="#2fd46a" lines={[{ t: "897 OF 931 BALLOTS", s: 82, c: "#8ae8a8" }, { t: "96.35%", s: 140, c: "#ffffff" }]} />
  <B t={t} at={65.1} until={69.11} frame="#ff5a5a" lines={[{ t: "SHATTERING BURROW'S", s: 74, c: "#ffffff" }, { t: "95.47% MARK FROM 2019", s: 68, c: "#ff9a9a" }]} />
</>);
const S11 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 74.35, 74.85, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(69.18, 75.23)} /><Stadium t={t} night />
    <Person p={[-1.6, 0, -4.2]} h={5.4} look={smith} f={f} pose={{ mood: "smile", arms: "up" }} />
    <Trophy t={t} x={2.6} z={-5.0} s={1.1} />
    {Array.from({ length: 20 }, (_, i) => <Box key={i} p={[-7 + (i * 1.37) % 14, 9.5 - ((t * 2.2 + i * 1.3) % 7), -6 - (i % 3)]} s={[0.28, 0.16, 0.06]} color={["#bb0000", "#ffd36a", "#ffffff", "#38b6d9"][i % 4]} line={0} rot={[0, 0, t * 3 + i]} />)}
    <B t={t} at={69.28} until={74.25} frame="#ffd36a" lines={[{ t: "FIRST FROM A 4-LOSS TEAM", s: 66, c: "#ffd36a" }, { t: "SINCE STEVE OWENS, 1969", s: 68, c: "#ffffff" }]} />
    {brandK > 0.02 ? <group position={[0, 8.6, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#141a33" fg="#ffd36a" size={130} frame="#bb0000" /></group> : null}
  </>);
};
const CUTS = [0, 7.66, 14.48, 23.22, 32.85, 39.17, 44.85, 50.0, 56.77, 61.02, 69.18, 75.23];
export const TdnV81: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#141a33">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#141a33" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#7ec8e8">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#7ec8e8" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#7ec8e8">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#141a33" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#141a33">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#141a33" trans="flash">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#141a33">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#141a33" trans="zoom">{(c) => <S10 {...c} />}</Scene>
      <Scene start={CUTS[10]} end={CUTS[11]} bg="#141a33">{(c) => <S11 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,120,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
