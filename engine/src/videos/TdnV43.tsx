// TDN v43 — "Five Dead at Russia's Top Nuclear Weapons Lab":
// Explosion + fire at the Russian Federal Nuclear Centre in Sarov on
// Thursday evening 3 Dec 2026 killed five workers; officials say a
// gunpowder charge self-detonated at a conventional-munitions workshop,
// no radiation leak, readings normal. Sarov is a closed city (code name
// Arzamas-16), home of the first Soviet atomic bomb (1946), run by
// Rosatom. IAEA is asking Moscow for more answers.
// Sources: AP (via reflector.com), Reuters, CNN, WSJ, BBC, The Times
// (all 4 Dec 2026). Verified 5 Dec 2026.
// 9:16 720x1280 30fps, 2220 frames (73.92 s voiceover). Production only — parent releases.
// CUTS = [0, 9.42, 21.9, 37.99, 43.95, 55.41, 73.92].
// S1 hook / S2 the blast / S3 Sarov / S4 the question / S5 officials say no / S6 twist + close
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

const reporter: Look = { skin: "#e8b98d", body: "#1d5e38", outfit: "shirt", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const worker: Look = { skin: "#f2c894", body: "#5e3a1d", outfit: "shirt", hair: "short", hairColor: "#3a2a1a", shoe: "#0c0c12" };
const official: Look = { skin: "#d9a06a", body: "#2a3a5e", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const scientist: Look = { skin: "#e8b98d", body: "#3a3a4e", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#1b1b2a" };

/* ---------- scene wrapper (same pattern as TdnV41) ---------- */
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

/* ---------- shared props (same pattern as TdnV41) ---------- */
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

/* =================== S1 0 – 9.42  hook: 5 dead =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.6, 17.5], look: [0, 3.8, -6], fov: 60 },
  { t: 9.42, pos: [0, 4.4, 15.5], look: [0, 3.8, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const sK = seg(t, 0.15, 0.7, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 4.6, 5.15, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 7.6, 8.15, Easing.out(Easing.back(1.7)));
  const flick = 0.85 + 0.15 * Math.sin(t * 9.0);
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.09]]} />
    <Lights warm="#ffb27a" />
    <Floor kind="tile" a="#2a1210" b="#1d0c0a" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#331512" line={0} />
    {/* the blast glow behind the plant: firelight flickers */}
    <Glow p={[0, 7.5, -9.0]} r={5.0 * flick} color="#ff7a1a" o={0.55} />
    <Ball p={[-1.6, 5.2, -7.5]} r={1.5} color="#ff8c2e" />
    <Ball p={[1.8, 6.2, -7.5]} r={1.1} color="#ffc23a" />
    <Ball p={[0.2, 4.2, -7.0]} r={0.9} color="#e5233a" />
    <Glow p={[0, 3.0, -6.0]} r={3.2} color="#ff5a1a" o={0.35} />
    <Person p={[-4.0, 0, -2.4]} h={3.85} look={reporter} f={f} pose={{ mood: "shock", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.0, 0, -2.4]} h={3.8} look={worker} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {sK > 0.02 ? <group position={[0, 17.4, -12]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.2, 0.95]} text="SAROV — DECEMBER 4" bg="#1d0c0a" fg="#ffb27a" size={76} frame="#e5233a" /></group> : null}
    {bK > 0.02 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d0d" frame="#e5233a" lines={[{ t: "5 DEAD", s: 128, c: "#ff5a4a" }, { t: "RUSSIA'S NUCLEAR LAB", s: 52, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 && t < 7.6 ? <group position={[0, 10.2, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "NO RADIATION LEAK?", s: 72, c: "#ffd36a" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 9.2, -10.2]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={12.2} text="STRANGEST DETAIL COMING" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S2 9.42 – 21.9  the blast: Thursday evening, 400 km east =================== */
const K2: Key[] = [
  { t: 9.42, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 21.9, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const sK = seg(t, 10.5, 11.05, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 13.8, 14.35, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 16.5, 17.05, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 20.3, 20.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[13.9, 0.08]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    {/* map panel: Moscow dot, dashed road, Sarov blast dot */}
    <CanvasPlane p={[0, 5.2, -8.4]} s={[11.5, 6.4]} px={[1024, 571]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#0d1524"; c.fillRect(0, 0, W, H);
      c.strokeStyle = "#22314e"; c.lineWidth = 2;
      for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(0, (H / 4) * i); c.lineTo(W, (H / 4) * i); c.stroke(); }
      c.strokeStyle = "#ffd36a"; c.lineWidth = 6; c.setLineDash([18, 14]);
      c.beginPath(); c.moveTo(170, 300); c.lineTo(820, 300); c.stroke(); c.setLineDash([]);
      c.fillStyle = "#8ae8ff"; c.beginPath(); c.arc(170, 300, 26, 0, 7); c.fill();
      c.fillStyle = "#f5f7fa"; c.font = "900 52px Inter, Arial"; c.textAlign = "center"; c.fillText("MOSCOW", 170, 200);
      c.fillStyle = "#ff5a1a"; c.beginPath(); c.arc(820, 300, 34, 0, 7); c.fill();
      c.fillStyle = "#ff8c2e"; c.beginPath(); c.arc(820, 300, 52, 0, 7); c.stroke();
      c.fillStyle = "#ffb27a"; c.font = "900 52px Inter, Arial"; c.fillText("SAROV", 820, 200);
      c.fillStyle = "#ffd36a"; c.font = "900 56px Inter, Arial"; c.fillText("400 KM EAST", W / 2, 430);
      c.fillStyle = "#c9d4e8"; c.font = "900 40px Inter, Arial"; c.fillText("THURSDAY EVENING", W / 2, H - 40);
    }} />
    <Glow p={[0, 3.0, -6.0]} r={2.6} color="#ff5a1a" o={0.3} />
    <Person p={[-4.0, 0, -2.6]} h={3.85} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.0, 0, -2.6]} h={3.8} look={worker} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
    <Plant p={[8.6, 0, -4.4]} />
    {sK > 0.02 && t < 13.8 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="THURSDAY EVENING" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" /></group> : null}
    {bK > 0.02 && t < 16.5 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d0d" frame="#e5233a" lines={[{ t: "GUNPOWDER CHARGE", s: 68, c: "#ff8c6a" }, { t: "BLEW UP", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 && t < 20.3 ? <group position={[0, 13.6, -11]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "400 KM EAST", s: 76, c: "#ffd36a" }, { t: "OF MOSCOW", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 10.2, -10]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={12.2} text="5 WORKERS KILLED" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S3 21.9 – 37.99  Sarov: closed city, Arzamas-16, 1946 =================== */
const K3: Key[] = [
  { t: 21.9, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 37.99, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 23.5, 24.05, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 28.5, 29.05, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 31.5, 32.05, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 36.0, 36.55, Easing.out(Easing.back(1.7)));
  const bars = [-8, -6, -4, -2, 0, 2, 4, 6, 8];
  return (<>
    <Cam t={t} keys={K3} impacts={[[31.6, 0.08]]} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#141c2a" b="#0f1520" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1a2436" line={0} />
    {/* the closed-city fence: bars + rails, a dark block behind it */}
    <Box p={[0, 6.5, -9.6]} s={[20, 9, 1.2]} color="#0d1524" line={0} />
    {bars.map((x) => <Box key={x} p={[x, 4.2, -6.8]} s={[0.28, 8.4, 0.28]} color="#3a4a68" line={1} />)}
    <Box p={[0, 7.6, -6.8]} s={[17.5, 0.3, 0.3]} color="#3a4a68" line={1} />
    <Box p={[0, 0.9, -6.8]} s={[17.5, 0.3, 0.3]} color="#3a4a68" line={1} />
    <Glow p={[0, 8.5, -9.0]} r={2.4} color="#38b6d9" o={0.25} />
    <Person p={[-4.0, 0, -2.6]} h={3.85} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[4.0, 0, -2.6]} h={3.8} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Plant p={[8.6, 0, -4.4]} />
    {bK > 0.02 && t < 28.5 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d1524" frame="#38b6d9" lines={[{ t: "CLOSED CITY", s: 84, c: "#8ae8ff" }, { t: "SEALED OFF", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 31.5 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="CODE NAME: ARZAMAS-16" bg="#101828" fg="#8ae8ff" size={72} frame="#38b6d9" /></group> : null}
    {b2K > 0.02 && t < 36.0 ? <group position={[0, 13.6, -11]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "FIRST SOVIET A-BOMB", s: 60, c: "#ffd36a" }, { t: "BUILT HERE — 1946", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 13.0, -10]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={12.2} text="ROSATOM RUNS IT" color="#38b6d9" /></group> : null}
  </>);
};

/* =================== S4 37.99 – 43.95  the question: was anything radioactive? =================== */
const K4: Key[] = [
  { t: 37.99, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 43.95, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 41.6, 42.15, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 39.0, 39.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[41.7, 0.08]]} />
    <Lights warm="#d8c9ff" />
    <Floor kind="tile" a="#1d1426" b="#150e1d" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241430" line={0} />
    {/* the giant question mark over a worried lab */}
    <CanvasPlane p={[0, 6.0, -7.0]} s={[4.6, 4.6]} px={[256, 256]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H);
      c.fillStyle = "#ffd36a"; c.font = "900 220px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText("?", W / 2, H / 2);
    }} />
    <Box p={[-3.6, 4.4, -5.2]} s={[1.5, 2.8, 0.16]} color="#101828" line={2} />
    <CanvasPlane p={[-3.6, 4.4, -5.1]} s={[1.3, 2.6]} px={[192, 384]} draw={(c, W, H) => {
      c.fillStyle = "#0d2f47"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#ffd36a"; c.font = "900 90px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText("?", W / 2, H / 2 - 20);
      c.fillStyle = "#8ae8ff"; c.font = "900 30px Inter, Arial"; c.fillText("RADIATION?", W / 2, H - 50);
    }} />
    <Person p={[-4.0, 0, -2.6]} h={3.85} look={scientist} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.0, 0, -2.6]} h={3.8} look={reporter} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
    {qK > 0.02 && t < 41.6 ? <group position={[0, 13.4, -10.4]} scale={[qK, qK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="ONE QUESTION WAS OBVIOUS" bg="#101828" fg="#ffd36a" size={68} frame="#c9a227" /></group> : null}
    {bK > 0.02 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#241430" frame="#c9a227" lines={[{ t: "WAS ANYTHING", s: 68, c: "#ffd36a" }, { t: "RADIOACTIVE?", s: 68, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 43.95 – 55.41  officials say no: readings normal =================== */
const K5: Key[] = [
  { t: 43.95, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 55.41, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const stK = seg(t, 44.5, 45.05, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 47.0, 47.55, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 52.0, 52.55, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 54.0, 54.55, Easing.out(Easing.back(1.7)));
  const needle = -0.9 + 0.05 * Math.sin(t * 1.4);
  return (<>
    <Cam t={t} keys={K5} impacts={[[44.6, 0.08]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#0f241c" b="#0b1a15" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#12291f" line={0} />
    {/* the radiation gauge: needle parked in the green NORMAL zone */}
    <CanvasPlane p={[0, 5.0, -8.4]} s={[9.0, 5.0]} px={[900, 500]} frame="#2fd46a" draw={(c, W, H) => {
      c.fillStyle = "#0d1524"; c.fillRect(0, 0, W, H);
      const cx = W / 2, cy = H - 60, r = 300;
      c.lineWidth = 26;
      c.strokeStyle = "#2fd46a"; c.beginPath(); c.arc(cx, cy, r, Math.PI * 1.15, Math.PI * 1.5); c.stroke();
      c.strokeStyle = "#ffd36a"; c.beginPath(); c.arc(cx, cy, r, Math.PI * 1.5, Math.PI * 1.7); c.stroke();
      c.strokeStyle = "#e5233a"; c.beginPath(); c.arc(cx, cy, r, Math.PI * 1.7, Math.PI * 1.85); c.stroke();
      const a = Math.PI * 1.15 + (needle + 0.9) * 1.1;
      c.strokeStyle = "#f5f7fa"; c.lineWidth = 10;
      c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * (r - 40), cy + Math.sin(a) * (r - 40)); c.stroke();
      c.fillStyle = "#f5f7fa"; c.beginPath(); c.arc(cx, cy, 22, 0, 7); c.fill();
      c.fillStyle = "#8affc1"; c.font = "900 64px Inter, Arial"; c.textAlign = "center"; c.fillText("NORMAL", cx, 110);
      c.fillStyle = "#c9d4e8"; c.font = "900 40px Inter, Arial"; c.fillText("RADIATION READING", cx, H - 110);
    }} />
    <Person p={[-4.0, 0, -2.6]} h={3.85} look={official} f={f} pose={{ mood: "grin", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.0, 0, -2.6]} h={3.8} look={reporter} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {stK > 0.02 && t < 47.0 ? <group position={[0, 9.6, -10.0]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="OFFICIALS SAY NO" color="#2fd46a" /></group> : null}
    {bK > 0.02 && t < 52.0 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "CONVENTIONAL MUNITIONS", s: 56, c: "#8affc1" }, { t: "ONLY — NO NUCLEAR WORK", s: 44, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 13.6, -11]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "RADIATION: NORMAL", s: 68, c: "#8affc1" }, { t: "FIRE OUT FAST", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 16.8, -12]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="FINLAND: NOTHING UNUSUAL" bg="#0d2f1a" fg="#8affc1" size={72} frame="#2fd46a" /></group> : null}
  </>);
};

/* =================== S6 55.41 – 73.92  twist: what were they assembling? =================== */
const K6: Key[] = [
  { t: 55.41, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 73.92, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 58.5, 59.05, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 62.5, 63.05, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 65.5, 66.05, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 71.5, 72.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#e8c9ff" />
    <Floor kind="tile" a="#1d1426" b="#150e1d" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241430" line={0} />
    {/* the sealed file: red folder, question mark on the cover */}
    <Box p={[0, 3.4, -4.6]} s={[3.4, 4.4, 0.2]} color="#7a1d1d" line={2} rot={[0.08, 0, -0.06]} />
    <CanvasPlane p={[0, 3.6, -4.45]} s={[2.6, 2.6]} px={[256, 256]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H);
      c.fillStyle = "#ffd36a"; c.font = "900 190px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText("?", W / 2, H / 2);
    }} />
    <Person p={[-4.0, 0, -2.6]} h={3.85} look={reporter} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.0, 0, -2.6]} h={3.8} look={scientist} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 62.5 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#241430" frame="#c9a227" lines={[{ t: "WHAT WERE THEY", s: 68, c: "#ffd36a" }, { t: "ASSEMBLING?", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 65.5 ? <group position={[0, 13.6, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="CAUSE STILL UNKNOWN" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" /></group> : null}
    {b2K > 0.02 && t < 71.5 ? <group position={[0, 13.6, -11]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d1524" frame="#38b6d9" lines={[{ t: "IAEA WANTS", s: 68, c: "#8ae8ff" }, { t: "ANSWERS", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.0, -9.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 9.42, 21.9, 37.99, 43.95, 55.41, 73.92];
export const TdnV43: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1d0c0a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1b140c" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0f1520" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#150e1d" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0b1a15" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#150e1d" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 9.42 ? "rgba(255,120,40,.06)" : t < 21.9 ? "rgba(255,200,110,.06)" : t < 37.99 ? "rgba(120,190,255,.06)" : t < 43.95 ? "rgba(150,90,255,.06)" : t < 55.41 ? "rgba(110,255,170,.06)" : "rgba(200,120,255,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
