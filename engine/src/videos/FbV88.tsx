// FB REEL #88 — "800 Kilometres. First in 39 Days."
// FB 16:00 slot, premake 10 Dec 2026. North Korea fired multiple
// short-range ballistic missiles from near Pyongyang Wed 9 Dec ~16:30,
// >800 km toward East Sea (South Korea JCS). Japan tracked two launches;
// second >870 km at ~50 km altitude (Japan defence ministry). First
// ballistic launch in 39 days since 31 Oct, after South Korea-US nuclear
// deterrence talks in Washington. Yonhap: appeared extended-range KN-23,
// NOT confirmed. Seoul emergency security meeting, told North to stop.
// Verified 10 Dec 2026: Reuters/JCS + Yonhap + Japan defence ministry.
// 9:16 720x1280 30fps, 1347 frames (44.88 s). Production only.
// CUTS=[0,9.61,13.04,20.39,26.89,31.73,39.69,44.88]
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


const officer: Look = { skin: "#e8c39a", body: "#2e4a2e", outfit: "shirt", shirt: "#3a5a3a", hair: "short", hairColor: "#14100c", shoe: "#101014" };
const official: Look = { skin: "#f0d0a8", body: "#24303e", outfit: "shirt", shirt: "#f0ead8", hair: "short", hairColor: "#2a2a2a", shoe: "#101014" };
const watcher: Look = { skin: "#d8a878", body: "#31556e", outfit: "shirt", shirt: "#3a6a86", hair: "bob", hairColor: "#14100c", shoe: "#14100c" };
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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.15) contrast(1.07) brightness(1.0)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
      <ThreeCanvas width={720} height={1280} camera={{ fov: 60, position: [0, 2, 8], near: 0.1, far: 200 }} gl={{ antialias: true }}>
        <color attach="background" args={[bg]} />{children({ t, f })}
      </ThreeCanvas>
      {!first && trans === "flash" ? <AbsoluteFill style={{ background: "#fff", opacity: 1 - clamp(f / 7) }} /> : null}
    </AbsoluteFill>
  );
};

const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#141a22", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f0e6"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ k, frame, lines, y = 11.15 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#10141c" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.4)));


