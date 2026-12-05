// TDN v46 — "23 Dead. Four of Them Children":
// Migrant boat sinks off Tunisia's eastern coast, Friday 4 Dec 2026. At least 23
// migrants from sub-Saharan Africa died; four children among the bodies recovered
// (Mostafa Abdelkebir, Tunisian Observatory for Human Rights, via Reuters; also AFP).
// At least 14 rescued alive (AFP: 14; Reuters: 15 — script uses "at least 14");
// search operations continued into the night. Boat departed from Maloulch, near
// Mahdia; all aboard heading for Italy across the Mediterranean. Total aboard
// unknown; more may be missing. Context: IOM — 2,000+ dead/missing in the
// Mediterranean this year; 1,133 on the central route; Tunisia ~145 km from
// Lampedusa; departures fallen sharply in the past two years after a crackdown
// backed by European funding (2023 EU deal, 255M euro). Straight reporting of a
// tragedy: no comedic framing, no graphic description of bodies.
// Sources: Reuters (via MWC) 4 Dec 2026; Al Jazeera (AFP) 4 Dec 2026; NAMPA/AFP
// 4 Dec 2026. Verified 6 Dec 2026. Distinct from FB #22 (Mauritania boat, 4 Dec).
// 9:16 720x1280 30fps, 1845 frames (61.41 s voiceover). Production only — parent releases.
// CUTS = [0, 7.85, 17.15, 24.20, 34.14, 43.10, 55.64, 61.41].
// S1 hook / S2 the sinking / S3 rescue + search / S4 the journey /
// S5 the scale / S6 Tunisia context / S7 close
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, Calendar, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const guard: Look = { skin: "#d9a06a", body: "#c65a1a", outfit: "suit", tie: "#1d2f4d", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const guard2: Look = { skin: "#e8b98d", body: "#1d2f4d", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#4a4a58", shoe: "#0c0c12" };
const traveller: Look = { skin: "#8a5a32", body: "#3a3a44", outfit: "suit", tie: "#8a8f9c", hair: "short", hairColor: "#1c1c24", shoe: "#0c0c12" };
const traveller2: Look = { skin: "#a06a3a", body: "#4d3a2c", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as TdnV45) ---------- */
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

/* ---------- shared props (same pattern as TdnV45) ---------- */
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
/* a small wooden migrant boat: hull + rim + mast, tilts with the swell (t) */
const Boat: React.FC<{ p: V3; t: number; tilt?: number; people?: boolean }> = ({ p, t, tilt = 0, people = false }) => {
  const roll = tilt + 0.05 * Math.sin(t * 1.1);
  const bob = 0.12 * Math.sin(t * 0.9);
  return (
    <group position={[p[0], p[1] + bob, p[2]]} rotation={[0, 0, roll]}>
      <Box p={[0, 0, 0]} s={[3.4, 0.7, 1.3]} color="#6a4a2a" line={2} />
      <Box p={[0, 0.42, 0]} s={[3.5, 0.16, 1.4]} color="#8a5a32" line={2} />
      <Cyl p={[0.9, 1.1, 0]} rt={0.06} h={1.8} color="#4a3220" line={1} />
      <Box p={[0.9, 1.7, 0]} s={[1.1, 0.5, 0.06]} color="#d8d8e0" line={1} />
      {people ? (
        <>
          <Person p={[-0.9, 0.5, 0]} h={2.1} look={traveller} f={Math.round(t * FPS)} pose={{ mood: "worry", arms: "down", lookX: 0.3 }} />
          <Person p={[0.1, 0.5, 0]} h={2.05} look={traveller2} f={Math.round(t * FPS)} pose={{ mood: "worry", arms: "down", lookX: -0.3 }} />
        </>
      ) : null}
    </group>
  );
};
/* a rescue boat with a lantern mast */
const RescueBoat: React.FC<{ p: V3; t: number }> = ({ p, t }) => {
  const bob = 0.1 * Math.sin(t * 0.9 + 1);
  return (
    <group position={[p[0], p[1] + bob, p[2]]} rotation={[0, 0, 0.03 * Math.sin(t * 1.1)]}>
      <Box p={[0, 0, 0]} s={[4.6, 0.8, 1.6]} color="#c65a1a" line={2} />
      <Box p={[0, 0.48, 0]} s={[4.7, 0.16, 1.7]} color="#e8e8f0" line={2} />
      <Cyl p={[1.6, 1.2, 0]} rt={0.06} h={1.9} color="#2a2a33" line={1} />
      <Ball p={[1.6, 2.25, 0]} r={0.3} color="#ffd36a" ink={0.02} />
      <Glow p={[1.6, 2.25, 0.4]} r={1.6} color="#ffd36a" o={0.5} />
      <Person p={[-1.2, 0.56, 0]} h={2.6} look={guard} f={Math.round(t * FPS)} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
      <Person p={[0.4, 0.56, 0]} h={2.55} look={guard2} f={Math.round(t * FPS)} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    </group>
  );
};
/* night sky backdrop: dark wall + moon glow + a few stars */
const NightSky: React.FC<{ moonX?: number }> = ({ moonX = 6.5 }) => (<>
  <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#0a1428" line={0} />
  <Ball p={[moonX, 9.6, -9.8]} r={0.9} color="#f5f0dc" ink={0.02} />
  <Glow p={[moonX, 9.6, -9.4]} r={3.2} color="#f5f0dc" o={0.35} />
  {[[-8, 10.2], [-4.5, 11.0], [1.5, 10.6], [4, 11.2], [8.5, 10.4], [-7, 8.6], [3, 8.9]].map(([x, y], i) => (
    <Ball key={i} p={[x, y, -9.8]} r={0.09} color="#ffffff" ink={0} />
  ))}
</>);

/* =================== S1 0 – 7.85  hook: 23 dead, four of them children =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.6, 17.5], look: [0, 3.8, -6], fov: 60 },
  { t: 7.85, pos: [0, 4.4, 15.5], look: [0, 3.8, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 1.2, 1.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#0a1428" b="#081020" unit={2.6} w={60} d={52} />
    <NightSky />
    <Glow p={[0, 6.5, -9.5]} r={4.0} color="#ffd36a" o={0.18} />
    <RescueBoat p={[0, 0.9, -3.4]} t={t} />
    <Sign p={[0, 17.4, -12]} s={[12.4, 0.95]} text="TUNISIA — DEC 4" bg="#101828" fg="#ffd36a" size={72} frame="#c9a227" />
    {bK > 0.02 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "23 DEAD", s: 110, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.2, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="FOUR CHILDREN" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S2 7.85 – 17.15  the sinking off the eastern coast =================== */
const K2: Key[] = [
  { t: 7.85, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 17.15, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 8.1, 8.65, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 15.2, 15.75, Easing.out(Easing.back(1.7)));
  const sink = clamp(seg(t, 11.5, 16.5));
  const tilt = lerp(0.05, 0.38, sink);
  const drop = lerp(0, -0.9, sink);
  return (<>
    <Cam t={t} keys={K2} impacts={[[8.1, 0.08]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#0a1a30" b="#081424" unit={2.6} w={60} d={52} />
    <NightSky moonX={-6.5} />
    <Boat p={[0, 1.0 + drop, -3.2]} t={t} tilt={tilt} people />
    <Person p={[-4.4, 0, -2.6]} h={3.85} look={guard} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.4, 0, -2.6]} h={3.8} look={guard2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 15.2 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "SANK OFF TUNISIA", s: 68, c: "#8ae8ff" }]} /></group> : null}
    {cK > 0.02 ? <group position={[0, 13.6, -11]} scale={[cK, cK, 1]}><Calendar p={[0, 0, 0]} s={6.4} month="DEC" day="4" mark="2026" markK={1} /></group> : null}
  </>);
};

