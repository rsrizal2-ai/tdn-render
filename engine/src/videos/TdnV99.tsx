// TDN v99 — "130 YEARS ERASED — Delphi Conviction Overturned":
// Indiana Court of Appeals 2-1 on 18 Dec 2026 overturned Richard Allen's
// convictions / 130-year sentence in the 2017 Delphi deaths of Abby Williams
// and Libby German; confessions made while experiencing psychosis after months
// in isolation should not have been admitted and cannot be used at a new trial;
// defense third-party / bullet-evidence challenges wrongly excluded; each error
// alone requires a new trial; one judge dissented. NOT an acquittal; court
// expressed no opinion on guilt or innocence. State had not said if it will appeal.
// Sources: AP 18 Dec 2026; USA TODAY / Journal & Courier 18 Dec 2026; CNN 18 Dec 2026.
// SOBER courtroom/process framing, no victim detail, no comedy.
// 9:16 720x1280 30fps, 1904 frames (63.46s). Premake only — parent releases.
// CUTS=[0,7.25,17.97,22.15,33.76,43.2,50.74,57.01,63.46]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const judge: Look = { skin: "#f2c894", body: "#23232e", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#e8e8e8", shoe: "#0c0c12" };
const lawyer: Look = { skin: "#d9a06a", body: "#2c4470", outfit: "suit", tie: "#8ae8ff", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const family: Look = { skin: "#e8b98d", body: "#4a3a52", outfit: "shirt", hair: "short", hairColor: "#3a2a1a", shoe: "#1b1b2a" };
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
  <CanvasPlane p={p} s={[w, w * 0.36]} px={[1024, 369]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const Stamp: React.FC<{ p: V3; w: number; text: string; color?: string }> = ({ p, w, text, color = "#b03a3a" }) => (
  <group position={p} rotation={[0, 0, -0.1]}>
    <CanvasPlane p={[0, 0, 0]} s={[w, w * 0.3]} px={[1024, 307]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.strokeStyle = color; c.lineWidth = 16; c.strokeRect(14, 14, W - 28, H - 28);
      c.fillStyle = color; c.textAlign = "center"; c.textBaseline = "middle";
      let fs = 118; c.font = `900 ${fs}px Inter, Arial`;
      while (c.measureText(text).width > W - 110 && fs > 30) { fs -= 6; c.font = `900 ${fs}px Inter, Arial`; }
      c.fillText(text, W / 2, H / 2 + 4);
    }} />
  </group>
);
/* courthouse pillars + bench + scales, sober navy/grey/gold */
const Court: React.FC<{ t: number }> = ({ t }) => {
  const tilt = Math.sin(t * 0.9) * 0.06;
  return (<>
    {[-7.5, -3.8, 3.8, 7.5].map((x) => <Cyl key={x} p={[x, 4.4, -8.6]} rt={0.55} h={8.8} color="#8a94a8" line={1} />)}
    <Box p={[0, 9.2, -8.6]} s={[18, 0.8, 1.2]} color="#6a748c" line={1} />
    <Box p={[0, 1.5, -6.4]} s={[9.5, 3.0, 1.4]} color="#4a3420" line={2} />
    <Box p={[0, 3.25, -6.4]} s={[10.2, 0.5, 1.7]} color="#5a4026" line={1} />
    {/* scales */}
    <group position={[0, 3.5, -5.4]}>
      <Cyl p={[0, 1.7, 0]} rt={0.14} h={3.4} color="#c9a227" line={1} />
      <group position={[0, 3.35, 0]} rotation={[0, 0, tilt]}>
        <Box p={[0, 0, 0]} s={[4.6, 0.18, 0.18]} color="#c9a227" line={1} />
        {[-2.2, 2.2].map((x) => (<group key={x} position={[x, 0, 0]}>
          <Cyl p={[0, -0.7, 0]} rt={0.05} h={1.4} color="#c9a227" line={0} />
          <Cyl p={[0, -1.5, 0]} rt={0.85} h={0.22} color="#ffd36a" line={1} />
        </group>))}
      </group>
      <Ball p={[0, 3.6, 0]} r={0.32} color="#ffd36a" ink={0.02} />
    </group>
  </>);
};
const Candles: React.FC<{ t: number }> = ({ t }) => (<>
  {[-1.6, 1.6].map((x, i) => (<group key={x} position={[x, 0, -4.6]}>
    <Cyl p={[0, 0.9, 0]} rt={0.42} h={1.8} color="#f0ead8" line={1} />
    <Ball p={[0, 2.05 + Math.sin(t * 5 + i * 2) * 0.05, 0]} r={0.22} color="#ffb84a" ink={0.01} />
    <Glow p={[0, 2.1, 0.4]} r={1.5} color="#ffb84a" o={0.35} />
  </group>))}
</>);
const Backdrop: React.FC<{ wall: string; floorA: string; floorB: string; glow: string }> = ({ wall, floorA, floorB, glow }) => (<>
  <Floor kind="tile" a={floorA} b={floorB} unit={2.6} w={60} d={52} />
  <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color={wall} line={0} />
  <Glow p={[0, 8.5, -9.5]} r={4.2} color={glow} o={0.25} />
</>);
const cam = (a: number, b: number): Key[] => [
  { t: a, pos: [0, 4.6, 15.8], look: [0, 3.9, -6], fov: 60 },
  { t: b, pos: [0, 4.3, 13.6], look: [0, 3.9, -6], fov: 57 },
];
/* S1 0-7.25 HOOK: 130 YEARS ERASED giant from frame one */
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0, 0.35, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 4.9, 5.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(0, 7.25)} impacts={[[0.15, 0.08], [5.0, 0.07]]} />
    <Lights warm="#ffe9c9" />
    <Backdrop wall="#26304a" floorA="#2e3852" floorB="#232c42" glow="#c9a227" />
    <Court t={t} />
    <Person p={[-4.7, 0, -2.4]} h={3.85} look={judge} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.7, 0, -2.4]} h={3.7} look={family} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
    <group position={[0, 13.6, -11]} scale={[Math.max(bK, 0.01), Math.max(bK, 0.01), 1]}>
      <Board p={[0, 0, 0]} w={13.2} bg="#0d1424" frame="#c9a227" lines={[{ t: "130 YEARS", s: 118, c: "#ffd36a" }, { t: "ERASED", s: 118, c: "#ffffff" }]} />
    </group>
    {t > 2.9 && t < 4.9 ? <Sign p={[0, 9.9, -10.2]} s={[12.2, 0.95]} text="RICHARD ALLEN — DELPHI CASE" bg="#101828" fg="#bcd2f0" size={72} frame="#8a94a8" /> : null}
    {sK > 0.02 ? <group position={[0, 9.7, -9.8]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="NEW TRIAL ORDERED" color="#c9a227" /></group> : null}
  </>);
};
/* S2 7.25-17.97 convicted 2024, deaths 2017, unsolved 5+ years — sober candles */
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 8.4, 8.95, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 15.4, 15.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(7.25, 17.97)} impacts={[[15.5, 0.06]]} />
    <Lights warm="#ffd9a8" />
    <Backdrop wall="#2c3048" floorA="#2c3048" floorB="#22263c" glow="#ffb84a" />
    <Candles t={t} />
    <Person p={[-4.7, 0, -2.6]} h={3.7} look={family} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.2 }} />
    <Person p={[4.7, 0, -2.6]} h={3.8} look={lawyer} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} /><Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 15.4 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.8} bg="#101828" frame="#8a94a8" lines={[{ t: "DELPHI, INDIANA — 2017", s: 66, c: "#ffd36a" }, { t: "CONVICTED IN 2024", s: 72, c: "#ffffff" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#ffb84a" lines={[{ t: "UNSOLVED FOR", s: 72, c: "#ffffff" }, { t: "MORE THAN 5 YEARS", s: 72, c: "#ffb84a" }]} /></group> : null}
  </>);
};
/* S3 17.97-22.15 appeals court 2-1 overturns */
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 18.2, 18.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(17.97, 22.15)} impacts={[[18.3, 0.08]]} />
    <Lights warm="#c9d9ff" />
    <Backdrop wall="#26304a" floorA="#2e3852" floorB="#232c42" glow="#8ae8ff" />
    <Court t={t} />
    <Person p={[-4.9, 0, -2.6]} h={3.85} look={judge} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.9, 0, -2.6]} h={3.8} look={lawyer} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={13.0} bg="#0d1424" frame="#c9a227" lines={[{ t: "APPEALS COURT: 2-1", s: 84, c: "#ffd36a" }, { t: "CONVICTIONS OVERTURNED", s: 64, c: "#ffffff" }]} /></group> : null}
  </>);
};
/* S4 22.15-33.76 confessions in psychosis should not have been admitted */
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 23.4, 23.95, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 29.3, 29.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(22.15, 33.76)} impacts={[[23.5, 0.07], [29.4, 0.06]]} />
    <Lights warm="#d8d8e8" />
    <Backdrop wall="#343a4e" floorA="#343a4e" floorB="#282e40" glow="#8a94a8" />
    {/* closed door = isolation, plain and sober */}
    <Box p={[0, 3.4, -6.2]} s={[3.6, 6.8, 0.5]} color="#5a6478" line={2} />
    <Box p={[0, 4.6, -5.9]} s={[1.6, 1.2, 0.1]} color="#232c42" line={1} />
    <Ball p={[1.35, 3.3, -5.85]} r={0.22} color="#c9a227" ink={0.02} />
    <Person p={[-4.8, 0, -2.6]} h={3.85} look={judge} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.8, 0, -2.6]} h={3.8} look={lawyer} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 29.3 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={13.0} bg="#101828" frame="#b03a3a" lines={[{ t: "CONFESSIONS DURING", s: 68, c: "#ffffff" }, { t: "PSYCHOSIS — INADMISSIBLE", s: 62, c: "#ff9a9a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.8} bg="#101828" frame="#c9a227" lines={[{ t: "\"MOST PERSUASIVE", s: 72, c: "#ffd36a" }, { t: "EVIDENCE A JURY HEARS\"", s: 60, c: "#ffffff" }]} /></group> : null}
  </>);
};
/* S5 33.76-43.2 blocked defense evidence; each error alone = new trial */
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 34.6, 35.15, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 40.0, 40.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(33.76, 43.2)} impacts={[[40.1, 0.08]]} />
    <Lights warm="#c9d9ff" />
    <Backdrop wall="#26304a" floorA="#2e3852" floorB="#232c42" glow="#8ae8ff" />
    <Court t={t} />
    {/* evidence folders, one crossed out */}
    {[-2.6, 0, 2.6].map((x, i) => (<group key={x} position={[x, 0, -3.2]} rotation={[0, 0, i === 1 ? 0 : (i - 1) * 0.12]}>
      <Box p={[0, 1.5, 0]} s={[2.2, 3.0, 0.18]} color={i === 1 ? "#8a94a8" : "#e8e2d0"} line={1} />
      <Box p={[0, 2.4, 0.14]} s={[1.7, 0.35, 0.05]} color="#2c4470" line={0} />
      <Box p={[0, 1.8, 0.14]} s={[1.7, 0.18, 0.05]} color="#8a94a8" line={0} />
      <Box p={[0, 1.4, 0.14]} s={[1.7, 0.18, 0.05]} color="#8a94a8" line={0} />
    </group>))}
    <Person p={[-5.2, 0, -2.4]} h={3.8} look={lawyer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.2, 0, -2.4]} h={3.85} look={judge} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 40.0 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={13.0} bg="#101828" frame="#8ae8ff" lines={[{ t: "DEFENSE EVIDENCE", s: 76, c: "#ffffff" }, { t: "WRONGLY BLOCKED", s: 76, c: "#8ae8ff" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="EACH ERROR = NEW TRIAL" color="#c9a227" /></group> : null}
  </>);
};
/* S6 43.2-50.74 dissent; not an acquittal; no opinion on guilt/innocence */
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 43.6, 44.15, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 46.7, 47.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(43.2, 50.74)} impacts={[[46.8, 0.07]]} />
    <Lights warm="#ffe9c9" />
    <Backdrop wall="#3a3428" floorA="#3a3428" floorB="#2e2a20" glow="#c9a227" />
    <Court t={t} />
    <Person p={[-4.8, 0, -2.6]} h={3.85} look={judge} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[4.8, 0, -2.6]} h={3.7} look={family} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.2 }} />
    {bK > 0.02 && t < 46.7 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#8a94a8" lines={[{ t: "ONE JUDGE DISSENTED", s: 68, c: "#ffffff" }, { t: "\"WENT TOO FAR\"", s: 72, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={13.0} bg="#0d1424" frame="#c9a227" lines={[{ t: "NOT AN ACQUITTAL", s: 84, c: "#ffd36a" }, { t: "NO OPINION ON GUILT", s: 64, c: "#ffffff" }]} /></group> : null}
  </>);
};
/* S7 50.74-57.01 confessions barred at new trial; state appeal unknown */
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 51.2, 51.75, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 54.8, 55.35, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(50.74, 57.01)} impacts={[[51.3, 0.07]]} />
    <Lights warm="#d8d8e8" />
    <Backdrop wall="#26304a" floorA="#2e3852" floorB="#232c42" glow="#8a94a8" />
    <Court t={t} />
    <Person p={[-4.8, 0, -2.6]} h={3.8} look={lawyer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.8, 0, -2.6]} h={3.85} look={judge} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 54.8 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Stamp p={[0, 0, 0]} w={12.8} text="CONFESSIONS BARRED" /></group> : null}
    {sK > 0.02 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.8} bg="#101828" frame="#8ae8ff" lines={[{ t: "WILL THE STATE APPEAL?", s: 64, c: "#ffffff" }, { t: "NOT YET SAID", s: 76, c: "#8ae8ff" }]} /></group> : null}
  </>);
};
/* S8 57.01-63.46 families reliving it; payoff question + brand */
const S8 = ({ t, f }: Ctx) => {
  const bK = seg(t, 57.3, 57.85, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 59.8, 60.35, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 62.3, 62.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(57.01, 63.46)} impacts={[[59.9, 0.07]]} />
    <Lights warm="#ffd9a8" />
    <Backdrop wall="#2c3048" floorA="#2c3048" floorB="#22263c" glow="#ffb84a" />
    <Candles t={t} />
    <Person p={[-4.7, 0, -2.6]} h={3.7} look={family} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.25 }} />
    <Person p={[4.7, 0, -2.6]} h={3.85} look={judge} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 59.8 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.8} bg="#101828" frame="#ffb84a" lines={[{ t: "FOR THE FAMILIES,", s: 72, c: "#ffffff" }, { t: "RELIVING IT ALL", s: 72, c: "#ffb84a" }]} /></group> : null}
    {qK > 0.02 && t < 62.3 ? <group position={[0, 13.4, -11]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={13.0} bg="#0d1424" frame="#c9a227" lines={[{ t: "A VERDICT, OR", s: 80, c: "#ffffff" }, { t: "A FAIR TRIAL?", s: 88, c: "#ffd36a" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.2, -9.4]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 7.25, 17.97, 22.15, 33.76, 43.2, 50.74, 57.01, 63.46];
export const TdnV99: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#232c42">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#22263c" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#232c42" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#282e40" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#232c42" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#2e2a20" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#232c42" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#22263c" trans="whip">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(201,162,39,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
