// FB REEL #34 — "26 Dead in a Tunnel. One Tyre Started It."
// FB 04:00 slot, premake 6 Dec 2026. Story: late Fri 4 Dec 2026, a
// semi-trailer truck's tyre caught fire inside the Jikeng Tunnel, Fuding,
// Fujian, on the Shenyang-Haikou Expressway, ~600 m from the exit; the
// cargo (woven bags and plastic goods) ignited, thick smoke trapped the
// vehicles behind it. 26 dead (22 found at the scene, 4 more died in
// hospital), 10 injured; most of the dead were passengers on a bus stuck
// behind the truck. The driver detached the cab and drove away; police
// have detained five people including the driver; China's State Council
// Work Safety Committee is supervising the investigation.
// Verified 6 Dec 2026 (Reuters via SRN News 5 Dec; Xinhua 5 Dec; PEOPLE
// 5 Dec — all agree on 26 / 22+4 / 10 injured / tyre ~600 m from exit /
// woven bags + plastic goods / driver detached cab / 5 detained / State
// Council supervision). Tunnel length and "58 vehicles trapped" were NOT
// in the verified sources, so the script does not use them.
// 9:16 720x1280 30fps, 1274 frames (42.37 s voiceover). Production only — parent releases.
// CUTS = [0, 1.45, 10.41, 16.82, 20.31, 25.42, 30.28, 36.69, 39.13, 42.37].
// S1 hook 26 DEAD / ONE TYRE / S2 tyre fire, 600 m from exit / S3 cargo
// ignites, thick smoke / S4 bus stuck behind / S5 toll 22 + 4 + 10 /
// S6 driver unhooks cab, drives away (payoff, middle) / S7 five detained,
// safety committee / S8 one tyre, 26 lives / S9 closing question + brand.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane, BrickWall } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Building } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const reporter: Look = { skin: "#d9a06a", body: "#2a5e8f", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const woman: Look = { skin: "#c98f5f", body: "#7a2a4a", outfit: "shirt", shirt: "#ffd36a", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const driver: Look = { skin: "#e8b98d", body: "#3a3a3a", outfit: "shirt", shirt: "#e8e0c8", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const officer: Look = { skin: "#f2c894", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const official: Look = { skin: "#c98f5f", body: "#3a3a4a", outfit: "blazer", hair: "grey", hairColor: "#f0f0f0", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV33/FbV32) ---------- */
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

/* ---------- shared props (same as FbV33) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);

/* ---------- the truck: cab + trailer + wheels (reused in S2/S3/S4/S6) ---------- */
const Truck: React.FC<{ x: number; cabX?: number }> = ({ x, cabX }) => (
  <group>
    {/* trailer */}
    <Box p={[x + 2.2, 2.6, -7.8]} s={[5.6, 3.4, 2.2]} color="#8a3b2a" line={2} />
    <Box p={[x + 2.2, 4.35, -7.8]} s={[5.6, 0.35, 2.2]} color="#5e2d0e" line={1} />
    {/* cab (detaches in S6: cabX moves it right) */}
    <Box p={[(cabX ?? x - 1.6), 2.1, -7.8]} s={[1.9, 2.4, 2.1]} color="#2a5e8f" line={2} />
    <Box p={[(cabX ?? x - 1.6), 2.9, -6.75]} s={[1.5, 0.9, 0.15]} color="#8ae8ff" line={1} />
    <Box p={[x + 1.4, 0.45, -7.8]} s={[8.4, 0.5, 2.0]} color="#22222c" line={1} />
    {[x - 2.4, x + 0.6, x + 3.6].map((wx, i) => (
      <Cyl key={i} p={[wx, 0.45, -6.7]} rt={0.5} rb={0.5} h={0.3} color="#101016" line={1} />
    ))}
  </group>
);

