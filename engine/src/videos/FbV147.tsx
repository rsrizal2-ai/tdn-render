// FB #147 — "$1 Billion — Google, Gemini and Kids Under 13"
// FB 12:00 batch 18 Dec 2026. FB Page.
// FTC press release Dec 16 2026 (primary) + Fox Business Dec 16/17. Alleged framing; Google neither admitted nor denied; order needs judge approval.
// Sober about children, no victim identification. Hook-first, payoff mid-video. 720x1280 30fps, 958 frames.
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101626", frame = "#e23b3b" }) => (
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

const exec: Look = { skin: "#f0c8a0", body: "#24365e", outfit: "suit", shirt: "#24365e", hair: "short", hairColor: "#2a1a0e", shoe: "#111111" };
const parent: Look = { skin: "#a06a42", body: "#5e2436", outfit: "blazer", shirt: "#5e2436", hair: "bob", hairColor: "#100a06", shoe: "#222222" };
const teacher: Look = { skin: "#fbe3c8", body: "#2e7a6e", outfit: "shirt", shirt: "#2e7a6e", hair: "bob", hairColor: "#1b1b2a", shoe: "#ffffff" };

const Room = ({ t }: { t: number }) => (<>
  <Lights warm="#ffe9c8" />
  <Box p={[0, 7.5, -15]} s={[34, 15, 0.4]} color="#1c2a3a" line={0} />
  {/* classroom windows */}
  {[-6, 0, 6].map((x) => <group key={x}><Box p={[x, 8.2, -14.6]} s={[4.2, 4.6, 0.25]} color="#bfe3f5" line={1} /><Box p={[x, 8.2, -14.4]} s={[0.22, 4.6, 0.1]} color="#5a4632" line={0} /><Box p={[x, 8.2, -14.4]} s={[4.2, 0.22, 0.1]} color="#5a4632" line={0} /></group>)}
  <Sign p={[0, 11.3, -14.2]} s={[9.5, 1.05]} text="CLASSROOM" bg="#1c2a3a" fg="#ffd36a" size={120} frame="#4285f4" />
  {/* giant phone with AI toggle */}
  <group position={[5.9, 3.4, -10]} rotation={[0, -0.28, 0]}>
    <Box p={[0, 0, 0]} s={[3.1, 6.2, 0.35]} color="#14181f" line={1} />
    <Box p={[0, 0, 0.22]} s={[2.7, 5.7, 0.12]} color="#eaf3ff" line={0} />
    <Sign p={[0, 2.1, 0.35]} s={[2.5, 0.75]} text="GEMINI" bg="#eaf3ff" fg="#1b2a52" size={150} frame="#4285f4" />
    <Box p={[0, 0.6, 0.32]} s={[2.0, 0.95, 0.14]} color={t < 19.6 ? "#34a853" : "#9aa3ad"} line={0} />
    <Ball p={[t < 19.6 ? 0.5 : -0.5, 0.6, 0.48]} r={0.42} color="#ffffff" />
    <Sign p={[0, -0.7, 0.35]} s={[2.5, 0.75]} text={t < 19.6 ? "ON" : "OFF"} bg="#eaf3ff" fg={t < 19.6 ? "#137333" : "#5f6368"} size={160} frame="#4285f4" />
    <Sign p={[0, -2.0, 0.35]} s={[2.5, 0.75]} text="UNDER 13" bg="#fde8e8" fg="#b22234" size={130} frame="#e23b3b" />
  </group>
  {/* school desks */}
  {[-4.6, -1.2, 2.2].map((x) => <group key={x}><Box p={[x, 1.35, -7.8]} s={[2.7, 0.28, 1.5]} color="#8a6238" line={1} /><Box p={[x, 0.65, -7.8]} s={[2.4, 1.15, 1.1]} color="#6e4c28" line={1} /></group>)}
  {/* delete bin */}
  <group position={[-6.1, 0, -8.6]}>
    <Cyl p={[0, 1.05, 0]} rt={0.95} h={2.1} color="#5f6368" line={1} />
    <Sign p={[0, 1.25, 1.0]} s={[1.7, 0.65]} text="DELETE" bg="#3c4043" fg="#ffffff" size={120} frame="#e23b3b" />
  </group>
  <Floor kind="tile" a="#33475e" b="#283a4e" unit={2.4} w={60} d={48} />
</>);

