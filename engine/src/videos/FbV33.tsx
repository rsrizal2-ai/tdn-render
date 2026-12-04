// FB REEL #33 — "€112 Billion. One Summer Did That."
// Catch-up kit for the FB 07:00 slot missed on 5 Dec 2026 (guard error in
// the 07:00 session + FB #28 kit lost). Story: a study published 3 Dec 2026
// in Communications Earth & Environment (Sehrish Usman, University of
// Mannheim, with European Central Bank co-authors and Maximilian Kotz,
// Barcelona Supercomputing Center) estimates the EU's economic losses from
// summer 2026 — the hottest summer Europe has ever recorded — at
// €111.8 billion (≈€112B) for 2026: heatwaves €58B, droughts €50B, floods
// €4B; two-thirds of Europe's regions hit (vs one-quarter in 2025), 630
// regions with heatwaves (>6x last year); losses ~160% above 2025; the bill
// keeps compounding to a projected €304B by 2030, and the authors warn the
// true cost is likely higher (wildfires and overlapping events excluded).
// Verified 5 Dec 2026 (TML News 4 Dec; Le Monde 4 Dec; WSJ 4 Dec ($121.4B);
// Nature Asia press release 3 Dec — all agree on €111.8B / €58B / €50B /
// €4B / two-thirds / 630 / +160% / €304B by 2030). The France-vs-Germany
// "hardest hit" ranking differs between outlets (different measures), so
// the script does not rank countries.
// 9:16 720x1280 30fps, 1308 frames (43.53 s voiceover). Production only — parent releases.
// CUTS = [0, 2.03, 7.14, 10.36, 13.65, 19.87, 23.72, 29.66, 37.85, 43.53].
// S1 hook €112B / S2 hottest summer ever (thermometer) / S3 heatwaves €58B /
// S4 drought €50B + floods €4B / S5 two-thirds + 630 regions / S6 +160% bars /
// S7 the bill keeps growing (crops, roads, supply chains) / S8 €304B by 2030 /
// S9 closing: one summer — what will the next one cost?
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
const farmer: Look = { skin: "#e8b98d", body: "#5a7a2a", outfit: "shirt", shirt: "#e8e0c8", hair: "short", hairColor: "#4a3520", shoe: "#0c0c12" };
const banker: Look = { skin: "#f2c894", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const banker2: Look = { skin: "#c98f5f", body: "#3a3a4a", outfit: "blazer", hair: "grey", hairColor: "#f0f0f0", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV32/FbV26) ---------- */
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

/* ---------- shared props (same as FbV32) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);

/* =================== S1 0 – 2.03  hook: €112 billion =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 2.03, pos: [0, 4.2, 16.6], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.55, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#2a1408" b="#1f0f05" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#33190a" line={0} />
    {/* a huge low sun over a European skyline */}
    <Glow p={[0, 7.6, -10.6]} r={5.2} color="#ff7a2a" o={0.55} />
    <Glow p={[0, 7.6, -10.5]} r={2.6} color="#ffd36a" o={0.6} />
    <Building p={[-8.8, 0, -11.5]} s={[3.8, 8.0, 3]} color="#241228" seed={4} />
    <Building p={[8.8, 0, -11.5]} s={[3.6, 9.5, 3]} color="#1d1024" seed={9} />
    <Building p={[-5.2, 0, -12.5]} s={[3.0, 5.5, 3]} color="#2a1830" seed={6} />
    <Building p={[5.4, 0, -12.5]} s={[3.0, 6.5, 3]} color="#2a1830" seed={2} />
    <Person p={[-4.6, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "smile", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -4.2]} h={3.7} look={woman} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5, sweat: 0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.7, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#2a0d05" frame="#ff7a2a" lines={[{ t: "€112 BILLION", s: 100, c: "#ffb37a" }, { t: "ONE SUMMER", s: 66, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 2.03 – 7.14  the hottest summer ever recorded =================== */
