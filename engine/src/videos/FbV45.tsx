// FB REEL #45 — "12 Goals From 1,000"
// FB 02:00 slot, premake 6 Dec 2026. Story: Cristiano Ronaldo, 41, scored
// career goal No. 988 on Fri 4 Dec 2026 — a 61st-minute header from Joao
// Felix's corner — as Al-Nassr beat Al-Qadsiah 1-0 in the Saudi Pro League
// at Al-Awwal Park, Riyadh. He is now just 12 goals short of 1,000, a
// milestone no player in football history has reached. Career breakdown:
// 842 club + 146 Portugal; Real Madrid 450, Manchester United 145,
// Al-Nassr 141, Juventus 101, Sporting CP 5. 988 goals in 1,347 games
// (~0.73 per game). Messi is his closest pursuer on 937 (51 behind).
// The win took Al-Nassr to 34 points, 2nd, 2 behind leaders Al-Hilal, and
// ended a five-match losing streak against Al-Qadsiah. Ronaldo after the
// match: "Twelve goals to reach 1,000. Step by step" — reaching 1,000 is
// a goal "but not as an obsession. I want it to happen naturally." Next
// chances: AFC Champions League Elite vs Al-Gharafa Tue 8 Dec, then
// Al-Shabab 12 Dec. Verified 6 Dec 2026 (The Daily Jagran 5 Dec; USA
// Today 4 Dec; Livescore 4 Dec; corroborated by Livescore/Rodgers piece,
// Sportstiger, IBC World News). Dropped as unverified: "12 goals in 16
// appearances" (only "12 across all competitions" confirmed) and the
// league scoring-chart rank (outlets disagree: 2nd vs joint-2nd, 6 vs 8
// behind Toney) — script says only "10th league goal of the season" is
// NOT used either; it says nothing about the chart. Hook-first, payoff
// (career scoreboard) in the middle.
// 9:16 720x1280 30fps, 1418 frames (47.18 s voiceover). Production only — parent releases.
// CUTS = [0, 7.92, 14.94, 18.92, 31.56, 35.57, 38.85, 43.04, 47.18].
// S1 hook 988 / S2 the 61st-minute header / S3 Al Nassr 1-0, hoodoo ended /
// S4 career scoreboard (two boards) / S5 988 in 1,347 games / S6 Messi 51
// behind / S7 quote: twelve goals, step by step / S8 next chance Tuesday + brand.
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

