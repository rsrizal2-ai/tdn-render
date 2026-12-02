// TDN v31 — "India Votes to Nearly Double Its Parliament: 850 Seats":
// The Lok Sabha passed the Constitution (132nd Amendment) Bill on Tue
// 1 Dec 2026 by 363 votes to 166, with one abstention — clearing the
// two-thirds bar. The bill raises the Lok Sabha's maximum strength from
// 550 to 850 (815 states + 35 UTs) via a uniform 50% seat increase for
// every state and UT, and paves the way for a one-third (33%) women's
// reservation once new boundaries are drawn. The seat-share map stays
// frozen until 2051. An earlier attempt, the 131st Amendment, was
// defeated in April 2026 (298-230). NOT law yet: it now goes to the
// Rajya Sabha (taking it up 2 Dec) and then needs ratification by at
// least 14 state assemblies. Lok Sabha size barely changed since 1971,
// while India's population has more than doubled.
// Sources: Le Monde 2 Dec 2026; Bar and Bench; JagranJosh; OneMint;
// Parliamentary Affairs. Verified 2 Dec 2026.
// CAUTION: 850 is the constitutional MAXIMUM; the script says "maximum
// of 850". The bill is "not law yet" — Rajya Sabha + 14 state
// assemblies remain. No partisan framing of who benefits.
// 9:16 720x1280 30fps, 2001 frames (66.63 s voiceover). Production only — parent releases.
// CUTS = [0, 4.78, 15.17, 29.96, 40.7, 49.38, 66.63].
// S1 hook / S2 the vote / S3 the change /
// S4 last time it failed / S5 not law yet / S6 why it matters + close
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, Calendar, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Lectern } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const speaker: Look = { skin: "#d9a06a", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const mpGreen: Look = { skin: "#e8b98d", body: "#2f7a4a", outfit: "suit", tie: "#1d2f4d", hair: "short", hairColor: "#23232e", shoe: "#1b1b2a" };
const mpRed: Look = { skin: "#f2c894", body: "#7a2a3a", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#3a2c1c", shoe: "#23231f" };
const citizen: Look = { skin: "#d9a87e", body: "#c0643a", outfit: "shirt", hair: "short", hairColor: "#4a4a55", shoe: "#1b1b2a" };

/* ---------- scene wrapper (same pattern as TdnV25/TdnV29) ---------- */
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
/* rows of parliament seats: green benches */
const SeatRows: React.FC<{ p?: V3; rows?: number; color?: string }> = ({ p = [0, 0, 0], rows = 3, color = "#2f7a4a" }) => (
  <group position={p}>
    {Array.from({ length: rows }, (_, r) => (
      <group key={r} position={[0, 0, -r * 1.6]}>
        {[-4.4, -2.2, 0, 2.2, 4.4].map((x, i) => (
          <Box key={i} p={[x, 0.55 + r * 0.35, 0]} s={[1.9, 1.1, 0.9]} color={r === 0 ? color : "#27663d"} line={2} />
        ))}
      </group>
    ))}
  </group>
);

/* =================== S1 0 – 4.78  hook: 850 seats =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.6, 17.5], look: [0, 3.6, -6], fov: 60 },
  { t: 4.78, pos: [0, 4.4, 15.5], look: [0, 3.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 3.3, 3.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={4.0} color="#ffd36a" o={0.3} />
    <SeatRows p={[0, 0, -6.0]} rows={3} />
    <Person p={[-2.6, 0, -2.6]} h={3.85} look={mpGreen} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.4 }} />
    <Person p={[2.6, 0, -2.6]} h={3.85} look={mpRed} f={f} pose={{ mood: "worry", arms: "up", armK: 0.6, armR: [0.5, 1.1], lookX: -0.4, nerv: 0.3 }} />
    <Sign p={[0, 17.4, -12]} s={[11.2, 0.95]} text="LOK SABHA — NEW DELHI" bg="#101828" fg="#ffd36a" size={80} frame="#c9a227" />
    {bK > 0.02 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#1d1608" frame="#c9a227" lines={[{ t: "850 SEATS", s: 110, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.2, -10.2]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="NEARLY DOUBLE" color="#2fd46a" /></group> : null}
  </>);
};

/* =================== S2 4.78 – 15.17  the vote: 363–166 =================== */
const K2: Key[] = [
  { t: 4.78, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 15.17, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 4.9, 5.45, Easing.out(Easing.back(1.7)));
  const vK = seg(t, 9.7, 10.25, Easing.out(Easing.back(2.2)));
  const cK = seg(t, 13.1, 13.65, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[9.8, 0.09]]} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    <Lectern p={[0, 0, -5.4]} h={2.2} color="#2a1846" label="SPEAKER" />
    <Person p={[-3.4, 0, -4.6]} h={3.85} look={speaker} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.7, armR: [0.8, 0.5], lookX: 0.5 }} />
    <Person p={[-5.6, 0, -2.6]} h={3.7} look={mpGreen} f={f} pose={{ mood: "deadpan", arms: "up", armK: 0.7, armR: [0.5, 1.2], lookX: 0.4 }} />
    <Person p={[3.6, 0, -2.6]} h={3.7} look={mpRed} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.3 }} />
    <Person p={[5.8, 0, -2.6]} h={3.7} look={mpGreen} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
    <Sign p={[0, 17.4, -12]} s={[10.8, 0.95]} text="TUESDAY — DECEMBER 1" bg="#101828" fg="#ffd36a" size={84} frame="#c9a227" />
    {bK > 0.02 && t < 9.7 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "LOK SABHA PASSES", s: 64, c: "#ffd36a" }, { t: "132ND AMENDMENT", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {vK > 0.02 && t < 13.1 ? <group position={[0, 10.2, -10]} scale={[vK, vK, 1]}><Stamp p={[0, 0, 0]} w={11.2} text="363 – 166" color="#2fd46a" /></group> : null}
    {cK > 0.02 ? <group position={[0, 6.6, -9.8]} scale={[cK, cK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="TWO-THIRDS BAR CLEARED" bg="#0d2f47" fg="#8ae8ff" size={74} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S3 15.17 – 29.96  the change: 543 to max 850 =================== */
const K3: Key[] = [
  { t: 15.17, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 29.96, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 17.9, 18.45, Easing.out(Easing.back(1.7)));
  const pK = seg(t, 22.5, 23.05, Easing.out(Easing.back(1.7)));
  const wK = seg(t, 27.7, 28.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[22.6, 0.08]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    <SeatRows p={[0, 0, -6.0]} rows={3} />
    <Cyl p={[-5.2, 2.6, -5.6]} rt={0.09} rb={0.09} h={5.2} color="#8a8f9c" line={1} />
    <CanvasPlane p={[-5.2, 5.6, -5.6]} s={[2.6, 1.8]} px={[256, 170]} draw={(c, W, H) => { c.fillStyle = "#2f7a4a"; c.fillRect(0, 0, W, H); c.fillStyle = "#f5f7fa"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 110px Inter, Arial"; c.fillText("543", W / 2, H / 2); }} />
    <Cyl p={[5.2, 2.6, -5.6]} rt={0.09} rb={0.09} h={5.2} color="#8a8f9c" line={1} />
    <CanvasPlane p={[5.2, 5.6, -5.6]} s={[2.6, 1.8]} px={[256, 170]} draw={(c, W, H) => { c.fillStyle = "#c9a227"; c.fillRect(0, 0, W, H); c.fillStyle = "#14141f"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 110px Inter, Arial"; c.fillText("850", W / 2, H / 2); }} />
    <Person p={[-2.6, 0, -2.6]} h={3.85} look={mpGreen} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.4 }} />
    <Person p={[2.6, 0, -2.6]} h={3.8} look={citizen} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.3 }} />
    {bK > 0.02 && t < 22.5 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "543 ELECTED", s: 68, c: "#8ae8ff" }, { t: "TO A MAX OF 850", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {pK > 0.02 && t < 27.7 ? <group position={[0, 13.6, -11]} scale={[pK, pK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#1d1608" frame="#c9a227" lines={[{ t: "+50% MORE SEATS", s: 68, c: "#ffd36a" }, { t: "EVERY STATE", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {wK > 0.02 ? <group position={[0, 9.6, -10.2]} scale={[wK, wK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f2a" frame="#c9a227" lines={[{ t: "1/3 OF SEATS", s: 68, c: "#ffd36a" }, { t: "RESERVED FOR WOMEN", s: 56, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 29.96 – 40.7  last time it failed: April 2026 =================== */
const K4: Key[] = [
  { t: 29.96, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 40.7, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const fK = seg(t, 30.1, 30.65, Easing.out(Easing.back(2.2)));
  const rK = seg(t, 34.4, 34.95, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 35.5, 36.05, Easing.out(Easing.back(1.7)));
  const zK = seg(t, 38.6, 39.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[32.6, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#1d1426" b="#150e1d" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241430" line={0} />
    <Calendar p={[0, 7.0, -7.0]} month="APRIL" day="2026" s={2.6} mark="X" markK={1} />
    <Person p={[-3.6, 0, -2.6]} h={3.85} look={mpRed} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.3, nerv: 0.3 }} />
    <Person p={[3.6, 0, -2.6]} h={3.85} look={mpGreen} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Plant p={[-8.6, 0, -4.4]} />
    <Plant p={[8.6, 0, -4.4]} />
    {fK > 0.02 && t < 34.4 ? <group position={[0, 13.6, -11]} scale={[fK, fK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="FAILED IN APRIL" /></group> : null}
    {rK > 0.02 && t < 38.6 ? <group position={[0, 13.6, -11]} scale={[rK, rK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "REWRITTEN DEAL", s: 72, c: "#ffd36a" }, { t: "NO STATE LOSES SHARE", s: 52, c: "#f5f7fa" }]} /></group> : null}
    {zK > 0.02 ? <group position={[0, 9.6, -10.2]} scale={[zK, zK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="FROZEN UNTIL 2051" bg="#0d2f47" fg="#8ae8ff" size={84} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S5 40.7 – 49.38  not law yet: Rajya Sabha next =================== */
const K5: Key[] = [
  { t: 40.7, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 49.38, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const nK = seg(t, 40.8, 41.35, Easing.out(Easing.back(2.2)));
  const rK = seg(t, 42.7, 43.25, Easing.out(Easing.back(1.7)));
  const aK = seg(t, 46.3, 46.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[42.8, 0.08]]} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    {/* the upper house: red benches in a second chamber */}
    <SeatRows p={[0, 0, -6.0]} rows={2} color="#7a2a3a" />
    <Person p={[-3.4, 0, -2.6]} h={3.85} look={speaker} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.4 }} />
    <Person p={[3.4, 0, -2.6]} h={3.8} look={citizen} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.3 }} />
    <Sign p={[0, 17.4, -12]} s={[11.2, 0.95]} text="RAJYA SABHA — THE UPPER HOUSE" bg="#101828" fg="#ffd36a" size={72} frame="#c9a227" />
    {nK > 0.02 && t < 42.7 ? <group position={[0, 13.6, -11]} scale={[nK, nK, 1]}><Stamp p={[0, 0, 0]} w={11.2} text="NOT LAW YET" color="#e5233a" /></group> : null}
    {rK > 0.02 && t < 46.3 ? <group position={[0, 13.6, -11]} scale={[rK, rK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "NEXT: RAJYA SABHA", s: 64, c: "#8ae8ff" }, { t: "DECEMBER 2", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {aK > 0.02 ? <group position={[0, 9.6, -10.2]} scale={[aK, aK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="THEN 14 STATE ASSEMBLIES" bg="#101828" fg="#ffd36a" size={72} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S6 49.38 – 66.63  why it matters + close =================== */
const K6: Key[] = [
  { t: 49.38, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 66.63, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const uK = seg(t, 51.5, 52.05, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 56.5, 57.05, Easing.out(Easing.back(2.2)));
  const mK = seg(t, 57.8, 58.35, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 65.0, 65.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* 1971 vs today: two panels, small crowd vs big crowd */}
    <CanvasPlane p={[-3.4, 6.8, -6.4]} s={[4.6, 3.1]} px={[512, 342]} frame="#38b6d9" draw={(c, W, H) => { c.fillStyle = "#0d2f47"; c.fillRect(0, 0, W, H); c.fillStyle = "#8ae8ff"; c.textAlign = "center"; c.font = "900 72px Inter, Arial"; c.fillText("1971", W / 2, 90); c.fillStyle = "#f5f7fa"; c.font = "900 54px Inter, Arial"; c.fillText("548 MILLION", W / 2, 190); c.fillText("PEOPLE", W / 2, 260); }} />
    <CanvasPlane p={[3.4, 6.8, -6.4]} s={[4.6, 3.1]} px={[512, 342]} frame="#c9a227" draw={(c, W, H) => { c.fillStyle = "#1d1608"; c.fillRect(0, 0, W, H); c.fillStyle = "#ffd36a"; c.textAlign = "center"; c.font = "900 72px Inter, Arial"; c.fillText("TODAY", W / 2, 90); c.fillStyle = "#f5f7fa"; c.font = "900 54px Inter, Arial"; c.fillText("1.45 BILLION", W / 2, 190); c.fillText("PEOPLE", W / 2, 260); }} />
    <Person p={[-2.6, 0, -2.6]} h={3.85} look={citizen} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.4 }} />
    <Person p={[2.6, 0, -2.6]} h={3.8} look={mpGreen} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.4 }} />
    {uK > 0.02 && t < 56.5 ? <group position={[0, 13.6, -11]} scale={[uK, uK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "UNCHANGED", s: 72, c: "#ffd36a" }, { t: "SINCE 1971", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {dK > 0.02 && t < 57.8 ? <group position={[0, 10.0, -10]} scale={[dK, dK, 1]}><Stamp p={[0, 0, 0]} w={12.4} text="POPULATION MORE THAN DOUBLED" color="#2fd46a" /></group> : null}
    {mK > 0.02 && t < 65.0 ? <group position={[0, 13.6, -11]} scale={[mK, mK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#1d1608" frame="#c9a227" lines={[{ t: "850 SEATS", s: 76, c: "#ffd36a" }, { t: "A NEW MAP", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.0, -9.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 4.78, 15.17, 29.96, 40.7, 49.38, 66.63];
export const TdnV31: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1d2a44">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1d2a44" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#241a12" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d1426" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1d2a44" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#16233a" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 4.78 ? "rgba(255,200,110,.06)" : t < 15.17 ? "rgba(120,170,255,.06)" : t < 29.96 ? "rgba(255,180,90,.06)" : t < 40.7 ? "rgba(150,90,255,.06)" : t < 49.38 ? "rgba(120,170,255,.06)" : "rgba(255,200,110,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
