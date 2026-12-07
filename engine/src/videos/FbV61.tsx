// FB REEL #61 — "America Shot Down Its Own F-16."
// FB 10:00 slot, batch 8 Dec 2026. Story: CENTCOM 6 Dec preliminary
// assessment — F-16 down near Hormuz 4 Dec by "incorrect targeting" from
// another US aircraft after Iranian drone/missile threats; pilot ejected,
// unmanned Saronic Corsair drone boat reached him first, helicopters
// recovered him, good condition; Iran conflicting claims; Pentagon retiring
// "friendly fire"; earlier Kuwaiti defences downed 3 US F-15s.
// Verified (Reuters, CNN, WSJ, USA Today, Air & Space Forces).
// Hook-first, payoff (drone boat first) middle. 720x1280 30fps, 1332 frames
// (44.31 s voiceover). Production only.
// CUTS = [0, 3.78, 9.59, 15.03, 23.24, 31.04, 36.19, 40.87, 44.31].
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Building, StreetLamp } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const pilot: Look = { skin: "#e8b98d", body: "#2e4a2e", outfit: "shirt", shirt: "#4a7a4a", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const official: Look = { skin: "#e8b98d", body: "#2a2a3a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };
const sailor: Look = { skin: "#c98f5f", body: "#1e3a5e", outfit: "shirt", shirt: "#2e6a9e", hair: "short", hairColor: "#0c0c12", shoe: "#0c0c12" };
const spokesman: Look = { skin: "#d9a06a", body: "#3a2a1e", outfit: "suit", shirt: "#f5f7fa", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };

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

const Jet = ({ p, rz = 0, flip = 1, color = "#9fb4c8" }: { p: V3; rz?: number; flip?: number; color?: string }) => (
  <group position={p} rotation={[0, 0, rz]} scale={[flip, 1, 1]}>
    <Box p={[0, 0, 0]} s={[3.6, 0.6, 0.7]} color={color} line={1} />
    <group position={[2.15, 0, 0]} rotation={[0, 0, 0.785]}><Box p={[0, 0, 0]} s={[0.85, 0.85, 0.6]} color={color} line={1} /></group>
    <Box p={[0.75, 0.42, 0]} s={[1.1, 0.35, 0.55]} color="#22304e" line={1} />
    <Box p={[-0.35, -0.05, 0]} s={[1.15, 0.14, 3.1]} color="#7a92ac" line={1} />
    <Box p={[-1.75, 0.45, 0]} s={[0.65, 0.95, 0.14]} color="#7a92ac" line={1} />
    <Box p={[-1.75, -0.05, 0]} s={[0.6, 0.12, 1.7]} color="#7a92ac" line={1} />
    <Box p={[0.1, 0.05, 0.38]} s={[0.9, 0.3, 0.08]} color="#e5233a" line={0} />
    <Glow p={[-2.15, 0, 0]} r={0.42} color="#ffb84a" o={0.8} />
  </group>
);
const Boat = ({ p }: { p: V3 }) => (<group position={p}>
  <Box p={[0, 0.55, 0]} s={[4.4, 1.1, 1.9]} color="#e8ecf2" line={1} />
  <Box p={[2.45, 0.45, 0]} s={[0.9, 0.8, 1.5]} color="#c8d2de" line={1} />
  <Box p={[-0.7, 1.55, 0]} s={[1.9, 1.0, 1.5]} color="#2e6a9e" line={1} />
  <Box p={[-0.7, 1.65, 0.78]} s={[1.5, 0.55, 0.08]} color="#8ae8ff" line={0} />
  <Box p={[0.9, 2.15, 0]} s={[0.16, 1.6, 0.16]} color="#3a3a44" line={1} />
  <Glow p={[0.9, 3.05, 0]} r={0.34} color="#2fd46a" o={0.9} />
  <Box p={[-3.1, 0.12, 0]} s={[1.9, 0.18, 1.3]} color="#bfe8ff" line={0} />
</group>);
const Heli = ({ p, f }: { p: V3; f: number }) => (<group position={p}>
  <Box p={[0, 0, 0]} s={[2.5, 1.25, 1.3]} color="#4a5a44" line={1} />
  <Box p={[0.95, 0.15, 0.68]} s={[0.95, 0.7, 0.08]} color="#8ae8ff" line={0} />
  <Box p={[-2.15, 0.2, 0]} s={[2.0, 0.4, 0.4]} color="#3c4a38" line={1} />
  <Box p={[-3.2, 0.55, 0]} s={[0.16, 1.0, 0.5]} color="#3c4a38" line={1} />
  <group position={[0, 0.85, 0]} rotation={[0, (f % 30) / 30 * Math.PI * 2, 0]}>
    <Box p={[0, 0, 0]} s={[5.4, 0.09, 0.42]} color="#22222c" line={0} />
  </group>
  <Box p={[0, -0.95, 0.45]} s={[2.0, 0.14, 0.14]} color="#22222c" line={0} />
  <Box p={[0, -0.95, -0.45]} s={[2.0, 0.14, 0.14]} color="#22222c" line={0} />
</group>);
const Drone = ({ p }: { p: V3 }) => (<group position={p}>
  <Box p={[0, 0, 0]} s={[1.7, 0.4, 0.5]} color="#5a4a3a" line={1} />
  <Box p={[-0.35, 0, 0]} s={[0.7, 0.12, 2.3]} color="#6e5a44" line={1} />
  <Glow p={[0.95, 0, 0]} r={0.3} color="#ff5a4a" o={0.9} />
</group>);
const Sea = () => (<>
  <Floor kind="tile" a="#14608e" b="#0e4a70" unit={2.6} w={60} d={50} />
  {[-7, -2.5, 2.5, 7].map((x) => <Box key={x} p={[x, 0.14, -5.6]} s={[2.6, 0.22, 0.7]} color="#bfe8ff" line={0} />)}
</>);
const City = () => (<>
  <Building p={[-9.4, 0, -12]} s={[4.2, 7.5, 3]} color="#22304e" seed={3} />
  <Building p={[9.4, 0, -12]} s={[4.2, 8.5, 3]} color="#1d2a42" seed={7} />
  <Building p={[0, 0, -14]} s={[6.5, 9.5, 3.5]} color="#26365a" seed={5} />
</>);

/* S1 0-3.78 hook */
const K1: Key[] = [{ t: 0, pos: [0, 4.4, 11.9], look: [0, 4.6, -6], fov: 60 }, { t: 3.78, pos: [0, 4.2, 10.5], look: [0, 4.6, -6], fov: 58 }];
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.3, 0.12], [2.3, 0.1]]} /><Lights warm="#ffe9c4" />
  <Sea />
  <Jet p={[-3.4, 7.6, -6.5]} rz={0.08} />
  <Jet p={[3.5, 6.4 - Math.max(0, t - 0.4) * 0.55, -6.5]} rz={-0.55} flip={-1} />
  <Glow p={[2.2, 6.9, -6.2]} r={1.15} color="#ffb84a" o={0.75} />
  <Person p={[-3.3, 0, -1.7]} h={4.4} look={pilot} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.6, sweat: 0.8, lookX: 0.5 }} />
  <Person p={[3.3, 0, -1.7]} h={4.2} look={official} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
  {t < 2.2 ? <B k={pop(t, 0.1)} frame="#e5233a" lines={[{ t: "AMERICA SHOT DOWN", s: 84, c: "#ff9a8a" }, { t: "ITS OWN F-16", s: 118, c: "#f5f7fa" }]} /> : null}
  {t >= 2.2 ? <B k={pop(t, 2.3)} frame="#8ae8ff" lines={[{ t: "RESCUE BOAT", s: 104, c: "#8ae8ff" }, { t: "HAD NO CREW", s: 104, c: "#f5f7fa" }]} /> : null}
