// FB REEL #19 — "Fifteen Missing in the Dark":
// Early on Wednesday 2 Dec 2026 the bulk carrier Darya-ye Morvarid
// (Pearl of the Sea) capsized at anchor off the Iranian port of Anzali, on
// the Caspian Sea, at about 2:30 a.m. local time. She was carrying 2,800
// tonnes of corn from Russia. A storm was raging, and the preliminary cause
// is the storm plus technical problems on board. Fifteen crew were first
// reported missing; the picture then changed — three sailors were pulled
// from the water alive, while ten seafarers and one rescue worker are still
// missing (13 aboard in total, per the later update). The search goes on.
// Verified 3 Dec 2026 (Reuters via MarineLink/Northland News Radio; Fars
// News Agency via Xinhua; Safety4Sea citing Reuters/Iranian state TV for
// the updated 3-rescued / 10+1-missing figures).
// 9:16 720x1280 30fps, 1224 frames (40.72 s voiceover). Production only — parent releases.
// CUTS = [0, 4.22, 11.46, 18.59, 25.24, 29.74, 34.92, 40.71].
// S1 hook / S2 the ship and the hour / S3 the cargo and the storm /
// S4 payoff: the picture changes, three saved / S5 ten still missing /
// S6 the early explanation / S7 closing tally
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

const sailor: Look = { skin: "#d9a06a", body: "#c96a1e", outfit: "suit", tie: "#1d2f4d", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const sailor2: Look = { skin: "#e8b98d", body: "#2a5e8f", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const rescuer: Look = { skin: "#c98f5f", body: "#c22e2e", outfit: "suit", tie: "#f5f7fa", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const official: Look = { skin: "#f2c894", body: "#1d2f4d", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };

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
/* a cargo ship, listing to one side in the storm */
const Ship: React.FC<{ p: V3; list?: number; s?: number }> = ({ p, list = 0.16, s = 1 }) => (
  <group position={p} rotation={[0, 0, list]} scale={[s, s, s]}>
    <Box p={[0, 0.8, 0]} s={[9.0, 1.6, 2.2]} color="#1d2f4d" line={2} />
    <Box p={[-3.6, 1.9, 0]} s={[1.8, 1.6, 2.0]} color="#f5f7fa" line={2} />
    <Box p={[-1.2, 1.9, 0]} s={[2.2, 1.6, 2.0]} color="#c96a1e" line={2} />
    <Box p={[1.4, 1.9, 0]} s={[2.2, 1.6, 2.0]} color="#2a5e8f" line={2} />
    <Box p={[3.8, 1.9, 0]} s={[1.4, 1.6, 2.0]} color="#c9a227" line={2} />
    <Cyl p={[4.2, 3.2, 0]} rt={0.45} rb={0.55} h={1.4} color="#7a1f2b" line={2} />
    <Box p={[0, 0.1, 0]} s={[9.6, 0.4, 2.6]} color="#8ae8ff" line={0} />
  </group>
);
/* a harbour clock face reading half past two */
const Clock: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 0, 0]} rt={1.6} h={0.2} color="#f5f7fa" rot={[Math.PI / 2, 0, 0]} line={2} />
    <CanvasPlane p={[0, 0, 0.12]} s={[3.0, 3.0]} px={[256, 256]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.strokeStyle = "#14141f"; c.lineWidth = 10; c.lineCap = "round";
      c.beginPath(); c.moveTo(W / 2, H / 2); c.lineTo(W / 2 + 62, H / 2 - 48); c.stroke();
      c.beginPath(); c.moveTo(W / 2, H / 2); c.lineTo(W / 2, H / 2 + 88); c.stroke();
      c.fillStyle = "#14141f"; c.beginPath(); c.arc(W / 2, H / 2, 12, 0, 7); c.fill();
    }} />
  </group>
);

