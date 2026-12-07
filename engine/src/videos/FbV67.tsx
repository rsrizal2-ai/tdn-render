// FB REEL #67 — "114 Drones. 78 Were Jet-Powered."
// FB 22:00 slot, batch 8 Dec 2026. Story: Ukraine's Air Force said Russia
// launched 114 strike drones overnight 6-7 Dec, 78 jet-powered Shahed types;
// defences downed/suppressed 88 by 08:00, hits at 19 locations, attack still
// going; officials: 7 killed, 47 injured (6-7 Dec tallies); Kryvyi Rih
// five-storey apartment hit, 1 man killed, 6 injured; Izium glide bombs on
// homes killed 2 women, wounded 11 incl. 5 children.
// Re-verified 8 Dec 2026 >=2 sources (Ukraine Air Force via 112.ua /
// MyUkraineIs / Ground News; Particle; Kyiv Post via reports; regional
// officials) — figures attributed to Ukrainian officials. No graphic detail.
// Hook-first, payoff (19 locations / 7 killed / 47 injured) middle.
// 9:16 720x1280 30fps, 1271 frames (42.27 s voiceover). Production only.
// CUTS = [0, 4.17, 11.33, 17.81, 25.55, 32.5, 37.63, 42.27].
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Building, StreetLamp } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const resident: Look = { skin: "#d9a06a", body: "#2e6a8c", outfit: "shirt", shirt: "#4aa8d8", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const official: Look = { skin: "#e8b98d", body: "#2a3a2a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };
const neighbour: Look = { skin: "#c98f5f", body: "#8c5a2e", outfit: "shirt", shirt: "#d89a4a", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };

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
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={11.4} bg="#101828" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));


const Drone = ({ p, s = 1, c = "#5a6a8c" }: { p: V3; s?: number; c?: string }) => (<group position={p} scale={[s, s, s]}>
  <Box p={[0, 0, 0]} s={[2.6, 0.55, 0.8]} color={c} line={1} />
  <Box p={[-0.2, 0.1, 0]} s={[0.7, 0.18, 3.4]} color={c} line={1} />
  <Box p={[-1.35, 0.35, 0]} s={[0.5, 0.9, 0.18]} color="#e5233a" line={0} />
  <Glow p={[1.45, 0, 0]} r={0.55} color="#ffb84a" o={0.8} />
</group>);
const Drones = ({ t }: { t: number }) => (<>
  <Drone p={[-4.5 + (t % 3) * 1.2, 7.4, -7.6]} s={1.25} />
  <Drone p={[3.5 - (t % 4) * 0.8, 8.3, -8.4]} s={1.05} c="#46587a" />
  <Drone p={[-1.0 + (t % 5) * 0.7, 6.6, -7.2]} s={0.9} c="#6a7ea6" />
  <Stars p={[0, 9, -13]} s={[32, 11]} t={t} />
</>);
const House = ({ x = 0, z = -8.8 }: { x?: number; z?: number }) => (<group position={[x, 0, z]}>
  <Box p={[0, 2.4, 0]} s={[7.6, 4.8, 2.2]} color="#f2e2c4" line={1} />
  <group position={[0, 5.6, 0]} rotation={[0, 0, 0.62]}><Box p={[-2.15, 0, 0]} s={[5.4, 0.5, 2.9]} color="#8c4a3a" line={1} /></group>
  <group position={[0, 5.6, 0]} rotation={[0, 0, -0.62]}><Box p={[2.15, 0, 0]} s={[5.4, 0.5, 2.9]} color="#8c4a3a" line={1} /></group>
  <Box p={[0, 1.7, 1.16]} s={[1.7, 3.4, 0.14]} color="#6e4a2e" line={1} />
  <Box p={[-2.6, 3.0, 1.16]} s={[1.6, 1.6, 0.14]} color="#ffe9a8" line={1} />
  <Box p={[2.6, 3.0, 1.16]} s={[1.6, 1.6, 0.14]} color="#ffe9a8" line={1} />
</group>);
const City = () => (<>
  <Building p={[-9.4, 0, -12]} s={[4.2, 7.5, 3]} color="#22304e" seed={3} />
  <Building p={[9.4, 0, -12]} s={[4.2, 8.5, 3]} color="#1d2a42" seed={7} />
  <Building p={[0, 0, -14]} s={[6.5, 9.5, 3.5]} color="#26365a" seed={5} />
</>);
const Apartment = () => (<group position={[0, 0, -9.5]}>
  <Box p={[0, 4.2, 0]} s={[9.5, 8.4, 2.4]} color="#d8c8a8" line={1} />
  {[-3.2, -1.1, 1.1, 3.2].map((x) => [1.8, 3.6, 5.4, 7.0].map((y) => (
    <Box key={`${x}-${y}`} p={[x, y, 1.26]} s={[1.3, 1.1, 0.12]} color={(x + y) % 2 > 0 ? "#ffe9a8" : "#8aa8c8"} line={0} />)))}
</group>);

