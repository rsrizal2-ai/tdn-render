// TDN #93 — "2 More. Nvidia CEO. Spy Risk?"
// SHORT 22:00 batch 17 Dec 2026. YouTube only.
// NYT + Reuters + CNN (own sources), Dec 15-16 2026. Reportedly/alleged throughout; spokesperson denial included.
// Hook-first, payoff near end. 720x1280 30fps, 1980 frames.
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

const ceo: Look = { skin: "#e8b98a", body: "#151515", outfit: "leather", shirt: "#151515", hair: "grey", hairColor: "#9a9a9a", shoe: "#111111" };
const law: Look = { skin: "#f0c8a0", body: "#24365e", outfit: "suit", shirt: "#24365e", hair: "short", hairColor: "#2a1a0e", shoe: "#111111" };
const law2: Look = { skin: "#a06a42", body: "#5e2436", outfit: "blazer", shirt: "#5e2436", hair: "bob", hairColor: "#100a06", shoe: "#222222" };
const press: Look = { skin: "#fbe3c8", body: "#2e7a6e", outfit: "shirt", shirt: "#2e7a6e", hair: "bob", hairColor: "#1b1b2a", shoe: "#ffffff" };

const Room = ({ t }: { t: number }) => (<>
  <Lights warm="#ffe9c8" />
  <Box p={[0, 7.5, -15]} s={[34, 15, 0.4]} color="#0d1420" line={0} />
  {[-8, -4, 0, 4, 8].map((x) => <Box key={x} p={[x, 6.5, -14.6]} s={[1.1, 13, 0.3]} color="#1c2a42" line={1} />)}
  <Sign p={[0, 10.6, -14.2]} s={[10.5, 1.1]} text="HOUSE INTELLIGENCE" bg="#0d1420" fg="#ffd36a" size={120} frame="#76b900" />
  {/* chip tower */}
  <group position={[5.6, 0, -9.5]} rotation={[0, -0.25, 0]}>
    <Box p={[0, 2.6, 0]} s={[3.4, 3.4, 0.5]} color="#76b900" line={1} />
    <Box p={[0, 2.6, 0.35]} s={[2.0, 2.0, 0.3]} color="#0d1420" line={1} />
    {[-1.2, -0.4, 0.4, 1.2].map((x) => <Box key={x} p={[x, 4.75, 0]} s={[0.28, 0.9, 0.3]} color="#c8c8c8" line={0} />)}
    {[-1.2, -0.4, 0.4, 1.2].map((x) => <Box key={x} p={[x, 0.45, 0]} s={[0.28, 0.9, 0.3]} color="#c8c8c8" line={0} />)}
  </group>
  {/* hearing desk */}
  <Box p={[0, 1.55, -7.6]} s={[13, 0.35, 1.6]} color="#4a3220" line={1} />
  <Box p={[0, 0.75, -7.6]} s={[13, 1.3, 1.2]} color="#38260f" line={1} />
  {[-4.5, 0, 4.5].map((x) => <group key={x}><Cyl p={[x, 2.15, -7.4]} rt={0.06} h={0.9} color="#222222" line={0} /><Ball p={[x, 2.65, -7.4]} r={0.17} color="#111111" /></group>)}
  <Floor kind="tile" a="#26324a" b="#1c2638" unit={2.4} w={60} d={48} />
  {/* floating question marks */}
  {[-6.2, 6.4].map((x, i) => <group key={x} position={[x, 7.6 + Math.sin(t * 2 + i * 2) * 0.25, -10]}><Sign p={[0, 0, 0]} s={[1.5, 1.5]} text="?" bg="#0d1420" fg="#ff9a9a" size={220} frame="#e23b3b" /></group>)}
</>);

