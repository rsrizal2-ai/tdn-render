// TDN v38 — "Thirteen Million People Under a Level Four Flood Warning":
// A powerful El Niño storm slammed Southern California on Tuesday,
// December 1, 2026. The National Weather Service put more than 13
// million people under a rare Level 4 of 4 excessive-rainfall risk.
// Thousand Oaks got more than 10 inches of rain, shattering records.
// A debris flow hit a home in Lake Sherwood; a 72-year-old man is
// missing, presumed dead (Ventura County Sheriff). In Camarillo, floodwater
// swamped nearly 200 homes; firefighters pulled 16 people and 11 pets
// from the water; five people and a dog were pulled from the Santa Clara
// River. LA Mayor Karen Bass declared a local emergency; Governor Newsom
// declared a state of emergency for LA and Ventura counties; 217
// properties near burn scars were ordered to evacuate. Universal Studios,
// the LA Zoo and the Getty closed; 388 flights delayed at LAX. Twist: the
// hills that burned in the January 2025 wildfires could no longer hold
// the rain.
// STORY SWAP (4 Dec 2026): the assigned Gaza story (20,000+ tents
// flooded) was NOT used — the figure comes from a single party (the
// Hamas-run Gaza Government Media Office), relayed by Reuters/AP but
// flagged as not independently verifiable, with a conflicting Civil
// Defence tally; per the task gate it failed the 2-independent-source
// standard, so the fallback Southern California storm story was used.
// Sources: NWS via Insurance Business / Fox / Ulysse; Bloomberg Law;
// People (NBC); mayor.lacity.gov; USA Today; NPR; KTLA via Bloomberg.
// Verified 4 Dec 2026.
// 9:16 720x1280 30fps, 2013 frames (67.02 s voiceover). Production only — parent releases.
// CUTS = [0, 6.91, 18.45, 26.74, 38.01, 56.59, 67.02].
// S1 hook / S2 the rain / S3 Lake Sherwood / S4 rescues /
// S5 emergency + closures / S6 the twist + close
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const reporter: Look = { skin: "#e8b98d", body: "#1d2f4d", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const resident: Look = { skin: "#d9a06a", body: "#c0643a", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#1b1b2a" };
const official: Look = { skin: "#f2c894", body: "#2a3a5e", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const rescuer: Look = { skin: "#c98f5f", body: "#d97c1e", outfit: "shirt", hair: "short", hairColor: "#3a2c1c", shoe: "#1b1b2a" };

/* ---------- scene wrapper (same pattern as TdnV37) ---------- */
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

/* ---------- shared props (same pattern as TdnV37) ---------- */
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
/* deterministic rain streaks: thin slanted boxes falling with global time t */
const Rain: React.FC<{ t: number; n?: number; color?: string }> = ({ t, n = 12, color = "#6f9fd8" }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const x = -8 + ((i * 1.7) % 16);
      const y = 13 - ((t * 9 + i * 1.3) % 16);
      return <Box key={i} p={[x, y, -3.5]} s={[0.09, 1.5, 0.09]} color={color} line={0} rot={[0, 0, 0.22]} />;
    })}
  </>
);
/* a simple toon house: base + roof slab + door; tilt for the damaged one */
const ToonHouse: React.FC<{ p: V3; color?: string; roof?: string; tilt?: number; t?: number }> = ({ p, color = "#e8d9b0", roof = "#a03a2a", tilt = 0 }) => (
  <group position={p} rotation={[0, 0, tilt]}>
    <Box p={[0, 1.0, 0]} s={[3.2, 2.0, 2.6]} color={color} line={2} />
    <Box p={[0, 2.35, 0]} s={[3.7, 0.35, 3.0]} color={roof} line={2} rot={[0, 0, 0]} />
    <Box p={[0, 0.7, 1.32]} s={[0.9, 1.4, 0.1]} color="#4a3220" line={1} />
    <Box p={[-0.9, 1.3, 1.32]} s={[0.7, 0.7, 0.1]} color="#8ae8ff" line={1} />
    <Box p={[0.9, 1.3, 1.32]} s={[0.7, 0.7, 0.1]} color="#8ae8ff" line={1} />
  </group>
);
/* a simple toon rescue boat */
const Boat: React.FC<{ p: V3; t: number }> = ({ p, t }) => {
  const bob = 0.12 * Math.sin(t * 1.8);
  return (
    <group position={[p[0], p[1] + bob, p[2]]} rotation={[0, 0, 0.05 * Math.sin(t * 1.4)]}>
      <Box p={[0, 0.45, 0]} s={[3.6, 0.7, 1.4]} color="#d97c1e" line={2} />
      <Box p={[0, 0.95, 0]} s={[3.0, 0.4, 1.1]} color="#f5f7fa" line={2} />
    </group>
  );
};

