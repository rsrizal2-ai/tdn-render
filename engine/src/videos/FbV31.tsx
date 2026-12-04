// FB REEL #31 — "$2 Trillion. Stuck in Paperwork — Until Today."
// On 4 Dec 2026 (WITA) / 3 Dec 2026 (US) President Donald Trump signed the
// Bipartisan American Affordability and Jobs Act (BAAJA) into law at the
// Department of the Interior — a sweeping overhaul of federal permitting.
// Core claims: 60-day cap on most federal project reviews; lawsuit window
// cut to 150 days; Trump says it unlocks $2 trillion in stalled projects
// and cuts approval from 10+ years to a few months; Senate 62-33 (19 Nov),
// House 249-176 (1 Dec); Trump promised the Keystone XL pipeline —
// cancelled by Obama in 2015 and Biden in 2021 — "will now be completed";
// once approved, an approval cannot be revoked (Trump's words).
// Verified 5 Dec 2026 (Reuters 3 Dec; Washington Examiner; IANS via
// NewKerala/Hi India; Breitbart; Opera News). $2T / bill-savings figures
// are Trump's / the administration's estimates, attributed in-script.
// 9:16 720x1280 30fps, 1325 frames (44.09 s voiceover). Production only — parent releases.
// CUTS = [0, 3.84, 9.83, 16.17, 23.87, 30.4, 36.27, 44.09].
// S1 hook / S2 the signing / S3 the 60-day rule / S4 payoff: $2T unlocked /
// S5 bipartisan votes / S6 Keystone XL promise / S7 closing + brand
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