const ronaldo: Look = { skin: "#c98f5f", body: "#a02030", outfit: "shirt", shirt: "#e5233a", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const reporter: Look = { skin: "#d9a06a", body: "#2a5e8f", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const messi: Look = { skin: "#e8b98d", body: "#2a5e8f", outfit: "shirt", shirt: "#7ec8f0", hair: "short", hairColor: "#2c2418", shoe: "#0c0c12" };
const fan: Look = { skin: "#e8b98d", body: "#5a7a2a", outfit: "shirt", shirt: "#ffd36a", hair: "short", hairColor: "#4a3520", shoe: "#0c0c12" };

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

/* ---------- shared stadium dressing ---------- */
const Floodlights = () => (<>
  <Glow p={[-9.5, 10.5, -10.6]} r={3.2} color="#e8f2ff" o={0.5} />
  <Glow p={[9.5, 10.5, -10.6]} r={3.2} color="#e8f2ff" o={0.5} />
  <Box p={[-9.5, 9.6, -10.8]} s={[1.6, 0.7, 0.4]} color="#f5f7fa" line={1} />
  <Box p={[9.5, 9.6, -10.8]} s={[1.6, 0.7, 0.4]} color="#f5f7fa" line={1} />
</>);
const Stand = ({ color }: { color: string }) => (
  <Box p={[0, 6.4, -11.2]} s={[27, 12.8, 0.4]} color={color} line={0} />
);

/* =================== S1 0 – 7.92  hook: 988 goals, 12 to go =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 7.92, pos: [0, 4.2, 16.6], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.55, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#12351c" b="#0d2816" unit={2.6} w={56} d={46} />
    <Stand color="#16233a" />
    <Floodlights />
    <Box p={[0, 0.07, -5.4]} s={[27, 0.14, 3.2]} color="#2c8a3c" line={0} />
    <Person p={[-4.6, 0, -4.2]} h={3.7} look={ronaldo} f={f} pose={{ mood: "smile", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "smile", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.7, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "988 GOALS", s: 104, c: "#ffd36a" }, { t: "12 TO GO", s: 84, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 7.92 – 14.94  the 61st-minute header =================== */
const K2: Key[] = [
  { t: 7.92, pos: [-1.2, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 14.94, pos: [-0.8, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 9.9, 10.45, Easing.out(Easing.back(1.7)));
  // the corner: ball arcs from the flag (left) to Ronaldo's head (~13 s), then drops
  const u = clamp((t - 10.5) / 2.5, 0, 1);
  const bx = lerp(-8.5, -0.6, u), by = lerp(1.0, 5.6, u) + 2.5 * Math.sin(u * Math.PI) - seg(t, 13.2, 14.2, Easing.in(Easing.quad)) * 2.2;
  const jump = Math.sin(clamp((t - 12.3) / 1.0, 0, 1) * Math.PI) * 0.9;
  return (<>
    <Cam t={t} keys={K2} impacts={[[12.9, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#12351c" b="#0d2816" unit={2.6} w={58} d={48} />
    <Stand color="#16233a" />
    <Floodlights />
    {/* the corner flag + the pitch */}
    <Cyl p={[-8.5, 1.4, -6.0]} rt={0.09} rb={0.09} h={2.8} color="#f5f7fa" line={1} />
    <Box p={[-8.5, 2.95, -6.0]} s={[0.9, 0.6, 0.1]} color="#ffd36a" line={1} />
    <Box p={[0, 0.07, -5.4]} s={[27, 0.14, 3.2]} color="#2c8a3c" line={0} />
    {/* the ball on its arc */}
    <Box p={[bx, by, -4.2]} s={[0.72, 0.72, 0.72]} color="#f5f7fa" line={2} />
    <Person p={[-0.6, jump, -4.2]} h={3.7} look={ronaldo} f={f} pose={{ mood: "smile", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={fan} f={f} pose={{ mood: "smile", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "61ST MINUTE", s: 88, c: "#ff9a8a" }, { t: "THE HEADER", s: 80, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 14.94 – 18.92  Al Nassr 1-0, hoodoo ended =================== */
const K3: Key[] = [
  { t: 14.94, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 18.92, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 15.25, 15.8, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[15.4, 0.09]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#12351c" b="#0d2816" unit={2.6} w={58} d={48} />
    <Stand color="#1d2c49" />
    <Floodlights />
    <Box p={[0, 0.07, -5.4]} s={[27, 0.14, 3.2]} color="#2c8a3c" line={0} />
    <Person p={[-4.8, 0, -4.2]} h={3.7} look={ronaldo} f={f} pose={{ mood: "smile", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
    <Person p={[4.8, 0, -4.2]} h={3.7} look={fan} f={f} pose={{ mood: "smile", arms: "point", armK: 0.9, armR: [-0.9, 0.5], lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "AL NASSR 1-0", s: 92, c: "#ffd36a" }, { t: "FIVE DEFEATS ENDED", s: 58, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 18.92 – 31.56  the career scoreboard (two boards) =================== */
const K4: Key[] = [
  { t: 18.92, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 31.56, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 19.3, 19.85, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 27.3, 27.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[19.5, 0.08], [27.5, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* hall-of-fame wall: gold columns flanking the board */}
    {[-6.4, 6.4].map((x, i) => (
      <Cyl key={i} p={[x, 2.9, -8.6]} rt={0.32} rb={0.32} h={5.2} color="#d8c690" line={1} />
    ))}
    <Glow p={[0, 8.6, -9.6]} r={3.0} color="#ffd36a" o={0.3} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={ronaldo} f={f} pose={{ mood: "smile", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 && t < 27.3 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "REAL MADRID 450", s: 68, c: "#ffd36a" }, { t: "MAN UTD 145", s: 68, c: "#f5f7fa" }, { t: "AL NASSR 141", s: 68, c: "#ff9a8a" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "JUVENTUS 101", s: 68, c: "#ffd36a" }, { t: "SPORTING 5", s: 68, c: "#f5f7fa" }, { t: "PORTUGAL 146", s: 68, c: "#ff9a8a" }]} /></group> : null}
  </>);
};

/* =================== S5 31.56 – 35.57  988 goals in 1,347 games =================== */
const K5: Key[] = [
  { t: 31.56, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 35.57, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 31.85, 32.4, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[32.0, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#12351c" b="#0d2816" unit={2.6} w={58} d={48} />
    <Stand color="#16233a" />
    <Floodlights />
    <Box p={[0, 0.07, -5.4]} s={[27, 0.14, 3.2]} color="#2c8a3c" line={0} />
    <Person p={[-4.8, 0, -4.2]} h={3.7} look={ronaldo} f={f} pose={{ mood: "smile", arms: "hold", lookX: 0.5 }} />
    <Person p={[4.8, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "988 GOALS", s: 96, c: "#ffd36a" }, { t: "1,347 GAMES", s: 80, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 35.57 – 38.85  Messi, 51 behind =================== */
const K6: Key[] = [
  { t: 35.57, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 38.85, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 36.0, 36.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[36.2, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1c1430" b="#150e24" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241a3e" line={0} />
    <Person p={[-4.6, 0, -4.2]} h={3.7} look={ronaldo} f={f} pose={{ mood: "smile", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -4.2]} h={3.7} look={messi} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#38b6d9" lines={[{ t: "MESSI: 937", s: 92, c: "#8ae8ff" }, { t: "51 BEHIND", s: 84, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S7 38.85 – 43.04  the quote: twelve goals, step by step =================== */
const K7: Key[] = [
  { t: 38.85, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 43.04, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 39.2, 39.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[39.4, 0.09]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#12351c" b="#0d2816" unit={2.6} w={60} d={52} />
    <Stand color="#16233a" />
    <Floodlights />
    <Box p={[0, 0.07, -5.4]} s={[27, 0.14, 3.2]} color="#2c8a3c" line={0} />
    <Person p={[0, 0, -4.2]} h={3.9} look={ronaldo} f={f} pose={{ mood: "smile", arms: "hold", lookX: 0 }} />
    <Person p={[-5.6, 0, -4.6]} h={3.7} look={fan} f={f} pose={{ mood: "smile", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -4.6]} h={3.7} look={reporter} f={f} pose={{ mood: "smile", arms: "point", armK: 0.8, armR: [-0.9, 0.4], lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "TWELVE GOALS TO 1,000", s: 66, c: "#ffd36a" }, { t: "STEP BY STEP", s: 80, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S8 43.04 – 47.18  next chance Tuesday + brand =================== */
const K8: Key[] = [
  { t: 43.04, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 47.18, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S8 = ({ t, f }: Ctx) => {
  const sK = seg(t, 43.35, 43.9, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 45.8, 46.35, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[0, 6.8, -10.6]} r={4.4} color="#ff8a3c" o={0.4} />
    {/* dusk skyline — brand sign sits high at y=8.2, clear of every roofline (fb26 lesson) */}
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Building p={[0, 0, -13]} s={[4.2, 5.0, 3]} color="#1a2440" seed={11} />
    <Person p={[-5.2, 0, -5.2]} h={3.85} look={ronaldo} f={f} pose={{ mood: "smile", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.2, 0, -5.2]} h={3.85} look={reporter} f={f} pose={{ mood: "smile", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {sK > 0.02 && t < 45.8 ? <group position={[0, 9.6, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="NEXT: TUESDAY vs AL GHARAFA" bg="#101828" fg="#8ae8ff" size={130} frame="#38b6d9" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 7.92, 14.94, 18.92, 31.56, 35.57, 38.85, 43.04, 47.18];
export const FbV45: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0d2816">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0d2816" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0d2816" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#121c30">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0d2816" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#150e24">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0d2816" trans="flash">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0c1626" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 7.92 ? "rgba(120,190,255,.06)" : t < 14.94 ? "rgba(120,190,255,.06)" : t < 18.92 ? "rgba(255,200,110,.06)" : t < 31.56 ? "rgba(255,200,110,.06)" : t < 35.57 ? "rgba(120,190,255,.05)" : t < 38.85 ? "rgba(120,190,255,.06)" : t < 43.04 ? "rgba(255,200,110,.05)" : "rgba(255,160,80,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
