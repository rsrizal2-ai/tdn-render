// TDN #73 — "The Bubble That Won't Pop"
// SHORT 22:00 slot, premake 12 Dec 2026. YouTube ONLY.
// Lab bubble on vibrating plate survived >=72 hours, pierced by
// hypodermic needle, 10x volume, >10,000x longer-lived, film
// 100-200 microns (~1,000x soap film); only burst when vibrations
// switched off. PNAS paper 7 Dec, reported ScienceAlert 11 Dec +
// Phys.org 7 Dec 2026, verified 12 Dec. Applications (drug
// delivery / test tube / soft robot) are potential, not shown.
// Hook-first, payoff near end. 720x1280 30fps, 1897 frames.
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
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#eaf7ff"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);

// Giant lab bubble on a vibrating copper plate; optional needle / tweezers.
const Bubble = ({ t, needle = false, tweezers = false, popped = false, s = 1 }: { t: number; needle?: boolean; tweezers?: boolean; popped?: boolean; s?: number }) => {
  const vib = popped ? 0 : Math.sin(t * 24) * 0.035;
  const breathe = 1 + Math.sin(t * 1.8) * 0.02;
  return (<group position={[0.4, 0, -5.4]} scale={[s, s, s]}>
    <Box p={[0, 0.55, 0]} s={[6.4, 1.1, 3.2]} color="#26334d" line={1} />
    <Cyl p={[0, 1.28 + vib, 0]} rt={2.35} rb={2.35} h={0.34} color="#c87533" line={1} />
    <Cyl p={[0, 1.02, 0]} rt={0.5} rb={0.7} h={0.5} color="#8a4a1f" line={1} />
    {popped ? <>
      <Ball p={[0, 1.62, 0]} r={1.5} color="#7ad4ff" s={[1.5, 0.28, 1.1]} />
      <Ball p={[-1.8, 2.4, 0.4]} r={0.28} color="#bfe8ff" />
      <Ball p={[1.9, 2.9, 0.2]} r={0.22} color="#bfe8ff" />
      <Ball p={[0.6, 3.4, 0.5]} r={0.18} color="#bfe8ff" />
    </> : <group position={[0, vib, 0]} scale={[breathe, breathe, breathe]}>
      <Ball p={[0, 3.75, 0]} r={2.35} color="#7ad4ff" s={[1, 0.96, 0.92]} />
      <Ball p={[-0.85, 4.75, 1.85]} r={0.42} color="#ffffff" s={[1, 0.7, 0.4]} />
      <Ball p={[0.95, 3.15, 1.95]} r={0.24} color="#dff4ff" s={[1, 0.7, 0.4]} />
      <Ball p={[-1.25, 2.85, 1.7]} r={0.2} color="#ff9ad8" s={[1, 0.7, 0.4]} />
    </group>}
    {needle && !popped ? <group position={[3.1, 4.55, 0.9]} rotation={[0, 0, 0.72]}>
      <Cyl p={[0, -1.15, 0]} rt={0.035} rb={0.035} h={2.5} color="#dfe8f2" line={0} />
      <Box p={[0, 0.55, 0]} s={[0.42, 1.15, 0.42]} color="#f2ead2" line={1} />
      <Box p={[0, 1.28, 0]} s={[0.85, 0.16, 0.5]} color="#38b6d9" line={1} />
    </group> : null}
    {tweezers && !popped ? <group position={[-3.0, 4.7, 0.9]} rotation={[0, 0, -0.65]}>
      <Box p={[-0.14, -1.0, 0]} s={[0.11, 2.6, 0.11]} color="#c9d4e2" line={0} />
      <Box p={[0.14, -1.0, 0]} s={[0.11, 2.6, 0.11]} color="#aebccf" line={0} />
      <Ball p={[0, -2.15, 0]} r={0.3} color="#ff5a5a" />
    </group> : null}
  </group>);
};
const res1: Look = { skin: "#c98a5e", body: "#eef2f5", outfit: "suit", shirt: "#38b6d9", hair: "short", hairColor: "#241408", shoe: "#1c1c22" };
const res2: Look = { skin: "#8a5a3b", body: "#eef2f5", outfit: "suit", shirt: "#ff9ad8", hair: "bob", hairColor: "#14100c", shoe: "#1c1c22" };
const Cast = ({ t, f, needle = false, tweezers = false, popped = false }: { t: number; f: number; needle?: boolean; tweezers?: boolean; popped?: boolean }) => (<>
  <Lights warm="#cfeaff" />
  <Floor kind="tile" a="#123a52" b="#0d2c40" unit={2.6} w={58} d={48} />
  <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color="#16405c" line={0} />
  <Box p={[-6.8, 3.2, -8]} s={[2.2, 6.4, 0.8]} color="#1d5a7a" line={1} />
  <Box p={[7.0, 3.2, -8]} s={[2.2, 6.4, 0.8]} color="#1d5a7a" line={1} />
  <Ball p={[-6.8, 5.6, -7.4]} r={0.42} color="#7ad4ff" />
  <Ball p={[7.0, 4.7, -7.4]} r={0.36} color="#ff9ad8" />
  <Bubble t={t} needle={needle} tweezers={tweezers} popped={popped} />
  <Person p={[-4.9, 0, -3.4]} h={3.4} look={res1} f={f} pose={{ mood: "shock", arms: "point", lookX: 0.7 }} />
  <Person p={[5.3, 0, -3.5]} h={3.25} look={res2} f={f} pose={{ mood: "grin", arms: "chest", lookX: -0.6 }} />
</>);
const B = ({ t, at, until, frame, lines }: { t: number; at: number; until: number; frame: string; lines: { t: string; s?: number; c?: string }[] }) => {
  const k = at <= 0 ? 1 : seg(t, at, at + 0.55, Easing.out(Easing.back(1.7)));
  return k > 0.02 && t < until ? <group position={[0, 12.4, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} frame={frame} lines={lines} /></group> : null;
};
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.6, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: b, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 6.14)} /><Cast t={t} f={f} needle />
  <B t={t} at={0} until={3.2} frame="#ffd36a" lines={[{ t: "72 HOURS", s: 128, c: "#ffd36a" }, { t: "AND IT WON'T POP", s: 80, c: "#eaf7ff" }]} />
  <B t={t} at={3.3} until={6.07} frame="#ff5a5a" lines={[{ t: "STABBED WITH", s: 92, c: "#eaf7ff" }, { t: "A NEEDLE", s: 108, c: "#ff9a9a" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(6.14, 12.5)} /><Cast t={t} f={f} popped={t > 8.05} />
  <B t={t} at={6.24} until={9.2} frame="#7ab8ff" lines={[{ t: "NORMALLY: DEAD", s: 92, c: "#eaf7ff" }, { t: "IN SECONDS", s: 104, c: "#8ae8ff" }]} />
  <B t={t} at={9.3} until={12.43} frame="#ff7a2a" lines={[{ t: "GRAVITY DRAINS", s: 92, c: "#ffb27a" }, { t: "THE FILM THIN", s: 92, c: "#eaf7ff" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(12.5, 18.87)} /><Cast t={t} f={f} />
  <B t={t} at={12.6} until={15.7} frame="#ffd36a" lines={[{ t: "THEY WEREN'T TRYING", s: 72, c: "#eaf7ff" }, { t: "TO SAVE BUBBLES", s: 84, c: "#ffd36a" }]} />
  <B t={t} at={15.8} until={18.8} frame="#2fd46a" lines={[{ t: "VIBRATIONS TO REMOVE", s: 70, c: "#8ae8a8" }, { t: "AIR BUBBLES", s: 96, c: "#eaf7ff" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(18.87, 27.17)} /><Cast t={t} f={f} />
  <B t={t} at={18.97} until={22.6} frame="#ff5a5a" lines={[{ t: "IT DID THE", s: 92, c: "#eaf7ff" }, { t: "OPPOSITE", s: 118, c: "#ff9a9a" }]} />
  <B t={t} at={22.7} until={27.1} frame="#38b6d9" lines={[{ t: "FILM: 100-200 MICRONS", s: 68, c: "#8ae8ff" }, { t: "PUMPED BACK UPWARD", s: 72, c: "#eaf7ff" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(27.17, 31.89)} /><Cast t={t} f={f} />
  <B t={t} at={27.27} until={29.6} frame="#ffd36a" lines={[{ t: "ABOUT A HUMAN HAIR", s: 72, c: "#ffd36a" }, { t: "THICK", s: 104, c: "#eaf7ff" }]} />
  <B t={t} at={29.7} until={31.82} frame="#ff9ad8" lines={[{ t: "~1,000x THICKER", s: 88, c: "#ffb8e4" }, { t: "THAN SOAP FILM", s: 84, c: "#eaf7ff" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(31.89, 36.64)} /><Cast t={t} f={f} />
  <B t={t} at={31.99} until={34.3} frame="#2fd46a" lines={[{ t: "10x THE VOLUME", s: 96, c: "#8ae8a8" }, { t: "RESULT", s: 88, c: "#eaf7ff" }]} />
  <B t={t} at={34.4} until={36.57} frame="#ffd36a" lines={[{ t: ">10,000x LONGER", s: 88, c: "#ffd36a" }, { t: "LIVED", s: 104, c: "#eaf7ff" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(36.64, 43.86)} /><Cast t={t} f={f} needle={t < 40.59} tweezers={t >= 40.59} />
  <B t={t} at={36.74} until={40.4} frame="#ff5a5a" lines={[{ t: "PIERCED + MORE AIR", s: 80, c: "#ff9a9a" }, { t: "BLOWN IN", s: 96, c: "#eaf7ff" }]} />
  <B t={t} at={40.5} until={43.79} frame="#ff7a2a" lines={[{ t: "TWEEZERS PUSHED A", s: 76, c: "#ffb27a" }, { t: "PARTICLE INSIDE", s: 84, c: "#eaf7ff" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(43.86, 48.29)} /><Cast t={t} f={f} popped={t > 46.56} />
  <B t={t} at={43.96} until={46.4} frame="#2fd46a" lines={[{ t: "IT SEALED ITSELF", s: 84, c: "#8ae8a8" }, { t: "AND SURVIVED", s: 92, c: "#eaf7ff" }]} />
  <B t={t} at={46.5} until={48.22} frame="#ff5a5a" lines={[{ t: "BURST ONLY WHEN", s: 80, c: "#eaf7ff" }, { t: "VIBRATIONS: OFF", s: 88, c: "#ff9a9a" }]} />
</>);
const S9 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(48.29, 50.76)} /><Cast t={t} f={f} />
  <B t={t} at={48.39} until={50.69} frame="#ffd36a" lines={[{ t: "ALL BY", s: 104, c: "#eaf7ff" }, { t: "ACCIDENT", s: 112, c: "#ffd36a" }]} />
</>);
const S10 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(50.76, 61.14)} /><Cast t={t} f={f} needle={t < 54.47} />
  <B t={t} at={50.86} until={54.4} frame="#38b6d9" lines={[{ t: "PUNCTURE. FILL.", s: 88, c: "#8ae8ff" }, { t: "SWITCH OFF.", s: 92, c: "#eaf7ff" }]} />
  <B t={t} at={54.5} until={57.6} frame="#2fd46a" lines={[{ t: "COULD CARRY MEDICINE", s: 70, c: "#8ae8a8" }, { t: "INSIDE THE BODY", s: 80, c: "#eaf7ff" }]} />
  <B t={t} at={57.7} until={61.07} frame="#ffd36a" lines={[{ t: "TINY TEST TUBE, OR", s: 74, c: "#ffd36a" }, { t: "SOFT-ROBOT GRIPPER", s: 74, c: "#eaf7ff" }]} />
</>);
const S11 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 61.3, 61.85, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(61.14, 63.21)} /><Cast t={t} f={f} />
    {brandK > 0.02 ? <group position={[0, 8.6, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#0a2a42" fg="#ffd36a" size={130} frame="#2a9ad8" /></group> : null}
  </>);
};
const CUTS = [0, 6.14, 12.5, 18.87, 27.17, 31.89, 36.64, 43.86, 48.29, 50.76, 61.14, 63.21];
export const TdnV73: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0d2c40">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a2436" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0d2c40">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a2436" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0d2c40">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a2436" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0d2c40">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0a2436" trans="flash">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#0d2c40">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#0a2436" trans="zoom">{(c) => <S10 {...c} />}</Scene>
      <Scene start={CUTS[10]} end={CUTS[11]} bg="#06283e" trans="zoom">{(c) => <S11 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(120,200,255,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