</>);

/* S2 3.78-9.59 Dec 4 Hormuz, incorrect targeting */
const K2: Key[] = [{ t: 3.78, pos: [-1.2, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 9.59, pos: [-0.4, 4.2, 9.9], look: [0, 4.4, -6], fov: 58 }];
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K2} impacts={[[4.0, 0.09], [7.0, 0.11]]} /><Lights warm="#cfe8ff" />
  <Sea />
  <Box p={[-8.6, 1.4, -9.5]} s={[5.5, 2.8, 2.5]} color="#8a6a48" line={1} />
  <Box p={[8.6, 1.4, -9.5]} s={[5.5, 2.8, 2.5]} color="#7a5c3e" line={1} />
  <Jet p={[-3.2 + (t - 3.78) * 0.35, 7.7, -6.5]} rz={0.05} />
  <Jet p={[3.6, 6.7 - Math.max(0, t - 7.1) * 0.8, -6.5]} rz={t > 7.1 ? -0.6 : 0} flip={-1} />
  {t > 7.1 ? <Glow p={[2.4, 6.9, -6.2]} r={1.2} color="#ffb84a" o={0.8} /> : null}
  <Person p={[-3.3, 0, -1.7]} h={4.4} look={pilot} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.6], lookX: 0.5 }} />
  <Person p={[3.3, 0, -1.7]} h={4.2} look={sailor} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
  {t < 6.8 ? <B k={pop(t, 4.0)} frame="#ffb84a" lines={[{ t: "DEC 4 - HORMUZ", s: 100, c: "#ffb84a" }, { t: "US JET vs US JET", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 6.8 ? <B k={pop(t, 7.0)} frame="#e5233a" lines={[{ t: "INCORRECTLY", s: 104, c: "#ff9a8a" }, { t: "TARGETED", s: 118, c: "#f5f7fa" }]} /> : null}
</>);

/* S3 9.59-15.03 CENTCOM, Iranian drones/missiles */
const K3: Key[] = [{ t: 9.59, pos: [0, 4.4, 11.1], look: [0, 4.4, -6], fov: 60 }, { t: 15.03, pos: [0, 4.2, 10.0], look: [0, 4.4, -6], fov: 58 }];
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[9.8, 0.09], [11.4, 0.1], [13.2, 0.09]]} /><Lights warm="#ffe9c4" />
  <Sea />
  <Drone p={[-4.2 + (t - 9.59) * 0.5, 7.9, -6.8]} />
  <Drone p={[4.4 - (t - 9.59) * 0.4, 8.5, -7.4]} />
  <group position={[1.6, 5.9 + Math.sin(t * 2.2) * 0.25, -6.6]} rotation={[0, 0, -0.5]}>
    <Box p={[0, 0, 0]} s={[2.3, 0.42, 0.42]} color="#d8dde6" line={1} />
    <Box p={[1.35, 0, 0]} s={[0.55, 0.55, 0.4]} color="#e5233a" line={1} />
    <Glow p={[-1.45, 0, 0]} r={0.5} color="#ffb84a" o={0.85} />
  </group>
  <Boat p={[-3.6, 0.15, -4.6]} />
  <Person p={[3.3, 0, -1.7]} h={4.4} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.6], lookX: -0.5 }} />
  <Person p={[-0.4, 0, -1.7]} h={4.2} look={sailor} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5, sweat: 0.7, lookX: 0.5 }} />
  {t < 12.4 ? <B k={pop(t, 9.8)} frame="#ffb84a" lines={[{ t: "CENTCOM:", s: 104, c: "#ffb84a" }, { t: "IRANIAN DRONES", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 12.4 ? <B k={pop(t, 12.6)} frame="#e5233a" lines={[{ t: "MISSILES THREATENED", s: 76, c: "#ff9a8a" }, { t: "SHIPPING + US FORCES", s: 76, c: "#f5f7fa" }]} /> : null}
</>);

/* S4 15.03-23.24 pilot ejected, drone boat first (payoff) */
const K4: Key[] = [{ t: 15.03, pos: [0, 4.4, 11.1], look: [0, 4.4, -6], fov: 60 }, { t: 23.24, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S4 = ({ t, f }: Ctx) => {
  const boatX = lerp(-6.4, -1.4, clamp((t - 17.6) / 2.8));
  const heliX = lerp(7.5, 3.4, clamp((t - 21.2) / 1.8));
  return (<>
    <Cam t={t} keys={K4} impacts={[[15.4, 0.1], [17.7, 0.1], [20.4, 0.12]]} /><Lights warm="#ffe9c4" />
    <Sea />
    {t < 17.4 ? <Jet p={[5.0, 8.2 - Math.max(0, t - 15.03) * 0.5, -7.2]} rz={-0.7} flip={-1} /> : null}
    <group position={[1.9, 6.3 - clamp((t - 15.4) / 2.2) * 2.6, -5.4]}>
      <Box p={[0, 0.85, 0]} s={[2.5, 0.35, 1.1]} color="#ff8a3a" line={1} />
      <Box p={[-0.95, 0.25, 0]} s={[0.09, 1.1, 0.09]} color="#f5f7fa" line={0} />
      <Box p={[0.95, 0.25, 0]} s={[0.09, 1.1, 0.09]} color="#f5f7fa" line={0} />
    </group>
    <Person p={[1.9, 0.1, -4.4]} h={4.0} look={pilot} f={f} pose={{ mood: t < 20.4 ? "shock" : "grin", arms: "point", armK: 0.95, armR: [0.95, 0.7], nerv: 0.4, sweat: 0.7, lookX: -0.5 }} />
    <Boat p={[boatX, 0.15, -4.2]} />
    {t > 21.0 ? <Heli p={[heliX, 7.6, -6.4]} f={f} /> : null}
    <Person p={[-3.6, 0, -1.5]} h={4.2} look={sailor} f={f} pose={{ mood: "shock", arms: "chest", nerv: 0.5, sweat: 0.7, lookX: 0.5 }} />
    {t < 17.5 ? <B k={pop(t, 15.3)} frame="#ffb84a" lines={[{ t: "PILOT EJECTED", s: 104, c: "#ffb84a" }, { t: "INTO THE SEA", s: 104, c: "#f5f7fa" }]} /> : null}
    {t >= 17.5 && t < 20.3 ? <B k={pop(t, 17.8)} frame="#8ae8ff" lines={[{ t: "UNMANNED CORSAIR", s: 88, c: "#8ae8ff" }, { t: "DRONE BOAT", s: 110, c: "#f5f7fa" }]} /> : null}
    {t >= 20.3 ? <B k={pop(t, 20.5)} frame="#2fd46a" lines={[{ t: "REACHED HIM", s: 104, c: "#8ae8a8" }, { t: "FIRST", s: 128, c: "#f5f7fa" }]} /> : null}
  </>);
};

/* S5 23.24-31.04 survived + Iran conflicting */
const K5: Key[] = [{ t: 23.24, pos: [0, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 31.04, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K5} impacts={[[23.4, 0.09], [25.0, 0.1], [28.7, 0.1]]} /><Lights warm="#d8ffd8" />
  <Sea /><Glow p={[0, 6.5, -9]} r={4.0} color="#2fd46a" o={0.3} />
  <Boat p={[-3.4, 0.15, -4.4]} />
  <Heli p={[3.7, 7.0, -6.6]} f={f} />
  <Person p={[-3.3, 0, -1.7]} h={4.4} look={pilot} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [0.9, 0.7], lookX: 0.5 }} />
  <Person p={[3.3, 0, -1.7]} h={4.2} look={spokesman} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: -0.5 }} />
  {t < 24.6 ? <B k={pop(t, 23.4)} frame="#2fd46a" lines={[{ t: "SURVIVED", s: 118, c: "#8ae8a8" }, { t: "GOOD CONDITION", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 24.6 && t < 28.5 ? <B k={pop(t, 24.9)} frame="#ffb84a" lines={[{ t: "IRAN: 2 STORIES", s: 96, c: "#ffb84a" }, { t: "CONFLICTING CLAIMS", s: 80, c: "#f5f7fa" }]} /> : null}
  {t >= 28.5 ? <B k={pop(t, 28.8)} frame="#e5233a" lines={[{ t: "THEN: 'WE DID IT'", s: 92, c: "#ff9a8a" }, { t: "OUR AIR DEFENSES", s: 88, c: "#f5f7fa" }]} /> : null}
</>);

/* S6 31.04-36.19 retire friendly fire */
const K6: Key[] = [{ t: 31.04, pos: [0, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 36.19, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K6} impacts={[[31.3, 0.09], [33.3, 0.1], [35.0, 0.1]]} /><Lights warm="#ffd8e8" />
  <Floor kind="tile" a="#2a3a6e" b="#202c54" unit={2.6} w={58} d={48} />
  <City />
  <Person p={[0, 0, -2.3]} h={4.4} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.95, armR: [0.95, 0.5], lookX: 0 }} />
  <Person p={[-3.3, 0, -1.7]} h={4.2} look={pilot} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: 0.5 }} />
  <Person p={[3.3, 0, -1.7]} h={4.2} look={sailor} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.4, lookX: -0.5 }} />
  {t < 33.1 ? <B k={pop(t, 31.3)} frame="#ffb84a" lines={[{ t: "WASHINGTON SAYS", s: 92, c: "#ffb84a" }, { t: "RETIRE THE WORDS", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 33.1 && t < 34.3 ? <B k={pop(t, 33.3)} frame="#ff5a9a" lines={[{ t: "'FRIENDLY FIRE'", s: 96, c: "#ff9ac4" }, { t: "RETIRED", s: 118, c: "#f5f7fa" }]} /> : null}
  {t >= 34.3 ? <B k={pop(t, 34.9)} frame="#8ae8ff" lines={[{ t: "NOW CALLED", s: 92, c: "#8ae8ff" }, { t: "INCORRECT TARGETING", s: 72, c: "#f5f7fa" }]} /> : null}
</>);

/* S7 36.19-40.87 Kuwaiti 3 F-15s */
const K7: Key[] = [{ t: 36.19, pos: [0, 4.4, 11.1], look: [0, 4.4, -6], fov: 60 }, { t: 40.87, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K7} impacts={[[36.4, 0.09], [38.9, 0.12]]} /><Lights warm="#cfe8ff" />
  <Sea />
  <Jet p={[-4.6, 7.4 - Math.max(0, t - 38.8) * 0.9, -6.8]} rz={-0.6} />
  <Jet p={[0, 8.4 - Math.max(0, t - 39.0) * 0.9, -7.4]} rz={-0.5} flip={-1} />
  <Jet p={[4.6, 7.4 - Math.max(0, t - 39.2) * 0.9, -6.8]} rz={-0.65} />
  {t > 38.8 ? <Glow p={[0, 7.6, -6.4]} r={1.4} color="#ffb84a" o={0.7} /> : null}
  <Person p={[-3.3, 0, -1.7]} h={4.2} look={sailor} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.6, sweat: 0.8, lookX: 0.5 }} />
  <Person p={[3.3, 0, -1.7]} h={4.2} look={official} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
  {t < 38.7 ? <B k={pop(t, 36.4)} frame="#ffb84a" lines={[{ t: "EARLIER IN", s: 96, c: "#ffb84a" }, { t: "THIS WAR", s: 110, c: "#f5f7fa" }]} /> : null}
  {t >= 38.7 ? <B k={pop(t, 38.9)} frame="#e5233a" lines={[{ t: "KUWAIT DOWNED", s: 92, c: "#ff9a8a" }, { t: "3 US F-15s", s: 118, c: "#f5f7fa" }]} /> : null}
</>);

