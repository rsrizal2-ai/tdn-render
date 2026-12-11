// FB REEL #107 - "First Cyclone in 150 Years"
// FB 06:00 slot, batch 12 Dec 2026. Cyclone Kaani hit the Maldives after
// midnight Fri 11 Dec, first cyclone since 1878, gusts 128 km/h, ~5,000
// evacuated from 30 islands, 11 flights diverted, national disaster
// declared before landfall, rare twin cyclone with Bertrand, no deaths
// reported. Verified 12 Dec 2026: The Daily Jagran + AFP via Al Gulf News
// (>=2 independent). Hook-first, payoff middle. 720x1280 30fps, 1224f.
// CUTS=[0,7.2,15.69,24.35,29.36,35.52,40.7]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const pres: Look = { skin: "#a8764a", body: "#14213d", outfit: "shirt", shirt: "#1d3557", hair: "short", hairColor: "#14141c", shoe: "#0c0c12" };
const crew: Look = { skin: "#8a5a34", body: "#7a2e1d", outfit: "shirt", shirt: "#e76f51", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const local: Look = { skin: "#c98f5f", body: "#14532d", outfit: "shirt", shirt: "#2a9d8f", hair: "bob", hairColor: "#14141c", shoe: "#0c0c12" };
const local2: Look = { skin: "#d9a06a", body: "#5b3a8c", outfit: "shirt", shirt: "#f4a261", hair: "bob", hairColor: "#2a1a12", shoe: "#0c0c12" };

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

const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ k, frame, lines, y = 11.15 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#0c1a2e" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));

// Island set: sea band, sand strip, palms, houses.
const Island = ({ storm = 0, t = 0 }: { storm?: number; t?: number }) => (<>
  <Box p={[0, 1.1, -9.5]} s={[30, 2.2, 0.6]} color="#0b5e7a" line={1} />
  <Box p={[0, 2.35, -9.5]} s={[30, 0.3, 0.7]} color="#35c4dd" line={0} />
  <Box p={[0, 0.1, -5.2]} s={[30, 0.2, 2.2]} color="#e9d8a6" line={0} />
  {[-8.5, -5.5, 5.5, 8.5].map((x, i) => (
    <group key={x} position={[x, 0, -6.4]} rotation={[0, 0, storm * 0.14 * Math.sin(t * 2.2 + i)]}>
      <Box p={[0, 2.0, 0]} s={[0.32, 4.0, 0.32]} color="#7a5230" line={1} />
      <Box p={[0, 4.25, 0]} s={[2.6, 0.35, 0.5]} color="#1e9e57" line={0} />
      <Box p={[0, 4.25, 0]} s={[0.5, 0.35, 2.2]} color="#27b765" line={0} />
    </group>
  ))}
  {[-3.4, 3.4].map((x) => (
    <group key={x} position={[x, 0, -7.6]}>
      <Box p={[0, 1.1, 0]} s={[2.4, 2.2, 0.8]} color="#f5f0e6" line={1} />
      <Box p={[0, 2.55, 0]} s={[2.9, 0.7, 1.0]} color="#c1443c" line={1} />
    </group>
  ))}
</>);
// Deterministic cyclone swirl of cloud boxes orbiting a centre.
const Swirl = ({ t, cx = 0, cy = 7.6, r = 2.6, dir = 1, color = "#dfe9f2" }: { t: number; cx?: number; cy?: number; r?: number; dir?: number; color?: string }) => (<>
  {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
    const a = dir * t * 1.9 + (i * Math.PI) / 4, rr = r * (0.55 + (i % 3) * 0.28);
    return <Box key={i} p={[cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.42, -8.6]} s={[1.7, 0.62, 0.5]} color={i % 2 ? color : "#9fb6c9"} line={0} />;
  })}
  <Glow p={[cx, cy, -8.4]} r={0.85} color="#ffffff" o={0.8} />
