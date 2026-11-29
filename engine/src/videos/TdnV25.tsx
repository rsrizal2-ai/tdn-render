// TDN v25 — "El Niño floods Peru & Ecuador":
// El Niño-driven floods, 28–30 Nov 2026. Ecuador: at least 34 dead since late
// August, ~47,000 affected (National Secretariat for Risk Management, SNGR,
// via AFP/AP/Al Jazeera/Euronews, 28 Nov 2026); two more died Friday 27 Nov
// when a mudslide hit their homes; 23 injured, ~31,000 homes affected.
// Piura, Peru: a record 143mm of rain in 24 hours, streets under waist-high
// water; ~400 people rescued from flooded homes, about a dozen still trapped;
// ~2,000 families affected in preliminary reports (INDECI chief Luis Vasquez).
// Manta: two rivers burst their banks, residents waded through chest-deep
// water. Esmeraldas: families evacuated after two rivers burst their banks.
// 50+ road sections damaged, 10+ closed, including the Quito–coast highway;
// Tumbes River flooded part of the Pan-American Highway. Red alert for Piura
// + Tumbes until Monday; El Niño expected at extraordinary strength until
// February. Both countries declared national emergencies. No real people are
// depicted; the president is not named on screen. All numbers are the
// agencies' own figures as reported 28 Nov 2026.
// Sources: Al Jazeera/AFP, Associated Press, Euronews, France 24/AFP.
// Verified 30 Nov 2026.
// 9:16 720x1280 30fps, 1898 frames (63.19 s voiceover). Production only — parent releases.
// CUTS = [0, 7.56, 18.66, 27.48, 38.53, 52.51, 63.19].
// S1 hook / S2 Piura record rain / S3 rescues / S4 Ecuador toll /
// S5 Manta + Esmeraldas + roads / S6 emergencies + outlook
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Building, StreetLamp, Barrier } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const residentA: Look = { skin: "#e8b98d", body: "#3f6fb2", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#1b1b2a" };
const residentB: Look = { skin: "#f2c894", body: "#c0643a", outfit: "shirt", hair: "short", hairColor: "#3a2c1c", shoe: "#23231f" };
const rescuer: Look = { skin: "#eec39a", body: "#e2701d", outfit: "shirt", hair: "short", hairColor: "#1b1b2a", shoe: "#14141f" };
const residentC: Look = { skin: "#d9a87e", body: "#2f8f6e", outfit: "shirt", hair: "short", hairColor: "#4a4a55", shoe: "#1b1b2a" };

/* ---------- scene wrapper (same pattern as TdnV6–TdnV21) ---------- */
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
/* deterministic rain streaks: pure function of t and index (no Math.random) */
const Rain: React.FC<{ t: number; n?: number }> = ({ t, n = 55 }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const x = ((i * 7.13) % 1) * 26 - 13;
      const z = -2 - ((i * 3.7) % 1) * 13;
      const speed = 9 + (i % 5);
      const y = 15 - (((i * 1.31) + t * speed) % 15);
      return <Box key={i} p={[x, y, z]} s={[0.05, 0.95, 0.05]} color="#9fc8ee" line={0} rot={[0, 0, 0.12]} />;
    })}
  </>
);
/* floodwater: a wide flat slab; people standing in it have their legs hidden */
const Water: React.FC<{ top?: number; color?: string }> = ({ top = 1.1, color = "#2f6fb2" }) => (
  <group>
    <Box p={[0, top - 0.25, -2]} s={[60, 0.5, 44]} color={color} line={0} />
    <Box p={[0, top + 0.02, -2]} s={[60, 0.04, 44]} color="#7ec8ff" line={0} />
  </group>
);
/* floating debris bobbing on the water surface */
const Debris: React.FC<{ t: number; top?: number }> = ({ t, top = 1.1 }) => (
  <>
    {[[ -5.5, -3.5, 0.9, 0.5 ], [ 3.8, -6.5, 1.1, 0.6 ], [ 6.2, -2.0, 0.7, 0.45 ], [ -2.2, -7.8, 1.0, 0.55 ]].map(([x, z, w, h], i) => (
      <Box key={i} p={[x, top + 0.12 + Math.sin(t * 1.5 + i * 2.1) * 0.05, z]} s={[w, h * 0.4, h]} color="#8a5a32" line={2} rot={[0, i * 0.7, 0]} />
    ))}
  </>
);
/* a street frontage: two buildings + lamps, used in the flooded-city scenes */
const Street: React.FC<{ a?: string; b?: string }> = ({ a = "#2b3852", b = "#31405e" }) => (
  <>
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color={a} line={0} />
    <Building p={[-8.6, 0, -9.6]} s={[5.4, 9.5, 4]} color={b} seed={3} />
    <Building p={[8.6, 0, -9.6]} s={[5.4, 8.2, 4]} color={b} seed={7} />
    <StreetLamp p={[-6.8, 0, -4.2]} />
    <StreetLamp p={[6.8, 0, -4.2]} flip />
  </>
);

