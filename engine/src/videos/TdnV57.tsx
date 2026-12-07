// TDN #57 — "11 Life Sentences. Now They Want Death."
// SHORT 22:00 slot, batch 8 Dec 2026. YouTube-only (no Instagram).
// Story: federal death-penalty trial opened 7 Dec 2026 in Buffalo for
// Payton Gendron, 23, who killed 10 Black people in the 2022 supermarket
// massacre and is serving 11 concurrent NY state life sentences (NY has
// no death penalty). Federal hate-crime charges can carry execution.
// The 12-person jury has no Black jurors, angering some families; the
// judge denied moving the trial. Guilt phase first, then a separate
// penalty phase if convicted; death needs all 12; could run into Feb 2027.
// Verified 8 Dec 2026 (AP via TBS/NPR, USA Today). Justice-process
// framing only: courtroom, jury box, memorial candles; no graphic
// detail, victims not named, no weapons.
// Hook-first: 11 LIFE SENTENCES in frame one; payoff near end.
// 9:16 720x1280 30fps, 1890 frames (62.91 s voiceover). Production only.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const official: Look = { skin: "#d9a06a", body: "#24304a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };
const mourner1: Look = { skin: "#c98f5f", body: "#5a2a3a", outfit: "shirt", shirt: "#f0e2e8", hair: "bob", hairColor: "#3a2a1a", shoe: "#0c0c12" };
const mourner2: Look = { skin: "#8a5a32", body: "#2a3a5a", outfit: "shirt", shirt: "#e2e8f0", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const press: Look = { skin: "#e8b98d", body: "#7a4a1a", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#4a3220", shoe: "#0c0c12" };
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);

const Court = () => (<>
  <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2a2f45" line={0} />
  {[-9.5,-6.3,6.3,9.5].map((x,i)=>(<Cyl key={i} p={[x,4.6,-9.6]} rt={0.42} rb={0.5} h={9.2} color="#cbbfa5" line={1} />))}
  <Box p={[0, 1.1, -8.6]} s={[9.5, 2.2, 1.2]} color="#5a3d22" line={1} />
  <Box p={[0, 2.35, -8.6]} s={[10.1, 0.3, 1.5]} color="#7a5530" line={1} />
  <Glow p={[0, 8.6, -9.8]} r={3.4} color="#ffd9a0" o={0.22} />
</>);
const JuryBox = () => (<>
  {[0,1].map(r=>[0,1,2,3,4,5].map(c=>(
    <Box key={`${r}-${c}`} p={[-5.6+c*1.55, 0.75+r*1.15, -6.4-r*0.9]} s={[1.25,1.5,0.35]} color={r? "#3d4a6b":"#46587e"} line={1} />
  )))}
</>);
const Candles = ({ t }: { t: number }) => (<>
  {[-4.5,-3.5,-2.5,-1.5,-0.5,0.5,1.5,2.5,3.5,4.5].map((x, i) => (
    <group key={i}>
      <Cyl p={[x, 0.35, -6.0]} rt={0.12} rb={0.14} h={0.7} color="#e8e2d2" line={1} />
      <Glow p={[x, 0.95, -6.0]} r={0.5} color="#ffb84a" o={0.5 + 0.18 * Math.sin(t * 3 + i * 1.7)} />
    </group>
  ))}
</>);
type B = { at: number; until: number; frame: string; lines: { t: string; s?: number; c?: string }[] };
const Boards = ({ t, boards }: { t: number; boards: B[] }) => (<>
  {boards.map((b, i) => {
    const k = seg(t, b.at, b.at + 0.55, Easing.out(Easing.back(1.7)));
    return k > 0.02 && t < b.until ? (
      <group key={i} position={[0, 12.8, -10.2]} scale={[k, k, 1]}>
        <Board p={[0, 0, 0]} w={12.6} bg="#101828" frame={b.frame} lines={b.lines} />
      </group>) : null;
  })}
</>);
const Cast = ({ f, jury, candles, t }: { f: number; jury?: boolean; candles?: boolean; t: number }) => (<>
  {jury ? <JuryBox /> : null}
  {candles ? <Candles t={t} /> : null}
  <Person p={[-4.6, 0, -2.8]} h={3.7} look={mourner1} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.35, sweat: 0.5, lookX: 0.5 }} />
  <Person p={[0, 0, -3.6]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
  <Person p={[4.6, 0, -2.8]} h={3.7} look={mourner2} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.35, sweat: 0.5, lookX: -0.5 }} />
