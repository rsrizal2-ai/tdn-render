// TDN #94 — "415-5. Trump Overruled on Epstein"
// SHORT 04:00 batch 18 Dec 2026. YouTube + Instagram.
// USA TODAY + CNN + WSJ + The Times, Dec 17 2026. Senate had NOT voted yet; no claim bill is law.
// Sober process framing: no victim identification, no graphic detail, no comedy.
// Hook-first, payoff near end. 720x1280 30fps, 1914 frames.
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

const pres: Look = { skin: "#f0b98a", body: "#1b2a52", outfit: "suit", shirt: "#1b2a52", hair: "short", hairColor: "#e8c85a", shoe: "#111111" };
const law: Look = { skin: "#f0c8a0", body: "#24365e", outfit: "suit", shirt: "#24365e", hair: "short", hairColor: "#2a1a0e", shoe: "#111111" };
const law2: Look = { skin: "#a06a42", body: "#5e2436", outfit: "blazer", shirt: "#5e2436", hair: "bob", hairColor: "#100a06", shoe: "#222222" };
const press: Look = { skin: "#fbe3c8", body: "#2e7a6e", outfit: "shirt", shirt: "#2e7a6e", hair: "bob", hairColor: "#1b1b2a", shoe: "#ffffff" };

const Room = ({ t }: { t: number }) => (<>
  <Lights warm="#ffe9c8" />
  <Box p={[0, 7.5, -15]} s={[34, 15, 0.4]} color="#141c30" line={0} />
  {[-8, -4, 0, 4, 8].map((x) => <Box key={x} p={[x, 6.5, -14.6]} s={[1.1, 13, 0.3]} color="#2a3a5c" line={1} />)}
  <Sign p={[0, 10.6, -14.2]} s={[10.5, 1.1]} text="U.S. HOUSE" bg="#141c30" fg="#ffd36a" size={120} frame="#e23b3b" />
  {/* flag stripes panel */}
  <group position={[-6.4, 6.2, -11]} rotation={[0, 0.3, 0]}>
    {[0, 1, 2, 3, 4].map((i) => <Box key={i} p={[0, 1.6 - i * 0.8, 0]} s={[3.2, 0.78, 0.18]} color={i % 2 ? "#f2f2f2" : "#b22234"} line={0} />)}
    <Box p={[-0.85, 1.2, 0.12]} s={[1.5, 1.6, 0.18]} color="#1b2a52" line={0} />
  </group>
  {/* sealed file boxes with redaction bars */}
  <group position={[5.8, 0, -9.2]} rotation={[0, -0.25, 0]}>
    {[0, 1, 2].map((i) => <group key={i} position={[0, 0.75 + i * 1.5, 0]}>
      <Box p={[0, 0, 0]} s={[3.0, 1.45, 2.0]} color="#c8b088" line={1} />
      <Box p={[0, 0.25, 1.02]} s={[2.0, 0.32, 0.06]} color="#141414" line={0} />
      <Box p={[-0.3, -0.3, 1.02]} s={[1.4, 0.32, 0.06]} color="#141414" line={0} />
    </group>)}
    <Sign p={[0, 5.1, 0.6]} s={[2.8, 0.8]} text="FILES" bg="#141c30" fg="#ffd36a" size={150} frame="#e23b3b" />
  </group>
  {/* chamber desk */}
  <Box p={[0, 1.55, -7.6]} s={[13, 0.35, 1.6]} color="#4a3220" line={1} />
  <Box p={[0, 0.75, -7.6]} s={[13, 1.3, 1.2]} color="#38260f" line={1} />
  {[-4.5, 0, 4.5].map((x) => <group key={x}><Cyl p={[x, 2.15, -7.4]} rt={0.06} h={0.9} color="#222222" line={0} /><Ball p={[x, 2.65, -7.4]} r={0.17} color="#111111" /></group>)}
  <Floor kind="tile" a="#2c3852" b="#212c42" unit={2.4} w={60} d={48} />
</>);

