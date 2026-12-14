// TDN #82 - "Down 17. Josh Allen Scored 5 Touchdowns"
// SHORT 04:00 slot, premake 15 Dec 2026 catch-up. YouTube + Instagram.
// Bills 40-37 Packers at Lambeau; Buffalo Bills official + Democrat and Chronicle 14 Dec 2026.
// Hook-first, payoff near end. 720x1280 30fps, 1946 frames.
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

const allen: Look = { skin: "#f0c8a8", body: "#00338d", outfit: "shirt", shirt: "#00338d", hair: "short", hairColor: "#3a2410", shoe: "#111111" };
const packer: Look = { skin: "#c98a5e", body: "#1b4332", outfit: "shirt", shirt: "#1b4332", hair: "short", hairColor: "#100a06", shoe: "#111111" };
const cook: Look = { skin: "#8a5a3a", body: "#c60c30", outfit: "shirt", shirt: "#00338d", hair: "short", hairColor: "#100a06", shoe: "#111111" };
const fan1: Look = { skin: "#c98a5e", body: "#e8e8e8", outfit: "shirt", shirt: "#00338d", hair: "short", hairColor: "#1b1b2a", shoe: "#111111" };
const fan2: Look = { skin: "#f0c8a8", body: "#ffb612", outfit: "shirt", shirt: "#1b4332", hair: "grey", hairColor: "#888888", shoe: "#111111" };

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
    return <Ball key={i} p={[x, y, -11.6]} r={0.34} color={["#00338d", "#e8e8e8", "#ffb612", "#1b4332"][i % 4]} />;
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


