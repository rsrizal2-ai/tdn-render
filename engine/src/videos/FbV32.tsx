// FB REEL #32 — "177 Votes. One Night That Could Change India."
// On 3 Dec 2026 (Thursday) India's Rajya Sabha passed the Constitution
// (132nd Amendment) Bill 2026 — 33% reservation for women in the Lok Sabha
// and state assemblies, tied to a fresh delimitation — by 177 votes to 65,
// with 242 members present and voting, after 16+ hours of debate. The Lok
// Sabha had cleared it on Tuesday 1 Dec, 363 to 166, with one abstention.
// The package also raises the Lok Sabha ceiling from 550 to 850 seats
// (up to 815 from states + 35 from UTs) and state-assembly ceilings from
// 500 to 650. Target rollout: the 2029 general election. NOT yet law: it
// must be ratified by at least half of the 28 state legislatures, then
// receive the President's assent. The opposition calls the redraw
// gerrymandering; the government denies it.
// Verified 5 Dec 2026 (The Hindu BusinessLine 3 Dec; Jagran Josh;
// TBS News; The Daily Jagran — all agree on 177-65 / 242 / 363-166 /
// 550->850 / 33% / 2029 / ratification gate). FRAMING: the vote was
// 3 DECEMBER — never presented as happening now; the script says so.
// 9:16 720x1280 30fps, 1412 frames (46.97 s voiceover). Production only — parent releases.
// CUTS = [0, 4.54, 14.47, 18.55, 25.15, 29.87, 37.15, 41.26, 46.97].
// S1 hook / S2 Rajya Sabha 177-65 / S3 Lok Sabha 363-166 / S4 delimitation + 2029 /
// S5 550 -> 850 seats / S6 not law yet: 14 of 28 states / S7 gerrymandering clash /
// S8 closing: one-third of the seats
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

