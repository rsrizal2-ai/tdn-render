// TDN #90 — "2:45 Left. Jokic Kicked Morant. Both Ejected."
// SHORT 04:00 batch 17 Dec 2026. YouTube + Instagram.
// AP via TSN + Bleacher Report + SI + USA Today, Dec 15-16 2026. Intent of kick unproven.
// Hook-first, payoff near end. 720x1280 30fps, 1925 frames.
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#120a1a", frame = "#e23b3b" }) => (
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



const messi: Look = { skin: "#f0c8a0", body: "#f5a9c8", outfit: "shirt", shirt: "#f5a9c8", hair: "short", hairColor: "#3a2415", shoe: "#111111" };
const rival: Look = { skin: "#d9a878", body: "#ffd36a", outfit: "shirt", shirt: "#ffd36a", hair: "short", hairColor: "#100a06", shoe: "#222222" };
const fan: Look = { skin: "#fbe3c8", body: "#38b6d9", outfit: "shirt", shirt: "#38b6d9", hair: "bob", hairColor: "#1b1b2a", shoe: "#ffffff" };

const jokic: Look = { skin: "#f0c8a0", body: "#1d428a", outfit: "shirt", shirt: "#1d428a", hair: "short", hairColor: "#2a1a0e", shoe: "#ffc72c" };
const morant: Look = { skin: "#7a4a2a", body: "#e03a3a", outfit: "shirt", shirt: "#111111", hair: "short", hairColor: "#0a0a0a", shoe: "#e03a3a" };
const ref: Look = { skin: "#fbe3c8", body: "#e8e8e8", outfit: "shirt", shirt: "#e8e8e8", hair: "short", hairColor: "#222222", shoe: "#111111" };
const fan: Look = { skin: "#d9a878", body: "#38b6d9", outfit: "shirt", shirt: "#38b6d9", hair: "bob", hairColor: "#1b1b2a", shoe: "#ffffff" };

const Court = ({ t }: { t: number }) => (<>
  <Lights warm="#ffe8d0" />
  <Box p={[0, 7.5, -15]} s={[34, 15, 0.4]} color="#0a1024" line={0} />
  {[-9.5, 9.5].map((x) => <group key={x} position={[x, 0, -13]}>
    <Cyl p={[0, 6.5, 0]} rt={0.14} h={13} color="#888888" line={0} />
    <Box p={[0, 13.2, 0]} s={[3.2, 1.5, 0.3]} color="#222222" line={1} />
    {[-1.1, 0, 1.1].map((lx) => <Ball key={lx} p={[lx, 13.2, 0.3]} r={0.34} color="#fff6c8" />)}
  </group>)}
  <Box p={[0, 3.6, -12.6]} s={[30, 5.4, 1.6]} color="#141c3a" line={1} />
  {Array.from({ length: 44 }, (_, i) => {
    const x = -13 + (i % 22) * 1.24, y = 2.6 + Math.floor(i / 22) * 1.7 + Math.abs(Math.sin(t * 3.4 + i * 1.7)) * 0.24;
    return <Ball key={i} p={[x, y, -11.6]} r={0.34} color={["#e03a3a", "#e8e8e8", "#ffc72c", "#1d428a"][i % 4]} />;
  })}
  {/* hoop */}
  <Cyl p={[5.6, 3.4, -8.6]} rt={0.16} h={6.8} color="#444444" line={0} />
  <Box p={[5.0, 6.6, -8.6]} s={[2.2, 1.5, 0.14]} color="#eaf7ff" line={1} />
  <Box p={[4.55, 5.95, -8.2]} s={[1.15, 0.14, 1.15]} color="#e06a1a" line={0} />
  {[5.5, 5.15, 4.8].map((y) => <Box key={y} p={[4.55, y, -8.2]} s={[0.85, 0.05, 0.85]} color="#ffffff" line={0} />)}
  <Sign p={[-2.2, 9.4, -12.4]} s={[9.6, 1.0]} text="PORTLAND" bg="#0a1024" fg="#ff8a8a" size={130} frame="#e03a3a" />
  <Floor kind="tile" a="#c98a4a" b="#b87a3e" unit={2.4} w={60} d={48} />
  <Box p={[0, 0.06, -3.2]} s={[15, 0.1, 0.22]} color="#ffffff" line={0} />
  <Box p={[0, 0.06, -8.8]} s={[15, 0.1, 0.22]} color="#e03a3a" line={0} />
  {[-7.5, 0, 7.5].map((x) => <Box key={x} p={[x, 0.06, -6.0]} s={[0.22, 0.1, 5.8]} color="#ffffff" line={0} />)}
  <Box p={[0, 0.07, -6.0]} s={[4.6, 0.1, 0.22]} color="#1d428a" line={0} />
</>);

const Bball = ({ t, x = 0, y }: { t: number; x?: number; y?: number }) => (
  <group position={[x + Math.sin(t * 2.8) * 0.7, (y ?? 0.55) + Math.abs(Math.sin(t * 2.8)) * 1.0, -4.4]} rotation={[0, 0, Math.sin(t * 2.8) * 0.9]}>
    <Ball p={[0, 0, 0]} r={0.55} color="#e06a1a" />
    <Box p={[0, 0, 0.5]} s={[1.05, 0.09, 0.09]} color="#3a1c08" line={0} />
    <Box p={[0, 0, 0.5]} s={[0.09, 1.05, 0.09]} color="#3a1c08" line={0} />
  </group>
);

