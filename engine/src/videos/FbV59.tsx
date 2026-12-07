// FB REEL #59 — "26 Dead. The Driver Drove Away."
// FB 06:00 slot, batch 8 Dec 2026. Story: Jikeng Tunnel, Fujian, around
// midnight 5-6 Dec 2026: semi-trailer tyres caught fire ~600 m from exit,
// igniting plastic goods/woven bags; state media say driver detached cab
// and left burning trailer blocking a long-distance bus; all 26 dead were
// bus passengers (22 at scene, 4 in hospital), 10 injured, 58 vehicles
// trapped; survivors said crew fled without opening doors in time; five
// detained incl both drivers; State Council supervises probe.
// Verified 8 Dec 2026 (AP; Xinhua/CCTV) — gate passed. Conduct framed as
// reported, no graphic detail, no victims depicted. Hook-first, payoff
// (all 26 were bus passengers) middle. 9:16 720x1280 30fps, 1390 frames.
// CUTS = [0, 2.78, 11.39, 17.42, 24.04, 28.18, 33.49, 38.60, 46.24].
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, StreetLamp } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const driver: Look = { skin: "#d9a06a", body: "#8c5a2e", outfit: "shirt", shirt: "#e8a33d", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const survivor: Look = { skin: "#e8b98d", body: "#2e6a8c", outfit: "shirt", shirt: "#4aa8d8", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const official: Look = { skin: "#e8b98d", body: "#2a2a3a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };
const crew: Look = { skin: "#c98f5f", body: "#1e4a6e", outfit: "shirt", shirt: "#2e7ab8", hair: "short", hairColor: "#0c0c12", shoe: "#0c0c12" };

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
const B = ({ k, frame, lines, y = 10.65 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));

/* tunnel mouth backdrop: dark arch, side walls, road markings, ceiling lights */
const Tunnel = ({ smoke = false }: { smoke?: boolean }) => (<>
  <Box p={[0, 6.4, -12.4]} s={[28, 12.8, 0.4]} color="#141a26" line={0} />
  <Box p={[0, 4.6, -11.6]} s={[13.5, 9.2, 0.4]} color="#05070c" line={1} />
  <Box p={[-7.6, 4.6, -11.4]} s={[1.6, 9.2, 0.5]} color="#3d4a63" line={1} />
  <Box p={[7.6, 4.6, -11.4]} s={[1.6, 9.2, 0.5]} color="#3d4a63" line={1} />
  <Box p={[0, 9.5, -11.4]} s={[16.8, 1.3, 0.5]} color="#3d4a63" line={1} />
  {[-4.8, 0, 4.8].map((x) => <Glow key={x} p={[x, 8.4, -11.0]} r={0.85} color="#ffe9a8" o={0.75} />)}
  {smoke ? <><Glow p={[-2.6, 6.8, -10.6]} r={2.6} color="#8a93a6" o={0.4} /><Glow p={[2.8, 7.6, -10.6]} r={3.0} color="#6e7688" o={0.38} /></> : null}
</>);
const Wheel = ({ p }: { p: V3 }) => <Box p={p} s={[0.95, 0.95, 0.35]} color="#0c0c12" line={1} />;
const Trailer = ({ x = 0, z = -6.4, fire = false }: { x?: number; z?: number; fire?: boolean }) => (<group position={[x, 0, z]}>
  <Box p={[0, 3.1, 0]} s={[7.0, 3.6, 2.0]} color="#c8cfd8" line={1} />
  <Box p={[0, 4.35, 1.04]} s={[6.4, 0.65, 0.1]} color="#e8a33d" line={0} />
  <Box p={[0, 1.85, 1.04]} s={[6.4, 0.4, 0.1]} color="#5e6a7a" line={0} />
  <Box p={[0, 3.15, 1.03]} s={[6.2, 1.7, 0.08]} color="#aeb9c6" line={0} />
  <Wheel p={[-2.9, 0.55, 1.0]} /><Wheel p={[-1.7, 0.55, 1.0]} /><Wheel p={[3.1, 0.55, 1.0]} />
  {fire ? (<>
    <Glow p={[-2.4, 1.4, 1.5]} r={2.2} color="#ff7a2e" o={0.8} />
    <Glow p={[-0.8, 2.4, 1.5]} r={1.7} color="#ffb84a" o={0.8} />
    <group position={[-2.5, 1.15, 1.35]} rotation={[0, 0, 0.7]}><Box p={[0, 0, 0]} s={[0.85, 1.7, 0.5]} color="#ff5a1e" line={0} /></group>
    <group position={[-1.5, 1.45, 1.35]} rotation={[0, 0, -0.55]}><Box p={[0, 0, 0]} s={[0.7, 1.5, 0.5]} color="#ffd36a" line={0} /></group>
    <group position={[-3.2, 0.95, 1.35]} rotation={[0, 0, -0.4]}><Box p={[0, 0, 0]} s={[0.6, 1.2, 0.5]} color="#ff8a2e" line={0} /></group>
  </>) : null}
</group>);
const Cab = ({ x = 0, z = -6.2 }: { x?: number; z?: number }) => (<group position={[x, 0, z]}>
  <Box p={[0, 2.2, 0]} s={[2.6, 3.2, 2.0]} color="#b03a2e" line={1} />
  <Box p={[0, 3.1, 1.04]} s={[2.1, 1.25, 0.1]} color="#bfe8ff" line={0} />
  <Wheel p={[-0.8, 0.55, 1.0]} /><Wheel p={[0.85, 0.55, 1.0]} />
</group>);
const Bus = ({ x = 0, z = -6.6 }: { x?: number; z?: number }) => (<group position={[x, 0, z]}>
  <Box p={[0, 2.9, 0]} s={[8.6, 4.0, 2.1]} color="#2e7ab8" line={1} />
  <Box p={[0, 1.75, 1.1]} s={[8.2, 0.55, 0.1]} color="#ffd36a" line={0} />
  {[-3.2, -1.7, -0.2, 1.3, 2.8].map((wx) => <Box key={wx} p={[wx, 3.7, 1.1]} s={[1.15, 1.35, 0.1]} color="#d8f2ff" line={0} />)}
  <Box p={[3.85, 2.2, 1.1]} s={[0.85, 2.9, 0.1]} color="#174a73" line={1} />
  <Wheel p={[-3.1, 0.6, 1.05]} /><Wheel p={[3.0, 0.6, 1.05]} />
</group>);

/* S1 0-2.78 hook */
const K1: Key[] = [{ t: 0, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 60 }, { t: 2.78, pos: [0, 4.2, 11.2], look: [0, 4.6, -6], fov: 58 }];
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.3, 0.12]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#2c3038" b="#21242c" unit={2.6} w={56} d={46} />
  <Tunnel smoke />
  <Bus x={-1.6} z={-7.2} />
  <Person p={[-2.75, 0, -1.7]} h={4.3} look={survivor} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.6, sweat: 0.8, lookX: 0.5 }} />
  <Person p={[2.75, 0, -1.7]} h={4.3} look={driver} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
  <B k={pop(t, 0.1)} frame="#e5233a" lines={[{ t: "26 DEAD", s: 140, c: "#ff9a8a" }, { t: "DRIVER DROVE AWAY", s: 86, c: "#f5f7fa" }]} />
