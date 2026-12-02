// FB REEL #12 — "Two Car Bombs. One Day.":
// On Tuesday 1 Dec 2026 two car bombs exploded in Mexico's Zacatecas state.
// First IED detonated in a parked car in Villanueva in the morning — no one
// hurt, nearby buildings burned (Zacatecas state peace/security office
// statement; AP; Al Jazeera). The state first blamed a mechanical issue,
// then corrected it to an IED. Second blast shortly after midday in Tabasco,
// ~65 km away — one person lightly hurt, hospitalised, out of danger; two
// vehicles damaged incl. a state transport unit; officials believe it was
// likely a car bomb too but have not confirmed the two are connected.
// Zacatecas turf war between the Jalisco New Generation Cartel and the
// Sinaloa Cartel, both designated foreign terrorist organisations by the
// Trump administration; bomb attacks rising in Mexico in recent months.
// Verified 2 Dec 2026 (AP; Al Jazeera).
// 9:16 720x1280 30fps, 1298 frames (43.17 s voiceover). Production only — parent releases.
// CUTS = [0, 3.78, 12.19, 17.67, 25.87, 30.74, 37.16, 43.17].
// S1 hook / S2 Villanueva / S3 the correction / S4 Tabasco / S5 the link / S6 the cartels / S7 closing
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, StreetLamp, Building, Barrier } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const resident: Look = { skin: "#c98f5f", body: "#5e2a2a", outfit: "suit", tie: "#2f8f6e", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const resident2: Look = { skin: "#f2c894", body: "#2a3a5e", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const official: Look = { skin: "#d9a06a", body: "#1d2f4d", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const reporter: Look = { skin: "#e8b98d", body: "#2c4a6e", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV03) ---------- */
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

/* ---------- shared props (same as FbV03) ---------- */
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
/* plain sedan (no taxi sign): body, cabin, windows, wheels */
const Car: React.FC<{ p: V3; rotY?: number; color?: string; burnt?: boolean }> = ({ p, rotY = 0, color = "#8a96b8", burnt }) => (
  <group position={p} rotation={[0, rotY, 0]}>
    <Box p={[0, 0.75, 0]} s={[4.2, 0.9, 1.9]} color={burnt ? "#2c2c30" : color} />
    <Box p={[-0.2, 1.55, 0]} s={[2.4, 0.75, 1.7]} color={burnt ? "#1c1c20" : color} />
    <Box p={[-0.2, 1.55, 0.86]} s={[2.1, 0.5, 0.02]} color={burnt ? "#3a3a40" : "#9fd4ff"} line={2} />
    <Box p={[-0.2, 1.55, -0.86]} s={[2.1, 0.5, 0.02]} color={burnt ? "#3a3a40" : "#9fd4ff"} line={2} />
    {[-1.3, 1.3].map((x) => [-0.9, 0.9].map((z) => <Cyl key={x + "," + z} p={[x, 0.42, z]} rt={0.42} h={0.3} color="#1b1b2a" rot={[Math.PI / 2, 0, 0]} />))}
    <Box p={[2.12, 0.85, 0.6]} s={[0.06, 0.2, 0.35]} color="#fff6c0" line={2} />
    <Box p={[2.12, 0.85, -0.6]} s={[0.06, 0.2, 0.35]} color="#fff6c0" line={2} />
  </group>
);
/* cartel turf map: two halves, Jalisco vs Sinaloa */
const TurfMap: React.FC<{ p: V3 }> = ({ p }) => (
  <CanvasPlane p={p} s={[11, 5.77]} px={[1024, 537]} frame="#c9a227" draw={(c, W, H) => {
    c.fillStyle = "#0e1630"; c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(229,35,58,.35)"; c.fillRect(0, 0, W / 2, H);
    c.fillStyle = "rgba(56,182,217,.35)"; c.fillRect(W / 2, 0, W / 2, H);
    c.strokeStyle = "#f5f7fa"; c.lineWidth = 5; c.setLineDash([18, 14]);
    c.beginPath(); c.moveTo(W / 2, 20); c.lineTo(W / 2, H - 20); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#ff9a8a"; c.font = "900 72px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText("JALISCO", W / 4, H / 2 - 40);
    c.fillStyle = "#8ae8ff";
    c.fillText("SINALOA", (3 * W) / 4, H / 2 - 40);
    c.fillStyle = "#ffd36a"; c.font = "900 58px Inter, Arial";
    c.fillText("ONE STATE · TWO CARTELS", W / 2, H - 70);
  }} />
);

/* =================== S1 0 – 3.78  hook: two car bombs, one day =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 3.78, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 1.22, 1.77, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 2.4, 2.95, Easing.out(Easing.back(1.7)));
  const flash = t > 0.49 && t < 1.1 ? 0.55 : 0;
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.55, 0.1]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#1a1214" b="#140d0f" unit={2.6} w={56} d={46} />
    <Building p={[-9.5, 0, -9.5]} s={[7, 12, 5]} color="#232038" seed={2} lit={0.25} />
    <Building p={[9.5, 0, -9.5]} s={[7, 10, 5]} color="#1d1a30" seed={3} lit={0.2} />
    <StreetLamp p={[-7.5, 0, -4.5]} />
    <StreetLamp p={[7.5, 0, -4.5]} />
    <Car p={[0, 0, -4.2]} rotY={0.12} color="#8a96b8" />
    <Glow p={[0, 2.2, -4.2]} r={4.2} color="#ff7a2a" o={0.35 + flash} />
    <Glow p={[0, 4.5, -6]} r={3.0} color="#ff3b3b" o={0.25 + flash * 0.6} />
    <Person p={[-5.6, 0, -5.4]} h={3.85} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.3, nerv: 0.3 }} />
    <Person p={[5.6, 0, -5.4]} h={3.85} look={resident2} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    {b0K > 0.02 && t < 1.22 ? <group position={[0, 13.4, -10.4]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "TWO CAR BOMBS", s: 88, c: "#ff3b3b" }]} /></group> : null}
    {bK > 0.02 && t < 2.4 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "ONE DAY", s: 96, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 10.0, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "MEXICO'S CARTEL WAR", s: 62, c: "#ffd36a" }, { t: "HIT THE STREETS", s: 62, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 3.78 – 12.19  Villanueva: the morning blast =================== */
const K2: Key[] = [
  { t: 3.78, pos: [-1.2, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 12.19, pos: [-0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const sK = seg(t, 3.78, 4.33, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 4.82, 5.37, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 8.94, 9.49, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 10.28, 10.83, Easing.out(Easing.back(1.7)));
  const flick = 0.35 + 0.15 * Math.sin(t * 9);
  return (<>
    <Cam t={t} keys={K2} impacts={[[7.8, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#241a12" b="#1c140d" unit={2.6} w={58} d={48} />
    <Building p={[-9.5, 0, -9.5]} s={[7, 11, 5]} color="#2c2418" seed={2} lit={0.3} />
    <Building p={[9.5, 0, -9.5]} s={[7, 9, 5]} color="#241d14" seed={4} lit={0.25} />
    <Car p={[0, 0, -4.2]} rotY={0.1} color="#8a96b8" burnt />
    <Glow p={[0, 2.0, -4.2]} r={3.4} color="#ff7a2a" o={flick} />
    <Glow p={[0, 5.5, -6]} r={2.6} color="#8a8a96" o={0.3} />
    <Barrier p={[-6.5, 0, -3.2]} w={3.2} />
    <Person p={[-5.6, 0, -5.4]} h={3.85} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.3, nerv: 0.3 }} />
    <Person p={[5.6, 0, -5.4]} h={3.85} look={official} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {sK > 0.02 && t < 4.82 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[10.4, 0.95]} text="TUESDAY MORNING" bg="#101828" fg="#ffd36a" size={110} frame="#c9a227" /></group> : null}
    {s2K > 0.02 && t < 8.94 ? <group position={[0, 13.4, -10.4]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[11.2, 0.95]} text="VILLANUEVA, ZACATECAS" bg="#101828" fg="#ffd36a" size={110} frame="#c9a227" /></group> : null}
    {bK > 0.02 && t < 10.28 ? <group position={[0, 10.0, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "NO ONE HURT", s: 72, c: "#8affc1" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 6.6, -9.4]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "BUILDINGS BURNED", s: 64, c: "#ff9a8a" }]} /></group> : null}
  </>);
};

/* =================== S3 12.19 – 17.67  the correction: not a mechanical failure =================== */
const K3: Key[] = [
  { t: 12.19, pos: [1.2, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 17.67, pos: [0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const s0K = seg(t, 12.19, 12.74, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 13.43, 13.98, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 15.87, 16.42, Easing.out(Easing.back(2.2)));
  return (<>
    <Cam t={t} keys={K3} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#14263e" b="#101e33" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Box p={[-6.0, 1.0, -5.4]} s={[2.4, 2.0, 1.2]} color="#5a3a1e" line={2} />
    <Person p={[-4.4, 0, -5.6]} h={3.85} look={official} f={f} pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.8, 0, -5.4]} h={3.85} look={reporter} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3, nerv: 0.25 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {s0K > 0.02 && t < 13.43 ? <group position={[0, 13.4, -10.4]} scale={[s0K, s0K, 1]}><Sign p={[0, 0, 0]} s={[11.0, 0.95]} text="AT FIRST, OFFICIALS SAID" bg="#101828" fg="#ffd36a" size={95} frame="#c9a227" /></group> : null}
    {bK > 0.02 && t < 15.87 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#8a96b8" lines={[{ t: "MECHANICAL", s: 68, c: "#8a96b8" }, { t: "FAILURE?", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 7.2, -9.0]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="IT WAS AN IED" /></group> : null}
  </>);
};

/* =================== S4 17.67 – 25.87  Tabasco: the second blast =================== */
const K4: Key[] = [
  { t: 17.67, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 25.87, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const sK = seg(t, 18.03, 18.58, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 21.12, 21.67, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 22.55, 23.1, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 23.48, 24.03, Easing.out(Easing.back(1.7)));
  const flick = 0.3 + 0.12 * Math.sin(t * 8);
  return (<>
    <Cam t={t} keys={K4} impacts={[[19.9, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#241812" b="#1c120d" unit={2.6} w={58} d={48} />
    <Building p={[-9.5, 0, -9.5]} s={[7, 10, 5]} color="#2c2418" seed={5} lit={0.3} />
    <Building p={[9.5, 0, -9.5]} s={[7, 12, 5]} color="#241d14" seed={2} lit={0.25} />
    <Car p={[-2.6, 0, -4.2]} rotY={0.08} color="#5a6e8a" burnt />
    <Car p={[2.8, 0, -4.6]} rotY={-0.06} color="#7a5a3a" />
    <Glow p={[-2.6, 2.0, -4.2]} r={3.0} color="#ff7a2a" o={flick} />
    <Barrier p={[6.8, 0, -3.2]} w={3.0} />
    <Person p={[-6.2, 0, -5.4]} h={3.85} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.45, nerv: 0.35 }} />
    <Person p={[6.2, 0, -5.4]} h={3.85} look={official} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    {sK > 0.02 && t < 21.12 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[9.4, 0.95]} text="65 KM AWAY" bg="#101828" fg="#ffd36a" size={120} frame="#c9a227" /></group> : null}
    {s2K > 0.02 && t < 22.55 ? <group position={[0, 13.4, -10.4]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[9.4, 0.95]} text="TABASCO" bg="#101828" fg="#ffd36a" size={120} frame="#c9a227" /></group> : null}
    {bK > 0.02 && t < 23.48 ? <group position={[0, 10.0, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "ONE PERSON HURT", s: 64, c: "#ffd36a" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 6.6, -9.4]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "TWO VEHICLES", s: 64, c: "#8ae8ff" }, { t: "DAMAGED", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 25.87 – 30.74  the link: not confirmed =================== */
const K5: Key[] = [
  { t: 25.87, pos: [-1.0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 30.74, pos: [-0.6, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 26.21, 26.76, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 29.3, 29.85, Easing.out(Easing.back(2.2)));
  return (<>
    <Cam t={t} keys={K5} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#14263e" b="#101e33" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Person p={[-5.4, 0, -5.4]} h={3.85} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -5.4]} h={3.85} look={reporter} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 29.3 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "LIKELY A CAR BOMB", s: 60, c: "#ffd36a" }, { t: "TOO, OFFICIALS SAY", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 7.2, -9.0]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="NOT CONFIRMED" /></group> : null}
  </>);
};

/* =================== S6 30.74 – 37.16  the cartels: one state, two cartels =================== */
const K6: Key[] = [
  { t: 30.74, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 37.16, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 31.6, 32.15, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 35.66, 36.21, Easing.out(Easing.back(2.2)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1a1214" b="#140d0f" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <TurfMap p={[0, 6.2, -9.8]} />
    <Person p={[-5.4, 0, -5.4]} h={3.85} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.3 }} />
    <Person p={[5.4, 0, -5.4]} h={3.85} look={resident2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 35.66 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "A BATTLEGROUND", s: 72, c: "#ffd36a" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 10.0, -10]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="TERRORIST GROUPS" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S7 37.16 – 43.17  rising + closing question =================== */
const K7: Key[] = [
  { t: 37.16, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 43.17, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 38.73, 39.28, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 40.75, 41.3, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 42.2, 42.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#1a1214" b="#140d0f" unit={2.6} w={60} d={52} />
    <Building p={[-9.5, 0, -9.5]} s={[7, 12, 5]} color="#232038" seed={2} lit={0.25} />
    <Building p={[9.5, 0, -9.5]} s={[7, 10, 5]} color="#1d1a30" seed={3} lit={0.2} />
    <StreetLamp p={[-7.5, 0, -4.5]} />
    <StreetLamp p={[7.5, 0, -4.5]} />
    <Car p={[0, 0, -4.2]} rotY={0.12} color="#8a96b8" />
    <Glow p={[0, 2.2, -4.2]} r={3.2} color="#ff7a2a" o={0.3} />
    <Person p={[-5.6, 0, -5.4]} h={3.85} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.3 }} />
    <Person p={[5.6, 0, -5.4]} h={3.85} look={resident2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    {bK > 0.02 && t < 40.75 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "BOMB ATTACKS", s: 68, c: "#ff9a8a" }, { t: "ON THE RISE", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 10.0, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "WHO STOPS", s: 64, c: "#8ae8ff" }, { t: "THE NEXT ONE?", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 3.0, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 3.78, 12.19, 17.67, 25.87, 30.74, 37.16, 43.17];
export const FbV12: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#140d0f">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1c140d" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#101e33" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1c120d" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#101e33">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#140d0f" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#140d0f">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 3.78 ? "rgba(255,80,80,.06)" : t < 12.19 ? "rgba(255,140,60,.06)" : t < 17.67 ? "rgba(120,190,255,.06)" : t < 25.87 ? "rgba(255,140,60,.06)" : t < 30.74 ? "rgba(120,190,255,.06)" : t < 37.16 ? "rgba(255,80,80,.06)" : "rgba(255,80,80,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
