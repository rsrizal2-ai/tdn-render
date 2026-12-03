// FB REEL #22 — "100+ Feared Dead. The Sea Is Still Counting":
// On 1-2 Dec 2026 a migrant boat from Bargny, Senegal, heading for
// Spain's Canary Islands, ran out of food and water six days after
// departure and capsized off Mauritania near Nouadhibou. More than 100
// people are feared dead; the exact toll is still being verified.
// 176 people were on board when it arrived in Nouadhibou; a two-year-old
// child died upon arrival and another survivor later died in hospital.
// IOM: at least 13 shipwrecks and more than 870 deaths/disappearances
// on the Western African Atlantic route in 2026. The 224 figure from a
// single local official is NOT used (unconfirmed by IOM).
// Verified 4 Dec 2026 (IOM press release 2 Dec; UN News 2 Dec; Reuters
// via The Times / Sowetan / Sudan Times / Baird Maritime).
// 9:16 720x1280 30fps, 1193 frames (39.69 s voiceover). Production only — parent releases.
// CUTS = [0, 4.16, 11.92, 18.26, 23.58, 27.61, 35.70, 39.69].
// S1 hook / S2 departure + six days / S3 capsized + 176 ashore /
// S4 payoff: the child + the survivor / S5 toll still being counted /
// S6 the route in 2026 / S7 closing
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const fisher1: Look = { skin: "#7a4a28", body: "#2a6a8f", outfit: "shirt", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const fisher2: Look = { skin: "#5a3a20", body: "#8f5a2a", outfit: "shirt", hair: "short", hairColor: "#111116", shoe: "#0c0c12" };
const survivor1: Look = { skin: "#6a4526", body: "#7a7a8a", outfit: "hoodie", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const survivor2: Look = { skin: "#8a5a32", body: "#4a6a8f", outfit: "hoodie", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const aid: Look = { skin: "#e8b98d", body: "#f5f7fa", outfit: "shirt", hair: "short", hairColor: "#6a4a2a", shoe: "#0c0c12" };
const official: Look = { skin: "#d9a06a", body: "#1d2f4d", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };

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
/* a long wooden pirogue (Senegalese fishing canoe); cap = overturned */
const Pirogue: React.FC<{ p: V3; s?: number; tilt?: number; cap?: boolean }> = ({ p, s = 1, tilt = 0, cap = false }) => (
  <group position={p} scale={[s, s, s]} rotation={[cap ? Math.PI : 0, 0, tilt]}>
    <Box p={[0, 0.5, 0]} s={[7.2, 0.9, 1.7]} color="#6e4525" line={2} />
    <Box p={[3.9, 0.55, 0]} s={[1.3, 0.8, 1.5]} color="#6e4525" line={2} rot={[0, 0, -0.35]} />
    <Box p={[-3.9, 0.55, 0]} s={[1.3, 0.8, 1.5]} color="#6e4525" line={2} rot={[0, 0, 0.35]} />
    <Box p={[0, 1.0, 0]} s={[6.6, 0.22, 1.9]} color="#8a5a32" line={2} />
    {/* keel strip: hidden under the hull upright, sticking up when capsized */}
    <Box p={[0, -0.08, 0]} s={[5.6, 0.28, 0.35]} color="#4a2e16" line={1} />
    {[-2.2, 0, 2.2].map((x) => <Box key={x} p={[x, 0.75, 0]} s={[0.5, 0.3, 1.5]} color="#5a3a1e" line={1} />)}
  </group>
);
/* a wave crest: flattened sphere, bobs with the scene time */
const Wave: React.FC<{ p: V3; s?: number; c?: string }> = ({ p, s = 1, c = "#1d4a6a" }) => (
  <group position={p} scale={[2.4 * s, 0.55 * s, 1]}>
    <Ball p={[0, 0, 0]} r={1} color={c} line={1} />
  </group>
);
/* a beach hut: sand walls + rust roof slab */
const Hut: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 1.2, 0]} s={[3.2, 2.4, 2.4]} color="#c9a06a" line={2} />
    <Box p={[0, 2.75, 0]} s={[3.9, 0.3, 3.0]} color="#a03a28" line={2} rot={[0, 0, 0.12]} />
    <Box p={[0, 0.9, 1.22]} s={[0.9, 1.8, 0.1]} color="#5a3a1e" line={1} />
  </group>
);

