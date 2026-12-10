// FB REEL #90 — "One Ton. Longer Than a Car."
// FB 20:00 slot, premake 10 Dec 2026. Magnus, male great white shark
// 15 ft 11 in (4.85 m), est. 2,215 lb, tagged by OCEARCH 5 Dec 2026 off
// Surf City, North Carolina: largest male white shark OCEARCH has tagged
// in the western North Atlantic, >2 ft longer and >500 lb heavier than
// previous record holder Contender (13 ft 9 in, 1,650 lb). Name = Latin
// for "great"; est. age 35-45, still growing; follow via OCEARCH tracker.
// Verified 10 Dec 2026: Gizmodo + Fox Weather (>=2, both citing OCEARCH).
// Hook-first, payoff middle. 9:16 720x1280 30fps, 1154 frames (38.37 s).
// CUTS=[0,8.87,12.4,18.32,25.28,31.46,38.37]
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

const researcher: Look = { skin: "#e8b98d", body: "#0e6e8c", outfit: "shirt", shirt: "#1288ad", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const researcher2: Look = { skin: "#c98f5f", body: "#e8a13a", outfit: "shirt", shirt: "#f2b84b", hair: "bob", hairColor: "#2a1a12", shoe: "#0c0c12" };
const fan: Look = { skin: "#a8764a", body: "#123a6e", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };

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
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#0a1a2c" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));

// Ocean backdrop: wave bands, bubbles, light rays, seabed strip.
const Ocean = ({ t }: { t: number }) => (<>
  <Box p={[0, 8.6, -11.5]} s={[30, 0.5, 0.5]} color="#7fd4f0" line={0} />
  <Box p={[0, 7.9, -11.8]} s={[30, 0.35, 0.5]} color="#4fb3dd" line={0} />
  {[-9, -6, -3, 0, 3, 6, 9].map((x, i) => <Box key={x} p={[x + Math.sin(t * 1.3 + i) * 0.3, 9.3 + (i % 2) * 0.7, -11.5]} s={[1.6, 0.45, 0.4]} color="#a8e4f8" line={0} />)}
  {[-7.5, -4.5, 4.5, 7.5].map((x, i) => <Box key={x} p={[x, 2.2 + ((t * 0.9 + i * 1.7) % 4.5), -7.5]} s={[0.42, 0.42, 0.42]} color="#cfeefc" line={0} />)}
  {[-5, 0, 5].map((x) => <Box key={x} p={[x, 0.25, -6.5]} s={[1.8, 0.5, 1.2]} color="#1a7a5c" line={0} />)}
</>);
// Toon great white: grey top, white belly, dorsal + tail fins, teeth row, eye.
const Shark = ({ t, x = 0, y = 4.6, s = 1, flip = 1 }: { t: number; x?: number; y?: number; s?: number; flip?: number }) => {
  const wag = Math.sin(t * 4.2) * 0.16, bob = Math.sin(t * 1.8) * 0.18;
  return (<group position={[x, y + bob, -4.2]} scale={[s * flip, s, s]}>
    <Box p={[0, 0.35, 0]} s={[7.6, 1.5, 1.7]} color="#5a6e80" line={1} />
    <Box p={[0.2, -0.55, 0]} s={[7.0, 0.9, 1.55]} color="#f2f6fa" line={1} />
    <Box p={[4.1, 0.05, 0]} s={[1.5, 1.35, 1.35]} color="#6a8094" line={1} />
    <Box p={[4.55, -0.5, 0]} s={[0.9, 0.55, 1.1]} color="#eef4fa" line={1} />
    {[0, 1, 2, 3].map((i) => <Box key={i} p={[4.85, -0.28, -0.42 + i * 0.28]} s={[0.28, 0.34, 0.16]} color="#ffffff" line={0} />)}
    <Box p={[3.7, 0.55, 0.72]} s={[0.34, 0.34, 0.2]} color="#0c1420" line={0} />
    <Box p={[-0.4, 1.55, 0]} s={[1.3, 1.5, 0.28]} color="#4a5e70" line={1} rot={[0, 0, -0.35]} />
    <Box p={[1.2, -1.25, 0.5]} s={[1.5, 0.28, 0.9]} color="#4a5e70" line={1} rot={[0.5, 0, 0.45]} />
    <group position={[-3.9, 0.2, 0]} rotation={[0, wag, 0]}>
      <Box p={[-0.9, 0, 0]} s={[1.9, 0.95, 1.15]} color="#5a6e80" line={1} />
      <Box p={[-2.1, 0.85, 0]} s={[1.15, 1.9, 0.26]} color="#4a5e70" line={1} rot={[0, 0, 0.5]} />
      <Box p={[-2.0, -0.8, 0]} s={[1.0, 1.5, 0.26]} color="#4a5e70" line={1} rot={[0, 0, -0.55]} />
    </group>
  </group>);
};
const Car = ({ x = 0, y = 0.85 }: { x?: number; y?: number }) => (<group position={[x, y, -3.4]}>
  <Box p={[0, 0.45, 0]} s={[5.6, 0.95, 1.9]} color="#e01a36" line={1} />
  <Box p={[-0.2, 1.25, 0]} s={[2.9, 0.85, 1.7]} color="#a8d8f0" line={1} />
  {[-1.9, 1.9].map((wx) => <Box key={wx} p={[wx, -0.15, 0.95]} s={[0.95, 0.95, 0.35]} color="#14141c" line={1} />)}
  <Box p={[2.85, 0.5, 0.5]} s={[0.22, 0.4, 0.5]} color="#ffd36a" line={0} />
</group>);
const Boat = () => (<group position={[0, 1.15, -5.6]} scale={[0.78, 0.78, 0.78]}>
  <Box p={[0, 0, 0]} s={[9.5, 1.1, 2.4]} color="#f5f7fa" line={1} />
  <Box p={[0, -0.65, 0]} s={[8.2, 0.5, 2.1]} color="#0e6e8c" line={1} />
  <Box p={[-2.6, 1.15, 0]} s={[2.6, 1.5, 1.9]} color="#1288ad" line={1} />
  <Box p={[2.8, 1.5, 0]} s={[0.28, 2.6, 0.28]} color="#8c6a44" line={1} />
  <Box p={[3.55, 2.45, 0]} s={[1.4, 0.8, 0.12]} color="#ffd36a" line={1} />
</group>);
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 8.87)} impacts={[[0.2, 0.12], [3.3, 0.09], [4.5, 0.1], [7.0, 0.09]]} /><Lights warm="#dff2ff" />
  <Floor kind="tile" a="#bfe0f2" b="#9ccbe8" unit={2.6} w={58} d={48} /><Ocean t={t} />
  <Shark t={t} x={0.5} y={5.5} s={0.62} /><Car y={0.95} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={fan} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={researcher2} f={f} pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
  {t < 2.1 ? <B k={pop(t, 0.1)} frame="#e01a36" lines={[{ t: "ONE TON", s: 150, c: "#ffd36a" }, { t: "LONGER THAN A CAR", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 2.1 && t < 4.3 ? <B k={pop(t, 2.2)} frame="#ffd36a" lines={[{ t: "GREAT WHITE", s: 104, c: "#a8d8f0" }, { t: "MAGNUS", s: 150, c: "#f5f7fa" }]} /> : null}
  {t >= 4.3 && t < 6.9 ? <B k={pop(t, 4.4)} frame="#e01a36" lines={[{ t: "LARGEST MALE", s: 116, c: "#ffd36a" }, { t: "EVER TAGGED", s: 116, c: "#f5f7fa" }]} /> : null}
  {t >= 6.9 ? <B k={pop(t, 7.0)} frame="#8ac8e8" lines={[{ t: "BY OCEARCH", s: 112, c: "#a8d8f0" }, { t: "WESTERN N. ATLANTIC", s: 80, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(8.87, 12.4)} impacts={[[9.0, 0.08], [10.0, 0.09], [11.0, 0.09]]} /><Lights warm="#dff2ff" />
  <Floor kind="tile" a="#b8dcf0" b="#94c4e4" unit={2.6} w={58} d={48} /><Ocean t={t} /><Boat />
  <Shark t={t} x={0.45} y={5.8} s={0.58} />
  <Person p={[-2.7, 1.7, -3.6]} h={3.9} look={researcher} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.7, 1.7, -3.6]} h={3.9} look={researcher2} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.5 }} />
  {t < 10.6 ? <B k={pop(t, 9.0)} frame="#ffd36a" lines={[{ t: "TAGGED", s: 130, c: "#ffd36a" }, { t: "DECEMBER 5", s: 116, c: "#f5f7fa" }]} /> : null}
  {t >= 10.6 ? <B k={pop(t, 10.7)} frame="#8ac8e8" lines={[{ t: "OFF SURF CITY", s: 104, c: "#a8d8f0" }, { t: "NORTH CAROLINA", s: 96, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(12.4, 18.32)} impacts={[[12.6, 0.09], [15.0, 0.1], [16.0, 0.11]]} /><Lights warm="#eaf6ff" />
  <Floor kind="tile" a="#c4e4f4" b="#a2cfe9" unit={2.6} w={58} d={48} /><Ocean t={t} />
  <Shark t={t} x={0.5} y={5.4} s={0.64} />
  {[-4.5, -3, -1.5, 0, 1.5, 3, 4.5].map((x) => <Box key={x} p={[x, 2.55, -3.6]} s={[0.16, 0.85, 0.16]} color="#ffd36a" line={0} />)}
  <Box p={[0, 2.2, -3.6]} s={[10.4, 0.22, 0.22]} color="#ffd36a" line={1} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={researcher} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={fan} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.5 }} />
  {t < 14.9 ? <B k={pop(t, 12.6)} frame="#ffd36a" lines={[{ t: "15 FEET 11 INCHES", s: 88, c: "#ffd36a" }, { t: "LONG", s: 130, c: "#f5f7fa" }]} /> : null}
  {t >= 14.9 ? <B k={pop(t, 15.0)} frame="#e01a36" lines={[{ t: "ESTIMATED", s: 96, c: "#a8d8f0" }, { t: "2,215 POUNDS", s: 124, c: "#ffd36a" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(18.32, 25.28)} impacts={[[18.5, 0.1], [19.5, 0.12], [21.5, 0.1], [23.4, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#bfe0f2" b="#9ccbe8" unit={2.6} w={58} d={48} /><Ocean t={t} />
  <Glow p={[0, 6.6, -5.5]} r={1.2} color="#ffd36a" o={0.7} />
  <Shark t={t} x={0.5} y={6.2} s={0.62} />
  <Shark t={t + 1.3} x={-0.3} y={3.1} s={0.4} flip={-1} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={researcher2} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={fan} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.5 }} />
  {t < 19.4 ? <B k={pop(t, 18.5)} frame="#e01a36" lines={[{ t: "THE PAYOFF", s: 130, c: "#ffd36a" }, { t: "MAGNUS VS RECORD", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 19.4 && t < 21.4 ? <B k={pop(t, 19.5)} frame="#ffd36a" lines={[{ t: "OVER 2 FEET", s: 116, c: "#ffd36a" }, { t: "LONGER", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 21.4 && t < 23.3 ? <B k={pop(t, 21.5)} frame="#e01a36" lines={[{ t: "+500 POUNDS", s: 124, c: "#ffd36a" }, { t: "HEAVIER", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 23.3 ? <B k={pop(t, 23.4)} frame="#8ac8e8" lines={[{ t: "THAN CONTENDER", s: 100, c: "#a8d8f0" }, { t: "OLD RECORD HOLDER", s: 84, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(25.28, 31.46)} impacts={[[25.5, 0.09], [28.5, 0.1], [31.0, 0.09]]} /><Lights warm="#dff2ff" />
  <Floor kind="tile" a="#b8dcf0" b="#94c4e4" unit={2.6} w={58} d={48} /><Ocean t={t} />
  <Shark t={t} x={0.5} y={5.5} s={0.62} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={researcher} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={researcher2} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [-0.9, 0.5], lookX: -0.5 }} />
  {t < 27.2 ? <B k={pop(t, 25.5)} frame="#ffd36a" lines={[{ t: "MAGNUS", s: 140, c: "#ffd36a" }, { t: "LATIN FOR GREAT", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 27.2 && t < 30.2 ? <B k={pop(t, 27.4)} frame="#8ac8e8" lines={[{ t: "ESTIMATED AGE", s: 96, c: "#a8d8f0" }, { t: "35 TO 45 YEARS", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 30.2 ? <B k={pop(t, 30.4)} frame="#e01a36" lines={[{ t: "AND STILL", s: 116, c: "#ffd36a" }, { t: "GROWING", s: 140, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(31.46, 38.37)} impacts={[[32.0, 0.1], [35.2, 0.1], [37.1, 0.08]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#c4e4f4" b="#a2cfe9" unit={2.6} w={60} d={52} /><Ocean t={t} /><Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
  <Shark t={t} x={0.45} y={5.7} s={0.6} />
  <Glow p={[3.4, 6.9, -4.2]} r={0.55 + Math.sin(t * 5) * 0.12} color="#ff5a6a" o={0.9} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={fan} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0.4 }} />
  <Person p={[0, 0, -1.8]} h={4.1} look={researcher} f={f} pose={{ mood: "grin", arms: "up", lookX: 0 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={researcher2} f={f} pose={{ mood: "laugh", arms: "up", lookX: -0.4 }} />
  {t < 34.6 ? <B k={pop(t, 31.7)} frame="#8ac8e8" lines={[{ t: "SATELLITE TAG", s: 112, c: "#a8d8f0" }, { t: "WHERE GIANTS TRAVEL", s: 80, c: "#f5f7fa" }]} /> : null}
  {t >= 34.6 && t < 36.9 ? <B k={pop(t, 34.8)} frame="#ffd36a" lines={[{ t: "FOLLOW MAGNUS", s: 108, c: "#ffd36a" }, { t: "OCEARCH TRACKER", s: 100, c: "#f5f7fa" }]} /> : null}
  {t >= 36.9 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 37.0), pop(t, 37.0), 1]}><Sign p={[0, 0, 0]} s={[12.6, 2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 8.87, 12.4, 18.32, 25.28, 31.46, 38.37];
export const FbV90: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a2c48">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c3454" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0a2c48">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#12304a" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0c3454">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#102a44" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(120,200,240,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
