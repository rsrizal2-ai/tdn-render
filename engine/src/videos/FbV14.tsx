// FB REEL #14 — "A Baby's First Days. And Last.":
// A Wisconsin infant has died of congenital measles — the first US newborn
// fatality in the current outbreak. Wisconsin DHS announced the death Tue 1
// Dec 2026 (AP; NBC; CIDRAP). The infant was from Grant County; officials
// shared no further details, citing patient privacy. Fourth measles death in
// Wisconsin this year; the state's largest outbreak in more than 35 years.
// 1,141 cases across 28 counties since August; 26 hospitalised. Almost every
// case in people who were not vaccinated. Handled with care: no graphic
// detail, no identification of the family, focus on the public-health facts.
// Verified 2 Dec 2026 (Wisconsin DHS via AP/NBC/CIDRAP; CDC case tally).
// 9:16 720x1280 30fps, 1162 frames (38.64 s voiceover). Production only — parent releases.
// CUTS = [0, 5.22, 10.95, 15.95, 21.43, 28.48, 34.19, 38.64].
// S1 hook / S2 the announcement / S3 Grant County / S4 the scale / S5 the count / S6 the vaccine / S7 closing
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, ChartScreen, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const parent: Look = { skin: "#e8b98d", body: "#2c4a6e", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const parent2: Look = { skin: "#d9a06a", body: "#5e2a2a", outfit: "suit", tie: "#2f8f6e", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const official: Look = { skin: "#c98f5f", body: "#1d2f4d", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const doctor: Look = { skin: "#f2c894", body: "#2a3a5e", outfit: "suit", tie: "#2f8f6e", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV03) ---------- */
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

/* ---------- shared props (same as FbV03) ---------- */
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
/* a small empty crib, kept soft and abstract: base, rails, blanket, one star above */
const Crib: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 0.9, 0]} s={[4.4, 0.5, 2.2]} color="#8a6a4a" line={2} />
    <Box p={[0, 1.35, 0]} s={[4.0, 0.35, 1.9]} color="#f7f2e6" line={1} />
    <Box p={[-1.4, 1.35, 0]} s={[1.2, 0.4, 1.9]} color="#9fc2ee" line={1} />
    {[-2.1, 2.1].map((x) => [-1.0, 1.0].map((z) => <Cyl key={x + "," + z} p={[x, 1.6, z]} rt={0.09} h={1.6} color="#8a6a4a" line={1} />))}
    <Box p={[0, 2.35, 1.02]} s={[4.4, 0.14, 0.14]} color="#8a6a4a" line={1} />
    <Box p={[0, 2.35, -1.02]} s={[4.4, 0.14, 0.14]} color="#8a6a4a" line={1} />
    <Box p={[-2.12, 2.35, 0]} s={[0.14, 0.14, 2.2]} color="#8a6a4a" line={1} />
    <Box p={[2.12, 2.35, 0]} s={[0.14, 0.14, 2.2]} color="#8a6a4a" line={1} />
    <Glow p={[0, 4.6, 0]} r={1.1} color="#ffd36a" o={0.55} />
    <Ball p={[0, 4.6, 0]} r={0.28} color="#ffd36a" />
  </group>
);

/* =================== S1 0 – 5.22  hook: a baby's first days. and last. =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 5.22, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 0.5, 1.05, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 1.38, 1.93, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 2.81, 3.36, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} />
    <Lights warm="#dfe8ff" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Crib p={[0, 0, -4.6]} />
    <Person p={[-5.6, 0, -5.2]} h={3.85} look={parent} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.35, nerv: 0.2 }} />
    <Person p={[5.6, 0, -5.2]} h={3.85} look={parent2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.35, nerv: 0.2 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {b0K > 0.02 && t < 1.38 ? <group position={[0, 13.4, -10.4]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "A BABY'S FIRST DAYS", s: 64, c: "#ffd36a" }]} /></group> : null}
    {bK > 0.02 && t < 2.81 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "AND LAST.", s: 88, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 10.0, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "A NEWBORN HAS DIED", s: 60, c: "#8ae8ff" }, { t: "IN WISCONSIN", s: 60, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 5.22 – 10.95  the announcement: first in America =================== */