const K2: Key[] = [
  { t: 2.03, pos: [-1.2, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 7.14, pos: [-0.8, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 4.4, 4.95, Easing.out(Easing.back(1.7)));
  const rise = seg(t, 2.7, 6.4, Easing.out(Easing.cubic));
  const mh = 1.1 + 6.1 * rise;
  return (<>
    <Cam t={t} keys={K2} impacts={[[4.5, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#33200c" b="#261806" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#40260d" line={0} />
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.0, 3]} color="#33203a" seed={5} />
    <Building p={[-5.6, 0, -12.5]} s={[3.0, 5.0, 3]} color="#3a2430" seed={8} />
    <Glow p={[-4.5, 8.8, -10.6]} r={3.4} color="#ff9a3c" o={0.45} />
    {/* the giant thermometer: glass tube, red mercury climbing, bulb at the base */}
    <Box p={[6.1, 4.9, -8.2]} s={[1.15, 8.2, 0.7]} color="#e8eef7" line={2} />
    <Box p={[6.1, 0.95 + mh / 2, -8.12]} s={[0.62, mh, 0.75]} color="#e5233a" line={0} />
    <Cyl p={[6.1, 0.85, -8.2]} rt={1.0} rb={1.0} h={0.75} color="#e5233a" line={2} />
    <Box p={[6.1, 9.2, -8.2]} s={[1.55, 0.35, 0.8]} color="#f5f7fa" line={1} />
    {[0, 1, 2, 3].map((i) => (
      <Box key={i} p={[5.3, 2.3 + i * 1.7, -8.05]} s={[0.5, 0.14, 0.78]} color="#f5f7fa" line={0} />
    ))}
    <Person p={[-5.2, 0, -4.2]} h={3.7} look={woman} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0.5, sweat: 0.75 }} />
    <Person p={[1.4, 0, -4.0]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.6 }} />
    {bK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "HOTTEST SUMMER", s: 84, c: "#ff9a8a" }, { t: "EVER RECORDED", s: 76, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 7.14 – 10.36  heatwaves: €58 billion =================== */
const K3: Key[] = [
  { t: 7.14, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 10.36, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 7.45, 8.0, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[7.6, 0.09]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#6a3a14" b="#54300f" unit={2.6} w={58} d={48} />
    <BrickWall p={[0, 5.8, -10.4]} s={[27, 11.6]} a="#7a3c16" b="#5e2d0e" />
    <Glow p={[0, 8.6, -10.6]} r={5.6} color="#ff7a2a" o={0.6} />
    <Glow p={[0, 8.6, -10.5]} r={2.8} color="#ffd36a" o={0.65} />
    <Plant p={[-8.8, 0, -4.6]} />
    <Plant p={[8.8, 0, -4.6]} />
    <Person p={[-4.8, 0, -4.2]} h={3.7} look={farmer} f={f} pose={{ mood: "worry", arms: "head", lookX: 0.5, sweat: 0.9, nerv: 0.3 }} />
    <Person p={[4.8, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5, sweat: 0.6 }} />
    {bK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "HEATWAVES", s: 92, c: "#ff9a8a" }, { t: "€58 BILLION", s: 88, c: "#ffd36a" }]} /></group> : null}
  </>);
};

