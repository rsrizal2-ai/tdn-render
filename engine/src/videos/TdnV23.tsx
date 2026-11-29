// TDN v23 — "LA Magnitude 5.0 Earthquake":
// A magnitude 5.0 earthquake struck off Los Angeles on Saturday 28 Nov 2026
// at 9:30 a.m. PT, epicentre ~4 miles west-southwest of Manhattan Beach,
// depth ~7.6 miles (USGS final figure; first estimates 5.2, then 4.7).
// Windows shattered at LAX, ceiling tiles fell, travellers ducked; Delta
// flight 1972 on final approach was ordered to go around ("Delta 1972, go
// around. We're having a big earthquake") and landed safely later. 90+
// aftershocks followed, largest M4.5 at 11:41 a.m., plus an M4.0 off Hermosa
// Beach that evening. Chevron's El Segundo refinery showed SAFETY FLARES,
// not a fire — no danger to the public. No serious injuries, no major
// damage; biggest quake near Los Angeles since the 2014 La Habra 5.1.
// Sources: USGS via CNN/KTLA/USA Today/AP, Fox News, Simple Flying, JFeed,
// NY Post, weather.com, The Wrap. Verified 30 Nov 2026.
// 9:16 720x1280 30fps, 1867 frames (62.15 s voiceover). Production only — parent releases.
// CUTS = [0, 3.09, 14.82, 21.28, 30.55, 50.4, 62.15].
// S1 hook / S2 the facts / S3 LAX / S4 the plane / S5 aftershocks + flares / S6 the verdict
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

const resident: Look = { skin: "#f2c894", body: "#2e5e8c", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#14141f" };
const resident2: Look = { skin: "#e8b98d", body: "#8c4a2e", outfit: "shirt", hair: "short", hairColor: "#3a2c1c", shoe: "#23231f" };
const scientist: Look = { skin: "#eec39a", body: "#f5f7fa", outfit: "shirt", hair: "short", hairColor: "#6d727e", shoe: "#23232e" };
const pilot: Look = { skin: "#f2c894", body: "#1d3a5e", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as TdnV6–TdnV22) ---------- */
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
/* seismograph trace on paper — fixed amplitudes, deterministic */
const SEIS = [2, 6, -4, 10, -14, 22, -30, 44, -58, 74, -62, 40, -26, 16, -10, 6, -4, 3, -2, 2, -1, 1, 0, 0];
const Seismograph: React.FC<{ p: V3; w?: number }> = ({ p, w = 9 }) => (
  <CanvasPlane p={p} s={[w, w * 0.32]} px={[1024, 328]} frame="#8a8f9c" draw={(c, W, H) => {
    c.fillStyle = "#f5f7fa"; c.fillRect(0, 0, W, H);
    c.strokeStyle = "#e5233a"; c.lineWidth = 7; c.beginPath();
    const n = SEIS.length;
    for (let i = 0; i < n; i++) { const x = (i / (n - 1)) * (W - 40) + 20, y = H / 2 - SEIS[i] * 1.5; if (i === 0) c.moveTo(x, y); else c.lineTo(x, y); }
    c.stroke();
    c.fillStyle = "#101828"; c.font = "900 44px Inter, Arial"; c.textAlign = "left"; c.fillText("SEISMOGRAPH — 9:30 AM", 24, 48);
  }} />
);
/* a small toon airliner, built from boxes */
const Plane: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0, 0]} s={[3.4, 0.75, 0.75]} color="#e8ecf2" line={2} />
    <Box p={[1.85, 0.05, 0]} s={[0.7, 0.55, 0.6]} color="#2e5e8c" line={2} />
    <Box p={[0, -0.05, 0]} s={[1.0, 0.14, 3.6]} color="#c9a227" line={2} />
    <Box p={[-1.5, 0.55, 0]} s={[0.8, 0.9, 0.14]} color="#2e5e8c" line={2} />
    <Box p={[-1.55, -0.35, 0]} s={[0.7, 0.12, 1.4]} color="#8a8f9c" line={1} />
    <Box p={[0.6, -0.5, 1.1]} s={[0.7, 0.4, 0.4]} color="#6d727e" line={1} />
    <Box p={[0.6, -0.5, -1.1]} s={[0.7, 0.4, 0.4]} color="#6d727e" line={1} />
  </group>
);