</>);
const Boat = ({ x = 5.8, t = 0 }: { x?: number; t?: number }) => (
  <group position={[x, 0.55 + Math.sin(t * 2.4) * 0.12, -4.6]}>
    <Box p={[0, 0, 0]} s={[2.6, 0.55, 0.8]} color="#e76f51" line={1} />
    <Box p={[0, 0.65, 0]} s={[0.16, 1.1, 0.16]} color="#7a5230" line={0} />
    <Box p={[0.45, 0.85, 0]} s={[0.85, 0.95, 0.1]} color="#f5f7fa" line={1} />
  </group>
);
const Plane = ({ t }: { t: number }) => {
  const x = -9 + ((t * 2.6) % 18);
  return (
    <group position={[x, 8.6, -8.8]}>
      <Box p={[0, 0, 0]} s={[2.8, 0.55, 0.55]} color="#f5f7fa" line={1} />
      <Box p={[-0.1, 0.1, 0]} s={[0.7, 0.18, 2.4]} color="#35c4dd" line={0} />
      <Box p={[-1.5, 0.45, 0]} s={[0.4, 0.8, 0.16]} color="#e0483e" line={0} />
    </group>
  );
};
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 7.2)} impacts={[[0.1, 0.12], [2.3, 0.09], [5.98, 0.11]]} /><Lights warm="#eaf6ff" />
  <Floor kind="tile" a="#0e4d64" b="#0a3d50" unit={2.6} w={58} d={48} /><Island t={t} /><Swirl t={t} cy={8.0} />
  <Person p={[-2.7, 0, -0.9]} h={4.5} look={local} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={local2} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.5 }} />
  {t < 2.3 ? <B k={pop(t, 0.05)} frame="#e0483e" lines={[{ t: "FIRST CYCLONE", s: 128, c: "#ffd36a" }, { t: "150 YEARS", s: 160, c: "#f5f7fa" }]} /> : null}
  {t >= 2.3 && t < 5.98 ? <B k={pop(t, 2.35)} frame="#35c4dd" lines={[{ t: "SLAMMED THE", s: 128, c: "#aee9f5" }, { t: "MALDIVES", s: 160, c: "#f5f7fa" }]} /> : null}
  {t >= 5.98 ? <B k={pop(t, 6.03)} frame="#ffd36a" lines={[{ t: "NOT SEEN SINCE", s: 112, c: "#ffd36a" }, { t: "1878", s: 190, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(7.2, 15.69)} impacts={[[7.3, 0.1], [10.1, 0.11], [14.36, 0.1]]} /><Lights warm="#dfeaf5" />
  <Floor kind="tile" a="#123a4d" b="#0d2c3b" unit={2.6} w={58} d={48} /><Island storm={1} t={t} /><Swirl t={t} cy={7.8} r={3.1} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={crew} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={local} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.5 }} />
  {t < 10.0 ? <B k={pop(t, 7.3)} frame="#35c4dd" lines={[{ t: "CYCLONE KAANI", s: 128, c: "#aee9f5" }, { t: "AFTER MIDNIGHT", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 10.0 && t < 12.78 ? <B k={pop(t, 10.05)} frame="#e0483e" lines={[{ t: "128 KM/H", s: 175, c: "#ffd36a" }, { t: "GUSTS", s: 150, c: "#f5f7fa" }]} /> : null}
  {t >= 12.78 ? <B k={pop(t, 12.83)} frame="#ffd36a" lines={[{ t: "ATOLLS FLOODED", s: 112, c: "#ffd36a" }, { t: "ROOFS RIPPED OFF", s: 104, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(15.69, 24.35)} impacts={[[15.8, 0.1], [19.45, 0.11], [21.17, 0.11]]} /><Lights warm="#fff2d8" />
  <Floor kind="tile" a="#0e4d64" b="#0a3d50" unit={2.6} w={58} d={48} /><Island storm={0.5} t={t} /><Boat t={t} />
  <Glow p={[0, 6.4, -5]} r={1.2} color="#ffd36a" o={0.7} />
  <Person p={[0, 0, -1.6]} h={4.6} look={pres} f={f} pose={{ mood: "shock", arms: "up", lookX: 0 }} />
  <Person p={[-3.0, 0, -0.9]} h={4.2} look={crew} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.5 }} />
  <Person p={[3.0, 0, -0.9]} h={4.2} look={local2} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.5 }} />
  {t < 19.4 ? <B k={pop(t, 15.79)} frame="#ffd36a" lines={[{ t: "THE PAYOFF", s: 140, c: "#ffd36a" }, { t: "BEFORE IT ARRIVED", s: 100, c: "#f5f7fa" }]} /> : null}
  {t >= 19.4 && t < 21.17 ? <B k={pop(t, 19.45)} frame="#e0483e" lines={[{ t: "NATIONAL", s: 150, c: "#ff9a8a" }, { t: "DISASTER", s: 160, c: "#f5f7fa" }]} /> : null}
  {t >= 21.17 ? <B k={pop(t, 21.22)} frame="#2a9d8f" lines={[{ t: "5,000 EVACUATED", s: 112, c: "#8fe3d4" }, { t: "30 ISLANDS", s: 140, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(24.35, 29.36)} impacts={[[24.45, 0.1], [26.4, 0.09], [27.97, 0.1]]} /><Lights warm="#eaf6ff" />
  <Floor kind="tile" a="#123a4d" b="#0d2c3b" unit={2.6} w={58} d={48} /><Island storm={0.6} t={t} /><Plane t={t} /><Boat x={-5.8} t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={crew} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={local} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.5 }} />
  {t < 26.4 ? <B k={pop(t, 24.45)} frame="#35c4dd" lines={[{ t: "11 FLIGHTS", s: 150, c: "#aee9f5" }, { t: "DIVERTED", s: 150, c: "#f5f7fa" }]} /> : null}
  {t >= 26.4 && t < 27.9 ? <B k={pop(t, 26.45)} frame="#ffd36a" lines={[{ t: "SCHOOLS", s: 160, c: "#ffd36a" }, { t: "CLOSED", s: 160, c: "#f5f7fa" }]} /> : null}
  {t >= 27.9 ? <B k={pop(t, 27.95)} frame="#e0483e" lines={[{ t: "BOATS ORDERED", s: 112, c: "#ff9a8a" }, { t: "OFF THE SEA", s: 140, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(29.36, 35.52)} impacts={[[29.46, 0.09], [31.37, 0.1], [34.02, 0.1]]} /><Lights warm="#eaf6ff" />
  <Floor kind="tile" a="#0e4d64" b="#0a3d50" unit={2.6} w={58} d={48} /><Island t={t} />
  <Box p={[0, 6.15, -9.2]} s={[26, 0.22, 0.3]} color="#ffd36a" line={0} />
  <Swirl t={t} cx={-3.6} cy={8.2} r={2.0} dir={1} />
  <Swirl t={t} cx={3.6} cy={4.6} r={2.0} dir={-1} color="#ffe3c2" />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={local2} f={f} pose={{ mood: "shock", arms: "up", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={local} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.4 }} />
  {t < 32.46 ? <B k={pop(t, 29.46)} frame="#ffd36a" lines={[{ t: "RARE TWIN", s: 150, c: "#ffd36a" }, { t: "CYCLONE", s: 160, c: "#f5f7fa" }]} /> : null}
  {t >= 32.46 && t < 34.02 ? <B k={pop(t, 32.51)} frame="#35c4dd" lines={[{ t: "KAANI NORTH", s: 128, c: "#aee9f5" }, { t: "OF THE EQUATOR", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 34.02 ? <B k={pop(t, 34.07)} frame="#f4a261" lines={[{ t: "BERTRAND", s: 150, c: "#ffd9b0" }, { t: "SPUN SOUTH", s: 140, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(35.52, 40.7)} impacts={[[35.62, 0.1], [37.76, 0.11], [39.35, 0.08]]} /><Lights warm="#fff2d8" />
  <Floor kind="tile" a="#0e4d64" b="#0a3d50" unit={2.6} w={60} d={52} /><Island t={t} /><Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
  <Glow p={[0, 6.6, -5]} r={1.3} color="#8fe3d4" o={0.7} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={local} f={f} pose={{ mood: "gulp", arms: "chest", lookX: 0.4 }} />
  <Person p={[0, 0, -1.8]} h={4.6} look={pres} f={f} pose={{ mood: "shock", arms: "up", lookX: 0 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={crew} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.4 }} />
  {t < 39.2 ? <B k={pop(t, 37.81)} frame="#2a9d8f" lines={[{ t: "NO DEATHS", s: 160, c: "#8fe3d4" }, { t: "REPORTED", s: 150, c: "#f5f7fa" }]} /> : null}
  {t >= 39.2 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 39.3), pop(t, 39.3), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 7.2, 15.69, 24.35, 29.36, 35.52, 40.7];
export const FbV107: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a3550">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a2a40" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0d3d57">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a2a40" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a3550">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0d3d57" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(120,210,240,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
