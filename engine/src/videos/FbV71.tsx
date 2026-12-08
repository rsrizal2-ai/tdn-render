// FB REEL #71 — "239 People. 12 Years. $70 Million."
// FB 06:00 slot (9 Dec), premake 9 Dec 2026. MH370 search resumed
// 6 Dec 2026, Ocean Infinity ship Armada 86-05, southern Indian Ocean,
// 60 intermittent search days, 15,000 km2 contract area, ~7,429 km2
// remaining, no-find no-fee US$70m only if wreckage found, contract to
// 30 Jun 2027. Vanished 8 Mar 2014 Kuala Lumpur-Beijing, 239 people.
// Verified >=2 independent: CNN, AFP, Reuters, Bernama (scout 9 Dec).
// No claim on location/cause. Respectful, no victims depicted.
// Hook-first, payoff (no-find no-fee) middle. 720x1280 30fps, 1376f.
// CUTS=[0,5.2,9.29,13.98,16.17,22.17,31.21,39.59,45.78]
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

const crew: Look = { skin: "#c98f5f", body: "#e86a17", outfit: "shirt", shirt: "#f07d1a", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const neighbour: Look = { skin: "#d9a06a", body: "#2e6a8c", outfit: "shirt", shirt: "#4aa8d8", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const official: Look = { skin: "#e8b98d", body: "#2a2a3a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };
const elder: Look = { skin: "#a8764a", body: "#4a5a3a", outfit: "shirt", shirt: "#6a7d4f", hair: "grey", hairColor: "#c9c9c9", shoe: "#0c0c12" };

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
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));

const Ocean = ({ t }: { t: number }) => (<>
  <Box p={[0, 0.55, -6.2]} s={[34, 1.1, 7]} color="#174a72" line={0} />
  {[0, 1, 2, 3].map(i => <Box key={i} p={[-11 + ((t * 2.2 + i * 6) % 22), 1.18, -4.6 - i * 1.1]} s={[3.6, 0.16, 0.5]} color="#bfe6f8" line={0} />)}
</>);
const Ship = ({ x = 0, z = -8.4, bob = 0 }: { x?: number; z?: number; bob?: number }) => (<group position={[x, 1.15 + bob, z]} scale={[1.12, 1.12, 1]}>
  <Box p={[0, 1.7, 0]} s={[11, 1.7, 2.6]} color="#284a68" line={1} />
  <Box p={[0, 2.35, 1.32]} s={[10.6, 0.42, 0.1]} color="#e86a17" line={0} />
  <Box p={[5.9, 1.55, 0]} s={[2.2, 1.3, 2.3]} color="#2a4a66" line={1} />
  <Box p={[-1.6, 3.4, 0]} s={[4.6, 1.9, 2.2]} color="#f0f3f6" line={1} />
  <Box p={[-1.6, 4.75, 0]} s={[3.4, 0.85, 1.9]} color="#d8e2ea" line={1} />
  <Box p={[-1.6, 4.75, 1.0]} s={[3.0, 0.55, 0.12]} color="#7fc4e8" line={1} />
  <Box p={[2.6, 3.1, 0]} s={[2.6, 1.1, 2.0]} color="#c9552e" line={1} />
  <Box p={[-4.4, 4.4, 0]} s={[0.22, 3.6, 0.22]} color="#101828" line={1} />
  <Glow p={[-4.4, 6.35, 0.3]} r={0.42} color="#ffd36a" o={0.85} />
  <Box p={[4.4, 3.9, 0]} s={[0.18, 2.4, 0.18]} color="#101828" line={1} />
</group>);
const Plane = ({ x = 0, y = 6.6, z = -9 }: { x?: number; y?: number; z?: number }) => (<group position={[x, y, z]}>
  <Box p={[0, 0, 0]} s={[9.5, 1.15, 1.15]} color="#eef2f6" line={1} />
  <Box p={[4.9, 0.1, 0]} s={[1.3, 0.85, 0.95]} color="#d8e2ea" line={1} />
  <Box p={[-4.9, 0.85, 0]} s={[1.1, 1.9, 0.28]} color="#2a5a8c" line={1} />
  <group position={[-0.4, -0.25, 0]} rotation={[0.5, 0, 0]}><Box p={[0, 0, 0]} s={[2.1, 0.22, 5.6]} color="#c8d6e2" line={1} /></group>
  {[-2.8, -1.4, 0, 1.4, 2.8].map(wx => <Box key={wx} p={[wx, 0.22, 0.62]} s={[0.55, 0.42, 0.1]} color="#7fc4e8" line={0} />)}
</group>);
const Sonar = ({ t }: { t: number }) => (<>
  {[0, 1, 2].map(i => { const r = 1.2 + ((t * 1.4 + i * 1.3) % 3.9); return <group key={i} position={[3.4, 1.25, -4.2]}><Box p={[0, -r * 0.28, 0]} s={[r * 2, 0.14, 0.14]} color="#5fe8c8" line={0} /></group>; })}
</>);
const Candles = () => (<>
  {[-4.8, -2.4, 0, 2.4, 4.8].map(x => (<group key={x} position={[x, 0.9, -5.2]}>
    <Box p={[0, 0.75, 0]} s={[0.55, 1.5, 0.55]} color="#f5efe0" line={1} />
    <Glow p={[0, 1.85, 0.2]} r={0.55} color="#ffb84a" o={0.8} />
  </group>))}
</>);
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 5.2)} impacts={[[0.3, 0.1], [2.3, 0.09]]} /><Lights warm="#cfe4f4" />
  <Floor kind="tile" a="#1c3448" b="#162a3c" unit={2.6} w={58} d={48} /><Ocean t={t} /><Ship bob={Math.sin(t * 1.6) * 0.12} /><Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={crew} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={neighbour} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  {t < 2.2 ? <B k={pop(t, 0.1)} frame="#e8b84a" lines={[{ t: "239 PEOPLE", s: 128, c: "#ffd36a" }, { t: "12 YEARS", s: 116, c: "#f5f7fa" }]} /> : null}
  {t >= 2.2 ? <B k={pop(t, 2.3)} frame="#5fe8c8" lines={[{ t: "$70 MILLION", s: 118, c: "#5fe8c8" }, { t: "ONLY IF FOUND", s: 92, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(5.2, 9.29)} impacts={[[5.3, 0.08], [8.4, 0.08]]} /><Lights warm="#d8ecf8" />
  <Floor kind="tile" a="#1e3a50" b="#182e40" unit={2.6} w={58} d={48} /><Ocean t={t} /><Plane x={-1.5 + (t - 5.2) * 0.55} y={8.3} /><Sonar t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={crew} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={neighbour} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  {t < 7.6 ? <B k={pop(t, 5.3)} frame="#8ac8e8" lines={[{ t: "MH370 SEARCH", s: 108, c: "#a8d8f0" }, { t: "RESUMED", s: 120, c: "#f5f7fa" }]} /> : null}
  {t >= 7.6 ? <B k={pop(t, 7.7)} frame="#e8b84a" lines={[{ t: "DECEMBER 6", s: 116, c: "#ffd36a" }, { t: "THE HUNT IS BACK", s: 84, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(9.29, 13.98)} impacts={[[9.4, 0.08], [12.5, 0.08]]} /><Lights warm="#cfe4f4" />
  <Floor kind="tile" a="#1c3448" b="#162a3c" unit={2.6} w={58} d={48} /><Ocean t={t} /><Ship bob={Math.sin(t * 1.6) * 0.14} /><Sonar t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={crew} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={crew} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  {t < 11.9 ? <B k={pop(t, 9.4)} frame="#8ac8e8" lines={[{ t: "OCEAN INFINITY", s: 96, c: "#a8d8f0" }, { t: "ARMADA 86-05", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 11.9 ? <B k={pop(t, 12.0)} frame="#5fe8c8" lines={[{ t: "SOUTHERN", s: 108, c: "#5fe8c8" }, { t: "INDIAN OCEAN", s: 104, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(13.98, 16.17)} impacts={[[14.1, 0.08]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#2c3244" b="#222838" unit={2.6} w={58} d={48} /><Ocean t={t} /><Ship x={-3.5} z={-9.2} bob={Math.sin(t * 1.6) * 0.1} />
  <Person p={[0, 0, -2.0]} h={4.4} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0 }} />
  <Person p={[-2.7, 0, -0.9]} h={4.2} look={neighbour} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={elder} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  <B k={pop(t, 14.1)} frame="#e8b84a" lines={[{ t: "MALAYSIA CONFIRMS", s: 84, c: "#ffd36a" }, { t: "DECEMBER 7", s: 112, c: "#f5f7fa" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(16.17, 22.17)} impacts={[[16.3, 0.1], [19.8, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#24384a" b="#1c2c3a" unit={2.6} w={58} d={48} /><Ocean t={t} /><Ship bob={Math.sin(t * 1.6) * 0.12} /><Sonar t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={crew} f={f} pose={{ mood: "shock", arms: "chest", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.4} look={official} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: -0.5 }} />
  {t < 19.5 ? <B k={pop(t, 16.3)} frame="#e8b84a" lines={[{ t: "NO-FIND", s: 132, c: "#ffd36a" }, { t: "NO-FEE", s: 132, c: "#f5f7fa" }]} /> : null}
  {t >= 19.5 ? <B k={pop(t, 19.6)} frame="#c96a4a" lines={[{ t: "NOTHING FOUND?", s: 96, c: "#ffb08a" }, { t: "MALAYSIA PAYS $0", s: 92, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(22.17, 31.21)} impacts={[[22.3, 0.08], [25.3, 0.09], [28.0, 0.09]]} /><Lights warm="#d8ecf8" />
  <Floor kind="tile" a="#1e3a50" b="#182e40" unit={2.6} w={58} d={48} /><Ocean t={t} /><Ship x={2.5} bob={Math.sin(t * 1.6) * 0.12} /><Sonar t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={crew} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={neighbour} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  {t < 25.1 ? <B k={pop(t, 22.3)} frame="#5fe8c8" lines={[{ t: "60 SEARCH DAYS", s: 104, c: "#5fe8c8" }, { t: "ON AND OFF", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 25.1 && t < 27.9 ? <B k={pop(t, 25.2)} frame="#8ac8e8" lines={[{ t: "15,000 KM²", s: 120, c: "#a8d8f0" }, { t: "TARGET AREA", s: 100, c: "#f5f7fa" }]} /> : null}
  {t >= 27.9 ? <B k={pop(t, 28.0)} frame="#e8b84a" lines={[{ t: "7,429 KM²", s: 124, c: "#ffd36a" }, { t: "STILL TO SEARCH", s: 88, c: "#f5f7fa" }]} /> : null}
</>);
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(31.21, 39.59)} impacts={[[31.3, 0.08], [34.5, 0.1], [37.9, 0.08]]} /><Lights warm="#cfe0ee" />
  <Floor kind="tile" a="#223044" b="#1a2636" unit={2.6} w={58} d={48} /><Ocean t={t} /><Plane x={-3 + (t - 31.21) * 0.45} y={8.3} /><Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.2} look={neighbour} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={elder} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  {t < 34.3 ? <B k={pop(t, 31.3)} frame="#e8b84a" lines={[{ t: "CONTRACT UNTIL", s: 96, c: "#ffd36a" }, { t: "30 JUNE 2027", s: 108, c: "#f5f7fa" }]} /> : null}
  {t >= 34.3 && t < 37.7 ? <B k={pop(t, 34.4)} frame="#c96a4a" lines={[{ t: "VANISHED", s: 120, c: "#ffb08a" }, { t: "8 MARCH 2014", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 37.7 ? <B k={pop(t, 37.8)} frame="#8ac8e8" lines={[{ t: "KUALA LUMPUR", s: 100, c: "#a8d8f0" }, { t: "TO BEIJING", s: 108, c: "#f5f7fa" }]} /> : null}
</>);
const S8 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(39.59, 45.78)} impacts={[[39.7, 0.09], [42.5, 0.08], [44.4, 0.08]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#1c2438" b="#161e2e" unit={2.6} w={60} d={52} /><Ocean t={t} /><Candles /><Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.2} look={neighbour} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={elder} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.4 }} />
  {t < 42.3 ? <B k={pop(t, 39.7)} frame="#c96a4a" lines={[{ t: "WRECKAGE + BLACK BOXES", s: 72, c: "#ffb08a" }, { t: "NEVER FOUND", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 42.3 && t < 44.2 ? <B k={pop(t, 42.4)} frame="#e8b84a" lines={[{ t: "WILL THIS SEARCH", s: 96, c: "#ffd36a" }, { t: "BRING ANSWERS?", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 44.2 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 44.35), pop(t, 44.35), 1]}><Sign p={[0, 0, 0]} s={[12.6, 2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 5.2, 9.29, 13.98, 16.17, 22.17, 31.21, 39.59, 45.78];
export const FbV71: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#12222e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#142836" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#12222e">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1e2432" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#16262e">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#142836" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#141e2c">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#101828" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(120,180,220,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