/* S1 0-4.17 hook */
const K1: Key[] = [{ t: 0, pos: [0, 4.4, 11.9], look: [0, 4.6, -6], fov: 60 }, { t: 4.17, pos: [0, 4.2, 10.5], look: [0, 4.6, -6], fov: 58 }];
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.3, 0.12]]} /><Lights warm="#cfe0ff" />
  <Floor kind="tile" a="#1c2438" b="#141b2c" unit={2.6} w={56} d={46} />
  <City /><Drones t={t} />
  <Person p={[-3.3, 0, -1.7]} h={4.4} look={resident} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.6, sweat: 0.8, lookX: 0.5 }} />
  <Person p={[3.3, 0, -1.7]} h={4.2} look={neighbour} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
  <B k={pop(t, 0.1)} frame="#e5233a" lines={[{ t: "114 DRONES", s: 128, c: "#ff9a8a" }, { t: "78 JET-POWERED", s: 104, c: "#f5f7fa" }]} />
</>);

/* S2 4.17-11.33 faster Shahed, less time */
const K2: Key[] = [{ t: 4.17, pos: [-1.2, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 11.33, pos: [-0.4, 4.2, 9.9], look: [0, 4.4, -6], fov: 58 }];
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K2} impacts={[[4.4, 0.09], [8.2, 0.1]]} /><Lights warm="#cfe8ff" />
  <Floor kind="tile" a="#1e2c42" b="#162234" unit={2.6} w={58} d={48} />
  <City /><Drones t={t} />
  <Person p={[-3.3, 0, -1.7]} h={4.4} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.6], lookX: 0.5 }} />
  <Person p={[3.3, 0, -1.7]} h={4.2} look={resident} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
  {t < 8.1 ? <B k={pop(t, 4.4)} frame="#ffb84a" lines={[{ t: "FASTER SHAHED", s: 104, c: "#ffb84a" }, { t: "STRIKE DRONES", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 8.1 ? <B k={pop(t, 8.2)} frame="#e5233a" lines={[{ t: "LESS TIME", s: 112, c: "#ff9a8a" }, { t: "TO REACT", s: 104, c: "#f5f7fa" }]} /> : null}
</>);

/* S3 11.33-17.81 88 stopped, still going */
const K3: Key[] = [{ t: 11.33, pos: [0, 4.4, 11.1], look: [0, 4.4, -6], fov: 60 }, { t: 17.81, pos: [0, 4.2, 10.0], look: [0, 4.4, -6], fov: 58 }];
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[11.6, 0.09], [14.8, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#243a34" b="#1a2c28" unit={2.6} w={58} d={48} />
  <City /><Drones t={t} /><Glow p={[0, 7.5, -8]} r={3.4} color="#8ae8ff" o={0.3} />
  <Person p={[0, 0, -2.3]} h={4.4} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.95, armR: [0.95, 0.5], lookX: 0 }} />
  <Person p={[-3.3, 0, -1.7]} h={4.2} look={resident} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5, sweat: 0.7, lookX: 0.5 }} />
  <Person p={[3.3, 0, -1.7]} h={4.2} look={neighbour} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.5, sweat: 0.7, lookX: -0.5 }} />
  {t < 14.7 ? <B k={pop(t, 11.6)} frame="#2fd46a" lines={[{ t: "88 STOPPED", s: 118, c: "#8ae8a8" }, { t: "BY 8 A.M.", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 14.7 ? <B k={pop(t, 14.8)} frame="#e5233a" lines={[{ t: "ATTACK STILL", s: 104, c: "#ff9a8a" }, { t: "GOING", s: 118, c: "#f5f7fa" }]} /> : null}
</>);

/* S4 17.81-25.55 payoff: 19 locations, 7 killed, 47 injured */
const K4: Key[] = [{ t: 17.81, pos: [0, 4.4, 11.1], look: [0, 4.4, -6], fov: 60 }, { t: 25.55, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[18.0, 0.1], [21.4, 0.12]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#3a2430" b="#2c1a24" unit={2.6} w={58} d={48} />
  <City />
  <Person p={[-3.3, 0, -1.7]} h={4.2} look={resident} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.6, sweat: 0.8, lookX: 0.5 }} />
  <Person p={[3.3, 0, -1.7]} h={4.2} look={neighbour} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
  <Person p={[0, 0, -2.5]} h={4.4} look={official} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: 0 }} />
  {t < 21.3 ? <B k={pop(t, 18.0)} frame="#e5233a" lines={[{ t: "19 LOCATIONS", s: 104, c: "#ff9a8a" }, { t: "HIT", s: 118, c: "#f5f7fa" }]} /> : null}
  {t >= 21.3 ? <B k={pop(t, 21.4)} frame="#ffd36a" lines={[{ t: "7 KILLED", s: 118, c: "#ffd36a" }, { t: "47 INJURED", s: 104, c: "#f5f7fa" }]} /> : null}
