// TDN #86 — "39. Messi. First Ever 3x MLS MVP"
// SHORT 04:00 batch 16 Dec 2026. YouTube + Instagram.
// MLS official + Reuters + AP, Dec 15 2026.
// Hook-first, payoff near end. 720x1280 30fps, 1997 frames.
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

const Stadium = ({ t }: { t: number }) => (<>
  <Lights warm="#ffe8f2" />
  <Box p={[0, 7.5, -15]} s={[34, 15, 0.4]} color="#140a1e" line={0} />
  {[-9.5, 9.5].map((x) => <group key={x} position={[x, 0, -13]}>
    <Cyl p={[0, 6.5, 0]} rt={0.14} h={13} color="#888888" line={0} />
    <Box p={[0, 13.2, 0]} s={[3.2, 1.5, 0.3]} color="#222222" line={1} />
    {[-1.1, 0, 1.1].map((lx) => <Ball key={lx} p={[lx, 13.2, 0.3]} r={0.34} color="#fff6c8" />)}
  </group>)}
  <Box p={[0, 3.6, -12.6]} s={[30, 5.4, 1.6]} color="#241038" line={1} />
  {Array.from({ length: 44 }, (_, i) => {
    const x = -13 + (i % 22) * 1.24, y = 2.6 + Math.floor(i / 22) * 1.7 + Math.abs(Math.sin(t * 3 + i * 1.7)) * 0.22;
    return <Ball key={i} p={[x, y, -11.6]} r={0.34} color={["#f5a9c8", "#e8e8e8", "#ffd36a", "#38b6d9"][i % 4]} />;
  })}
  {/* goal */}
  {[-5.4, 5.4].map((x) => <Cyl key={x} p={[x, 2.4, -8.8]} rt={0.13} h={4.8} color="#ffffff" line={0} />)}
  <Box p={[0, 4.85, -8.8]} s={[11.0, 0.26, 0.12]} color="#ffffff" line={0} />
  {[1.4, 2.4, 3.4, 4.3].map((y) => <Box key={y} p={[0, y, -8.8]} s={[10.8, 0.06, 0.06]} color="#c9b8e8" line={0} />)}
  {Array.from({ length: 13 }, (_, i) => <Box key={i} p={[-4.8 + i * 0.8, 2.4, -8.8]} s={[0.06, 4.6, 0.06]} color="#c9b8e8" line={0} />)}
  <Sign p={[0, 9.4, -12.4]} s={[8.6, 1.0]} text="INTER MIAMI" bg="#140a1e" fg="#f5a9c8" size={130} frame="#f5a9c8" />
  <Floor kind="tile" a="#1e7a4a" b="#18663e" unit={2.4} w={60} d={48} />
  <Box p={[0, 0.06, -3.4]} s={[13.5, 0.1, 0.22]} color="#ffffff" line={0} />
  <Box p={[0, 0.06, -8.8]} s={[13.5, 0.1, 0.22]} color="#ffffff" line={0} />
  {[-6.7, 0, 6.7].map((x) => <Box key={x} p={[x, 0.06, -6.1]} s={[0.22, 0.1, 5.4]} color="#ffffff" line={0} />)}
</>);

const Football = ({ t, x = 0 }: { t: number; x?: number }) => (
  <group position={[x + Math.sin(t * 2.4) * 0.8, 0.55 + Math.abs(Math.sin(t * 2.4)) * 0.9, -4.6]} rotation={[0, 0, Math.sin(t * 2.4) * 0.8]}>
    <Ball p={[0, 0, 0]} r={0.55} color="#ffffff" />
    <Ball p={[0.3, 0.35, 0.35]} r={0.2} color="#111111" />
    <Ball p={[-0.35, -0.2, 0.35]} r={0.2} color="#111111" />
  </group>
);
const Trophy = ({ t, x = 3.4 }: { t: number; x?: number }) => (
  <group position={[x, Math.sin(t * 2.2) * 0.07, -5.8]}>
    <Cyl p={[0, 2.9, 0]} rt={1.15} rb={0.55} h={1.9} color="#ffd36a" line={1} />
    <Cyl p={[0, 1.55, 0]} rt={0.22} h={1.0} color="#d9a92a" line={1} />
    <Box p={[0, 0.85, 0]} s={[1.7, 0.5, 1.2]} color="#5a3d22" line={1} />
  </group>
);

