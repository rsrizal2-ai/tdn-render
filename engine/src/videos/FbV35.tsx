// FB REEL #35 — "30 Hostages. One of the World's Biggest Copper Mines."
// FB 06:00 slot, premake 6 Dec 2026. Story: gunmen stormed the Reko Diq
// copper-gold mine camp in Chagai district, Balochistan, Pakistan, on
// Friday night 4 Dec 2026 — an explosives-packed vehicle rammed the
// entrance gate. 5 killed (4 civilians + 1 security forces member, per
// Balochistan chief minister Sarfraz Bugti / AP), 14 wounded (10 civilians
// + 4 security), 3 attackers killed, ~30 people taken hostage including at
// least 2 Australians and 2 South Africans (DFAT; South African High
// Commission), ~950 rescued/evacuated, operation ongoing to free the rest.
// The Balochistan Liberation Front (BLF) claimed responsibility; Bugti
// initially blamed the BLA. BLF demands: a prisoner exchange and an end to
// foreign resource extraction. Reko Diq is one of the world's largest
// undeveloped copper-gold deposits; 50% owned by Canada's Barrick; first
// production targeted for end of 2028 (under review since April 2026 over
// security risks). Verified 6 Dec 2026 via CNN (4 Dec), AP via WAMC
// (5 Dec) and The Times (5 Dec) — all agree on 5 killed / ~30 hostages /
// 950 rescued / 3 attackers killed / 14 wounded / BLF claim / Barrick 50%.
// The BLF's unverified claim of 50 soldiers killed is NOT used.
// 9:16 720x1280 30fps, 1350 frames (44.92 s voiceover). Production only — parent releases.
// CUTS = [0, 2.87, 9.6, 12.35, 17.61, 21.13, 25.95, 32.9, 39.24, 44.92].
// S1 hook 30 HOSTAGES / S2 gate rammed / S3 5 killed, 14 wounded /
// S4 2 Australians, 2 South Africans / S5 950 rescued (payoff, middle) /
// S6 3 attackers killed, operation under way / S7 BLF demands /
// S8 one of the largest deposits, 50% Barrick / S9 2028 in doubt + brand.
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
const miner: Look = { skin: "#c98f5f", body: "#7a2a4a", outfit: "shirt", shirt: "#ffd36a", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const worker: Look = { skin: "#e8b98d", body: "#5a7a2a", outfit: "shirt", shirt: "#e8e0c8", hair: "short", hairColor: "#4a3520", shoe: "#0c0c12" };
const guard: Look = { skin: "#f2c894", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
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

/* =================== S1 0 – 2.87  hook: 30 hostages, one giant mine =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 2.87, pos: [0, 4.2, 16.6], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.55, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#2a1408" b="#1f0f05" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#33190a" line={0} />
    {/* desert night over the mine hills, a low moon */}
    <Glow p={[0, 7.6, -10.6]} r={5.2} color="#ff7a2a" o={0.55} />
    <Glow p={[0, 7.6, -10.5]} r={2.6} color="#ffd36a" o={0.6} />
    <Building p={[-8.8, 0, -11.5]} s={[3.8, 8.0, 3]} color="#241228" seed={4} />
    <Building p={[8.8, 0, -11.5]} s={[3.6, 9.5, 3]} color="#1d1024" seed={9} />
    <Building p={[-5.2, 0, -12.5]} s={[3.0, 5.5, 3]} color="#2a1830" seed={6} />
    <Building p={[5.4, 0, -12.5]} s={[3.0, 6.5, 3]} color="#2a1830" seed={2} />
    <Person p={[-4.6, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "smile", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -4.2]} h={3.7} look={miner} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5, sweat: 0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.7, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#2a0d05" frame="#ff7a2a" lines={[{ t: "30 HOSTAGES", s: 100, c: "#ffb37a" }, { t: "ONE GIANT MINE", s: 66, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 2.87 – 9.6  gunmen ram an explosives-packed vehicle through the gate =================== */
const K2: Key[] = [
  { t: 2.87, pos: [-1.2, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 9.6, pos: [-0.8, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 3.4, 3.95, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 6.3, 6.85, Easing.out(Easing.back(1.7)));
  const blast = seg(t, 3.3, 3.55, Easing.out(Easing.cubic)) * (1 - seg(t, 3.55, 4.6, Easing.out(Easing.cubic)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[3.45, 0.12]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#33200c" b="#261806" unit={2.6} w={58} d={48} />
    <BrickWall p={[0, 5.8, -10.4]} s={[27, 11.6]} a="#7a3c16" b="#5e2d0e" />
    <Glow p={[0, 8.6, -10.6]} r={5.6} color="#ff7a2a" o={0.6} />
    {/* the mine gate: wall + gate posts left, the truck ramming in from the right */}
    <Box p={[-7.5, 2.2, -8.2]} s={[2.2, 4.4, 1.0]} color="#5e2d0e" line={2} />
    <Box p={[7.5, 2.2, -8.2]} s={[2.2, 4.4, 1.0]} color="#5e2d0e" line={2} />
    <Box p={[0, 4.0, -8.2]} s={[13.0, 0.7, 1.0]} color="#3a2410" line={2} />
    <Box p={[1.6, 2.6, -7.8]} s={[5.6, 3.0, 2.2]} color="#c9531e" line={2} />
    <Box p={[5.3, 2.0, -7.8]} s={[1.9, 1.9, 2.1]} color="#2a5e8f" line={2} />
    <Box p={[2.5, 0.85, -7.8]} s={[8.4, 0.5, 2.0]} color="#22222c" line={1} />
    <Box p={[-0.3, 0.45, -7.8]} s={[0.95, 0.9, 2.25]} color="#101016" line={1} />
    <Box p={[2.9, 0.45, -7.8]} s={[0.95, 0.9, 2.25]} color="#101016" line={1} />
    <Box p={[5.5, 0.45, -7.8]} s={[0.95, 0.9, 2.25]} color="#101016" line={1} />
    <Glow p={[0, 3.4, -7.6]} r={2.2 + blast * 3.4} color="#ff9a3c" o={0.25 + blast * 0.65} />
    <Person p={[-5.2, 0, -4.2]} h={3.7} look={miner} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0.5, sweat: 0.75 }} />
    <Person p={[1.4, 0, -4.0]} h={3.7} look={guard} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.6 }} />
    {bK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "RAMMED THE GATE", s: 84, c: "#ff9a8a" }, { t: "WITH EXPLOSIVES", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="REKO DIQ MINE — PAKISTAN" bg="#101828" fg="#ffd36a" size={58} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S3 9.6 – 12.35  five killed, fourteen wounded =================== */
const K3: Key[] = [
  { t: 9.6, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 12.35, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 9.9, 10.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[10.0, 0.09]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#6a3a14" b="#54300f" unit={2.6} w={58} d={48} />
    <BrickWall p={[0, 5.8, -10.4]} s={[27, 11.6]} a="#7a3c16" b="#5e2d0e" />
    <Glow p={[0, 8.6, -10.6]} r={5.6} color="#ff7a2a" o={0.6} />
    <Glow p={[0, 8.6, -10.5]} r={2.8} color="#ffd36a" o={0.65} />
    <Plant p={[-8.8, 0, -4.6]} />
    <Plant p={[8.8, 0, -4.6]} />
    <Person p={[-4.8, 0, -4.2]} h={3.7} look={worker} f={f} pose={{ mood: "worry", arms: "head", lookX: 0.5, sweat: 0.9, nerv: 0.3 }} />
    <Person p={[4.8, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5, sweat: 0.6 }} />
    {bK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "5 KILLED", s: 92, c: "#ff9a8a" }, { t: "14 WOUNDED", s: 88, c: "#ffd36a" }]} /></group> : null}
  </>);
};

