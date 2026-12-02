// TDN v35 — "Six Dead at a Bus Station":
// On Wed 2 Dec 2026, a Russian strike hit the central bus station in
// Kharkiv during rush hour, killing six people and wounding at least
// twelve. Ukrainian prosecutors say the weapon was a Banderol, a
// jet-powered missile drone. The station caught fire; 13 buses and 23
// cars were damaged, about 200 windows shattered in nearby buildings.
// A shop owner inside survived after the blast blew her shop doors off
// and the ceiling came down. The same night Russia attacked Ukraine
// with 77 drones; four more people were killed in Kyiv and one in the
// Kyiv region — eleven dead in a single night. President Zelensky
// called for tougher sanctions on Moscow.
// Sources: AP 2 Dec 2026 (6 killed, 12 injured, 77 drones overnight);
// Reuters 2 Dec 2026 (6 killed, at least 13 injured — later update);
// Kharkiv mayor Ihor Terekhov; governor Oleh Syniehubov (13 buses,
// 23 cars, ~200 windows); State Emergency Service. Injured figure
// uses the AP count (12); Reuters later updated to 13 — noted here.
// Verified 3 Dec 2026.
// 9:16 720x1280 30fps, 1854 frames (61.73 s voiceover). Production only — parent releases.
// CUTS = [0, 8.78, 19.53, 28.79, 42.34, 51.22, 61.73].
// S1 hook / S2 the strike / S3 the weapon / S4 the damage /
// S5 the wider night / S6 the answer + the question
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

const commuter: Look = { skin: "#e8b98d", body: "#2c4a6e", outfit: "shirt", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const commuter2: Look = { skin: "#d9a06a", body: "#5e2a2a", outfit: "shirt", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const rescuer: Look = { skin: "#c98f5f", body: "#c9a227", outfit: "shirt", hair: "short", hairColor: "#3a2c1c", shoe: "#23231f" };
const shopkeeper: Look = { skin: "#f2c894", body: "#7a2a3a", outfit: "shirt", hair: "short", hairColor: "#4a4a55", shoe: "#1b1b2a" };
const official: Look = { skin: "#d9a87e", body: "#1d2f4d", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as TdnV33) ---------- */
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
/* a city bus: body, window strip, wheels */
const Bus: React.FC<{ p: V3; tilt?: number; burnt?: boolean }> = ({ p, tilt = 0, burnt }) => (
  <group position={p} rotation={[0, 0, tilt]}>
    <Box p={[0, 1.5, 0]} s={[6.4, 2.6, 2.4]} color={burnt ? "#3a2c1c" : "#2c4a6e"} line={2} />
    <Box p={[0, 2.1, 1.22]} s={[5.8, 0.9, 0.06]} color="#8ae8ff" line={1} />
    <Cyl p={[-2.1, 0.55, 1.1]} rt={0.55} h={0.3} color="#0c0c12" rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[2.1, 0.55, 1.1]} rt={0.55} h={0.3} color="#0c0c12" rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[-2.1, 0.55, -1.1]} rt={0.55} h={0.3} color="#0c0c12" rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[2.1, 0.55, -1.1]} rt={0.55} h={0.3} color="#0c0c12" rot={[Math.PI / 2, 0, 0]} />
  </group>
);
/* a jet-powered missile drone: fuselage, swept wings, tail */
const JetDrone: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 0, 0]} rt={0.28} rb={0.34} h={3.4} color="#8a8f9c" line={2} rot={[0, 0, Math.PI / 2]} />
    <Box p={[-0.2, 0, 1.35]} s={[2.4, 0.14, 1.5]} color="#6a6f7c" line={1} rot={[0, 0.5, 0]} />
    <Box p={[-0.2, 0, -1.35]} s={[2.4, 0.14, 1.5]} color="#6a6f7c" line={1} rot={[0, -0.5, 0]} />
    <Box p={[-1.5, 0.35, 0]} s={[0.9, 0.9, 0.14]} color="#6a6f7c" line={1} />
    <Glow p={[1.9, 0, 0]} r={0.9} color="#ff9a4c" o={0.8} />
    <Ball p={[1.9, 0, 0]} r={0.22} color="#ffd36a" />
  </group>
);

