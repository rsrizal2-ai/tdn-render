// FB REEL #49 — "18 Years in a Dubai Prison. Now They're Free."
// FB 10:00 slot, premake 7 Dec 2026. Story: British businessmen Ryan
// Cornelius, 72, and his business partner Charles Ridley were freed after
// 18 years detained in Dubai and returned to the UK on Sat 5 Dec 2026.
// Arrested May 2008 (Cornelius at Dubai airport, transiting to Bahrain);
// jailed over fraud linked to a $501m loan from Dubai Islamic Bank
// (£372m per BBC); 10-year sentences in 2011, completed 2018, then
// detention extended 20 more years over alleged unpaid debt; UN Working
// Group ruled the detention arbitrary (2022); release followed personal
// interventions by Foreign Secretary Ed Miliband and special envoy
// Alistair Burt; Cornelius landed at Heathrow 8.20pm Sat 5 Dec, reunited
// with wife Heather — first Christmas with family in 18 years. Verified
// 7 Dec 2026 (PA via Glasgow Times; The Times; LADbible citing BBC /
// The Independent; ITV/Energy Radio; FCDO confirmation).
// Hook-first, payoff (freedom) stated in the hook; middle delivers the
// twist (sentence extended + UN ruling). 9:16 720x1280 30fps, 1431 frames
// (47.62 s voiceover). Production only — parent releases.
// CUTS = [0, 6.64, 11.25, 19.06, 27.54, 31.74, 40.34, 47.62].
// S1 hook 18 years in a Dubai prison / S2 May 2008 arrest at Dubai
// airport / S3 the $501m loan case / S4 10 years served, +20 more years /
// S5 UN: arbitrary detention / S6 diplomacy won, landed at Heathrow /
// S7 first Christmas at home + brand.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Building } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const ryan: Look = { skin: "#e8b98d", body: "#3a3a4a", outfit: "shirt", shirt: "#dfe8f2", hair: "grey", hairColor: "#c9c9d4", shoe: "#0c0c12" };
const charles: Look = { skin: "#d9a06a", body: "#2a2a3a", outfit: "shirt", shirt: "#e8ecf2", hair: "short", hairColor: "#6a6a72", shoe: "#0c0c12" };
const officer: Look = { skin: "#c98f5f", body: "#1d2c49", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const banker: Look = { skin: "#e8b98d", body: "#1d2c49", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#3a3a44", shoe: "#0c0c12" };
const heather: Look = { skin: "#e8b98d", body: "#7a2a4a", outfit: "shirt", shirt: "#f5f7fa", hair: "bob", hairColor: "#8a5a3a", shoe: "#0c0c12" };
const diplomat: Look = { skin: "#d9a06a", body: "#1d2c49", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#a9aab4", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV46/FbV45) ---------- */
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

/* ---------- shared props (same as FbV46) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);

/* ---------- shared cell dressing ---------- */
const CellBars = () => (<>
  {[-5.4, -3.6, -1.8, 0, 1.8, 3.6, 5.4].map((x) => (
    <Box key={x} p={[x, 3.6, -1.6]} s={[0.22, 7.2, 0.22]} color="#3a3a4a" line={1} />
  ))}
  <Box p={[0, 7.3, -1.6]} s={[12.4, 0.3, 0.3]} color="#3a3a4a" line={1} />
</>);
const Desk = () => (<>
  <Box p={[0, 1.1, -4.6]} s={[13, 2.2, 1.4]} color="#6b4423" line={1} />
  <Box p={[0, 2.3, -4.6]} s={[13, 0.25, 1.5]} color="#8a5a2e" line={1} />
</>);
const PaperStack = ({ p }: { p: V3 }) => (<>
  <Box p={[p[0], p[1] + 0.12, p[2]]} s={[2.6, 0.24, 1.9]} color="#f5f7fa" line={1} />
  <Box p={[p[0], p[1] + 0.36, p[2]]} s={[2.6, 0.24, 1.9]} color="#e8ecf2" line={1} />
  <Box p={[p[0], p[1] + 0.6, p[2]]} s={[2.6, 0.24, 1.9]} color="#f5f7fa" line={1} />
</>);
const Suitcase = ({ p }: { p: V3 }) => (<>
  <Box p={p} s={[1.3, 1.1, 0.5]} color="#7a2a2a" line={1} />
  <Box p={[p[0], p[1] + 0.7, p[2]]} s={[0.6, 0.25, 0.2]} color="#3a3a4a" line={1} />
</>);
const Flag = ({ x }: { x: number }) => (<>
  <Cyl p={[x, 4.5, -9.6]} rt={0.07} rb={0.07} h={9} color="#8a8a96" line={1} />
  <Box p={[x, 8.2, -9.6]} s={[2.3, 1.4, 0.08]} color="#5b9bd5" line={1} />
</>);
const XmasTree = ({ x = 0 }: { x?: number }) => (<>
  <Box p={[x, 0.4, -8.5]} s={[0.45, 0.8, 0.45]} color="#6b4423" line={1} />
  <Cyl p={[x, 1.7, -8.5]} rt={1.45} rb={2.1} h={2.1} color="#1e6b34" line={1} />
  <Cyl p={[x, 3.3, -8.5]} rt={1.05} rb={1.6} h={1.9} color="#237a3c" line={1} />
  <Cyl p={[x, 4.7, -8.5]} rt={0.6} rb={1.15} h={1.7} color="#2a8a44" line={1} />
  <Glow p={[x, 5.9, -8.3]} r={1.0} color="#ffd36a" o={0.85} />
</>);

/* =================== S1 0 – 6.64  hook: 18 years in a Dubai prison =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 6.64, pos: [0, 4.2, 16.6], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.55, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#333a4a" b="#262b38" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#333a4a" line={0} />
    <Person p={[-2.6, 0, -2.8]} h={3.7} look={ryan} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, sweat: 0.6, lookX: 0.3 }} />
    <Person p={[2.6, 0, -2.8]} h={3.7} look={charles} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, sweat: 0.5, lookX: -0.3 }} />
    <CellBars />
    {bK > 0.02 ? <group position={[0, 12.7, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "18 YEARS", s: 110, c: "#ffd36a" }, { t: "IN A DUBAI PRISON", s: 66, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 6.64 – 11.25  May 2008: arrested at Dubai airport =================== */
const K2: Key[] = [
  { t: 6.64, pos: [-1.2, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 11.25, pos: [-0.8, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 6.94, 7.49, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[6.9, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1d2c49" b="#16233a" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#232838" line={0} />
    <Glow p={[0, 8.6, -9.6]} r={3.0} color="#8ae8ff" o={0.3} />
    <Person p={[0, 0, -3.4]} h={3.7} look={ryan} f={f} pose={{ mood: "shock", arms: "down", nerv: 0.55, sweat: 0.8, lookX: 0 }} />
    <Person p={[-4.9, 0, -2.8]} h={3.7} look={officer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.9, 0, -2.8]} h={3.7} look={officer} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    <Suitcase p={[1.9, 0.55, -2.4]} />
    <Suitcase p={[-2.1, 0.55, -2.2]} />
    {bK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#38b6d9" lines={[{ t: "MAY 2008", s: 96, c: "#8ae8ff" }, { t: "ARRESTED AT DUBAI AIRPORT", s: 52, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 11.25 – 19.06  the case: $501m loan =================== */
const K3: Key[] = [
  { t: 11.25, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 19.06, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 11.55, 12.1, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[11.5, 0.09]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#1d2c49" b="#16233a" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#232838" line={0} />
    <Desk />
    <PaperStack p={[-3.4, 2.45, -4.2]} />
    <PaperStack p={[3.4, 2.45, -4.2]} />
    <Person p={[-2.6, 0, -2.8]} h={3.7} look={ryan} f={f} pose={{ mood: "gulp", arms: "hold", nerv: 0.4, sweat: 0.6, lookX: 0.3 }} />
    <Person p={[2.6, 0, -2.8]} h={3.7} look={charles} f={f} pose={{ mood: "gulp", arms: "hold", nerv: 0.4, sweat: 0.6, lookX: -0.3 }} />
    <Person p={[5.8, 0, -2.8]} h={3.9} look={banker} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "$501M LOAN", s: 96, c: "#ffd36a" }, { t: "DUBAI ISLAMIC BANK", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 19.06 – 27.54  10 years served, +20 more years =================== */
const K4: Key[] = [
  { t: 19.06, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 27.54, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 19.36, 19.91, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 23.1, 23.65, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[19.3, 0.09], [23.1, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#332a4a" b="#262038" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#332a4a" line={0} />
    <Person p={[-2.6, 0, -2.8]} h={3.7} look={ryan} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.5, sweat: 0.7, lookX: 0.3 }} />
    <Person p={[2.6, 0, -2.8]} h={3.7} look={charles} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.5, sweat: 0.7, lookX: -0.3 }} />
    <CellBars />
    {bK > 0.02 && t < 23.1 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "10 YEARS SERVED", s: 72, c: "#ffd36a" }, { t: "SENTENCE DONE — 2018", s: 62, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "+20 MORE YEARS", s: 88, c: "#ff9a8a" }, { t: "INSTEAD OF FREEDOM", s: 62, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 27.54 – 31.74  UN: arbitrary detention =================== */
const K5: Key[] = [
  { t: 27.54, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 31.74, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 27.84, 28.39, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[27.8, 0.09]]} />
    <Lights warm="#cfe6ff" />
    <Floor kind="tile" a="#0e2a4a" b="#0a2038" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#12365e" line={0} />
    <Flag x={-6.8} />
    <Flag x={6.8} />
    <Person p={[0, 0, -3.4]} h={3.9} look={diplomat} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0 }} />
    <Person p={[-5.4, 0, -2.8]} h={3.7} look={ryan} f={f} pose={{ mood: "gulp", arms: "hold", nerv: 0.4, sweat: 0.5, lookX: 0.5 }} />
    <Person p={[5.4, 0, -2.8]} h={3.7} look={charles} f={f} pose={{ mood: "gulp", arms: "hold", nerv: 0.4, sweat: 0.5, lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0e2a4a" frame="#5b9bd5" lines={[{ t: "UN: ARBITRARY", s: 88, c: "#8ae8ff" }, { t: "DETENTION", s: 88, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 31.74 – 40.34  diplomacy won, landed at Heathrow =================== */
const K6: Key[] = [
  { t: 31.74, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 40.34, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 32.04, 32.59, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 36.1, 36.65, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[32.0, 0.09], [36.1, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1d2c49" b="#16233a" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#232838" line={0} />
    <Glow p={[0, 8.6, -9.6]} r={3.0} color="#ffd36a" o={0.3} />
    <Person p={[-4.6, 0, -3.4]} h={3.7} look={ryan} f={f} pose={{ mood: "smile", arms: "down", lookX: 0.5 }} />
    <Person p={[-1.4, 0, -3.4]} h={3.7} look={charles} f={f} pose={{ mood: "smile", arms: "down", lookX: 0.5 }} />
    <Person p={[4.8, 0, -2.8]} h={3.7} look={heather} f={f} pose={{ mood: "smile", arms: "down", lookX: -0.5 }} />
    <Suitcase p={[-3.2, 0.55, -2.2]} />
    <Suitcase p={[0.2, 0.55, -2.2]} />
    {bK > 0.02 && t < 36.1 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "DIPLOMACY WON", s: 88, c: "#ffd36a" }, { t: "MILIBAND RAISED IT AGAIN AND AGAIN", s: 40, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "LANDED AT HEATHROW", s: 72, c: "#ffd36a" }, { t: "SATURDAY 5 DECEMBER", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S7 40.34 – 47.62  first Christmas at home + brand =================== */
const K7: Key[] = [
  { t: 40.34, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 47.62, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const sK = seg(t, 40.64, 41.19, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 46.1, 46.65, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#2a1e3a" b="#1e1628" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2a2138" line={0} />
    <Glow p={[0, 6.8, -10.6]} r={4.4} color="#ff8a3c" o={0.4} />
    <XmasTree x={-7.6} />
    <Person p={[-5.2, 0, -5.2]} h={3.85} look={ryan} f={f} pose={{ mood: "smile", arms: "down", lookX: 0.5 }} />
    <Person p={[0, 0, -5.2]} h={3.85} look={heather} f={f} pose={{ mood: "smile", arms: "down", lookX: 0 }} />
    <Person p={[5.2, 0, -5.2]} h={3.85} look={charles} f={f} pose={{ mood: "smile", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {sK > 0.02 && t < 46.1 ? <group position={[0, 9.6, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="FIRST CHRISTMAS AT HOME" bg="#101828" fg="#ffd36a" size={130} frame="#c9a227" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 6.64, 11.25, 19.06, 27.54, 31.74, 40.34, 47.62];
export const FbV49: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#12161f">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#16233a" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#16233a" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1a142e">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a2038" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#16233a">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#1e1628" trans="flash">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 6.64 ? "rgba(120,190,255,.06)" : t < 11.25 ? "rgba(120,190,255,.06)" : t < 19.06 ? "rgba(255,200,110,.06)" : t < 27.54 ? "rgba(255,200,110,.06)" : t < 31.74 ? "rgba(120,190,255,.05)" : t < 40.34 ? "rgba(255,200,110,.05)" : "rgba(255,160,80,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
