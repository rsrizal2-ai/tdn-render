// FB REEL #17 — "Six Soldiers Dead. Zero Warning.":
// On 1 Mar 2026, an Iranian jet-powered Shahed drone hit a US outpost
// at Port Shuaiba, Kuwait, killing six soldiers and wounding more than
// thirty — the deadliest attack on American troops in the Iran war. A
// US Army investigation has now found the drone evaded every defence
// system meant to protect the base: "none of the sensors detected it".
// The dead belonged to the 103rd Expeditionary Sustainment Command, an
// Iowa Army Reserve unit. The investigation recommended no disciplinary
// action. The report has not been released publicly yet.
// Sources: AP 2 Dec 2026 (Army inquiry, via a US official; Washington
// Post first reported similar details); Military.com (AP syndication);
// Clash Report (Post: "none of the sensors detected it"). The
// whistleblower complaint and commanders' names are background only —
// not in the script. Verified 3 Dec 2026.
// 9:16 720x1280 30fps, 1419 frames (47.22 s voiceover). Production only — parent releases.
// CUTS = [0, 6.41, 16.65, 21.31, 27.46, 32.16, 43.22, 47.22].
// S1 hook / S2 the attack / S3 the toll / S4 the finding /
// S5 the quote (payoff, mid-video) / S6 the unit + no action / S7 closing
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const soldier: Look = { skin: "#e8b98d", body: "#3a4a2a", outfit: "shirt", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const soldier2: Look = { skin: "#d9a06a", body: "#2a3a2e", outfit: "shirt", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const officer: Look = { skin: "#c98f5f", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const medic: Look = { skin: "#f2c894", body: "#2a5e4a", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#1b1b2a" };

/* ---------- scene wrapper (same pattern as FbV14) ---------- */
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

/* ---------- shared props (same as FbV14) ---------- */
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
/* a jet-powered Shahed-style drone: fuselage, delta wings, tail */
const ShahedDrone: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 0, 0]} rt={0.26} rb={0.32} h={3.2} color="#7a7f8c" line={2} rot={[0, 0, Math.PI / 2]} />
    <Box p={[-0.4, 0, 1.5]} s={[2.6, 0.14, 1.7]} color="#5a5f6c" line={1} rot={[0, 0.45, 0]} />
    <Box p={[-0.4, 0, -1.5]} s={[2.6, 0.14, 1.7]} color="#5a5f6c" line={1} rot={[0, -0.45, 0]} />
    <Box p={[-1.4, 0.3, 0]} s={[0.8, 0.8, 0.14]} color="#5a5f6c" line={1} />
    <Glow p={[1.8, 0, 0]} r={0.9} color="#ff9a4c" o={0.8} />
    <Ball p={[1.8, 0, 0]} r={0.22} color="#ffd36a" />
  </group>
);
/* a radar dish on a pole */
const Radar: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 1.6, 0]} rt={0.18} h={3.2} color="#8a8f9c" line={2} />
    <Cyl p={[0, 3.6, 0]} rt={1.5} rb={0.3} h={0.5} color="#c9d2e0" line={2} rot={[0.6, 0, 0]} />
    <Box p={[0, 0.15, 0]} s={[1.6, 0.3, 1.6]} color="#5a5f6c" line={1} />
  </group>
);

/* =================== S1 0 – 6.41  hook: six dead, zero warning =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 6.41, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.5, 1.05, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 2.0, 2.55, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 4.2, 4.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} />
    <Lights warm="#dfe8ff" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#1a2233" b="#141a29" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#232c40" line={0} />
    <Radar p={[-7.6, 0, -5.6]} s={1.1} />
    <Box p={[7.2, 1.2, -5.4]} s={[3.2, 2.4, 2.0]} color="#5a4a30" line={2} />
    <Person p={[-3.6, 0, -4.6]} h={3.85} look={soldier} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.3, nerv: 0.2 }} />
    <Person p={[3.6, 0, -4.6]} h={3.85} look={soldier2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3, nerv: 0.2 }} />
    <Person p={[0, 0, -2.6]} h={3.85} look={officer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.4 }} />
    {bK > 0.02 && t < 2.0 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "6 SOLDIERS DEAD", s: 64, c: "#ff9a8a" }]} /></group> : null}
    {sK > 0.02 && t < 4.2 ? <group position={[0, 10.0, -10]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.2} text="ZERO WARNING" color="#e5233a" /></group> : null}
    {b2K > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "THE ARMY'S FINDING", s: 60, c: "#ffd36a" }, { t: "IS WORSE", s: 68, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 6.41 – 16.65  the attack: March 1 =================== */