/* =================== S1 0 – 1.45  hook: 26 dead, one tyre =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 1.45, pos: [0, 4.2, 16.6], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.55, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#1c1410" b="#140e0a" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241a12" line={0} />
    {/* tunnel mouth at night, fire glow spilling out (glow/buildings sit in
        front of the back wall so they are not occluded) */}
    <Box p={[-9.5, 0, -9.8]} s={[4.0, 9.0, 3]} color="#1d1d30" seed={4} />
    <Box p={[9.5, 0, -9.8]} s={[4.0, 9.0, 3]} color="#1d1d30" seed={9} />
    <Glow p={[0, 5.2, -10.2]} r={5.4} color="#ff5a1e" o={0.6} />
    <Glow p={[0, 5.2, -10.1]} r={2.6} color="#ffd36a" o={0.6} />
    <Box p={[0, 0.07, -5.4]} s={[27, 0.14, 3.2]} color="#2c2c34" line={0} />
    <Person p={[-4.6, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -4.2]} h={3.7} look={woman} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5, sweat: 0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.7, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#2a0d05" frame="#e5233a" lines={[{ t: "26 DEAD", s: 110, c: "#ff9a8a" }, { t: "ONE TYRE", s: 84, c: "#ffd36a" }]} /></group> : null}
  </>);
};

