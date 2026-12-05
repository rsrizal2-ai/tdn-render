// FB REEL #41 — "$365 Billion. One Golden Shovel."
// FB 18:00 slot, premake 6 Dec 2026. Story: TSMC broke ground on its fifth
// Arizona fab on Fri 4 Dec 2026 and dedicated its expanded South Campus in
// Phoenix; Trump attended and tossed dirt with a golden shovel. Trump
// announced the total as $365 billion — but TSMC later clarified the real
// total remains $265 billion: the extra $100 billion had already been
// announced in July, and CEO C.C. Wei had joked about adding $100 billion
// every time he meets supporters. Guests: Trump, Commerce Secretary Howard
// Lutnick, AMD CEO Lisa Su, Apple executive chair Tim Cook, Broadcom CEO
// Hock Tan, Qualcomm CEO Cristiano Amon. The Arizona site will comprise 12
// chip fabrication + packaging facilities and an R&D centre, 5 plants being
// built at once; it makes wafers for Nvidia's Blackwell AI chips. TSMC
// projects 40,000+ construction jobs, 18,000+ on-site employees, 20,000+
// indirect jobs (about 80,000 in all). First announced $12 billion in 2020.
// Verified 6 Dec 2026: TSMC press release 4 Dec (ceremony, guests, jobs,
// 2,000-acre footprint, 4nm/3nm/2nm/A14); Arizona Republic 4-5 Dec ($265B
// stands, Wei joke, Trump corrected Lutnick); Reuters via Benzinga/TradingView
// 5 Dec (TSMC: "official investment in Arizona remains US$265 billion";
// White House stood by $365B); Barchart 5 Dec (July $100B already counted);
// CryptoBriefing 5 Dec ($265B confirmed). The $365B figure is presented
// ONLY as Trump's claim, corrected mid-video — never as the company's total.
// 9:16 720x1280 30fps, 1364 frames (45.38 s voiceover). Production only — parent releases.
// CUTS = [0, 5.35, 10.51, 16.04, 23.5, 30.74, 33.43, 39.78, 45.38].
// S1 hook $365B / golden shovel / S2 fifth fab, South Campus / S3 tech royalty /
// S4 PAYOFF MIDDLE: real total $265B, announced in July / S5 12 plants, Nvidia wafers /
// S6 80,000 jobs / S7 $12B -> $265B, chip capital / S8 closing question.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Building } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const trump: Look = { skin: "#e8b98d", body: "#1d2f4d", outfit: "suit", tie: "#c0392b", hair: "short", hairColor: "#e8d8a0", shoe: "#0c0c12" };
const wei: Look = { skin: "#d9a06a", body: "#1d2f4d", outfit: "suit", tie: "#2a5e8f", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const cook: Look = { skin: "#e8b98d", body: "#2a2a34", outfit: "suit", tie: "#5a6a3a", hair: "short", hairColor: "#9a9aa2", shoe: "#0c0c12" };
const su: Look = { skin: "#e8b98d", body: "#7a2a4a", outfit: "shirt", shirt: "#ffd36a", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const reporter: Look = { skin: "#d9a06a", body: "#2a5e8f", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const worker: Look = { skin: "#c98f5f", body: "#7a6a1a", outfit: "shirt", shirt: "#ffd36a", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV39) ---------- */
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

/* ---------- shared props (same as FbV39) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);

/* =================== S1 0 – 5.35  hook: $365 billion, one golden shovel =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 5.35, pos: [0, 4.2, 16.6], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const glint = seg(t, 2.41, 2.56, Easing.out(Easing.cubic)) * (1 - seg(t, 2.9, 3.6, Easing.out(Easing.cubic)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.35, 0.12]]} />
    <Lights warm="#ffd9a0" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#3a2a18" b="#2c2012" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#4a341e" line={0} />
    {/* desert groundbreaking at dusk: a dirt mound, a golden shovel, a low sun */}
    <Glow p={[6.5, 7.5, -10.8]} r={3.2} color="#ffb37a" o={0.55} />
    <Box p={[0, 0.07, -4.5]} s={[9.0, 0.14, 13.0]} color="#5e4020" line={0} />
    <Cyl p={[0, 0.45, -6.2]} rt={0.5} rb={1.9} h={0.9} color="#7a5a2e" line={2} />
    <Box p={[0.4, 1.9, -6.2]} s={[0.18, 2.4, 0.18]} color="#c9a227" line={1} />
    <Box p={[0.4, 3.15, -6.2]} s={[0.7, 0.9, 0.12]} color="#ffd36a" line={1} />
    <Glow p={[0.4, 3.1, -6.0]} r={1.2 + 1.8 * glint} color="#ffe9a0" o={0.25 + 0.6 * glint} />
    <Person p={[-4.6, 0, -4.2]} h={3.7} look={trump} f={f} pose={{ mood: "smile", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.7, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#2a1a05" frame="#c9a227" lines={[{ t: "$365 BILLION", s: 150, c: "#ffd36a" }, { t: "ONE GOLDEN SHOVEL", s: 52, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 5.35 – 10.51  fifth fab breaks ground =================== */
const K2: Key[] = [
  { t: 5.35, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 10.51, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 5.6, 6.15, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 9.51, 10.06, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[5.8, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#2c2a1a" b="#222014" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3a341e" line={0} />
    {/* the construction site: two cranes, a half-built fab, scaffolding */}
    <Box p={[-7.0, 4.5, -9.0]} s={[0.5, 9.0, 0.5]} color="#c9a227" line={1} />
    <Box p={[-4.6, 8.6, -9.0]} s={[5.4, 0.5, 0.5]} color="#c9a227" line={1} />
    <Box p={[-2.2, 7.2, -9.0]} s={[0.16, 2.8, 0.16]} color="#8a8a92" line={0} />
    <Box p={[7.0, 3.6, -9.0]} s={[0.5, 7.2, 0.5]} color="#c9a227" line={1} />
    <Box p={[4.9, 6.8, -9.0]} s={[4.6, 0.5, 0.5]} color="#c9a227" line={1} />
    <Box p={[-1.5, 2.2, -8.2]} s={[5.0, 4.4, 2.6]} color="#8a8a92" line={2} />
    <Box p={[-1.5, 4.6, -8.2]} s={[5.0, 0.5, 2.6]} color="#5a5a62" line={1} />
    <Box p={[3.8, 1.3, -8.2]} s={[3.2, 2.6, 2.2]} color="#6a6a72" line={2} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={worker} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={wei} f={f} pose={{ mood: "smile", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "FIFTH FAB", s: 110, c: "#ffd36a" }, { t: "BREAKING GROUND", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.9, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[10.8, 0.95]} text="SOUTH CAMPUS" bg="#101828" fg="#8ae8ff" size={64} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S3 10.51 – 16.04  tech royalty in the front row =================== */
const K3: Key[] = [
  { t: 10.51, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 16.04, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 10.76, 11.31, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 14.63, 15.18, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[11.0, 0.08]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#1a2c44" b="#142238" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#22344e" line={0} />
    {/* the front row: a stage, four chairs, the biggest names in tech */}
    <Box p={[0, 0.4, -7.6]} s={[12.0, 0.8, 3.0]} color="#5e4020" line={2} />
    <Box p={[-4.6, 1.5, -7.6]} s={[1.8, 1.6, 1.2]} color="#3a2a18" line={1} />
    <Box p={[-1.5, 1.5, -7.6]} s={[1.8, 1.6, 1.2]} color="#3a2a18" line={1} />
    <Box p={[1.5, 1.5, -7.6]} s={[1.8, 1.6, 1.2]} color="#3a2a18" line={1} />
    <Box p={[4.6, 1.5, -7.6]} s={[1.8, 1.6, 1.2]} color="#3a2a18" line={1} />
    <Person p={[-4.6, 0.8, -7.2]} h={3.2} look={cook} f={f} pose={{ mood: "smile", arms: "hold", lookX: 0.5 }} />
    <Person p={[-1.5, 0.8, -7.2]} h={3.2} look={su} f={f} pose={{ mood: "smile", arms: "hold", lookX: 0 }} />
    <Person p={[1.5, 0.8, -7.2]} h={3.2} look={wei} f={f} pose={{ mood: "smile", arms: "hold", lookX: 0 }} />
    <Person p={[4.6, 0.8, -7.2]} h={3.2} look={trump} f={f} pose={{ mood: "smile", arms: "hold", lookX: -0.5 }} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "TECH ROYALTY", s: 96, c: "#ffd36a" }, { t: "TIM COOK • LISA SU", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.9, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.8, 0.95]} text="BROADCOM • QUALCOMM" bg="#101828" fg="#8ae8ff" size={50} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S4 16.04 – 23.5  PAYOFF MIDDLE: the real total is $265 billion =================== */
const K4: Key[] = [
  { t: 16.04, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 23.5, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 18.34, 18.89, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 21.26, 21.81, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[18.5, 0.1], [21.4, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#2a1214" b="#1f0d0f" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#381619" line={0} />
    {/* the correction: a red-pen correction desk, the big number crossed down */}
    <Box p={[0, 1.5, -7.6]} s={[10.0, 0.5, 3.0]} color="#5e4020" line={2} />
    <Box p={[-4.2, 0.75, -7.6]} s={[0.5, 1.5, 0.5]} color="#3a2a18" line={1} />
    <Box p={[4.2, 0.75, -7.6]} s={[0.5, 1.5, 0.5]} color="#3a2a18" line={1} />
    <Box p={[0, 1.85, -7.6]} s={[2.6, 0.14, 1.8]} color="#f5f7fa" line={1} />
    <Person p={[0, 0, -6.4]} h={3.7} look={wei} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: 0, sweat: 0.5 }} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={trump} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 && t < 21.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "REAL TOTAL", s: 88, c: "#f5f7fa" }, { t: "$265 BILLION", s: 96, c: "#ff6a5a" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "ALREADY ANNOUNCED", s: 68, c: "#ffd36a" }, { t: "IN JULY", s: 96, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 23.5 – 30.74  twelve plants, five rising at once =================== */
const K5: Key[] = [
  { t: 23.5, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 30.74, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 23.75, 24.3, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 29.19, 29.74, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[24.0, 0.09]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#1c2c14" b="#14210e" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#24361a" line={0} />
    {/* the campus from above: a row of fabs, five still under cranes */}
    <Box p={[-7.6, 1.6, -8.6]} s={[2.6, 3.2, 2.2]} color="#2a5e8f" line={2} />
    <Box p={[-4.6, 2.1, -8.6]} s={[2.6, 4.2, 2.2]} color="#2a5e8f" line={2} />
    <Box p={[-1.6, 1.3, -8.6]} s={[2.6, 2.6, 2.2]} color="#3a6a9f" line={2} />
    <Box p={[1.6, 2.4, -8.6]} s={[2.6, 4.8, 2.2]} color="#2a5e8f" line={2} />
    <Box p={[4.6, 1.8, -8.6]} s={[2.6, 3.6, 2.2]} color="#3a6a9f" line={2} />
    <Box p={[7.6, 1.2, -8.6]} s={[2.6, 2.4, 2.2]} color="#2a5e8f" line={2} />
    <Box p={[-4.6, 4.6, -8.6]} s={[0.4, 1.2, 0.4]} color="#c9a227" line={1} />
    <Box p={[1.6, 5.2, -8.6]} s={[0.4, 1.2, 0.4]} color="#c9a227" line={1} />
    <Glow p={[-1.6, 1.3, -7.2]} r={1.6} color="#8ae8ff" o={0.35} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={worker} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "12 CHIP PLANTS", s: 84, c: "#ffd36a" }, { t: "FIVE RISING AT ONCE", s: 52, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.9, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="WAFERS FOR NVIDIA" bg="#101828" fg="#8ae8ff" size={54} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S6 30.74 – 33.43  eighty thousand jobs =================== */
const K6: Key[] = [
  { t: 30.74, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 33.43, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 30.99, 31.54, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[31.2, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#2c2a1a" b="#222014" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3a341e" line={0} />
    {/* the workforce: builders on site, a foreman pointing at the fab */}
    <Box p={[-1.5, 2.2, -8.2]} s={[5.0, 4.4, 2.6]} color="#8a8a92" line={2} />
    <Box p={[3.8, 1.3, -8.2]} s={[3.2, 2.6, 2.2]} color="#6a6a72" line={2} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={worker} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[-1.8, 0, -5.0]} h={3.5} look={worker} f={f} pose={{ mood: "smile", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0 }} />
    <Person p={[1.8, 0, -5.0]} h={3.5} look={worker} f={f} pose={{ mood: "smile", arms: "hold", lookX: 0 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "80,000 JOBS", s: 110, c: "#ffd36a" }, { t: "TO BUILD IT AND RUN IT", s: 52, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S7 33.43 – 39.78  from $12B to $265B =================== */
const K7: Key[] = [
  { t: 33.43, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 39.78, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 33.68, 34.23, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 38.3, 38.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[33.9, 0.09]]} />
    <Lights warm="#ffdf9e" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* the growth arc: a small 2020 fab on the left, a glowing skyline on the right */}
    <Building p={[-8.6, 0, -11.5]} s={[3.0, 4.0, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Building p={[0, 0, -13]} s={[4.2, 6.5, 3]} color="#1a2440" seed={11} />
    <Glow p={[4.4, 6.0, -11.0]} r={3.0} color="#8ae8ff" o={0.4} />
    <Person p={[-5.2, 0, -5.2]} h={3.85} look={wei} f={f} pose={{ mood: "smile", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.2, 0, -5.2]} h={3.85} look={reporter} f={f} pose={{ mood: "smile", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "$12 BILLION", s: 88, c: "#f5f7fa" }, { t: "TO $265 BILLION", s: 88, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.9, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.8, 0.95]} text="AMERICA'S CHIP CAPITAL" bg="#101828" fg="#8ae8ff" size={50} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S8 39.78 – 45.38  closing: was the number ever the point? =================== */
const K8: Key[] = [
  { t: 39.78, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 45.38, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S8 = ({ t, f }: Ctx) => {
  const bK = seg(t, 40.03, 40.58, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 42.64, 43.19, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 44.18, 44.73, Easing.out(Easing.back(1.7)));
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
    <Person p={[-5.2, 0, -5.2]} h={3.85} look={reporter} f={f} pose={{ mood: "smile", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.2, 0, -5.2]} h={3.85} look={su} f={f} pose={{ mood: "smile", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 42.49 ? <group position={[0, 12.6, -10.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a1a05" frame="#c9a227" lines={[{ t: "A GOLDEN SHOVEL.", s: 76, c: "#f5f7fa" }, { t: "A $100B JOKE.", s: 96, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 && t < 44.18 ? <group position={[0, 9.6, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="WAS THE NUMBER EVER THE POINT?" bg="#101828" fg="#8ae8ff" size={46} frame="#38b6d9" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 5.35, 10.51, 16.04, 23.5, 30.74, 33.43, 39.78, 45.38];
export const FbV41: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#2c2012">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#2c2a1a" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1a2c44" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1f0d0f">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#14210e" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#222014" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#121c30" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0c1626">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 5.35 ? "rgba(255,180,90,.07)" : t < 10.51 ? "rgba(255,200,110,.05)" : t < 16.04 ? "rgba(120,190,255,.05)" : t < 23.5 ? "rgba(255,110,80,.06)" : t < 30.74 ? "rgba(120,190,255,.05)" : t < 33.43 ? "rgba(255,200,110,.05)" : t < 39.78 ? "rgba(120,190,255,.05)" : "rgba(255,160,80,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