</>);
const mk = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: b, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={mk(0,5.4)} /><Lights warm="#ffe2b8" /><Floor kind="tile" a="#46587e" b="#36466a" unit={2.6} w={58} d={48} /><Court /><Cast f={f} t={t} jury />
  <Boards t={t} boards={[
    { at: 0, until: 3.03, frame: "#e5233a", lines: [{ t: "11 LIFE SENTENCES", s: 84, c: "#ff9a8a" }, { t: "NOW THEY WANT DEATH", s: 64, c: "#ffd36a" }] },
    { at: 3.1, until: 5.4, frame: "#c9a227", lines: [{ t: "NO BLACK MEMBERS", s: 76, c: "#f5f7fa" }, { t: "ON THE JURY", s: 88, c: "#ffd36a" }] },
  ]} /></>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={mk(5.4,11.1)} /><Lights warm="#ffe2b8" /><Floor kind="tile" a="#50648e" b="#3e5078" unit={2.6} w={58} d={48} /><Court /><Cast f={f} t={t} />
  <Boards t={t} boards={[
    { at: 5.65, until: 9.33, frame: "#c9a227", lines: [{ t: "DECEMBER 7", s: 96, c: "#ffd36a" }, { t: "BUFFALO", s: 88, c: "#f5f7fa" }] },
    { at: 9.4, until: 11.1, frame: "#e5233a", lines: [{ t: "PAYTON GENDRON", s: 80, c: "#ff9a8a" }, { t: "AGE 23", s: 88, c: "#f5f7fa" }] },
  ]} /></>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={mk(11.1,16.7)} /><Lights warm="#ffe2b8" /><Floor kind="tile" a="#3e3a5e" b="#322e4e" unit={2.6} w={58} d={48} /><Court /><Cast f={f} t={t} candles />
  <Boards t={t} boards={[
    { at: 11.35, until: 14.33, frame: "#e5233a", lines: [{ t: "2022: 10 BLACK PEOPLE", s: 62, c: "#ff9a8a" }, { t: "KILLED", s: 104, c: "#f5f7fa" }] },
    { at: 14.4, until: 16.7, frame: "#c9a227", lines: [{ t: "3 WOUNDED", s: 96, c: "#ffd36a" }, { t: "SURVIVED", s: 84, c: "#f5f7fa" }] },
  ]} /></>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={mk(16.7,22.6)} /><Lights warm="#ffe2b8" /><Floor kind="tile" a="#46587e" b="#36466a" unit={2.6} w={58} d={48} /><Court /><Cast f={f} t={t} />
  <Boards t={t} boards={[
    { at: 16.95, until: 19.73, frame: "#c9a227", lines: [{ t: "PLEADED GUILTY", s: 84, c: "#f5f7fa" }, { t: "NEW YORK STATE LAW", s: 62, c: "#ffd36a" }] },
    { at: 19.8, until: 22.6, frame: "#e5233a", lines: [{ t: "11 LIFE SENTENCES", s: 84, c: "#ff9a8a" }, { t: "AT THE SAME TIME", s: 72, c: "#f5f7fa" }] },
  ]} /></>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={mk(22.6,30.4)} /><Lights warm="#ffe2b8" /><Floor kind="tile" a="#50648e" b="#3e5078" unit={2.6} w={58} d={48} /><Court /><Cast f={f} t={t} />
  <Boards t={t} boards={[
    { at: 22.85, until: 25.43, frame: "#c9a227", lines: [{ t: "NEW YORK", s: 92, c: "#f5f7fa" }, { t: "NO DEATH PENALTY", s: 72, c: "#ffd36a" }] },
    { at: 25.5, until: 28.33, frame: "#e5233a", lines: [{ t: "FEDERAL HATE-CRIME", s: 68, c: "#ff9a8a" }, { t: "CHARGES", s: 92, c: "#f5f7fa" }] },
    { at: 28.4, until: 30.4, frame: "#c9a227", lines: [{ t: "RACIAL HATRED", s: 84, c: "#ffd36a" }, { t: "PROSECUTORS SAY", s: 68, c: "#f5f7fa" }] },
  ]} /></>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={mk(30.4,34.6)} /><Lights warm="#ffe2b8" /><Floor kind="tile" a="#624a78" b="#4e3a62" unit={2.6} w={58} d={48} /><Court /><Cast f={f} t={t} />
  <Boards t={t} boards={[
    { at: 30.65, until: 34.6, frame: "#2fd46a", lines: [{ t: "WOULD PLEAD GUILTY", s: 68, c: "#8ae8a8" }, { t: "IF DEATH REMOVED", s: 72, c: "#f5f7fa" }] },
  ]} /></>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={mk(34.6,41.8)} /><Lights warm="#ffe2b8" /><Floor kind="tile" a="#46587e" b="#36466a" unit={2.6} w={58} d={48} /><Court /><Cast f={f} t={t} jury />
  <Boards t={t} boards={[
    { at: 34.85, until: 38.03, frame: "#c9a227", lines: [{ t: "12-PERSON JURY", s: 84, c: "#ffd36a" }, { t: "MONTHS OF SCREENING", s: 60, c: "#f5f7fa" }] },
    { at: 38.1, until: 39.83, frame: "#e5233a", lines: [{ t: "NO BLACK JURORS", s: 84, c: "#ff9a8a" }, { t: "SEATED", s: 84, c: "#f5f7fa" }] },
    { at: 39.9, until: 41.8, frame: "#c9a227", lines: [{ t: "FAMILIES", s: 96, c: "#f5f7fa" }, { t: "OUTRAGED", s: 96, c: "#ffd36a" }] },
  ]} /></>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={mk(41.8,48.2)} /><Lights warm="#ffe2b8" /><Floor kind="tile" a="#50648e" b="#3e5078" unit={2.6} w={58} d={48} /><Court /><Cast f={f} t={t} />
  <Boards t={t} boards={[
    { at: 42.05, until: 45.43, frame: "#e5233a", lines: [{ t: "JUDGE DENIED", s: 88, c: "#ff9a8a" }, { t: "MOVE TO NEW YORK CITY", s: 58, c: "#f5f7fa" }] },
    { at: 45.5, until: 48.2, frame: "#c9a227", lines: [{ t: "DISMISSAL DENIED", s: 76, c: "#ffd36a" }, { t: "JURY-POOL FIGHT", s: 72, c: "#f5f7fa" }] },
  ]} /></>);