/* S8 40.87-44.31 four jets + brand */
const K8: Key[] = [{ t: 40.87, pos: [0, 4.5, 11.5], look: [0, 4.5, -6], fov: 60 }, { t: 44.31, pos: [0, 4.3, 10.1], look: [0, 4.5, -6], fov: 58 }];
const S8 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K8} impacts={[[41.0, 0.11], [42.0, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#3a2a3e" b="#2c2030" unit={2.6} w={60} d={52} />
  <Box p={[0, 5.8, -11]} s={[27, 11.6, 0.4]} color="#1a1226" line={0} />
  <City />
{t < 42.7 ? <><Jet p={[-4.8, 6.2, -7.6]} rz={-0.45} /><Jet p={[-1.6, 7.0, -8.2]} rz={-0.45} flip={-1} /><Jet p={[1.6, 7.0, -8.2]} rz={-0.45} /><Jet p={[4.8, 6.2, -7.6]} rz={-0.45} flip={-1} /></> : null}
  <StreetLamp p={[-8.6, 0, -3.6]} /><StreetLamp p={[8.6, 0, -3.6]} />
  <Plant p={[-6.8, 0, -2.6]} /><Plant p={[6.8, 0, -2.6]} />
  <Person p={[-3.3, 0, -1.9]} h={4.2} look={pilot} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: 0.5 }} />
  <Person p={[3.3, 0, -1.9]} h={4.2} look={official} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: -0.5 }} />
  {t < 42.7 ? <B k={pop(t, 41.0)} frame="#e5233a" lines={[{ t: "FOUR JETS.", s: 118, c: "#ff9a8a" }, { t: "ALL BY FRIENDS.", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 42.7 ? <group position={[0, 7.7, -5.2]} scale={[pop(t, 42.85), pop(t, 42.85), 1]}><Sign p={[0, 0, 0]} s={[12.6, 2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 3.78, 9.59, 15.03, 23.24, 31.04, 36.19, 40.87, 44.31];
export const FbV61: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0e2e4a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#10283e" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#2c2014">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0e344e" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0e2e22">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#16224a" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#14263e">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#1e1426" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 3.78 ? "rgba(255,90,90,.06)" : t < 9.59 ? "rgba(120,190,255,.05)" : t < 15.03 ? "rgba(255,180,110,.06)" : t < 23.24 ? "rgba(120,220,255,.05)" : t < 31.04 ? "rgba(140,255,180,.05)" : t < 36.19 ? "rgba(255,150,200,.05)" : t < 40.87 ? "rgba(120,190,255,.05)" : "rgba(255,150,130,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
