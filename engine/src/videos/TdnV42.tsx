// TDN v42 — "Sixty-Two Dead. One Lie.": Papua riots, Dec 2026.
// 62 dead, 69 injured, 11,000+ displaced (police, 4 Dec 2026); triggered by
// a false rumour that 18 students were killed in Kendari. Verified 5 Dec 2026:
// Reuters (4 Dec), The Guardian (via vocemundi), jawawa.id, Wikipedia.
// All casualty figures are the police count, framed as "police say".
// 9:16 720x1280 30fps, 2135 frames (71.08 s voiceover). Production only — parent releases.
// CUTS = [0, 6.75, 22.70, 31.19, 44.95, 52.79, 71.08].
// S1 hook / S2 the spark / S3 the lie / S4 the toll / S5 the displaced / S6 response + close
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, Desk, Door, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const reporter: Look = { skin: "#d9a06a", body: "#2a2a3a", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const analyst: Look = { skin: "#e8b98d", body: "#5e1d24", outfit: "shirt", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const student: Look = { skin: "#c98f5f", body: "#1d5e38", outfit: "shirt", hair: "short", hairColor: "#14141c", shoe: "#0c0c12" };
const student2: Look = { skin: "#e8b98d", body: "#2a4a7a", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const police: Look = { skin: "#d9a06a", body: "#1d3a6e", outfit: "shirt", hair: "short", hairColor: "#14141c", shoe: "#0c0c12" };
const mother: Look = { skin: "#c98f5f", body: "#7a3a1d", outfit: "shirt", hair: "short", hairColor: "#14141c", shoe: "#0c0c12" };
const president: Look = { skin: "#e8b98d", body: "#3a3a44", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };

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

/* =================== S1 0 – 6.75  hook: 62 dead =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.6, 17.5], look: [0, 3.8, -6], fov: 60 },
  { t: 6.75, pos: [0, 4.4, 15.5], look: [0, 3.8, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 2.4, 2.95, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 5.9, 6.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.09]]} />
    <Lights warm="#ffd9c9" />
    <Floor kind="tile" a="#241016" b="#1b0c12" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e1418" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={4.0} color="#e5233a" o={0.22} />
    <Person p={[-4.6, 0, -2.4]} h={3.85} look={reporter} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -2.4]} h={3.8} look={analyst} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 ? <group position={[0, 13.6, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2e0d12" frame="#e5233a" lines={[{ t: "62 DEAD", s: 110, c: "#ff5a5a" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 9.6, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "69 INJURED", s: 64, c: "#f5f7fa" }, { t: "11,000+ FORCED TO FLEE", s: 54, c: "#ffd36a" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 5.6, -9.4]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="IT STARTED WITH A LIE" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S2 6.75 – 22.70  the spark: Kendari =================== */
const K2: Key[] = [
  { t: 6.75, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 22.70, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const sK = seg(t, 7.0, 7.55, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 17.2, 17.75, Easing.out(Easing.back(1.7)));
  const smokeK = clamp((t - 18.6) / 1.5);
  const stK = seg(t, 20.3, 20.85, Easing.out(Easing.back(1.7)));
  const smokeY = 4.6 + 1.2 * Math.sin(t * 0.9);
  return (<>
    <Cam t={t} keys={K2} impacts={[[7.1, 0.08]]} />
    <Lights warm="#ffe9c9" />
    <Floor kind="tile" a="#1a1f2e" b="#141826" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2436" line={0} />
    {/* the students' dormitory: block, door, lit windows */}
    <Box p={[0, 2.2, -6.4]} s={[7.0, 4.4, 0.6]} color="#3a2c1e" line={2} />
    <Box p={[0, 4.7, -6.4]} s={[7.6, 0.5, 0.8]} color="#241a12" line={2} />
    <Door p={[-1.6, 0, -6.0]} color="#7a5a3a" label="ASRAMA" w={1.8} h={3.0} />
    <CanvasPlane p={[1.8, 2.6, -6.0]} s={[1.6, 1.2]} px={[192, 144]} draw={(c, W, H) => {
      c.fillStyle = "#ffd36a"; c.fillRect(0, 0, W, H); c.strokeStyle = "#101828"; c.lineWidth = 8;
      c.beginPath(); c.moveTo(W / 2, 0); c.lineTo(W / 2, H); c.moveTo(0, H / 2); c.lineTo(W, H / 2); c.stroke();
    }} />
    <CanvasPlane p={[-3.0, 2.6, -6.0]} s={[1.6, 1.2]} px={[192, 144]} draw={(c, W, H) => {
      c.fillStyle = "#ffd36a"; c.fillRect(0, 0, W, H); c.strokeStyle = "#101828"; c.lineWidth = 8;
      c.beginPath(); c.moveTo(W / 2, 0); c.lineTo(W / 2, H); c.moveTo(0, H / 2); c.lineTo(W, H / 2); c.stroke();
    }} />
    {/* smoke rising from the roof once the dormitory is set alight */}
    {smokeK > 0.02 ? (<>
      <Ball p={[-1.2, smokeY + smokeK * 1.4, -6.0]} r={0.5 + smokeK * 0.4} color="#8a8f9c" />
      <Ball p={[0.4, smokeY + 0.7 + smokeK * 1.8, -6.0]} r={0.4 + smokeK * 0.35} color="#6a6f7c" />
      <Ball p={[1.6, smokeY + 0.3 + smokeK * 1.2, -6.0]} r={0.35 + smokeK * 0.3} color="#9aa0ac" />
      <Glow p={[0, 4.9, -6.0]} r={1.6} color="#ff7a2a" o={0.35 * smokeK} />
    </>) : null}
    {/* a student holds the Morning Star flag on a pole */}
    <Cyl p={[-5.8, 3.4, -3.0]} rt={0.06} h={4.4} color="#8a8f9c" line={0} />
    <CanvasPlane p={[-5.05, 5.2, -2.9]} s={[1.5, 1.0]} px={[240, 160]} draw={(c, W, H) => {
      c.fillStyle = "#1d4ed8"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#e5233a"; c.fillRect(0, H - 44, W, 22); c.fillStyle = "#f5f7fa"; c.fillRect(0, H - 22, W, 22);
      c.fillStyle = "#f5f7fa"; c.beginPath();
      const cx = W / 2, cy = H / 2 - 10, R = 34, r = 14;
      for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rad = i % 2 === 0 ? R : r; const x = cx + rad * Math.cos(a), y = cy + rad * Math.sin(a); if (i === 0) c.moveTo(x, y); else c.lineTo(x, y); }
      c.closePath(); c.fill();
    }} />
    <Person p={[-4.6, 0, -2.6]} h={3.85} look={student} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5 }} />
    <Person p={[-2.2, 0, -2.2]} h={3.8} look={student2} f={f} pose={{ mood: "shock", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -2.6]} h={3.85} look={police} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[8.6, 0, -4.4]} />
    {sK > 0.02 && t < 17.2 ? <group position={[0, 13.4, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="TUESDAY — DEC 1 · KENDARI" bg="#101828" fg="#ffd36a" size={72} frame="#c9a227" /></group> : null}
    {bK > 0.02 && t < 20.3 ? <group position={[0, 13.4, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2e0d12" frame="#e5233a" lines={[{ t: "A MOB STORMED", s: 64, c: "#ff8a8a" }, { t: "THE DORMITORY", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 10.2, -10]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={12.2} text="ONE STUDENT KILLED" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S3 22.70 – 31.19  the lie spreads =================== */
const K3: Key[] = [
  { t: 22.70, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 31.19, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const pK = seg(t, 24.2, 24.75, Easing.out(Easing.back(1.7)));
  const spreadK = clamp((t - 24.2) / 1.8);
  const stK = seg(t, 26.1, 26.65, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 27.5, 28.05, Easing.out(Easing.back(1.7)));
  const dots = [
    { x: -3.4, y: 7.6, a: 2.4 }, { x: 3.4, y: 7.6, a: 2.9 }, { x: -4.4, y: 5.2, a: 3.6 },
    { x: 4.4, y: 5.2, a: 4.1 }, { x: -3.0, y: 3.4, a: 4.8 }, { x: 3.0, y: 3.4, a: 5.3 },
  ];
  return (<>
    <Cam t={t} keys={K3} impacts={[[24.3, 0.08]]} />
    <Lights warm="#ffd9d9" />
    <Floor kind="tile" a="#1d1426" b="#150e1d" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241430" line={0} />
    {/* the false rumour, giant on a phone screen */}
    {pK > 0.02 && t < 27.5 ? <group position={[0, 6.2, -5.2]} scale={[pK, pK, 1]}>
      <Box p={[0, 0, 0]} s={[3.6, 6.2, 0.2]} color="#101828" line={2} />
      <CanvasPlane p={[0, 0, 0.12]} s={[3.3, 5.9]} px={[384, 686]} draw={(c, W, H) => {
        c.fillStyle = "#7a1020"; c.fillRect(0, 0, W, H);
        c.fillStyle = "#ff5a5a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 190px Inter, Arial"; c.fillText("18", W / 2, 200);
        c.fillStyle = "#f5f7fa"; c.font = "900 62px Inter, Arial"; c.fillText("STUDENTS", W / 2, 380); c.fillText("DEAD", W / 2, 460);
        c.fillStyle = "#ffb3b3"; c.font = "900 34px Inter, Arial"; c.fillText("— THE RUMOUR —", W / 2, 580);
      }} />
    </group> : null}
    {/* the lie spreads: red dots ripple out from the phone */}
    {dots.map((d, i) => {
      const k = clamp((spreadK * 6 - i) / 1);
      if (k <= 0.02 || t >= 27.5) { return null; }
      return <Ball key={i} p={[d.x * (0.4 + 0.6 * k), d.y, -4.6]} r={0.22 + 0.1 * k} color="#e5233a" />;
    })}
    <Person p={[-4.6, 0, -2.6]} h={3.85} look={student} f={f} pose={{ mood: "shock", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -2.6]} h={3.8} look={analyst} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
    <Plant p={[8.6, 0, -4.4]} />
    {stK > 0.02 ? <group position={[0, 13.6, -10]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="NOT TRUE" color="#2fd46a" /></group> : null}
    {bK > 0.02 ? <group position={[0, 9.4, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "THE LIE TRAVELLED", s: 60, c: "#8affc1" }, { t: "FASTER THAN FACTS", s: 60, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 31.19 – 44.95  the toll =================== */
const K4: Key[] = [
  { t: 31.19, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 44.95, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const prog = clamp(seg(t, 33.0, 36.0));
  const bK = seg(t, 37.3, 37.85, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 39.6, 40.15, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 42.7, 43.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[37.4, 0.08]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    {/* the four cities where riots broke out */}
    <CanvasPlane p={[0, 6.0, -8.4]} s={[10.5, 5.6]} px={[900, 480]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#0d1524"; c.fillRect(0, 0, W, H);
      c.textAlign = "left"; c.textBaseline = "middle";
      const rows: [string, string, string][] = [["WAMENA", "39 DEAD", "#ff5a5a"], ["JAYAPURA", "", "#f5f7fa"], ["SORONG", "", "#f5f7fa"], ["TIMIKA", "", "#f5f7fa"]];
      rows.forEach((r, i) => {
        const y = 70 + i * 100;
        c.fillStyle = r[2]; c.beginPath(); c.arc(70, y, 22, 0, 7); c.fill();
        c.fillStyle = "#f5f7fa"; c.font = "900 64px Inter, Arial"; c.fillText(r[0], 120, y);
        if (r[1]) { c.fillStyle = "#ff5a5a"; c.textAlign = "right"; c.fillText(r[1], W - 40, y); c.textAlign = "left"; }
      });
    }} />
    {/* dead vs injured bars, growing with the count */}
    <CanvasPlane p={[0, 2.4, -8.4]} s={[10.5, 2.6]} px={[900, 223]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#0d1524"; c.fillRect(0, 0, W, H);
      const x0 = 200, x1 = W - 120;
      c.fillStyle = "#e5233a"; c.fillRect(x0, 30, (x1 - x0) * (62 / 69) * prog, 60);
      c.fillStyle = "#ffb020"; c.fillRect(x0, 125, (x1 - x0) * prog, 60);
      c.fillStyle = "#f5f7fa"; c.textAlign = "left"; c.textBaseline = "middle"; c.font = "900 52px Inter, Arial";
      c.fillText("DEAD", 30, 60); c.fillText("HURT", 30, 155);
      c.textAlign = "right"; c.font = "900 56px Inter, Arial";
      if (prog > 0.05) { c.fillStyle = "#f5f7fa"; c.fillText("62", W - 40, 60); c.fillText("69", W - 40, 155); }
    }} />
    <Person p={[-4.6, 0, -2.6]} h={3.85} look={reporter} f={f} pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -2.6]} h={3.8} look={police} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[8.6, 0, -4.4]} />
    {bK > 0.02 && t < 39.6 ? <group position={[0, 13.6, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2e0d12" frame="#e5233a" lines={[{ t: "39 DEAD", s: 84, c: "#ff5a5a" }, { t: "IN WAMENA", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 && t < 42.7 ? <group position={[0, 10.2, -10]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={12.2} text="WORST TOLL ANYWHERE" color="#e5233a" /></group> : null}
    {cK > 0.02 ? <group position={[0, 13.6, -10]} scale={[cK, cK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "54 OF 69 INJURED", s: 68, c: "#ffd36a" }, { t: "WERE CIVILIANS", s: 68, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 44.95 – 52.79  the displaced =================== */
const K5: Key[] = [
  { t: 44.95, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 52.79, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 46.5, 47.05, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 48.5, 49.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[46.6, 0.08]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#1a2e22" b="#14231a" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#223626" line={0} />
    {/* the shelter: a police post with its doors open */}
    <Box p={[0, 2.6, -6.4]} s={[8.0, 5.2, 0.6]} color="#4a5a44" line={2} />
    <Box p={[0, 5.5, -6.4]} s={[8.6, 0.5, 0.8]} color="#6a7a5a" line={2} />
    <Door p={[0, 0, -6.0]} color="#4a6a4a" label="SHELTER" w={2.4} h={3.6} open={0.6} />
    <CanvasPlane p={[0, 5.9, -6.0]} s={[4.4, 1.0]} px={[512, 117]} draw={(c, W, H) => {
      c.fillStyle = "#101828"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#8affc1"; c.font = "900 64px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("POLICE POST", W / 2, H / 2);
    }} />
    {/* families arriving with their bundles */}
    <Person p={[-4.8, 0, -2.6]} h={3.7} look={mother} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5 }} />
    <Box p={[-5.9, 0.5, -2.2]} s={[0.9, 0.9, 0.9]} color="#7a5a3a" line={2} />
    <Person p={[-2.6, 0, -2.2]} h={3.2} look={student2} f={f} pose={{ mood: "gulp", arms: "down", lookX: 0.5 }} />
    <Box p={[-1.5, 0.45, -1.8]} s={[0.8, 0.8, 0.8]} color="#5e3a5e" line={2} />
    <Person p={[4.6, 0, -2.6]} h={3.85} look={police} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.7, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 ? <group position={[0, 13.6, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "11,000+ FLED", s: 76, c: "#ffd36a" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 10.2, -10]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={12.2} text="FEARING REPRISAL ATTACKS" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S6 52.79 – 71.08  response + close =================== */
const K6: Key[] = [
  { t: 52.79, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 71.08, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 53.1, 53.65, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 57.4, 57.95, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 62.3, 62.85, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 69.0, 69.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Desk p={[0, 0, -2.0]} w={4.4} top="#7a8698" leg="#4a5468" />
    <Person p={[0, 0, -3.4]} h={3.9} look={president} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Person p={[-4.6, 0, -2.4]} h={3.85} look={reporter} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5 }} />
    <Person p={[4.6, 0, -2.4]} h={3.8} look={analyst} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 57.4 ? <group position={[0, 13.6, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "RESTORE CALM", s: 60, c: "#8affc1" }, { t: "PROTECT CIVILIANS", s: 60, c: "#f5f7fa" }, { t: "INVESTIGATE", s: 60, c: "#ffd36a" }]} /></group> : null}
    {stK > 0.02 && t < 62.3 ? <group position={[0, 10.2, -10]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={12.2} text="EVERY KILLING. EVERY ARSON." color="#c9a227" /></group> : null}
    {cK > 0.02 && t < 69.0 ? <group position={[0, 13.6, -10]} scale={[cK, cK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2e0d12" frame="#e5233a" lines={[{ t: "62 LIVES.", s: 76, c: "#ff5a5a" }, { t: "ONE LIE.", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.0, -9.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 6.75, 22.70, 31.19, 44.95, 52.79, 71.08];
export const TdnV42: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1b0c12">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#141826" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#150e1d" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1b140c" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0e1a15" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#121c30" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 6.75 ? "rgba(255,90,90,.06)" : t < 22.70 ? "rgba(255,200,110,.06)" : t < 31.19 ? "rgba(255,90,90,.06)" : t < 44.95 ? "rgba(255,200,110,.06)" : t < 52.79 ? "rgba(120,190,255,.06)" : "rgba(120,170,255,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
