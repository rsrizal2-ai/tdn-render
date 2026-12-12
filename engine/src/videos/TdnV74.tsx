// TDN #74 — "74,000 Fans Booed Joshua's Win"
// SHORT 04:00 slot, premake 13 Dec 2026. YouTube + Instagram.
// Joshua beat Fury majority decision Cardiff, 116-112 x2 / 114-114,
// >74,000 crowd booed clinch-heavy fight + announced scores,
// Foster round-8 quote, body shot round 10, WBA super belt.
// CNN + The Ring 11-12 Dec 2026, verified 13 Dec.
// Hook-first, payoff near end. 720x1280 30fps, 1809 frames.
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


// Cardiff arena: stands with crowd dots, ring, ropes, belt.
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
const Belt = ({ p, s = 1 }: { p: V3; s?: number }) => (<group position={p} scale={[s, s, s]}>
  <Box p={[0, 0, 0]} s={[2.6, 0.85, 0.28]} color="#7a1f2b" line={1} />
  <Cyl p={[0, 0, 0.22]} rt={0.52} h={0.22} color="#ffd36a" line={1} rot={[Math.PI / 2, 0, 0]} />
  <Ball p={[-0.95, 0, 0.2]} r={0.2} color="#ffd36a" />
  <Ball p={[0.95, 0, 0.2]} r={0.2} color="#ffd36a" />
</group>);
const joshua: Look = { skin: "#6b3a22", body: "#e23b3b", outfit: "shirt", shirt: "#ffffff", hair: "short", hairColor: "#100a06", shoe: "#ffffff" };
const fury: Look = { skin: "#f0c8a8", body: "#2a7ad8", outfit: "shirt", shirt: "#ffffff", hair: "none", hairColor: "#3a2410", shoe: "#ffffff" };
const ref: Look = { skin: "#c98a5e", body: "#eef2f5", outfit: "shirt", shirt: "#111111", hair: "grey", hairColor: "#888888", shoe: "#111111" };
type Mode = "apart" | "clinch" | "bodyshot" | "ref" | "belt" | "scores";
const Cast = ({ t, f, mode = "apart" }: { t: number; f: number; mode?: Mode }) => {
  const clinch = mode === "clinch" || mode === "ref";
  const jx = clinch ? -1.3 : -2.7, fx = clinch ? 1.3 : 2.7;
  const bounce = Math.abs(Math.sin(t * 4.2)) * 0.14;
  return (<>
    <Lights warm="#ffe8c8" />
    <Floor kind="tile" a="#141e38" b="#0f1730" unit={2.6} w={58} d={48} />
    <Box p={[0, 6.6, -14.5]} s={[32, 13.2, 0.4]} color="#101a33" line={0} />
    <Crowd t={t} />
    <Ball p={[-6.4, 6.1, -8]} r={0.4} color="#ffd36a" />
    <Ball p={[6.4, 6.1, -8]} r={0.4} color="#8ae8ff" />
    <Ring />
    <Person p={[jx, 1.05 + bounce, -4.7]} h={4.35} look={joshua} f={f} pose={mode === "belt" ? { mood: "grin", arms: "up", lookX: 0.4 } : mode === "bodyshot" ? { mood: "angry", arms: "point", lookX: 0.8, hunch: 0.5 } : clinch ? { mood: "worry", arms: "chest", lookX: 0.7, hunch: 0.7 } : { mood: "angry", arms: "box", lookX: 0.7 }} />
    <Person p={[fx, 1.05 + bounce * 0.7, -4.7]} h={4.65} look={fury} f={f} pose={mode === "bodyshot" ? { mood: "shock", arms: "chest", lookX: -0.7, hunch: 0.9, sweat: 0.8 } : clinch ? { mood: "worry", arms: "chest", lookX: -0.7, hunch: 0.7 } : mode === "belt" ? { mood: "deadpan", arms: "shrug", lookX: -0.5 } : { mood: "grin", arms: "box", lookX: -0.7 }} />
    <Ball p={[jx + 0.98, 3.75 + bounce, -3.95]} r={0.34} color="#e23b3b" />
    <Ball p={[fx - 0.98, 3.95 + bounce * 0.7, -3.95]} r={0.34} color="#2a7ad8" />
    {mode === "ref" ? <Person p={[0, 1.05, -3.8]} h={3.7} look={ref} f={f} pose={{ mood: "angry", arms: "shrug", lookX: 0 }} /> : null}
    {mode === "belt" ? <Belt p={[jx, 5.95 + bounce, -4.1]} s={1.05} /> : null}
    {mode === "scores" ? <Belt p={[0, 1.6, -3.0]} s={1.25} /> : null}
  </>);
};
const B = ({ t, at, until, frame, lines }: { t: number; at: number; until: number; frame: string; lines: { t: string; s?: number; c?: string }[] }) => {
  const k = at <= 0 ? 1 : seg(t, at, at + 0.55, Easing.out(Easing.back(1.7)));
  return k > 0.02 && t < until ? <group position={[0, 12.4, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} frame={frame} lines={lines} /></group> : null;
};
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.9, 11.4], look: [0, 5.0, -6], fov: 60 }, { t: b, pos: [0, 4.7, 10.3], look: [0, 5.0, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 5.41)} /><Cast t={t} f={f} mode="clinch" />
  <B t={t} at={0} until={2.75} frame="#ffd36a" lines={[{ t: "74,000 FANS BOOED", s: 104, c: "#ffd36a" }, { t: "JOSHUA'S WIN", s: 104, c: "#eaf7ff" }]} />
  <B t={t} at={2.85} until={5.34} frame="#ff5a5a" lines={[{ t: "THREE-TIME", s: 104, c: "#eaf7ff" }, { t: "HEAVYWEIGHT CHAMPION", s: 72, c: "#ff9a9a" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(5.41, 9.63)} /><Cast t={t} f={f} mode="ref" />
  <B t={t} at={5.51} until={7.5} frame="#ffd36a" lines={[{ t: "WAIT FOR THE", s: 92, c: "#eaf7ff" }, { t: "REFEREE'S WORDS", s: 84, c: "#ffd36a" }]} />
  <B t={t} at={7.6} until={9.56} frame="#ff5a5a" lines={[{ t: "ROUND 8 SAYS", s: 92, c: "#ff9a9a" }, { t: "EVERYTHING", s: 104, c: "#eaf7ff" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(9.63, 18.4)} /><Cast t={t} f={f} mode={t < 15.7 ? "apart" : "scores"} />
  <B t={t} at={9.73} until={12.5} frame="#ffd36a" lines={[{ t: "A DECADE OF", s: 92, c: "#eaf7ff" }, { t: "BAD BLOOD", s: 112, c: "#ffd36a" }]} />
  <B t={t} at={12.6} until={15.6} frame="#38b6d9" lines={[{ t: "SOLD-OUT CARDIFF", s: 84, c: "#8ae8ff" }, { t: "JOSHUA vs FURY", s: 88, c: "#eaf7ff" }]} />
  <B t={t} at={15.7} until={18.33} frame="#ffd36a" lines={[{ t: "VACANT WBA SUPER", s: 80, c: "#ffd36a" }, { t: "BELT ON THE LINE", s: 80, c: "#eaf7ff" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(18.4, 25.5)} /><Cast t={t} f={f} mode="clinch" />
  <B t={t} at={18.5} until={21.2} frame="#ff5a5a" lines={[{ t: "TEN YEARS WAITING...", s: 76, c: "#eaf7ff" }, { t: "FOR CLINCHES", s: 100, c: "#ff9a9a" }]} />
  <B t={t} at={21.3} until={25.43} frame="#ffd36a" lines={[{ t: "THEY BOOED THE HOLDING", s: 68, c: "#ffd36a" }, { t: "NOT JUST THE RESULT", s: 72, c: "#eaf7ff" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(25.5, 32.07)} /><Cast t={t} f={f} mode="ref" />
  <B t={t} at={25.6} until={28.7} frame="#38b6d9" lines={[{ t: "REFEREE HOWARD FOSTER", s: 68, c: "#8ae8ff" }, { t: "STOPPED THE ACTION", s: 76, c: "#eaf7ff" }]} />
  <B t={t} at={28.8} until={32.0} frame="#ff5a5a" lines={[{ t: "\"THEY'RE BOOING YOU\"", s: 72, c: "#ff9a9a" }, { t: "\"LET'S HAVE A FIGHT\"", s: 72, c: "#eaf7ff" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(32.07, 37.25)} /><Cast t={t} f={f} mode="bodyshot" />
  <B t={t} at={32.17} until={34.8} frame="#ff7a2a" lines={[{ t: "BODY SHOT", s: 112, c: "#ffb27a" }, { t: "ROUND 10", s: 104, c: "#eaf7ff" }]} />
  <B t={t} at={34.9} until={37.18} frame="#ffd36a" lines={[{ t: "CLEAREST MOMENT OF", s: 72, c: "#eaf7ff" }, { t: "A MESSY NIGHT", s: 88, c: "#ffd36a" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(37.25, 43.93)} /><Cast t={t} f={f} mode="scores" />
  <B t={t} at={37.35} until={40.7} frame="#ffd36a" lines={[{ t: "116-112", s: 128, c: "#ffd36a" }, { t: "116-112 JOSHUA", s: 84, c: "#eaf7ff" }]} />
  <B t={t} at={40.8} until={43.86} frame="#38b6d9" lines={[{ t: "ONE CARD EVEN", s: 88, c: "#8ae8ff" }, { t: "114-114", s: 118, c: "#eaf7ff" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(43.93, 47.59)} /><Cast t={t} f={f} mode="clinch" />
  <B t={t} at={44.03} until={47.52} frame="#ff5a5a" lines={[{ t: "BOOED LOUDLY AGAIN", s: 76, c: "#ff9a9a" }, { t: "MAJORITY DECISION", s: 80, c: "#eaf7ff" }]} />
</>);
const S9 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(47.59, 55.04)} /><Cast t={t} f={f} mode="belt" />
  <B t={t} at={47.69} until={50.2} frame="#2fd46a" lines={[{ t: "JOSHUA 31-4", s: 104, c: "#8ae8a8" }, { t: "PAYOFF", s: 92, c: "#eaf7ff" }]} />
  <B t={t} at={50.3} until={52.4} frame="#38b6d9" lines={[{ t: "FURY 36-3-1", s: 104, c: "#8ae8ff" }, { t: "NEW OWNER", s: 92, c: "#eaf7ff" }]} />
  <B t={t} at={52.5} until={54.97} frame="#ffd36a" lines={[{ t: "USYK'S BELT HAS", s: 84, c: "#ffd36a" }, { t: "A NEW OWNER", s: 92, c: "#eaf7ff" }]} />
</>);
const S10 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(55.04, 58.86)} /><Cast t={t} f={f} mode="apart" />
  <B t={t} at={55.14} until={58.79} frame="#ffd36a" lines={[{ t: "CHAMPION CROWNED, OR", s: 72, c: "#eaf7ff" }, { t: "A DECADE BOOED?", s: 84, c: "#ffd36a" }]} />
</>);
const S11 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 59.0, 59.55, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(58.86, 60.3)} /><Cast t={t} f={f} mode="belt" />
    {brandK > 0.02 ? <group position={[0, 8.6, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#0a2a42" fg="#ffd36a" size={130} frame="#2a9ad8" /></group> : null}
  </>);
};
const CUTS = [0, 5.41, 9.63, 18.4, 25.5, 32.07, 37.25, 43.93, 47.59, 55.04, 58.86, 60.3];
export const TdnV74: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#101a33">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0d1530" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#101a33">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0d1530" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#101a33">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0d1530" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#101a33">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0d1530" trans="flash">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#101a33" trans="zoom">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#0d1530">{(c) => <S10 {...c} />}</Scene>
      <Scene start={CUTS[10]} end={CUTS[11]} bg="#0a1226" trans="zoom">{(c) => <S11 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,200,120,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