const S9 = ({ t, f }: Ctx) => (<><Cam t={t} keys={mk(48.2,56.1)} /><Lights warm="#ffe2b8" /><Floor kind="tile" a="#624a78" b="#4e3a62" unit={2.6} w={58} d={48} /><Court /><Cast f={f} t={t} jury />
  <Boards t={t} boards={[
    { at: 48.45, until: 50.73, frame: "#c9a227", lines: [{ t: "FIRST", s: 96, c: "#f5f7fa" }, { t: "DECIDE GUILT", s: 84, c: "#ffd36a" }] },
    { at: 50.8, until: 53.73, frame: "#e5233a", lines: [{ t: "THEN A PENALTY PHASE", s: 58, c: "#f5f7fa" }, { t: "LIFE OR DEATH", s: 88, c: "#ff9a8a" }] },
    { at: 53.8, until: 56.1, frame: "#c9a227", lines: [{ t: "DEATH NEEDS", s: 88, c: "#ffd36a" }, { t: "ALL 12 TO AGREE", s: 76, c: "#f5f7fa" }] },
  ]} /></>);
const S10 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 61.35, 61.9, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={mk(56.1,62.91)} /><Lights warm="#ffe9c4" /><Floor kind="tile" a="#46587e" b="#36466a" unit={2.6} w={60} d={52} /><Court /><Cast f={f} t={t} candles />
  <Plant p={[-8.6, 0, -3.6]} /><Plant p={[8.6, 0, -3.6]} />
  <Boards t={t} boards={[
    { at: 56.35, until: 59.03, frame: "#c9a227", lines: [{ t: "COULD RUN INTO", s: 76, c: "#f5f7fa" }, { t: "FEBRUARY 2027", s: 84, c: "#ffd36a" }] },
    { at: 59.1, until: 61.28, frame: "#e5233a", lines: [{ t: "11 LIFE SENTENCES", s: 84, c: "#ff9a8a" }, { t: "WERE NOT THE END", s: 76, c: "#ffd36a" }] },
  ]} />
  {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={130} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 5.4, 11.1, 16.7, 22.6, 30.4, 34.6, 41.8, 48.2, 56.1, 62.91];
export const TdnV57: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#26355a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#2e4066">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#322e4e" trans="zoom">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#26355a">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#2e4066">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#453058">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#26355a" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#2e4066">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#453058">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#1c2a4a" trans="zoom">{(c) => <S10 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,190,110,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