const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 5.46)} /><Room t={t} />
  <Person p={[-1.6, 0, -4.4]} h={5.6} look={exec} f={f} pose={{ mood: "shock", arms: "down", nerv: 0.5 }} />
  <B t={t} at={0} until={2.9} frame="#e23b3b" lines={[{ t: "$1 BILLION", s: 140, c: "#ffd36a" }, { t: "GOOGLE", s: 120, c: "#ffffff" }]} />
  <B t={t} at={3.0} until={5.39} frame="#4285f4" lines={[{ t: "BIGGEST KIDS' PRIVACY", s: 72, c: "#ffffff" }, { t: "PENALTY EVER", s: 104, c: "#8ae8ff" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(5.46, 13.51)} /><Room t={t} />
  <Person p={[-3.4, 0, -4.6]} h={5.2} look={parent} f={f} pose={{ mood: "shock", arms: "point", lookX: 0.7 }} />
  <Person p={[0.6, 0, -4.4]} h={5.4} look={exec} f={f} pose={{ mood: "worry", arms: "shrug", lookX: -0.5 }} />
  <B t={t} at={5.56} until={9.4} frame="#e23b3b" lines={[{ t: "FTC ALLEGED:", s: 92, c: "#ff9a9a" }, { t: "GEMINI ON BY DEFAULT", s: 76, c: "#ffffff" }]} />
  <B t={t} at={9.5} until={13.44} frame="#ffd36a" lines={[{ t: "FOR KIDS UNDER 13", s: 84, c: "#ffd36a" }, { t: "WITHOUT PARENT CONSENT", s: 68, c: "#ffffff" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(13.51, 19.6)} /><Room t={t} />
  <Person p={[-2.2, 0, -4.4]} h={5.4} look={teacher} f={f} pose={{ mood: "grin", arms: "point", lookX: 0.5 }} />
  <B t={t} at={13.61} until={16.5} frame="#34a853" lines={[{ t: "SCHOOLS WORLDWIDE", s: 80, c: "#ffffff" }, { t: "SEARCH, NO AI", s: 104, c: "#7ee2a0" }]} />
  <B t={t} at={16.6} until={19.53} frame="#4285f4" lines={[{ t: "NO AI OVERVIEWS", s: 84, c: "#ffffff" }, { t: "NO AI MODE, NO LENS", s: 76, c: "#8ae8ff" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(19.6, 25.8)} /><Room t={t} />
  <Person p={[-2.6, 0, -4.4]} h={5.4} look={parent} f={f} pose={{ mood: "grin", arms: "point", lookX: 0.6 }} />
  <Person p={[1.8, 0, -4.6]} h={5.2} look={teacher} f={f} pose={{ mood: "deadpan", arms: "shrug", lookX: -0.5 }} />
  <B t={t} at={19.7} until={22.6} frame="#34a853" lines={[{ t: "PARENTS GET", s: 96, c: "#ffffff" }, { t: "AN OFF SWITCH", s: 104, c: "#7ee2a0" }]} />
  <B t={t} at={22.7} until={25.73} frame="#e23b3b" lines={[{ t: "DELETE KIDS' DATA", s: 84, c: "#ff9a9a" }, { t: "COLLECTED WITHOUT CONSENT", s: 60, c: "#ffffff" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(25.8, 28.74)} /><Room t={t} />
  <Person p={[-1.6, 0, -4.4]} h={5.6} look={exec} f={f} pose={{ mood: "deadpan", arms: "shrug" }} />
  <B t={t} at={25.9} until={28.67} frame="#ffd36a" lines={[{ t: "GOOGLE: NEITHER ADMIT", s: 76, c: "#ffffff" }, { t: "NOR DENY", s: 116, c: "#ffd36a" }]} />
</>);
const S6 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 30.5, 30.95, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(28.74, 31.91)} /><Room t={t} />
    <Person p={[-3.2, 0, -4.6]} h={5.2} look={parent} f={f} pose={{ mood: "deadpan", arms: "point", lookX: 0.7 }} />
    <Person p={[1.6, 0, -4.4]} h={5.4} look={exec} f={f} pose={{ mood: "worry", arms: "shrug", lookX: -0.6 }} />
    <B t={t} at={28.84} until={31.84} frame="#4285f4" lines={[{ t: "AI DEFAULT-ON", s: 100, c: "#8ae8ff" }, { t: "FOR CHILDREN?", s: 100, c: "#ffffff" }]} />
    {brandK > 0.02 ? <group position={[0, 8.6, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#1c2a3a" fg="#ffd36a" size={130} frame="#4285f4" /></group> : null}
  </>);
};
const CUTS = [0, 5.46, 13.51, 19.6, 25.8, 28.74, 31.91];
export const FbV147: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1c2a3a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1c2a3a" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1c2a3a" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1c2a3a">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1c2a3a" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#1c2a3a" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(66,133,244,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