const mpWoman: Look = { skin: "#c98f5f", body: "#7a2a4a", outfit: "shirt", shirt: "#e85d75", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const mpWoman2: Look = { skin: "#e8b98d", body: "#2a5e8f", outfit: "blazer", shirt: "#ffd36a", hair: "bob", hairColor: "#3a2a1a", shoe: "#0c0c12" };
const mpMan: Look = { skin: "#d9a06a", body: "#8a5a2a", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const official: Look = { skin: "#f2c894", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const official2: Look = { skin: "#c98f5f", body: "#3a3a4a", outfit: "blazer", hair: "grey", hairColor: "#f0f0f0", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV26) ---------- */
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

/* ---------- shared props (same as FbV26) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
/* a toon parliament house: central block + dome + colonnade wings */
const Parliament: React.FC<{ p: V3; color?: string; dome?: string }> = ({ p, color = "#3a3a5a", dome = "#c9a227" }) => (
  <group position={p}>
    <Box p={[0, 2.2, 0]} s={[7.6, 4.4, 3.2]} color={color} line={2} />
    <Cyl p={[0, 5.4, 0]} rt={1.9} rb={2.3} h={2.4} color={dome} line={2} />
    <Box p={[0, 7.0, 0]} s={[0.5, 1.2, 0.5]} color={dome} line={1} />
    <Box p={[-5.6, 1.6, 0]} s={[3.6, 3.2, 2.8]} color="#2c2c44" line={2} />
    <Box p={[5.6, 1.6, 0]} s={[3.6, 3.2, 2.8]} color="#2c2c44" line={2} />
    <Box p={[-2.2, 0.9, 1.7]} s={[0.7, 1.8, 0.2]} color="#ffd36a" line={1} />
    <Box p={[0, 0.9, 1.7]} s={[0.7, 1.8, 0.2]} color="#ffd36a" line={1} />
    <Box p={[2.2, 0.9, 1.7]} s={[0.7, 1.8, 0.2]} color="#ffd36a" line={1} />
  </group>
);

/* =================== S1 0 – 4.54  hook: 177 votes =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 4.54, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 1.99, 2.54, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.6, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#1a1428" b="#140f20" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1c1830" line={0} />
    {/* parliament at night, women MPs cheering in front */}
    <Parliament p={[0, 0, -8.6]} />
    <Glow p={[0, 6.5, -8.2]} r={3.4} color="#c9a227" o={0.35} />
    <Person p={[-5.6, 0, -4.2]} h={3.7} look={mpWoman} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0.5 }} />
    <Person p={[-1.9, 0, -4.0]} h={3.7} look={mpWoman2} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
    <Person p={[1.9, 0, -4.0]} h={3.7} look={mpMan} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.3 }} />
    <Person p={[5.6, 0, -4.2]} h={3.7} look={official} f={f} pose={{ mood: "smile", arms: "up", lookX: -0.5 }} />
    {bK > 0.02 && t < 1.99 ? <group position={[0, 12.6, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "177 VOTES", s: 96, c: "#ff9a8a" }, { t: "FOR INDIA'S WOMEN", s: 62, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.6, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "ONE NIGHT", s: 88, c: "#ffd36a" }, { t: "COULD CHANGE INDIA", s: 62, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 4.54 – 14.47  Rajya Sabha: 177 in favour, 65 against =================== */
const K2: Key[] = [
  { t: 4.54, pos: [-1.2, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 14.47, pos: [-0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 4.8, 5.35, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 6.5, 7.05, Easing.out(Easing.back(1.7)));
  const tK = seg(t, 11.18, 11.73, Easing.out(Easing.back(1.7)));
  const grow = seg(t, 5.95, 8.2, Easing.out(Easing.cubic));
  return (<>
    <Cam t={t} keys={K2} impacts={[[4.8, 0.08], [11.3, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#14202e" b="#0f1824" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#182636" line={0} />
    {/* the upper-house chamber: desks, the vote tally bars rising */}
    <Box p={[-6.4, 1.0, -5.4]} s={[5.4, 0.35, 2.0]} color="#3a2a3a" line={2} />
    <Box p={[6.4, 1.0, -5.4]} s={[5.4, 0.35, 2.0]} color="#3a2a3a" line={2} />
    <Box p={[-6.4, 1.5, -5.4]} s={[1.6, 0.9, 1.4]} color="#f5f7fa" line={1} />
    <Box p={[6.4, 1.5, -5.4]} s={[1.6, 0.9, 1.4]} color="#dfe8ff" line={1} />
    {/* tally bars: green 177 vs red 65, growing with the count */}
    <Box p={[-3.4, 1.77 * grow, -8.2]} s={[2.6, 3.54 * grow + 0.01, 0.8]} color="#2fd46a" line={2} />
    <Box p={[3.4, 0.65 * grow, -8.2]} s={[2.6, 1.3 * grow + 0.01, 0.8]} color="#e5233a" line={2} />
    <Box p={[0, 0.18, -8.2]} s={[11.5, 0.36, 1.0]} color="#f5f7fa" line={1} />
    <Person p={[-5.6, 0, -4.2]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -4.2]} h={3.7} look={official2} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 && t < 11.18 ? <group position={[0, 13.2, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "RAJYA SABHA", s: 80, c: "#ffd36a" }, { t: "THE UPPER HOUSE", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 11.18 ? <group position={[0, 9.6, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="AFTER 16 HOURS OF DEBATE" bg="#2a0f14" fg="#ff9a8a" size={64} frame="#e5233a" /></group> : null}
    {tK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[tK, tK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "177 IN FAVOUR", s: 76, c: "#7dff9a" }, { t: "65 AGAINST", s: 76, c: "#ff9a8a" }]} /></group> : null}
  </>);
};

/* =================== S3 14.47 – 18.55  Lok Sabha: 363 to 166 =================== */
const K3: Key[] = [
  { t: 14.47, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 18.55, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 14.9, 15.45, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 16.02, 16.57, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[15.0, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#0f2418" b="#0a1a10" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#122e1c" line={0} />
    {/* the lower house says yes: green chamber, cheering MPs */}
    <Parliament p={[0, 0, -9.4]} color="#1e4a2e" dome="#2fd46a" />
    <Glow p={[0, 6.5, -9.0]} r={3.2} color="#2fd46a" o={0.3} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={mpWoman} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={mpWoman2} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#2fd46a" lines={[{ t: "363 TO 166", s: 88, c: "#7dff9a" }, { t: "LOWER HOUSE SAYS YES", s: 62, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.4, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="CLEARED TUESDAY, DEC 1" bg="#2a0f14" fg="#ffd36a" size={68} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S4 18.55 – 25.15  delimitation: new boundaries for 2029 =================== */
const K4: Key[] = [
  { t: 18.55, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 25.15, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 20.0, 20.55, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 23.55, 24.1, Easing.out(Easing.back(1.7)));
  const seats = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  return (<>
    <Cam t={t} keys={K4} impacts={[[20.1, 0.08]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#241708" b="#1a1005" unit={2.6} w={60} d={52} />
    <BrickWall p={[0, 5.8, -10.4]} s={[27, 11.6]} a="#4a3421" b="#38260f" />
    {/* the map redraw: a grid of constituency blocks, gold ones shifting */}
    {seats.map((i) => (
      <group key={i}>
        <Box p={[-7.2 + i * 1.6, 2.6, -7.6]} s={[1.3, 1.3, 0.5]} color={i % 3 === 0 ? "#c9a227" : "#3a3a4a"} line={2} />
        <Box p={[-7.2 + i * 1.6, 4.4, -7.6]} s={[1.3, 1.3, 0.5]} color={i % 3 === 1 ? "#c9a227" : "#2c2c44"} line={2} />
      </group>
    ))}
    <Box p={[0, 0.9, -7.6]} s={[17.5, 0.3, 0.6]} color="#f5f7fa" line={1} />
    <Person p={[-5.2, 0, -4.2]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.2, 0, -4.2]} h={3.7} look={mpWoman} f={f} pose={{ mood: "smile", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 && t < 23.55 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "FRESH DELIMITATION", s: 72, c: "#ffd36a" }, { t: "NEW BOUNDARIES", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="FOR THE 2029 ELECTION" bg="#2a0f14" fg="#8ae8ff" size={68} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S5 25.15 – 29.87  Parliament grows: 550 to 850 seats =================== */
const K5: Key[] = [
  { t: 25.15, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 29.87, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 28.6, 29.15, Easing.out(Easing.back(1.7)));
  const grow = seg(t, 26.13, 28.6, Easing.out(Easing.cubic));
  return (<>
    <Cam t={t} keys={K5} impacts={[[28.7, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#200f16" b="#180a10" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2a1218" line={0} />
    {/* the seat bars: 550 stays, 850 grows past it */}
    <Box p={[-4.2, 2.75, -8.2]} s={[3.2, 5.5, 0.8]} color="#8ae8ff" line={2} />
    <Box p={[-4.2, 5.85, -8.2]} s={[3.2, 0.7, 0.9]} color="#f5f7fa" line={1} />
    <Box p={[4.2, (5.5 + 3.0 * grow) / 2, -8.2]} s={[3.2, 5.5 + 3.0 * grow, 0.8]} color="#c9a227" line={2} />
    <Box p={[4.2, 5.85 + 3.0 * grow, -8.2]} s={[3.2, 0.7, 0.9]} color="#f5f7fa" line={1} />
    <Box p={[0, 0.18, -8.2]} s={[19.5, 0.36, 1.0]} color="#f5f7fa" line={1} />
    <Person p={[-7.6, 0, -4.2]} h={3.7} look={mpMan} f={f} pose={{ mood: "smile", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[7.6, 0, -4.2]} h={3.7} look={official2} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "550 TO 850", s: 88, c: "#ffd36a" }, { t: "SEATS IN PARLIAMENT", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 29.87 – 37.15  not law yet: 14 of 28 states must ratify =================== */
const K6: Key[] = [
  { t: 29.87, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 37.15, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 31.03, 31.58, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 32.09, 32.64, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 35.85, 36.4, Easing.out(Easing.back(1.7)));
  const states = Array.from({ length: 28 }, (_, i) => i);
  return (<>
    <Cam t={t} keys={K6} impacts={[[31.1, 0.08], [35.9, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#14202e" b="#0f1824" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#182636" line={0} />
    {/* 28 state blocks: the first 14 gold, the rest waiting grey */}
    {states.map((i) => (
      <Box key={i} p={[-7.8 + (i % 14) * 1.2, i < 14 ? 4.6 : 3.0, -7.8]} s={[1.0, 1.3, 0.5]} color={i < 14 ? "#c9a227" : "#3a3a4a"} line={2} />
    ))}
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={official} f={f} pose={{ mood: "worry", arms: "head", lookX: 0.5, nerv: 0.35, sweat: 0.4 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={mpWoman2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    {bK > 0.02 && t < 32.09 ? <group position={[0, 13.2, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT LAW YET", s: 84, c: "#ff9a8a" }, { t: "STATES MUST AGREE", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 35.85 ? <group position={[0, 9.9, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="14 OF 28 STATES MUST RATIFY" bg="#101828" fg="#ffd36a" size={60} frame="#c9a227" /></group> : null}
    {s2K > 0.02 ? <group position={[0, 6.9, -9.4]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="THEN THE PRESIDENT SIGNS" bg="#101828" fg="#8ae8ff" size={64} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S7 37.15 – 41.26  the clash: opposition cries gerrymandering =================== */
const K7: Key[] = [
  { t: 37.15, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 41.26, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 38.89, 39.44, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 40.5, 41.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[39.0, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241016" b="#1a0a10" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2a1218" line={0} />
    {/* the face-off: opposition MP angry and pointing, minister calm */}
    <Box p={[0, 1.0, -5.2]} s={[9.2, 0.35, 2.2]} color="#3a2a3a" line={2} />
    <Person p={[-4.6, 0, -4.2]} h={3.7} look={official2} f={f} pose={{ mood: "angry", arms: "point", armK: 1, armR: [1.1, 0.5], lookX: 0.5, nerv: 0.3 }} />
    <Person p={[4.6, 0, -4.2]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: -0.5 }} />
    {bK > 0.02 && t < 40.5 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "GERRYMANDERING?", s: 76, c: "#ff9a8a" }, { t: "THE OPPOSITION ASKS", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="GOVERNMENT DENIES IT" bg="#101828" fg="#8ae8ff" size={72} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S8 41.26 – 46.97  closing: one-third of the seats =================== */
const K8: Key[] = [
  { t: 41.26, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 46.97, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S8 = ({ t, f }: Ctx) => {
  const bK = seg(t, 42.0, 42.55, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 43.37, 43.92, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 45.6, 46.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={3.2} color="#ffd36a" o={0.4} />
    {/* dawn over the capital: parliament centre, low wings — brand sign sits
        high at y=8.2, clear of every building (fb26 lesson) */}
    <Parliament p={[0, 0, -9.0]} />
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Person p={[-5.4, 0, -5.2]} h={3.85} look={mpWoman} f={f} pose={{ mood: "smile", arms: "up", lookX: 0.5 }} />
    <Person p={[5.4, 0, -5.2]} h={3.85} look={mpWoman2} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 43.37 ? <group position={[0, 12.4, -10.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "ONE-THIRD", s: 84, c: "#ffd36a" }, { t: "OF THE SEATS", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 45.6 ? <group position={[0, 9.4, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="A NEW MAP FOR INDIA" bg="#101828" fg="#8ae8ff" size={68} frame="#38b6d9" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 4.54, 14.47, 18.55, 25.15, 29.87, 37.15, 41.26, 46.97];
export const FbV32: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a0a18">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0e1622" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0f2418" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d1608" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#180a10">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0e1622" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#180a10" trans="flash">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0c1626">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 4.54 ? "rgba(255,90,90,.05)" : t < 14.47 ? "rgba(120,190,255,.06)" : t < 18.55 ? "rgba(60,200,120,.06)" : t < 25.15 ? "rgba(255,200,110,.06)" : t < 29.87 ? "rgba(255,90,90,.05)" : t < 37.15 ? "rgba(120,190,255,.06)" : t < 41.26 ? "rgba(255,90,90,.05)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