const trump: Look = { skin: "#f2c894", body: "#1d2f4d", outfit: "suit", tie: "#c0392b", hair: "short", hairColor: "#e8d27a", shoe: "#0c0c12" };
const official: Look = { skin: "#d9a06a", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const official2: Look = { skin: "#c98f5f", body: "#3a3a4a", outfit: "blazer", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const worker: Look = { skin: "#e8b98d", body: "#2a5e8f", outfit: "hoodie", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const worker2: Look = { skin: "#d9a06a", body: "#8a5a2a", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };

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
/* a stack of paper: white slabs with a red-tape band across */
const PaperStack: React.FC<{ p: V3; w?: number; h?: number }> = ({ p, w = 2.6, h = 1.6 }) => (
  <group position={p}>
    <Box p={[0, h / 2, 0]} s={[w, h, 1.8]} color="#f5f7fa" line={1} />
    <Box p={[0, h / 2 + 0.06, 0]} s={[w + 0.1, 0.16, 1.9]} color="#c0392b" line={0} />
    <Box p={[0, h + 0.12, 0]} s={[w * 0.9, 0.22, 1.6]} color="#e8e8f0" rot={[0, 0.12, 0]} line={1} />
  </group>
);

/* =================== S1 0 – 3.84  hook: $2 trillion, stuck in paperwork =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 3.84, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 3.05, 3.6, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.6, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#1a1428" b="#140f20" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1c1830" line={0} />
    {/* the paperwork mountain: red-taped stacks piled on the desk */}
    <PaperStack p={[-6.6, 0, -6.4]} w={2.8} h={2.2} />
    <PaperStack p={[-3.6, 0, -7.2]} w={2.6} h={3.4} />
    <PaperStack p={[6.6, 0, -6.4]} w={2.8} h={2.6} />
    <PaperStack p={[3.6, 0, -7.2]} w={2.6} h={3.8} />
    <Box p={[0, 1.0, -5.2]} s={[9.2, 0.35, 2.2]} color="#3a2a3a" line={2} />
    <PaperStack p={[-1.4, 1.18, -5.2]} w={2.0} h={1.0} />
    <PaperStack p={[1.6, 1.18, -5.2]} w={2.0} h={1.3} />
    <Glow p={[0, 2.2, -5.4]} r={3.2} color="#c0392b" o={0.22} />
    <Person p={[-4.6, 0, -4.2]} h={3.7} look={worker} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.5, nerv: 0.5, sweat: 0.5 }} />
    <Person p={[4.6, 0, -4.2]} h={3.7} look={worker2} f={f} pose={{ mood: "shock", arms: "up", lookX: -0.5, nerv: 0.4 }} />
    {bK > 0.02 && t < 3.05 ? <group position={[0, 12.6, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#c0392b" lines={[{ t: "$2 TRILLION", s: 96, c: "#ff9a8a" }, { t: "STUCK IN PAPERWORK", s: 62, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 8.6, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.4, 0.95]} text="UNTIL TODAY" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S2 3.84 – 9.83  the signing: Trump signs the bill =================== */
const K2: Key[] = [
  { t: 3.84, pos: [-1.2, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 9.83, pos: [-0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 4.13, 4.68, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 8.21, 8.76, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[4.2, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#14202e" b="#0f1824" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#182636" line={0} />
    {/* the signing desk: one open bill, a pen in hand, two officials watching */}
    <Box p={[0, 1.0, -5.2]} s={[9.2, 0.35, 2.2]} color="#3a2a3a" line={2} />
    <Box p={[0, 1.35, -5.2]} s={[3.4, 0.28, 2.0]} color="#f5f7fa" line={1} />
    <Box p={[0, 1.5, -5.1]} s={[3.0, 0.1, 1.7]} color="#e8e8f0" rot={[0, 0.08, 0]} line={1} />
    <Glow p={[0, 2.0, -5.2]} r={2.6} color="#ffd36a" o={0.3} />
    <Person p={[0, 0, -4.0]} h={3.85} look={trump} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.3 }} />
    <Person p={[-5.6, 0, -4.4]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.6, 0, -4.4]} h={3.7} look={official2} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    {bK > 0.02 && t < 8.21 ? <group position={[0, 13.0, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "TRUMP SIGNS", s: 84, c: "#ffd36a" }, { t: "THE BILL", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.4, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="A SWEEPING OVERHAUL" bg="#2a0f14" fg="#ff9a8a" size={64} frame="#c0392b" /></group> : null}
  </>);
};

/* =================== S3 9.83 – 16.17  the 60-day rule: reviews capped, lawsuits 150 days =================== */
const K3: Key[] = [
  { t: 9.83, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 16.17, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 11.32, 11.87, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 14.18, 14.73, Easing.out(Easing.back(1.7)));
  const hand = seg(t, 11.32, 12.5, Easing.out(Easing.cubic));
  return (<>
    <Cam t={t} keys={K3} impacts={[[11.4, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* the deadline clock: a big face, its hand spinning from years to days */}
    <Cyl p={[0, 5.4, -8.4]} rt={2.6} rb={2.6} h={0.3} color="#f5f7fa" line={2} rot={[Math.PI / 2, 0, 0]} />
    <Box p={[0, 5.4, -8.2]} s={[0.22, 2.0, 0.1]} color="#c0392b" line={0} rot={[0, 0, -0.5 - hand * 1.9]} />
    <Box p={[0, 5.4, -8.2]} s={[0.22, 1.3, 0.1]} color="#101828" line={0} rot={[0, 0, 0.9 + hand * 0.6]} />
    <Box p={[-6.4, 1.2, -7.6]} s={[2.2, 2.4, 0.3]} color="#f5f7fa" line={1} />
    <Box p={[-6.4, 2.1, -7.4]} s={[2.2, 0.5, 0.34]} color="#c0392b" line={0} />
    <Box p={[6.4, 1.2, -7.6]} s={[2.2, 2.4, 0.3]} color="#e8e8f0" line={1} />
    <Box p={[6.4, 2.1, -7.4]} s={[2.2, 0.5, 0.34]} color="#2a5e8f" line={0} />
    <Person p={[-4.4, 0, -4.2]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.4, 0, -4.2]} h={3.7} look={worker} f={f} pose={{ mood: "worry", arms: "head", lookX: -0.5, nerv: 0.4, sweat: 0.4 }} />
    {bK > 0.02 && t < 14.18 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "60 DAYS,", s: 84, c: "#ffd36a" }, { t: "NOT YEARS", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.4, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="LAWSUITS: 150 DAYS" bg="#2a0f14" fg="#ff9a8a" size={68} frame="#c0392b" /></group> : null}
  </>);
};

/* =================== S4 16.17 – 23.87  payoff: $2T unlocked, 10 years -> a few months =================== */
const K4: Key[] = [
  { t: 16.17, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 23.87, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 16.91, 17.46, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 21.09, 21.64, Easing.out(Easing.back(1.7)));
  const drop = seg(t, 21.09, 22.6, Easing.out(Easing.cubic));
  return (<>
    <Cam t={t} keys={K4} impacts={[[17.0, 0.09], [21.2, 0.09]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#241708" b="#1a1005" unit={2.6} w={60} d={52} />
    <BrickWall p={[0, 5.8, -10.4]} s={[27, 11.6]} a="#4a3421" b="#38260f" />
    {/* the wait shrinks: a tall grey 10-year bar, then the gold bar drops to a few months */}
    <Box p={[-4.4, 3.6, -8.2]} s={[3.2, 7.2, 0.8]} color="#6a6a7a" line={2} />
    <Box p={[-4.4, 7.5, -8.2]} s={[3.2, 0.7, 0.9]} color="#f5f7fa" line={1} />
    <Box p={[4.4, 3.6 - drop * 2.5, -8.2]} s={[3.2, 7.2 - drop * 5.0, 0.8]} color="#c9a227" line={2} />
    <Box p={[4.4, 7.5 - drop * 5.0, -8.2]} s={[3.2, 0.7, 0.9]} color="#f5f7fa" line={1} />
    <Box p={[0, 0.18, -8.2]} s={[19.5, 0.36, 1.0]} color="#f5f7fa" line={1} />
    <Glow p={[4.4, 2.6, -7.6]} r={2.6} color="#ffd36a" o={0.3} />
    <Person p={[-7.6, 0, -4.2]} h={3.7} look={worker} f={f} pose={{ mood: "worry", arms: "head", lookX: 0.5, nerv: 0.4, sweat: 0.4 }} />
    <Person p={[7.6, 0, -4.2]} h={3.7} look={worker2} f={f} pose={{ mood: "deadpan", arms: "up", lookX: -0.5 }} />
    {bK > 0.02 && t < 21.09 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#c0392b" lines={[{ t: "$2 TRILLION", s: 84, c: "#ff9a8a" }, { t: "UNLOCKED", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="10 YEARS TO A FEW MONTHS" bg="#101828" fg="#ffd36a" size={60} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S5 23.87 – 30.40  bipartisan votes: 62-33 Senate, 249-176 House =================== */
const K5: Key[] = [
  { t: 23.87, pos: [-1.0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 30.4, pos: [-0.6, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 24.4, 24.95, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 27.6, 28.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[24.5, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#14202e" b="#0f1824" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#182636" line={0} />
    {/* the two chambers: a red podium and a blue podium, both sides raising hands */}
    <Box p={[-4.4, 1.0, -6.4]} s={[3.4, 2.0, 1.6]} color="#a03a2a" line={2} />
    <Box p={[4.4, 1.0, -6.4]} s={[3.4, 2.0, 1.6]} color="#2a5e8f" line={2} />
    <Box p={[-4.4, 2.15, -6.4]} s={[3.6, 0.3, 1.8]} color="#f5f7fa" line={1} />
    <Box p={[4.4, 2.15, -6.4]} s={[3.6, 0.3, 1.8]} color="#f5f7fa" line={1} />
    <Person p={[-4.4, 2.3, -6.4]} h={3.2} look={official} f={f} pose={{ mood: "deadpan", arms: "up", lookX: 0.4 }} />
    <Person p={[4.4, 2.3, -6.4]} h={3.2} look={official2} f={f} pose={{ mood: "deadpan", arms: "up", lookX: -0.4 }} />
    <Person p={[-7.6, 0, -4.2]} h={3.7} look={worker} f={f} pose={{ mood: "deadpan", arms: "up", lookX: 0.5 }} />
    <Person p={[7.6, 0, -4.2]} h={3.7} look={worker2} f={f} pose={{ mood: "deadpan", arms: "up", lookX: -0.5 }} />
    {bK > 0.02 && t < 27.6 ? <group position={[0, 13.0, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "62-33", s: 88, c: "#ffd36a" }, { t: "IN THE SENATE", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="249-176 IN THE HOUSE" bg="#2a0f14" fg="#ff9a8a" size={64} frame="#c0392b" /></group> : null}
  </>);
};

/* =================== S6 30.40 – 36.27  Keystone XL: cancelled twice, now to be completed =================== */
const K6: Key[] = [
  { t: 30.4, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 36.27, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 32.29, 32.84, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 33.65, 34.2, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[32.4, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#200f16" b="#180a10" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2a1218" line={0} />
    {/* the pipeline: a long steel run with joints, workers cheering beside it */}
    <Cyl p={[0, 1.6, -7.6]} rt={0.9} rb={0.9} h={17} color="#8a8a9a" line={2} rot={[0, 0, Math.PI / 2]} />
    <Cyl p={[-4.4, 1.6, -7.6]} rt={1.05} rb={1.05} h={0.5} color="#5a5a6a" line={2} rot={[0, 0, Math.PI / 2]} />
    <Cyl p={[4.4, 1.6, -7.6]} rt={1.05} rb={1.05} h={0.5} color="#5a5a6a" line={2} rot={[0, 0, Math.PI / 2]} />
    <Box p={[-8.2, 0.5, -6.2]} s={[1.2, 1.0, 1.2]} color="#4a3a2a" rot={[0, 0.4, 0.1]} line={2} />
    <Box p={[8.2, 0.45, -6.2]} s={[1.1, 0.9, 1.1]} color="#4a3a2a" rot={[0, -0.5, -0.08]} line={2} />
    <Glow p={[0, 2.4, -7.2]} r={3.0} color="#ffd36a" o={0.3} />
    <Person p={[-5.6, 0, -4.2]} h={3.7} look={worker} f={f} pose={{ mood: "deadpan", arms: "up", lookX: 0.5 }} />
    <Person p={[5.6, 0, -4.2]} h={3.7} look={worker2} f={f} pose={{ mood: "deadpan", arms: "up", lookX: -0.5 }} />
    <Person p={[0, 0, -4.0]} h={3.85} look={trump} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.3 }} />
    {bK > 0.02 && t < 33.65 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#c0392b" lines={[{ t: "KEYSTONE XL", s: 88, c: "#ff9a8a" }, { t: "WILL BE COMPLETED", s: 62, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.4, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="CANCELLED TWICE BEFORE" bg="#101828" fg="#8ae8ff" size={60} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S7 36.27 – 44.09  closing: approved means approved + brand =================== */
const K7: Key[] = [
  { t: 36.27, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 44.09, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 37.09, 37.64, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 39.99, 40.54, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 42.69, 43.24, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[6.5, 8.5, -9.5]} r={3.2} color="#ffd36a" o={0.4} />
    {/* dawn over the skyline: cranes and scaffolds, the build ahead — kept
        clear of the brand sign, which sits high at y=8.2 (FB26 lesson) */}
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Building p={[-4.6, 0, -12]} s={[3.0, 5.5, 3]} color="#282840" seed={5} />
    <Building p={[4.8, 0, -12]} s={[3.0, 6.2, 3]} color="#202038" seed={9} />
    <Box p={[-1.2, 2.6, -5.2]} s={[0.5, 5.2, 0.5]} color="#c9a227" line={2} />
    <Box p={[-1.2, 5.0, -5.2]} s={[3.4, 0.45, 0.45]} color="#c9a227" line={2} />
    <Box p={[1.6, 1.4, -5.2]} s={[2.6, 2.8, 0.4]} color="#8a7a5a" line={2} />
    <Person p={[-5.4, 0, -5.2]} h={3.85} look={worker} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5, hunch: 0.35 }} />
    <Person p={[5.4, 0, -5.2]} h={3.85} look={worker2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5, hunch: 0.35 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 39.99 ? <group position={[0, 12.4, -10.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "APPROVED =", s: 76, c: "#ffd36a" }, { t: "CANNOT BE REVOKED", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 42.69 ? <group position={[0, 9.4, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="WILL IT BUILD FASTER?" bg="#2a0f14" fg="#ff9a8a" size={64} frame="#c0392b" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 3.84, 9.83, 16.17, 23.87, 30.4, 36.27, 44.09];
export const FbV31: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a0a18">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#120e20" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0e1622" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d1608" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0e1622">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#180a10" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0c1626">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 3.84 ? "rgba(255,90,90,.05)" : t < 9.83 ? "rgba(255,200,110,.06)" : t < 16.17 ? "rgba(120,190,255,.06)" : t < 23.87 ? "rgba(255,200,110,.06)" : t < 30.4 ? "rgba(120,190,255,.06)" : t < 36.27 ? "rgba(255,90,90,.05)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