const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 5.47)} /><Room t={t} />
  <Person p={[0, 0, -4.2]} h={5.6} look={pres} f={f} pose={{ mood: "shock", arms: "down", nerv: 0.5 }} />
  <B t={t} at={0} until={3.4} frame="#e23b3b" lines={[{ t: "415-5", s: 150, c: "#ffd36a" }, { t: "TRUMP OVERRULED", s: 84, c: "#ffffff" }, { t: "EPSTEIN FILES", s: 84, c: "#ff9a9a" }]} />
  <B t={t} at={3.5} until={5.4} frame="#38b6d9" lines={[{ t: "THE SENATE", s: 96, c: "#ffffff" }, { t: "IS NEXT", s: 110, c: "#8ae8ff" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(5.47, 10.53)} /><Room t={t} />
  <Person p={[-2.8, 0, -4.4]} h={5.4} look={pres} f={f} pose={{ mood: "worry", arms: "shrug", lookX: 0.6 }} />
  <Person p={[3.2, 0, -4.8]} h={5.0} look={law} f={f} pose={{ mood: "deadpan", arms: "point", lookX: -0.7 }} />
  <B t={t} at={5.57} until={8.2} frame="#e23b3b" lines={[{ t: "ONLY 5 REPUBLICANS", s: 80, c: "#ffffff" }, { t: "SUSTAINED HIS VETO", s: 80, c: "#ff9a9a" }]} />
  <B t={t} at={8.3} until={10.46} frame="#ffd36a" lines={[{ t: "A RARE BIPARTISAN", s: 80, c: "#ffffff" }, { t: "REBUKE", s: 116, c: "#ffd36a" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(10.53, 19.32)} /><Room t={t} />
  <Person p={[0, 0, -4.2]} h={5.6} look={pres} f={f} pose={{ mood: "deadpan", arms: "point" }} />
  <B t={t} at={10.63} until={14.6} frame="#38b6d9" lines={[{ t: "MINUTES BEFORE", s: 88, c: "#ffffff" }, { t: "MIDNIGHT: VETO", s: 96, c: "#8ae8ff" }]} />
  <B t={t} at={14.7} until={19.25} frame="#e23b3b" lines={[{ t: "EPSTEIN FILES", s: 92, c: "#ffffff" }, { t: "TRANSPARENCY ACT II", s: 76, c: "#ff9a9a" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(19.32, 24.24)} /><Room t={t} />
  <Person p={[-3.0, 0, -4.6]} h={5.0} look={law} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.6 }} />
  <Person p={[3.0, 0, -4.6]} h={5.0} look={law2} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.6 }} />
  <B t={t} at={19.42} until={21.9} frame="#ffd36a" lines={[{ t: "FIRST PASS: 419-4", s: 92, c: "#ffd36a" }, { t: "IN THE HOUSE", s: 88, c: "#ffffff" }]} />
  <B t={t} at={22.0} until={24.17} frame="#38b6d9" lines={[{ t: "SENATE:", s: 96, c: "#ffffff" }, { t: "UNANIMOUS", s: 110, c: "#8ae8ff" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(24.24, 32.21)} /><Room t={t} />
  <Person p={[-3.4, 0, -4.6]} h={5.0} look={law} f={f} pose={{ mood: "deadpan", arms: "point", lookX: 0.7 }} />
  <Person p={[0.2, 0, -4.4]} h={5.2} look={press} f={f} pose={{ mood: "shock", arms: "shrug" }} />
  <Person p={[3.8, 0, -4.8]} h={5.0} look={law2} f={f} pose={{ mood: "deadpan", arms: "point", lookX: -0.7 }} />
  <B t={t} at={24.34} until={28.2} frame="#ffd36a" lines={[{ t: "WHO COULD SUE", s: 88, c: "#ffffff" }, { t: "THE JUSTICE DEPT?", s: 84, c: "#ffd36a" }]} />
  <B t={t} at={28.3} until={32.14} frame="#38b6d9" lines={[{ t: "CONGRESS, PROSECUTORS,", s: 68, c: "#ffffff" }, { t: "SURVIVORS", s: 100, c: "#8ae8ff" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(32.21, 41.77)} /><Room t={t} />
  <Person p={[-2.8, 0, -4.4]} h={5.4} look={pres} f={f} pose={{ mood: "angry", arms: "point", lookX: 0.6 }} />
  <Person p={[3.2, 0, -4.8]} h={5.0} look={law} f={f} pose={{ mood: "deadpan", arms: "shrug", lookX: -0.7 }} />
  <B t={t} at={32.31} until={36.4} frame="#e23b3b" lines={[{ t: "TRUMP: \"UNCONSTITUTIONAL\"", s: 64, c: "#ff9a9a" }, { t: "VETO AGAIN AND AGAIN", s: 76, c: "#ffffff" }]} />
  <B t={t} at={36.5} until={41.7} frame="#38b6d9" lines={[{ t: "DOJ: ALREADY COMPLIED", s: 72, c: "#8ae8ff" }, { t: "MILLIONS OF PAGES", s: 84, c: "#ffffff" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(41.77, 47.68)} /><Room t={t} />
  <Person p={[0, 0, -4.2]} h={5.4} look={law2} f={f} pose={{ mood: "grin", arms: "point" }} />
  <B t={t} at={41.87} until={44.6} frame="#ffd36a" lines={[{ t: "BUT HERE'S THE TWIST", s: 76, c: "#ffd36a" }, { t: "SENATE TWO-THIRDS =", s: 84, c: "#ffffff" }]} />
  <B t={t} at={44.7} until={47.61} frame="#e23b3b" lines={[{ t: "NO SECOND", s: 104, c: "#ffffff" }, { t: "VETO", s: 130, c: "#ff9a9a" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(47.68, 51.84)} /><Room t={t} />
  <Person p={[-2.8, 0, -4.4]} h={5.4} look={pres} f={f} pose={{ mood: "gulp", arms: "down", hunch: 0.4, lookX: 0.6 }} />
  <Person p={[3.2, 0, -4.8]} h={5.0} look={law} f={f} pose={{ mood: "grin", arms: "point", lookX: -0.7 }} />
  <B t={t} at={47.78} until={50.0} frame="#38b6d9" lines={[{ t: "LAW WITHOUT", s: 96, c: "#ffffff" }, { t: "TRUMP'S SIGNATURE", s: 80, c: "#8ae8ff" }]} />
  <B t={t} at={50.1} until={51.77} frame="#ffd36a" lines={[{ t: "NEVER RETURNS", s: 92, c: "#ffd36a" }, { t: "TO HIS DESK", s: 96, c: "#ffffff" }]} />
</>);
const S9 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(51.84, 57.91)} /><Room t={t} />
  <Person p={[0, 0, -4.2]} h={5.4} look={law} f={f} pose={{ mood: "deadpan", arms: "point" }} />
  <B t={t} at={51.94} until={54.8} frame="#ffd36a" lines={[{ t: "THUNE: VOTE", s: 100, c: "#ffffff" }, { t: "AS SOON AS POSSIBLE", s: 76, c: "#ffd36a" }]} />
  <B t={t} at={54.9} until={57.84} frame="#38b6d9" lines={[{ t: "THAT CHAMBER WAS", s: 84, c: "#ffffff" }, { t: "UNANIMOUS BEFORE", s: 84, c: "#8ae8ff" }]} />
</>);
const S10 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 62.2, 62.65, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(57.91, 63.79)} /><Room t={t} />
    <Person p={[-3.2, 0, -4.6]} h={5.2} look={law} f={f} pose={{ mood: "deadpan", arms: "point", lookX: 0.7 }} />
    <Person p={[3.2, 0, -4.4]} h={5.4} look={pres} f={f} pose={{ mood: "worry", arms: "shrug", lookX: -0.6 }} />
    <B t={t} at={58.01} until={60.6} frame="#38b6d9" lines={[{ t: "FORCING THE FILES OPEN?", s: 72, c: "#8ae8ff" }]} />
    <B t={t} at={60.7} until={63.72} frame="#e23b3b" lines={[{ t: "OR A FIGHT OVER", s: 84, c: "#ffffff" }, { t: "WHAT STAYS HIDDEN?", s: 84, c: "#ff9a9a" }]} />
    {brandK > 0.02 ? <group position={[0, 8.6, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#141c30" fg="#ffd36a" size={130} frame="#e23b3b" /></group> : null}
  </>);
};
const CUTS = [0, 5.47, 10.53, 19.32, 24.24, 32.21, 41.77, 47.68, 51.84, 57.91, 63.79];
export const TdnV94: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#141c30">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#141c30" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#141c30">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#141c30" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#141c30">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#141c30" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#141c30" trans="flash">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#141c30">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#141c30" trans="zoom">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#141c30" trans="flash">{(c) => <S10 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(226,59,59,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