const K2: Key[] = [
  { t: 6.41, pos: [0, 5.0, 17.6], look: [0, 5.2, -6], fov: 62 },
  { t: 16.65, pos: [0, 4.8, 15.6], look: [0, 5.2, -6], fov: 60 },
];
const S2 = ({ t, f }: Ctx) => {
  const dX = lerp(-9, 9, seg(t, 6.6, 15.8));
  const bK = seg(t, 6.6, 7.15, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 11.8, 12.35, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 13.4, 13.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[9.6, 0.1]]} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#0d1524" b="#0a111d" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16233a" line={0} />
    <Glow p={[dX, 7.0, -6.0]} r={2.4} color="#ff6a2a" o={0.6} />
    <ShahedDrone p={[dX, 7.0, -6.0]} s={1.15} />
    <Radar p={[-7.6, 0, -5.6]} s={1.1} />
    <Person p={[-4.4, 0, -4.6]} h={3.85} look={soldier} f={f} pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.4, 0, -4.6]} h={3.85} look={officer} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    {bK > 0.02 && t < 11.8 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "MARCH 1", s: 88, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 && t < 13.4 ? <group position={[0, 10.0, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="PORT SHUAIBA — KUWAIT" bg="#0d2f47" fg="#8ae8ff" size={72} frame="#38b6d9" /></group> : null}
    {b2K > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "A DAY AFTER", s: 64, c: "#ff9a8a" }, { t: "THE WAR BEGAN", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 16.65 – 21.31  the toll =================== */
const K3: Key[] = [
  { t: 16.65, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 21.31, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 16.9, 17.45, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 17.8, 18.35, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 19.2, 19.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    <Person p={[-5.4, 0, -5.4]} h={3.85} look={medic} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -5.4]} h={3.85} look={soldier} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3, nerv: 0.2 }} />
    <Person p={[0, 0, -4.8]} h={3.7} look={soldier2} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.2, hunch: 0.3 }} />
    {bK > 0.02 && t < 17.8 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "6 KILLED", s: 80, c: "#ff9a8a" }]} /></group> : null}
    {b2K > 0.02 && t < 19.2 ? <group position={[0, 13.4, -10.4]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "30+ WOUNDED", s: 76, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 10.0, -10]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.4} text="DEADLIEST OF THE WAR" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S4 21.31 – 27.46  the finding: evaded every defence =================== */