/* =================== S2 1.45 – 10.41  tyre fire, 600 m from the exit =================== */
const K2: Key[] = [
  { t: 1.45, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 10.41, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 2.0, 2.55, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 6.8, 7.35, Easing.out(Easing.back(1.7)));
  const flick = 0.5 + 0.5 * Math.sin(t * 9);
  return (<>
    <Cam t={t} keys={K2} impacts={[[2.15, 0.08], [6.95, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1a120a" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    {/* tunnel walls + road, fire glow at the truck's rear tyre */}
    <Box p={[-10.5, 0, -9.0]} s={[3.0, 11.6, 8]} color="#1c1c26" line={0} />
    <Box p={[10.5, 0, -9.0]} s={[3.0, 11.6, 8]} color="#1c1c26" line={0} />
    <Box p={[0, 0.07, -5.4]} s={[27, 0.14, 3.2]} color="#2c2c34" line={0} />
    {[-10, -5.5, -1, 3.5, 8].map((x, i) => (
      <Box key={i} p={[x, 0.16, -5.4]} s={[2.0, 0.05, 0.35]} color="#ffd36a" line={0} />
    ))}
    <Truck x={0} />
    <Glow p={[3.6, 1.6, -6.6]} r={2.2 + 0.5 * flick} color="#ff5a1e" o={0.7} />
    <Glow p={[3.6, 2.6, -6.6]} r={1.2} color="#ffd36a" o={0.6} />
    <Box p={[3.6, 1.1, -6.7]} s={[0.9, 1.4, 0.4]} color="#e5233a" line={0} />
    <Person p={[-5.2, 0, -4.2]} h={3.7} look={driver} f={f} pose={{ mood: "worry", arms: "head", lookX: 0.5, sweat: 0.9, nerv: 0.3 }} />
    <Person p={[5.6, 0, -4.0]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.6 }} />
    {bK > 0.02 && t < 6.8 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "JUST BEFORE", s: 80, c: "#f5f7fa" }, { t: "MIDNIGHT", s: 96, c: "#ff9a8a" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#ff7a2a" lines={[{ t: "600 METRES", s: 92, c: "#ffb37a" }, { t: "FROM THE EXIT", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 10.41 – 16.82  cargo ignites, thick smoke =================== */
const K3: Key[] = [
  { t: 10.41, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 16.82, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 10.65, 11.2, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 13.85, 14.4, Easing.out(Easing.back(1.7)));
  const flick = 0.5 + 0.5 * Math.sin(t * 8);
  const smoke = seg(t, 13.6, 16.5, Easing.out(Easing.cubic));
  return (<>
    <Cam t={t} keys={K3} impacts={[[10.8, 0.09], [14.0, 0.08]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#2a1a10" b="#1e120a" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#33190a" line={0} />
    <Box p={[-10.5, 0, -9.0]} s={[3.0, 11.6, 8]} color="#1c1c26" line={0} />
    <Box p={[10.5, 0, -9.0]} s={[3.0, 11.6, 8]} color="#1c1c26" line={0} />
    <Box p={[0, 0.07, -5.4]} s={[27, 0.14, 3.2]} color="#2c2c34" line={0} />
    {/* the burning trailer, woven-bag cargo spilling out */}
    <Truck x={-1.5} />
    <Box p={[-4.6, 0.6, -5.6]} s={[1.6, 1.0, 1.2]} color="#c9a227" line={2} />
    <Box p={[-3.2, 0.6, -5.2]} s={[1.4, 1.0, 1.2]} color="#8a6a2a" line={2} />
    <Box p={[-3.9, 1.55, -5.4]} s={[1.5, 0.9, 1.1]} color="#a8842a" line={2} />
    <Glow p={[1.0, 2.2, -6.6]} r={2.6 + 0.5 * flick} color="#ff5a1e" o={0.7} />
    <Glow p={[1.0, 3.4, -6.6]} r={1.4} color="#ffd36a" o={0.55} />
    {/* smoke rolling up and across, growing with the sentence */}
    <Glow p={[0, 7.5 + smoke * 1.2, -9.5]} r={4.5 + smoke * 2.0} color="#5a5a66" o={0.35 + smoke * 0.25} />
    <Glow p={[-5, 8.2, -9.5]} r={3.0} color="#4a4a55" o={0.3} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={woman} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0.5, sweat: 0.9 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5, sweat: 0.6 }} />
    {bK > 0.02 && t < 13.85 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "WOVEN BAGS", s: 84, c: "#ffd36a" }, { t: "+ PLASTIC GOODS", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#1a1a20" frame="#8a8a9a" lines={[{ t: "THICK SMOKE", s: 88, c: "#d8d8e0" }, { t: "FILLED THE TUNNEL", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 16.82 – 20.31  the bus stuck behind the truck =================== */
const K4: Key[] = [
  { t: 16.82, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 20.31, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 17.05, 17.6, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 18.6, 19.15, Easing.out(Easing.back(1.7)));
  const flick = 0.5 + 0.5 * Math.sin(t * 8);
  return (<>
    <Cam t={t} keys={K4} impacts={[[17.2, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1a120a" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    <Box p={[-10.5, 0, -9.0]} s={[3.0, 11.6, 8]} color="#1c1c26" line={0} />
    <Box p={[10.5, 0, -9.0]} s={[3.0, 11.6, 8]} color="#1c1c26" line={0} />
    <Box p={[0, 0.07, -5.4]} s={[27, 0.14, 3.2]} color="#2c2c34" line={0} />
    {/* burning trailer ahead, the coach trapped right behind it */}
    <Truck x={2.5} />
    <Glow p={[5.8, 2.0, -6.6]} r={2.0 + 0.4 * flick} color="#ff5a1e" o={0.6} />
    <Box p={[-3.4, 2.4, -7.8]} s={[5.2, 3.2, 2.2]} color="#2a5e8f" line={2} />
    <Box p={[-3.4, 3.1, -6.65]} s={[4.6, 1.0, 0.15]} color="#8ae8ff" line={1} />
    <Box p={[-3.4, 0.45, -7.8]} s={[5.4, 0.5, 2.0]} color="#22222c" line={1} />
    {[-5.2, -1.6].map((wx, i) => (
      <Cyl key={i} p={[wx, 0.45, -6.7]} rt={0.5} rb={0.5} h={0.3} color="#101016" line={1} />
    ))}
    <Glow p={[0, 7.8, -9.5]} r={5.0} color="#5a5a66" o={0.4} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={woman} f={f} pose={{ mood: "worry", arms: "head", lookX: 0.5, sweat: 0.9, nerv: 0.3 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    {bK > 0.02 && t < 18.6 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "A BUS STUCK", s: 84, c: "#ff9a8a" }, { t: "RIGHT BEHIND IT", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.7, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="MOST OF THE DEAD WERE ON THE BUS" bg="#2a0d05" fg="#ff9a8a" size={56} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S5 20.31 – 25.42  the toll: 22 dead, 4 more, 10 injured =================== */
const K5: Key[] = [
  { t: 20.31, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 25.42, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 20.55, 21.1, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 22.9, 23.45, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 24.25, 24.8, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[20.7, 0.08], [23.05, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#14202e" b="#0f1824" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#182636" line={0} />
    {/* night vigil: two rows of small candles, smoke still hanging */}
    <Glow p={[0, 7.8, -9.5]} r={4.0} color="#5a5a66" o={0.3} />
    {[-6, -3.6, -1.2, 1.2, 3.6, 6].map((x, i) => (
      <group key={i}>
        <Cyl p={[x, 0.35, -5.2]} rt={0.16} rb={0.16} h={0.7} color="#f5f7fa" line={1} />
        <Glow p={[x, 0.95, -5.2]} r={0.5} color="#ffd36a" o={0.7} />
      </group>
    ))}
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={woman} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5, sweat: 0.5, hunch: 0.3 }} />
    {bK > 0.02 && t < 22.9 ? <group position={[0, 13.0, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "22 DEAD INSIDE", s: 88, c: "#ff9a8a" }, { t: "THE TUNNEL", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 && t < 24.25 ? <group position={[0, 13.0, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5632a" lines={[{ t: "4 MORE DIED", s: 88, c: "#ffb37a" }, { t: "IN HOSPITAL", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.7, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="10 OTHERS INJURED" bg="#101828" fg="#8ae8ff" size={68} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S6 25.42 – 30.28  payoff: the driver unhooks the cab and drives away =================== */
const K6: Key[] = [
  { t: 25.42, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 30.28, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 25.65, 26.2, Easing.out(Easing.back(1.7)));
  // the cab pulls away from the burning trailer and drives off to the right
  const drive = seg(t, 26.2, 29.6, Easing.inOut(Easing.cubic));
  const cabX = -1.6 + drive * 7.0;
  const flick = 0.5 + 0.5 * Math.sin(t * 8);
  return (<>
    <Cam t={t} keys={K6} impacts={[[25.8, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#241a12" b="#1a120a" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    <Box p={[-10.5, 0, -9.0]} s={[3.0, 11.6, 8]} color="#1c1c26" line={0} />
    <Box p={[10.5, 0, -9.0]} s={[3.0, 11.6, 8]} color="#1c1c26" line={0} />
    <Box p={[0, 0.07, -5.4]} s={[27, 0.14, 3.2]} color="#2c2c34" line={0} />
    <Truck x={0} cabX={cabX} />
    <Glow p={[2.2, 2.2, -6.6]} r={2.2 + 0.4 * flick} color="#ff5a1e" o={0.65} />
    <Glow p={[0, 7.8, -9.5]} r={4.5} color="#5a5a66" o={0.35} />
    <Person p={[-5.6, 0, -4.2]} h={3.7} look={driver} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5, sweat: 0.9 }} />
    <Person p={[5.6, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "THE DRIVER", s: 84, c: "#f5f7fa" }, { t: "DROVE AWAY", s: 88, c: "#ff9a8a" }]} /></group> : null}
  </>);
};

/* =================== S7 30.28 – 36.69  five detained, safety committee investigating =================== */
const K7: Key[] = [
  { t: 30.28, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 36.69, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 30.55, 31.1, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 33.5, 34.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[30.7, 0.08], [33.65, 0.08]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* investigation: officer with the driver, official with a file */}
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.0, 3]} color="#23233a" seed={5} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 8.5, 3]} color="#1d1d30" seed={7} />
    <Plant p={[-8.8, 0, -4.6]} />
    <Plant p={[8.8, 0, -4.6]} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={officer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[-1.2, 0, -4.0]} h={3.7} look={driver} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0.5, sweat: 0.75, hunch: 0.3 }} />
    <Person p={[3.6, 0, -4.2]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 && t < 33.5 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "FIVE PEOPLE", s: 88, c: "#ffd36a" }, { t: "DETAINED", s: 92, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#38b6d9" lines={[{ t: "TOP SAFETY COMMITTEE", s: 62, c: "#8ae8ff" }, { t: "IS INVESTIGATING", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S8 36.69 – 39.13  one tyre, 26 lives =================== */
const K8: Key[] = [
  { t: 36.69, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 39.13, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S8 = ({ t, f }: Ctx) => {
  const bK = seg(t, 36.95, 37.5, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} impacts={[[37.1, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#1c1410" b="#140e0a" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241a12" line={0} />
    <Glow p={[0, 5.2, -10.2]} r={4.4} color="#ff5a1e" o={0.4} />
    {/* one burnt tyre, centre frame — lit from behind so it reads on the dark floor */}
    <Glow p={[0, 1.6, -6.8]} r={2.4} color="#ff5a1e" o={0.5} />
    <Cyl p={[0, 0.9, -6.5]} rt={1.3} rb={1.3} h={0.6} color="#2c2c34" line={2} />
    <Cyl p={[0, 0.9, -6.2]} rt={0.55} rb={0.55} h={0.65} color="#5a5a66" line={1} />
    <Person p={[-5.2, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.2, 0, -4.2]} h={3.7} look={woman} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5, sweat: 0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "ONE TYRE.", s: 92, c: "#f5f7fa" }, { t: "26 LIVES.", s: 96, c: "#ff9a8a" }]} /></group> : null}
  </>);
};

/* =================== S9 39.13 – 42.37  closing: the question + brand =================== */
const K9: Key[] = [
  { t: 39.13, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 42.37, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S9 = ({ t, f }: Ctx) => {
  const sK = seg(t, 39.4, 39.95, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 41.4, 41.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K9} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[0, 6.8, -10.2]} r={4.4} color="#ff8a3c" o={0.4} />
    {/* dusk skyline — brand sign sits high at y=8.2, clear of every roofline (fb26 lesson) */}
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Building p={[0, 0, -13]} s={[4.2, 5.0, 3]} color="#1a2440" seed={11} />
    <Person p={[-5.2, 0, -5.2]} h={3.85} look={reporter} f={f} pose={{ mood: "smile", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.2, 0, -5.2]} h={3.85} look={woman} f={f} pose={{ mood: "smile", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {sK > 0.02 && t < 41.4 ? <group position={[0, 12.6, -10.0]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#38b6d9" lines={[{ t: "HOW DOES A TRUCK", s: 76, c: "#8ae8ff" }, { t: "LIKE THAT PASS INSPECTION?", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 1.45, 10.41, 16.82, 20.31, 25.42, 30.28, 36.69, 39.13, 42.37];
export const FbV34: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#200b06">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1d120a" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#241408" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d120a">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0e1622" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#1d120a" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0d1526" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#140e0a">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#0c1626">{(c) => <S9 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 1.45 ? "rgba(255,90,30,.08)" : t < 10.41 ? "rgba(255,110,40,.07)" : t < 16.82 ? "rgba(255,90,30,.08)" : t < 20.31 ? "rgba(255,110,40,.07)" : t < 25.42 ? "rgba(120,160,255,.05)" : t < 30.28 ? "rgba(255,110,40,.07)" : t < 36.69 ? "rgba(120,190,255,.05)" : t < 39.13 ? "rgba(255,90,30,.07)" : "rgba(255,160,80,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
