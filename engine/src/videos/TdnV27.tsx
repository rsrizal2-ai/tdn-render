// TDN v27 — "Russia Is Freezing Ukraine in the Dark":
// Overnight 30 Nov 2026 Russia struck Ukrainian energy facilities in six
// regions, hitting high-voltage substations; outages in nine regions. About
// 600,000+ people in Dnipropetrovsk region lost power after an attack on an
// energy facility, ~250,000 more in Kharkiv — roughly 850,000 combined.
// Ukraine's deputy energy minister said Russia targeted the energy and
// oil-and-gas sectors 79 times in the past week alone. Scheduled hourly power
// cuts are in effect across most of the country. An overnight attack on
// Zaporizhzhia injured at least 9 people, including 2 children. Russia's
// defence ministry said it will continue strikes on fuel and energy
// infrastructure it claims aids the Ukrainian military (attributed, not
// stated as fact). No real people are depicted; no Russian ministry claim is
// presented as fact. All numbers are the agencies' own figures as reported
// 30 Nov 2026.
// Sources: Reuters, 30 Nov 2026; Al Jazeera, 30 Nov 2026. Verified 1 Dec 2026.
// 9:16 720x1280 30fps, 1938 frames (64.5 s voiceover). Production only — parent releases.
// CUTS = [0, 12.85, 26.54, 38.53, 47.12, 53.42, 64.5].
// S1 hook / S2 the two regions / S3 hospitals + 79 attacks /
// S4 scheduled cuts + Zaporizhzhia / S5 Moscow's line / S6 the campaign payoff
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Building, StreetLamp } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const residentA: Look = { skin: "#e8b98d", body: "#2c4a6e", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#1b1b2a" };
const residentB: Look = { skin: "#f2c894", body: "#5e2a2a", outfit: "shirt", hair: "short", hairColor: "#3a2c1c", shoe: "#23231f" };
const residentC: Look = { skin: "#d9a87e", body: "#2f4a2a", outfit: "shirt", hair: "short", hairColor: "#4a4a55", shoe: "#1b1b2a" };

/* ---------- scene wrapper (same pattern as TdnV25) ---------- */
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

/* ---------- shared props ---------- */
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
/* deterministic snowfall: slow white flakes, pure function of t and index */
const Snow: React.FC<{ t: number; n?: number }> = ({ t, n = 60 }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const x = ((i * 7.13) % 1) * 26 - 13 + Math.sin(t * 0.7 + i * 1.7) * 0.4;
      const z = -2 - ((i * 3.7) % 1) * 13;
      const speed = 1.1 + (i % 4) * 0.28;
      const y = 15 - (((i * 1.31) + t * speed) % 15);
      return <Box key={i} p={[x, y, z]} s={[0.09, 0.09, 0.09]} color="#eef4ff" line={0} />;
    })}
  </>
);
/* a night street frontage: dark buildings, a few lit windows */
const NightStreet: React.FC<{ a?: string; b?: string }> = ({ a = "#1a2338", b = "#202a44" }) => (
  <>
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color={a} line={0} />
    <Building p={[-8.6, 0, -9.6]} s={[5.4, 9.5, 4]} color={b} seed={3} />
    <Building p={[8.6, 0, -9.6]} s={[5.4, 8.2, 4]} color={b} seed={7} />
    {/* a few lit windows in the dark facades */}
    <Box p={[-9.4, 6.4, -9.3]} s={[0.9, 1.2, 0.06]} color="#ffd36a" line={0} />
    <Box p={[7.6, 5.2, -9.3]} s={[0.9, 1.2, 0.06]} color="#ffd36a" line={0} />
    <Box p={[-7.8, 3.6, -9.3]} s={[0.9, 1.2, 0.06]} color="#8ae8ff" line={0} />
    <StreetLamp p={[-6.8, 0, -4.2]} />
    <StreetLamp p={[6.8, 0, -4.2]} flip />
  </>
);
/* a high-voltage pylon, sparking at the top after the strike */
const Pylon: React.FC<{ p: V3; t: number }> = ({ p, t }) => {
  const flick = 0.55 + 0.45 * Math.sin(t * 9);
  return (
    <group position={p}>
      <Box p={[-0.9, 2.6, 0]} s={[0.35, 5.4, 0.35]} color="#3a3a48" line={1} rot={[0, 0, 0.22]} />
      <Box p={[0.9, 2.6, 0]} s={[0.35, 5.4, 0.35]} color="#3a3a48" line={1} rot={[0, 0, -0.22]} />
      <Box p={[0, 5.4, 0]} s={[0.4, 1.6, 0.4]} color="#3a3a48" line={1} />
      <Box p={[0, 6.1, 0]} s={[4.6, 0.35, 0.35]} color="#3a3a48" line={1} />
      <Box p={[0, 5.2, 0]} s={[3.4, 0.3, 0.3]} color="#3a3a48" line={1} />
      <Glow p={[1.9, 6.1, 0.4]} r={1.6} color="#ff9a3a" o={0.35 * flick + 0.25} />
      <Ball p={[1.9, 6.1, 0]} r={0.22} color="#ffd36a" />
    </group>
  );
};
/* Ukraine flag: blue over yellow, drawn in code */
const UkraineFlag: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 0.41, 0]} s={[1.95, 0.83, 0.06]} color="#2f6fb2" line={1} />
    <Box p={[0, -0.41, 0]} s={[1.95, 0.83, 0.06]} color="#ffd23a" line={1} />
  </group>
);