/* =================== S1 0 – 8.78  hook: six dead at a bus station =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.0], look: [0, 4.2, -6], fov: 60 },
  { t: 8.78, pos: [0, 4.2, 16.0], look: [0, 4.2, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.5, 1.05, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 1.9, 2.45, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 3.5, 4.05, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 5.4, 5.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.6, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#0d1b2e" b="#0a1424" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16233a" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={4.0} color="#ffd36a" o={0.3} />
    <Bus p={[-4.2, 0, -5.2]} />
    <Person p={[3.6, 0, -4.6]} h={3.85} look={commuter} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3, nerv: 0.3 }} />
    <Person p={[5.8, 0, -4.6]} h={3.85} look={commuter2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3, nerv: 0.3 }} />
    <Person p={[0, 0, -2.6]} h={3.85} look={rescuer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.4 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Sign p={[0, 17.4, -12]} s={[11.2, 0.95]} text="KHARKIV — DECEMBER 2" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" />
    {bK > 0.02 && t < 3.5 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "6 DEAD", s: 88, c: "#ff9a8a" }, { t: "AT A BUS STATION", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 3.5 ? <group position={[0, 9.2, -10.2]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="12 WOUNDED" color="#e5233a" /></group> : null}
    {b2K > 0.02 && t < 5.4 ? <group position={[0, 13.4, -11]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "THE WEAPON IS NEW", s: 64, c: "#ffd36a" }, { t: "AND FAST", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 ? <group position={[0, 10.0, -10]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="THE NUMBER THAT MATTERS MOST" bg="#0d2f47" fg="#8ae8ff" size={62} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S2 8.78 – 19.53  the strike: rush hour =================== */