/* =================== S3 17.15 – 24.20  rescue: 14 alive, search goes on =================== */
const K3: Key[] = [
  { t: 17.15, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 24.2, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 17.4, 17.95, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 21.16, 21.71, Easing.out(Easing.back(1.7)));
  const ring = clamp(seg(t, 18.5, 20.5));
  const ry = lerp(7.5, 2.2, ring), rx = lerp(-4.5, -2.2, ring);
  return (<>
    <Cam t={t} keys={K3} impacts={[[17.4, 0.08]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#0a1428" b="#081020" unit={2.6} w={60} d={52} />
    <NightSky />
    <RescueBoat p={[1.2, 0.9, -3.4]} t={t} />
    {/* life ring tossed toward the water */}
    <group position={[rx, ry, -2.6]} rotation={[0, 0, t * 0.6]}>
      <Cyl p={[0, 0, 0]} rt={0.85} h={0.28} color="#e5233a" line={2} />
      <Cyl p={[0, 0, 0]} rt={0.45} h={0.32} color="#0a1428" line={0} />
    </group>
    <Person p={[-4.4, 0, -2.6]} h={3.85} look={guard2} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    {bK > 0.02 && t < 21.16 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#2fd46a" lines={[{ t: "14 RESCUED ALIVE", s: 68, c: "#8affc1" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="SEARCH GOES ON" color="#c9a227" /></group> : null}
  </>);
};

/* =================== S4 24.20 – 34.14  the journey: Maloulch to Italy =================== */
const K4: Key[] = [
  { t: 24.2, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 34.14, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 24.45, 25.0, Easing.out(Easing.back(1.7)));
  const iK = seg(t, 28.41, 28.96, Easing.out(Easing.back(1.7)));
  const sail = clamp(seg(t, 26.0, 31.0));
  const bx = lerp(-3.4, 3.2, sail), by = lerp(1.8, 2.4, sail);
  return (<>
    <Cam t={t} keys={K4} impacts={[[24.45, 0.08]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#0d1a2e" b="#0a1424" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#101c30" line={0} />
    {/* stylised sea map: Maloulch below, Italy above, dotted crossing arc */}
    <CanvasPlane p={[0, 6.4, -8.6]} s={[10.5, 7.0]} px={[900, 600]} frame="#38b6d9" draw={(c, W, H) => {
      c.fillStyle = "#0d2f47"; c.fillRect(0, 0, W, H);
      c.strokeStyle = "rgba(138,232,255,.55)"; c.lineWidth = 4;
      c.beginPath(); c.moveTo(330, 540); c.quadraticCurveTo(300, 380, 380, 260); c.quadraticCurveTo(450, 150, 520, 110); c.quadraticCurveTo(620, 80, 660, 200); c.quadraticCurveTo(690, 320, 600, 430); c.quadraticCurveTo(520, 520, 420, 540); c.quadraticCurveTo(370, 550, 330, 540); c.stroke();
      c.fillStyle = "#e5233a"; c.beginPath(); c.arc(330, 500, 18, 0, 7); c.fill();
      c.fillStyle = "#f5f7fa"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 40px Inter, Arial";
      c.fillText("MALOULCH", 330, 552);
      c.fillStyle = "#2fd46a"; c.beginPath(); c.arc(560, 120, 18, 0, 7); c.fill();
      c.fillStyle = "#f5f7fa"; c.fillText("ITALY", 560, 66);
      c.fillStyle = "#ffd36a";
      for (let i = 0; i <= 8; i++) { const u = i / 8; const x = (1 - u) * (1 - u) * 330 + 2 * (1 - u) * u * 640 + u * u * 560; const y = (1 - u) * (1 - u) * 500 + 2 * (1 - u) * u * 260 + u * u * 120; c.beginPath(); c.arc(x, y, 7, 0, 7); c.fill(); }
    }} />
    <Boat p={[bx, by, -6.2]} t={t} tilt={0.06} />
    <Person p={[-4.4, 0, -2.6]} h={3.85} look={guard} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.4, 0, -2.6]} h={3.8} look={traveller} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 28.41 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "FROM MALOULCH", s: 68, c: "#8ae8ff" }]} /></group> : null}
    {iK > 0.02 ? <group position={[0, 13.6, -11]} scale={[iK, iK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#2fd46a" lines={[{ t: "HEADING FOR ITALY", s: 64, c: "#8affc1" }]} /></group> : null}
  </>);
};

/* =================== S5 34.14 – 43.10  the scale: 2,000+ this year, 1,133 on this route =================== */
const K5: Key[] = [
  { t: 34.14, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 43.1, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 34.39, 34.94, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 39.83, 40.38, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[34.39, 0.08]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#101c30" b="#0c1424" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16233a" line={0} />
    <Boat p={[0, 1.0, -4.5]} t={t} tilt={0.04} />
    <Glow p={[0, 2.6, -4.2]} r={2.4} color="#8ae8ff" o={0.22} />
    <Person p={[-4.4, 0, -2.4]} h={3.85} look={guard} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.4, 0, -2.4]} h={3.8} look={traveller} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 39.83 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "2,000+ DEAD OR MISSING", s: 56, c: "#ff6a7a" }, { t: "THIS YEAR", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="1,133 ON THIS ROUTE" color="#c9a227" /></group> : null}
  </>);
};