/* =================== S1 0 – 6.91  hook: 13 million people, Level 4 of 4 =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.6, 17.5], look: [0, 3.8, -6], fov: 60 },
  { t: 6.91, pos: [0, 4.4, 15.5], look: [0, 3.8, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 5.63, 6.18, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.09]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16233a" line={0} />
    {/* flood water across the street */}
    <Box p={[0, 0.25, -3.0]} s={[24, 0.5, 9]} color="#1d4a6e" line={0} />
    <Box p={[0, 0.55, -3.0]} s={[24, 0.12, 9]} color="#2f6ea8" line={0} />
    <Rain t={t} n={14} />
    <ToonHouse p={[-4.6, 0.5, -5.6]} />
    <ToonHouse p={[4.8, 0.5, -5.8]} color="#d9c9a8" />
    <Person p={[-5.2, 0, -2.2]} h={3.85} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.3 }} />
    <Person p={[5.2, 0, -2.2]} h={3.8} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Plant p={[8.8, 0, -3.8]} />
    <Sign p={[0, 17.4, -12]} s={[11.2, 0.95]} text="NWS — DECEMBER 1" bg="#101828" fg="#8ae8ff" size={76} frame="#38b6d9" />
    {bK > 0.02 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "13 MILLION", s: 76, c: "#8ae8ff" }, { t: "PEOPLE", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.2, -10.2]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="LEVEL 4 OF 4" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S2 6.91 – 18.45  the rain: 10+ inches, records shattered =================== */