const K2: Key[] = [
  { t: 5.22, pos: [-1.2, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 10.95, pos: [-0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const sK = seg(t, 6.12, 6.67, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 7.78, 8.33, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 8.97, 9.52, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#14263e" b="#101e33" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Box p={[-6.0, 1.0, -5.4]} s={[2.4, 2.0, 1.2]} color="#5a3a1e" line={2} />
    <Person p={[-4.4, 0, -5.6]} h={3.85} look={official} f={f} pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.8, 0, -5.4]} h={3.85} look={doctor} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {sK > 0.02 && t < 7.78 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.0, 0.95]} text="HEALTH DEPARTMENT" bg="#101828" fg="#ffd36a" size={105} frame="#c9a227" /></group> : null}
    {bK > 0.02 && t < 8.97 ? <group position={[0, 10.0, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "FIRST IN AMERICA", s: 68, c: "#ffd36a" }]} /></group> : null}
    {s2K > 0.02 ? <group position={[0, 6.6, -9.4]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[10.4, 0.95]} text="BORN WITH MEASLES" bg="#0d2f47" fg="#8ae8ff" size={110} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S3 10.95 – 15.95  Grant County: no more details =================== */
const K3: Key[] = [
  { t: 10.95, pos: [1.2, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 15.95, pos: [0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const sK = seg(t, 11.81, 12.36, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 12.6, 13.15, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 15.31, 15.86, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <CanvasPlane p={[0, 5.2, -9.8]} s={[11, 5.77]} px={[1024, 537]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#0e1630"; c.fillRect(0, 0, W, H);
      c.strokeStyle = "rgba(120,160,255,.4)"; c.lineWidth = 3;
      c.beginPath(); c.moveTo(80, 420); c.quadraticCurveTo(400, 300, 940, 380); c.stroke();
      c.fillStyle = "#ffd36a"; c.beginPath(); c.arc(330, 250, 30, 0, 7); c.fill();
      c.strokeStyle = "#fff"; c.lineWidth = 5; c.beginPath(); c.arc(330, 250, 30, 0, 7); c.stroke();
      c.fillStyle = "#f5f7fa"; c.font = "900 62px Inter, Arial"; c.textAlign = "left"; c.textBaseline = "middle";
      c.fillText("GRANT COUNTY", 380, 250);
      c.fillStyle = "#8ae8ff"; c.font = "900 54px Inter, Arial";
      c.fillText("WISCONSIN", 380, 330);
    }} />
    <Person p={[-5.4, 0, -5.4]} h={3.85} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[5.4, 0, -5.4]} h={3.85} look={doctor} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {sK > 0.02 && t < 12.6 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[10.0, 0.95]} text="GRANT COUNTY" bg="#101828" fg="#ffd36a" size={120} frame="#c9a227" /></group> : null}
    {bK > 0.02 && t < 15.31 ? <group position={[0, 10.0, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "NO MORE DETAILS", s: 64, c: "#8ae8ff" }, { t: "SHARED", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 ? <group position={[0, 6.6, -9.4]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[10.4, 0.95]} text="PRIVACY, FOR THE FAMILY" bg="#101828" fg="#ffd36a" size={85} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S4 15.95 – 21.43  the scale: fourth death, biggest outbreak =================== */
const K4: Key[] = [
  { t: 15.95, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 21.43, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 16.24, 16.79, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 18.75, 19.3, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#14263e" b="#101e33" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Person p={[-5.4, 0, -5.4]} h={3.85} look={official} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.3 }} />
    <Person p={[5.4, 0, -5.4]} h={3.85} look={doctor} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Person p={[0, 0, -4.8]} h={3.7} look={parent} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.2, hunch: 0.3 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 18.75 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "4TH DEATH", s: 72, c: "#ffd36a" }, { t: "THIS YEAR", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 10.0, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "LARGEST OUTBREAK", s: 60, c: "#8ae8ff" }, { t: "IN 35 YEARS", s: 60, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 21.43 – 28.48  the count: 1,141 cases =================== */
const K5: Key[] = [
  { t: 21.43, pos: [-1.0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 28.48, pos: [-0.6, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const chartProg = clamp(seg(t, 21.61, 27.69));
  const bK = seg(t, 23.89, 24.44, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 25.99, 26.54, Easing.out(Easing.back(1.7)));
  const b3K = seg(t, 27.69, 28.24, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#0d2f47" b="#0a2438" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d3a52" line={0} />
    <ChartScreen p={[0, 5.0, -7.6]} s={[10, 5.0]} prog={chartProg} up label="CASES" />
    <Person p={[-5.6, 0, -5.4]} h={3.85} look={doctor} f={f} pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -5.4]} h={3.85} look={official} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 25.99 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "1,141 CASES", s: 84, c: "#ffd36a" }]} /></group> : null}
    {b2K > 0.02 && t < 27.69 ? <group position={[0, 10.0, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "28 COUNTIES", s: 72, c: "#8ae8ff" }]} /></group> : null}
    {b3K > 0.02 ? <group position={[0, 6.6, -9.4]} scale={[b3K, b3K, 1]}><Sign p={[0, 0, 0]} s={[10.4, 0.95]} text="26 HOSPITALIZED" bg="#101828" fg="#ffd36a" size={110} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S6 28.48 – 34.19  the vaccine =================== */
const K6: Key[] = [
  { t: 28.48, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 34.19, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 28.48, 29.03, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 30.87, 31.42, Easing.out(Easing.back(2.2)));
  const b2K = seg(t, 32.36, 32.91, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={3.2} color="#ffd36a" o={0.35} />
    <Person p={[-5.4, 0, -5.4]} h={3.85} look={doctor} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -5.4]} h={3.85} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 30.87 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "ALMOST EVERY CASE", s: 60, c: "#ffd36a" }]} /></group> : null}
    {stK > 0.02 && t < 32.36 ? <group position={[0, 7.2, -9.0]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="NOT VACCINATED" color="#e5233a" /></group> : null}
    {b2K > 0.02 ? <group position={[0, 10.0, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "VACCINATION IS", s: 64, c: "#8affc1" }, { t: "THE PROTECTION", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S7 34.19 – 38.64  closing: a life barely begun =================== */
const K7: Key[] = [
  { t: 34.19, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 38.64, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 35.21, 35.76, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 36.37, 36.92, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 37.58, 38.13, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#dfe8ff" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Crib p={[0, 0, -4.6]} />
    <Person p={[-5.6, 0, -5.2]} h={3.85} look={parent} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.35 }} />
    <Person p={[5.6, 0, -5.2]} h={3.85} look={parent2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.35 }} />
    {bK > 0.02 && t < 36.37 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "A LIFE BARELY BEGUN", s: 62, c: "#ffd36a" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 10.0, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "HOW MANY MORE", s: 60, c: "#8ae8ff" }, { t: "WARNINGS?", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 3.0, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 5.22, 10.95, 15.95, 21.43, 28.48, 34.19, 38.64];
export const FbV14: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#121c30">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101e33" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#121c30" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#101e33" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a2438">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#121c30" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#121c30">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 5.22 ? "rgba(120,190,255,.06)" : t < 10.95 ? "rgba(120,190,255,.06)" : t < 15.95 ? "rgba(255,200,110,.06)" : t < 21.43 ? "rgba(120,190,255,.06)" : t < 28.48 ? "rgba(255,140,60,.06)" : t < 34.19 ? "rgba(255,200,110,.06)" : "rgba(120,190,255,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