const Missile = ({ x, y, z = -6, tilt = 0.5, s = 1 }: { x: number; y: number; z?: number; tilt?: number; s?: number }) => (
  <group position={[x, y, z]} rotation={[0, 0, tilt]} scale={[s, s, s]}>
    <Box p={[0, 0, 0]} s={[0.85, 4.6, 0.85]} color="#d8dde2" line={1} />
    <Box p={[0, 2.75, 0]} s={[0.6, 1.0, 0.6]} color="#c83a2e" line={1} />
    <Box p={[-0.75, -1.9, 0]} s={[0.7, 1.3, 0.18]} color="#8a2a22" line={1} />
    <Box p={[0.75, -1.9, 0]} s={[0.7, 1.3, 0.18]} color="#8a2a22" line={1} />
    <Glow p={[0, -2.9, 0.2]} r={0.95} color="#ff9a3a" o={0.9} />
    <Glow p={[0, -3.7, 0.2]} r={0.6} color="#ffd36a" o={0.8} />
  </group>
);
const Launcher = ({ x }: { x: number }) => (<group position={[x, 0, -6.4]}>
  <Box p={[0, 0.7, 0]} s={[4.6, 1.1, 2.0]} color="#3a4a34" line={1} />
  <Box p={[-1.5, 0.25, 1.05]} s={[0.9, 0.9, 0.3]} color="#181c14" line={1} />
  <Box p={[1.5, 0.25, 1.05]} s={[0.9, 0.9, 0.3]} color="#181c14" line={1} />
  <Box p={[0, 1.7, 0]} s={[3.6, 0.5, 1.4]} color="#2e3c2a" line={1} />
</group>);
const Sea = () => (<>
  <Box p={[0, 1.1, -10.8]} s={[30, 2.2, 0.7]} color="#1e5a7a" line={1} />
  <Box p={[0, 2.35, -10.6]} s={[30, 0.35, 0.7]} color="#3a90b8" line={0} />
  {[-7, -3.5, 0, 3.5, 7].map((x) => <Box key={x} p={[x, 1.5, -10.2]} s={[2.2, 0.22, 0.2]} color="#bfe4f2" line={0} />)}
</>);
const City = () => (<>
  {[-7.5, -5, 5, 7.5].map((x, i) => <Box key={x} p={[x, 2.2 + (i % 2), -10.5]} s={[2.6, 4.4 + (i % 2) * 2, 0.8]} color="#2a3442" line={1} />)}
  {[-7.5, -5, 5, 7.5].map((x) => <Box key={x} p={[x, 3.4, -10.0]} s={[1.6, 0.3, 0.15]} color="#ffe9a8" line={0} />)}
</>);
const Radar = ({ t }: { t: number }) => (<group position={[4.9, 0, -6.2]}>
  <Box p={[0, 1.4, 0]} s={[0.4, 2.8, 0.4]} color="#4a5562" line={1} />
  <group position={[0, 3.6, 0]} rotation={[0, Math.sin(t * 1.6) * 0.7, 0]}>
    <Box p={[0, 0, 0]} s={[3.0, 1.7, 0.25]} color="#7a8a9a" line={1} />
  </group>
  <Glow p={[0, 4.9, 0.3]} r={0.35} color="#5aff8a" o={0.85} />
</group>);
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 9.61)} impacts={[[0.2, 0.1], [2.9, 0.08], [5.9, 0.08], [8.4, 0.08]]} /><Lights warm="#d8dde8" />
  <Floor kind="tile" a="#5a6252" b="#4a5244" unit={2.6} w={58} d={48} /><City /><Launcher x={-3.4} />
  <Missile x={-1.2 + Math.min(Math.max(0, t - 3), 2.2) * 0.4} y={4.4 + Math.min(Math.max(0, t - 3), 2.2) * 0.55} tilt={-0.55} />
  <Missile x={2.6} y={3.4} z={-7.5} tilt={-0.55} s={0.75} />
  <Stars p={[0, 10.5, -12]} s={[26, 9]} t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={officer} f={f} pose={{ mood: "shock", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={watcher} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.4 }} />
  {t < 2.8 ? <B k={pop(t, 0.1)} frame="#e8c88a" lines={[{ t: "800 KILOMETRES", s: 108, c: "#f5f0e6" }, { t: "FIRST IN 39 DAYS", s: 94, c: "#e8c88a" }]} /> : null}
  {t >= 2.8 && t < 5.8 ? <B k={pop(t, 2.9)} frame="#a85a4a" lines={[{ t: "NORTH KOREA", s: 116, c: "#f5f0e6" }, { t: "FIRED MISSILES", s: 100, c: "#f0b8a0" }]} /> : null}
  {t >= 5.8 && t < 8.3 ? <B k={pop(t, 5.9)} frame="#8a9aaa" lines={[{ t: "FROM NEAR", s: 104, c: "#c8d4de" }, { t: "PYONGYANG", s: 120, c: "#f5f0e6" }]} /> : null}
  {t >= 8.3 ? <B k={pop(t, 8.4)} frame="#8a9aaa" lines={[{ t: "WEDNESDAY", s: 116, c: "#f5f0e6" }, { t: "AFTERNOON", s: 110, c: "#c8d4de" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(9.61, 13.04)} impacts={[[9.7, 0.08], [11.0, 0.1]]} /><Lights warm="#e2e6ee" />
  <Floor kind="tile" a="#3e5a66" b="#324c56" unit={2.6} w={58} d={48} /><Sea />
  <Missile x={-2 + (t - 9.61) * 1.6} y={7.2 - (t - 9.61) * 0.7} tilt={-1.15} s={0.9} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={officer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={official} f={f} pose={{ mood: "shock", arms: "chest", lookX: -0.5 }} />
  {t < 10.9 ? <B k={pop(t, 9.7)} frame="#8a9aaa" lines={[{ t: "THEY FLEW MORE", s: 100, c: "#f5f0e6" }, { t: "THAN", s: 110, c: "#c8d4de" }]} /> : null}
  {t >= 10.9 ? <B k={pop(t, 11.0)} frame="#e8c88a" lines={[{ t: "800+ KM", s: 150, c: "#e8c88a" }, { t: "TO THE EAST SEA", s: 96, c: "#f5f0e6" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(13.04, 20.39)} impacts={[[13.1, 0.08], [15.9, 0.09], [18.7, 0.09]]} /><Lights warm="#d8dde8" />
  <Floor kind="tile" a="#46525e" b="#3a444e" unit={2.6} w={58} d={48} /><Sea /><Radar t={t} />
  <Missile x={-3.4} y={6.8} tilt={-1.0} s={0.8} />
  <Missile x={0.6} y={7.8} z={-7.5} tilt={-1.0} s={0.65} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={watcher} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={official} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  {t < 15.8 ? <B k={pop(t, 13.15)} frame="#8a9aaa" lines={[{ t: "JAPAN TRACKED", s: 102, c: "#f5f0e6" }, { t: "TWO LAUNCHES", s: 104, c: "#c8d4de" }]} /> : null}
  {t >= 15.8 && t < 18.6 ? <B k={pop(t, 15.9)} frame="#e8c88a" lines={[{ t: "SECOND FLEW", s: 108, c: "#f5f0e6" }, { t: "870+ KM", s: 140, c: "#e8c88a" }]} /> : null}
  {t >= 18.6 ? <B k={pop(t, 18.7)} frame="#8a9aaa" lines={[{ t: "ABOUT 50 KM", s: 116, c: "#f5f0e6" }, { t: "HIGH", s: 120, c: "#c8d4de" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(20.39, 26.89)} impacts={[[20.5, 0.1], [22.7, 0.09], [24.9, 0.11]]} /><Lights warm="#e8e2d4" />
  <Floor kind="tile" a="#5a6252" b="#4a5244" unit={2.6} w={60} d={52} /><City /><Launcher x={3.4} />
  <Missile x={1.4} y={6.4} tilt={-0.55} s={0.9} />
  <Stars p={[0, 10.5, -12]} s={[26, 9]} t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={officer} f={f} pose={{ mood: "shock", arms: "chest", lookX: 0.4 }} />
  <Person p={[0, 0, -1.8]} h={4.4} look={official} f={f} pose={{ mood: "worry", arms: "down", lookX: 0 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={watcher} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.4 }} />
  {t < 22.6 ? <B k={pop(t, 20.5)} frame="#e8c88a" lines={[{ t: "THAT IS THE", s: 108, c: "#c8d4de" }, { t: "PAYOFF", s: 150, c: "#e8c88a" }]} /> : null}
  {t >= 22.6 && t < 24.8 ? <B k={pop(t, 22.7)} frame="#a85a4a" lines={[{ t: "FIRST BALLISTIC", s: 98, c: "#f5f0e6" }, { t: "LAUNCH", s: 130, c: "#f0b8a0" }]} /> : null}
  {t >= 24.8 ? <B k={pop(t, 24.9)} frame="#e8c88a" lines={[{ t: "IN 39 DAYS", s: 128, c: "#e8c88a" }, { t: "SINCE OCT 31", s: 104, c: "#f5f0e6" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(26.89, 31.73)} impacts={[[27.0, 0.08], [28.8, 0.08], [30.6, 0.09]]} /><Lights warm="#e2e6ee" />
  <Floor kind="tile" a="#6a6a72" b="#56565e" unit={2.6} w={58} d={48} /><City />
  <Box p={[0, 1.15, -4.6]} s={[7.6, 0.45, 2.2]} color="#5a4632" line={1} />
  <Box p={[-3.2, 0.55, -4.6]} s={[0.4, 1.1, 1.8]} color="#463626" line={1} />
  <Box p={[3.2, 0.55, -4.6]} s={[0.4, 1.1, 1.8]} color="#463626" line={1} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={official} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={officer} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
  {t < 28.7 ? <B k={pop(t, 27.0)} frame="#8a9aaa" lines={[{ t: "RIGHT AFTER", s: 112, c: "#f5f0e6" }, { t: "SEOUL + AMERICA", s: 98, c: "#c8d4de" }]} /> : null}
  {t >= 28.7 && t < 30.5 ? <B k={pop(t, 28.8)} frame="#e8c88a" lines={[{ t: "NUCLEAR TALKS", s: 108, c: "#e8c88a" }, { t: "DETERRENCE", s: 110, c: "#f5f0e6" }]} /> : null}
  {t >= 30.5 ? <B k={pop(t, 30.6)} frame="#8a9aaa" lines={[{ t: "IN", s: 110, c: "#c8d4de" }, { t: "WASHINGTON", s: 118, c: "#f5f0e6" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(31.73, 39.69)} impacts={[[31.85, 0.08], [34.6, 0.08], [37.2, 0.09]]} /><Lights warm="#d8dde8" />
  <Floor kind="tile" a="#46525e" b="#3a444e" unit={2.6} w={58} d={48} /><Radar t={t} />
  <Missile x={-3.2} y={5.2} tilt={-0.7} s={0.85} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={watcher} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={official} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  {t < 34.5 ? <B k={pop(t, 31.85)} frame="#8a9aaa" lines={[{ t: "ANALYSING THE", s: 104, c: "#f5f0e6" }, { t: "EXACT TYPE", s: 112, c: "#c8d4de" }]} /> : null}
  {t >= 34.5 && t < 38.1 ? <B k={pop(t, 34.6)} frame="#e8c88a" lines={[{ t: "APPEARED TO BE", s: 100, c: "#f5f0e6" }, { t: "KN-23 EXTENDED", s: 100, c: "#e8c88a" }]} /> : null}
  {t >= 38.1 ? <B k={pop(t, 38.2)} frame="#a85a4a" lines={[{ t: "BUT NOT", s: 122, c: "#f5f0e6" }, { t: "CONFIRMED", s: 118, c: "#f0b8a0" }]} /> : null}
</>);
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(39.69, 44.88)} impacts={[[39.8, 0.08], [42.6, 0.1]]} /><Lights warm="#e8e2d4" />
  <Floor kind="tile" a="#6a6a72" b="#56565e" unit={2.6} w={60} d={52} /><City />
  <Box p={[0, 1.15, -4.6]} s={[7.6, 0.45, 2.2]} color="#5a4632" line={1} />
  <Stars p={[0, 10.5, -12]} s={[26, 9]} t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={official} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={officer} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.4 }} />
  {t < 42.5 ? <B k={pop(t, 39.8)} frame="#a85a4a" lines={[{ t: "EMERGENCY", s: 122, c: "#f0b8a0" }, { t: "SECURITY MEETING", s: 92, c: "#f5f0e6" }]} /> : null}
  {t >= 42.5 && t < 43.5 ? <B k={pop(t, 42.6)} frame="#e8c88a" lines={[{ t: "TOLD THE NORTH", s: 102, c: "#f5f0e6" }, { t: "TO STOP", s: 140, c: "#e8c88a" }]} /> : null}
  {t >= 43.5 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 43.6), pop(t, 43.6), 1]}><Sign p={[0, 0, 0]} s={[12.6, 2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 9.61, 13.04, 20.39, 26.89, 31.73, 39.69, 44.88];
export const FbV88: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1a2028">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#16222c" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1a2028">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#22241e" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1c222c">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#1a2028">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#181e28" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(180,190,210,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
