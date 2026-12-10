// FB REEL #97 — "Drone Missed the President"
// FB 10:00 slot, premake 11 Dec 2026. Wed 9 Dec Pasto: President Abelardo
// de la Espriella says explosive drone targeted his landing helicopter,
// missed by blocks, hit house/sewing workshop; woman killed, father died
// in hospital, president unhurt; officials blame FARC dissidents (official
// allegation, no claim yet); 300 military police; US pledged support;
// ~500 drone attacks since early 2024, 35 military killed.
// Verified 11 Dec 2026: WSJ + The Times (+Reuters scout). No gore.
// Hook-first, payoff middle. 9:16 720x1280 30fps, 1295 frames (43.08 s).
// CUTS=[0,3.18,9.37,17.03,23.97,29.21,35.15,43.08]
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

const president: Look = { skin: "#d9a06a", body: "#1c2b4a", outfit: "suit", tie: "#c0392b", shirt: "#f5f7fa", hair: "short", hairColor: "#2a1a12", shoe: "#0c0c12" };
const official: Look = { skin: "#c98f5f", body: "#3a3f4a", outfit: "blazer", shirt: "#dfe6f0", hair: "bob", hairColor: "#14141c", shoe: "#0c0c12" };
const police: Look = { skin: "#a8764a", body: "#2e4a2e", outfit: "shirt", shirt: "#3d6b3d", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12", badge: "#ffd36a" };
const mourner: Look = { skin: "#c98f5f", body: "#2a2438", outfit: "shirt", shirt: "#453d5c", hair: "bob", hairColor: "#14141c", shoe: "#0c0c12" };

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

const Backdrop = ({ a = "#16233c", b = "#f5c542" }: { a?: string; b?: string }) => (<>
  <Box p={[0, 1.5, -9.5]} s={[30, 3, 0.6]} color={a} line={1} />
  <Box p={[0, 3.15, -9.5]} s={[30, 0.3, 0.7]} color={b} line={0} />
  {[-7.5, -5, -2.5, 0, 2.5, 5, 7.5].map((x, i) => <Box key={x} p={[x, 4.6 + (i % 3) * 0.8, -11.5]} s={[1.8, 3.2 + (i % 3) * 1.2, 0.5]} color="#1e3355" line={1} />)}
</>);
const Heli = ({ x, y, z = -5.2 }: { x: number; y: number; z?: number }) => (<>
  <Box p={[x, y, z]} s={[3.4, 1.5, 1.1]} color="#5b7a99" line={1} />
  <Box p={[x + 0.9, y + 0.1, z + 0.4]} s={[1.3, 1.0, 0.4]} color="#bfe3ff" line={1} />
  <Box p={[x - 2.7, y + 0.35, z]} s={[2.2, 0.35, 0.5]} color="#45617c" line={1} />
  <Box p={[x - 3.8, y + 0.7, z]} s={[0.3, 1.1, 0.4]} color="#45617c" line={1} />
  <Box p={[x, y + 1.05, z]} s={[5.6, 0.14, 0.5]} color="#dfe6f0" line={0} />
  <Box p={[x - 0.8, y - 1.0, z]} s={[2.6, 0.18, 0.4]} color="#2c3e52" line={1} />
</>);
const Drone = ({ x, y, z = -4.4 }: { x: number; y: number; z?: number }) => (<>
  <Box p={[x, y, z]} s={[1.1, 0.4, 0.7]} color="#22262e" line={1} />
  <Box p={[x - 0.85, y + 0.28, z]} s={[0.9, 0.1, 0.3]} color="#e74c3c" line={0} />
  <Box p={[x + 0.85, y + 0.28, z]} s={[0.9, 0.1, 0.3]} color="#e74c3c" line={0} />
  <Glow p={[x, y - 0.35, z + 0.3]} r={0.45} color="#ff5a4a" o={0.8} />
</>);
const House = ({ x, z = -6.4, lit = "#ffd36a" }: { x: number; z?: number; lit?: string }) => (<>
  <Box p={[x, 1.9, z]} s={[4.6, 3.8, 0.8]} color="#8a6a52" line={1} />
  <Box p={[x, 4.3, z]} s={[5.4, 0.9, 1.0]} color="#6e2f26" rot={[0, 0, 0.0]} line={1} />
  <Box p={[x - 1.2, 2.4, z + 0.5]} s={[1.1, 1.2, 0.3]} color={lit} line={1} />
  <Box p={[x + 1.2, 2.4, z + 0.5]} s={[1.1, 1.2, 0.3]} color={lit} line={1} />
  <Box p={[x, 1.0, z + 0.5]} s={[1.0, 2.0, 0.3]} color="#3a2a1e" line={1} />
</>);
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 3.18)} impacts={[[0.2, 0.14]]} /><Lights warm="#ffe2d8" />
  <Floor kind="tile" a="#2c1e24" b="#21161c" unit={2.6} w={58} d={48} /><Backdrop a="#241418" b="#e74c3c" />
  <Heli x={-2.2} y={6.6} /><Drone x={2.6 + Math.sin(t * 2.4) * 0.5} y={6.7 + Math.sin(t * 3.1) * 0.2} />
  <Box p={[3.4, 5.4, -4.6]} s={[2.2, 0.32, 0.3]} color="#e74c3c" rot={[0, 0, 0.7]} line={0} />
  <Box p={[3.4, 5.4, -4.6]} s={[2.2, 0.32, 0.3]} color="#e74c3c" rot={[0, 0, -0.7]} line={0} />
  <Person p={[-2.7, 0, -0.9]} h={4.5} look={president} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={police} f={f} pose={{ mood: "gulp", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: -0.5 }} />
  <B k={pop(t, 0.05)} frame="#e74c3c" lines={[{ t: "DRONE MISSED", s: 108, c: "#f5f7fa" }, { t: "THE PRESIDENT", s: 108, c: "#ffd36a" }, { t: "2 CIVILIANS DIED", s: 84, c: "#ff9a8a" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(3.18, 9.37)} impacts={[[3.4, 0.09], [6.2, 0.09]]} /><Lights warm="#eaf4ff" />
  <Floor kind="tile" a="#24344d" b="#1a283e" unit={2.6} w={58} d={48} /><Backdrop />
  {[-8, 8].map((x) => <Box key={x} p={[x, 4.5, -12]} s={[6, 9, 0.6]} color="#2e4a3a" rot={[0, 0, x < 0 ? 0.5 : -0.5]} line={1} />)}
  <Heli x={0} y={5.4 - seg(t, 3.2, 6.0) * 1.6} />
  <Person p={[-2.7, 0, -0.9]} h={4.5} look={president} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={official} f={f} pose={{ mood: "smile", arms: "chest", lookX: -0.5 }} />
  {t < 6.4 ? <B k={pop(t, 3.35)} frame="#5b9bd5" lines={[{ t: "WEDNESDAY", s: 112, c: "#bfe3ff" }, { t: "PASTO, COLOMBIA", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 6.4 ? <B k={pop(t, 6.5)} frame="#5b9bd5" lines={[{ t: "NEAR ECUADOR", s: 104, c: "#bfe3ff" }, { t: "SECURITY COUNCIL", s: 96, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(9.37, 17.03)} impacts={[[9.6, 0.11], [14.5, 0.14]]} /><Lights warm="#ffe2d8" />
  <Floor kind="tile" a="#33241e" b="#271b16" unit={2.6} w={58} d={48} /><Backdrop a="#2a1a14" b="#e67e22" />
  <Heli x={-3.6} y={4.6} /><House x={3.4} lit={t >= 14.5 ? "#ff8a5a" : "#ffd36a"} />
  <Drone x={lerp(-2.4, 3.2, seg(t, 9.6, 14.4))} y={lerp(7.8, 4.9, seg(t, 9.6, 14.4)) + Math.sin(t * 5) * 0.12} />
  {t >= 14.5 ? <Glow p={[3.4, 3.2, -5.4]} r={2.4} color="#ff9a3d" o={0.75} /> : null}
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={president} f={f} pose={{ mood: "gulp", arms: "head", lookX: 0.5 }} />
  <Person p={[0.4, 0, -0.9]} h={4.2} look={police} f={f} pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  {t < 12.6 ? <B k={pop(t, 9.55)} frame="#e74c3c" lines={[{ t: "EXPLOSIVE DRONE", s: 96, c: "#ff9a8a" }, { t: "AT HIS HELICOPTER", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 12.6 && t < 15.2 ? <B k={pop(t, 12.7)} frame="#e67e22" lines={[{ t: "MISSED BY", s: 104, c: "#ffb84d" }, { t: "A FEW BLOCKS", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 15.2 ? <B k={pop(t, 15.3)} frame="#e74c3c" lines={[{ t: "HIT A HOUSE +", s: 100, c: "#ff9a8a" }, { t: "SEWING WORKSHOP", s: 88, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(17.03, 23.97)} impacts={[[17.2, 0.1], [20.6, 0.09]]} /><Lights warm="#e8e2ff" />
  <Floor kind="tile" a="#262040" b="#1c1832" unit={2.6} w={58} d={48} /><Backdrop a="#1c1832" b="#9b7ede" />
  <House x={0} z={-7.2} lit="#8a93a8" />
  {[-1.4, 1.4].map((x) => (<React.Fragment key={x}>
    <Box p={[x, 0.55, -3.4]} s={[0.42, 1.1, 0.42]} color="#f5f0e0" line={1} />
    <Glow p={[x, 1.45, -3.2]} r={0.55} color="#ffd36a" o={0.85} />
  </React.Fragment>))}
  <Person p={[-3.0, 0, -0.9]} h={4.3} look={mourner} f={f} pose={{ mood: "worry", arms: "chest", hunch: 0.6, lookX: 0.4 }} />
  <Person p={[3.0, 0, -0.9]} h={4.5} look={president} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
  {t < 20.4 ? <B k={pop(t, 17.2)} frame="#9b7ede" lines={[{ t: "2 CIVILIANS DEAD", s: 96, c: "#f5f7fa" }, { t: "WOMAN + HER FATHER", s: 80, c: "#c9b8ff" }]} /> : null}
  {t >= 20.4 ? <B k={pop(t, 20.5)} frame="#ffd36a" lines={[{ t: "PRESIDENT", s: 112, c: "#ffd36a" }, { t: "WALKED AWAY UNHURT", s: 80, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(23.97, 29.21)} impacts={[[24.2, 0.1], [27.0, 0.1]]} /><Lights warm="#eaf4ff" />
  <Floor kind="tile" a="#1e2a44" b="#162136" unit={2.6} w={58} d={48} /><Backdrop />
  <Box p={[0, 1.5, -3.2]} s={[2.2, 3.0, 0.7]} color="#4a3520" line={1} />
  <Box p={[0, 3.1, -3.2]} s={[2.7, 0.3, 0.9]} color="#6e4f2e" line={1} />
  <Person p={[0, 1.35, -4.4]} h={4.6} look={official} f={f} pose={{ mood: "angry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0 }} />
  <Person p={[-3.2, 0, -0.9]} h={4.3} look={president} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: 0.4 }} />
  <Person p={[3.2, 0, -0.9]} h={4.3} look={police} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4 }} />
  {t < 26.8 ? <B k={pop(t, 24.15)} frame="#5b9bd5" lines={[{ t: "OFFICIALS BLAME", s: 96, c: "#bfe3ff" }, { t: "FARC DISSIDENTS", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 26.8 ? <B k={pop(t, 26.9)} frame="#e74c3c" lines={[{ t: "NO GROUP HAS", s: 100, c: "#ff9a8a" }, { t: "CLAIMED IT YET", s: 100, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(29.21, 35.15)} impacts={[[29.4, 0.1], [32.4, 0.09]]} /><Lights warm="#e2ffe8" />
  <Floor kind="tile" a="#1e3a2e" b="#173026" unit={2.6} w={58} d={48} /><Backdrop a="#14281e" b="#2ecc71" />
  <House x={-5.6} z={-8.2} /><House x={5.6} z={-8.2} />
  {[-3.4, -1.15, 1.15, 3.4].map((x, i) => <Person key={x} p={[x, 0, -1.4 - (i % 2) * 0.9]} h={4.3} look={police} f={f} pose={{ mood: "deadpan", arms: "down", walk: t * 6 + i * 1.7, speed: 0.7, lookX: i < 2 ? 0.3 : -0.3 }} />)}
  {t < 32.2 ? <B k={pop(t, 29.4)} frame="#2ecc71" lines={[{ t: "300 MILITARY", s: 112, c: "#8affc1" }, { t: "POLICE IN PASTO", s: 100, c: "#f5f7fa" }]} /> : null}
  {t >= 32.2 ? <B k={pop(t, 32.3)} frame="#5b9bd5" lines={[{ t: "US PLEDGED", s: 112, c: "#bfe3ff" }, { t: "SUPPORT FOR HUNT", s: 96, c: "#f5f7fa" }]} /> : null}
</>);
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(35.15, 43.08)} impacts={[[35.4, 0.1], [38.6, 0.1], [41.5, 0.09]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#1b2a44" b="#142136" unit={2.6} w={60} d={52} /><Backdrop /><Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
  <Drone x={-3.2 + Math.sin(t * 1.8) * 0.6} y={6.5} /><Drone x={3.2 + Math.cos(t * 1.6) * 0.6} y={6.9} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={police} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.4 }} />
  <Person p={[0, 0, -1.8]} h={4.5} look={president} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: 0 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={official} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.4 }} />
  {t < 38.4 ? <B k={pop(t, 35.35)} frame="#e67e22" lines={[{ t: "~500 DRONE ATTACKS", s: 88, c: "#ffb84d" }, { t: "SINCE EARLY 2024", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 38.4 && t < 41.3 ? <B k={pop(t, 38.5)} frame="#e74c3c" lines={[{ t: "35 MILITARY", s: 118, c: "#ff9a8a" }, { t: "KILLED", s: 118, c: "#f5f7fa" }]} /> : null}
  {t >= 41.3 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 41.45), pop(t, 41.45), 1]}><Sign p={[0, 0, 0]} s={[11.2, 2.15]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={138} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 3.18, 9.37, 17.03, 23.97, 29.21, 35.15, 43.08];
export const FbV97: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1c1216">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#14202e" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#201410">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#161226" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#121c2e">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#10241a">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#141426" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,200,140,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
