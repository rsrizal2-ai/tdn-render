// TDN v36 — "Three Towns. Three Dead. One Night.":
// Late Tue 1 Dec into early Wed 2 Dec 2026, a shooting spree crossed
// three Ocean County, New Jersey towns. At about 11:56 p.m., Stafford
// Township police answered two 911 calls at a home on Sloop Road,
// Manahawkin, and found four people shot: two children dead at the
// scene, two adults taken to trauma centres. The suspect, 40-year-old
// Landy Acevedo-Rodriguez of Barnegat, had fled. Barnegat Officer Evan
// Sands tried to stop his vehicle and was shot dead. The suspect drove
// north into Lacey Township, fired at officers there, and was shot and
// killed by police. The violence spanned about ten miles of shoreline.
// The two children were students in local schools; Officer Sands was
// a husband and a father of two. Both the double homicide and the
// police shooting are under investigation; the motive has not been
// stated. Framed as justice/process news: no graphic detail, no victim
// names beyond what officials released (the children were not named).
// Sources: Ocean County Prosecutor's Office statement 2 Dec 2026;
// CNN 2 Dec 2026; Asbury Park Press 2 Dec 2026; Fox News 2 Dec 2026.
// Verified 3 Dec 2026. The children's ages (7 and 15, per sources
// cited by the Press) are NOT used — not officially released.
// 9:16 720x1280 30fps, 1920 frames (63.93 s voiceover). Production only — parent releases.
// CUTS = [0, 9.47, 22.44, 37.04, 49.24, 58.21, 63.93].
// S1 hook / S2 the 911 calls / S3 the suspect flees, Officer Sands /
// S4 Lacey + the span / S5 the victims + investigations / S6 the question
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

const officer: Look = { skin: "#e8b98d", body: "#1d2f4d", outfit: "shirt", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const officer2: Look = { skin: "#d9a06a", body: "#2a3a5e", outfit: "shirt", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const resident: Look = { skin: "#c98f5f", body: "#5e2a2a", outfit: "shirt", hair: "short", hairColor: "#3a2c1c", shoe: "#23231f" };
const official: Look = { skin: "#f2c894", body: "#1d2f4d", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as TdnV33) ---------- */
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
/* a suburban house: body, roof slab, door, lit windows */
const House: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 1.8, 0]} s={[6.4, 3.6, 4.0]} color="#3a2c1c" line={2} />
    <Box p={[0, 4.0, 0]} s={[7.2, 0.5, 4.8]} color="#2a1f14" line={2} rot={[0, 0, 0.12]} />
    <Box p={[0, 1.0, 2.02]} s={[1.4, 2.0, 0.1]} color="#1d2f4d" line={1} />
    <Box p={[-1.9, 2.2, 2.02]} s={[1.5, 1.3, 0.1]} color="#ffd36a" line={1} />
    <Box p={[1.9, 2.2, 2.02]} s={[1.5, 1.3, 0.1]} color="#ffd36a" line={1} />
  </group>
);
/* a car: body, cabin, wheels — colour picks police or suspect */
const Car: React.FC<{ p: V3; color?: string; police?: boolean }> = ({ p, color = "#2a2a36", police }) => (
  <group position={p}>
    <Box p={[0, 0.9, 0]} s={[4.6, 1.1, 2.2]} color={color} line={2} />
    <Box p={[-0.3, 1.8, 0]} s={[2.4, 0.9, 2.0]} color={police ? "#f5f7fa" : "#1d1d26"} line={2} />
    {police ? <Box p={[0, 2.35, 0]} s={[1.6, 0.25, 1.2]} color="#e5233a" line={1} /> : null}
    {police ? <Box p={[0.9, 2.35, 0]} s={[0.7, 0.25, 1.2]} color="#2f6fd6" line={1} /> : null}
    <Cyl p={[-1.5, 0.45, 1.05]} rt={0.45} h={0.25} color="#0c0c12" rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[1.5, 0.45, 1.05]} rt={0.45} h={0.25} color="#0c0c12" rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[-1.5, 0.45, -1.05]} rt={0.45} h={0.25} color="#0c0c12" rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[1.5, 0.45, -1.05]} rt={0.45} h={0.25} color="#0c0c12" rot={[Math.PI / 2, 0, 0]} />
  </group>
);

