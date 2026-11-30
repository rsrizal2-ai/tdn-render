// TDN v26 — "Spain Just Turned Right — After 50 Years, the Far Right Is Back in Government":
// Spain's conservative People's Party (PP) won Sunday's snap election (29 Nov 2026)
// with 132 seats; with far-right Vox (52 seats) the right holds 184 of 350 —
// above the 176 majority. Ends PM Pedro Sanchez's eight years; on Monday morning
// (30 Nov) Sanchez resigned as Socialist Party leader and said he would not take
// his parliamentary seat. Vox gained 19 seats vs 2023 (33 -> 52), becomes kingmaker,
// set to enter national government for the first time since dictator Francisco
// Franco's rule ended 50+ years ago. Turnout topped 78%, highest since 1982.
// PP leader Alberto Nunez Feijoo set to become prime minister, though Vox leader
// Santiago Abascal said forming a government could take "days or weeks". No coalition
// deal/cabinet reported by Monday morning — Feijoo framed as "set to become PM".
// No real people are depicted; generic suited stand-ins only.
// Sources: CNN 29-30 Nov 2026; Reuters 30 Nov 2026. Verified 1 Dec 2026.
// 9:16 720x1280 30fps, 1854 frames (61.71 s voiceover). Production only — parent releases.
// CUTS = [0, 5.57, 17.53, 26.75, 40.29, 50.54, 61.71].
// S1 hook / S2 the result / S3 turnout + Vox leap /
// S4 Franco + Sanchez resigns / S5 no seat + Feijoo set to be PM / S6 the twist payoff
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Building } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const feijoo: Look = { skin: "#e8b98d", body: "#2c4a6e", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#8a8a92", shoe: "#0c0c12" };
const abascal: Look = { skin: "#d9a06a", body: "#1d4d2a", outfit: "suit", tie: "#2f8f6e", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const sanchez: Look = { skin: "#f2c894", body: "#5e2a2a", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#3a2c1c", shoe: "#0c0c12" };
const voter: Look = { skin: "#e8b98d", body: "#c0643a", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#1b1b2a" };

/* ---------- scene wrapper (same pattern as TdnV25) ---------- */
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

/* ---------- shared props ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const Stamp: React.FC<{ p: V3; w: number; text: string; color?: string }> = ({ p, w, text, color = "#e5233a" }) => (
  <group position={p} rotation={[0, 0, -0.16]}>
    <CanvasPlane p={[0, 0, 0]} s={[w, w * 0.3]} px={[1024, 307]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.strokeStyle = color; c.lineWidth = 16; c.strokeRect(14, 14, W - 28, H - 28);
      c.fillStyle = color; c.textAlign = "center"; c.textBaseline = "middle";
      let fs = 118; c.font = `900 ${fs}px Inter, Arial`;
      while (c.measureText(text).width > W - 110 && fs > 30) { fs -= 6; c.font = `900 ${fs}px Inter, Arial`; }
      c.fillText(text, W / 2, H / 2 + 4);
    }} />
  </group>
);
/* Spain flag: red-yellow-red horizontal */
const SpainFlag: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 0.41, 0]} s={[1.95, 0.41, 0.06]} color="#e5233a" line={1} />
    <Box p={[0, 0, 0]} s={[1.95, 0.83, 0.06]} color="#ffd23a" line={1} />
    <Box p={[0, -0.41, 0]} s={[1.95, 0.41, 0.06]} color="#e5233a" line={1} />
  </group>
);
/* a stylised parliament hemicycle: blue PP seats, green Vox seats, grey others */
const SeatsArc: React.FC<{ p: V3 }> = ({ p }) => {
  const seats: [number, number, string][] = [];
  const rows = [[-6.4, 0.6, 11], [-5.0, -0.6, 13], [-3.4, -1.6, 15]];
  rows.forEach(([y, z, n], ri) => {
    for (let i = 0; i < n; i++) {
      const x = ((i / (n - 1)) - 0.5) * 13.5;
      const col = ri === 0 ? (i < 7 ? "#2f6fb2" : "#5a7292") : ri === 1 ? (i < 6 ? "#2f6fb2" : i < 10 ? "#2f8f4a" : "#5a7292") : (i < 5 ? "#2f6fb2" : i < 8 ? "#2f8f4a" : "#5a7292");
      seats.push([x, y, z, col]);
    }
  });
  return (
    <group position={p}>
      {seats.map(([x, y, z, col], i) => (
        <Box key={i} p={[x, y, z]} s={[0.85, 0.85, 0.85]} color={col} line={1} />
      ))}
    </group>
  );
};
/* a ballot box with a slot */
const BallotBox: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 1.1, 0]} s={[3.2, 2.2, 2.2]} color="#2c4a6e" line={2} />
    <Box p={[0, 2.3, 0]} s={[3.5, 0.25, 2.5]} color="#c9a227" line={2} />
    <Box p={[0, 2.42, 0]} s={[1.4, 0.08, 0.3]} color="#101828" line={0} />
  </group>
);
/* a rising bar chart: 33 -> 52 */
const RiseChart: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[-2.2, 1.0, 0]} s={[1.5, 2.0, 0.5]} color="#5a7292" line={2} />
    <Box p={[0, 1.6, 0]} s={[1.5, 3.2, 0.5]} color="#2f8f4a" line={2} />
    <Box p={[2.2, 2.3, 0]} s={[1.5, 4.6, 0.5]} color="#2fd46a" line={2} />
    <Box p={[0, 0.12, 0]} s={[6.4, 0.24, 0.7]} color="#c9a227" line={1} />
  </group>
);