const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 5.82)} /><Court t={t} /><Bball t={t} x={3.6} />
  <Person p={[-2.6, 0, -4.4]} h={5.8} look={jokic} f={f} pose={{ mood: "angry", arms: "point", lookX: 0.7 }} />
  <Person p={[2.6, 0, -4.4]} h={5.2} look={morant} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.7 }} />
  <B t={t} at={0} until={3.1} frame="#ffc72c" lines={[{ t: "JOKIC KICKED HIM.", s: 118, c: "#ffc72c" }, { t: "BOTH EJECTED.", s: 118, c: "#ffffff" }]} />
  <B t={t} at={3.2} until={5.75} frame="#e03a3a" lines={[{ t: "2 SUPERSTARS", s: 110, c: "#ff8a8a" }, { t: "THROWN OUT", s: 110, c: "#ffffff" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(5.82, 13.63)} /><Court t={t} /><Bball t={t} x={-3.8} />
  <Person p={[-2.4, 0, -4.4]} h={5.8} look={jokic} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.6 }} />
  <Person p={[2.6, 0, -4.6]} h={5.2} look={morant} f={f} pose={{ mood: "angry", arms: "point", lookX: -0.6 }} />
  <B t={t} at={5.92} until={9.3} frame="#e03a3a" lines={[{ t: "TUESDAY IN PORTLAND", s: 72, c: "#ffffff" }, { t: "DENVER 120-111", s: 104, c: "#ffc72c" }]} />
  <B t={t} at={9.4} until={13.56} frame="#ffc72c" lines={[{ t: "2:45 LEFT", s: 140, c: "#ffc72c" }, { t: "ON THE CLOCK", s: 80, c: "#ffffff" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(13.63, 20.7)} /><Court t={t} />
  <Person p={[-1.6, 0, -4.4]} h={5.8} look={jokic} f={f} pose={{ mood: "shock", arms: "up", hunch: 0.5, lookX: 0.6 }} />
  <Person p={[2.8, 0, -4.6]} h={5.2} look={morant} f={f} pose={{ mood: "angry", arms: "point", lookX: -0.7 }} />
  <B t={t} at={13.73} until={17.0} frame="#e03a3a" lines={[{ t: "REPORTEDLY SHOVED", s: 80, c: "#ff8a8a" }, { t: "IN THE BACK", s: 96, c: "#ffffff" }]} />
  <B t={t} at={17.1} until={20.63} frame="#ffc72c" lines={[{ t: "HE FELL. LEG SWUNG BACK.", s: 64, c: "#ffffff" }, { t: "BELOW THE WAIST", s: 92, c: "#ffc72c" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(20.7, 25.8)} /><Court t={t} />
  <Person p={[-2.8, 0, -4.6]} h={5.2} look={fan} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.7 }} />
  <Person p={[2.4, 0, -4.4]} h={5.4} look={ref} f={f} pose={{ mood: "deadpan", arms: "point", lookX: -0.6 }} />
  <B t={t} at={20.8} until={23.0} frame="#38b6d9" lines={[{ t: "INTENTIONAL?", s: 124, c: "#8ae8ff" }, { t: "NOBODY CAN PROVE IT", s: 68, c: "#ffffff" }]} />
  <B t={t} at={23.1} until={25.73} frame="#e03a3a" lines={[{ t: "THE KICK COULD NOT", s: 76, c: "#ffffff" }, { t: "EVEN BE REVIEWED", s: 84, c: "#ff8a8a" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(25.8, 34.08)} /><Court t={t} /><Bball t={t} x={4.0} />
  <Person p={[-1.8, 0, -4.4]} h={5.8} look={jokic} f={f} pose={{ mood: "angry", arms: "up", lookX: 0.7 }} />
  <Person p={[1.9, 0, -4.4]} h={5.2} look={morant} f={f} pose={{ mood: "angry", arms: "point", lookX: -0.7 }} />
  <Person p={[4.2, 0, -5.2]} h={5.0} look={ref} f={f} pose={{ mood: "shock", arms: "up", lookX: -0.6 }} />
  <B t={t} at={25.9} until={29.0} frame="#ffc72c" lines={[{ t: "INBOUND NEAR THE BENCH", s: 66, c: "#ffffff" }, { t: "THEY TANGLED AGAIN", s: 76, c: "#ffc72c" }]} />
  <B t={t} at={29.1} until={32.2} frame="#e03a3a" lines={[{ t: "REPORTEDLY SLAPPED", s: 80, c: "#ff8a8a" }, { t: "AT JOKIC'S FACE", s: 88, c: "#ffffff" }]} />
  <B t={t} at={32.3} until={34.01} frame="#38b6d9" lines={[{ t: "TEAMMATES + COACHES", s: 72, c: "#8ae8ff" }, { t: "RUSHED IN", s: 100, c: "#ffffff" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(34.08, 37.38)} /><Court t={t} />
  <Person p={[0, 0, -4.4]} h={5.6} look={ref} f={f} pose={{ mood: "angry", arms: "point" }} />
  <Person p={[-3.4, 0, -4.8]} h={5.8} look={jokic} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.6 }} />
  <Person p={[3.4, 0, -4.8]} h={5.2} look={morant} f={f} pose={{ mood: "angry", arms: "down", lookX: -0.6 }} />
  <B t={t} at={34.18} until={37.31} frame="#e03a3a" lines={[{ t: "TECHNICAL FOULS", s: 88, c: "#ffffff" }, { t: "BOTH EJECTED", s: 112, c: "#ff8a8a" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(37.38, 43.05)} /><Court t={t} /><Bball t={t} x={3.8} y={1.6} />
  <Person p={[-2.6, 0, -4.4]} h={5.8} look={jokic} f={f} pose={{ mood: "deadpan", arms: "point", lookX: 0.6 }} />
  <Person p={[2.8, 0, -4.6]} h={5.2} look={morant} f={f} pose={{ mood: "worry", arms: "down", hunch: 0.3, lookX: -0.6 }} />
  <B t={t} at={37.48} until={40.4} frame="#ffc72c" lines={[{ t: "JOKIC: 30 PTS", s: 104, c: "#ffc72c" }, { t: "5 REB - 6 AST", s: 84, c: "#ffffff" }]} />
  <B t={t} at={40.5} until={42.98} frame="#e03a3a" lines={[{ t: "MORANT: 21 PTS", s: 96, c: "#ff8a8a" }, { t: "7 REB - 4 AST", s: 84, c: "#ffffff" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(43.05, 49.42)} /><Court t={t} />
  <Person p={[-2.6, 0, -4.4]} h={5.8} look={jokic} f={f} pose={{ mood: "worry", arms: "head", lookX: 0.6 }} />
  <Person p={[2.8, 0, -4.6]} h={5.2} look={morant} f={f} pose={{ mood: "angry", arms: "down", lookX: -0.6 }} />
  <B t={t} at={43.15} until={46.2} frame="#ffc72c" lines={[{ t: "JOKIC: 10TH EJECTION", s: 76, c: "#ffc72c" }, { t: "FIRST SINCE 2023-24", s: 72, c: "#ffffff" }]} />
  <B t={t} at={46.3} until={49.35} frame="#e03a3a" lines={[{ t: "MORANT: 6TH", s: 118, c: "#ff8a8a" }, { t: "CAREER EJECTION", s: 80, c: "#ffffff" }]} />
</>);
const S9 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(49.42, 57.17)} /><Court t={t} />
  <Person p={[-2.6, 0, -4.4]} h={5.8} look={jokic} f={f} pose={{ mood: "deadpan", arms: "point", lookX: 0.6 }} />
  <Person p={[2.8, 0, -4.6]} h={5.2} look={morant} f={f} pose={{ mood: "angry", arms: "point", lookX: -0.6 }} />
  <B t={t} at={49.52} until={53.4} frame="#ffc72c" lines={[{ t: "JOKIC: \"WHY WAS I", s: 84, c: "#ffffff" }, { t: "EJECTED?\"", s: 118, c: "#ffc72c" }]} />
  <B t={t} at={53.5} until={57.1} frame="#e03a3a" lines={[{ t: "MORANT: \"LIKE I'M", s: 84, c: "#ffffff" }, { t: "HIS SON\"", s: 118, c: "#ff8a8a" }]} />
</>);
const S10 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 62.5, 62.95, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(57.17, 64.16)} /><Court t={t} /><Bball t={t} />
    <Person p={[-3.0, 0, -4.6]} h={5.2} look={morant} f={f} pose={{ mood: "angry", arms: "point", lookX: 0.7 }} />
    <Person p={[3.0, 0, -4.4]} h={5.8} look={jokic} f={f} pose={{ mood: "deadpan", arms: "point", lookX: -0.6 }} />
    <B t={t} at={57.27} until={58.8} frame="#38b6d9" lines={[{ t: "LEAGUE OFFICE", s: 96, c: "#8ae8ff" }, { t: "REVIEWS IT ALL", s: 88, c: "#ffffff" }]} />
    <B t={t} at={58.9} until={62.4} frame="#ffc72c" lines={[{ t: "WHO STARTED THIS?", s: 84, c: "#ffc72c" }, { t: "SHOVE + SLAP, OR THE KICK?", s: 60, c: "#ffffff" }]} />
    {brandK > 0.02 ? <group position={[0, 8.6, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#0a1024" fg="#ffd36a" size={130} frame="#ffc72c" /></group> : null}
  </>);
};
const CUTS = [0, 5.82, 13.63, 20.7, 25.8, 34.08, 37.38, 43.05, 49.42, 57.17, 64.16];
export const TdnV90: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1024">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1024" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0a1024">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1024" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1024">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1024" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a1024">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0a1024" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#0a1024">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#0a1024" trans="zoom">{(c) => <S10 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,80,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
