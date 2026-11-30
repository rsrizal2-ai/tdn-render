// FB REEL #5 — "Los Angeles Just Got a Level 4 Warning":
// An unusually strong El Niño-fed Pacific cyclone is hitting Southern
// California. The Weather Prediction Center issued a rare Level 4 of 4
// "high risk" of excessive rainfall for the Los Angeles area for Tuesday
// 1 Dec into early Wednesday. Forecasters warn of "significant,
// life-threatening flash flooding," mudslides and debris flows, with up to
// 1.5 inches of rain per hour. Flood watches cover roughly 20 million people.
// Evacuation warnings took effect Monday 6 p.m. for burn-scar areas
// (Palisades, Eaton, Hurst, Sunset fires) until Wednesday 8 a.m. Mayor
// Karen Bass urged residents to work from home Tuesday and stay off the
// roads. The storm comes days after a magnitude 5.0 earthquake off Manhattan
// Beach (28 Nov) and 100+ aftershocks — one line of context only.
// This is a FORECAST/warning story: peak rain is Tue 1 Dec, framed as
// "is hitting / about to peak", not damage already done. Verified 1 Dec 2026
// (CNN/USA Today via scout brief + re-check: Weather Prediction Center
// Day 2 outlook, NWS Los Angeles/Oxnard, weatherboy.com, surfer.com).
// Boards/signs: top slot y>=13.2 at z=-11, low boards at z=-9.8 — never
// coplanar with the back wall (TdnV27 stills lesson).
// 9:16 720x1280 30fps, 1243 frames (41.33 s voiceover). Production only — parent releases.
// CUTS = [0, 5.0, 13.05, 20.47, 32.57, 38.45, 41.33].
// S1 hook / S2 the storm / S3 the warning numbers / S4 the payoff: burned hillsides /
// S5 evacuation + mayor + quake context / S6 closing question
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, Stairs, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Building, StreetLamp, Stars } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const forecaster: Look = { skin: "#e8b98d", body: "#2c4a6e", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const official: Look = { skin: "#d9a06a", body: "#1d2f4d", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const resident1: Look = { skin: "#c98f5f", body: "#5e2a2a", outfit: "suit", tie: "#2f8f6e", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const resident2: Look = { skin: "#f2c894", body: "#2a3a5e", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };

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
/* deterministic rain streaks: pure function of t and index (no Math.random) */
const Rain: React.FC<{ t: number; n?: number }> = ({ t, n = 55 }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const x = ((i * 7.13) % 1) * 26 - 13;
      const z = -2 - ((i * 3.7) % 1) * 13;
      const speed = 9 + (i % 5);
      const y = 15 - (((i * 1.31) + t * speed) % 15);
      return <Box key={i} p={[x, y, z]} s={[0.05, 0.95, 0.05]} color="#9fc8ee" line={0} rot={[0, 0, 0.12]} />;
    })}
  </>
);
/* floodwater: a wide flat slab */
const Water: React.FC<{ top?: number; color?: string }> = ({ top = 1.1, color = "#2f6fb2" }) => (
  <group>
    <Box p={[0, top - 0.25, -2]} s={[60, 0.5, 44]} color={color} line={0} />
    <Box p={[0, top + 0.02, -2]} s={[60, 0.04, 44]} color="#7ec8ff" line={0} />
  </group>
);
/* a night city frontage: dark towers + lamps */
const Skyline: React.FC = () => (
  <>
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#101d33" line={0} />
    <Building p={[-8.6, 0, -9.6]} s={[5.4, 9.5, 4]} color="#1d2c49" seed={3} />
    <Building p={[8.6, 0, -9.6]} s={[5.4, 8.2, 4]} color="#26334d" seed={7} />
    <Box p={[-9.4, 6.4, -9.3]} s={[0.9, 1.2, 0.06]} color="#ffd36a" line={0} />
    <Box p={[7.6, 5.2, -9.3]} s={[0.9, 1.2, 0.06]} color="#ffd36a" line={0} />
    <StreetLamp p={[-6.8, 0, -4.2]} />
    <StreetLamp p={[6.8, 0, -4.2]} flip />
  </>
);
/* a weather-radar board: range rings, a red storm blob over LA */
const RadarBoard: React.FC<{ p: V3 }> = ({ p }) => (
  <CanvasPlane p={p} s={[11, 6.6]} px={[1024, 614]} frame="#38b6d9" draw={(c, W, H) => {
    c.fillStyle = "#0a1424"; c.fillRect(0, 0, W, H);
    c.strokeStyle = "rgba(120,200,255,.4)"; c.lineWidth = 3;
    for (const r of [90, 170, 250]) { c.beginPath(); c.arc(W / 2, H / 2, r, 0, 7); c.stroke(); }
    c.fillStyle = "#e5233a"; c.beginPath(); c.arc(W / 2 + 60, H / 2 - 40, 130, 0, 7); c.fill();
    c.fillStyle = "#ff7a3a"; c.beginPath(); c.arc(W / 2 + 60, H / 2 - 40, 82, 0, 7); c.fill();
    c.fillStyle = "#ffd36a"; c.beginPath(); c.arc(W / 2 + 60, H / 2 - 40, 38, 0, 7); c.fill();
    c.fillStyle = "#f5f7fa"; c.font = "900 64px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText("LOS ANGELES", W / 2 + 60, H / 2 + 150);
    c.fillStyle = "#8ae8ff"; c.font = "900 44px Inter, Arial"; c.textAlign = "left";
    c.fillText("WPC EXCESSIVE RAINFALL OUTLOOK", 40, 52);
    c.fillStyle = "#ff9a8a"; c.textAlign = "right"; c.fillText("TUESDAY", W - 40, 52);
  }} />
);
/* a burnt hillside: bare charred trunks on a slope, mud flow running down */
const Hillside: React.FC<{ t: number }> = ({ t }) => (
  <group>
    <Box p={[0, 2.2, -8.0]} s={[26, 4.4, 0.4]} color="#2b1a12" line={0} rot={[0, 0, 0.16]} />
    {/* charred trunks, leaning on the slope */}
    {[[-7.5, 5.6], [-4.2, 6.4], [-0.8, 6.9], [2.6, 6.2], [6.0, 5.4]].map(([x, y], i) => (
      <Cyl key={i} p={[x, y, -7.6]} rt={0.14} rb={0.2} h={3.4} color="#17100c" line={1} rot={[0, 0, 0.12 + (i % 2) * 0.1]} />
    ))}
    {/* the mud flow: a glossy brown tongue sliding down the slope */}
    <Box p={[-1.5, 1.4 + Math.sin(t * 1.2) * 0.04, -6.2]} s={[3.2, 1.1, 5.0]} color="#6b4a2a" line={2} rot={[0.5, 0, 0.12]} />
    <Box p={[-2.6, 0.6, -4.4]} s={[2.2, 0.7, 2.4]} color="#5a3a20" line={2} rot={[0.3, 0.4, 0]} />
    <Glow p={[-1.5, 2.2, -6.0]} r={3.0} color="#8a5a32" o={0.2} />
  </group>
);