/* =================== S6 43.10 – 55.64  Tunisia context: 145 km, departures falling =================== */
const K6: Key[] = [
  { t: 43.1, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 55.64, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 43.35, 43.9, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 48.5, 49.05, Easing.out(Easing.back(1.7)));
  const arrow = clamp(seg(t, 44.5, 46.5));
  return (<>
    <Cam t={t} keys={K6} impacts={[[43.35, 0.08]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#0d1a2e" b="#0a1424" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#101c30" line={0} />
    {/* two shore tiles with a 145 km arrow between them */}
    <CanvasPlane p={[-3.8, 6.4, -8.6]} s={[2.9, 2.9]} px={[256, 256]} frame="#38b6d9" draw={(c, W, H) => {
      c.fillStyle = "#0d2f47"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#8ae8ff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 44px Inter, Arial";
      c.fillText("TUNISIA", W / 2, H / 2 - 30); c.fillText("145 KM", W / 2, H / 2 + 30);
    }} />
    <CanvasPlane p={[3.8, 6.4, -8.6]} s={[2.9, 2.9]} px={[256, 256]} frame="#2fd46a" draw={(c, W, H) => {
      c.fillStyle = "#0d2f1a"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#8affc1"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 34px Inter, Arial";
      c.fillText("LAMPEDUSA", W / 2, H / 2 - 30); c.fillText("ITALY", W / 2, H / 2 + 30);
    }} />
    {arrow > 0.02 ? <group position={[0, 6.4, -8.4]} scale={[arrow, arrow, 1]}><CanvasPlane p={[0, 0, 0]} s={[2.2, 0.7]} px={[256, 80]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.fillStyle = "#ffd36a"; c.fillRect(0, H / 2 - 8, W - 40, 16);
      c.beginPath(); c.moveTo(W - 40, H / 2 - 28); c.lineTo(W, H / 2); c.lineTo(W - 40, H / 2 + 28); c.closePath(); c.fill();
    }} /></group> : null}
    <Person p={[-4.4, 0, -2.6]} h={3.85} look={guard} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.4, 0, -2.6]} h={3.8} look={guard2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 48.5 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "145 KM FROM ITALY", s: 64, c: "#8ae8ff" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="DEPARTURES FALLING" color="#2fd46a" /></group> : null}
  </>);
};

/* =================== S7 55.64 – 61.41  close: the boats keep leaving =================== */
const K7: Key[] = [
  { t: 55.64, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 61.41, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 55.89, 56.44, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 60.11, 60.66, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#0a1428" b="#081020" unit={2.6} w={60} d={52} />
    <NightSky moonX={-6.5} />
    <Boat p={[-2.2, 1.0, -3.2]} t={t} tilt={0.05} />
    <RescueBoat p={[2.6, 0.9, -4.2]} t={t} />
    {bK > 0.02 && t < 60.11 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "THE BOATS KEEP LEAVING", s: 56, c: "#ff6a7a" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.0, -9.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 7.85, 17.15, 24.20, 34.14, 43.10, 55.64, 61.41];
export const TdnV46: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#081020">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#081424" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#081020" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1424" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0c1424" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1424" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#081020" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 7.85 ? "rgba(120,170,255,.06)" : t < 17.15 ? "rgba(120,190,255,.06)" : t < 24.2 ? "rgba(255,200,110,.06)" : t < 34.14 ? "rgba(120,190,255,.06)" : t < 43.1 ? "rgba(255,200,110,.06)" : t < 55.64 ? "rgba(120,190,255,.06)" : "rgba(120,170,255,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
