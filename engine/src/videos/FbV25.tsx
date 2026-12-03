// FB REEL #25 — "Four Injured in the Heart of Riyadh":
// Early Thursday 3 Dec 2026, debris from an intercepted Houthi cruise
// missile fell on an office tower in Riyadh's central Olaya district,
// injuring four people (two Saudis, two Egyptians; injuries minor to
// moderate). The Saudi-led coalition said it intercepted and destroyed
// the missile fired toward Riyadh. A Reuters reporter heard a loud boom
// just before 2 a.m. and saw smoke rising from a tower in Olaya; the
// damaged building sits a few blocks from the Faisaliah Tower landmark.
// The strike followed a day of attacks: on Wednesday the coalition said
// it shot down three Houthi drones and two more missiles aimed at the
// kingdom.
// Verified 4 Dec 2026 (Reuters 3 Dec 2026; Al Jazeera 3 Dec 2026;
// Arab News 3 Dec 2026; Saudi Civil Defence via SPA/X).
// 9:16 720x1280 30fps, 1273 frames (42.34 s voiceover). Production only — parent releases.
// CUTS = [0, 4.45, 11.83, 19.60, 24.60, 31.45, 38.24, 42.34].
// S1 hook / S2 the boom / S3 the interception / S4 payoff: the injured /
// S5 Faisaliah Tower / S6 the day before / S7 closing tally
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Arrow3D, Building, StreetLamp } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const resident: Look = { skin: "#d9a06a", body: "#7a2e1d", outfit: "suit", tie: "#f5f7fa", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const resident2: Look = { skin: "#e8b98d", body: "#1d4a6e", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const medic: Look = { skin: "#f2c894", body: "#f5f7fa", outfit: "suit", tie: "#2a7a4a", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV20) ---------- */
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

/* ---------- shared props (same as FbV20) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const Stamp: React.FC<{ p: V3; w: number; text: string; color?: string }> = ({ p, w, text, color = "#e5233a" }) => (
  <group position={p} rotation={[0, 0, -0.16]}>
    <CanvasPlane p={[0, 0, 0]} s={[w, w * 0.3]} px={[1024, 307]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.strokeStyle = color; c.lineWidth = 16; c.strokeRect(14, 14, W - 28, H - 28);
      c.fillStyle = color; c.textAlign = "center"; c.textBaseline = "middle";
      let fs = 118; c.font = `900 ${fs}px Inter, Arial`;
      while (c.measureText(text).width > W - 110 && fs > 30) { fs -= 6; c.font = `900 ${fs}px Inter, Arial`; }
      c.fillText(text, W / 2, H / 2 + 4);
    }} />
  </group>
);

/* =================== S1 0 – 4.45  hook: four injured in the heart of Riyadh =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 4.45, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 3.91, 4.45, Easing.out(Easing.back(1.7)));
  /* the missile streaks across the night sky, left to right */
  const mx = lerp(-11, 9, seg(t, 0.4, 4.2));
  const my = lerp(11.5, 8.2, seg(t, 0.4, 4.2));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.6, 0.09]]} />
    <Lights warm="#dfe8ff" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#141428" b="#101024" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#131328" line={0} />
    {/* Riyadh skyline at night, windows lit */}
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Building p={[-4.6, 0, -12]} s={[3.0, 5.5, 3]} color="#282840" seed={5} />
    <Building p={[4.8, 0, -12]} s={[3.0, 6.2, 3]} color="#202038" seed={9} />
    <Box p={[mx, my, -8.5]} s={[2.6, 0.22, 0.22]} color="#ff5a3c" rot={[0, 0, -0.32]} line={0} />
    <Glow p={[mx + 1.4, my + 0.4, -8.2]} r={2.2} color="#ff7a3c" o={0.55} />
    <Person p={[-4.2, 0, -4.2]} h={3.7} look={resident} f={f} pose={{ mood: "shock", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5, nerv: 0.5 }} />
    <Person p={[4.2, 0, -4.2]} h={3.7} look={resident2} f={f} pose={{ mood: "shock", arms: "up", lookX: -0.5, nerv: 0.4, sweat: 0.4 }} />
    {bK > 0.02 && t < 3.91 ? <group position={[0, 12.6, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "4 INJURED", s: 96, c: "#ff9a8a" }, { t: "IN RIYADH", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 8.6, -9.6]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "THE MISSILE NEVER", s: 64, c: "#8ae8ff" }, { t: "REACHED ITS TARGET", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 4.45 – 11.83  the boom: just before 2 a.m., smoke over Olaya =================== */
const K2: Key[] = [
  { t: 4.45, pos: [-1.2, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 11.83, pos: [-0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const sK = seg(t, 5.16, 5.71, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 8.28, 8.83, Easing.out(Easing.back(1.7)));
  /* smoke puffs rise from the damaged tower after the boom */
  const smokeK = seg(t, 6.93, 10.5);
  return (<>
    <Cam t={t} keys={K2} impacts={[[6.5, 0.12]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#1a1428" b="#140f20" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1c1830" line={0} />
    {/* the damaged office tower: dark patch of blown-out windows, smoke above */}
    <Building p={[0, 0, -11.5]} s={[5.2, 10.5, 3]} color="#23233a" seed={4} lit={0.12} />
    <Box p={[-1.2, 8.6, -9.9]} s={[2.2, 1.4, 0.2]} color="#0a0a12" line={0} />
    <Box p={[1.4, 7.6, -9.9]} s={[1.6, 1.0, 0.2]} color="#0a0a12" line={0} />
    <Ball p={[-1.0, 11.2 + smokeK * 2.2, -9.6]} r={1.1} color="#8a8a96" />
    <Ball p={[0.6, 12.0 + smokeK * 2.6, -9.6]} r={1.4} color="#7a7a86" />
    <Ball p={[2.0, 11.4 + smokeK * 2.0, -9.6]} r={0.9} color="#9a9aa6" />
    <Glow p={[0, 11.6, -9.4]} r={3.0} color="#9a9aa6" o={0.25} />
    <StreetLamp p={[-8.2, 0, -4.6]} />
    <StreetLamp p={[8.2, 0, -4.6]} flip />
    <Person p={[-4.4, 0, -4.2]} h={3.7} look={resident} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.5, nerv: 0.5, sweat: 0.5 }} />
    <Person p={[4.6, 0, -4.2]} h={3.7} look={resident2} f={f} pose={{ mood: "shock", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5, nerv: 0.4 }} />
    {sK > 0.02 && t < 8.28 ? <group position={[0, 15.0, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.8, 0.95]} text="JUST BEFORE 2 AM" bg="#2a0f14" fg="#ff9a8a" size={88} frame="#e5233a" /></group> : null}
    {bK > 0.02 ? <group position={[0, 8.4, -9.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "SMOKE OVER", s: 76, c: "#ffd36a" }, { t: "OLAYA", s: 84, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 11.83 – 19.60  the interception: destroyed in the sky, debris falls =================== */
const K3: Key[] = [
  { t: 11.83, pos: [1.2, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 19.60, pos: [0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const sK = seg(t, 13.14, 13.69, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 17.95, 18.5, Easing.out(Easing.back(1.7)));
  /* interceptor streaks cross the sky; the burst at "destroyed" (15.92) */
  const burstK = seg(t, 15.92, 16.4, Easing.out(Easing.back(2.2)));
  const fallK = seg(t, 17.95, 19.6);
  const debris: [number, number][] = [[-2.2, 0], [0.4, 0.35], [2.6, 0.7]];
  return (<>
    <Cam t={t} keys={K3} impacts={[[16.1, 0.1]]} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#14202e" b="#0f1824" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#182636" line={0} />
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    {/* two interceptor streaks rising to meet the missile */}
    <Box p={[-4.5, 8.6, -8.5]} s={[2.4, 0.18, 0.18]} color="#ffd36a" rot={[0, 0, 0.6]} line={0} />
    <Box p={[4.2, 9.2, -8.5]} s={[2.4, 0.18, 0.18]} color="#ffd36a" rot={[0, 0, -0.55]} line={0} />
    <Glow p={[0, 10.2, -8.5]} r={2.6 + burstK * 2.4} color="#ffb347" o={0.3 + burstK * 0.5} />
    {/* falling debris after the burst — hidden until the burst */}
    {t > 17.95 ? debris.map(([x, dy], i) => (
      <Box key={i} p={[x, 9.5 - fallK * 7.5 + dy, -7.5]} s={[0.5, 0.5, 0.5]} color="#3a3a48" rot={[fallK * 1.2, 0, fallK * 0.8]} line={2} />
    )) : null}
    <Person p={[-4.5, 0, -4.2]} h={3.7} look={resident} f={f} pose={{ mood: "shock", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5, nerv: 0.4 }} />
    <Person p={[4.5, 0, -4.2]} h={3.7} look={resident2} f={f} pose={{ mood: "worry", arms: "head", lookX: -0.5, hunch: 0.3, nerv: 0.4 }} />
    {sK > 0.02 && t < 17.95 ? <group position={[0, 13.2, -10.2]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="INTERCEPTED IN THE SKY" bg="#101828" fg="#8ae8ff" size={80} frame="#38b6d9" /></group> : null}
    {bK > 0.02 ? <group position={[0, 8.4, -9.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "BUT THE DEBRIS", s: 72, c: "#ff9a8a" }, { t: "STILL FELL", s: 80, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 19.60 – 24.60  payoff: two Saudis, two Egyptians hurt =================== */
const K4: Key[] = [
  { t: 19.60, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 24.60, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 19.72, 20.27, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 23.94, 24.49, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[19.9, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    {/* the medics' corner: a stretcher, a first-aid case, two shaken residents */}
    <Box p={[0, 0.9, -5.6]} s={[4.6, 0.3, 1.6]} color="#3a2a3a" line={2} />
    <Box p={[-1.8, 0.55, -5.6]} s={[0.35, 1.1, 0.35]} color="#2b3350" line={2} />
    <Box p={[1.8, 0.55, -5.6]} s={[0.35, 1.1, 0.35]} color="#2b3350" line={2} />
    <Box p={[3.6, 0.5, -5.2]} s={[1.4, 1.0, 1.0]} color="#f5f7fa" line={2} />
    <Box p={[3.6, 1.15, -4.65]} s={[0.5, 0.5, 0.1]} color="#e5233a" line={1} />
    <Person p={[-3.4, 0, -4.0]} h={3.7} look={medic} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.7, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[-0.2, 0, -3.6]} h={3.7} look={resident} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0.4, hunch: 0.35, nerv: 0.4 }} />
    <Person p={[3.2, 0, -3.8]} h={3.7} look={resident2} f={f} pose={{ mood: "worry", arms: "head", lookX: -0.4, hunch: 0.3, nerv: 0.4, sweat: 0.4 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 23.94 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "2 SAUDIS · 2 EGYPTIANS", s: 64, c: "#ffd36a" }, { t: "HURT", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 8.4, -9.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="MINOR TO MODERATE" bg="#101828" fg="#8ae8ff" size={76} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S5 24.60 – 31.45  the landmark: Faisaliah Tower, a few blocks away =================== */
const K5: Key[] = [
  { t: 24.60, pos: [0, 5.2, 17.6], look: [0, 6.2, -6], fov: 60 },
  { t: 31.45, pos: [0, 5.0, 15.6], look: [0, 6.4, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 25.0, 25.55, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 27.35, 27.9, Easing.out(Easing.back(1.7)));
  const orbK = seg(t, 27.35, 28.4);
  return (<>
    <Cam t={t} keys={K5} impacts={[[27.5, 0.08]]} />
    <Lights warm="#ffdf9e" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* the Faisaliah Tower: a tall tapered tower crowned by its glass orb */}
    <Building p={[-8.8, 0, -11.5]} s={[3.4, 7.0, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.2, 8.0, 3]} color="#1d1d30" seed={7} />
    <Box p={[0, 6.5, -10.5]} s={[3.6, 13.0, 2.6]} color="#2a2a4a" line={2} />
    <Box p={[0, 13.4, -10.5]} s={[2.6, 0.8, 2.0]} color="#c9a227" line={2} />
    <Ball p={[0, 15.2, -10.5]} r={1.25} color="#bfe8ff" />
    <Glow p={[0, 15.2, -9.6]} r={2.6 + orbK * 1.2} color="#8ae8ff" o={0.35 + orbK * 0.25} />
    <Person p={[-5.4, 0, -5.2]} h={3.85} look={resident} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -5.2]} h={3.85} look={resident2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5, hunch: 0.2 }} />
    {bK > 0.02 && t < 27.35 ? <group position={[0, 12.9, -8.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "A FEW BLOCKS", s: 76, c: "#ffd36a" }, { t: "AWAY", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 8.4, -8.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="FAISALIAH TOWER · 250 M" bg="#101828" fg="#8ae8ff" size={68} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S6 31.45 – 38.24  the day before: three drones, two more missiles =================== */
const K6: Key[] = [
  { t: 31.45, pos: [-1.0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 38.24, pos: [-0.6, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S6 = ({ t, f }: Ctx) => {
  const sK = seg(t, 32.0, 32.55, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 35.92, 36.47, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 37.1, 37.65, Easing.out(Easing.back(1.7)));
  /* three drone streaks and two missile streaks cross the sky */
  const streakK = seg(t, 32.0, 37.5);
  return (<>
    <Cam t={t} keys={K6} impacts={[[36.1, 0.08]]} />
    <Lights warm="#ffd9c4" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#200f16" b="#180a10" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2a1218" line={0} />
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    {[-6.5, -1.5, 3.5].map((x, i) => (
      <Box key={i} p={[lerp(x - 4, x + 4, streakK), 11.5 - i * 1.2, -8.5]} s={[2.0, 0.16, 0.16]} color="#ffd36a" rot={[0, 0, -0.25]} line={0} />
    ))}
    {[-3.5, 5.5].map((x, i) => (
      <Box key={i} p={[lerp(x + 4, x - 4, streakK), 9.8 - i * 1.4, -8.5]} s={[2.4, 0.2, 0.2]} color="#ff5a3c" rot={[0, 0, 0.3]} line={0} />
    ))}
    <Person p={[-4.6, 0, -4.0]} h={3.7} look={resident} f={f} pose={{ mood: "worry", arms: "head", lookX: 0.5, nerv: 0.5, sweat: 0.4 }} />
    <Person p={[4.6, 0, -4.0]} h={3.7} look={resident2} f={f} pose={{ mood: "shock", arms: "up", lookX: -0.5, nerv: 0.5 }} />
    {sK > 0.02 && t < 35.92 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.95]} text="THE DAY BEFORE" bg="#101828" fg="#ffd36a" size={84} frame="#c9a227" /></group> : null}
    {bK > 0.02 && t < 37.1 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "3 DRONES", s: 80, c: "#ff9a8a" }, { t: "SHOT DOWN", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 ? <group position={[0, 8.4, -9.4]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="2 MORE MISSILES" bg="#101828" fg="#ff9a8a" size={80} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S7 38.24 – 42.34  closing tally: intercepted, still four injured =================== */
const K7: Key[] = [
  { t: 38.24, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 42.34, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 38.5, 39.05, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 40.86, 41.41, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[6.5, 8.5, -9.5]} r={3.2} color="#ffd36a" o={0.4} />
    {/* dawn over the skyline: the damaged tower stands quiet now */}
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Building p={[-4.6, 0, -12]} s={[3.0, 5.5, 3]} color="#282840" seed={5} />
    <Building p={[4.8, 0, -12]} s={[3.0, 6.2, 3]} color="#202038" seed={9} />
    <Person p={[-5.4, 0, -5.2]} h={3.85} look={resident} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5, hunch: 0.35 }} />
    <Person p={[5.4, 0, -5.2]} h={3.85} look={resident2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5, hunch: 0.35 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 40.86 ? <group position={[0, 12.4, -10.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "INTERCEPTED —", s: 72, c: "#ff9a8a" }, { t: "STILL 4 INJURED", s: 72, c: "#ffd36a" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 3.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 4.45, 11.83, 19.60, 24.60, 31.45, 38.24, 42.34];
export const FbV25: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a0a18">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#120e20" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0e1622">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d1608" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#16233a" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#180a10">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0c1626">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 4.45 ? "rgba(255,90,90,.05)" : t < 11.83 ? "rgba(255,90,90,.05)" : t < 19.60 ? "rgba(120,190,255,.06)" : t < 24.60 ? "rgba(255,200,110,.06)" : t < 31.45 ? "rgba(120,190,255,.06)" : t < 38.24 ? "rgba(255,90,90,.05)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