/* =================== S1 0 – 5.0  hook: Level 4 of 4, Los Angeles =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 5.0, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 1.33, 1.88, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 2.91, 3.46, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[1.3, 0.08]]} />
    <Lights warm="#dfe8ff" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#0d1a2e" b="#0a1424" unit={2.6} w={56} d={46} />
    <Skyline />
    <Rain t={t} />
    <Water top={0.45} />
    <Person p={[-4.4, 0, -5.6]} h={3.85} look={forecaster} f={f} pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.8, 0, -5.4]} h={3.85} look={official} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3, nerv: 0.25 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Sign p={[0, 17.4, -12]} s={[11.0, 0.95]} text="LOS ANGELES" bg="#101828" fg="#ffd36a" size={96} frame="#c9a227" />
    {bK > 0.02 && t < 1.33 ? <group position={[0, 13.2, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "LEVEL 4 OF 4", s: 92, c: "#ff3b3b" }]} /></group> : null}
    {b2K > 0.02 && t < 2.91 ? <group position={[0, 9.8, -9.8]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "THE HIGHEST THERE IS", s: 64, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 6.4, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.4, 0.95]} text="ABOUT TO GET HIT" bg="#0d2f47" fg="#8ae8ff" size={84} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S2 5.0 – 13.05  the storm: El Niño-fed, Level 4 for Tuesday =================== */