/* =================== S1 0 – 3.09  hook: LA shakes, a plane is landing =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 19.5], look: [0, 5.2, -8], fov: 60 },
  { t: 3.09, pos: [0, 4.2, 16.8], look: [0, 5.2, -8], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.35, 0.9, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 2.4, 2.9, Easing.out(Easing.back(2.2)));
  const shake = t < 2.2 ? Math.sin(t * 22) * 0.012 * (1 - t / 2.6) : 0;
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.91, 0.12]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#2b2b3e" b="#232333" unit={2.6} w={60} d={52} />
    {/* dawn skyline, shaking */}
    <group rotation={[0, 0, shake]}>
      <Box p={[-8.5, 5.5, -11]} s={[4.5, 11, 1.2]} color="#3a3a55" line={2} />
      <Box p={[-3.5, 4.2, -11]} s={[3.8, 8.4, 1.2]} color="#2f2f47" line={2} />
      <Box p={[1.5, 6.4, -11]} s={[4.6, 12.8, 1.2]} color="#3a3a55" line={2} />
      <Box p={[6.8, 4.8, -11]} s={[4.0, 9.6, 1.2]} color="#2f2f47" line={2} />
      <Box p={[-8.5, 8.5, -10.3]} s={[3.2, 0.9, 0.3]} color="#ffd36a" line={1} />
      <Box p={[1.5, 9.8, -10.3]} s={[3.2, 0.9, 0.3]} color="#ffd36a" line={1} />
      <Box p={[6.8, 7.6, -10.3]} s={[2.8, 0.9, 0.3]} color="#ffd36a" line={1} />
    </group>
    <Box p={[0, 6.2, -12.5]} s={[30, 12.4, 0.4]} color="#23233a" line={0} />
    {/* two residents bracing as the ground moves */}
    <Person p={[-2.6, 0, -5.4]} h={3.8} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4, nerv: 0.45 }} />
    <Person p={[2.6, 0, -5.4]} h={3.7} look={resident2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.45 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 ? <group position={[0, 13.1, -10.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={11.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "MAGNITUDE 5.0", s: 104, c: "#ff9a8a" }, { t: "LOS ANGELES", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 8.6, -9.8]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={10.6} text="SATURDAY 9:30 AM" /></group> : null}
  </>);
};