/* =================== S4 12.35 – 17.61  thirty hostages: 2 Australians, 2 South Africans =================== */
const K4: Key[] = [
  { t: 12.35, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 17.61, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 12.65, 13.2, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 15.5, 16.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[12.8, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#5e4517" b="#4a3511" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#4a3410" line={0} />
    <Plant p={[-8.6, 0, -5.2]} />
    <Plant p={[-6.4, 0, -7.4]} />
    <Person p={[-4.9, 0, -4.2]} h={3.7} look={worker} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0.5, sweat: 0.5 }} />
    <Person p={[1.8, 0, -3.9]} h={3.7} look={miner} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.6 }} />
    {bK > 0.02 && t < 15.5 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#241203" frame="#e8a33c" lines={[{ t: "2 AUSTRALIANS", s: 88, c: "#ffcf7a" }, { t: "AMONG THE HOSTAGES", s: 62, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0a2436" frame="#38b6d9" lines={[{ t: "2 SOUTH AFRICANS", s: 84, c: "#8ae8ff" }, { t: "ALSO CONFIRMED", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 17.61 – 21.13  payoff (middle): 950 rescued =================== */
const K5: Key[] = [
  { t: 17.61, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 21.13, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 18.0, 18.55, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 19.9, 20.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[18.15, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#14202e" b="#0f1824" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#182636" line={0} />
    {/* the rescue convoy: two trucks, pulled inside the frame edges */}
    <Box p={[-3.8, 2.6, -7.8]} s={[4.2, 3.0, 2.2]} color="#c9531e" line={2} />
    <Box p={[-0.9, 2.0, -7.8]} s={[1.5, 1.9, 2.1]} color="#2a5e8f" line={2} />
    <Box p={[-2.9, 0.85, -7.8]} s={[6.0, 0.5, 2.0]} color="#22222c" line={1} />
    <Box p={[-5.2, 0.45, -7.8]} s={[0.95, 0.9, 2.25]} color="#101016" line={1} />
    <Box p={[-2.9, 0.45, -7.8]} s={[0.95, 0.9, 2.25]} color="#101016" line={1} />
    <Box p={[-0.6, 0.45, -7.8]} s={[0.95, 0.9, 2.25]} color="#101016" line={1} />
    <Box p={[3.8, 2.6, -7.8]} s={[4.2, 3.0, 2.2]} color="#5a7a2a" line={2} />
    <Box p={[6.4, 2.0, -7.8]} s={[1.5, 1.9, 2.1]} color="#2a5e8f" line={2} />
    <Box p={[4.7, 0.85, -7.8]} s={[6.0, 0.5, 2.0]} color="#22222c" line={1} />
    <Box p={[2.4, 0.45, -7.8]} s={[0.95, 0.9, 2.25]} color="#101016" line={1} />
    <Box p={[4.7, 0.45, -7.8]} s={[0.95, 0.9, 2.25]} color="#101016" line={1} />
    <Box p={[7.0, 0.45, -7.8]} s={[0.95, 0.9, 2.25]} color="#101016" line={1} />
    <Box p={[0, 0.07, -5.4]} s={[27, 0.14, 3.2]} color="#2c2c34" line={0} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "smile", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={worker} f={f} pose={{ mood: "smile", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 13.0, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5632a" lines={[{ t: "950 RESCUED", s: 96, c: "#ffb37a" }, { t: "FROM THE SITE", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.7, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="EVACUATED TO SAFETY" bg="#101828" fg="#ffd36a" size={68} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S6 21.13 – 25.95  three attackers killed, operation under way =================== */
const K6: Key[] = [
  { t: 21.13, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 25.95, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 21.45, 22.0, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 23.5, 24.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[21.6, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#1c1430" b="#150e24" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3a2a5e" line={0} />
    {/* night watchtower skyline so the mid-frame is not an empty void */}
    <Building p={[-8.6, 0, -11.5]} s={[3.4, 7.0, 3]} color="#2a2044" seed={4} />
    <Building p={[8.6, 0, -11.5]} s={[3.4, 8.0, 3]} color="#241c3a" seed={7} />
    <Building p={[0, 0, -12.5]} s={[4.0, 5.0, 3]} color="#2e2450" seed={2} />
    <Glow p={[0, 8.2, -10.6]} r={3.2} color="#8ae8ff" o={0.3} />
    <Plant p={[-6.8, 0, -4.6]} />
    <Plant p={[6.8, 0, -4.6]} />
    <Person p={[-5.6, 0, -4.2]} h={3.7} look={guard} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5632a" lines={[{ t: "3 ATTACKERS KILLED", s: 84, c: "#ffb37a" }, { t: "OPERATION ONGOING", s: 66, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="FREEING THE REMAINING HOSTAGES" bg="#2a0f14" fg="#ff9a8a" size={52} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S7 25.95 – 32.9  BLF claimed the attack; demands =================== */
const K7: Key[] = [
  { t: 25.95, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 32.9, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const sK = seg(t, 26.45, 27.0, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 29.0, 29.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[26.6, 0.08], [29.15, 0.08]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#3a4a14" b="#2c380e" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2c3a10" line={0} />
    <Plant p={[-8.8, 0, -4.8]} />
    <Plant p={[-7.0, 0, -6.8]} />
    <Plant p={[-8.9, 0, -8.6]} />
    <Plant p={[-5.2, 0, -5.4]} />
    <Person p={[-4.4, 0, -3.5]} h={3.7} look={official} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0.5, hunch: 0.3 }} />
    <Person p={[5.9, 0, -3.5]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.6 }} />
    {sK > 0.02 && t < 29.0 ? <group position={[0, 12.9, -10.2]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 1.0]} text="BALOCHISTAN LIBERATION FRONT" bg="#2a0d05" fg="#ffb37a" size={58} frame="#e5632a" /></group> : null}
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "PRISONER EXCHANGE", s: 72, c: "#ffd36a" }, { t: "END FOREIGN MINING", s: 62, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S8 32.9 – 39.24  Reko Diq: one of the largest deposits, 50% Barrick =================== */
const K8: Key[] = [
  { t: 32.9, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 39.24, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S8 = ({ t, f }: Ctx) => {
  const bK = seg(t, 33.4, 33.95, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 37.6, 38.15, Easing.out(Easing.back(1.7)));
  const grow = seg(t, 33.4, 38.0, Easing.out(Easing.cubic));
  const hCu = 1.2 + 4.6 * grow, hAu = 0.9 + 3.4 * grow;
  return (<>
    <Cam t={t} keys={K8} impacts={[[33.55, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.6]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* copper + gold bars growing: the scale of the deposit */}
    <Box p={[-4.2, hCu / 2, -8.2]} s={[3.2, hCu, 0.8]} color="#c96a2e" line={2} />
    <Box p={[-4.2, hCu + 0.28, -8.2]} s={[3.2, 0.55, 0.9]} color="#f5f7fa" line={1} />
    <Box p={[4.2, hAu / 2, -8.2]} s={[3.2, hAu, 0.8]} color="#d8c690" line={2} />
    <Box p={[4.2, hAu + 0.28, -8.2]} s={[3.2, 0.55, 0.9]} color="#f5f7fa" line={1} />
    <Box p={[0, 0.18, -8.2]} s={[19.5, 0.36, 1.0]} color="#f5f7fa" line={1} />
    <Sign p={[-4.2, 0.62, -7.2]} s={[3.2, 0.85]} text="COPPER" bg="#2a0d05" fg="#ffb37a" size={76} frame="#e5632a" />
    <Sign p={[4.2, 0.62, -7.2]} s={[3.2, 0.85]} text="GOLD" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" />
    <Person p={[-5.6, 0, -4.2]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -4.2]} h={3.7} look={guard} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "ONE OF THE LARGEST", s: 72, c: "#ffd36a" }, { t: "COPPER + GOLD DEPOSITS", s: 62, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.4, 0.95]} text="HALF OWNED BY CANADA'S BARRICK" bg="#2a0f14" fg="#ff9a8a" size={54} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S9 39.24 – 44.92  closing: 2028 in doubt + brand =================== */
const K9: Key[] = [
  { t: 39.24, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 44.92, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S9 = ({ t, f }: Ctx) => {
  const bK = seg(t, 39.6, 40.15, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 42.1, 42.65, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 43.85, 44.4, Easing.out(Easing.back(1.7)));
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
    <Person p={[5.2, 0, -5.2]} h={3.85} look={miner} f={f} pose={{ mood: "smile", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 42.1 ? <group position={[0, 12.6, -10.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#ff7a2a" lines={[{ t: "FIRST PRODUCTION:", s: 66, c: "#f5f7fa" }, { t: "2028 — IN DOUBT?", s: 76, c: "#ffb37a" }]} /></group> : null}
    {sK > 0.02 && t < 43.85 ? <group position={[0, 9.6, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="NOW THAT DATE IS IN DOUBT" bg="#101828" fg="#8ae8ff" size={64} frame="#38b6d9" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 2.87, 9.6, 12.35, 17.61, 21.13, 25.95, 32.9, 39.24, 44.92];
export const FbV35: React.FC = () => {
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
      <Grade t={t} shaft={false} tint={t < 2.87 ? "rgba(255,110,60,.07)" : t < 9.6 ? "rgba(255,150,60,.06)" : t < 12.35 ? "rgba(255,110,40,.08)" : t < 17.61 ? "rgba(255,190,90,.05)" : t < 21.13 ? "rgba(120,190,255,.05)" : t < 25.95 ? "rgba(255,150,80,.05)" : t < 32.9 ? "rgba(140,220,120,.05)" : t < 39.24 ? "rgba(255,200,110,.05)" : "rgba(255,160,80,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