/* =================== S1 0 – 7.56  hook: a desert city, drowned in a day =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 16.5], look: [0, 4.0, -6], fov: 60 },
  { t: 7.56, pos: [0, 4.2, 14.5], look: [0, 4.0, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.35, 0.9, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 3.93, 4.4, Easing.out(Easing.back(2.2)));
  const sK = seg(t, 6.0, 6.5, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[4.0, 0.08]]} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={60} d={52} />
    <Street />
    <Water top={0.7} />
    <Debris t={t} top={0.7} />
    <Rain t={t} />
    {/* two residents wade through the flooded street */}
    <Person p={[-2.6, 0, -2.8]} h={3.9} look={residentA} f={f} pose={{ mood: "worry", arms: "up", armK: 0.7, armR: [0.5, 1.2], lookX: 0.3, nerv: 0.3 }} />
    <Person p={[2.4, 0, -3.2]} h={3.75} look={residentB} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.3, nerv: 0.35 }} />
    <Sign p={[0, 17.4, -12]} s={[11.6, 0.95]} text="PERU + ECUADOR" bg="#101828" fg="#8ae8ff" size={88} frame="#38b6d9" />
    {bK > 0.02 ? <group position={[0, 13.2, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={11.8} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "A DESERT CITY,", s: 76, c: "#8ae8ff" }, { t: "DROWNED IN A DAY", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 8.8, -10.2]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={9.6} text="EL NIÑO" /></group> : null}
    {sK > 0.02 ? <group position={[0, 5.9, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="THE RAIN IS NOT DONE YET" bg="#101828" fg="#ffd36a" size={80} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S2 7.56 – 18.66  Piura: a record 143mm in 24 hours =================== */
const K2: Key[] = [
  { t: 7.56, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 18.66, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const rK = seg(t, 9.21, 9.7, Easing.out(Easing.back(1.7)));
  const aK = seg(t, 13.64, 14.1, Easing.out(Easing.back(1.7)));
  const wK = seg(t, 16.41, 16.9, Easing.out(Easing.back(2.2)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[9.3, 0.08]]} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={60} d={52} />
    <Street a="#26334d" b="#2b3852" />
    <Water top={1.0} />
    <Debris t={t} top={1.0} />
    <Rain t={t} />
    {/* a rain gauge, filling fast: open rim so the blue fill reads */}
    <Cyl p={[-4.2, 1.3, -5.2]} rt={0.45} rb={0.45} h={2.6} color="#2f6fb2" line={0} />
    <Cyl p={[-4.2, 2.65, -5.2]} rt={0.55} rb={0.55} h={0.18} color="#dfe8ff" line={2} />
    <Sign p={[-4.2, 4.4, -4.8]} s={[4.2, 0.8]} text="RAIN GAUGE" bg="#101828" fg="#8ae8ff" size={88} frame="#38b6d9" />
    {/* a stranded car, half under water */}
    <Box p={[5.4, 0.9, -3.0]} s={[3.4, 1.0, 1.6]} color="#b03a3a" line={2} />
    <Box p={[5.2, 1.8, -3.0]} s={[1.8, 0.8, 1.4]} color="#8a2a2a" line={2} />
    <Person p={[-1.6, 0, -2.8]} h={3.85} look={residentA} f={f} pose={{ mood: "shock", arms: "up", armK: 0.75, armR: [0.4, 1.3], lookX: 0.4, nerv: 0.4 }} />
    <Sign p={[0, 17.4, -12]} s={[8.4, 0.95]} text="PIURA, PERU" bg="#101828" fg="#ffd36a" size={92} frame="#c9a227" />
    {rK > 0.02 ? <group position={[0, 13.2, -11]} scale={[rK, rK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "143 MILLIMETERS", s: 84, c: "#8ae8ff" }, { t: "IN 24 HOURS", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {aK > 0.02 ? <group position={[0, 9.4, -10.2]} scale={[aK, aK, 1]}><Board p={[0, 0, 0]} w={11.6} bg="#1d1608" frame="#c9a227" lines={[{ t: "100x THE NOVEMBER", s: 68, c: "#ffd36a" }, { t: "DAILY AVERAGE", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {wK > 0.02 ? <group position={[0, 6.2, -9.6]} scale={[wK, wK, 1]}><Stamp p={[0, 0, 0]} w={10.8} text="WAIST-HIGH WATER" /></group> : null}
  </>);
};

/* =================== S3 18.66 – 27.48  rescues: 400 pulled out, a dozen still trapped =================== */
const K3: Key[] = [
  { t: 18.66, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 27.48, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 19.46, 19.95, Easing.out(Easing.back(1.7)));
  const tK = seg(t, 21.57, 22.05, Easing.out(Easing.back(1.7)));
  const fK = seg(t, 24.71, 25.2, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[19.5, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={60} d={52} />
    <Street a="#26334d" b="#2b3852" />
    <Water top={0.7} />
    <Debris t={t} top={0.7} />
    <Rain t={t} n={35} />
    {/* the rescue boat: hull + rescuer aboard, a resident waving from the water */}
    <Box p={[1.6, 1.15, -3.2]} s={[4.6, 0.9, 1.8]} color="#e2701d" line={2} />
    <Box p={[1.6, 1.7, -3.2]} s={[4.8, 0.25, 2.0]} color="#b3550f" line={2} />
    <Person p={[2.6, 1.6, -3.2]} h={3.85} look={rescuer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.8, 0.9], lookX: -0.5 }} />
    <Person p={[-3.4, 0, -2.8]} h={3.8} look={residentB} f={f} pose={{ mood: "worry", arms: "up", armK: 0.8, armR: [0.4, 1.4], armL: [0.4, 1.4], lookX: 0.5, nerv: 0.45 }} />
    <Person p={[-5.6, 0, -3.8]} h={3.7} look={residentC} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, nerv: 0.3 }} />
    <Glow p={[1.6, 2.2, -2.6]} r={3.0} color="#ff9a3a" o={0.25} />
    {bK > 0.02 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "400 RESCUED", s: 84, c: "#8ae8ff" }, { t: "FROM FLOODED HOMES", s: 62, c: "#f5f7fa" }]} /></group> : null}
    {tK > 0.02 ? <group position={[0, 9.8, -10.2]} scale={[tK, tK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="ABOUT A DOZEN STILL TRAPPED" bg="#2a0f14" fg="#ff9a8a" size={78} frame="#e5233a" /></group> : null}
    {fK > 0.02 ? <group position={[0, 6.6, -9.8]} scale={[fK, fK, 1]}><Board p={[0, 0, 0]} w={11.8} bg="#1d1608" frame="#c9a227" lines={[{ t: "2,000 FAMILIES AFFECTED", s: 64, c: "#ffd36a" }, { t: "PRELIMINARY REPORTS", s: 56, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 27.48 – 38.53  Ecuador: the toll is heavier =================== */
const K4: Key[] = [
  { t: 27.48, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 38.53, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const dK = seg(t, 29.91, 30.4, Easing.out(Easing.back(1.7)));
  const aK = seg(t, 32.65, 33.1, Easing.out(Easing.back(1.7)));
  const mK = seg(t, 35.01, 35.5, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[35.1, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#2b1d24" b="#21161c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3d2430" line={0} />
    <Water top={0.6} color="#3a5a8a" />
    <Rain t={t} n={40} />
    {/* a hillside home half-buried by the mudslide */}
    <Box p={[-5.2, 1.1, -4.8]} s={[4.4, 2.2, 3.2]} color="#c9a227" line={2} />
    <Box p={[-5.2, 2.6, -4.8]} s={[4.8, 0.5, 3.6]} color="#8a2a2a" line={2} />
    <Box p={[-1.6, 0.9, -3.8]} s={[4.2, 1.8, 3.0]} color="#6b4a2a" line={2} rot={[0, 0, 0.28]} />
    <Box p={[0.6, 0.5, -3.6]} s={[3.0, 1.0, 2.4]} color="#5a3a20" line={2} rot={[0, 0, 0.12]} />
    <Plant p={[6.8, 0, -3.2]} />
    <Person p={[3.8, 0, -3.0]} h={3.85} look={residentA} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.4 }} />
    <Person p={[4.9, 0, -3.4]} h={3.7} look={residentB} f={f} pose={{ mood: "worry", arms: "head", armK: 0.7, lookX: -0.5, nerv: 0.35 }} />
    <Sign p={[0, 17.4, -12]} s={[9.6, 0.95]} text="ECUADOR" bg="#2a0f14" fg="#ff9a8a" size={92} frame="#e5233a" />
    {dK > 0.02 ? <group position={[0, 13.4, -11]} scale={[dK, dK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "34 DEAD", s: 88, c: "#ff9a8a" }, { t: "SINCE LATE AUGUST", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {aK > 0.02 ? <group position={[0, 9.8, -10.2]} scale={[aK, aK, 1]}><Sign p={[0, 0, 0]} s={[11.2, 0.95]} text="47,000 PEOPLE AFFECTED" bg="#101828" fg="#ffd36a" size={82} frame="#c9a227" /></group> : null}
    {mK > 0.02 ? <group position={[0, 6.6, -9.8]} scale={[mK, mK, 1]}><Board p={[0, 0, 0]} w={11.8} bg="#160d18" frame="#e5233a" lines={[{ t: "TWO MORE DIED FRIDAY", s: 62, c: "#ff9a8a" }, { t: "A MUDSLIDE HIT THEIR HOMES", s: 50, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 38.53 – 52.51  Manta + Esmeraldas + the roads =================== */
const K5: Key[] = [
  { t: 38.53, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 52.51, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const mK = seg(t, 38.95, 39.45, Easing.out(Easing.back(1.7)));
  const eK = seg(t, 43.71, 44.2, Easing.out(Easing.back(1.7)));
  const rK = seg(t, 47.57, 48.05, Easing.out(Easing.back(1.7)));
  const hK = seg(t, 49.84, 50.3, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[39.0, 0.08]]} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={60} d={52} />
    <Street a="#26334d" b="#2b3852" />
    {/* chest-deep water here: mid-torso ~1.5 for this puppet */}
    <Water top={1.5} />
    <Debris t={t} top={1.5} />
    <Rain t={t} n={45} />
    {/* residents wade chest-deep; a mattress floats by with belongings */}
    <Person p={[-2.8, 0, -2.8]} h={3.9} look={residentA} f={f} pose={{ mood: "worry", arms: "up", armK: 0.6, armR: [0.5, 1.1], lookX: 0.3, nerv: 0.35 }} />
    <Person p={[1.8, 0, -3.2]} h={3.75} look={residentC} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.3, nerv: 0.3 }} />
    <Box p={[5.6, 1.65 + Math.sin(t * 1.4) * 0.05, -2.6]} s={[2.6, 0.3, 1.4]} color="#8ae8ff" line={2} rot={[0, 0.3, 0]} />
    <Box p={[5.6, 1.95 + Math.sin(t * 1.4) * 0.05, -2.6]} s={[0.9, 0.5, 0.8]} color="#c0643a" line={2} rot={[0, 0.3, 0]} />
    <Barrier p={[-6.6, 0, -2.6]} />
    <Sign p={[0, 17.4, -12]} s={[10.6, 0.95]} text="MANTA — PORT CITY" bg="#0d2f47" fg="#8ae8ff" size={84} frame="#38b6d9" />
    {mK > 0.02 ? <group position={[0, 13.4, -11]} scale={[mK, mK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "CHEST-DEEP WATER", s: 76, c: "#8ae8ff" }, { t: "TWO RIVERS BURST", s: 62, c: "#f5f7fa" }]} /></group> : null}
    {eK > 0.02 ? <group position={[0, 9.8, -10.2]} scale={[eK, eK, 1]}><Sign p={[0, 0, 0]} s={[12.6, 0.95]} text="ESMERALDAS: FAMILIES EVACUATED" bg="#101828" fg="#ffd36a" size={72} frame="#c9a227" /></group> : null}
    {rK > 0.02 ? <group position={[0, 6.9, -9.8]} scale={[rK, rK, 1]}><Board p={[0, 0, 0]} w={11.4} bg="#1d1608" frame="#c9a227" lines={[{ t: "50+ ROADS DAMAGED", s: 70, c: "#ffd36a" }, { t: "10+ CLOSED", s: 70, c: "#f5f7fa" }]} /></group> : null}
    {hK > 0.02 ? <group position={[0, 4.1, -9.4]} scale={[hK, hK, 1]}><Sign p={[0, 0, 0]} s={[12.6, 0.9]} text="QUITO–COAST HIGHWAY CLOSED" bg="#2a0f14" fg="#ff9a8a" size={74} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S6 52.51 – 63.19  emergencies declared, the water still rising =================== */
const K6: Key[] = [
  { t: 52.51, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 63.19, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
/* Peru flag: red-white-red vertical; Ecuador flag: yellow-blue-red horizontal */
const PeruFlag: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[-0.64, 0, 0]} s={[0.64, 1.65, 0.06]} color="#e5233a" line={1} />
    <Box p={[0, 0, 0]} s={[0.64, 1.65, 0.06]} color="#f5f7fa" line={1} />
    <Box p={[0.64, 0, 0]} s={[0.64, 1.65, 0.06]} color="#e5233a" line={1} />
  </group>
);
const EcuadorFlag: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 0.41, 0]} s={[1.95, 0.83, 0.06]} color="#ffd23a" line={1} />
    <Box p={[0, -0.21, 0]} s={[1.95, 0.41, 0.06]} color="#2f6fb2" line={1} />
    <Box p={[0, -0.62, 0]} s={[1.95, 0.41, 0.06]} color="#e5233a" line={1} />
  </group>
);
const S6 = ({ t, f }: Ctx) => {
  const eK = seg(t, 52.71, 53.2, Easing.out(Easing.back(1.7)));
  const fK = seg(t, 55.85, 56.35, Easing.out(Easing.back(1.7)));
  const wK = seg(t, 59.31, 59.8, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 61.77, 62.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Water top={0.6} color="#3a5a8a" />
    <Rain t={t} n={25} />
    {/* the two flags, standing in the floodwater */}
    <Cyl p={[-4.8, 3.2, -4.2]} rt={0.09} rb={0.09} h={6.4} color="#8a8f9c" line={1} />
    <PeruFlag p={[-4.8, 5.6, -4.2]} />
    <Cyl p={[4.8, 3.2, -4.2]} rt={0.09} rb={0.09} h={6.4} color="#8a8f9c" line={1} />
    <EcuadorFlag p={[4.8, 5.6, -4.2]} />
    <Person p={[-3.4, 0, -2.6]} h={3.8} look={residentA} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4, nerv: 0.3 }} />
    <Person p={[3.4, 0, -2.6]} h={3.8} look={residentB} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.3 }} />
    {eK > 0.02 ? <group position={[0, 13.4, -11]} scale={[eK, eK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "NATIONAL EMERGENCIES", s: 66, c: "#ffd36a" }, { t: "DECLARED IN BOTH COUNTRIES", s: 52, c: "#f5f7fa" }]} /></group> : null}
    {fK > 0.02 ? <group position={[0, 9.8, -10.2]} scale={[fK, fK, 1]}><Sign p={[0, 0, 0]} s={[12.6, 0.95]} text="EL NIÑO: EXTRAORDINARY UNTIL FEBRUARY" bg="#0d2f47" fg="#8ae8ff" size={66} frame="#38b6d9" /></group> : null}
    {wK > 0.02 ? <group position={[0, 6.9, -9.8]} scale={[wK, wK, 1]}><Board p={[0, 0, 0]} w={7.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "THE WATER IS", s: 72, c: "#f5f7fa" }, { t: "STILL RISING", s: 84, c: "#ff9a8a" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 3.9, -9.4]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 7.56, 18.66, 27.48, 38.53, 52.51, 63.19];
export const TdnV25: React.FC = () => {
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
      <Grade t={t} shaft={false} tint={t < 7.56 ? "rgba(120,170,255,.06)" : t < 18.66 ? "rgba(120,170,255,.06)" : t < 27.48 ? "rgba(255,200,110,.05)" : t < 38.53 ? "rgba(255,120,100,.06)" : t < 52.51 ? "rgba(120,170,255,.06)" : "rgba(255,200,110,.05)"} />
      {/* S1 chip: what this is */}
      {t > 0.4 && t < 2.6 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center" }}>
          <span style={{ display: "inline-block", background: "rgba(10,16,30,.88)", color: "#8ae8ff", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 38, padding: "14px 26px", borderRadius: 18 }}>
            EL NIÑO FLOODS PERU + ECUADOR
          </span>
        </div>
      ) : null}
      <Captions />
    </AbsoluteFill>
  );
};
