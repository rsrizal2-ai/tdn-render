// TDN #75 — "83 Pounds Heavier. Wilder Face-Planted."
// SHORT 10:00 slot, premake 13 Dec 2026. YouTube + Instagram.
// Bakole 304 lb vs Wilder 221 lb, KO 1:31 round 3, two knockdowns,
// face-down, Cardiff Fury-Joshua undercard, late replacement for Opetaia.
// Sky Sports + Bloody Elbow + The Ring, verified 13 Dec.
// Hook-first, payoff near end. 720x1280 30fps, 1843 frames.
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#0a2436", frame = "#38b6d9" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#eaf7ff"; c.font = `900 ${s}px Inter, Arial`; const tw = c.measureText(l.t).width; const fs = tw > W - 56 ? Math.floor(s * (W - 56) / tw) : s; c.font = `900 ${fs}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);

// Cardiff arena: stands with crowd dots, ring, ropes.
const crowdCols = ["#ffd36a","#ff8a8a","#8ae8ff","#b8f0c0","#ffb8e4","#eaf7ff"];
const Crowd = ({ t }: { t: number }) => (<>
  {[0,1,2,3].map((row) => <Box key={"st"+row} p={[0, 7.2 + row * 1.15, -11.5 - row * 0.7]} s={[26, 1.0, 0.7]} color={row % 2 ? "#1d2c52" : "#24365f"} line={0} />)}
  {Array.from({ length: 72 }, (_, i) => {
    const row = Math.floor(i / 18), col = i % 18;
    const bob = Math.sin(t * 3 + i * 1.7) * 0.09;
    return <Ball key={i} p={[-11.9 + col * 1.4, 7.85 + row * 1.15 + bob, -11.0 - row * 0.7]} r={0.34} color={crowdCols[i % 6]} />;
  })}
</>);
const Ring = () => (<>
  <Box p={[0, 0.45, -5.6]} s={[11.6, 0.9, 5.2]} color="#2a4a8a" line={1} />
  <Box p={[0, 0.95, -5.6]} s={[10.8, 0.18, 4.8]} color="#dfe8f2" line={1} />
  {[-5.2, 5.2].map((x) => [-8.0, -3.2].map((z) => <Cyl key={x+"-"+z} p={[x, 2.6, z]} rt={0.16} h={3.4} color={x < 0 ? "#e23b3b" : "#2a7ad8"} line={1} />))}
  {[1.9, 2.75, 3.6].map((y, i) => (<group key={y}>
    <Box p={[0, y, -8.0]} s={[10.4, 0.11, 0.11]} color={i === 1 ? "#ffffff" : "#e23b3b"} line={0} />
    <Box p={[0, y, -3.2]} s={[10.4, 0.11, 0.11]} color={i === 1 ? "#ffffff" : "#2a7ad8"} line={0} />
    <Box p={[-5.2, y, -5.6]} s={[0.11, 0.11, 4.8]} color="#ffd36a" line={0} />
    <Box p={[5.2, y, -5.6]} s={[0.11, 0.11, 4.8]} color="#ffd36a" line={0} />
  </group>))}
</>);
// Bakole: much wider/heavier build. Wilder: tall and lean.
const bakole: Look = { skin: "#4a2a16", body: "#e23b3b", outfit: "shirt", shirt: "#ffffff", hair: "short", hairColor: "#100a06", shoe: "#ffffff" };
const wilder: Look = { skin: "#6b3a22", body: "#2a7ad8", outfit: "shirt", shirt: "#ffffff", hair: "short", hairColor: "#100a06", shoe: "#ffffff" };
const ref: Look = { skin: "#c98a5e", body: "#eef2f5", outfit: "shirt", shirt: "#111111", hair: "grey", hairColor: "#888888", shoe: "#111111" };
type Mode = "apart" | "faceoff" | "walk" | "rocked" | "chase" | "down" | "win";
const Cast = ({ t, f, mode = "apart" }: { t: number; f: number; mode?: Mode }) => {
  const close = mode === "faceoff" || mode === "walk" || mode === "rocked" || mode === "chase";
  const bx = mode === "down" || mode === "win" ? -2.9 : close ? -1.55 : -2.8;
  const wx = mode === "down" ? 1.95 : close ? 1.75 : 2.8;
  const bounce = Math.abs(Math.sin(t * 4.2)) * 0.13;
  const wobble = mode === "rocked" ? Math.sin(t * 9) * 0.16 : 0;
  return (<>
    <Lights warm="#ffe8c8" />
    <Floor kind="tile" a="#141e38" b="#0f1730" unit={2.6} w={58} d={48} />
    <Box p={[0, 6.6, -14.5]} s={[32, 13.2, 0.4]} color="#101a33" line={0} />
    <Crowd t={t} />
    <Ball p={[-6.4, 6.1, -8]} r={0.4} color="#ffd36a" />
    <Ball p={[6.4, 6.1, -8]} r={0.4} color="#8ae8ff" />
    <Ring />
    <group position={[bx, 0, 0]} scale={[1.28, 1, 1]}>
      <Person p={[0, 1.05 + bounce, -4.7]} h={4.3} look={bakole} f={f} pose={mode === "win" || mode === "down" ? { mood: "grin", arms: "up", lookX: 0.4 } : mode === "walk" || mode === "chase" ? { mood: "angry", arms: "point", lookX: 0.8, hunch: 0.45 } : { mood: "angry", arms: "box", lookX: 0.7 }} />
    </group>
    {mode === "down" ? (
      <group position={[wx, 1.95, -4.35]} rotation={[0, 0, -1.42]}>
        <Person p={[0, -2.35, 0]} h={4.75} look={wilder} f={f} shadow={false} pose={{ mood: "shock", arms: "shrug", lookX: 0 }} />
      </group>
    ) : (
      <group position={[wx + wobble, 0, 0]} scale={[0.9, 1, 1]}>
        <Person p={[0, 1.05 + bounce * 0.7, -4.7]} h={4.75} look={wilder} f={f} pose={mode === "rocked" ? { mood: "shock", arms: "chest", lookX: -0.7, hunch: 0.9, sweat: 0.9 } : mode === "chase" ? { mood: "worry", arms: "chest", lookX: -0.7, hunch: 0.6, sweat: 0.6 } : mode === "win" ? { mood: "deadpan", arms: "shrug", lookX: -0.5 } : { mood: "angry", arms: "point", lookX: -0.8 }} />
      </group>
    )}
    <Ball p={[bx + 1.25, 3.7 + bounce, -3.95]} r={0.38} color="#e23b3b" />
    {mode !== "down" ? <Ball p={[wx - 0.95, 4.0 + bounce * 0.7, -3.95]} r={0.34} color="#2a7ad8" /> : null}
    {mode === "down" ? <Person p={[3.9, 1.05, -3.9]} h={3.7} look={ref} f={f} pose={{ mood: "shock", arms: "shrug", lookX: -0.6 }} /> : null}
  </>);
};
const B = ({ t, at, until, frame, lines }: { t: number; at: number; until: number; frame: string; lines: { t: string; s?: number; c?: string }[] }) => {
  const k = at <= 0 ? 1 : seg(t, at, at + 0.55, Easing.out(Easing.back(1.7)));
  return k > 0.02 && t < until ? <group position={[0, 12.0, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={11.8} frame={frame} lines={lines} /></group> : null;
};
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.5, 10.6], look: [0, 4.75, -6], fov: 60 }, { t: b, pos: [0, 4.35, 9.9], look: [0, 4.75, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 7.42)} /><Cast t={t} f={f} mode="down" />
  <B t={t} at={0} until={3.55} frame="#ffd36a" lines={[{ t: "83 POUNDS HEAVIER", s: 100, c: "#ffd36a" }, { t: "WILDER FACE-PLANTED", s: 92, c: "#eaf7ff" }]} />
  <B t={t} at={3.65} until={7.35} frame="#ff5a5a" lines={[{ t: "STAY TO THE END", s: 96, c: "#eaf7ff" }, { t: "THE FINAL PUNCH DECIDES", s: 66, c: "#ff9a9a" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(7.42, 15.12)} /><Cast t={t} f={f} mode="faceoff" />
  <B t={t} at={7.52} until={9.65} frame="#ff5a5a" lines={[{ t: "BAKOLE", s: 88, c: "#ff9a9a" }, { t: "304 POUNDS", s: 110, c: "#ffd36a" }]} />
  <B t={t} at={9.8} until={11.3} frame="#38b6d9" lines={[{ t: "WILDER", s: 88, c: "#8ae8ff" }, { t: "221 POUNDS", s: 110, c: "#eaf7ff" }]} />
  <B t={t} at={11.45} until={12.75} frame="#ffd36a" lines={[{ t: "NOT A SIZE EDGE", s: 88, c: "#ffd36a" }]} />
  <B t={t} at={12.9} until={15.05} frame="#ff5a5a" lines={[{ t: "A DIFFERENT SPECIES", s: 76, c: "#eaf7ff" }, { t: "IN ONE RING", s: 96, c: "#ff9a9a" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(15.12, 24.23)} /><Cast t={t} f={f} mode="apart" />
  <B t={t} at={15.22} until={17.2} frame="#ffd36a" lines={[{ t: "NOT EVEN THE", s: 88, c: "#eaf7ff" }, { t: "ORIGINAL OPPONENT", s: 80, c: "#ffd36a" }]} />
  <B t={t} at={17.4} until={19.95} frame="#38b6d9" lines={[{ t: "LATE REPLACEMENT", s: 84, c: "#8ae8ff" }, { t: "OPETAIA WITHDREW", s: 80, c: "#eaf7ff" }]} />
  <B t={t} at={20.1} until={22.0} frame="#ffd36a" lines={[{ t: "FURY-JOSHUA UNDERCARD", s: 68, c: "#ffd36a" }, { t: "CARDIFF", s: 104, c: "#eaf7ff" }]} />
  <B t={t} at={22.15} until={24.16} frame="#ff5a5a" lines={[{ t: "CRITICS MOCKED THE WEIGHT", s: 62, c: "#ff9a9a" }, { t: "THEN THE BELL RANG", s: 80, c: "#eaf7ff" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(24.23, 31.33)} /><Cast t={t} f={f} mode="walk" />
  <B t={t} at={24.33} until={26.75} frame="#ff7a2a" lines={[{ t: "ROUND 1", s: 118, c: "#ffb27a" }, { t: "WILDER'S RIGHT HAND", s: 72, c: "#eaf7ff" }]} />
  <B t={t} at={26.9} until={28.8} frame="#ff5a5a" lines={[{ t: "BAKOLE WALKED", s: 88, c: "#eaf7ff" }, { t: "THROUGH IT", s: 104, c: "#ff9a9a" }]} />
  <B t={t} at={28.95} until={31.26} frame="#ffd36a" lines={[{ t: "A DECADE OF TERROR", s: 76, c: "#ffd36a" }, { t: "BARELY MOVED HIM", s: 84, c: "#eaf7ff" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(31.33, 37.59)} /><Cast t={t} f={f} mode="rocked" />
  <B t={t} at={31.43} until={33.8} frame="#ff7a2a" lines={[{ t: "ROUND 2", s: 118, c: "#ffb27a" }, { t: "LEFT HOOK ROCKS WILDER", s: 64, c: "#eaf7ff" }]} />
  <B t={t} at={33.95} until={35.9} frame="#ff5a5a" lines={[{ t: "SHAKING LEGS", s: 104, c: "#ff9a9a" }]} />
  <B t={t} at={36.05} until={37.52} frame="#ffd36a" lines={[{ t: "CLINGING ON", s: 96, c: "#eaf7ff" }, { t: "FOR THE BELL", s: 96, c: "#ffd36a" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(37.59, 46.54)} /><Cast t={t} f={f} mode="chase" />
  <B t={t} at={37.69} until={39.95} frame="#ff7a2a" lines={[{ t: "ROUND 3", s: 118, c: "#ffb27a" }, { t: "BECAME A CHASE", s: 84, c: "#eaf7ff" }]} />
  <B t={t} at={40.1} until={42.4} frame="#ff5a5a" lines={[{ t: "DROPPED!", s: 122, c: "#ff9a9a" }, { t: "WILDER BEAT THE COUNT", s: 66, c: "#eaf7ff" }]} />
  <B t={t} at={42.55} until={46.47} frame="#ffd36a" lines={[{ t: "UPPERCUT LIFTS HIS HEAD", s: 64, c: "#ffd36a" }, { t: "ONE FINAL RIGHT HAND", s: 72, c: "#eaf7ff" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(46.54, 53.67)} /><Cast t={t} f={f} mode="down" />
  <B t={t} at={46.64} until={50.9} frame="#ff5a5a" lines={[{ t: "1:31 OF ROUND 3", s: 104, c: "#ffd36a" }, { t: "FACE-DOWN. OUT.", s: 100, c: "#ff9a9a" }]} />
  <B t={t} at={51.05} until={53.6} frame="#38b6d9" lines={[{ t: "FIFTH DEFEAT IN 8 FIGHTS", s: 64, c: "#8ae8ff" }, { t: "AGE 41", s: 104, c: "#eaf7ff" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(53.67, 59.83)} /><Cast t={t} f={f} mode="win" />
  <B t={t} at={53.77} until={55.3} frame="#2fd46a" lines={[{ t: "BAKOLE", s: 88, c: "#8ae8a8" }, { t: "22 WINS", s: 116, c: "#eaf7ff" }]} />
  <B t={t} at={55.45} until={57.8} frame="#38b6d9" lines={[{ t: "WILDER FALLS TO", s: 76, c: "#8ae8ff" }, { t: "45-5-1", s: 124, c: "#eaf7ff" }]} />
  <B t={t} at={57.9} until={59.8} frame="#ffd36a" lines={[{ t: "COMEBACK,", s: 104, c: "#eaf7ff" }, { t: "OR GOODBYE?", s: 104, c: "#ffd36a" }]} />
</>);
const S9 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 60.0, 60.55, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(59.83, 61.43)} /><Cast t={t} f={f} mode="win" />
    {brandK > 0.02 ? <group position={[0, 8.6, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#0a2a42" fg="#ffd36a" size={130} frame="#2a9ad8" /></group> : null}
  </>);
};
const CUTS = [0, 7.42, 15.12, 24.23, 31.33, 37.59, 46.54, 53.67, 59.83, 61.43];
export const TdnV75: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#101a33">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0d1530" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#101a33">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0d1530" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#101a33" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0d1530" trans="whip">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#101a33" trans="flash">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0d1530" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#0a1226">{(c) => <S9 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,200,120,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