const K2: Key[] = [
  { t: 5.0, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 13.05, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 5.29, 5.84, Easing.out(Easing.back(1.7)));
  const rK = seg(t, 6.9, 7.45, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 10.44, 10.99, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[5.3, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#0d1a2e" b="#0a1424" unit={2.6} w={58} d={48} />
    <Skyline />
    <Rain t={t} n={65} />
    <Water top={0.5} />
    <Person p={[-5.6, 0, -5.4]} h={3.85} look={forecaster} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -5.4]} h={3.85} look={resident1} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3, nerv: 0.25 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 10.44 ? <group position={[0, 13.2, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "EL NINO-FED STORM", s: 68, c: "#8ae8ff" }]} /></group> : null}
    {rK > 0.02 ? <group position={[0, 5.8, -9.8]} scale={[rK, rK, 1]}><RadarBoard p={[0, 0, 0]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 13.2, -11]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "RARE LEVEL 4 OF 4", s: 72, c: "#ff9a8a" }, { t: "FOR TUESDAY", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 13.05 – 20.47  the warning numbers: 1.5 in/hr, 20 million =================== */
const K3: Key[] = [
  { t: 13.05, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 20.47, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 14.29, 14.84, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 16.61, 17.16, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 19.32, 19.87, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[16.7, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={58} d={48} />
    <Skyline />
    <Water top={1.0} />
    <Rain t={t} n={70} />
    <Person p={[-3.4, 0, -2.8]} h={3.85} look={resident1} f={f} pose={{ mood: "worry", arms: "up", armK: 0.75, armR: [0.4, 1.3], lookX: 0.4, nerv: 0.4 }} />
    <Person p={[3.4, 0, -3.2]} h={3.7} look={resident2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.35 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 16.61 ? <group position={[0, 13.2, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "LIFE-THREATENING", s: 68, c: "#ff9a8a" }, { t: "FLASH FLOODING", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 && t < 19.32 ? <group position={[0, 9.8, -9.8]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "1.5 INCHES", s: 80, c: "#8ae8ff" }, { t: "AN HOUR", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 6.4, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.8, 0.95]} text="20 MILLION PEOPLE" bg="#101828" fg="#ffd36a" size={84} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S4 20.47 – 32.57  PAYOFF: the burned hillsides =================== */
const K4: Key[] = [
  { t: 20.47, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 32.57, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 20.53, 21.08, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 22.91, 23.46, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 24.44, 24.99, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 29.72, 30.27, Easing.out(Easing.back(2.2)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[23.0, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    <Hillside t={t} />
    <Rain t={t} n={60} />
    {/* residents climb the stairs away from the slope */}
    <Stairs n={5} x0={1.2} dx={1.5} dy={0.55} z={-5.0} colors={["#2c4a6e", "#35587f", "#2c4a6e", "#35587f", "#2c4a6e"]} />
    <Person p={[2.0, 2.75, -5.0]} h={3.6} look={resident1} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3, nerv: 0.25 }} />
    <Person p={[4.6, 1.65, -5.0]} h={3.6} look={resident2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    <Person p={[-4.6, 0, -3.4]} h={3.8} look={official} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 22.91 ? <group position={[0, 13.2, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "NOT THE COAST", s: 76, c: "#ffd36a" }]} /></group> : null}
    {b2K > 0.02 && t < 24.44 ? <group position={[0, 13.2, -11]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "THE BURNED", s: 76, c: "#ff9a8a" }, { t: "HILLSIDES", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 29.72 ? <group position={[0, 9.8, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="PALISADES · EATON · HURST · SUNSET" bg="#0d2f47" fg="#8ae8ff" size={56} frame="#38b6d9" /></group> : null}
    {stK > 0.02 ? <group position={[0, 6.4, -9.4]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="DEBRIS FLOWS" /></group> : null}
  </>);
};

/* =================== S5 32.57 – 38.45  evacuation + mayor + quake context =================== */
const K5: Key[] = [
  { t: 32.57, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 38.45, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 32.57, 33.12, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 34.22, 34.77, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 36.27, 36.82, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[37.1, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#14263e" b="#101e33" unit={2.6} w={58} d={48} />
    <Skyline />
    <Rain t={t} n={50} />
    <Water top={0.7} />
    <Person p={[-4.6, 0, -4.6]} h={3.85} look={official} f={f} pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[3.2, 0, -4.6]} h={3.7} look={resident1} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.25 }} />
    <Person p={[5.6, 0, -5.0]} h={3.7} look={resident2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.25 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 34.22 ? <group position={[0, 13.2, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "EVACUATION", s: 80, c: "#ff9a8a" }, { t: "WARNINGS OUT", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 36.27 ? <group position={[0, 9.8, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="MAYOR: STAY HOME TUESDAY" bg="#101828" fg="#ffd36a" size={72} frame="#c9a227" /></group> : null}
    {b2K > 0.02 ? <group position={[0, 6.4, -9.8]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#160d18" frame="#e5233a" lines={[{ t: "DAYS AGO:", s: 64, c: "#8ae8ff" }, { t: "MAGNITUDE 5 QUAKE", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 38.45 – 41.33  closing question =================== */
const K6: Key[] = [
  { t: 38.45, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 41.33, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 39.86, 40.41, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 40.4, 40.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Skyline />
    <Rain t={t} n={30} />
    <Glow p={[6.5, 8.5, -9.5]} r={3.2} color="#ffd36a" o={0.4} />
    <Person p={[-5.4, 0, -5.4]} h={3.85} look={forecaster} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -5.4]} h={3.85} look={resident1} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 ? <group position={[0, 13.2, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "WOULD YOU LEAVE,", s: 68, c: "#8ae8ff" }, { t: "OR WAIT IT OUT?", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 6.6, -9.8]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 5.0, 13.05, 20.47, 32.57, 38.45, 41.33];
export const FbV05: React.FC = () => {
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
      <Grade t={t} shaft={false} tint={t < 5.0 ? "rgba(120,190,255,.06)" : t < 13.05 ? "rgba(120,190,255,.06)" : t < 20.47 ? "rgba(255,80,80,.06)" : t < 32.57 ? "rgba(255,150,60,.06)" : t < 38.45 ? "rgba(120,190,255,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
