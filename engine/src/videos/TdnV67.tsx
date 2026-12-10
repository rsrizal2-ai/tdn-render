// TDN #67 — "0-2 in Four Minutes"
// SHORT 10:00 slot, premake 11 Dec 2026. YouTube + Instagram.
// Mbappe scored inside 90 seconds and Diomande doubled it two minutes
// later as Real Madrid beat Arsenal 4-2 at the Emirates on 9 Dec 2026;
// first home team in Champions League history to trail 0-2 inside four
// minutes; Mbappe scored or assisted in 12 straight UCL starts, passing
// Cristiano Ronaldo's 11-game run. Madrid 6/6 wins, 22 goals, last 16;
// Arsenal ninth. Verified 11 Dec 2026 (Reuters; Arsenal.com).
// Hook-first, payoff near end. Generic toon stand-ins, no real
// face/logo likeness. 9:16 720x1280 30fps, 1854 frames (61.72 s).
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
const star: Look = { skin: "#8a5a3b", body: "#f5f7fa", outfit: "suit", shirt: "#ffd36a", hair: "short", hairColor: "#101014", shoe: "#ffd36a" };
const white2: Look = { skin: "#c98f5f", body: "#e8ecf4", outfit: "suit", shirt: "#243a6e", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const red: Look = { skin: "#e8b98d", body: "#c8102e", outfit: "suit", shirt: "#f5f7fa", hair: "short", hairColor: "#2a1c12", shoe: "#f5f7fa" };
const red2: Look = { skin: "#8a5a3b", body: "#a50d26", outfit: "suit", shirt: "#f5f7fa", hair: "bob", hairColor: "#101014", shoe: "#0c0c12" };
const keeper: Look = { skin: "#e8b98d", body: "#0e6e7a", outfit: "suit", shirt: "#bfeef5", hair: "short", hairColor: "#2a1c12", shoe: "#0c0c12" };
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#0a1030", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const Crowd = ({ seed = 1 }: { seed?: number }) => (<>
  {Array.from({ length: 80 }, (_, i) => {
    const x = ((i * 41 + seed * 53) % 240) / 10 - 12, y = 6.2 + ((i * 29 + seed * 17) % 55) / 10, s = 0.16 + ((i * 13) % 4) * 0.05;
    return <Box key={i} p={[x, y, -11.2]} s={[s, s * 1.3, 0.05]} color={["#c8102e", "#f5f7fa", "#ffd36a", "#ff8aa8"][i % 4]} line={0} />;
  })}
</>);
// Goal frame right, ball arcs in on a loop, pitch markings.
const Goal = ({ t }: { t: number }) => {
  const ph = (t % 2.6) / 2.6, bx = 0.6 + ph * 4.6, by = 0.5 + Math.sin(ph * Math.PI) * 2.4;
  return (<>
    <Box p={[3.4, 2.2, -6.4]} s={[0.22, 4.4, 0.22]} color="#f5f7fa" line={1} />
    <Box p={[6.6, 2.2, -6.4]} s={[0.22, 4.4, 0.22]} color="#f5f7fa" line={1} />
    <Box p={[5.0, 4.45, -6.4]} s={[3.45, 0.22, 0.22]} color="#f5f7fa" line={1} />
    {[-1.2, -0.6, 0, 0.6, 1.2].map((dx, i) => <Box key={i} p={[5.0 + dx, 2.2, -6.75]} s={[0.04, 4.3, 0.04]} color="#cfd8e8" line={0} />)}
    {[1.1, 2.2, 3.3].map((y, i) => <Box key={i} p={[5.0, y, -6.75]} s={[3.3, 0.04, 0.04]} color="#cfd8e8" line={0} />)}
    <Ball p={[bx, by, -5.4]} r={0.4} color="#f5f7fa" />
    <Box p={[0, 0.03, -4.4]} s={[14, 0.06, 0.18]} color="#f5f7fa" line={0} />
    <Cyl p={[-1.6, 0.04, -4.4]} rt={1.6} rb={1.6} h={0.05} color="#1e7a3a" line={1} />
  </>);
};
const Cast = ({ t, f, seed, homeMood = "shock", starMood = "grin" }: { t: number; f: number; seed: number; homeMood?: string; starMood?: string }) => (<>
  <Lights warm="#ffe8c8" />
  <Floor kind="tile" a="#1e7a3a" b="#17632e" unit={2.6} w={58} d={48} />
  <Crowd seed={seed} />
  <Goal t={t} />
  <Person p={[1.4, 0, -4.6]} h={5.4} look={star} f={f} pose={{ mood: starMood as never, arms: "point", lookX: 0.7 }} />
  <Person p={[-1.4, 0, -3.6]} h={4.7} look={white2} f={f} pose={{ mood: "grin", arms: "point", lookX: 0.6 }} />
  <Person p={[-3.6, 0, -4.4]} h={4.6} look={red} f={f} pose={{ mood: homeMood as never, arms: "chest", lookX: 0.5 }} />
  <Person p={[-0.4, 0, -6.6]} h={4.5} look={red2} f={f} pose={{ mood: homeMood as never, arms: "chest", lookX: 0.4 }} />
  <Person p={[4.9, 0, -6.0]} h={4.6} look={keeper} f={f} pose={{ mood: "shock", arms: "point", lookX: -0.4 }} />
</>);
const B = ({ t, at, until, frame, lines }: { t: number; at: number; until: number; frame: string; lines: { t: string; s?: number; c?: string }[] }) => {
  const k = at <= 0 ? 1 : seg(t, at, at + 0.55, Easing.out(Easing.back(1.7)));
  return k > 0.02 && t < until ? <group position={[0, 12.8, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} frame={frame} lines={lines} /></group> : null;
};
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.6, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: b, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 5.48)} /><Cast t={t} f={f} seed={1} />
  <B t={t} at={0} until={2.8} frame="#ff5a5a" lines={[{ t: "0-2 IN FOUR", s: 128, c: "#ffd36a" }, { t: "MINUTES", s: 128, c: "#f5f7fa" }]} />
  <B t={t} at={2.85} until={5.42} frame="#ffd36a" lines={[{ t: "MBAPPE vs ARSENAL", s: 72, c: "#f5f7fa" }, { t: "RECORD BROKEN?", s: 80, c: "#ffd36a" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(5.48, 11.79)} /><Cast t={t} f={f} seed={2} />
  <B t={t} at={5.55} until={8.6} frame="#7ab8ff" lines={[{ t: "AT THE EMIRATES", s: 72, c: "#f5f7fa" }, { t: "90 SECONDS: 0-1", s: 84, c: "#8ae8ff" }]} />
  <B t={t} at={8.7} until={11.72} frame="#ff5a5a" lines={[{ t: "DIOMANDE", s: 104, c: "#f5f7fa" }, { t: "0-2 ALREADY", s: 88, c: "#ff9a9a" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(11.79, 16.12)} /><Cast t={t} f={f} seed={3} />
  <B t={t} at={11.85} until={14.1} frame="#ffd36a" lines={[{ t: "FIRST HOME TEAM", s: 76, c: "#f5f7fa" }, { t: "EVER 0-2 THAT FAST", s: 64, c: "#ffd36a" }]} />
  <B t={t} at={14.2} until={16.05} frame="#ff5a5a" lines={[{ t: "CHAMPIONS LEAGUE", s: 68, c: "#ff9a9a" }, { t: "HISTORY", s: 110, c: "#f5f7fa" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(16.12, 21.26)} /><Cast t={t} f={f} seed={4} homeMood="grin" />
  <B t={t} at={16.2} until={19.0} frame="#2fd46a" lines={[{ t: "ODEGAARD 13'", s: 92, c: "#f5f7fa" }, { t: "1-2: HOPE LIVES", s: 76, c: "#8ae8a8" }]} />
  <B t={t} at={19.1} until={21.2} frame="#ff5a5a" lines={[{ t: "SIX MINUTES LATER", s: 64, c: "#ff9a9a" }, { t: "HOPE DESTROYED", s: 80, c: "#f5f7fa" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(21.26, 28.69)} /><Cast t={t} f={f} seed={5} />
  <B t={t} at={21.35} until={24.6} frame="#7ab8ff" lines={[{ t: "SPUN PAST KONSA", s: 76, c: "#f5f7fa" }, { t: "RACED THROUGH", s: 80, c: "#8ae8ff" }]} />
  <B t={t} at={24.7} until={28.62} frame="#ffd36a" lines={[{ t: "CUT INSIDE", s: 96, c: "#f5f7fa" }, { t: "1-3 (19')", s: 110, c: "#ffd36a" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(28.69, 37.71)} /><Cast t={t} f={f} seed={6} homeMood="grin" />
  <B t={t} at={28.8} until={31.8} frame="#2fd46a" lines={[{ t: "GYOKERES HEADER", s: 72, c: "#f5f7fa" }, { t: "2-3", s: 130, c: "#8ae8a8" }]} />
  <B t={t} at={31.9} until={34.8} frame="#ffd36a" lines={[{ t: "BELLINGHAM POUNCES", s: 64, c: "#f5f7fa" }, { t: "2-4", s: 130, c: "#ffd36a" }]} />
  <B t={t} at={34.9} until={37.64} frame="#ff5a5a" lines={[{ t: "SIX GOALS", s: 110, c: "#ffd36a" }, { t: "BEFORE THE BREAK", s: 68, c: "#f5f7fa" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(37.71, 45.48)} /><Cast t={t} f={f} seed={7} />
  <B t={t} at={37.8} until={40.4} frame="#7ab8ff" lines={[{ t: "QUIETER SECOND HALF", s: 60, c: "#f5f7fa" }, { t: "DAMAGE DONE", s: 96, c: "#8ae8ff" }]} />
  <B t={t} at={40.5} until={43.0} frame="#ffd36a" lines={[{ t: "RAYA DENIES", s: 88, c: "#f5f7fa" }, { t: "THE HAT-TRICK", s: 80, c: "#ffd36a" }]} />
  <B t={t} at={43.1} until={45.42} frame="#ff5a5a" lines={[{ t: "DOWMAN", s: 110, c: "#f5f7fa" }, { t: "HITS THE POST", s: 80, c: "#ff9a9a" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(45.48, 51.65)} /><Cast t={t} f={f} seed={8} />
  <B t={t} at={45.55} until={48.6} frame="#ffd36a" lines={[{ t: "MADRID: 6 WINS / 6", s: 68, c: "#f5f7fa" }, { t: "22 GOALS", s: 110, c: "#ffd36a" }]} />
  <B t={t} at={48.7} until={51.58} frame="#7ab8ff" lines={[{ t: "LAST 16 LOCKED", s: 80, c: "#8ae8ff" }, { t: "ARSENAL: 9TH", s: 88, c: "#f5f7fa" }]} />
</>);
const S9 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(51.65, 60.13)} /><Cast t={t} f={f} seed={9} />
  <B t={t} at={51.75} until={55.6} frame="#ffd36a" lines={[{ t: "12 STRAIGHT STARTS", s: 68, c: "#f5f7fa" }, { t: "GOAL OR ASSIST", s: 80, c: "#ffd36a" }]} />
  <B t={t} at={55.7} until={60.06} frame="#c9a227" lines={[{ t: "PASSES RONALDO (11)", s: 60, c: "#f5f7fa" }, { t: "LONGEST RUN EVER", s: 72, c: "#ffd36a" }]} />
</>);
const S10 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 60.18, 60.73, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(60.13, 61.72)} /><Cast t={t} f={f} seed={10} />
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={130} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 5.48, 11.79, 16.12, 21.26, 28.69, 37.71, 45.48, 51.65, 60.13, 61.72];
export const TdnV67: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1030">{(c) => <S1 {...c} />}</Scene>
      <Scene trans="flash" start={CUTS[1]} end={CUTS[2]} bg="#0c2a3a">{(c) => <S2 {...c} />}</Scene>
      <Scene trans="zoom" start={CUTS[2]} end={CUTS[3]} bg="#1c1038">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#2a1030">{(c) => <S4 {...c} />}</Scene>
      <Scene trans="whip" start={CUTS[4]} end={CUTS[5]} bg="#0c1e3a">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#10243a">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a2a1a">{(c) => <S7 {...c} />}</Scene>
      <Scene trans="zoom" start={CUTS[7]} end={CUTS[8]} bg="#0a1030">{(c) => <S8 {...c} />}</Scene>
      <Scene trans="flash" start={CUTS[8]} end={CUTS[9]} bg="#241a08">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#0a1030" trans="zoom">{(c) => <S10 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,120,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
