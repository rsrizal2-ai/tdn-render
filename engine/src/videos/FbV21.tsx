// FB REEL #21 — "3,915 Declared Dead — Nepal's Flood Toll Now 5,366":
// On Thursday 3 Dec 2026 Nepal formally declared 3,915 people missing in
// the August floods dead, taking the official death toll to 5,366. The
// flood was 26 Aug: a glacier collapsed high in the Himalayas and a wall
// of water tore through the Bhotekoshi valley on the Nepal-China border.
// 3,292 of the declared dead were Nepali, 623 were foreigners from 19
// countries, including 69 Americans. Nepal changed its law in October so
// the wait to declare a missing person dead fell from 12 years to about
// six weeks — letting families get death certificates, hold last rites
// and claim insurance. 1,370 people are still listed as missing.
// Verified 4 Dec 2026 (CNN 3 Dec; AFP via Straits Times/TBS; BBC via
// aroundprague; ANI via newkerala — full list in kit story.md).
// 9:16 720x1280 30fps, 1301 frames (43.27 s voiceover). Production only — parent releases.
// CUTS = [0, 5.69, 14.19, 18.93, 23.16, 30.42, 36.95, 43.27].
// S1 hook / S2 the flood / S3 the wait / S4 payoff: the toll is 5,366 /
// S5 the breakdown / S6 the law changed / S7 closing: 1,370 still missing
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane, BrickWall } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3, Desk } from "../style/kit";
import { Floor, Glow, Plant, Chair } from "../style/props";
import { Cam, Key, Stars, Extrude, Lectern, PressCam, Globe, Bench } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const mourner: Look = { skin: "#d9a06a", body: "#3a2a4a", outfit: "suit", tie: "#f5f7fa", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const father: Look = { skin: "#e8b98d", body: "#5a3a1e", outfit: "suit", tie: "#f5f7fa", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const official: Look = { skin: "#f2c894", body: "#1d2f4d", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const traveller: Look = { skin: "#c98f5f", body: "#c25a1e", outfit: "suit", tie: "#f5f7fa", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };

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
/* a mountain silhouette with a snow cap, face to camera */
const Mountain: React.FC<{ p: V3; w?: number; h?: number; color?: string; snow?: boolean }> = ({ p, w = 14, h = 10, color = "#2c3a55", snow = true }) => (
  <group position={p}>
    <Extrude pts={[[-w / 2, 0], [0, h], [w / 2, 0]]} depth={0.8} color={color} line={2} />
    {snow ? <Extrude pts={[[-w * 0.16, h * 0.62], [0, h], [w * 0.16, h * 0.62]]} depth={0.9} color="#e8eef8" p={[0, 0, 0.1]} line={1} /> : null}
  </group>
);
/* a text label pasted on a book's front page (transparent, text only) */
const BookLabel: React.FC<{ p: V3; text: string; sub: string; color: string; strike?: boolean }> = ({ p, text, sub, color, strike }) => (
  <CanvasPlane p={p} s={[2.7, 3.5]} px={[512, 640]} draw={(c, W, H) => {
    c.clearRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    c.fillStyle = color; c.font = "900 92px Inter, Arial";
    c.fillText(text, W / 2, H / 2 - 60);
    if (strike) { c.strokeStyle = "#e5233a"; c.lineWidth = 14; c.beginPath(); c.moveTo(60, H / 2 - 60); c.lineTo(W - 60, H / 2 - 60); c.stroke(); }
    c.fillStyle = "#3a3a4a"; c.font = "900 54px Inter, Arial";
    c.fillText(sub, W / 2, H / 2 + 60);
  }} />
);

const House: React.FC<{ p: V3; tilt?: number; color?: string }> = ({ p, tilt = 0, color = "#8a5a32" }) => (
  <group position={p} rotation={[0, 0, tilt]}>
    <Box p={[0, 0.9, 0]} s={[2.6, 1.8, 2.0]} color={color} line={2} />
    <Box p={[0, 2.15, 0]} s={[3.0, 0.9, 2.3]} color="#a0202e" rot={[0, 0, 0]} line={2} />
    <Box p={[0, 0.9, 1.02]} s={[0.7, 1.2, 0.08]} color="#2b2b45" line={1} />
  </group>
);

/* =================== S1 0 – 5.69  hook: 3,915 declared dead =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 5.69, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 3.72, 4.27, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.6, 0.09]]} />
    <Lights warm="#dfe8ff" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#141428" b="#101024" unit={2.6} w={56} d={46} />
    {/* night valley: two dark peaks, flood water across the floor */}
    <Mountain p={[-7.5, 0, -9.5]} w={15} h={11} color="#232c44" />
    <Mountain p={[7.5, 0, -9.5]} w={14} h={9} color="#1d2538" />
    <Box p={[0, 0.5, -6.5]} s={[30, 1.0, 6.0]} color="#1c4a7a" line={1} />
    <Box p={[0, 1.05, -6.5]} s={[30, 0.12, 6.0]} color="#7ec8ff" line={0} />
    <House p={[-6.8, 0.9, -5.2]} tilt={0.35} color="#6e4525" />
    <House p={[6.6, 0.9, -5.4]} tilt={-0.3} color="#5a3a1e" />
    <Glow p={[0, 4.5, -6.5]} r={3.4} color="#7ec8ff" o={0.25} />
    <Person p={[-4.2, 0, -4.2]} h={3.7} look={mourner} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.4, nerv: 0.3 }} />
    <Person p={[4.2, 0, -4.2]} h={3.7} look={father} f={f} pose={{ mood: "worry", arms: "head", lookX: -0.5, hunch: 0.35, nerv: 0.35, sweat: 0.3 }} />
    {bK > 0.02 && t < 3.72 ? <group position={[0, 12.6, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "3,915", s: 96, c: "#f5f7fa" }, { t: "DECLARED DEAD", s: 72, c: "#ff9a8a" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 8.6, -9.6]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "MISSING", s: 76, c: "#8ae8ff" }, { t: "SINCE AUGUST", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 5.69 – 14.19  the flood: glacier collapses, wall of water =================== */
const K2: Key[] = [
  { t: 5.69, pos: [-1.2, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 14.19, pos: [-0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const sK = seg(t, 5.84, 6.39, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 9.0, 9.55, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 12.62, 13.17, Easing.out(Easing.back(1.7)));
  /* the glacier slab slides down the left peak, then the wave wall rolls in */
  const slide = seg(t, 6.97, 9.0, Easing.inOut(Easing.cubic));
  const waveZ = lerp(-9.2, -4.6, seg(t, 9.0, 12.6, Easing.inOut(Easing.cubic)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[7.0, 0.09], [9.1, 0.1]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#1a1428" b="#140f20" unit={2.6} w={58} d={48} />
    <Mountain p={[-7.0, 0, -9.5]} w={15} h={11} color="#2c3a55" />
    <Mountain p={[7.5, 0, -9.5]} w={13} h={8.5} color="#232c44" />
    {/* the collapsing glacier slab, riding down the left peak */}
    <Box p={[-7.0, lerp(9.8, 5.4, slide), -8.6]} s={[6.5, 2.4, 1.0]} color="#dceefc" rot={[0, 0, slide * 0.18]} line={2} />
    <Box p={[-7.0, lerp(8.5, 4.2, slide), -8.4]} s={[4.5, 1.6, 1.0]} color="#b8dcf5" rot={[0, 0, slide * 0.22]} line={1} />
    {/* the wave wall rolling down the valley */}
    <Box p={[0, 2.4, waveZ]} s={[26, 4.4, 1.4]} color="#2a6db0" line={2} />
    <Box p={[0, 4.7, waveZ]} s={[26, 0.35, 1.5]} color="#e8f4ff" line={0} />
    <Glow p={[0, 3.0, waveZ + 0.8]} r={4.0} color="#38b6d9" o={0.3} />
    <House p={[-6.4, 0.9, -5.6]} tilt={0.3} color="#8a5a32" />
    <House p={[0.4, 0.9, -5.8]} tilt={-0.22} color="#6e4525" />
    <House p={[6.8, 0.9, -5.6]} tilt={0.42} color="#5a3a1e" />
    <Person p={[-4.4, 0, -4.0]} h={3.7} look={father} f={f} pose={{ mood: "shock", arms: "up", lookX: 0.5, nerv: 0.5, sweat: 0.4 }} />
    <Person p={[4.6, 0, -4.0]} h={3.7} look={mourner} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.5, nerv: 0.5 }} />
    {sK > 0.02 && t < 9.0 ? <group position={[0, 12.8, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[9.6, 0.95]} text="AUGUST 26" bg="#2a0f14" fg="#ff9a8a" size={96} frame="#e5233a" /></group> : null}
    {bK > 0.02 && t < 12.62 ? <group position={[0, 10.4, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "BHOTEKOSHI", s: 76, c: "#8ae8ff" }, { t: "VALLEY", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 ? <group position={[0, 6.9, -9.4]} scale={[s2K, s2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "THOUSANDS OF HOMES", s: 56, c: "#ff9a8a" }, { t: "SWEPT AWAY", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 14.19 – 18.93  the wait: three months, no answers =================== */
const K3: Key[] = [
  { t: 14.19, pos: [1.2, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 18.93, pos: [0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 16.13, 16.68, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 17.84, 18.39, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[16.2, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#14202e" b="#0f1824" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#182636" line={0} />
    {/* the waiting room: a bench, two chairs, an empty notice board */}
    <Bench p={[-3.4, 0, -4.6]} rotY={0.08} />
    <Chair p={[3.8, 0, -4.6]} rotY={-0.5} color="#3b4a8a" />
    <Box p={[0, 7.4, -10.2]} s={[9.0, 5.0, 0.3]} color="#e8e4d8" line={2} />
    <Box p={[-2.2, 7.4, -10.0]} s={[3.2, 3.6, 0.1]} color="#c9c2b0" line={1} />
    <Box p={[2.2, 7.4, -10.0]} s={[3.2, 3.6, 0.1]} color="#c9c2b0" line={1} />
    <Person p={[-3.4, 0, -3.2]} h={3.7} look={father} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4, hunch: 0.45, nerv: 0.3 }} />
    <Person p={[3.8, 0, -3.2]} h={3.7} look={mourner} f={f} pose={{ mood: "worry", arms: "head", lookX: -0.4, hunch: 0.4, nerv: 0.35, sweat: 0.3 }} />
    <Person p={[0, 0, -5.4]} h={3.6} look={traveller} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.2, hunch: 0.4 }} />
    {bK > 0.02 && t < 17.84 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "NO BODIES", s: 80, c: "#ffd36a" }, { t: "NO ANSWERS", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 8.4, -9.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="NO DEATH CERTIFICATES" bg="#2a0f14" fg="#ff9a8a" size={64} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S4 18.93 – 23.16  payoff: the official toll is 5,366 =================== */
const K4: Key[] = [
  { t: 18.93, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 23.16, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 19.15, 19.7, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 20.74, 21.29, Easing.out(Easing.back(2.2)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[19.3, 0.09], [20.8, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    {/* the announcement: the disaster chief at the lectern, cameras rolling */}
    <Box p={[0, 7.2, -9.8]} s={[10.5, 5.2, 0.3]} color="#0b0d1a" line={2} />
    <Glow p={[0, 7.2, -9.2]} r={3.4} color="#38b6d9" o={0.25} />
    <Lectern p={[2.9, 0, -4.6]} h={2.3} color="#1d2f4d" label="NDRRMA" />
    <Person p={[-1.9, 0, -5.0]} h={3.85} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.4 }} />
    <Person p={[-5.2, 0, -4.4]} h={3.7} look={traveller} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.2, 0, -4.4]} h={3.7} look={father} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    <PressCam p={[-8.6, 1.4, -3.4]} s={1.6} />
    <PressCam p={[8.6, 1.4, -3.4]} s={1.6} />
    {bK > 0.02 && t < 20.74 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "DEATH TOLL", s: 72, c: "#ff9a8a" }, { t: "5,366", s: 96, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 7.2, -9.4]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={11.5} text="OFFICIAL" color="#2fd46a" /></group> : null}
  </>);
};

/* =================== S5 23.16 – 30.42  the breakdown: who they were =================== */
const K5: Key[] = [
  { t: 23.16, pos: [-1.0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 30.42, pos: [-0.6, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 23.35, 23.9, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 26.18, 26.73, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 29.05, 29.6, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[23.5, 0.09], [26.3, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#200f16" b="#180a10" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2a1218" line={0} />
    {/* two groups, one valley: Nepali families on the left, foreign travellers on the right */}
    <Mountain p={[-8.0, 0, -9.8]} w={11} h={8} color="#33202a" />
    <Mountain p={[8.0, 0, -9.8]} w={11} h={7.5} color="#2a1a24" />
    <Globe p={[5.6, 5.6, -6.2]} r={1.7} />
    <Person p={[-5.6, 0, -4.2]} h={3.7} look={father} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.35 }} />
    <Person p={[-2.6, 0, -4.6]} h={3.7} look={mourner} f={f} pose={{ mood: "worry", arms: "head", lookX: 0.4, hunch: 0.3, nerv: 0.3 }} />
    <Person p={[3.4, 0, -4.2]} h={3.7} look={traveller} f={f} pose={{ mood: "gulp", arms: "hold", lookX: -0.4, nerv: 0.35 }} />
    <Person p={[6.2, 0, -4.6]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    {bK > 0.02 && t < 26.18 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "3,292", s: 88, c: "#ffd36a" }, { t: "NEPALI", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 29.05 ? <group position={[0, 9.9, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.95]} text="623 FOREIGNERS" bg="#101828" fg="#8ae8ff" size={84} frame="#38b6d9" /></group> : null}
    {s2K > 0.02 ? <group position={[0, 6.9, -9.4]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="69 AMERICANS" bg="#2a0f14" fg="#ff9a8a" size={80} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S6 30.42 – 36.95  the law: twelve years became six weeks =================== */
const K6: Key[] = [
  { t: 30.42, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 36.95, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const sK = seg(t, 30.59, 31.14, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 35.16, 35.71, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 36.13, 36.68, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[35.3, 0.08]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#241708" b="#1a1005" unit={2.6} w={60} d={52} />
    <BrickWall p={[0, 5.8, -10.4]} s={[27, 11.6]} a="#4a3421" b="#38260f" />
    {/* the law book on the desk: old rule crossed out, new rule stamped in */}
    <Desk p={[0, 0, -4.6]} w={7.2} top="#e9edf7" leg="#aab7dc" />
    <Box p={[-1.4, 1.5, -4.6]} s={[3.4, 4.2, 0.5]} color="#a0202e" line={2} />
    <Box p={[-1.4, 1.5, -4.32]} s={[2.9, 3.7, 0.1]} color="#f5f2e6" line={1} />
    <BookLabel p={[-1.4, 1.5, -4.24]} text="12 YEARS" sub="OLD RULE" color="#8a1420" strike />
    <Box p={[2.2, 1.5, -4.6]} s={[3.4, 4.2, 0.5]} color="#1d7a4a" line={2} />
    <Box p={[2.2, 1.5, -4.32]} s={[2.9, 3.7, 0.1]} color="#f5f2e6" line={1} />
    <BookLabel p={[2.2, 1.5, -4.24]} text="6 WEEKS" sub="NEW RULE" color="#1d7a4a" />
    <Glow p={[2.2, 3.2, -4.2]} r={2.2} color="#2fd46a" o={0.3} />
    <Person p={[-5.6, 0, -4.2]} h={3.8} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.8, 0, -4.2]} h={3.8} look={father} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5, hunch: 0.3 }} />
    {sK > 0.02 && t < 35.16 ? <group position={[0, 12.9, -10.2]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.4, 0.95]} text="LAW CHANGED" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" /></group> : null}
    {bK > 0.02 && t < 36.13 ? <group position={[0, 9.9, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "12 YEARS", s: 84, c: "#ff9a8a" }, { t: "TO DECLARE THE DEAD", s: 52, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 ? <group position={[0, 6.9, -9.4]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="NOW 6 WEEKS" bg="#101828" fg="#2fd46a" size={84} frame="#2fd46a" /></group> : null}
  </>);
};

/* =================== S7 36.95 – 43.27  closing: 1,370 still missing =================== */
const K7: Key[] = [
  { t: 36.95, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 43.27, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 37.32, 37.87, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 41.78, 42.33, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    {/* dawn over the valley: the peaks stand, the water is still */}
    <Mountain p={[-7.5, 0, -10.5]} w={15} h={10} color="#2c3a55" />
    <Mountain p={[7.5, 0, -10.5]} w={14} h={8.5} color="#232c44" />
    <Glow p={[0, 8.5, -9.5]} r={4.2} color="#ffd36a" o={0.45} />
    <Ball p={[0, 8.6, -9.6]} r={1.6} color="#ffd36a" />
    <Box p={[0, 0.5, -6.5]} s={[30, 1.0, 6.0]} color="#1c4a7a" line={1} />
    <Person p={[-5.4, 0, -5.2]} h={3.85} look={father} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5, hunch: 0.35 }} />
    <Person p={[5.4, 0, -5.2]} h={3.85} look={mourner} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5, hunch: 0.35 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 41.78 ? <group position={[0, 12.4, -10.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "1,370", s: 88, c: "#8ae8ff" }, { t: "STILL MISSING", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 3.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 5.69, 14.19, 18.93, 23.16, 30.42, 36.95, 43.27];
export const FbV21: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a0a18">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#120e20" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0e1622">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d1608" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#180a10" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#170e04">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0c1626">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 5.69 ? "rgba(120,190,255,.06)" : t < 14.19 ? "rgba(255,90,90,.05)" : t < 18.93 ? "rgba(120,190,255,.06)" : t < 23.16 ? "rgba(255,200,110,.06)" : t < 30.42 ? "rgba(255,90,90,.05)" : t < 36.95 ? "rgba(255,200,110,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