/* =================== S1 0 – 12.85  hook: 850,000 people, no power, no heat =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 16.5], look: [0, 4.0, -6], fov: 60 },
  { t: 12.85, pos: [0, 4.2, 14.5], look: [0, 4.0, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.35, 0.9, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 2.0, 2.55, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 3.9, 4.45, Easing.out(Easing.back(2.2)));
  const sK = seg(t, 6.6, 7.15, Easing.out(Easing.back(1.7)));
  const b3K = seg(t, 11.0, 11.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[1.5, 0.08]]} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#141d2e" b="#101828" unit={2.6} w={60} d={52} />
    <NightStreet />
    <Snow t={t} />
    <Pylon p={[-6.4, 0, -6.0]} t={t} />
    <Person p={[-2.2, 0, -2.8]} h={3.9} look={residentA} f={f} pose={{ mood: "worry", arms: "up", armK: 0.7, armR: [0.5, 1.2], lookX: 0.3, nerv: 0.3 }} />
    <Person p={[2.6, 0, -3.2]} h={3.75} look={residentB} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.3, nerv: 0.35 }} />
    <Sign p={[0, 17.4, -12]} s={[11.6, 0.95]} text="UKRAINE — 30 NOVEMBER" bg="#101828" fg="#8ae8ff" size={88} frame="#38b6d9" />
    {bK > 0.02 ? <group position={[0, 13.2, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "850,000 PEOPLE", s: 88, c: "#ff9a8a" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 9.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "NO POWER.", s: 80, c: "#f5f7fa" }, { t: "NO HEAT.", s: 80, c: "#ffd36a" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 6.4, -9.8]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={9.6} text="WINTER" /></group> : null}
    {sK > 0.02 && t < 11.0 ? <group position={[0, 4.4, -9.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.4, 0.95]} text="SIX REGIONS AT ONCE" bg="#0d2f47" fg="#8ae8ff" size={80} frame="#38b6d9" /></group> : null}
    {b3K > 0.02 ? <group position={[0, 4.4, -9.4]} scale={[b3K, b3K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#1d1608" frame="#c9a227" lines={[{ t: "NINE REGIONS", s: 72, c: "#ffd36a" }, { t: "IN THE DARK", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 12.85 – 26.54  the two regions: 600,000 + 250,000 =================== */
