// FB REEL #3 — "Seven Point Four, No Wave":
// On Sunday night 29 Nov 2026 a magnitude 7.4 earthquake struck near
// Alaska's Aleutian Islands, about 183 miles east-southeast of Attu
// Station, at a depth of about 6.2 miles (USGS). A magnitude 6.0 aftershock
// followed minutes later. The US National Tsunami Warning Center issued a
// tsunami warning for the Aleutians (Attu to Samalga Pass, plus the
// Pribilofs); it was downgraded to an advisory within about an hour and
// cancelled entirely in under two hours — no tsunami was observed. Tsunami
// sirens also sounded in coastal Washington counties (Skagit, Grays Harbor,
// Whatcom, Jefferson) by mistake; officials said there was no threat to
// Washington and will review the decision. No injuries or damage reported
// in the remote islands. Seismologists say the quake is unrelated to the
// magnitude 5.0 Los Angeles quake the day before. Verified 30 Nov 2026
// (USGS via CNN/USA Today; National Tsunami Warning Center; Washington
// Emergency Management Division via CNN).
// 9:16 720x1280 30fps, 1223 frames (40.69 s voiceover). Production only — parent releases.
// CUTS = [0, 6.47, 12.4, 17.92, 22.52, 30.89, 40.69].
// S1 hook / S2 the rupture / S3 the warning / S4 the sirens / S5 the twist / S6 closing question
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, ChartScreen, Stairs, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const scientist: Look = { skin: "#e8b98d", body: "#2c4a6e", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const official: Look = { skin: "#d9a06a", body: "#1d2f4d", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const resident1: Look = { skin: "#c98f5f", body: "#5e2a2a", outfit: "suit", tie: "#2f8f6e", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const resident2: Look = { skin: "#f2c894", body: "#2a3a5e", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV02) ---------- */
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

/* ---------- shared props (same as FbV02) ---------- */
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
/* warning siren tower: pole, red lamp, glow */
const SirenTower: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Cyl p={[0, 2.2, 0]} rt={0.16} rb={0.22} h={4.4} color="#3a3a48" line={1} />
    <Ball p={[0, 4.7, 0]} r={0.55} color="#e5233a" />
    <Glow p={[0, 4.7, 0.4]} r={1.6} color="#ff3b3b" o={0.5} />
    <Box p={[0, 0.15, 0]} s={[1.2, 0.3, 1.2]} color="#2c2c38" line={1} />
  </group>
);
/* stylised map board: two quake pins, Alaska top-left, Los Angeles bottom-right */
const MapBoard: React.FC<{ p: V3 }> = ({ p }) => (
  <CanvasPlane p={p} s={[11, 5.77]} px={[1024, 537]} frame="#c9a227" draw={(c, W, H) => {
    c.fillStyle = "#0e1630"; c.fillRect(0, 0, W, H);
    c.strokeStyle = "rgba(120,160,255,.35)"; c.lineWidth = 3;
    c.beginPath(); c.moveTo(60, 300); c.quadraticCurveTo(300, 180, 520, 260); c.quadraticCurveTo(760, 340, 960, 260); c.stroke();
    c.beginPath(); c.moveTo(120, 420); c.quadraticCurveTo(420, 360, 700, 430); c.stroke();
    c.fillStyle = "#ff3b3b"; c.beginPath(); c.arc(210, 150, 34, 0, 7); c.fill();
    c.strokeStyle = "#fff"; c.lineWidth = 6; c.beginPath(); c.arc(210, 150, 34, 0, 7); c.stroke();
    c.fillStyle = "#f5f7fa"; c.font = "900 64px Inter, Arial"; c.textAlign = "left"; c.textBaseline = "middle";
    c.fillText("ALASKA  7.4", 260, 150);
    c.fillStyle = "#ffd36a"; c.beginPath(); c.arc(790, 400, 26, 0, 7); c.fill();
    c.strokeStyle = "#fff"; c.lineWidth = 5; c.beginPath(); c.arc(790, 400, 26, 0, 7); c.stroke();
    c.fillStyle = "#f5f7fa"; c.font = "900 56px Inter, Arial"; c.textAlign = "right";
    c.fillText("LOS ANGELES  5.0", 740, 400);
    c.strokeStyle = "#e5233a"; c.lineWidth = 5; c.setLineDash([18, 14]);
    c.beginPath(); c.moveTo(230, 180); c.quadraticCurveTo(500, 300, 770, 370); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#e5233a"; c.font = "900 58px Inter, Arial"; c.textAlign = "center";
    c.fillText("✕  UNRELATED", 500, 500);
  }} />
);

/* =================== S1 0 – 6.47  hook: 7.4, the ocean was the threat =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 6.47, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const chartProg = clamp(seg(t, 0.25, 2.05));
  const b0K = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 1.14, 1.69, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 2.52, 3.07, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 4.85, 5.4, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[1.3, 0.08]]} />
    <Lights warm="#dfe8ff" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#0d1a2e" b="#0a1424" unit={2.6} w={56} d={46} />
    {/* night seismic station: the monitor spikes as the quake hits */}
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#101d33" line={0} />
    <Box p={[-6.0, 1.0, -5.4]} s={[2.4, 2.0, 1.2]} color="#5a3a1e" line={2} />
    <ChartScreen p={[1.2, 5.0, -7.6]} s={[10, 5.0]} prog={chartProg} up={false} label="MAGNITUDE" />
    <Person p={[-4.4, 0, -5.6]} h={3.85} look={scientist} f={f} pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.8, 0, -5.4]} h={3.85} look={official} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3, nerv: 0.25 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {b0K > 0.02 && t < 1.14 ? <group position={[0, 13.4, -10.4]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "MAGNITUDE 7.4", s: 92, c: "#ff3b3b" }]} /></group> : null}
    {bK > 0.02 && t < 2.52 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "MONSTER QUAKE", s: 72, c: "#ff9a8a" }]} /></group> : null}
    {sK > 0.02 && t < 4.85 ? <group position={[0, 10.0, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[9.4, 0.95]} text="ALASKA" bg="#101828" fg="#ffd36a" size={92} frame="#c9a227" /></group> : null}
    {b2K > 0.02 ? <group position={[0, 6.6, -9.4]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "THE OCEAN WAS", s: 64, c: "#8ae8ff" }, { t: "THE THREAT", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 6.47 – 12.4  the rupture off Attu =================== */
const K2: Key[] = [
  { t: 6.47, pos: [-1.2, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 12.4, pos: [-0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const sK = seg(t, 6.47, 7.02, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 8.22, 8.77, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 9.6, 10.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[7.8, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    {/* the ground splits open: pale slabs with a wide glowing red crack */}
    <Box p={[-3.4, 0.12, -4.2]} s={[6.4, 0.24, 4.0]} color="#4a4a58" line={1} />
    <Box p={[3.4, 0.12, -4.2]} s={[6.4, 0.24, 4.0]} color="#4a4a58" line={1} />
    <Box p={[0, 0.16, -4.2]} s={[1.4, 0.32, 5.0]} color="#e5233a" line={0} />
    <Box p={[0, 0.16, -1.6]} s={[1.4, 0.32, 1.2]} color="#e5233a" line={0} />
    <Glow p={[0, 0.8, -4.2]} r={3.5} color="#ff3b3b" o={0.5} />
    <Person p={[-5.6, 0, -5.4]} h={3.85} look={scientist} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -5.4]} h={3.85} look={resident1} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3, nerv: 0.25 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {sK > 0.02 && t < 8.22 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[10.4, 0.95]} text="SUNDAY NIGHT" bg="#101828" fg="#ffd36a" size={84} frame="#c9a227" /></group> : null}
    {bK > 0.02 && t < 9.6 ? <group position={[0, 10.0, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "NEARLY 200 MILES", s: 64, c: "#ffd36a" }, { t: "OFFSHORE", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 ? <group position={[0, 6.6, -9.4]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[10.4, 0.95]} text="ATTU STATION" bg="#0d2f47" fg="#8ae8ff" size={84} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S3 12.4 – 17.92  aftershock + tsunami warning =================== */
const K3: Key[] = [
  { t: 12.4, pos: [1.2, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 17.92, pos: [0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 13.25, 13.8, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 15.45, 16.0, Easing.out(Easing.back(2.2)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[14.3, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#2a0f14" b="#1d0a0e" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3d1a22" line={0} />
    {/* the warning center: official at the console, siren tower flashing red */}
    <Box p={[-6.0, 1.0, -5.4]} s={[2.4, 2.0, 1.2]} color="#5a3a1e" line={2} />
    <Person p={[-4.4, 0, -5.6]} h={3.85} look={official} f={f} pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <SirenTower p={[5.8, 0, -5.6]} />
    <Person p={[3.2, 0, -4.6]} h={3.7} look={scientist} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.25 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 15.45 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "MAGNITUDE 6", s: 68, c: "#ff9a8a" }, { t: "AFTERSHOCK", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 7.2, -9.0]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="TSUNAMI WARNING" /></group> : null}
  </>);
};

/* =================== S4 17.92 – 22.52  sirens in Washington =================== */
const K4: Key[] = [
  { t: 17.92, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 22.52, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const sK = seg(t, 19.36, 19.91, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 20.41, 20.96, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[18.1, 0.08]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#14263e" b="#101e33" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* a coastal town at dusk: siren tower left, families climb the stairs to high ground */}
    <SirenTower p={[-6.0, 0, -5.6]} />
    <Stairs n={5} x0={1.2} dx={1.5} dy={0.55} z={-5.0} colors={["#2c4a6e", "#35587f", "#2c4a6e", "#35587f", "#2c4a6e"]} />
    <Person p={[2.0, 2.75, -5.0]} h={3.6} look={resident1} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3, nerv: 0.25 }} />
    <Person p={[4.6, 1.65, -5.0]} h={3.6} look={resident2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    <Person p={[-3.4, 0, -4.6]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {sK > 0.02 && t < 20.41 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[10.0, 0.95]} text="WASHINGTON STATE" bg="#101828" fg="#ffd36a" size={120} frame="#c9a227" /></group> : null}
    {bK > 0.02 ? <group position={[0, 10.0, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "FAMILIES RAN FOR", s: 60, c: "#8ae8ff" }, { t: "HIGHER GROUND", s: 60, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 22.52 – 30.89  the twist: the wave never came =================== */
const K5: Key[] = [
  { t: 22.52, pos: [-1.0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 30.89, pos: [-0.6, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 25.21, 25.76, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 27.84, 28.39, Easing.out(Easing.back(2.2)));
  const b2K = seg(t, 28.93, 29.48, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[28.0, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#0d2f47" b="#0a2438" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d3a52" line={0} />
    {/* dawn over a calm sea: the sun rises, the warning is gone */}
    <Glow p={[6.5, 8.5, -9.5]} r={4.0} color="#ffd36a" o={0.5} />
    <Person p={[-5.4, 0, -5.4]} h={3.85} look={scientist} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[5.4, 0, -5.4]} h={3.85} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Person p={[0, 0, -4.8]} h={3.7} look={resident2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.2 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 27.84 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "DOWNGRADED, THEN", s: 64, c: "#ffd36a" }, { t: "CANCELLED", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 && t < 28.93 ? <group position={[0, 6.8, -9.6]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={10.5} text="NO TSUNAMI" color="#2fd46a" /></group> : null}
    {b2K > 0.02 ? <group position={[0, 10.0, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "NO INJURIES", s: 64, c: "#8affc1" }, { t: "NO DAMAGE REPORTED", s: 56, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 30.89 – 40.69  closing: two monsters, zero connection =================== */
const K6: Key[] = [
  { t: 30.89, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 40.69, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 32.5, 33.05, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 35.27, 35.82, Easing.out(Easing.back(1.7)));
  const b3K = seg(t, 38.07, 38.62, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 39.49, 40.04, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[6.5, 8.5, -9.5]} r={3.2} color="#ffd36a" o={0.4} />
    {/* the map board on the wall; it leaves when the closing question
        arrives so the board, the map and the brand sign never stack */}
    {t < 38.07 ? <MapBoard p={[0, 6.0, -9.8]} /> : null}
    <Person p={[-5.4, 0, -5.4]} h={3.85} look={scientist} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -5.4]} h={3.85} look={resident1} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 35.27 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "SCIENTISTS SAY:", s: 60, c: "#8ae8ff" }, { t: "UNRELATED", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 && t < 38.07 ? <group position={[0, 11.0, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "TWO MONSTERS", s: 68, c: "#ffd36a" }, { t: "ZERO CONNECTION", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {b3K > 0.02 ? <group position={[0, 6.6, -9.4]} scale={[b3K, b3K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "WOULD YOU HAVE RUN?", s: 60, c: "#8ae8ff" }]} /></group> : null}
    {/* brand sign rides in front of the map board's lower edge so nothing hides it */}
    {brandK > 0.02 ? <group position={[0, 3.0, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 6.47, 12.4, 17.92, 22.52, 30.89, 40.69];
export const FbV03: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1424">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101c30" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#101c30">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d1608" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0c1626" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0c1626">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 6.47 ? "rgba(120,190,255,.06)" : t < 12.4 ? "rgba(255,200,110,.06)" : t < 17.92 ? "rgba(255,80,80,.06)" : t < 22.52 ? "rgba(120,190,255,.06)" : t < 30.89 ? "rgba(255,200,110,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
