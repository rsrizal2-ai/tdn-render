// FB REEL #98 - "1.7 Million Passports Stolen"
// FB 12:00 slot, premake 11 Dec 2026. Singapore Changi Airport breach:
// passport info tied to flight bookings for about 1.7M passengers
// exfiltrated; detected Dec 6 in cloud support systems, announced
// Thursday; flights never stopped, no critical systems affected, no
// credit card/banking data compromised; identity fraud/phishing warning.
// Verified 11 Dec 2026: Reuters + AP via Wings Magazine (>=2 independent).
// Hook-first, payoff middle (S3). 9:16 720x1280 30fps, 1350 frames (44.89 s).
// CUTS=[0,12.03,17.55,26.8,33.01,40.88,44.89]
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

const traveler: Look = { skin: "#e8b88a", body: "#7a1f2b", outfit: "shirt", shirt: "#a83246", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const officer: Look = { skin: "#c98f5f", body: "#14324a", outfit: "shirt", shirt: "#1d5c7a", hair: "bob", hairColor: "#14141c", shoe: "#0c0c12" };
const hacker: Look = { skin: "#d9a06a", body: "#101418", outfit: "shirt", shirt: "#1a2a1a", hair: "short", hairColor: "#0c0c12", shoe: "#0c0c12" };
const agent: Look = { skin: "#a8764a", body: "#24304a", outfit: "shirt", shirt: "#3a4a6e", hair: "bob", hairColor: "#2a1a12", shoe: "#0c0c12" };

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
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));