</>);

/* S2 2.78-11.39 tunnel fire 600m from exit */
const K2: Key[] = [{ t: 2.78, pos: [-0.8, 4.4, 12.2], look: [0, 4.4, -6], fov: 60 }, { t: 11.39, pos: [-0.3, 4.2, 11.0], look: [0, 4.4, -6], fov: 58 }];
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K2} impacts={[[3.0, 0.09], [5.6, 0.1], [8.6, 0.09]]} /><Lights warm="#ffd8b0" />
  <Floor kind="tile" a="#2c3038" b="#21242c" unit={2.6} w={58} d={48} />
  <Tunnel smoke />
  <Trailer x={-0.6} fire />
  <Person p={[-2.75, 0, -1.7]} h={4.3} look={survivor} f={f} pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [0.9, 0.6], nerv: 0.6, sweat: 0.8, lookX: 0.5 }} />
  <Person p={[2.75, 0, -1.7]} h={4.3} look={driver} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
  {t < 5.5 ? <B k={pop(t, 3.0)} frame="#ffb84a" lines={[{ t: "JIKENG TUNNEL", s: 96, c: "#ffb84a" }, { t: "FUJIAN - MIDNIGHT", s: 80, c: "#f5f7fa" }]} /> : null}
  {t >= 5.5 && t < 8.5 ? <B k={pop(t, 5.6)} frame="#e5233a" lines={[{ t: "TYRES ON FIRE", s: 104, c: "#ff9a8a" }, { t: "600M FROM THE EXIT", s: 76, c: "#f5f7fa" }]} /> : null}
  {t >= 8.5 ? <B k={pop(t, 8.6)} frame="#ffb84a" lines={[{ t: "PLASTIC GOODS", s: 92, c: "#ffb84a" }, { t: "CAUGHT FIRE", s: 104, c: "#f5f7fa" }]} /> : null}