/* =================== S1 0 – 4.22  hook: fifteen missing, ship gone in minutes =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 4.22, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 2.16, 2.71, Easing.out(Easing.back(1.7)));
  const list = 0.1 + seg(t, 0.5, 3.5) * 0.22;
  return (<>
    <Cam t={t} keys={K1} impacts={[[2.2, 0.08]]} />
    <Lights warm="#dfe8ff" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#0a1a2e" b="#081426" unit={2.6} w={56} d={46} />
    {/* night sea in a storm: the ship lists further as the seconds pass */}
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#0d1a2e" line={0} />
    <Glow p={[-6.5, 9.5, -9.5]} r={3.0} color="#8ae8ff" o={0.4} />
    <Ship p={[0, 1.6, -5.2]} list={list} />
    <Person p={[-4.0, 0, -4.4]} h={3.6} look={sailor} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.3, nerv: 0.3 }} />
    <Person p={[4.0, 0, -4.4]} h={3.6} look={sailor2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    {bK > 0.02 && t < 2.16 ? <group position={[0, 12.6, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "15 SAILORS", s: 92, c: "#ff3b3b" }, { t: "MISSING", s: 92, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 7.0, -9.6]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "GONE IN", s: 72, c: "#8ae8ff" }, { t: "MINUTES", s: 80, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 4.22 – 11.46  half past two: the Morvarid capsizes at anchor =================== */
const K2: Key[] = [
  { t: 4.22, pos: [-1.2, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 11.46, pos: [-0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const sK = seg(t, 4.6, 5.15, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 6.5, 7.05, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 9.7, 10.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[7.3, 0.08]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#0d2f47" b="#0a2438" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d3a52" line={0} />
    {/* the harbour at night: the clock reads half past two, the ship heels over */}
    <Cyl p={[-6.4, 3.4, -7.6]} rt={0.3} rb={0.4} h={6.8} color="#3a3a48" line={1} />
    <Clock p={[-6.4, 7.6, -7.4]} s={1.1} />
    <Ship p={[1.6, 1.6, -5.4]} list={0.34} />
    <Person p={[-3.8, 0, -4.4]} h={3.7} look={official} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -4.4]} h={3.7} look={sailor} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3, nerv: 0.25 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {sK > 0.02 && t < 6.5 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[9.6, 0.95]} text="2:30 AM" bg="#101828" fg="#ffd36a" size={96} frame="#c9a227" /></group> : null}
    {bK > 0.02 && t < 9.7 ? <group position={[0, 10.2, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "DARYA-YE", s: 72, c: "#ffd36a" }, { t: "MORVARID", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 ? <group position={[0, 6.8, -9.4]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.95]} text="ANZALI · CASPIAN SEA" bg="#0d2f47" fg="#8ae8ff" size={76} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S3 11.46 – 18.59  the cargo: 2,800 tonnes of corn, storm raging =================== */
const K3: Key[] = [
  { t: 11.46, pos: [1.2, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 18.59, pos: [0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 13.93, 14.48, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 15.63, 16.18, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[15.7, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    {/* the hold spills: golden grain pours from the tilted ship */}
    <Ship p={[0, 2.2, -5.6]} list={0.42} />
    <Box p={[-3.4, 0.5, -3.4]} s={[1.6, 1.0, 1.2]} color="#c9a227" line={2} />
    <Box p={[-1.6, 0.4, -3.2]} s={[1.4, 0.8, 1.1]} color="#e8c25a" line={2} />
    <Box p={[3.2, 0.5, -3.4]} s={[1.6, 1.0, 1.2]} color="#c9a227" line={2} />
    <Glow p={[0, 3.4, -5.0]} r={2.6} color="#ffd36a" o={0.35} />
    <Person p={[-5.4, 0, -4.4]} h={3.7} look={sailor} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.3, nerv: 0.3 }} />
    <Person p={[5.4, 0, -4.4]} h={3.7} look={sailor2} f={f} pose={{ mood: "worry", arms: "point", armK: 0.7, armR: [0.9, 0.4], lookX: -0.5 }} />
    {bK > 0.02 && t < 15.63 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "2,800 TONNES", s: 76, c: "#ffd36a" }, { t: "OF CORN", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 7.4, -9.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.4, 0.95]} text="STORM RAGING" bg="#2a0f14" fg="#ff9a8a" size={88} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S4 18.59 – 25.24  payoff: the picture changes, three saved =================== */
const K4: Key[] = [
  { t: 18.59, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 25.24, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 18.89, 19.44, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 22.36, 22.91, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 22.93, 23.48, Easing.out(Easing.back(2.2)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[23.0, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#0d2f47" b="#0a2438" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d3a52" line={0} />
    {/* a rescue boat pulls three sailors from the water */}
    <Box p={[0, 0.7, -4.6]} s={[7.0, 1.0, 2.4]} color="#c22e2e" line={2} />
    <Box p={[0, 1.5, -5.2]} s={[2.2, 1.0, 1.8]} color="#f5f7fa" line={2} />
    <Person p={[-2.2, 1.2, -4.6]} h={3.2} look={sailor} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.3 }} />
    <Person p={[0, 1.2, -4.6]} h={3.2} look={sailor2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.2 }} />
    <Person p={[2.2, 1.2, -4.6]} h={3.2} look={sailor} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Person p={[4.8, 0, -4.4]} h={3.7} look={rescuer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Glow p={[0, 3.4, -4.6]} r={2.8} color="#ffd36a" o={0.3} />
    {bK > 0.02 && t < 22.36 ? <group position={[0, 13.0, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "15 REPORTED", s: 72, c: "#ff9a8a" }, { t: "MISSING", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 22.93 ? <group position={[0, 9.6, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.95]} text="THE PICTURE CHANGED" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" /></group> : null}
    {stK > 0.02 ? <group position={[0, 6.6, -9.4]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={10.5} text="3 SAVED" color="#2fd46a" /></group> : null}
  </>);
};

/* =================== S5 25.24 – 29.74  ten still missing, and a rescue worker =================== */
const K5: Key[] = [
  { t: 25.24, pos: [-1.0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 29.74, pos: [-0.6, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 25.49, 26.04, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 27.91, 28.46, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[26.0, 0.09]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#0a1a2e" b="#081426" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#0d1a2e" line={0} />
    {/* searchlights sweep the empty dark water */}
    <Glow p={[-5.0, 7.0, -8.0]} r={3.2} color="#f5f7fa" o={0.35} />
    <Glow p={[5.0, 7.0, -8.0]} r={3.2} color="#f5f7fa" o={0.35} />
    <Box p={[-5.0, 0.7, -4.6]} s={[4.4, 1.0, 2.2]} color="#3a3a48" line={2} />
    <Box p={[5.0, 0.7, -4.6]} s={[4.4, 1.0, 2.2]} color="#3a3a48" line={2} />
    <Person p={[-5.0, 1.2, -4.6]} h={3.4} look={rescuer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.0, 1.2, -4.6]} h={3.4} look={rescuer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Person p={[0, 0, -3.8]} h={3.7} look={official} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.2, hunch: 0.3 }} />
    {bK > 0.02 && t < 27.91 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "10 STILL", s: 76, c: "#ff9a8a" }, { t: "MISSING", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 7.0, -9.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.95]} text="+ 1 RESCUE WORKER" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S6 29.74 – 34.92  the early explanation: storm and technical problems =================== */
const K6: Key[] = [
  { t: 29.74, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 34.92, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const sK = seg(t, 29.94, 30.49, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 34.01, 34.56, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    {/* the port office: charts on the wall, officials at the desk */}
    <Box p={[-6.0, 1.0, -5.4]} s={[2.4, 2.0, 1.2]} color="#5a3a1e" line={2} />
    <Box p={[0, 7.0, -9.8]} s={[9.0, 4.6, 0.3]} color="#0b0d1a" line={2} />
    <Box p={[-2.4, 7.0, -9.6]} s={[0.5, 3.4, 0.1]} color="#ff5a4c" line={1} />
    <Box p={[2.4, 7.0, -9.6]} s={[0.5, 3.4, 0.1]} color="#2fd46a" line={1} />
    <Person p={[-4.4, 0, -4.8]} h={3.85} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.4, 0, -4.8]} h={3.85} look={sailor2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.25 }} />
    <Person p={[0, 0, -4.2]} h={3.7} look={rescuer} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.2 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {sK > 0.02 && t < 34.01 ? <group position={[0, 13.2, -10.2]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.9]} text="STORM + TECHNICAL PROBLEMS" bg="#101828" fg="#8ae8ff" size={68} frame="#38b6d9" /></group> : null}
    {bK > 0.02 ? <group position={[0, 7.0, -9.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "THE SEARCH", s: 76, c: "#8ae8ff" }, { t: "GOES ON", s: 76, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S7 34.92 – 40.71  closing tally: 15 missing, 3 saved, 11 lost =================== */
const K7: Key[] = [
  { t: 34.92, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 40.71, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 34.92, 35.47, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 39.33, 39.88, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[6.5, 8.5, -9.5]} r={3.2} color="#ffd36a" o={0.4} />
    {/* dawn on the pier: candles, the tally board, the sea behind */}
    <Cyl p={[-2.2, 0.35, -4.2]} rt={0.16} rb={0.2} h={0.7} color="#e9e4d8" line={1} />
    <Glow p={[-2.2, 0.9, -4.2]} r={1.2} color="#ffd36a" o={0.6} />
    <Cyl p={[2.2, 0.35, -4.2]} rt={0.16} rb={0.2} h={0.7} color="#e9e4d8" line={1} />
    <Glow p={[2.2, 0.9, -4.2]} r={1.2} color="#ffd36a" o={0.6} />
    <Person p={[-5.4, 0, -5.4]} h={3.85} look={sailor} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[5.4, 0, -5.4]} h={3.85} look={rescuer} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 ? <group position={[0, 12.4, -10.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "15 MISSING · 3 SAVED", s: 60, c: "#ffd36a" }, { t: "11 STILL LOST", s: 68, c: "#ff9a8a" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 3.0, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 4.22, 11.46, 18.59, 25.24, 29.74, 34.92, 40.71];
export const FbV19: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1424">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101c30" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#101c30">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d1608" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0c1626" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0c1626">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0c1626">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 4.22 ? "rgba(120,190,255,.06)" : t < 11.46 ? "rgba(120,190,255,.06)" : t < 18.59 ? "rgba(255,200,110,.06)" : t < 25.24 ? "rgba(255,200,110,.06)" : t < 29.74 ? "rgba(120,190,255,.06)" : t < 34.92 ? "rgba(255,200,110,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