/* =================== S4 10.36 – 13.65  drought €50B, floods €4B =================== */
const K4: Key[] = [
  { t: 10.36, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 13.65, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 10.65, 11.2, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 12.35, 12.9, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[10.8, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#5e4517" b="#4a3511" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#4a3410" line={0} />
    {/* left: cracked dry field — right: flood water slab with a rooftop poking out */}
    <Plant p={[-8.6, 0, -5.2]} />
    <Plant p={[-6.4, 0, -7.4]} />
    <Box p={[5.9, 0.35, -6.6]} s={[10.5, 0.7, 7.5]} color="#1e5e8f" line={2} />
    <Box p={[7.6, 1.15, -7.2]} s={[2.6, 0.9, 2.2]} color="#8a3b2a" line={2} />
    <Box p={[7.6, 1.85, -7.2]} s={[3.1, 0.5, 2.6]} color="#5e2d0e" line={2} />
    <Person p={[-4.9, 0, -4.2]} h={3.7} look={farmer} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0.5, sweat: 0.5 }} />
    <Person p={[1.8, 0, -3.9]} h={3.7} look={woman} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.6 }} />
    {bK > 0.02 && t < 12.35 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#241203" frame="#e8a33c" lines={[{ t: "DROUGHT", s: 92, c: "#ffcf7a" }, { t: "€50 BILLION", s: 88, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0a2436" frame="#38b6d9" lines={[{ t: "FLOODS", s: 92, c: "#8ae8ff" }, { t: "€4 BILLION", s: 88, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 13.65 – 19.87  two-thirds of regions hit; 630 in heatwaves =================== */
const K5: Key[] = [
  { t: 13.65, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 19.87, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 14.0, 14.55, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 16.55, 17.1, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 18.4, 18.95, Easing.out(Easing.back(1.7)));
  const cells = Array.from({ length: 30 }, (_, i) => i);
  return (<>
    <Cam t={t} keys={K5} impacts={[[14.15, 0.08], [16.7, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#14202e" b="#0f1824" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#182636" line={0} />
    {/* the region wall: 30 blocks — 20 scorched orange (hit), 10 grey-blue (spared) */}
    {cells.map((i) => (
      <Box key={i} p={[-8.1 + (i % 10) * 1.8, 6.9 - Math.floor(i / 10) * 1.9, -8.4]} s={[1.5, 1.6, 0.5]} color={i < 20 ? (i % 3 === 0 ? "#ef7a35" : "#d94f26") : "#33465e"} line={2} />
    ))}
    <Box p={[0, 0.9, -8.4]} s={[19.5, 0.3, 0.6]} color="#f5f7fa" line={1} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={banker2} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 && t < 16.55 ? <group position={[0, 13.0, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5632a" lines={[{ t: "TWO-THIRDS", s: 88, c: "#ffb37a" }, { t: "OF EUROPE HIT", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 13.0, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "630 REGIONS", s: 88, c: "#ff9a8a" }, { t: "BAKED IN HEATWAVES", s: 62, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.7, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="SIX TIMES LAST YEAR" bg="#101828" fg="#ffd36a" size={68} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S6 19.87 – 23.72  losses +160% above 2025 =================== */
const K6: Key[] = [
  { t: 19.87, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 23.72, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 21.35, 21.9, Easing.out(Easing.back(1.7)));
  const grow = seg(t, 20.3, 22.4, Easing.out(Easing.cubic));
  const h26 = 2.2 + 3.5 * grow;
  return (<>
    <Cam t={t} keys={K6} impacts={[[21.5, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#1c1430" b="#150e24" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241a3e" line={0} />
    {/* the loss bars: 2025 stands at 2.2 — 2026 grows to 5.7 (2.6x = +160%) */}
    <Box p={[-4.2, 1.1, -8.2]} s={[3.2, 2.2, 0.8]} color="#5a7a9a" line={2} />
    <Box p={[-4.2, 2.38, -8.2]} s={[3.2, 0.55, 0.9]} color="#f5f7fa" line={1} />
    <Box p={[4.2, h26 / 2, -8.2]} s={[3.2, h26, 0.8]} color="#e5632a" line={2} />
    <Box p={[4.2, h26 + 0.28, -8.2]} s={[3.2, 0.55, 0.9]} color="#f5f7fa" line={1} />
    <Box p={[0, 0.18, -8.2]} s={[19.5, 0.36, 1.0]} color="#f5f7fa" line={1} />
    <Sign p={[-4.2, 0.62, -7.2]} s={[3.2, 0.85]} text="2025" bg="#101828" fg="#8ae8ff" size={76} frame="#38b6d9" />
    <Sign p={[4.2, 0.62, -7.2]} s={[3.2, 0.85]} text="2026" bg="#2a0d05" fg="#ffb37a" size={76} frame="#e5632a" />
    <Person p={[-5.6, 0, -4.2]} h={3.7} look={woman} f={f} pose={{ mood: "smile", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5632a" lines={[{ t: "+160%", s: 100, c: "#ffb37a" }, { t: "ABOVE LAST YEAR", s: 66, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S7 23.72 – 29.66  the bill keeps growing: crops, roads, supply chains =================== */
const K7: Key[] = [
  { t: 23.72, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 29.66, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const sK = seg(t, 24.55, 25.1, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 27.25, 27.8, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[24.7, 0.08], [27.4, 0.08]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#3a4a14" b="#2c380e" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2c3a10" line={0} />
    {/* the damaged chain: parched crop rows left, the supply road + truck right */}
    <Plant p={[-8.8, 0, -4.8]} />
    <Plant p={[-7.0, 0, -6.8]} />
    <Plant p={[-8.9, 0, -8.6]} />
    <Plant p={[-5.2, 0, -5.4]} />
    <Box p={[0, 0.07, -5.4]} s={[27, 0.14, 3.2]} color="#2c2c34" line={0} />
    {[-10, -5.5, -1, 3.5, 8].map((x, i) => (
      <Box key={i} p={[x, 0.16, -5.4]} s={[2.0, 0.05, 0.35]} color="#ffd36a" line={0} />
    ))}
    <Box p={[3.6, 2.6, -7.8]} s={[5.6, 3.0, 2.2]} color="#c9531e" line={2} />
    <Box p={[7.3, 2.0, -7.8]} s={[1.9, 1.9, 2.1]} color="#2a5e8f" line={2} />
    <Box p={[4.8, 0.85, -7.8]} s={[8.4, 0.5, 2.0]} color="#22222c" line={1} />
    <Box p={[1.7, 0.45, -7.8]} s={[0.95, 0.9, 2.25]} color="#101016" line={1} />
    <Box p={[4.9, 0.45, -7.8]} s={[0.95, 0.9, 2.25]} color="#101016" line={1} />
    <Box p={[7.5, 0.45, -7.8]} s={[0.95, 0.9, 2.25]} color="#101016" line={1} />
    <Person p={[-4.4, 0, -3.5]} h={3.7} look={farmer} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0.5, hunch: 0.3 }} />
    <Person p={[5.9, 0, -3.5]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.6 }} />
    {sK > 0.02 && t < 27.25 ? <group position={[0, 12.9, -10.2]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 1.0]} text="THE BILL KEEPS GROWING" bg="#2a0d05" fg="#ffb37a" size={72} frame="#e5632a" /></group> : null}
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "DAMAGED CROPS", s: 76, c: "#ffd36a" }, { t: "ROADS + SUPPLY CHAINS", s: 58, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S8 29.66 – 37.85  researchers project €304 billion by 2030 =================== */
const K8: Key[] = [
  { t: 29.66, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 37.85, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S8 = ({ t, f }: Ctx) => {
  const bK = seg(t, 31.55, 32.1, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 35.7, 36.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} impacts={[[31.7, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.6]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* the central bank: tower behind, gold columns + pediment in front */}
    <Building p={[0, 0, -12.2]} s={[7.5, 10.5, 3]} color="#1d2c49" seed={5} />
    {[-3.3, -1.1, 1.1, 3.3].map((x, i) => (
      <Cyl key={i} p={[x, 2.9, -8.6]} rt={0.32} rb={0.32} h={5.2} color="#d8c690" line={1} />
    ))}
    <Box p={[0, 5.9, -8.6]} s={[8.8, 0.8, 1.2]} color="#d8c690" line={2} />
    <Box p={[0, 0.25, -8.2]} s={[9.8, 0.5, 2.4]} color="#3a3a4a" line={1} />
    <Glow p={[0, 8.6, -9.6]} r={3.0} color="#ffd36a" o={0.3} />
    <Person p={[-5.6, 0, -4.2]} h={3.7} look={banker} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -4.2]} h={3.7} look={banker2} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "€304 BILLION", s: 96, c: "#ffd36a" }, { t: "BY 2030", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.4, 0.95]} text="THE TRUE COST IS LIKELY HIGHER" bg="#2a0f14" fg="#ff9a8a" size={54} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S9 37.85 – 43.53  closing: one summer — what will the next one cost? =================== */
const K9: Key[] = [
  { t: 37.85, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 43.53, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S9 = ({ t, f }: Ctx) => {
  const bK = seg(t, 38.35, 38.9, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 40.75, 41.3, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 42.45, 43.0, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K9} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[0, 6.8, -10.6]} r={4.4} color="#ff8a3c" o={0.4} />
    {/* dusk skyline — brand sign sits high at y=8.2, clear of every roofline (fb26 lesson) */}
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Building p={[0, 0, -13]} s={[4.2, 5.0, 3]} color="#1a2440" seed={11} />
    <Person p={[-5.2, 0, -5.2]} h={3.85} look={reporter} f={f} pose={{ mood: "smile", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.2, 0, -5.2]} h={3.85} look={woman} f={f} pose={{ mood: "smile", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 40.75 ? <group position={[0, 12.6, -10.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#ff7a2a" lines={[{ t: "ONE SUMMER.", s: 88, c: "#f5f7fa" }, { t: "€112 BILLION", s: 88, c: "#ffb37a" }]} /></group> : null}
    {sK > 0.02 && t < 42.45 ? <group position={[0, 9.6, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="WHAT WILL THE NEXT ONE COST?" bg="#101828" fg="#8ae8ff" size={64} frame="#38b6d9" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 2.03, 7.14, 10.36, 13.65, 19.87, 23.72, 29.66, 37.85, 43.53];
export const FbV33: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#200b06">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#2a1408" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#331503" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d1a10">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0e1622" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#140f22">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#1a2008" trans="flash">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0d1526" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#0c1626">{(c) => <S9 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 2.03 ? "rgba(255,110,60,.07)" : t < 7.14 ? "rgba(255,150,60,.06)" : t < 10.36 ? "rgba(255,110,40,.08)" : t < 13.65 ? "rgba(255,190,90,.05)" : t < 19.87 ? "rgba(120,190,255,.05)" : t < 23.72 ? "rgba(255,150,80,.05)" : t < 29.66 ? "rgba(140,220,120,.05)" : t < 37.85 ? "rgba(255,200,110,.05)" : "rgba(255,160,80,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