</>);

/* S3 11.39-17.42 detached cab, left trailer blocking bus */
const K3: Key[] = [{ t: 11.39, pos: [0, 4.4, 12.2], look: [0, 4.4, -6], fov: 60 }, { t: 17.42, pos: [0, 4.2, 11.0], look: [0, 4.4, -6], fov: 58 }];
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[11.6, 0.09], [14.6, 0.1]]} /><Lights warm="#ffd8b0" />
  <Floor kind="tile" a="#2c3038" b="#21242c" unit={2.6} w={58} d={48} />
  <Tunnel smoke />
  <Trailer x={-2.2} z={-7.0} fire />
  <Cab x={4.6} z={-5.6} />
  <Person p={[-2.75, 0, -1.7]} h={4.3} look={survivor} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.6, sweat: 0.9, lookX: 0.5 }} />
  <Person p={[2.75, 0, -1.7]} h={4.3} look={driver} f={f} pose={{ mood: "gulp", arms: "down", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
  {t < 14.5 ? <B k={pop(t, 11.6)} frame="#ffb84a" lines={[{ t: "STATE MEDIA SAY:", s: 80, c: "#ffb84a" }, { t: "HE DETACHED THE CAB", s: 78, c: "#f5f7fa" }]} /> : null}
  {t >= 14.5 ? <B k={pop(t, 14.6)} frame="#e5233a" lines={[{ t: "AND LEFT IT", s: 104, c: "#ff9a8a" }, { t: "BLOCKING THE BUS", s: 88, c: "#f5f7fa" }]} /> : null}
</>);

/* S4 17.42-24.04 payoff: all 26 bus passengers */
const K4: Key[] = [{ t: 17.42, pos: [0, 4.4, 12.2], look: [0, 4.4, -6], fov: 60 }, { t: 24.04, pos: [0, 4.2, 10.9], look: [0, 4.4, -6], fov: 58 }];
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[17.6, 0.1], [20.4, 0.12], [22.6, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#24304a" b="#1a2438" unit={2.6} w={58} d={48} />
  <Tunnel smoke />
  <Bus x={0} z={-7.2} />
  <Person p={[-2.75, 0, -1.7]} h={4.3} look={survivor} f={f} pose={{ mood: "shock", arms: "chest", nerv: 0.6, sweat: 0.8, lookX: 0.5 }} />
  <Person p={[2.75, 0, -1.7]} h={4.3} look={official} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: -0.5 }} />
  {t < 20.3 ? <B k={pop(t, 17.6)} frame="#ffd36a" lines={[{ t: "THE DEVASTATING", s: 84, c: "#ffd36a" }, { t: "PART:", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 20.3 && t < 22.5 ? <B k={pop(t, 20.4)} frame="#e5233a" lines={[{ t: "ALL 26 WERE", s: 104, c: "#ff9a8a" }, { t: "BUS PASSENGERS", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 22.5 ? <B k={pop(t, 22.6)} frame="#e5233a" lines={[{ t: "22 AT THE SCENE", s: 88, c: "#ff9a8a" }, { t: "4 IN HOSPITAL", s: 92, c: "#f5f7fa" }]} /> : null}
</>);

/* S5 24.04-28.18 ten injured, 58 vehicles */
const K5: Key[] = [{ t: 24.04, pos: [0, 4.4, 12.2], look: [0, 4.4, -6], fov: 60 }, { t: 28.18, pos: [0, 4.2, 10.9], look: [0, 4.4, -6], fov: 58 }];
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K5} impacts={[[24.2, 0.09], [26.1, 0.1]]} /><Lights warm="#d8e8ff" />
  <Floor kind="tile" a="#2c3038" b="#21242c" unit={2.6} w={58} d={48} />
  <Tunnel smoke />
  <Bus x={-2.6} z={-7.4} /><Cab x={4.4} z={-6.8} />
  <Person p={[-2.75, 0, -1.7]} h={4.3} look={survivor} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5, sweat: 0.7, lookX: 0.5 }} />
  <Person p={[2.75, 0, -1.7]} h={4.3} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: -0.5 }} />
  {t < 26.0 ? <B k={pop(t, 24.2)} frame="#ffb84a" lines={[{ t: "10 MORE", s: 116, c: "#ffb84a" }, { t: "INJURED", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 26.0 ? <B k={pop(t, 26.1)} frame="#e5233a" lines={[{ t: "58 VEHICLES", s: 104, c: "#ff9a8a" }, { t: "TRAPPED IN SMOKE", s: 84, c: "#f5f7fa" }]} /> : null}
</>);

/* S6 28.18-33.49 2.4 km tunnel, seconds and doors */
const K6: Key[] = [{ t: 28.18, pos: [0, 4.4, 12.2], look: [0, 4.4, -6], fov: 60 }, { t: 33.49, pos: [0, 4.2, 10.9], look: [0, 4.4, -6], fov: 58 }];
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K6} impacts={[[28.4, 0.1], [31.1, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#2c3038" b="#21242c" unit={2.6} w={58} d={48} />
  <Tunnel />
  <Bus x={0} z={-7.2} />
  <Person p={[-2.75, 0, -1.7]} h={4.3} look={survivor} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.5], nerv: 0.5, lookX: 0.5 }} />
  <Person p={[2.75, 0, -1.7]} h={4.3} look={crew} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.5, sweat: 0.7, lookX: -0.5 }} />
  {t < 31.0 ? <B k={pop(t, 28.4)} frame="#8ae8ff" lines={[{ t: "2.4 KM OF TUNNEL", s: 88, c: "#8ae8ff" }, { t: "ESCAPE = SECONDS", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 31.0 ? <B k={pop(t, 31.1)} frame="#ffd36a" lines={[{ t: "AND CLEAR", s: 104, c: "#ffd36a" }, { t: "DOORS", s: 116, c: "#f5f7fa" }]} /> : null}
</>);

/* S7 33.49-38.60 survivors: crew fled, doors not opened in time */
const K7: Key[] = [{ t: 33.49, pos: [0, 4.4, 12.2], look: [0, 4.4, -6], fov: 60 }, { t: 38.6, pos: [0, 4.2, 10.9], look: [0, 4.4, -6], fov: 58 }];
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K7} impacts={[[33.7, 0.09], [36.6, 0.1]]} /><Lights warm="#ffd8e8" />
  <Floor kind="tile" a="#382838" b="#2a1e2c" unit={2.6} w={58} d={48} />
  <Tunnel smoke />
  <Bus x={0} z={-7.2} />
  <Person p={[-2.75, 0, -1.7]} h={4.3} look={survivor} f={f} pose={{ mood: "shock", arms: "point", armK: 0.95, armR: [0.95, 0.5], nerv: 0.6, sweat: 0.8, lookX: 0.5 }} />
  <Person p={[2.75, 0, -1.7]} h={4.3} look={crew} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.6, sweat: 0.9, lookX: -0.5 }} />
  {t < 36.5 ? <B k={pop(t, 33.7)} frame="#ff9ac4" lines={[{ t: "SURVIVORS SAID:", s: 84, c: "#ff9ac4" }, { t: "THE CREW FLED", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 36.5 ? <B k={pop(t, 36.6)} frame="#e5233a" lines={[{ t: "DOORS NOT OPENED", s: 80, c: "#ff9a8a" }, { t: "IN TIME", s: 116, c: "#f5f7fa" }]} /> : null}
</>);

/* S8 38.60-46.24 five detained, State Council probe, brand */
const K8: Key[] = [{ t: 38.6, pos: [0, 4.5, 12.4], look: [0, 4.5, -6], fov: 60 }, { t: 46.24, pos: [0, 4.3, 11.2], look: [0, 4.5, -6], fov: 58 }];
const S8 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K8} impacts={[[38.8, 0.1], [42.1, 0.1]]} /><Lights warm="#cfe8ff" />
  <Floor kind="tile" a="#24304a" b="#1a2438" unit={2.6} w={60} d={52} />
  <Tunnel />
  <StreetLamp p={[-8.6, 0, -3.6]} /><StreetLamp p={[8.6, 0, -3.6]} />
  <Plant p={[-6.8, 0, -2.6]} /><Plant p={[6.8, 0, -2.6]} />
  <Person p={[0, 0, -2.3]} h={4.4} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.95, armR: [0.95, 0.5], lookX: 0 }} />
  <Person p={[-2.75, 0, -1.9]} h={4.2} look={driver} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.5, sweat: 0.8, lookX: 0.5 }} />
  <Person p={[2.75, 0, -1.9]} h={4.2} look={crew} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.5, sweat: 0.8, lookX: -0.5 }} />
  {t < 42.0 ? <B k={pop(t, 38.8)} frame="#8ae8ff" lines={[{ t: "5 DETAINED", s: 116, c: "#8ae8ff" }, { t: "BOTH DRIVERS INCLUDED", s: 68, c: "#f5f7fa" }]} /> : null}
  {t >= 42.0 && t < 44.7 ? <B k={pop(t, 42.1)} frame="#ffd36a" lines={[{ t: "STATE COUNCIL", s: 96, c: "#ffd36a" }, { t: "SUPERVISES THE PROBE", s: 72, c: "#f5f7fa" }]} /> : null}
  {t >= 44.7 ? <group position={[0, 7.7, -5.2]} scale={[pop(t, 44.85), pop(t, 44.85), 1]}><Sign p={[0, 0, 0]} s={[12.6, 2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 2.78, 11.39, 17.42, 24.04, 28.18, 33.49, 38.6, 46.24];
export const FbV59: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#141a26">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1c1410" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1c1410">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#141e33" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#141a26">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#141a26" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#241826">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#141e33" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 2.78 ? "rgba(255,90,90,.06)" : t < 11.39 ? "rgba(255,150,80,.06)" : t < 17.42 ? "rgba(255,150,80,.06)" : t < 24.04 ? "rgba(255,210,110,.06)" : t < 28.18 ? "rgba(120,190,255,.05)" : t < 33.49 ? "rgba(255,210,110,.05)" : t < 38.6 ? "rgba(255,150,200,.05)" : "rgba(120,190,255,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