const K4: Key[] = [
  { t: 21.31, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 27.46, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const sK = seg(t, 22.0, 22.55, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 24.5, 25.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#0d2f47" b="#0a2438" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d3a52" line={0} />
    <CanvasPlane p={[0, 5.2, -9.8]} s={[10.5, 5.5]} px={[900, 471]} frame="#38b6d9" draw={(c, W, H) => {
      c.fillStyle = "#0a1a28"; c.fillRect(0, 0, W, H);
      c.strokeStyle = "rgba(90,220,255,.5)"; c.lineWidth = 3;
      for (let i = 1; i < 4; i++) { c.beginPath(); c.arc(W / 2, H, 110 * i, Math.PI, 0); c.stroke(); }
      c.fillStyle = "#2fd46a"; c.beginPath(); c.moveTo(W / 2, H); c.lineTo(W / 2 + 260, H - 150); c.lineTo(W / 2 + 200, H - 60); c.closePath(); c.fill();
      c.fillStyle = "#f5f7fa"; c.font = "900 44px Inter, Arial"; c.textAlign = "left"; c.textBaseline = "middle";
      c.fillText("AIR DEFENCE — NO CONTACT", 36, 52);
    }} />
    <Person p={[-5.4, 0, -5.4]} h={3.85} look={officer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -5.4]} h={3.85} look={soldier} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    {sK > 0.02 && t < 24.5 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="ARMY INVESTIGATION" bg="#101828" fg="#ffd36a" size={96} frame="#c9a227" /></group> : null}
    {bK > 0.02 ? <group position={[0, 10.0, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "EVADED EVERY", s: 64, c: "#ff9a8a" }, { t: "DEFENCE", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 27.46 – 32.16  the quote: none of the sensors =================== */
const K5: Key[] = [
  { t: 27.46, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 32.16, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const sK = seg(t, 27.8, 28.35, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 30.2, 30.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[30.2, 0.09]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#101828" b="#0c1220" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={3.2} color="#38b6d9" o={0.3} />
    <Person p={[-5.4, 0, -5.4]} h={3.85} look={officer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -5.4]} h={3.85} look={soldier} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    {sK > 0.02 && t < 30.2 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="ONE PERSON FAMILIAR WITH THE INQUIRY" bg="#101828" fg="#ffd36a" size={56} frame="#c9a227" /></group> : null}
    {bK > 0.02 ? <group position={[0, 11.6, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "NONE OF THE SENSORS", s: 58, c: "#8ae8ff" }, { t: "DETECTED IT", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 32.16 – 43.22  the unit + no disciplinary action =================== */
const K6: Key[] = [
  { t: 32.16, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 43.22, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 33.3, 33.85, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 36.4, 36.95, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 39.4, 39.95, Easing.out(Easing.back(2.2)));
  const b2K = seg(t, 41.2, 41.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1f2a1a" b="#182114" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2a3324" line={0} />
    <Person p={[-5.4, 0, -5.4]} h={3.85} look={soldier} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.4 }} />
    <Person p={[0, 0, -5.4]} h={3.85} look={soldier2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Person p={[5.4, 0, -5.4]} h={3.85} look={medic} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
    <Person p={[0, 0, -2.6]} h={3.85} look={officer} f={f} pose={{ mood: "worry", arms: "down", lookX: 0, hunch: 0.25 }} />
    {bK > 0.02 && t < 36.4 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "103RD EXPEDITIONARY", s: 56, c: "#ffd36a" }, { t: "SUSTAINMENT COMMAND", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 39.4 ? <group position={[0, 10.0, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="IOWA ARMY RESERVE" bg="#0d2f1a" fg="#8affc1" size={96} frame="#2fd46a" /></group> : null}
    {stK > 0.02 && t < 41.2 ? <group position={[0, 7.2, -9.0]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="NO DISCIPLINARY ACTION" color="#e5233a" /></group> : null}
    {b2K > 0.02 ? <group position={[0, 13.6, -11]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NO ONE PUNISHED.", s: 60, c: "#ff9a8a" }, { t: "NO SYSTEM BLAMED.", s: 60, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S7 43.22 – 47.22  closing: six families =================== */
const K7: Key[] = [
  { t: 43.22, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 47.22, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 43.5, 44.05, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 45.9, 46.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#dfe8ff" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#121c30" b="#0e1626" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Cyl p={[-6.5, 3.4, -6.0]} rt={0.12} h={6.8} color="#8a8f9c" line={1} />
    <Box p={[-6.5, 6.2, -5.9]} s={[1.9, 1.1, 0.08]} color="#2a3a5e" line={2} />
    <Person p={[-3.4, 0, -4.6]} h={3.85} look={soldier} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4, hunch: 0.3 }} />
    <Person p={[3.4, 0, -4.6]} h={3.85} look={soldier2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, hunch: 0.3 }} />
    {bK > 0.02 && t < 45.9 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "SIX FAMILIES", s: 68, c: "#ffd36a" }, { t: "STILL WAITING", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 3.0, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 6.41, 16.65, 21.31, 27.46, 32.16, 43.22, 47.22];
export const FbV17: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1a2233">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0d1524" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#241a12" trans="zoom">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0d2f47" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#101828" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#1f2a1a" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#121c30">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 6.41 ? "rgba(120,190,255,.06)" : t < 16.65 ? "rgba(255,200,110,.06)" : t < 21.31 ? "rgba(255,140,60,.07)" : t < 27.46 ? "rgba(120,190,255,.07)" : t < 32.16 ? "rgba(120,190,255,.06)" : t < 43.22 ? "rgba(255,200,110,.06)" : "rgba(120,190,255,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