const Terminal = () => (<>
  <Box p={[0, 2.2, -9.5]} s={[30, 4.4, 0.6]} color="#12283a" line={1} />
  <Box p={[0, 4.55, -9.5]} s={[30, 0.3, 0.7]} color="#2fb3c9" line={0} />
  {[-10, -7.5, -5, -2.5, 0, 2.5, 5, 7.5, 10].map((x, i) => <Box key={x} p={[x, 2.6, -9.15]} s={[1.7, 2.2, 0.12]} color={i % 3 === 0 ? "#ffd36a" : "#9fd8e8"} line={0} />)}
  <Box p={[0, 0.06, -4.5]} s={[30, 0.12, 0.5]} color="#f5f7fa" line={0} />
  <Box p={[0, 0.06, -7.5]} s={[30, 0.12, 0.5]} color="#ffd36a" line={0} />
  {[-9, -6, -3, 0, 3, 6, 9].map((x) => <Box key={x} p={[x, 0.07, -6]} s={[1.6, 0.12, 0.4]} color="#f5f7fa" line={0} />)}
</>);
const Plane = ({ x = 4.4, y = 6.4 }: { x?: number; y?: number }) => (<group position={[x, y, -7.5]}>
  <Box p={[0, 0, 0]} s={[5.6, 0.9, 0.9]} color="#f5f7fa" line={1} />
  <Box p={[2.9, 0.15, 0]} s={[1.0, 0.6, 0.7]} color="#dfe9f2" line={1} />
  <Box p={[-2.7, 0.8, 0]} s={[0.8, 1.6, 0.25]} color="#c8102e" line={1} />
  <Box p={[0.2, -0.75, 0]} s={[1.8, 0.22, 2.2]} color="#2fb3c9" line={1} />
  {[-1.8, -1.1, -0.4, 0.3, 1.0, 1.7].map((wx) => <Box key={wx} p={[wx, 0.18, 0.48]} s={[0.42, 0.42, 0.08]} color="#14324a" line={0} />)}
</group>);
const Passports = ({ t, x0 = -4 }: { t: number; x0?: number }) => (<>
  {[0, 1, 2].map((i) => {
    const x = x0 + ((t * 2.6 + i * 2.7) % 8.5);
    return <Box key={i} p={[x, 0.55 + i * 0.18, -3.2 - i * 0.5]} s={[0.85, 1.1, 0.16]} color={i % 2 === 0 ? "#7a1f2b" : "#14324a"} line={1} />;
  })}
</>);
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 12.03)} impacts={[[0.1, 0.12], [3.75, 0.09], [8.5, 0.11]]} /><Lights warm="#eaf4ff" />
  <Floor kind="tile" a="#1a2a38" b="#141f2a" unit={2.6} w={58} d={48} /><Terminal /><Plane /><Passports t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.5} look={traveler} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={hacker} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.5 }} />
  {t < 3.7 ? <B k={pop(t, 0.05)} frame="#e0483e" lines={[{ t: "1.7 MILLION", s: 150, c: "#ffd36a" }, { t: "PASSPORTS STOLEN", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 3.7 && t < 8.47 ? <B k={pop(t, 3.75)} frame="#2fb3c9" lines={[{ t: "SINGAPORE CHANGI", s: 104, c: "#9fd8e8" }, { t: "HACKERS GOT IN", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 8.47 ? <B k={pop(t, 8.52)} frame="#e0483e" lines={[{ t: "1.7M PASSENGERS", s: 118, c: "#ffd36a" }, { t: "SINGLE BREACH", s: 128, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(12.03, 17.55)} impacts={[[12.1, 0.09], [14.0, 0.1], [16.65, 0.1]]} /><Lights warm="#eaf4ff" />
  <Floor kind="tile" a="#222a33" b="#1a2129" unit={2.6} w={58} d={48} /><Terminal /><Plane x={-4.4} /><Passports t={t} x0={-2} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={officer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.5} look={traveler} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.5 }} />
  {t < 13.95 ? <B k={pop(t, 12.1)} frame="#ffd36a" lines={[{ t: "DETECTED", s: 150, c: "#ffd36a" }, { t: "DECEMBER 6", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 13.95 && t < 16.39 ? <B k={pop(t, 14.0)} frame="#2fb3c9" lines={[{ t: "CLOUD SUPPORT", s: 118, c: "#9fd8e8" }, { t: "SYSTEMS HIT", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 16.39 ? <B k={pop(t, 16.44)} frame="#e0483e" lines={[{ t: "ANNOUNCED", s: 140, c: "#ff9a8a" }, { t: "THURSDAY", s: 150, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(17.55, 26.8)} impacts={[[17.6, 0.1], [19.35, 0.11], [24.1, 0.11]]} /><Lights warm="#fff2d8" />
  <Floor kind="tile" a="#1a2a38" b="#141f2a" unit={2.6} w={58} d={48} /><Terminal /><Plane y={7.0} />
  <Glow p={[0, 6.4, -5]} r={1.2} color="#ffd36a" o={0.75} />
  <Person p={[0, 0, -1.6]} h={4.6} look={officer} f={f} pose={{ mood: "shock", arms: "up", lookX: 0 }} />
  <Person p={[-3.0, 0, -0.9]} h={4.2} look={traveler} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.5 }} />
  <Person p={[3.0, 0, -0.9]} h={4.2} look={agent} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.5 }} />
  {t < 19.93 ? <B k={pop(t, 17.6)} frame="#ffd36a" lines={[{ t: "THE PAYOFF", s: 140, c: "#ffd36a" }, { t: "FLIGHTS NEVER STOPPED", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 19.93 && t < 24.03 ? <B k={pop(t, 19.98)} frame="#3ecf6e" lines={[{ t: "NO CRITICAL SYSTEMS", s: 92, c: "#a8e063" }, { t: "FLIGHT SAFETY SAFE", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 24.03 ? <B k={pop(t, 24.08)} frame="#3ecf6e" lines={[{ t: "NO CREDIT CARD", s: 118, c: "#a8e063" }, { t: "OR BANKING DATA", s: 118, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(26.8, 33.01)} impacts={[[26.85, 0.1], [29.15, 0.09], [31.25, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#222a33" b="#1a2129" unit={2.6} w={58} d={48} /><Terminal /><Plane x={-4.4} />
  <Person p={[-2.7, 0, -0.9]} h={4.5} look={officer} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={agent} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.5 }} />
  {t < 29.09 ? <B k={pop(t, 26.85)} frame="#2fb3c9" lines={[{ t: "SYSTEMS ISOLATED", s: 104, c: "#9fd8e8" }, { t: "AUTHORITIES TOLD", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 29.09 && t < 31.19 ? <B k={pop(t, 29.14)} frame="#ffd36a" lines={[{ t: "OPERATOR", s: 150, c: "#ffd36a" }, { t: "APOLOGIZED", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 31.19 ? <B k={pop(t, 31.24)} frame="#e0483e" lines={[{ t: "OUTSIDE SPECIALISTS", s: 92, c: "#ff9a8a" }, { t: "INVESTIGATING", s: 128, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(33.01, 40.88)} impacts={[[33.05, 0.09], [35.75, 0.1], [38.7, 0.1]]} /><Lights warm="#eaf4ff" />
  <Floor kind="tile" a="#1a2a38" b="#141f2a" unit={2.6} w={58} d={48} /><Terminal /><Passports t={t} x0={-3} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={traveler} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.5} look={hacker} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.5 }} />
  {t < 35.72 ? <B k={pop(t, 33.06)} frame="#e0483e" lines={[{ t: "DANGER FOLLOWS", s: 118, c: "#ff9a8a" }, { t: "PASSENGERS HOME", s: 118, c: "#f5f7fa" }]} /> : null}
  {t >= 35.72 && t < 38.66 ? <B k={pop(t, 35.77)} frame="#ffd36a" lines={[{ t: "WATCH FOR", s: 140, c: "#ffd36a" }, { t: "IDENTITY FRAUD", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 38.66 ? <B k={pop(t, 38.71)} frame="#e0483e" lines={[{ t: "PHISHING MESSAGES", s: 104, c: "#ff9a8a" }, { t: "PRETENDING TO BE...", s: 104, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(40.88, 44.89)} impacts={[[40.9, 0.1], [43.4, 0.08]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#222a33" b="#1a2129" unit={2.6} w={60} d={52} /><Terminal /><Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={traveler} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[0, 0, -1.8]} h={4.6} look={officer} f={f} pose={{ mood: "gulp", arms: "down", lookX: 0 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={agent} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.4 }} />
  {t < 43.35 ? <B k={pop(t, 40.93)} frame="#e0483e" lines={[{ t: "AIRLINES · AIRPORTS", s: 104, c: "#ff9a8a" }, { t: "GOVERNMENT AGENCIES", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 43.35 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 43.45), pop(t, 43.45), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 12.03, 17.55, 26.8, 33.01, 40.88, 44.89];
export const FbV98: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0d2138">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0d1e33" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#10243a">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1c1420" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0d1e33">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#141426" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(160,200,240,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