const K2: Key[] = [
  { t: 8.78, pos: [-1.2, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 19.53, pos: [-0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 9.0, 9.55, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 12.8, 13.35, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 16.8, 17.35, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[10.9, 0.1]]} />
    <Lights warm="#ffb27a" />
    <Floor kind="tile" a="#2a1410" b="#1f0e0a" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#331a12" line={0} />
    <Glow p={[0, 7.0, -9.0]} r={5.0} color="#ff6a2a" o={0.4} />
    <Bus p={[-3.8, 0, -5.2]} burnt tilt={0.06} />
    <Person p={[3.8, 0, -4.6]} h={3.85} look={commuter} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.35, nerv: 0.3 }} />
    <Person p={[0.4, 0, -2.6]} h={3.85} look={rescuer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.4 }} />
    {bK > 0.02 && t < 12.8 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "RUSH HOUR", s: 76, c: "#ff9a8a" }, { t: "10 A.M.", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 16.8 ? <group position={[0, 9.6, -10.2]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="CENTRAL BUS STATION" bg="#101828" fg="#ffd36a" size={84} frame="#c9a227" /></group> : null}
    {b2K > 0.02 ? <group position={[0, 13.6, -11]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "6 KILLED", s: 72, c: "#ffd36a" }, { t: "12+ WOUNDED", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 19.53 – 28.79  the weapon: Banderol =================== */
const K3: Key[] = [
  { t: 19.53, pos: [0, 5.0, 17.6], look: [0, 5.2, -6], fov: 62 },
  { t: 28.79, pos: [0, 4.8, 15.6], look: [0, 5.2, -6], fov: 60 },
];
const S3 = ({ t, f }: Ctx) => {
  const dX = lerp(-9, 9, seg(t, 19.8, 27.6));
  const bK = seg(t, 21.5, 22.05, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 22.8, 23.35, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 24.6, 25.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#16233a" b="#101a2c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[dX, 7.0, -6.0]} r={2.2} color="#ff9a4c" o={0.5} />
    <JetDrone p={[dX, 7.0, -6.0]} s={1.15} />
    <Person p={[-4.4, 0, -4.6]} h={3.85} look={rescuer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.4, 0, -4.6]} h={3.85} look={commuter2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    {bK > 0.02 && t < 22.8 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "BANDEROL", s: 92, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 && t < 24.6 ? <group position={[0, 10.0, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="JET-POWERED MISSILE DRONE" bg="#0d2f47" fg="#8ae8ff" size={68} frame="#38b6d9" /></group> : null}
    {b2K > 0.02 ? <group position={[0, 13.6, -11]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "FAST.", s: 76, c: "#ff9a8a" }, { t: "HARD TO INTERCEPT.", s: 56, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 28.79 – 42.34  the damage =================== */
const K4: Key[] = [
  { t: 28.79, pos: [1.2, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 42.34, pos: [0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 30.6, 31.15, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 34.0, 34.55, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 41.7, 42.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[30.6, 0.08]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    <Bus p={[-4.0, 0, -5.4]} burnt tilt={-0.05} />
    <Box p={[4.4, 0.5, -5.2]} s={[2.2, 1.0, 1.6]} color="#3a3a48" line={2} />
    <Box p={[4.4, 1.4, -5.2]} s={[1.6, 0.8, 1.2]} color="#2a2a36" line={1} rot={[0, 0, 0.2]} />
    <Person p={[0.6, 0, -2.6]} h={3.85} look={shopkeeper} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4, hunch: 0.35, nerv: 0.3 }} />
    <Person p={[-1.8, 0, -2.6]} h={3.85} look={rescuer} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.4 }} />
    <Plant p={[8.6, 0, -4.4]} />
    {bK > 0.02 && t < 34.0 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "13 BUSES · 23 CARS", s: 60, c: "#ffd36a" }, { t: "DAMAGED", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 && t < 41.7 ? <group position={[0, 13.6, -11]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "~200 WINDOWS", s: 72, c: "#8ae8ff" }, { t: "SHATTERED", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 10.0, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="SHE SURVIVED" bg="#0d2f1a" fg="#8affc1" size={110} frame="#2fd46a" /></group> : null}
  </>);
};

/* =================== S5 42.34 – 51.22  the wider night: 77 drones =================== */
const K5: Key[] = [
  { t: 42.34, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 51.22, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 45.8, 46.35, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 48.2, 48.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#101e33" b="#0c1728" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16233a" line={0} />
    <CanvasPlane p={[0, 5.2, -9.8]} s={[11, 5.77]} px={[1024, 537]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#0e1630"; c.fillRect(0, 0, W, H);
      c.strokeStyle = "rgba(120,160,255,.4)"; c.lineWidth = 3;
      c.beginPath(); c.moveTo(60, 430); c.quadraticCurveTo(380, 320, 960, 400); c.stroke();
      c.beginPath(); c.moveTo(120, 120); c.quadraticCurveTo(480, 60, 900, 160); c.stroke();
      c.fillStyle = "#e5233a"; c.beginPath(); c.arc(700, 240, 30, 0, 7); c.fill();
      c.strokeStyle = "#fff"; c.lineWidth = 5; c.beginPath(); c.arc(700, 240, 30, 0, 7); c.stroke();
      c.fillStyle = "#f5f7fa"; c.font = "900 58px Inter, Arial"; c.textAlign = "left"; c.textBaseline = "middle";
      c.fillText("KHARKIV", 750, 240);
      c.fillStyle = "#ffd36a"; c.beginPath(); c.arc(330, 330, 30, 0, 7); c.fill();
      c.strokeStyle = "#fff"; c.lineWidth = 5; c.beginPath(); c.arc(330, 330, 30, 0, 7); c.stroke();
      c.fillStyle = "#f5f7fa"; c.fillText("KYIV", 380, 330);
    }} />
    <Person p={[-5.4, 0, -5.4]} h={3.85} look={official} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -5.4]} h={3.85} look={rescuer} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    {bK > 0.02 && t < 48.2 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "77 DRONES", s: 76, c: "#ff9a8a" }, { t: "OVERNIGHT", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 10.0, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "4 MORE KILLED", s: 68, c: "#ffd36a" }, { t: "IN KYIV", s: 68, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 51.22 – 61.73  the answer + the question =================== */
const K6: Key[] = [
  { t: 51.22, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 61.73, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 51.4, 51.95, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 54.8, 55.35, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 56.5, 57.05, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 60.4, 60.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Box p={[0, 1.1, -8.2]} s={[7.0, 2.2, 1.6]} color="#3a2c1c" line={2} />
    <Person p={[0, 0, -9.0]} h={3.6} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Person p={[-3.4, 0, -2.6]} h={3.85} look={commuter} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4, nerv: 0.2 }} />
    <Person p={[3.4, 0, -2.6]} h={3.8} look={rescuer} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
    {bK > 0.02 && t < 54.8 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "11 DEAD", s: 76, c: "#ff9a8a" }, { t: "IN ONE NIGHT", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 56.5 ? <group position={[0, 10.0, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="TOUGHER SANCTIONS ON MOSCOW" bg="#101828" fg="#ffd36a" size={60} frame="#c9a227" /></group> : null}
    {qK > 0.02 && t < 60.4 ? <group position={[0, 13.6, -11]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "WILL THE WORLD", s: 64, c: "#8ae8ff" }, { t: "LISTEN?", s: 72, c: "#ffd36a" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.0, -9.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 8.78, 19.53, 28.79, 42.34, 51.22, 61.73];
export const TdnV35: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0d1b2e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#2a1410" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#16233a" trans="zoom">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#241a12" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#101e33" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#16233a" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 8.78 ? "rgba(120,170,255,.06)" : t < 19.53 ? "rgba(255,140,60,.07)" : t < 28.79 ? "rgba(120,190,255,.06)" : t < 42.34 ? "rgba(255,180,90,.06)" : t < 51.22 ? "rgba(120,190,255,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
