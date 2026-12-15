// TDN #89 — "3,535 Cops. One Verdict: Sara Duterte"
// SHORT 22:00 batch 16 Dec 2026, YouTube only. Premake catch-up render
// under Rizal's explicit 16 Dec 01:42 WITA approval for flagged
// tdn-render work (batch 16 Dec).
// PNA + BusinessMirror 15 Dec, Manila Times 13 Dec, Asia Today 14 Dec.
// Hook-first, payoff near end. 720x1280 30fps, 2166 frames.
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#0a1024", frame = "#e23b3b" }) => (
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

const sara: Look = { skin: "#e8b98a", body: "#1e7a3c", outfit: "blazer", shirt: "#1e7a3c", hair: "bob", hairColor: "#14100c", shoe: "#222222" };
const cop: Look = { skin: "#d99e6a", body: "#1b3a8f", outfit: "shirt", shirt: "#1b3a8f", hair: "short", hairColor: "#100a06", hat: "#12265e", badge: "#ffd36a", shoe: "#111111" };
const judge: Look = { skin: "#e8b98a", body: "#1a1a22", outfit: "suit", shirt: "#1a1a22", tie: "#e23b3b", hair: "grey", shoe: "#111111" };
const pros: Look = { skin: "#c98a5e", body: "#5a2a8f", outfit: "suit", shirt: "#5a2a8f", tie: "#ffd36a", hair: "short", hairColor: "#100a06", glasses: true, shoe: "#222222" };

const Senate = ({ t }: { t: number }) => (<>
  <Lights warm="#ffe8c8" />
  <Box p={[0, 7.5, -15]} s={[34, 15, 0.4]} color="#101c3f" line={0} />
  {/* Philippine flag stripes on back wall */}
  <Box p={[0, 13.6, -14.7]} s={[30, 1.1, 0.2]} color="#1b3a8f" line={0} />
  <Box p={[0, 12.5, -14.7]} s={[30, 1.1, 0.2]} color="#e23b3b" line={0} />
  <Ball p={[-12.5, 13.05, -14.5]} r={0.75} color="#ffd36a" />
  {/* columns */}
  {[-8.5, -5.2, 5.2, 8.5].map((x) => <group key={x} position={[x, 0, -12.5]}>
    <Cyl p={[0, 5.5, 0]} rt={0.62} h={11} color="#e8e2d4" line={1} />
    <Box p={[0, 11.3, 0]} s={[1.8, 0.6, 1.8]} color="#d8cfb8" line={1} />
    <Box p={[0, 0.3, 0]} s={[1.8, 0.6, 1.8]} color="#d8cfb8" line={1} />
  </group>)}
  {/* judges bench */}
  <Box p={[0, 1.5, -10.8]} s={[15, 3.0, 1.6]} color="#4a2f18" line={1} />
  <Box p={[0, 3.15, -10.8]} s={[15.6, 0.35, 1.9]} color="#6a4526" line={1} />
  {[-5.4, -3.6, -1.8, 0, 1.8, 3.6, 5.4].map((x, i) => (
    <Ball key={x} p={[x, 3.95 + Math.abs(Math.sin(t * 2 + i * 1.3)) * 0.12, -10.8]} r={0.42} color={["#e8b98a", "#d99e6a", "#c98a5e"][i % 3]} />
  ))}
  <Sign p={[0, 9.6, -12.4]} s={[7.6, 1.0]} text="SENATE" bg="#101c3f" fg="#ffd36a" size={150} frame="#ffd36a" />
  <Floor kind="tile" a="#2a3350" b="#232b45" unit={2.4} w={60} d={48} />
  {/* steps */}
  <Box p={[0, 0.18, -8.2]} s={[16, 0.36, 1.4]} color="#3a4568" line={1} />
  <Box p={[0, 0.1, -6.9]} s={[16, 0.2, 1.4]} color="#323d5e" line={1} />
</>);

const CopRow = ({ t, f, n = 5 }: { t: number; f: number; n?: number }) => (<>
  {Array.from({ length: n }, (_, i) => {
    const x = (i - (n - 1) / 2) * 2.2;
    return <Person key={i} p={[x, 0, -6.2 - (i % 2) * 0.5]} h={4.3} look={cop} f={f} pose={{ mood: "worry", arms: "down" }} />;
  })}
</>);
const Gavel = ({ t, x = 3.4 }: { t: number; x?: number }) => (
  <group position={[x, 2.6 + Math.abs(Math.sin(t * 2.6)) * 0.5, -5.6]} rotation={[0, 0, -0.5 + Math.sin(t * 2.6) * 0.35]}>
    <Cyl p={[0, 0.7, 0]} rt={0.42} h={1.5} color="#8a5a2a" line={1} />
    <Cyl p={[0, -0.55, 0]} rt={0.13} h={1.7} color="#6a4526" line={1} />
  </group>
);
const MoneyStack = ({ t, x = 3.2 }: { t: number; x?: number }) => (
  <group position={[x, Math.sin(t * 2.2) * 0.06, -5.6]}>
    {[0, 1, 2, 3].map((i) => <Box key={i} p={[0, 0.55 + i * 0.62, 0]} s={[2.3 - i * 0.18, 0.55, 1.5]} color={i % 2 ? "#2fae4e" : "#38c95e"} line={1} />)}
    <Ball p={[0, 3.35, 0]} r={0.5} color="#ffd36a" />
  </group>
);