</>);

/* S5 25.55-32.5 Kryvyi Rih apartment */
const K5: Key[] = [{ t: 25.55, pos: [0, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 32.5, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K5} impacts={[[25.8, 0.09], [29.4, 0.1]]} /><Lights warm="#ffd8c4" />
  <Floor kind="tile" a="#38281e" b="#2a1e16" unit={2.6} w={58} d={48} />
  <Apartment />
  <Person p={[-3.3, 0, -1.7]} h={4.2} look={resident} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5, sweat: 0.7, lookX: 0.5 }} />
  <Person p={[3.3, 0, -1.7]} h={4.2} look={neighbour} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.5, sweat: 0.7, lookX: -0.5 }} />
  {t < 29.3 ? <B k={pop(t, 25.8)} frame="#ffb84a" lines={[{ t: "KRYVYI RIH", s: 112, c: "#ffb84a" }, { t: "APARTMENT HIT", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 29.3 ? <B k={pop(t, 29.4)} frame="#e5233a" lines={[{ t: "1 MAN KILLED", s: 96, c: "#ff9a8a" }, { t: "6 INJURED", s: 104, c: "#f5f7fa" }]} /> : null}
</>);

/* S6 32.5-37.63 Izium glide bombs */
const K6: Key[] = [{ t: 32.5, pos: [0, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 37.63, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K6} impacts={[[32.7, 0.1], [35.2, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#2e3424" b="#22281a" unit={2.6} w={58} d={48} />
  <House />
  <Person p={[-3.3, 0, -1.7]} h={4.2} look={resident} f={f} pose={{ mood: "shock", arms: "chest", nerv: 0.6, sweat: 0.8, lookX: 0.5 }} />
  <Person p={[3.3, 0, -1.7]} h={4.2} look={neighbour} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
  {t < 35.1 ? <B k={pop(t, 32.7)} frame="#e5233a" lines={[{ t: "IZIUM HOMES", s: 104, c: "#ff9a8a" }, { t: "GLIDE BOMBS", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 35.1 ? <B k={pop(t, 35.2)} frame="#ffd36a" lines={[{ t: "2 WOMEN KILLED", s: 84, c: "#ffd36a" }, { t: "11 WOUNDED", s: 104, c: "#f5f7fa" }]} /> : null}
</>);

/* S7 37.63-42.27 closing + brand */
const K7: Key[] = [{ t: 37.63, pos: [0, 4.5, 11.5], look: [0, 4.5, -6], fov: 60 }, { t: 42.27, pos: [0, 4.3, 10.1], look: [0, 4.5, -6], fov: 58 }];
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K7} impacts={[[37.8, 0.1]]} /><Lights warm="#cfe0ff" />
  <Floor kind="tile" a="#1c2438" b="#141b2c" unit={2.6} w={60} d={52} />
  <Box p={[0, 5.8, -11]} s={[27, 11.6, 0.4]} color="#101828" line={0} />
  <City /><Drones t={t} />
  <StreetLamp p={[-8.6, 0, -3.6]} /><StreetLamp p={[8.6, 0, -3.6]} />
  <Plant p={[-6.8, 0, -2.6]} /><Plant p={[6.8, 0, -2.6]} />
  <Person p={[-3.3, 0, -1.9]} h={4.2} look={resident} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: 0.5 }} />
  <Person p={[3.3, 0, -1.9]} h={4.2} look={neighbour} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: -0.5 }} />
  {t < 40.9 ? <B k={pop(t, 37.8)} frame="#e5233a" lines={[{ t: "FASTER DRONES", s: 96, c: "#ff9a8a" }, { t: "SHORTER WARNING", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 40.9 ? <group position={[0, 7.3, -5.6]} scale={[pop(t, 41.0) * 0.8, pop(t, 41.0) * 0.8, 1]}><Sign p={[0, 0, 0]} s={[12.6, 2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 4.17, 11.33, 17.81, 25.55, 32.5, 37.63, 42.27];
export const FbV67: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#101828">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101c2e" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#12241e">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#241218" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#241a12">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#1a2012" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#101828" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 17.81 ? "rgba(120,170,255,.05)" : t < 32.5 ? "rgba(255,150,130,.05)" : "rgba(255,210,140,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