const K2: Key[] = [
  { t: 12.85, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 26.54, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const sK = seg(t, 13.1, 13.65, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 14.2, 14.75, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 18.5, 19.05, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 19.6, 20.15, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 22.2, 22.75, Easing.out(Easing.back(2.2)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[14.3, 0.08]]} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#141d2e" b="#101828" unit={2.6} w={60} d={52} />
    <NightStreet a="#141d2e" b="#1a2338" />
    <Snow t={t} n={40} />
    <Pylon p={[-6.4, 0, -6.0]} t={t} />
    <Pylon p={[6.6, 0, -7.0]} t={t} />
    <Person p={[-2.4, 0, -2.8]} h={3.85} look={residentA} f={f} pose={{ mood: "shock", arms: "up", armK: 0.75, armR: [0.4, 1.3], lookX: 0.4, nerv: 0.4 }} />
    <Person p={[2.8, 0, -3.2]} h={3.8} look={residentC} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.3, nerv: 0.35 }} />
    {sK > 0.02 && t < 14.2 ? <group position={[0, 14.6, -11]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="DNIPROPETROVSK" bg="#101828" fg="#ffd36a" size={84} frame="#c9a227" /></group> : null}
    {bK > 0.02 && t < 18.5 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "600,000+ WITHOUT", s: 66, c: "#ff9a8a" }, { t: "POWER", s: 88, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 && t < 19.6 ? <group position={[0, 10.2, -10.2]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[10.4, 0.95]} text="KHARKIV" bg="#0d2f47" fg="#8ae8ff" size={96} frame="#38b6d9" /></group> : null}
    {b2K > 0.02 && t < 22.2 ? <group position={[0, 8.2, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={11.6} bg="#101828" frame="#c9a227" lines={[{ t: "250,000 MORE", s: 76, c: "#ffd36a" }, { t: "WENT DARK", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 5.6, -9.6]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={12.4} text="850,000 IN ONE NIGHT" /></group> : null}
  </>);
};

/* =================== S3 26.54 – 38.53  hospitals on generators, 79 attacks =================== */
const K3: Key[] = [
  { t: 26.54, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 38.53, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 26.6, 27.15, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 28.3, 28.85, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 36.0, 36.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[36.1, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    <Snow t={t} n={45} />
    {/* a hospital block, one wing lit; a generator humming outside */}
    <Building p={[-6.2, 0, -9.2]} s={[7.0, 10.5, 4.5]} color="#2b3852" seed={5} />
    <Box p={[-6.2, 4.4, -6.8]} s={[1.1, 1.4, 0.06]} color="#ffd36a" line={0} />
    <Box p={[-4.6, 4.4, -6.8]} s={[1.1, 1.4, 0.06]} color="#ffd36a" line={0} />
    <Box p={[4.8, 0.7, -4.6]} s={[2.6, 1.4, 1.6]} color="#c9a227" line={2} />
    <Box p={[4.8, 1.6, -4.6]} s={[2.8, 0.25, 1.8]} color="#8a6d1f" line={2} />
    <Glow p={[4.8, 1.8, -4.0]} r={2.4} color="#ffd36a" o={0.22} />
    <Person p={[-1.8, 0, -2.8]} h={3.85} look={residentA} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4, nerv: 0.3 }} />
    <Person p={[1.6, 0, -3.4]} h={3.7} look={residentB} f={f} pose={{ mood: "worry", arms: "head", armK: 0.7, lookX: -0.4, nerv: 0.35 }} />
    <Sign p={[0, 17.4, -12]} s={[8.4, 0.95]} text="HOSPITAL" bg="#101828" fg="#8ae8ff" size={96} frame="#38b6d9" />
    {bK > 0.02 && t < 28.3 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "HOSPITALS ON", s: 72, c: "#ffd36a" }, { t: "GENERATORS", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 36.0 ? <group position={[0, 9.8, -10.2]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.6, 0.95]} text="APARTMENT BLOCKS WENT COLD" bg="#2a0f14" fg="#ff9a8a" size={70} frame="#e5233a" /></group> : null}
    {b2K > 0.02 ? <group position={[0, 6.4, -9.8]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "79 TIMES", s: 88, c: "#ff9a8a" }, { t: "IN ONE WEEK", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 38.53 – 47.12  hourly cuts + Zaporizhzhia =================== */
const K4: Key[] = [
  { t: 38.53, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 47.12, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 39.0, 39.55, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 41.3, 41.85, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 43.0, 43.55, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 45.8, 46.35, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[43.1, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#1d1016" b="#160c11" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2b1d24" line={0} />
    <Snow t={t} n={40} />
    {/* dark apartment blocks; one window glows from a candle */}
    <Building p={[-7.4, 0, -9.2]} s={[6.0, 11.0, 4.5]} color="#241a22" seed={9} />
    <Building p={[7.4, 0, -9.2]} s={[6.0, 9.5, 4.5]} color="#2a1e26" seed={11} />
    <Box p={[-7.4, 6.8, -6.8]} s={[0.9, 1.2, 0.06]} color="#ffd36a" line={0} />
    <Glow p={[-7.4, 6.8, -6.4]} r={1.8} color="#ffd36a" o={0.3} />
    <Person p={[-2.6, 0, -2.8]} h={3.85} look={residentA} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4, nerv: 0.35 }} />
    <Person p={[2.4, 0, -3.2]} h={3.7} look={residentB} f={f} pose={{ mood: "worry", arms: "head", armK: 0.7, lookX: -0.4, nerv: 0.3 }} />
    <Person p={[4.6, 0, -3.8]} h={3.6} look={residentC} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.25 }} />
    {bK > 0.02 && t < 41.3 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "HOURLY POWER CUTS", s: 72, c: "#ffd36a" }, { t: "ACROSS MOST OF THE COUNTRY", s: 48, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 43.0 ? <group position={[0, 10.0, -10.2]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.2, 0.95]} text="SCHEDULED — NOT RANDOM" bg="#0d2f47" fg="#8ae8ff" size={76} frame="#38b6d9" /></group> : null}
    {b2K > 0.02 && t < 45.8 ? <group position={[0, 9.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "ZAPORIZHZHIA:", s: 64, c: "#ff9a8a" }, { t: "AT LEAST 9 INJURED", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 ? <group position={[0, 6.4, -9.8]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[11.4, 0.95]} text="INCLUDING 2 CHILDREN" bg="#101828" fg="#ffd36a" size={84} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S5 47.12 – 53.42  Moscow's line, attributed =================== */
const K5: Key[] = [
  { t: 47.12, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 53.42, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 47.2, 47.75, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 48.3, 48.85, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 50.0, 50.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[47.3, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2c1218" line={0} />
    <Snow t={t} n={30} />
    {/* a dark podium under a single red light; no person depicted */}
    <Box p={[0, 0.9, -4.6]} s={[4.6, 1.8, 2.2]} color="#3d1a22" line={2} />
    <Box p={[0, 2.0, -4.6]} s={[5.0, 0.3, 2.5]} color="#2a0f14" line={2} />
    <Glow p={[0, 3.2, -4.2]} r={3.2} color="#ff3b3b" o={0.28} />
    <Person p={[-5.6, 0, -3.4]} h={3.8} look={residentA} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, nerv: 0.3 }} />
    <Person p={[5.6, 0, -3.4]} h={3.8} look={residentB} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.3 }} />
    {bK > 0.02 && t < 48.3 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "MOSCOW SAYS:", s: 64, c: "#ff9a8a" }, { t: "STRIKES WILL CONTINUE", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 50.0 ? <group position={[0, 9.8, -10.2]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="FUEL + ENERGY TARGETS" bg="#101828" fg="#ffd36a" size={78} frame="#c9a227" /></group> : null}
    {b2K > 0.02 ? <group position={[0, 6.6, -9.8]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#160d18" frame="#e5233a" lines={[{ t: "IT CLAIMS THEY AID", s: 60, c: "#8ae8ff" }, { t: "THE MILITARY", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 53.42 – 64.5  the payoff: a campaign, winter as a weapon =================== */
const K6: Key[] = [
  { t: 53.42, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 64.5, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 53.5, 54.05, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 54.8, 55.35, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 58.9, 59.45, Easing.out(Easing.back(1.7)));
  const b3K = seg(t, 61.1, 61.65, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 62.8, 63.35, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Snow t={t} n={50} />
    <Cyl p={[-4.8, 3.2, -4.2]} rt={0.09} rb={0.09} h={6.4} color="#8a8f9c" line={1} />
    <UkraineFlag p={[-4.8, 5.6, -4.2]} />
    <Person p={[-2.6, 0, -2.6]} h={3.8} look={residentA} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4, nerv: 0.25 }} />
    <Person p={[3.4, 0, -2.6]} h={3.8} look={residentB} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.25 }} />
    {bK > 0.02 && t < 54.8 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "NOT ONE STRIKE —", s: 64, c: "#ffd36a" }, { t: "A CAMPAIGN", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 58.9 ? <group position={[0, 9.8, -10.2]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="79 ATTACKS IN A WEEK" bg="#2a0f14" fg="#ff9a8a" size={80} frame="#e5233a" /></group> : null}
    {b2K > 0.02 && t < 61.1 ? <group position={[0, 10.4, -10.4]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "WINTER", s: 88, c: "#8ae8ff" }, { t: "AS A WEAPON", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {b3K > 0.02 ? <group position={[0, 6.6, -9.8]} scale={[b3K, b3K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "THE GOAL: TO FREEZE", s: 60, c: "#ff9a8a" }, { t: "A COUNTRY", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 3.9, -9.4]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 12.85, 26.54, 38.53, 47.12, 53.42, 64.5];
export const TdnV27: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#141d2e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#141f36" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#101c30">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d1016" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#141d2e">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0c1626" trans="whip">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 12.85 ? "rgba(120,170,255,.06)" : t < 26.54 ? "rgba(120,170,255,.06)" : t < 38.53 ? "rgba(255,200,110,.05)" : t < 47.12 ? "rgba(255,120,100,.06)" : t < 53.42 ? "rgba(255,80,80,.06)" : "rgba(120,170,255,.06)"} />
      {/* S1 chip: what this is */}
      {t > 0.4 && t < 2.6 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center" }}>
          <span style={{ display: "inline-block", background: "rgba(10,16,30,.88)", color: "#8ae8ff", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 38, padding: "14px 26px", borderRadius: 18 }}>
            RUSSIA HITS UKRAINE'S POWER GRID
          </span>
        </div>
      ) : null}
      <Captions />
    </AbsoluteFill>
  );
};