/* =================== S1 0 – 4.16  hook: 100+ feared dead =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 4.16, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 2.65, 3.2, Easing.out(Easing.back(1.7)));
  const bob = Math.sin(t * 1.1) * 0.18, bob2 = Math.sin(t * 1.1 + 1.4) * 0.15;
  const tilt = 0.12 + seg(t, 0.6, 4.0) * 0.06;
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.6, 0.09]]} />
    <Lights warm="#dfe8ff" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#0e1a30" b="#0a1226" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#0d1526" line={0} />
    <Glow p={[-6.5, 9.5, -9.8]} r={2.6} color="#dfe8ff" o={0.35} />
    {/* the capsized pirogue, keel up in the swell */}
    <Pirogue p={[0, 1.0 + bob, -5.2]} s={1.3} tilt={tilt} cap />
    <Wave p={[-6.2, 0.35 + bob2, -4.4]} s={1.2} c="#16405e" />
    <Wave p={[6.4, 0.3 - bob2, -4.6]} s={1.1} c="#16405e" />
    <Wave p={[0, 0.25 + bob, -3.4]} s={1.4} c="#1d4a6a" />
    <Glow p={[0, 1.6, -5.0]} r={3.0} color="#38b6d9" o={0.18} />
    <Person p={[-4.4, 0, -3.6]} h={3.7} look={fisher1} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.5, nerv: 0.5, sweat: 0.4 }} />
    <Person p={[4.4, 0, -3.6]} h={3.7} look={fisher2} f={f} pose={{ mood: "worry", arms: "up", lookX: -0.5, nerv: 0.4, hunch: 0.25 }} />
    {bK > 0.02 && t < 2.4 ? <group position={[0, 12.6, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "100+ FEARED DEAD", s: 84, c: "#ff9a8a" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 8.6, -9.6]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "THE SEA IS STILL", s: 72, c: "#8ae8ff" }, { t: "COUNTING", s: 80, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 4.16 – 11.92  departure, then six days out =================== */
const K2: Key[] = [
  { t: 4.16, pos: [-1.2, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 11.92, pos: [-0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const sK = seg(t, 4.9, 5.45, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 7.49, 8.04, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 9.36, 9.91, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 10.88, 11.43, Easing.out(Easing.back(1.7)));
  const bob = Math.sin(t * 1.0) * 0.15;
  const sailX = lerp(-4.0, 1.5, seg(t, 4.16, 11.92, Easing.inOut(Easing.cubic)));
  const sunK = seg(t, 9.36, 11.0);
  return (<>
    <Cam t={t} keys={K2} impacts={[[7.6, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1a4a72" b="#143a5c" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#f2c98a" line={0} />
    <Glow p={[7.5, 9.5, -9.8]} r={3.2} color="#ffd36a" o={0.35 + sunK * 0.25} />
    {/* the fishing town on the shore behind */}
    <Hut p={[-6.8, 0, -8.6]} s={1.1} />
    <Hut p={[-3.6, 0, -9.2]} s={0.9} />
    <Box p={[7.2, 0.9, -8.4]} s={[2.6, 0.25, 1.2]} color="#8a6a44" line={2} />
    <Box p={[7.2, 0.5, -8.4]} s={[2.2, 0.9, 1.0]} color="#c9a06a" line={1} />
    {/* the pirogue sails out, three aboard; the water runs dry past 9.36 */}
    <Pirogue p={[sailX, 0.6 + bob, -5.2]} s={1.05} tilt={0.06} />
    <Person p={[sailX - 2.2, 1.15, -5.2]} h={2.1} look={fisher1} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.4 }} />
    <Person p={[sailX, 1.15, -5.2]} h={2.1} look={fisher2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.4 }} />
    <Person p={[sailX + 2.2, 1.15, -5.2]} h={2.1} look={survivor2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4 }} />
    {t > 9.36 ? <><Cyl p={[sailX - 1.2, 1.35, -4.6]} rt={0.22} rb={0.22} h={0.7} color="#e8e8f0" line={1} rot={[0, 0, Math.PI / 2]} /><Cyl p={[sailX + 1.4, 1.35, -4.6]} rt={0.22} rb={0.22} h={0.7} color="#e8e8f0" line={1} rot={[0, 0, Math.PI / 2]} /></> : null}
    <Wave p={[-6.0, 0.3 + bob, -4.2]} s={1.1} c="#2a6a9a" />
    <Wave p={[6.2, 0.28 - bob, -4.4]} s={1.0} c="#2a6a9a" />
    <Person p={[-5.0, 0, -3.4]} h={3.7} look={fisher1} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    {sK > 0.02 && t < 7.49 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.95]} text="BARGNY, SENEGAL" bg="#101828" fg="#8ae8ff" size={84} frame="#38b6d9" /></group> : null}
    {bK > 0.02 && t < 9.36 ? <group position={[0, 10.4, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "HEADING FOR THE", s: 72, c: "#ffd36a" }, { t: "CANARY ISLANDS", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 && t < 10.88 ? <group position={[0, 13.4, -10.4]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[9.6, 0.95]} text="6 DAYS OUT" bg="#2a0f14" fg="#ff9a8a" size={96} frame="#e5233a" /></group> : null}
    {b2K > 0.02 ? <group position={[0, 8.6, -9.6]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NO FOOD.", s: 80, c: "#ff9a8a" }, { t: "NO WATER.", s: 80, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 11.92 – 18.26  capsized off Mauritania, 176 ashore =================== */
const K3: Key[] = [
  { t: 11.92, pos: [1.2, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 18.26, pos: [0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 14.41, 14.96, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 17.6, 18.15, Easing.out(Easing.back(1.7)));
  const bob = Math.sin(t * 1.2) * 0.16;
  const tilt = 0.16 + seg(t, 11.92, 18.26) * 0.06;
  return (<>
    <Cam t={t} keys={K3} impacts={[[12.8, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#12324e" b="#0d2438" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1c3248" line={0} />
    <Glow p={[6.5, 9.0, -9.8]} r={2.8} color="#ffd36a" o={0.3} />
    {/* the overturned hull, keel up, listing further as the seconds pass */}
    <Pirogue p={[0, 1.0 + bob, -5.2]} s={1.3} tilt={tilt} cap />
    <Wave p={[-6.4, 0.32 + bob, -4.4]} s={1.2} c="#1d4a6a" />
    <Wave p={[6.6, 0.3 - bob, -4.6]} s={1.1} c="#1d4a6a" />
    <Wave p={[0, 0.26 + bob, -3.4]} s={1.4} c="#2a6a9a" />
    {/* the shore of Nouadhibou behind: low blocks, a lighthouse shape */}
    <Box p={[-7.0, 1.4, -9.4]} s={[3.0, 2.8, 2.0]} color="#3a3a4e" line={2} />
    <Box p={[-4.0, 1.0, -9.6]} s={[2.4, 2.0, 2.0]} color="#2e2e42" line={2} />
    <Box p={[7.6, 2.6, -9.4]} s={[1.2, 5.2, 1.2]} color="#c9c9d2" line={2} />
    <Box p={[7.6, 5.5, -9.4]} s={[1.6, 0.8, 1.6]} color="#e5233a" line={2} />
    <Glow p={[7.6, 5.5, -8.6]} r={1.6} color="#ffd36a" o={0.4} />
    <Person p={[-4.6, 0, -3.6]} h={3.7} look={survivor1} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.5, nerv: 0.4, sweat: 0.4 }} />
    <Person p={[4.6, 0, -3.6]} h={3.7} look={aid} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    {bK > 0.02 && t < 17.6 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#2fd46a" lines={[{ t: "176 MADE IT", s: 80, c: "#8affc1" }, { t: "ASHORE", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 8.4, -9.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="NOUADHIBOU, MAURITANIA" bg="#101828" fg="#8ae8ff" size={68} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S4 18.26 – 23.58  payoff: the child, the survivor =================== */
const K4: Key[] = [
  { t: 18.26, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 23.58, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 18.77, 19.32, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 21.47, 22.02, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[18.6, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#8a6a44" b="#7a5a38" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#5e4630" line={0} />
    <Glow p={[0, 9.0, -9.8]} r={3.4} color="#ffb35e" o={0.35} />
    {/* dawn on the beach: survivors wrapped in blankets, an aid worker */}
    <Box p={[-6.4, 0.5, -5.2]} s={[2.2, 1.0, 1.4]} color="#4a6a8f" line={2} />
    <Box p={[6.4, 0.5, -5.2]} s={[2.2, 1.0, 1.4]} color="#7a7a8a" line={2} />
    <Box p={[-6.4, 1.1, -5.2]} s={[2.0, 0.25, 1.2]} color="#f5f7fa" line={1} />
    <Box p={[6.4, 1.1, -5.2]} s={[2.0, 0.25, 1.2]} color="#f5f7fa" line={1} />
    <Person p={[-3.2, 0, -4.0]} h={3.7} look={survivor1} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4, hunch: 0.4, nerv: 0.3 }} />
    <Person p={[0.4, 0, -4.2]} h={3.7} look={survivor2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.3, hunch: 0.35, nerv: 0.3, sweat: 0.3 }} />
    <Person p={[4.0, 0, -4.0]} h={3.8} look={aid} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.4 }} />
    {/* the aid station: a white crate with a red cross */}
    <Box p={[0, 0.7, -7.2]} s={[1.8, 1.4, 1.2]} color="#f5f7fa" line={2} />
    <Box p={[0, 0.75, -6.55]} s={[0.9, 0.3, 0.1]} color="#e5233a" line={1} />
    <Box p={[0, 0.75, -6.55]} s={[0.3, 0.9, 0.1]} color="#e5233a" line={1} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 21.47 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "A 2-YEAR-OLD DIED", s: 76, c: "#ff9a8a" }, { t: "ON ARRIVAL", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 8.4, -9.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="ANOTHER DIED IN HOSPITAL" bg="#101828" fg="#ff9a8a" size={68} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S5 23.58 – 27.61  the toll is still being counted =================== */
const K5: Key[] = [
  { t: 23.58, pos: [-1.0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 27.61, pos: [-0.6, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 23.68, 24.23, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 26.04, 26.59, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[23.8, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1a1428" b="#140f20" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241a30" line={0} />
    {/* the count: an official at a desk of paper lists */}
    <Box p={[-1.2, 1.0, -5.2]} s={[4.6, 0.35, 2.0]} color="#3a2a3a" line={2} />
    <Box p={[-3.2, 0.5, -5.2]} s={[0.3, 1.0, 1.8]} color="#2b2b45" line={1} />
    <Box p={[0.8, 0.5, -5.2]} s={[0.3, 1.0, 1.8]} color="#2b2b45" line={1} />
    <Box p={[-2.0, 1.3, -5.0]} s={[1.1, 0.12, 0.8]} color="#f5f7fa" line={1} rot={[0, 0.2, 0.06]} />
    <Box p={[-0.8, 1.32, -5.1]} s={[1.1, 0.12, 0.8]} color="#e8e8f0" line={1} rot={[0, -0.15, -0.04]} />
    <Box p={[-1.4, 1.36, -4.9]} s={[1.1, 0.12, 0.8]} color="#f5f7fa" line={1} rot={[0, 0.3, 0.08]} />
    <Person p={[-0.6, 0, -4.2]} h={3.85} look={official} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.4 }} />
    <Person p={[4.8, 0, -4.2]} h={3.7} look={fisher1} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3, nerv: 0.3 }} />
    <Person p={[-5.0, 0, -4.4]} h={3.7} look={aid} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    {bK > 0.02 && t < 26.04 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "TOLL STILL", s: 80, c: "#ffd36a" }, { t: "BEING COUNTED", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 8.4, -9.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="OFFICIALS FEAR IT WILL RISE" bg="#2a0f14" fg="#ff9a8a" size={68} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S6 27.61 – 35.70  the route in 2026: 13 wrecks, 870+ lost =================== */
const K6: Key[] = [
  { t: 27.61, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 35.70, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 30.33, 30.88, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 32.56, 33.11, Easing.out(Easing.back(1.7)));
  const bob = Math.sin(t * 1.0) * 0.12;
  const backRow: [number, number][] = [[-7.2, -7.0], [-4.8, -7.0], [-2.4, -7.0], [0, -7.0], [2.4, -7.0], [4.8, -7.0], [7.2, -7.0]];
  const frontRow: [number, number][] = [[-6.0, -5.0], [-3.6, -5.0], [-1.2, -5.0], [1.2, -5.0], [3.6, -5.0], [6.0, -5.0]];
  return (<>
    <Cam t={t} keys={K6} impacts={[[30.5, 0.08]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#0e2238" b="#0a1828" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16283e" line={0} />
    <Glow p={[0, 9.0, -9.8]} r={3.2} color="#38b6d9" o={0.25} />
    {/* thirteen overturned hulls in two neat rows, the year's tally */}
    {backRow.map(([x, z], i) => (
      <Pirogue key={`b${i}`} p={[x, 0.55 + (i % 2 ? bob : -bob), z]} s={0.6} tilt={0.18} cap />
    ))}
    {frontRow.map(([x, z], i) => (
      <Pirogue key={`f${i}`} p={[x, 0.55 + (i % 2 ? -bob : bob), z]} s={0.6} tilt={0.18} cap />
    ))}
    <Person p={[0, 0, -3.0]} h={3.8} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.3, hunch: 0.3 }} />
    {bK > 0.02 && t < 32.56 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "13 SHIPWRECKS", s: 80, c: "#ff9a8a" }, { t: "IN 2026", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 8.4, -9.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="870+ DEAD OR MISSING" bg="#101828" fg="#ff9a8a" size={76} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S7 35.70 – 39.69  closing: the sea keeps taking them =================== */
const K7: Key[] = [
  { t: 35.70, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 39.69, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 35.77, 36.32, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 37.12, 37.67, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 38.29, 38.84, Easing.out(Easing.back(1.7)));
  const bob = Math.sin(t * 0.9) * 0.15;
  const sailX = lerp(-4.5, 3.5, seg(t, 35.70, 39.69, Easing.inOut(Easing.cubic)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#1a2c44" b="#121e30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#24344e" line={0} />
    <Glow p={[6.5, 8.5, -9.5]} r={3.2} color="#ffd36a" o={0.4} />
    {/* dawn over the sea: one pirogue sails on into the sunrise */}
    <Pirogue p={[sailX, 0.6 + bob, -5.2]} s={1.0} tilt={0.05} />
    <Person p={[sailX - 1.8, 1.15, -5.2]} h={2.0} look={fisher1} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.4 }} />
    <Wave p={[-6.0, 0.3 + bob, -4.2]} s={1.1} c="#2a5a82" />
    <Wave p={[6.2, 0.28 - bob, -4.4]} s={1.0} c="#2a5a82" />
    <Person p={[-5.4, 0, -3.6]} h={3.85} look={fisher2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5, hunch: 0.35 }} />
    <Person p={[5.4, 0, -3.6]} h={3.85} look={survivor1} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5, hunch: 0.35 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 37.06 ? <group position={[0, 12.4, -10.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "THE SEA KEEPS", s: 76, c: "#8ae8ff" }, { t: "TAKING THEM", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 && t < 38.2 ? <group position={[0, 8.6, -9.6]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "THE BOATS KEEP", s: 72, c: "#ffd36a" }, { t: "COMING", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 3.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 4.16, 11.92, 18.26, 23.58, 27.61, 35.70, 39.69];
export const FbV22: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#060a18">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#143a5c" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0d2438">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#241a12" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#140f20" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1828">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#121e30">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 4.16 ? "rgba(120,190,255,.06)" : t < 11.92 ? "rgba(255,200,110,.06)" : t < 18.26 ? "rgba(120,190,255,.06)" : t < 23.58 ? "rgba(255,200,110,.06)" : t < 27.61 ? "rgba(255,200,110,.06)" : t < 35.70 ? "rgba(120,190,255,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