/* =================== S2 3.09 – 14.82  the facts: USGS, Manhattan Beach, 30 seconds =================== */
const K2: Key[] = [
  { t: 3.09, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 14.82, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 4.44, 4.95, Easing.out(Easing.back(1.7)));
  const mK = seg(t, 10.61, 11.1, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 13.85, 14.3, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[4.5, 0.08]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="carpet" a="#27334d" b="#202b42" unit={2} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#31405e" line={0} />
    {/* the map: sea left, land right, red epicentre offshore */}
    <Box p={[-4.2, 3.4, -10]} s={[7.6, 6.8, 0.3]} color="#1d4a6e" line={2} />
    <Box p={[3.6, 3.4, -10]} s={[8.4, 6.8, 0.3]} color="#c9a86a" line={2} />
    <Ball p={[-2.2, 4.6, -9.6]} r={0.55} color="#e5233a" />
    <Cyl p={[-2.2, 4.6, -9.7]} rt={1.0} rb={1.0} h={0.08} color="#e5233a" line={1} />
    <Sign p={[3.6, 6.2, -9.6]} s={[6.4, 0.8]} text="LAND" bg="#101828" fg="#ffd36a" size={96} frame="#c9a227" />
    <Sign p={[-4.2, 1.6, -9.6]} s={[6.4, 0.8]} text="PACIFIC OCEAN" bg="#0d2f47" fg="#8ae8ff" size={88} frame="#38b6d9" />
    {/* the scientist points at the epicentre */}
    <Person p={[-5.6, 0, -5.2]} h={3.85} look={scientist} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.8, 0.7], lookX: 0.55 }} />
    <Seismograph p={[4.6, 1.6, -8.2]} w={8.4} />
    {bK > 0.02 ? <group position={[0, 13.4, -10.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={11.8} lines={[{ t: "USGS: MAGNITUDE 5.0", s: 78, c: "#ffd36a" }, { t: "OFF MANHATTAN BEACH", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {mK > 0.02 ? <group position={[0, 9.6, -10]} scale={[mK, mK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="4 MILES OFFSHORE — 9:30 AM" bg="#0d2f47" fg="#8ae8ff" size={82} frame="#38b6d9" /></group> : null}
    {sK > 0.02 ? <group position={[4.4, 6.4, -9.4]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={8.6} text="30 SECONDS" color="#38b6d9" /></group> : null}
  </>);
};

/* =================== S3 14.82 – 21.28  LAX: windows shatter, travellers duck =================== */
const K3: Key[] = [
  { t: 14.82, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 21.28, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 17.49, 17.95, Easing.out(Easing.back(1.7)));
  const lK = seg(t, 15.3, 15.8, Easing.out(Easing.back(1.7)));
  const shake = t > 17.4 && t < 19.5 ? Math.sin(t * 26) * 0.02 : 0;
  return (<>
    <Cam t={t} keys={K3} impacts={[[17.9, 0.12]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#3a3f4d" b="#2f333f" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#4a5064" line={0} />
    {/* terminal windows: one cracked pane tilts out of its frame */}
    <group rotation={[0, 0, shake]}>
      <Box p={[-6, 6.4, -10.2]} s={[5.2, 5.6, 0.3]} color="#8ae8ff" line={2} />
      <Box p={[0, 6.4, -10.2]} s={[5.2, 5.6, 0.3]} color="#8ae8ff" line={2} />
      <Box p={[6, 6.4, -10.2]} s={[5.2, 5.6, 0.3]} color="#8ae8ff" line={2} />
    </group>
    <Box p={[6, 4.6, -9.4]} s={[2.2, 2.4, 0.2]} color="#bfe9ff" line={2} rot={[0, 0, 0.35]} />
    {/* fallen ceiling tiles on the floor */}
    <Box p={[-3.4, 0.15, -4.6]} s={[1.6, 0.3, 1.2]} color="#e8e4da" line={1} rot={[0, 0.3, 0.08]} />
    <Box p={[3.8, 0.15, -3.8]} s={[1.6, 0.3, 1.2]} color="#e8e4da" line={1} rot={[0, -0.2, -0.06]} />
    <Box p={[0.4, 0.12, -5.6]} s={[1.4, 0.24, 1.0]} color="#e8e4da" line={1} rot={[0, 0.5, 0.05]} />
    {/* travellers ducking for cover */}
    <Person p={[-3.2, -0.35, -5.6]} h={3.3} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4, nerv: 0.4 }} />
    <Person p={[3.2, -0.3, -5.6]} h={3.25} look={resident2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.4 }} />
    <Person p={[0, 0, -6.4]} h={3.8} look={pilot} f={f} pose={{ mood: "worry", arms: "down", lookX: 0, nerv: 0.3 }} />
    {lK > 0.02 ? <group position={[0, 13.6, -10.5]} scale={[lK, lK, 1]}><Sign p={[0, 0, 0]} s={[6.4, 0.95]} text="LAX — TERMINAL 7" bg="#101828" fg="#f5f7fa" size={96} frame="#8a8f9c" /></group> : null}
    {bK > 0.02 ? <group position={[0, 10.4, -10.1]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "WINDOWS SHATTERED", s: 76, c: "#ff9a8a" }, { t: "AT LAX", s: 84, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 21.28 – 30.55  the plane: Delta 1972 ordered to go around =================== */
const K4: Key[] = [
  { t: 21.28, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 30.55, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const stK = seg(t, 29.0, 29.5, Easing.out(Easing.back(2.2)));
  const climb = clamp(seg(t, 24.73, 30.55));
  const px = lerp(-4.5, 4.5, Easing.inOut(Easing.cubic)(clamp((t - 21.28) / 9.27)));
  const py = climb < 0.02 ? lerp(6.0, 3.2, Easing.inOut(Easing.cubic)(clamp((t - 21.28) / 3.45))) : lerp(3.2, 5.5, Easing.out(Easing.cubic)(climb));
  return (<>
    <Cam t={t} keys={K4} impacts={[[24.8, 0.1]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#3a3f4d" b="#2f333f" unit={2.6} w={58} d={48} />
    {/* sky + runway */}
    <Box p={[0, 0.12, -6]} s={[26, 0.24, 7]} color="#23232e" line={2} />
    <Box p={[0, 0.3, -6]} s={[24, 0.1, 0.5]} color="#f5f7fa" line={0} />
    <Ball p={[-7, 9.5, -11]} r={1.6} color="#f5f7fa" />
    <Ball p={[-5.2, 10.1, -11]} r={1.2} color="#f5f7fa" />
    <Ball p={[7.5, 10.6, -11]} r={1.4} color="#f5f7fa" />
    {/* control tower */}
    <Box p={[-6.2, 4.6, -10.6]} s={[1.6, 9.2, 1.6]} color="#8a8f9c" line={2} />
    <Box p={[-6.2, 9.8, -10.6]} s={[3.2, 2.0, 2.2]} color="#2e5e8c" line={2} />
    <Sign p={[-6.2, 12.4, -10.4]} s={[5.2, 0.8]} text="LAX TOWER" bg="#101828" fg="#8ae8ff" size={92} frame="#38b6d9" />
    {/* the Delta jet: descending, then climbing away on the go-around */}
    <Plane p={[px, py, -7.5]} s={1.15} />
    <Person p={[4.6, 0, -4.6]} h={3.8} look={pilot} f={f} pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [0.8, 0.7], lookX: -0.5 }} />
    {stK > 0.02 ? <group position={[4.4, 6.6, -9.4]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={8.0} text="LANDED SAFELY" color="#2f8f6e" /></group> : null}
    <Glow p={[px, py, -7]} r={2.2} color="#8ae8ff" o={0.2} />
  </>);
};

/* =================== S5 30.55 – 50.4  aftershocks, then the refinery flares =================== */
const K5: Key[] = [
  { t: 30.55, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 50.4, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const aK = seg(t, 31.99, 32.5, Easing.out(Easing.back(1.7)));
  const fK = seg(t, 46.03, 46.55, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 49.19, 49.65, Easing.out(Easing.back(1.7)));
  const phaseB = t >= 43.6;
  const shake = !phaseB && t > 33.9 && t < 35.5 ? Math.sin(t * 24) * 0.015 : 0;
  return (<>
    <Cam t={t} keys={K5} impacts={[[34.1, 0.1], [38.6, 0.09]]} />
    <Lights warm={phaseB ? "#ffd9a8" : "#dfe8ff"} />
    <Floor kind="tile" a={phaseB ? "#2b1d24" : "#27334d"} b={phaseB ? "#21161c" : "#202b42"} unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color={phaseB ? "#3d2430" : "#31405e"} line={0} />
    {!phaseB ? <>
      {/* phase A: shaking houses, the aftershock count climbs */}
      <group rotation={[0, 0, shake]}>
        <Box p={[-6.4, 1.8, -8.6]} s={[4.2, 3.6, 3.4]} color="#c9a86a" line={2} />
        <Box p={[-6.4, 4.3, -8.6]} s={[4.6, 0.5, 3.8]} color="#8c4a2e" line={2} rot={[0, 0, 0]} />
        <Box p={[0.4, 1.8, -8.8]} s={[4.2, 3.6, 3.4]} color="#7a9cc9" line={2} />
        <Box p={[6.8, 1.8, -8.6]} s={[4.2, 3.6, 3.4]} color="#8c4a2e" line={2} />
      </group>
      <Person p={[-3.4, 0, -5.2]} h={3.8} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4, nerv: 0.4 }} />
      <Person p={[3.4, 0, -5.2]} h={3.7} look={resident2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.4 }} />
      <Seismograph p={[0, 1.7, -6.0]} w={9.2} />
      {aK > 0.02 ? <group position={[0, 13.3, -10.0]} scale={[aK, aK, 1]}><Board p={[0, 0, 0]} w={12.0}
        bg={t < 34.0 ? "#101828" : t < 38.5 ? "#2a0f14" : "#1d1608"} frame={t < 34.0 ? "#c9a227" : t < 38.5 ? "#e5233a" : "#ffd36a"}
        lines={t < 34.0
          ? [{ t: "90+ AFTERSHOCKS", s: 88, c: "#ffd36a" }]
          : t < 38.5
            ? [{ t: "MAGNITUDE 4.5", s: 84, c: "#ff9a8a" }, { t: "11:41 AM — TWO HOURS LATER", s: 52, c: "#f5f7fa" }]
            : [{ t: "MAGNITUDE 4.0", s: 84, c: "#ffd36a" }, { t: "8 PM — HERMOSA BEACH", s: 58, c: "#f5f7fa" }]} /></group> : null}
      {t >= 41.4 && t < 43.6 ? <group position={[0, 9.7, -9.9]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="MORE TREMORS POSSIBLE" bg="#1d1608" fg="#ffd36a" size={84} frame="#c9a227" /></group> : null}
    </> : <>
      {/* phase B: the refinery, flames up the stack — safety flares */}
      <Cyl p={[-5.6, 4.2, -9.4]} rt={0.9} rb={1.1} h={8.4} color="#8a8f9c" line={2} />
      <Cyl p={[-1.8, 3.4, -9.6]} rt={0.8} rb={1.0} h={6.8} color="#6d727e" line={2} />
      <Cyl p={[2.2, 5.0, -9.4]} rt={0.7} rb={0.9} h={10} color="#8a8f9c" line={2} />
      <Cyl p={[5.6, 3.0, -9.6]} rt={1.4} rb={1.6} h={6.0} color="#5a5a6e" line={2} />
      <Cyl p={[2.2, 11.6, -9.4]} rt={0.5} rb={1.1} h={2.6} color="#ff7a1a" line={1} />
      <Ball p={[2.2, 13.2, -9.4]} r={0.9} color="#ffb31a" />
      <Glow p={[2.2, 12.2, -9]} r={3.4} color="#ff7a1a" o={0.45} />
      <Person p={[-4.6, 0, -5.2]} h={3.8} look={scientist} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.8, 0.7], lookX: 0.55 }} />
      <Person p={[5.2, 0, -5.2]} h={3.7} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.45, nerv: 0.3 }} />
      {fK > 0.02 ? <group position={[0, 13.3, -10.0]} scale={[fK, fK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#1d1608" frame="#c9a227" lines={[{ t: "SAFETY FLARES", s: 84, c: "#ffd36a" }, { t: "NOT A FIRE", s: 72, c: "#f5f7fa" }]} /></group> : null}
      {dK > 0.02 ? <group position={[0, 9.7, -9.9]} scale={[dK, dK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="NO DANGER TO THE PUBLIC" bg="#0d2f1a" fg="#8affc1" size={80} frame="#2f8f6e" /></group> : null}
    </>}
  </>);
};

/* =================== S6 50.4 – 62.15  the verdict: no major damage, biggest since 2014 =================== */
const K6: Key[] = [
  { t: 50.4, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 62.15, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const vK = seg(t, 51.42, 51.95, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 56.1, 56.65, Easing.out(Easing.back(1.7)));
  const gK = seg(t, 58.95, 59.5, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 61.07, 61.6, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#2b2b3e" b="#232333" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -12.5]} s={[27, 11.6, 0.4]} color="#2b3852" line={0} />
    {/* calm street again: skyline standing, palms upright */}
    <Box p={[-8.5, 5.5, -11]} s={[4.5, 11, 1.2]} color="#3a3a55" line={2} />
    <Box p={[-3.5, 4.2, -11]} s={[3.8, 8.4, 1.2]} color="#2f2f47" line={2} />
    <Box p={[1.5, 6.4, -11]} s={[4.6, 12.8, 1.2]} color="#3a3a55" line={2} />
    <Box p={[6.8, 4.8, -11]} s={[4.0, 9.6, 1.2]} color="#2f2f47" line={2} />
    <Box p={[-8.5, 8.5, -10.3]} s={[3.2, 0.9, 0.3]} color="#ffd36a" line={1} />
    <Box p={[1.5, 9.8, -10.3]} s={[3.2, 0.9, 0.3]} color="#ffd36a" line={1} />
    <Box p={[6.8, 7.6, -10.3]} s={[2.8, 0.9, 0.3]} color="#ffd36a" line={1} />
    <Cyl p={[-7.2, 2.6, -8.5]} rt={0.18} rb={0.24} h={5.2} color="#6d4a2e" line={1} />
    <Ball p={[-7.2, 5.6, -8.5]} r={0.9} color="#2f8f6e" />
    <Cyl p={[7.2, 2.6, -8.5]} rt={0.18} rb={0.24} h={5.2} color="#6d4a2e" line={1} />
    <Ball p={[7.2, 5.6, -8.5]} r={0.9} color="#2f8f6e" />
    {/* relieved residents */}
    <Person p={[-3.2, 0, -5.6]} h={3.8} look={resident} f={f} pose={{ mood: "smile", arms: "down", lookX: 0.35 }} />
    <Person p={[3.2, 0, -5.6]} h={3.7} look={resident2} f={f} pose={{ mood: "smile", arms: "point", armK: 0.8, armR: [0.85, 0.5], lookX: -0.35 }} />
    {vK > 0.02 ? <group position={[0, 13.3, -10.0]} scale={[vK, vK, 1]}><Board p={[0, 0, 0]} w={12.0}
      bg={t < 52.87 ? "#0d2f1a" : "#101828"} frame={t < 52.87 ? "#2f8f6e" : "#38b6d9"}
      lines={t < 52.87
        ? [{ t: "NO SERIOUS INJURIES", s: 72, c: "#8affc1" }]
        : [{ t: "NO MAJOR DAMAGE", s: 76, c: "#8ae8ff" }]} /></group> : null}
    {bK > 0.02 ? <group position={[0, 9.7, -9.9]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="BIGGEST SINCE 2014" bg="#1d1608" fg="#ffd36a" size={88} frame="#c9a227" /></group> : null}
    {gK > 0.02 ? <group position={[0, 6.9, -9.7]} scale={[gK, gK, 1]}><Sign p={[0, 0, 0]} s={[12.6, 1.0]} text="THE GROUND IS STILL MOVING" bg="#2a0f14" fg="#ff9a8a" size={80} frame="#e5233a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 4.2, -9.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 3.09, 14.82, 21.28, 30.55, 50.4, 62.15];
export const TdnV23: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#23233a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#141f36" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#3a3f4d" trans="ghost">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#87a8c9" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#141f36" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#23233a" trans="ghost">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 3.09 ? "rgba(255,120,80,.06)" : t < 14.82 ? "rgba(120,190,255,.06)" : t < 21.28 ? "rgba(255,200,110,.06)" : t < 30.55 ? "rgba(120,190,255,.06)" : t < 50.4 ? "rgba(255,120,100,.06)" : "rgba(255,200,110,.05)"} />
      {/* S1 chip: what this is */}
      {t > 0.4 && t < 2.6 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 80, textAlign: "center" }}>
          <span style={{ display: "inline-block", background: "rgba(10,16,30,.88)", color: "#ffd36a", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 46, padding: "16px 30px", borderRadius: 18 }}>
            LOS ANGELES — SATURDAY MORNING
          </span>
        </div>
      ) : null}
      {/* S4 tower quote as a DOM overlay (long text stays crisp) */}
      {t > 24.73 && t < 30.55 ? (
        <div style={{ position: "absolute", left: "5%", right: "5%", top: "11%", textAlign: "center", background: "#160d18", border: "6px solid #e5233a", borderRadius: 18, padding: "24px 8px", transform: `scale(${seg(t, 24.73, 25.25, Easing.out(Easing.back(1.7)))})` }}>
          <div style={{ color: "#ff9a8a", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 42, lineHeight: 1.15 }}>“DELTA 1972, GO AROUND.</div>
          <div style={{ color: "#f5f7fa", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 50, lineHeight: 1.15 }}>WE’RE HAVING A BIG</div>
          <div style={{ color: "#f5f7fa", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 50, lineHeight: 1.15 }}>EARTHQUAKE.” — LAX TOWER</div>
        </div>
      ) : null}
      <Captions />
    </AbsoluteFill>
  );
};