const K2: Key[] = [
  { t: 6.91, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 18.45, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const prog = clamp(seg(t, 9.0, 15.5));
  const bK = seg(t, 12.95, 13.5, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 7.2, 7.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[12.9, 0.08]]} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#14263e" b="#101e33" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Rain t={t} n={12} />
    {/* rain gauge: the column grows to the 10-inch mark */}
    <CanvasPlane p={[0, 5.6, -8.4]} s={[10.5, 6.2]} px={[900, 531]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#0d1524"; c.fillRect(0, 0, W, H);
      c.strokeStyle = "#22314e"; c.lineWidth = 2;
      for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(0, (H / 4) * i); c.lineTo(W, (H / 4) * i); c.stroke(); }
      const base = H - 90, maxH = 330;
      const rainH = maxH * prog;
      c.fillStyle = "#2f6ea8"; c.fillRect(330, base - rainH, 240, rainH);
      c.fillStyle = "#8ae8ff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 72px Inter, Arial";
      c.fillText("10+ IN", 450, base - rainH - 52);
      c.fillStyle = "#c9d4e8"; c.font = "900 44px Inter, Arial"; c.fillText("INCHES OF RAIN", 450, H - 44);
    }} />
    <Person p={[-5.6, 0, -2.6]} h={3.85} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -2.6]} h={3.8} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.3 }} />
    {sK > 0.02 && t < 12.95 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="TUESDAY — DECEMBER 1" bg="#101828" fg="#8ae8ff" size={84} frame="#38b6d9" /></group> : null}
    {bK > 0.02 ? <group position={[0, 10.2, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "10+ INCHES", s: 68, c: "#8ae8ff" }, { t: "THOUSAND OAKS", s: 68, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 18.45 – 26.74  Lake Sherwood: debris flow, 72 presumed dead =================== */
const K3: Key[] = [
  { t: 18.45, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 26.74, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 23.71, 24.26, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 18.75, 19.3, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[23.7, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    {/* the hillside gave way: brown slope + mud flow over the road */}
    <Box p={[-3.4, 3.6, -7.2]} s={[7.5, 5.2, 0.6]} color="#5a3d22" line={0} rot={[0, 0, 0.42]} />
    <Box p={[0.5, 0.5, -4.6]} s={[12, 1.0, 4]} color="#6e4a28" line={0} />
    <Box p={[2.5, 1.1, -4.4]} s={[5, 0.8, 3]} color="#7d5630" line={0} />
    <Box p={[-4.5, 0.9, -4.4]} s={[3.5, 0.7, 2.5]} color="#7d5630" line={0} />
    <Ball p={[-1.5, 1.2, -4.2]} r={0.55} color="#8a6a3e" ink={0.02} />
    <Ball p={[1.0, 1.2, -4.0]} r={0.45} color="#8a6a3e" ink={0.02} />
    <Ball p={[4.2, 1.2, -4.2]} r={0.5} color="#8a6a3e" ink={0.02} />
    <Rain t={t} n={10} color="#8a7a5a" />
    <ToonHouse p={[3.8, 1.0, -5.2]} tilt={0.14} />
    <Person p={[-4.9, 0, -2.4]} h={3.85} look={rescuer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.9, 0, -2.4]} h={3.8} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    {sK > 0.02 && t < 23.71 ? <group position={[0, 13.6, -11]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="LAKE SHERWOOD — DEBRIS FLOW" bg="#101828" fg="#ffd36a" size={72} frame="#c9a227" /></group> : null}
    {bK > 0.02 ? <group position={[0, 10.2, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "72 — PRESUMED DEAD", s: 60, c: "#ffd36a" }, { t: "ONE MAN MISSING", s: 60, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 26.74 – 38.01  rescues: Camarillo + Santa Clara River =================== */
const K4: Key[] = [
  { t: 26.74, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 38.01, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 31.09, 31.64, Easing.out(Easing.back(1.7)));
  const rK = seg(t, 36.95, 37.5, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 27.0, 27.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[31.1, 0.08]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16233a" line={0} />
    {/* flood water with homes standing in it, rescue boat in front */}
    <Box p={[0, 0.25, -3.0]} s={[24, 0.5, 9]} color="#1d4a6e" line={0} />
    <Box p={[0, 0.55, -3.0]} s={[24, 0.12, 9]} color="#2f6ea8" line={0} />
    <ToonHouse p={[-4.8, 0.5, -5.6]} />
    <ToonHouse p={[4.8, 0.5, -5.8]} color="#d9c9a8" />
    <Boat p={[0, 0.5, -2.6]} t={t} />
    <Person p={[-1.2, 1.3, -2.6]} h={3.2} look={rescuer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[1.4, 1.3, -2.6]} h={3.0} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
    <Person p={[-5.2, 0, -2.2]} h={3.85} look={rescuer} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[5.2, 0, -2.2]} h={3.8} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {sK > 0.02 && t < 31.09 ? <group position={[0, 13.6, -11]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="CAMARILLO — 190 HOMES FLOODED" bg="#101828" fg="#8ae8ff" size={72} frame="#38b6d9" /></group> : null}
    {bK > 0.02 && t < 36.95 ? <group position={[0, 10.2, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "16 PEOPLE + 11 PETS", s: 60, c: "#8ae8ff" }, { t: "ONE RESCUE", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {rK > 0.02 ? <group position={[0, 10.2, -10]} scale={[rK, rK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "5 PEOPLE + A DOG", s: 60, c: "#8ae8ff" }, { t: "SANTA CLARA RIVER", s: 60, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 38.01 – 56.59  emergency declared, then everything closed =================== */
const K5: Key[] = [
  { t: 38.01, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 56.59, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 38.3, 38.85, Easing.out(Easing.back(1.7)));
  const eK = seg(t, 41.52, 42.07, Easing.out(Easing.back(1.7)));
  const vK = seg(t, 46.66, 47.21, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 50.81, 51.36, Easing.out(Easing.back(1.7)));
  const lK = seg(t, 53.89, 54.44, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[41.5, 0.08]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    {/* city hall facade with columns — wall set back behind the boards (z -11.5) so boards at z -10 stay visible */}
    <Box p={[0, 6.0, -11.5]} s={[14, 9.0, 0.6]} color="#3a3a4a" line={0} />
    {[[-5.2], [-1.8], [1.8], [5.2]].map(([x], i) => (
      <Cyl key={i} p={[x, 3.0, -8.0]} rt={0.55} h={6.0} color="#c9d4e8" line={1} />
    ))}
    <Box p={[0, 11.0, -11.4]} s={[15, 1.0, 0.8]} color="#2a2a3a" line={0} />
    <Person p={[-5.6, 0, -2.6]} h={3.85} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -2.6]} h={3.8} look={reporter} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 41.52 ? <group position={[0, 10.2, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "LOCAL EMERGENCY", s: 64, c: "#ffd36a" }, { t: "LOS ANGELES", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {eK > 0.02 && t < 50.81 ? <group position={[0, 10.2, -10]} scale={[eK, eK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "STATE OF EMERGENCY", s: 60, c: "#ffd36a" }, { t: "L.A. + VENTURA", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {vK > 0.02 && t < 53.89 ? <group position={[0, 13.6, -11]} scale={[vK, vK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="217 PROPERTIES EVACUATED" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" /></group> : null}
    {cK > 0.02 ? <group position={[0, 10.2, -10]} scale={[cK, cK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "UNIVERSAL • ZOO • GETTY", s: 52, c: "#8ae8ff" }, { t: "ALL CLOSED", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {lK > 0.02 ? <group position={[0, 13.6, -11]} scale={[lK, lK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="LAX: 388 FLIGHTS DELAYED" bg="#101828" fg="#8ae8ff" size={76} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S6 56.59 – 67.02  the twist: burnt hills could not hold the rain =================== */
const K6: Key[] = [
  { t: 56.59, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 67.02, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 57.7, 58.25, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 61.82, 62.37, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 65.72, 66.27, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#d8c9ff" />
    <Floor kind="tile" a="#241a30" b="#1a1226" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241430" line={0} />
    {/* charred hillside: lighter burnt slope + bare trunks, moon glow so the set reads */}
    <Box p={[0, 3.4, -7.0]} s={[20, 6.8, 0.6]} color="#4a3423" line={0} rot={[0, 0, 0.18]} />
    <Glow p={[0, 8.0, -6.5]} r={5.0} color="#8a6fb8" o={0.35} />
    <Box p={[-2, 0.6, -4.8]} s={[10, 1.2, 3]} color="#54402a" line={0} />
    {[[-6.2], [-3.4], [-0.6], [2.2], [5.0]].map(([x], i) => (
      <group key={i}>
        <Cyl p={[x, 4.6, -6.4]} rt={0.16} h={5.2} color="#241608" line={0} />
        <Cyl p={[x - 0.5, 7.0, -6.4]} rt={0.09} h={1.8} color="#241608" line={0} rot={[0, 0, 0.7]} />
        <Cyl p={[x + 0.5, 7.0, -6.4]} rt={0.09} h={1.8} color="#241608" line={0} rot={[0, 0, -0.7]} />
      </group>
    ))}
    <Rain t={t} n={12} color="#8a7fb8" />
    <Person p={[-5.2, 0, -2.4]} h={3.85} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.3 }} />
    <Person p={[5.2, 0, -2.4]} h={3.8} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    {bK > 0.02 && t < 61.82 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "THE HILLS COULD NOT", s: 60, c: "#ffd36a" }, { t: "HOLD THE RAIN", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {qK > 0.02 && t < 65.72 ? <group position={[0, 13.6, -11]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "BURNED IN JANUARY", s: 60, c: "#8affc1" }, { t: "DROWNED IN DECEMBER", s: 60, c: "#ffd36a" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.0, -9.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 6.91, 18.45, 26.74, 38.01, 56.59, 67.02];
export const TdnV38: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0f1624">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101e33" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1b140c" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0f1624" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1b140c" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#150e1d" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 6.91 ? "rgba(120,190,255,.06)" : t < 18.45 ? "rgba(120,190,255,.06)" : t < 26.74 ? "rgba(255,200,110,.06)" : t < 38.01 ? "rgba(120,190,255,.06)" : t < 56.59 ? "rgba(255,200,110,.06)" : "rgba(150,90,255,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