const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 5.56)} /><Room t={t} />
  <Person p={[0, 0, -4.2]} h={5.6} look={ceo} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.6 }} />
  <B t={t} at={0} until={3.2} frame="#76b900" lines={[{ t: "2 MORE. NVIDIA CEO", s: 108, c: "#76b900" }, { t: "REPORTEDLY", s: 96, c: "#ffffff" }]} />
  <B t={t} at={3.3} until={5.49} frame="#e23b3b" lines={[{ t: "SPY-RISK QUESTION", s: 88, c: "#ff9a9a" }, { t: "IN CONGRESS", s: 92, c: "#ffffff" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(5.56, 14.48)} /><Room t={t} />
  <Person p={[-2.6, 0, -4.4]} h={5.4} look={ceo} f={f} pose={{ mood: "worry", arms: "shrug", lookX: 0.6 }} />
  <Person p={[3.2, 0, -4.8]} h={5.0} look={law} f={f} pose={{ mood: "angry", arms: "point", lookX: -0.7 }} />
  <B t={t} at={5.66} until={10.2} frame="#76b900" lines={[{ t: "CLOSED-DOOR HEARING", s: 80, c: "#ffffff" }, { t: "REPORTEDLY ADMITTED", s: 76, c: "#76b900" }]} />
  <B t={t} at={10.3} until={14.41} frame="#ffd36a" lines={[{ t: "TAIWAN + AT LEAST", s: 84, c: "#ffffff" }, { t: "ONE MORE FOREIGN WOMAN", s: 68, c: "#ffd36a" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(14.48, 20.41)} /><Room t={t} />
  <Person p={[-3.2, 0, -4.6]} h={5.0} look={press} f={f} pose={{ mood: "shock", arms: "point", lookX: 0.7 }} />
  <Person p={[2.8, 0, -4.4]} h={5.4} look={ceo} f={f} pose={{ mood: "worry", arms: "head", nerv: 0.6, lookX: -0.6 }} />
  <B t={t} at={14.58} until={17.4} frame="#38b6d9" lines={[{ t: "NYT + REUTERS + CNN", s: 82, c: "#8ae8ff" }, { t: "SOURCES SAY", s: 92, c: "#ffffff" }]} />
  <B t={t} at={17.5} until={20.34} frame="#e23b3b" lines={[{ t: "ON TOP OF AFFAIRS", s: 80, c: "#ffffff" }, { t: "ALREADY ACKNOWLEDGED", s: 70, c: "#ff9a9a" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(20.41, 27.45)} /><Room t={t} />
  <Person p={[-3.4, 0, -4.6]} h={5.2} look={law} f={f} pose={{ mood: "angry", arms: "point", lookX: 0.7 }} />
  <Person p={[0.4, 0, -4.4]} h={5.4} look={ceo} f={f} pose={{ mood: "gulp", arms: "down", hunch: 0.4 }} />
  <Person p={[3.8, 0, -4.8]} h={5.0} look={law2} f={f} pose={{ mood: "angry", arms: "point", lookX: -0.7 }} />
  <B t={t} at={20.51} until={24.2} frame="#e23b3b" lines={[{ t: "LAWMAKERS WORRY:", s: 84, c: "#ff9a9a" }, { t: "BLACKMAIL RISK?", s: 104, c: "#ffffff" }]} />
  <B t={t} at={24.3} until={27.38} frame="#ffd36a" lines={[{ t: "FOREIGN INFLUENCE", s: 84, c: "#ffd36a" }, { t: "OVER A CHIP GIANT?", s: 80, c: "#ffffff" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(27.45, 32.73)} /><Room t={t} />
  <Person p={[0, 0, -4.4]} h={5.4} look={law2} f={f} pose={{ mood: "deadpan", arms: "shrug" }} />
  <B t={t} at={27.55} until={30.1} frame="#38b6d9" lines={[{ t: "BEIJING DENIES", s: 104, c: "#8ae8ff" }, { t: "ALLEGED SPY LINKS", s: 80, c: "#ffffff" }]} />
  <B t={t} at={30.2} until={32.66} frame="#ffd36a" lines={[{ t: "REUTERS: NOT", s: 92, c: "#ffffff" }, { t: "INDEPENDENTLY VERIFIED", s: 64, c: "#ffd36a" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(32.73, 40.79)} /><Room t={t} />
  <Person p={[-2.6, 0, -4.4]} h={5.4} look={ceo} f={f} pose={{ mood: "deadpan", arms: "point", lookX: 0.6 }} />
  <Person p={[3.2, 0, -4.8]} h={5.0} look={press} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.7 }} />
  <B t={t} at={32.83} until={36.6} frame="#76b900" lines={[{ t: "BUT HERE IS THE TWIST", s: 72, c: "#76b900" }, { t: "SPOKESPERSON: ACCURATE", s: 68, c: "#ffffff" }]} />
  <B t={t} at={36.7} until={40.72} frame="#ffd36a" lines={[{ t: "NO OTHER AFFAIRS", s: 84, c: "#ffffff" }, { t: "AFTER 2023", s: 116, c: "#ffd36a" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(40.79, 46.26)} /><Room t={t} />
  <Person p={[0, 0, -4.2]} h={5.6} look={ceo} f={f} pose={{ mood: "worry", arms: "shrug", nerv: 0.5 }} />
  <B t={t} at={40.89} until={43.4} frame="#38b6d9" lines={[{ t: "NOTHING CONTRADICTS", s: 76, c: "#8ae8ff" }, { t: "THAT, THEY SAY", s: 84, c: "#ffffff" }]} />
  <B t={t} at={43.5} until={46.19} frame="#e23b3b" lines={[{ t: "SO WHEN DID THEY", s: 88, c: "#ffffff" }, { t: "REPORTEDLY HAPPEN?", s: 84, c: "#ff9a9a" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(46.26, 50.9)} /><Room t={t} />
  <Person p={[-3.0, 0, -4.6]} h={5.0} look={press} f={f} pose={{ mood: "shock", arms: "shrug", lookX: 0.7 }} />
  <Person p={[2.8, 0, -4.4]} h={5.4} look={law} f={f} pose={{ mood: "angry", arms: "point", lookX: -0.6 }} />
  <B t={t} at={46.36} until={48.6} frame="#ffd36a" lines={[{ t: "NO TIMELINE GIVEN", s: 92, c: "#ffd36a" }]} />
  <B t={t} at={48.7} until={50.83} frame="#38b6d9" lines={[{ t: "REPORTEDLY", s: 92, c: "#8ae8ff" }, { t: "NOT LONG-TERM", s: 96, c: "#ffffff" }]} />
</>);
const S9 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(50.9, 58.22)} /><Room t={t} />
  <Person p={[-2.8, 0, -4.4]} h={5.4} look={ceo} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.6 }} />
  <Person p={[3.2, 0, -4.8]} h={5.2} look={law} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.7 }} />
  <B t={t} at={51.0} until={54.4} frame="#e23b3b" lines={[{ t: "RESIGNED NOV 12", s: 100, c: "#ff9a9a" }, { t: "BACK AS CEO NOV 23", s: 76, c: "#ffffff" }]} />
  <B t={t} at={54.5} until={58.15} frame="#ffd36a" lines={[{ t: "AFTER TRUMP PRESSURE,", s: 72, c: "#ffffff" }, { t: "REPORTS SAY", s: 96, c: "#ffd36a" }]} />
</>);
const S10 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 64.4, 64.85, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(58.22, 66.0)} /><Room t={t} />
    <Person p={[-3.2, 0, -4.6]} h={5.2} look={law} f={f} pose={{ mood: "angry", arms: "point", lookX: 0.7 }} />
    <Person p={[3.2, 0, -4.4]} h={5.4} look={ceo} f={f} pose={{ mood: "worry", arms: "shrug", lookX: -0.6 }} />
    <B t={t} at={58.32} until={61.5} frame="#38b6d9" lines={[{ t: "HOW MUCH DID HE", s: 84, c: "#8ae8ff" }, { t: "REVEAL, AND WHEN?", s: 88, c: "#ffffff" }]} />
    <B t={t} at={61.6} until={64.3} frame="#76b900" lines={[{ t: "PRIVATE LIFE, OR", s: 88, c: "#ffffff" }, { t: "NATIONAL SECURITY RISK?", s: 68, c: "#76b900" }]} />
    {brandK > 0.02 ? <group position={[0, 8.6, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#0d1420" fg="#ffd36a" size={130} frame="#76b900" /></group> : null}
  </>);
};
const CUTS = [0, 5.56, 14.48, 20.41, 27.45, 32.73, 40.79, 46.26, 50.9, 58.22, 66.0];
export const TdnV93: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0d1420">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0d1420" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0d1420">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0d1420" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0d1420">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0d1420" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0d1420">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0d1420" trans="flash">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#0d1420">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#0d1420" trans="zoom">{(c) => <S10 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(118,185,0,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