/* =================== S1 0 – 9.47  hook: three towns, three dead =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.0], look: [0, 4.2, -6], fov: 60 },
  { t: 9.47, pos: [0, 4.2, 16.0], look: [0, 4.2, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.5, 1.05, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 2.0, 2.55, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 3.6, 4.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#0d1b2e" b="#0a1424" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16233a" line={0} />
    <House p={[-4.6, 0, -5.6]} s={0.95} />
    <House p={[5.2, 0, -6.4]} s={0.8} />
    <Car p={[0.5, 0, -2.8]} police />
    <Glow p={[0.5, 2.6, -2.8]} r={2.2} color="#e5233a" o={0.35} />
    <Person p={[-1.8, 0, -4.4]} h={3.85} look={officer} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.3, nerv: 0.2 }} />
    <Person p={[3.4, 0, -4.4]} h={3.85} look={officer2} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Sign p={[0, 17.4, -12]} s={[11.2, 0.95]} text="NEW JERSEY — DECEMBER 1" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" />
    {bK > 0.02 && t < 2.0 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "THREE TOWNS.", s: 72, c: "#ff9a8a" }, { t: "THREE DEAD.", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 3.6 ? <group position={[0, 9.2, -10.2]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="ONE NIGHT" color="#e5233a" /></group> : null}
    {s2K > 0.02 ? <group position={[0, 10.0, -10]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="IT STARTED WITH A 911 CALL" bg="#0d2f47" fg="#8ae8ff" size={64} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S2 9.47 – 22.44  the 911 calls: Sloop Road =================== */