const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 8.24)} /><Stadium t={t} /><Football t={t} x={2.4} /><Trophy t={t} x={-3.6} />
  <Person p={[0, 0, -4.2]} h={5.6} look={messi} f={f} pose={{ mood: "grin", arms: "up" }} />
  <B t={t} at={0} until={4.4} frame="#f5a9c8" lines={[{ t: "39. MESSI.", s: 150, c: "#f5a9c8" }, { t: "FIRST EVER 3x MVP", s: 92, c: "#ffffff" }]} />
  <B t={t} at={4.5} until={8.17} frame="#ffd36a" lines={[{ t: "NO MLS PLAYER", s: 84, c: "#ffffff" }, { t: "HAS EVER DONE THIS", s: 72, c: "#ffd36a" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(8.24, 16.74)} /><Stadium t={t} /><Trophy t={t} x={3.6} />
  <Person p={[-1.8, 0, -4.4]} h={5.4} look={messi} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.6 }} />
  <B t={t} at={8.34} until={12.2} frame="#f5a9c8" lines={[{ t: "ANNOUNCED DECEMBER 15", s: 64, c: "#ffffff" }, { t: "MLS MVP AGAIN", s: 100, c: "#f5a9c8" }]} />
  <B t={t} at={12.3} until={16.67} frame="#ffd36a" lines={[{ t: "THIRD SEASON IN A ROW", s: 68, c: "#ffffff" }, { t: "FIRST 3-TIME WINNER", s: 80, c: "#ffd36a" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(16.74, 20.54)} /><Stadium t={t} />
  <Person p={[-3.0, 0, -4.6]} h={5.0} look={fan} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.7 }} />
  <Person p={[2.6, 0, -4.4]} h={5.4} look={messi} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.6 }} />
  <B t={t} at={16.84} until={20.47} frame="#38b6d9" lines={[{ t: "THREE DECADES OF MLS", s: 68, c: "#8ae8ff" }, { t: "NOBODY HAD WON IT 3x", s: 76, c: "#ffffff" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(20.54, 27.09)} /><Stadium t={t} />
  <Person p={[-3.2, 0, -4.6]} h={5.4} look={messi} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.7 }} />
  <Person p={[3.4, 0, -4.8]} h={4.6} look={rival} f={f} pose={{ mood: "worry", arms: "down", hunch: 0.4, lookX: -0.7 }} />
  <B t={t} at={20.64} until={23.9} frame="#f5a9c8" lines={[{ t: "79.11% OF THE VOTE", s: 96, c: "#f5a9c8" }, { t: "MESSI", s: 110, c: "#ffffff" }]} />
  <B t={t} at={24.0} until={27.02} frame="#ffd36a" lines={[{ t: "SECOND: MUKHTAR", s: 76, c: "#ffffff" }, { t: "JUST 10.93%", s: 110, c: "#ffd36a" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(27.09, 32.76)} /><Stadium t={t} /><Football t={t} x={-2.4} />
  <Person p={[0, 0, -4.2]} h={5.4} look={messi} f={f} pose={{ mood: "grin", arms: "point" }} />
  <B t={t} at={27.19} until={30.2} frame="#e23b3b" lines={[{ t: "MOST ONE-SIDED MVP WIN", s: 66, c: "#ffffff" }, { t: "SINCE GIOVINCO", s: 92, c: "#ff9a9a" }]} />
  <B t={t} at={30.3} until={32.69} frame="#ffd36a" lines={[{ t: "80%+ IN 2015", s: 110, c: "#ffd36a" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(32.76, 40.42)} /><Stadium t={t} /><Football t={t} x={2.2} />
  <Person p={[-2.4, 0, -4.4]} h={5.4} look={messi} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.6 }} />
  <B t={t} at={32.86} until={36.6} frame="#f5a9c8" lines={[{ t: "26 GOALS", s: 140, c: "#f5a9c8" }, { t: "IN 31 MATCHES", s: 80, c: "#ffffff" }]} />
  <B t={t} at={36.7} until={40.35} frame="#38b6d9" lines={[{ t: "17 ASSISTS", s: 130, c: "#8ae8ff" }, { t: "SECOND-BEST IN MLS", s: 68, c: "#ffffff" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(40.42, 47.31)} /><Stadium t={t} />
  <Person p={[0, 0, -4.2]} h={5.6} look={messi} f={f} pose={{ mood: "grin", arms: "up" }} />
  <B t={t} at={40.52} until={44.0} frame="#ffd36a" lines={[{ t: "43 GOAL CONTRIBUTIONS", s: 74, c: "#ffd36a" }, { t: "12 MORE THAN ANYONE", s: 72, c: "#ffffff" }]} />
  <B t={t} at={44.1} until={47.24} frame="#f5a9c8" lines={[{ t: "3RD-MOST EVER", s: 100, c: "#f5a9c8" }, { t: "IN ONE MLS SEASON", s: 72, c: "#ffffff" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(47.31, 53.18)} /><Stadium t={t} /><Trophy t={t} x={3.4} />
  <Person p={[-2.2, 0, -4.4]} h={5.4} look={messi} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.6 }} />
  <B t={t} at={47.41} until={50.4} frame="#ffd36a" lines={[{ t: "GOLDEN BOOT AGAIN", s: 88, c: "#ffd36a" }, { t: "26 GOALS", s: 110, c: "#ffffff" }]} />
  <B t={t} at={50.5} until={53.11} frame="#f5a9c8" lines={[{ t: "FIRST BACK-TO-BACK", s: 80, c: "#ffffff" }, { t: "WINNER EVER", s: 92, c: "#f5a9c8" }]} />
</>);
const S9 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(53.18, 60.48)} /><Stadium t={t} />
  <Person p={[0, 0, -4.2]} h={5.4} look={messi} f={f} pose={{ mood: "worry", arms: "head", nerv: 0.5 }} />
  <B t={t} at={53.28} until={57.0} frame="#38b6d9" lines={[{ t: "BUT HERE IS THE TWIST", s: 72, c: "#8ae8ff" }, { t: "CHAMPIONS IN 2025", s: 84, c: "#ffffff" }]} />
  <B t={t} at={57.1} until={60.41} frame="#e23b3b" lines={[{ t: "OUT IN ROUND 1", s: 116, c: "#ff9a9a" }, { t: "OF THE PLAYOFFS", s: 80, c: "#ffffff" }]} />
</>);
const S10 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 64.6, 65.05, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(60.48, 66.55)} /><Stadium t={t} /><Football t={t} />
    <Person p={[-3.2, 0, -4.6]} h={5.2} look={fan} f={f} pose={{ mood: "shock", arms: "up", lookX: 0.7 }} />
    <Person p={[3.2, 0, -4.4]} h={5.4} look={messi} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.6 }} />
    <B t={t} at={60.58} until={64.4} frame="#f5a9c8" lines={[{ t: "MESSI AT 39:", s: 100, c: "#f5a9c8" }, { t: "GOAT, OR MLS TOO EASY?", s: 72, c: "#ffffff" }]} />
    {brandK > 0.02 ? <group position={[0, 8.6, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#140a1e" fg="#ffd36a" size={130} frame="#f5a9c8" /></group> : null}
  </>);
};
const CUTS = [0, 8.24, 16.74, 20.54, 27.09, 32.76, 40.42, 47.31, 53.18, 60.48, 66.55];
export const TdnV86: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#140a1e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#140a1e" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#140a1e">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#140a1e" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#140a1e">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#140a1e" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#140a1e">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#140a1e" trans="flash">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#140a1e">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#140a1e" trans="zoom">{(c) => <S10 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,150,200,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