const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 5.83)} /><Senate t={t} /><CopRow t={t} f={f} />
  <Person p={[0, 0, -3.9]} h={5.4} look={sara} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5 }} />
  <B t={t} at={0} until={5.76} frame="#e23b3b" lines={[{ t: "3,535 COPS", s: 150, c: "#ffd36a" }, { t: "ONE VERDICT", s: 104, c: "#ffffff" }, { t: "SARA DUTERTE", s: 84, c: "#ff9a9a" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(5.83, 13.6)} /><Senate t={t} /><CopRow t={t} f={f} n={7} />
  <B t={t} at={5.93} until={9.4} frame="#e23b3b" lines={[{ t: "NATIONWIDE FULL ALERT", s: 70, c: "#ffffff" }, { t: "DECEMBER 15", s: 110, c: "#ffd36a" }]} />
  <B t={t} at={9.5} until={13.53} frame="#38b6d9" lines={[{ t: "3,535 OFFICERS", s: 96, c: "#8ae8ff" }, { t: "METRO MANILA + SENATE", s: 66, c: "#ffffff" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(13.6, 20.49)} /><Senate t={t} />
  <Person p={[-2.8, 0, -4.4]} h={5.0} look={cop} f={f} pose={{ mood: "worry", arms: "point", lookX: 0.7 }} />
  <Person p={[2.9, 0, -4.4]} h={5.0} look={judge} f={f} pose={{ mood: "worry", arms: "shrug", lookX: -0.7 }} />
  <B t={t} at={13.7} until={17.3} frame="#e23b3b" lines={[{ t: "FIREARMS PERMITS", s: 84, c: "#ffffff" }, { t: "SUSPENDED TO DEC 17", s: 72, c: "#ff9a9a" }]} />
  <B t={t} at={17.4} until={20.42} frame="#ffd36a" lines={[{ t: "NO SERIOUS THREAT", s: 84, c: "#ffd36a" }, { t: "RECEIVED — POLICE", s: 72, c: "#ffffff" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(20.49, 25.51)} /><Senate t={t} /><Gavel t={t} />
  <Person p={[-3.0, 0, -4.5]} h={5.0} look={pros} f={f} pose={{ mood: "grin", arms: "point", lookX: 0.7 }} />
  <Person p={[0.4, 0, -4.2]} h={5.2} look={sara} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  <B t={t} at={20.59} until={22.6} frame="#ffd36a" lines={[{ t: "WHY THE", s: 96, c: "#ffffff" }, { t: "SHOW OF FORCE?", s: 96, c: "#ffd36a" }]} />
  <B t={t} at={22.7} until={25.44} frame="#e23b3b" lines={[{ t: "DEC 16: CLOSING", s: 84, c: "#ffffff" }, { t: "ARGUMENTS", s: 110, c: "#ff9a9a" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(25.51, 32.41)} /><Senate t={t} />
  <Person p={[-2.9, 0, -4.5]} h={5.1} look={judge} f={f} pose={{ mood: "worry", arms: "up", lookX: 0.6 }} />
  <Person p={[2.9, 0, -4.5]} h={5.1} look={sara} f={f} pose={{ mood: "gulp", arms: "head", nerv: 0.6, sweat: 0.6, lookX: -0.6 }} />
  <B t={t} at={25.61} until={29.0} frame="#e23b3b" lines={[{ t: "DEC 17, 1 P.M.", s: 110, c: "#ffd36a" }, { t: "SENATOR-JUDGES VOTE", s: 70, c: "#ffffff" }]} />
  <B t={t} at={29.1} until={32.34} frame="#38b6d9" lines={[{ t: "ONE BY ONE", s: 96, c: "#8ae8ff" }, { t: "ONLY ARTICLE II LEFT", s: 72, c: "#ffffff" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(32.41, 38.66)} /><Senate t={t} /><MoneyStack t={t} />
  <Person p={[-2.9, 0, -4.5]} h={5.1} look={pros} f={f} pose={{ mood: "grin", arms: "point", lookX: 0.7 }} />
  <B t={t} at={32.51} until={36.0} frame="#2fae4e" lines={[{ t: "ALLEGED:", s: 80, c: "#ffffff" }, { t: "817 MILLION PESOS", s: 84, c: "#7dff9a" }]} />
  <B t={t} at={36.1} until={38.59} frame="#e23b3b" lines={[{ t: "UNEXPLAINED WEALTH", s: 76, c: "#ff9a9a" }, { t: "+ ASSET FAILURES", s: 76, c: "#ffffff" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(38.66, 48.01)} /><Senate t={t} />
  <Person p={[-2.9, 0, -4.5]} h={5.1} look={sara} f={f} pose={{ mood: "worry", arms: "shrug", lookX: 0.6 }} />
  <Person p={[2.9, 0, -4.5]} h={5.0} look={pros} f={f} pose={{ mood: "worry", arms: "down", hunch: 0.35, lookX: -0.7 }} />
  <B t={t} at={38.76} until={42.6} frame="#ffd36a" lines={[{ t: "DUTERTE DISPUTES IT", s: 76, c: "#ffd36a" }, { t: "TESTIFIED DEC 4", s: 84, c: "#ffffff" }]} />
  <B t={t} at={42.7} until={47.94} frame="#38b6d9" lines={[{ t: "3 CHARGES WITHDRAWN", s: 72, c: "#8ae8ff" }, { t: "ALL RIDES ON ONE ARTICLE", s: 62, c: "#ffffff" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(48.01, 51.3)} /><Senate t={t} /><Gavel t={t} x={-3.4} />
  <Person p={[0.6, 0, -4.2]} h={5.4} look={sara} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.6 }} />
  <B t={t} at={48.11} until={51.23} frame="#e23b3b" lines={[{ t: "FIRST PHILIPPINE VP", s: 80, c: "#ffffff" }, { t: "EVER IMPEACHED", s: 96, c: "#ff9a9a" }]} />
</>);
const S9 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(51.3, 57.47)} /><Senate t={t} />
  <Person p={[-2.9, 0, -4.5]} h={5.1} look={judge} f={f} pose={{ mood: "worry", arms: "point", lookX: 0.6 }} />
  <Person p={[2.9, 0, -4.5]} h={5.1} look={sara} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.6, lookX: -0.6 }} />
  <B t={t} at={51.4} until={54.9} frame="#ffd36a" lines={[{ t: "CONVICTION NEEDS", s: 80, c: "#ffffff" }, { t: "TWO-THIRDS", s: 116, c: "#ffd36a" }]} />
  <B t={t} at={55.0} until={57.4} frame="#e23b3b" lines={[{ t: "EXPECTED:", s: 80, c: "#ffffff" }, { t: "14 GUILTY VOTES", s: 96, c: "#ff9a9a" }]} />
</>);
const S10 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(57.47, 63.14)} /><Senate t={t} /><Gavel t={t} />
  <Person p={[-3.0, 0, -4.5]} h={5.0} look={judge} f={f} pose={{ mood: "worry", arms: "shrug", lookX: 0.7 }} />
  <Person p={[0.2, 0, -4.2]} h={5.3} look={sara} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5 }} />
  <B t={t} at={57.57} until={60.0} frame="#2fae4e" lines={[{ t: "FALL SHORT:", s: 88, c: "#ffffff" }, { t: "ACQUITTED", s: 116, c: "#7dff9a" }]} />
  <B t={t} at={60.1} until={63.07} frame="#e23b3b" lines={[{ t: "REACH 14: REMOVED", s: 80, c: "#ff9a9a" }, { t: "+ BARRED FOR LIFE", s: 80, c: "#ffffff" }]} />
</>);
const S11 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 71.2, 71.65, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(63.14, 72.19)} /><Senate t={t} /><CopRow t={t} f={f} />
    <Person p={[0, 0, -3.9]} h={5.4} look={sara} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5 }} />
    <B t={t} at={63.24} until={65.9} frame="#ffd36a" lines={[{ t: "NOT JUST A VERDICT", s: 84, c: "#ffd36a" }, { t: "TOMORROW DECIDES", s: 76, c: "#ffffff" }]} />
    <B t={t} at={66.0} until={71.1} frame="#e23b3b" lines={[{ t: "3,535 COPS. 1 ARTICLE.", s: 72, c: "#ffffff" }, { t: "14 VOTES: SARA DUTERTE", s: 72, c: "#ff9a9a" }]} />
    {brandK > 0.02 ? <group position={[0, 8.6, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#101c3f" fg="#ffd36a" size={130} frame="#e23b3b" /></group> : null}
  </>);
};
const CUTS = [0, 5.83, 13.6, 20.49, 25.51, 32.41, 38.66, 48.01, 51.3, 57.47, 63.14, 72.19];
export const TdnV89: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#101c3f">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101c3f" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#101c3f">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#101c3f" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#101c3f">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#101c3f" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#101c3f">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#101c3f" trans="flash">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#101c3f">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#101c3f" trans="zoom">{(c) => <S10 {...c} />}</Scene>
      <Scene start={CUTS[10]} end={CUTS[11]} bg="#101c3f">{(c) => <S11 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(90,140,255,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