const K2: Key[] = [
  { t: 9.47, pos: [-1.2, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 22.44, pos: [-0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 13.7, 14.25, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 15.7, 16.25, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 18.7, 19.25, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 20.4, 20.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#101e33" b="#0c1728" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16233a" line={0} />
    <House p={[0, 0, -6.2]} s={1.15} />
    <Car p={[-6.2, 0, -3.0]} police />
    <Glow p={[-6.2, 2.6, -3.0]} r={2.0} color="#2f6fd6" o={0.35} />
    <Person p={[-3.2, 0, -3.4]} h={3.85} look={officer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[3.6, 0, -3.4]} h={3.85} look={officer2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    <Person p={[6.2, 0, -4.6]} h={3.85} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.35, nerv: 0.3 }} />
    {bK > 0.02 && t < 15.7 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "TWO 911 CALLS", s: 76, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 && t < 18.7 ? <group position={[0, 10.0, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="SLOOP ROAD — 11:56 P.M." bg="#0d2f47" fg="#8ae8ff" size={72} frame="#38b6d9" /></group> : null}
    {b2K > 0.02 && t < 20.4 ? <group position={[0, 13.6, -11]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "2 CHILDREN DEAD", s: 68, c: "#ff9a8a" }, { t: "AT THE SCENE", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 ? <group position={[0, 10.0, -10]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="TWO ADULTS TO TRAUMA CENTRES" bg="#101828" fg="#ffd36a" size={58} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S3 22.44 – 37.04  the suspect flees; Officer Sands =================== */
const K3: Key[] = [
  { t: 22.44, pos: [1.2, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 37.04, pos: [0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const cX = lerp(7.5, -7.5, seg(t, 22.8, 36.0));
  const bK = seg(t, 22.6, 23.15, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 25.4, 25.95, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 31.5, 32.05, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 35.2, 35.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[34.1, 0.08]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#1a1420" b="#14101a" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241a2e" line={0} />
    <Car p={[cX, 0, -5.4]} color="#1d1d26" />
    <Car p={[-6.0, 0, -3.2]} police />
    <Glow p={[-6.0, 2.6, -3.2]} r={2.0} color="#e5233a" o={0.3} />
    <Person p={[-3.4, 0, -3.4]} h={3.85} look={officer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -3.4]} h={3.85} look={officer2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    {bK > 0.02 && t < 25.4 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "THE SUSPECT FLED", s: 68, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 && t < 31.5 ? <group position={[0, 10.0, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="LANDY ACEVEDO-RODRIGUEZ, 40" bg="#2a0f14" fg="#ff9a8a" size={64} frame="#e5233a" /></group> : null}
    {b2K > 0.02 && t < 35.2 ? <group position={[0, 13.6, -11]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "OFFICER EVAN SANDS", s: 60, c: "#ffd36a" }]} /></group> : null}
    {s2K > 0.02 ? <group position={[0, 10.0, -10]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="KILLED IN THE LINE OF DUTY" bg="#2a0f14" fg="#ff9a8a" size={68} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S4 37.04 – 49.24  Lacey + the ten-mile span =================== */
const K4: Key[] = [
  { t: 37.04, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 49.24, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 38.8, 39.35, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 42.2, 42.75, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 45.4, 45.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#101e33" b="#0c1728" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16233a" line={0} />
    <CanvasPlane p={[0, 5.2, -9.8]} s={[11, 5.77]} px={[1024, 537]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#0e1630"; c.fillRect(0, 0, W, H);
      c.strokeStyle = "rgba(120,160,255,.4)"; c.lineWidth = 3;
      c.beginPath(); c.moveTo(80, 420); c.quadraticCurveTo(400, 300, 940, 380); c.stroke();
      c.fillStyle = "#e5233a"; c.beginPath(); c.arc(250, 300, 28, 0, 7); c.fill();
      c.strokeStyle = "#fff"; c.lineWidth = 5; c.beginPath(); c.arc(250, 300, 28, 0, 7); c.stroke();
      c.fillStyle = "#f5f7fa"; c.font = "900 54px Inter, Arial"; c.textAlign = "left"; c.textBaseline = "middle";
      c.fillText("STAFFORD", 300, 300);
      c.fillStyle = "#ffd36a"; c.beginPath(); c.arc(520, 240, 28, 0, 7); c.fill();
      c.strokeStyle = "#fff"; c.beginPath(); c.arc(520, 240, 28, 0, 7); c.stroke();
      c.fillText("BARNEGAT", 570, 240);
      c.fillStyle = "#38b6d9"; c.beginPath(); c.arc(760, 180, 28, 0, 7); c.fill();
      c.strokeStyle = "#fff"; c.beginPath(); c.arc(760, 180, 28, 0, 7); c.stroke();
      c.fillText("LACEY", 810, 180);
      c.strokeStyle = "#ff9a8a"; c.lineWidth = 6; c.setLineDash([18, 14]);
      c.beginPath(); c.moveTo(250, 300); c.lineTo(520, 240); c.lineTo(760, 180); c.stroke(); c.setLineDash([]);
    }} />
    <Person p={[-5.4, 0, -5.4]} h={3.85} look={officer} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[5.4, 0, -5.4]} h={3.85} look={official} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    {bK > 0.02 && t < 42.2 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "LACEY TOWNSHIP", s: 72, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 && t < 45.4 ? <group position={[0, 10.0, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="THE SUSPECT WAS KILLED" bg="#2a0f14" fg="#ff9a8a" size={72} frame="#e5233a" /></group> : null}
    {b2K > 0.02 ? <group position={[0, 13.6, -11]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "10 MILES", s: 76, c: "#8ae8ff" }, { t: "OF SHORELINE", s: 68, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 49.24 – 58.21  the victims + investigations =================== */
const K5: Key[] = [
  { t: 49.24, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 58.21, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 49.5, 50.05, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 51.8, 52.35, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 55.0, 55.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Box p={[-4.6, 1.6, -5.6]} s={[5.6, 3.2, 3.2]} color="#5a3a1e" line={2} />
    <Box p={[-4.6, 3.6, -5.6]} s={[6.2, 0.4, 3.8]} color="#3a2c1c" line={2} />
    <Cyl p={[1.8, 3.4, -6.0]} rt={0.12} h={6.8} color="#8a8f9c" line={1} />
    <Box p={[1.8, 6.2, -5.9]} s={[1.9, 1.1, 0.08]} color="#2a3a5e" line={2} />
    <Person p={[3.8, 0, -4.6]} h={3.85} look={officer} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    <Person p={[0, 0, -2.6]} h={3.85} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.4 }} />
    {bK > 0.02 && t < 51.8 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "TWO STUDENTS", s: 72, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 && t < 55.0 ? <group position={[0, 10.0, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="A HUSBAND AND A FATHER OF TWO" bg="#0d2f47" fg="#8ae8ff" size={56} frame="#38b6d9" /></group> : null}
    {b2K > 0.02 ? <group position={[0, 13.6, -11]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "INVESTIGATIONS", s: 64, c: "#ffd36a" }, { t: "UNDER WAY", s: 68, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 58.21 – 63.93  the question =================== */
const K6: Key[] = [
  { t: 58.21, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 63.93, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const qK = seg(t, 60.6, 61.15, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 62.5, 63.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#121c30" b="#0e1626" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <House p={[-4.6, 0, -5.6]} s={0.95} />
    <Car p={[3.0, 0, -3.0]} police />
    <Person p={[-1.8, 0, -3.4]} h={3.85} look={officer} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.3 }} />
    <Person p={[5.6, 0, -4.4]} h={3.85} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {qK > 0.02 && t < 62.5 ? <group position={[0, 13.6, -11]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "WHAT SET THIS", s: 64, c: "#8ae8ff" }, { t: "NIGHT IN MOTION?", s: 60, c: "#ffd36a" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.0, -9.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 9.47, 22.44, 37.04, 49.24, 58.21, 63.93];
export const TdnV36: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0d1b2e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101e33" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1a1420" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#101e33" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#16233a" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#121c30" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 9.47 ? "rgba(120,190,255,.06)" : t < 22.44 ? "rgba(120,190,255,.06)" : t < 37.04 ? "rgba(255,140,60,.06)" : t < 49.24 ? "rgba(120,190,255,.06)" : t < 58.21 ? "rgba(255,200,110,.06)" : "rgba(120,190,255,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