/* =================== S1 0 – 5.57  hook: 184 seats, far right back =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.0], look: [0, 4.2, -6], fov: 60 },
  { t: 5.57, pos: [0, 4.2, 15.0], look: [0, 4.2, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.35, 0.9, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 1.9, 2.45, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 3.6, 4.15, Easing.out(Easing.back(2.2)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.5, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#2b1d24" b="#21161c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3d2430" line={0} />
    <Building p={[-8.6, 0, -9.6]} s={[5.4, 9.5, 4]} color="#31405e" seed={3} />
    <Building p={[8.6, 0, -9.6]} s={[5.4, 8.2, 4]} color="#31405e" seed={7} />
    <Cyl p={[-4.8, 3.2, -4.2]} rt={0.09} rb={0.09} h={6.4} color="#8a8f9c" line={1} />
    <SpainFlag p={[-4.8, 5.6, -4.2]} />
    <Cyl p={[4.8, 3.2, -4.2]} rt={0.09} rb={0.09} h={6.4} color="#8a8f9c" line={1} />
    <SpainFlag p={[4.8, 5.6, -4.2]} />
    <Person p={[-3.2, 0, -3.0]} h={3.85} look={feijoo} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.4 }} />
    <Person p={[3.2, 0, -3.0]} h={3.85} look={abascal} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
    <Plant p={[6.8, 0, -3.2]} />
    {bK > 0.02 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "184 SEATS", s: 96, c: "#ff9a8a" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 9.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "FAR RIGHT BACK", s: 68, c: "#ffd36a" }, { t: "IN POWER", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 6.4, -9.8]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="FIRST TIME IN 50 YEARS" /></group> : null}
  </>);
};

/* =================== S2 5.57 – 17.53  the result: PP 132 + Vox 52 =================== */
const K2: Key[] = [
  { t: 5.57, pos: [0, 4.4, 17.0], look: [0, 4.2, -6], fov: 60 },
  { t: 17.53, pos: [0, 4.2, 15.0], look: [0, 4.2, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const pK = seg(t, 6.0, 6.55, Easing.out(Easing.back(1.7)));
  const vK = seg(t, 9.6, 10.15, Easing.out(Easing.back(1.7)));
  const mK = seg(t, 13.4, 13.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[7.0, 0.08]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    <SeatsArc p={[0, 3.4, -8.6]} />
    <Person p={[-4.6, 0, -3.2]} h={3.85} look={feijoo} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -3.2]} h={3.85} look={abascal} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Sign p={[0, 17.4, -12]} s={[9.6, 0.95]} text="MADRID — SUNDAY" bg="#101828" fg="#ffd36a" size={92} frame="#c9a227" />
    {pK > 0.02 ? <group position={[-4.2, 11.8, -10.6]} scale={[pK, pK, 1]}><Board p={[0, 0, 0]} w={7.6} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "PP", s: 72, c: "#8ae8ff" }, { t: "132 SEATS", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {vK > 0.02 ? <group position={[4.2, 11.8, -10.6]} scale={[vK, vK, 1]}><Board p={[0, 0, 0]} w={7.6} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "VOX", s: 72, c: "#8affc1" }, { t: "52 SEATS", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {mK > 0.02 ? <group position={[0, 7.2, -10.0]} scale={[mK, mK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#1d1608" frame="#c9a227" lines={[{ t: "184 OF 350", s: 76, c: "#ffd36a" }, { t: "PAST THE MAJORITY LINE", s: 52, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 17.53 – 26.75  turnout + the Vox leap =================== */
const K3: Key[] = [
  { t: 17.53, pos: [0, 4.4, 17.0], look: [0, 4.2, -6], fov: 60 },
  { t: 26.75, pos: [0, 4.2, 15.0], look: [0, 4.2, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const tK = seg(t, 18.0, 18.55, Easing.out(Easing.back(1.7)));
  const lK = seg(t, 22.9, 23.45, Easing.out(Easing.back(1.7)));
  const kK = seg(t, 25.2, 25.75, Easing.out(Easing.back(2.2)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[18.5, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    <BallotBox p={[-5.2, 0, -4.6]} />
    <RiseChart p={[4.6, 0, -5.2]} />
    <Person p={[0, 0, -3.0]} h={3.85} look={voter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.4 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    <Sign p={[0, 17.4, -12]} s={[10.6, 0.95]} text="TURNOUT: HIGHEST SINCE 1982" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" />
    {tK > 0.02 ? <group position={[0, 13.4, -11]} scale={[tK, tK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "TURNOUT 78%", s: 84, c: "#8ae8ff" }]} /></group> : null}
    {lK > 0.02 ? <group position={[0, 9.8, -10.2]} scale={[lK, lK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "VOX: 33 TO 52", s: 72, c: "#8affc1" }, { t: "NINETEEN MORE SEATS", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {kK > 0.02 ? <group position={[0, 6.4, -9.8]} scale={[kK, kK, 1]}><Stamp p={[0, 0, 0]} w={9.6} text="KINGMAKER" color="#2fd46a" /></group> : null}
  </>);
};

/* =================== S4 26.75 – 40.29  Franco + Sanchez resigns =================== */
const K4: Key[] = [
  { t: 26.75, pos: [0, 4.4, 17.0], look: [0, 4.2, -6], fov: 60 },
  { t: 40.29, pos: [0, 4.2, 15.0], look: [0, 4.2, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const fK = seg(t, 27.3, 27.85, Easing.out(Easing.back(1.7)));
  const yK = seg(t, 30.6, 31.15, Easing.out(Easing.back(1.7)));
  const rK = seg(t, 34.6, 35.15, Easing.out(Easing.back(1.7)));
  const eK = seg(t, 37.6, 38.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[34.6, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#2b1d24" b="#21161c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3d2430" line={0} />
    {/* a timeline: 1975 on the left, 2026 on the right */}
    <Box p={[0, 3.2, -9.8]} s={[13.0, 0.22, 0.3]} color="#c9a227" line={1} />
    <Box p={[-5.6, 3.9, -9.8]} s={[1.0, 1.4, 0.3]} color="#5a7292" line={2} />
    <Box p={[5.6, 3.9, -9.8]} s={[1.0, 1.4, 0.3]} color="#2f8f4a" line={2} />
    <Sign p={[-5.6, 5.6, -9.6]} s={[3.4, 0.8]} text="1975" bg="#101828" fg="#8ae8ff" size={92} frame="#38b6d9" />
    <Sign p={[5.6, 5.6, -9.6]} s={[3.4, 0.8]} text="2026" bg="#0d2f1a" fg="#8affc1" size={92} frame="#2fd46a" />
    <Person p={[-3.4, 0, -3.0]} h={3.85} look={sanchez} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.3, nerv: 0.35 }} />
    <Person p={[3.4, 0, -3.0]} h={3.85} look={abascal} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {fK > 0.02 ? <group position={[0, 13.4, -11]} scale={[fK, fK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "FIRST TIME SINCE", s: 64, c: "#ff9a8a" }, { t: "FRANCO", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {yK > 0.02 ? <group position={[0, 10.0, -10.2]} scale={[yK, yK, 1]}><Sign p={[0, 0, 0]} s={[11.2, 0.95]} text="50+ YEARS LATER" bg="#101828" fg="#ffd36a" size={84} frame="#c9a227" /></group> : null}
    {rK > 0.02 ? <group position={[0, 7.0, -10.0]} scale={[rK, rK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "SANCHEZ RESIGNS", s: 72, c: "#ffd36a" }, { t: "MONDAY MORNING", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {eK > 0.02 ? <group position={[0, 4.0, -9.6]} scale={[eK, eK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.9]} text="EIGHT YEARS — OVER" bg="#2a0f14" fg="#ff9a8a" size={80} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S5 40.29 – 50.54  no seat + Feijoo set to be PM =================== */
const K5: Key[] = [
  { t: 40.29, pos: [0, 4.4, 17.0], look: [0, 4.2, -6], fov: 60 },
  { t: 50.54, pos: [0, 4.2, 15.0], look: [0, 4.2, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const nK = seg(t, 41.0, 41.55, Easing.out(Easing.back(1.7)));
  const pK = seg(t, 43.4, 43.95, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 47.0, 47.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[43.5, 0.08]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    {/* an empty parliamentary chair */}
    <Box p={[-5.4, 0.9, -4.4]} s={[2.2, 1.8, 1.6]} color="#5e2a2a" line={2} />
    <Box p={[-5.4, 2.4, -5.0]} s={[2.2, 2.4, 0.4]} color="#5e2a2a" line={2} />
    <Box p={[-5.4, 0.15, -4.0]} s={[2.0, 0.3, 0.5]} color="#3a1a1a" line={1} />
    <Person p={[3.6, 0, -3.2]} h={3.85} look={feijoo} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: -0.4 }} />
    <Person p={[-1.2, 0, -3.4]} h={3.8} look={abascal} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.4 }} />
    <Plant p={[9.2, 0, -3.6]} />
    <Glow p={[-5.4, 2.0, -4.0]} r={2.4} color="#ff9a8a" o={0.2} />
    {nK > 0.02 ? <group position={[0, 13.4, -11]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NO SEAT IN", s: 72, c: "#ff9a8a" }, { t: "PARLIAMENT", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {pK > 0.02 ? <group position={[0, 9.8, -10.2]} scale={[pK, pK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "FEIJOO SET", s: 72, c: "#8ae8ff" }, { t: "TO BE PM", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {dK > 0.02 ? <group position={[0, 6.4, -9.8]} scale={[dK, dK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="DAYS OR WEEKS — ABASCAL" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S6 50.54 – 61.71  the twist: his own warning came true =================== */
const K6: Key[] = [
  { t: 50.54, pos: [0, 4.4, 17.2], look: [0, 4.2, -6], fov: 60 },
  { t: 61.71, pos: [0, 4.2, 15.0], look: [0, 4.2, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const wK = seg(t, 51.0, 51.55, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 56.9, 57.45, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 59.2, 59.75, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 60.4, 60.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[57.0, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <BallotBox p={[-4.6, 0, -4.6]} />
    <Person p={[-1.2, 0, -3.2]} h={3.85} look={voter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.4, 0, -3.2]} h={3.85} look={sanchez} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3, nerv: 0.3 }} />
    <Plant p={[9.2, 0, -3.6]} />
    <Glow p={[0, 9, -11]} r={7} color="#ffd36a" o={0.12} />
    {wK > 0.02 ? <group position={[0, 13.4, -11]} scale={[wK, wK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "HE WARNED THEM", s: 72, c: "#ffd36a" }, { t: "ALL CAMPAIGN", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {dK > 0.02 ? <group position={[0, 9.8, -10.2]} scale={[dK, dK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "VOTERS DELIVERED", s: 64, c: "#8affc1" }, { t: "EXACTLY THAT", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 6.6, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="SPAIN TURNED RIGHT" bg="#2a0f14" fg="#ff9a8a" size={84} frame="#e5233a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 3.6, -9.4]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 5.57, 17.53, 26.75, 40.29, 50.54, 61.71];
export const TdnV26: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#2b1d24">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#141d2e" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#241a12" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#2b1d24" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#141d2e" trans="ghost">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0c1626" trans="whip">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 5.57 ? "rgba(255,120,100,.06)" : t < 17.53 ? "rgba(120,190,255,.06)" : t < 26.75 ? "rgba(255,200,110,.06)" : t < 40.29 ? "rgba(255,120,100,.06)" : t < 50.54 ? "rgba(120,190,255,.06)" : "rgba(255,200,110,.06)"} />
      {/* S1 chip: what this is */}
      {t > 0.4 && t < 2.6 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center" }}>
          <span style={{ display: "inline-block", background: "rgba(10,16,30,.88)", color: "#ff9a8a", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 38, padding: "14px 26px", borderRadius: 18 }}>
            SPAIN: FAR RIGHT BACK IN POWER
          </span>
        </div>
      ) : null}
      <Captions />
    </AbsoluteFill>
  );
};