const Hero = ({ t, f, mood = "smile" }: { t: number; f: number; mood?: string }) => (<>
  <Person p={[-1.2, 0, -4.0]} h={5.4} look={allen} f={f} pose={{ mood: mood as any, arms: "up" }} />
  <Football p={[0.1, 6.1 + Math.sin(t*2)*0.15, -3.7]} t={t} />
  <Person p={[3.7, 0, -5.2]} h={4.2} look={packer} f={f} pose={{ mood: "shock", arms: "shrug", lookX: -0.8, hunch: 0.35 }} />
  <Person p={[-4.0, 0, -5.4]} h={4.0} look={cook} f={f} pose={{ mood: "smile", arms: "up", lookX: 0.7 }} />
</>);
const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 5.98)} /><Stadium t={t} night /><Hero t={t} f={f} />
  <B t={t} at={0} until={3.9} frame="#ffd36a" lines={[{ t: "DOWN 17", s: 150, c: "#ffd36a" }, { t: "JOSH ALLEN", s: 96, c: "#ffffff" }, { t: "5 TOUCHDOWNS", s: 78, c: "#ff9a9a" }]} />
  <B t={t} at={4.0} until={5.91} frame="#ff5a5a" lines={[{ t: "GREEN BAY COULD NOT", s: 74, c: "#ffffff" }, { t: "STOP THE COMEBACK", s: 78, c: "#ff9a9a" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(5.98, 11.77)} /><Stadium t={t} night /><Hero t={t} f={f} mood="worry" />
  <Sign p={[0, 8.9, -11.2]} s={[7.6, 1.0]} text="LAMBEAU FIELD" bg="#14261c" fg="#ffb612" size={130} frame="#ffb612" />
  <B t={t} at={6.08} until={8.8} frame="#ffb612" lines={[{ t: "SUNDAY NIGHT", s: 88, c: "#ffb612" }, { t: "AT LAMBEAU FIELD", s: 78, c: "#ffffff" }]} />
  <B t={t} at={8.9} until={11.70} frame="#ff5a5a" lines={[{ t: "BUFFALO TRAILED", s: 78, c: "#ffffff" }, { t: "30-13", s: 140, c: "#ff9a9a" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(11.77, 17.45)} /><Stadium t={t} night /><Hero t={t} f={f} mood="worry" />
  <B t={t} at={11.87} until={15.0} frame="#ffd36a" lines={[{ t: "NO 17-POINT HOME LEAD", s: 68, c: "#ffffff" }, { t: "BLOWN SINCE 2003", s: 84, c: "#ffd36a" }]} />
  <B t={t} at={15.1} until={17.38} frame="#ff5a5a" lines={[{ t: "BUFFALO LOOKED", s: 84, c: "#ffffff" }, { t: "FINISHED", s: 120, c: "#ff9a9a" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(17.45, 24.64)} /><Stadium t={t} night /><Hero t={t} f={f} />
  {[-4.8,-2.4,0,2.4,4.8].map((x,i)=><Football key={x} p={[x, 7.6+Math.sin(t*2+i)*0.2, -7.0]} t={t+i} />)}
  <B t={t} at={17.55} until={21.0} frame="#2fd46a" lines={[{ t: "TOUCHDOWNS ON", s: 80, c: "#ffffff" }, { t: "THE FINAL 5 DRIVES", s: 78, c: "#8ae8a8" }]} />
  <B t={t} at={21.1} until={24.57} frame="#ffd36a" lines={[{ t: "ONLY NFL TEAM IN 30 YEARS", s: 60, c: "#ffd36a" }, { t: "TO DO IT ON THE ROAD", s: 72, c: "#ffffff" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(24.64, 30.98)} /><Stadium t={t} night /><Hero t={t} f={f} />
  <B t={t} at={24.74} until={27.2} frame="#38b6d9" lines={[{ t: "ALLEN THREW", s: 88, c: "#ffffff" }, { t: "4 TD PASSES", s: 110, c: "#8ae8ff" }]} />
  <B t={t} at={27.3} until={30.91} frame="#ffd36a" lines={[{ t: "COOK - SHAKIR", s: 82, c: "#ffd36a" }, { t: "MOORE - SHAVERS", s: 82, c: "#ffffff" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(30.98, 36.13)} /><Stadium t={t} night />
  <Person p={[0, Math.abs(Math.sin(t*1.8))*0.5, -4.2]} h={5.3} look={cook} f={f} pose={{ mood: "smile", arms: "up" }} />
  <Football p={[1.1, 5.4, -3.8]} t={t} />
  <Person p={[-3.8, 0, -5.2]} h={4.2} look={allen} f={f} pose={{ mood: "smile", arms: "up", lookX: 0.7 }} />
  <Person p={[3.8, 0, -5.2]} h={4.2} look={packer} f={f} pose={{ mood: "shock", arms: "shrug", lookX: -0.7 }} />
  <B t={t} at={31.08} until={33.6} frame="#ffd36a" lines={[{ t: "JAMES COOK SCORED", s: 76, c: "#ffffff" }, { t: "12 STRAIGHT GAMES", s: 80, c: "#ffd36a" }]} />
  <B t={t} at={33.7} until={36.06} frame="#2fd46a" lines={[{ t: "TYING AN", s: 92, c: "#ffffff" }, { t: "NFL RECORD", s: 110, c: "#8ae8a8" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(36.13, 42.91)} /><Stadium t={t} night /><Hero t={t} f={f} />
  <B t={t} at={36.23} until={38.6} frame="#ff5a5a" lines={[{ t: "21 SECONDS LEFT", s: 88, c: "#ff9a9a" }, { t: "ALLEN RUNS IT IN", s: 80, c: "#ffffff" }]} />
  <B t={t} at={38.7} until={40.8} frame="#ffd36a" lines={[{ t: "1 YARD", s: 130, c: "#ffd36a" }, { t: "FOR THE WIN", s: 88, c: "#ffffff" }]} />
  <B t={t} at={40.9} until={42.84} frame="#2fd46a" lines={[{ t: "BUFFALO WINS", s: 84, c: "#ffffff" }, { t: "40-37", s: 150, c: "#8ae8a8" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(42.91, 49.94)} /><Stadium t={t} night /><Hero t={t} f={f} /><Trophy t={t} x={2.8} z={-7.0} s={0.85} />
  <B t={t} at={43.01} until={46.4} frame="#38b6d9" lines={[{ t: "HIS 99TH", s: 120, c: "#8ae8ff" }, { t: "REGULAR-SEASON WIN", s: 70, c: "#ffffff" }]} />
  <B t={t} at={46.5} until={49.87} frame="#ffd36a" lines={[{ t: "MOST IN A QB'S FIRST 9 SEASONS", s: 52, c: "#ffd36a" }, { t: "PASSING RUSSELL WILSON", s: 64, c: "#ffffff" }]} />
</>);
const S9 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(49.94, 58.41)} /><Stadium t={t} night /><Hero t={t} f={f} /><Trophy t={t} x={0} z={-7.4} s={1.0} />
  <B t={t} at={50.04} until={52.4} frame="#ffd36a" lines={[{ t: "AND HERE IS", s: 92, c: "#ffffff" }, { t: "THE PAYOFF:", s: 110, c: "#ffd36a" }]} />
  <B t={t} at={52.5} until={55.4} frame="#2fd46a" lines={[{ t: "240", s: 160, c: "#8ae8a8" }, { t: "TOUCHDOWN PASSES", s: 74, c: "#ffffff" }]} />
  <B t={t} at={55.5} until={58.34} frame="#ff5a5a" lines={[{ t: "BREAKING JIM KELLY'S", s: 70, c: "#ffffff" }, { t: "FRANCHISE RECORD: 237", s: 66, c: "#ff9a9a" }]} />
</>);
const S10 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 63.55, 64.05, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(58.41, 64.88)} /><Stadium t={t} night /><Hero t={t} f={f} />
    {Array.from({ length: 20 }, (_, i) => <Box key={i} p={[-7 + (i * 1.37) % 14, 9.5 - ((t * 2.2 + i * 1.3) % 7), -6 - (i % 3)]} s={[0.28, 0.16, 0.06]} color={["#00338d", "#ffd36a", "#ffffff", "#c60c30"][i % 4]} line={0} rot={[0, 0, t * 3 + i]} />)}
    <B t={t} at={58.51} until={61.2} frame="#ffd36a" lines={[{ t: "DOWN 17 AT LAMBEAU", s: 74, c: "#ffd36a" }, { t: "5 TOUCHDOWNS LATER", s: 74, c: "#ffffff" }]} />
    <B t={t} at={61.3} until={63.45} frame="#38b6d9" lines={[{ t: "JOSH ALLEN OWNED", s: 76, c: "#ffffff" }, { t: "THE NIGHT - AND THE RECORD BOOK", s: 50, c: "#8ae8ff" }]} />
    {brandK > 0.02 ? <group position={[0, 8.6, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#141a33" fg="#ffd36a" size={130} frame="#00338d" /></group> : null}
  </>);
};
const CUTS = [0, 5.98, 11.77, 17.45, 24.64, 30.98, 36.13, 42.91, 49.94, 58.41, 64.88];
export const TdnV82: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#141a33">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#141a33" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#141a33">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#141a33" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#141a33">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#141a33" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#141a33" trans="flash">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#141a33">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#141a33" trans="zoom">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#141a33">{(c) => <S10 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,120,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
