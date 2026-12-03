// TDN v41 — "Google's New AI Answers in 0.39 Seconds":
// Google launched Gemini 4 Live + Gemini 4 Live Translate (Google blog,
// 2 Dec 2026, Bo Li & Evan Crew, Gemini Audio Team): Gemini 4 Live starts
// speaking in 0.39 seconds, more than 3x faster than Gemini 3.8 Live
// (which took over a second); Tau Voice v2 79.6% vs 65.1% (Google's own
// benchmark); it says hello instantly for hard questions while it thinks,
// and watches a live camera feed, speaking up when the scene changes.
// Gemini 4 Live Translate covers 70+ languages, starts in under 2 seconds
// (1.83s, down from 3.2s); in the Gemini app now, smart glasses Dec 10.
// Sources: Google blog via SiliconANGLE / Neowin / The Hindu BusinessLine
// (3 Dec 2026). Verified 4 Dec 2026.
// 9:16 720x1280 30fps, 1831 frames (60.95 s voiceover). Production only — parent releases.
// CUTS = [0, 8.94, 20.36, 30.55, 41.10, 53.73, 60.95].
// S1 hook / S2 the race / S3 smarter / S4 the trick / S5 translator / S6 the payoff + close
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Globe, PressCam } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const user: Look = { skin: "#e8b98d", body: "#1d5e38", outfit: "shirt", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const analyst: Look = { skin: "#f2c894", body: "#2a3a5e", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const host: Look = { skin: "#d9a06a", body: "#7a2a3a", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#1b1b2a" };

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
/* the Gemini orb: glowing blue sphere with a gold ring */
const Orb: React.FC<{ p: V3; t: number; r?: number }> = ({ p, t, r = 1.6 }) => {
  const bob = 0.25 * Math.sin(t * 1.8);
  return (
    <group position={[p[0], p[1] + bob, p[2]]}>
      <Ball p={[0, 0, 0]} r={r} color="#8ae8ff" />
      <Glow p={[0, 0, 0]} r={r * 1.5} color="#38b6d9" o={0.45} />
      <Cyl p={[0, 0, 0]} rt={r + 0.55} h={0.07} color="#ffd36a" line={2} rot={[Math.PI / 2.4, 0.2, 0]} />
      <Ball p={[1.9 * Math.cos(t * 1.2), 1.1 * Math.sin(t * 1.2), 0.4]} r={0.16} color="#ffd36a" />
      <Ball p={[-1.9 * Math.cos(t * 1.2 + 1.5), -1.1 * Math.sin(t * 1.2 + 1.5), 0.4]} r={0.13} color="#ffffff" />
    </group>
  );
};

/* =================== S1 0 – 8.94  hook: 0.39 seconds =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.6, 17.5], look: [0, 3.8, -6], fov: 60 },
  { t: 8.94, pos: [0, 4.4, 15.5], look: [0, 3.8, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 0.15, 0.7, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 5.2, 5.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.09]]} />
    <Lights warm="#cfe4ff" />
    <Floor kind="tile" a="#16233a" b="#101a2e" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={4.0} color="#38b6d9" o={0.3} />
    <Orb p={[0, 6.4, -5.5]} t={t} />
    {/* the user's phone, held up toward the orb */}
    <Box p={[-4.3, 2.9, -2.8]} s={[0.95, 1.7, 0.12]} color="#101828" line={2} />
    <CanvasPlane p={[-4.3, 2.9, -2.72]} s={[0.8, 1.5]} px={[128, 240]} draw={(c, W, H) => {
      c.fillStyle = "#0d2f47"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#2fd46a";
      const bars = [0.5, 0.9, 0.65, 1.0, 0.75];
      bars.forEach((h, i) => { const bw = 14; c.fillRect(12 + i * 22, H - 40 - h * 120, bw, h * 120); });
      c.fillStyle = "#8ae8ff"; c.font = "900 26px Inter, Arial"; c.textAlign = "center"; c.fillText("0.39s", W / 2, 40);
    }} />
    <Person p={[-4.6, 0, -2.4]} h={3.85} look={user} f={f} pose={{ mood: "shock", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -2.4]} h={3.8} look={analyst} f={f} pose={{ mood: "grin", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {sK > 0.02 ? <group position={[0, 17.4, -12]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.2, 0.95]} text="GOOGLE — DECEMBER 2" bg="#101828" fg="#8ae8ff" size={76} frame="#38b6d9" /></group> : null}
    {bK > 0.02 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "0.39 SECONDS", s: 100, c: "#8ae8ff" }, { t: "TO TALK BACK", s: 54, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 9.2, -10.2]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="NOT THE SPEED" color="#38b6d9" /></group> : null}
  </>);
};

/* =================== S2 8.94 – 20.36  the race: new vs old =================== */
const K2: Key[] = [
  { t: 8.94, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 20.36, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const progNew = clamp(seg(t, 12.2, 14.0));
  const progOld = clamp(seg(t, 12.2, 19.5)) * 0.28;
  const sK = seg(t, 12.2, 12.75, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 15.3, 15.85, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 18.5, 19.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[12.3, 0.08]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    {/* two race lanes: the new model sprints, the old one crawls */}
    <CanvasPlane p={[0, 5.6, -8.4]} s={[11.5, 6.4]} px={[1024, 571]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#0d1524"; c.fillRect(0, 0, W, H);
      c.strokeStyle = "#22314e"; c.lineWidth = 2;
      for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(0, (H / 4) * i); c.lineTo(W, (H / 4) * i); c.stroke(); }
      const x0 = 60, x1 = W - 60;
      c.fillStyle = "#2fd46a"; c.fillRect(x0, 130, (x1 - x0) * progNew, 90);
      c.fillStyle = "#8a8f9c"; c.fillRect(x0, 320, (x1 - x0) * progOld, 90);
      c.fillStyle = "#8affc1"; c.textAlign = "left"; c.textBaseline = "middle"; c.font = "900 64px Inter, Arial";
      c.fillText("NEW — 0.39s", x0, 95);
      c.fillStyle = "#c9d4e8"; c.fillText("OLD — OVER 1s", x0, 285);
      c.fillStyle = "#ffd36a"; c.textAlign = "right"; c.font = "900 72px Inter, Arial";
      if (progNew > 0.95) { c.fillText("✓", x1 - 10, 175); }
      c.fillStyle = "#8affc1"; c.textAlign = "center"; c.font = "900 44px Inter, Arial";
      c.fillText("TIME TO FIRST REPLY", W / 2, H - 40);
    }} />
    <Person p={[-4.6, 0, -2.6]} h={3.85} look={analyst} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -2.6]} h={3.8} look={user} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
    <Plant p={[8.6, 0, -4.4]} />
    {sK > 0.02 && t < 15.3 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="MORE THAN 3X FASTER" bg="#101828" fg="#8ae8ff" size={76} frame="#38b6d9" /></group> : null}
    {bK > 0.02 && t < 18.5 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "OLD MODEL", s: 68, c: "#c9d4e8" }, { t: "OVER 1 SECOND", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {nK > 0.02 ? <group position={[0, 10.2, -10]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "NEW MODEL", s: 68, c: "#8affc1" }, { t: "0.39 SECONDS", s: 68, c: "#ffd36a" }]} /></group> : null}
  </>);
};

/* =================== S3 20.36 – 30.55  smarter: Tau Voice 79.6% vs 65.1% =================== */
const K3: Key[] = [
  { t: 20.36, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 30.55, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const prog = clamp(seg(t, 23.0, 26.0));
  const stK = seg(t, 21.4, 21.95, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 23.0, 23.55, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 26.0, 26.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[26.1, 0.08]]} />
    <Lights warm="#d8c9ff" />
    <Floor kind="tile" a="#1d1426" b="#150e1d" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241430" line={0} />
    {/* Tau Voice score bars: 79.6% towers over 65.1% */}
    <CanvasPlane p={[0, 5.6, -8.4]} s={[10.5, 6.2]} px={[900, 531]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#0d1524"; c.fillRect(0, 0, W, H);
      c.strokeStyle = "#22314e"; c.lineWidth = 2;
      for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(0, (H / 4) * i); c.lineTo(W, (H / 4) * i); c.stroke(); }
      const base = H - 90, maxH = 330;
      const newH = maxH * (79.6 / 80) * prog, oldH = maxH * (65.1 / 80) * prog;
      c.fillStyle = "#2fd46a"; c.fillRect(180, base - newH, 190, newH);
      c.fillStyle = "#8a8f9c"; c.fillRect(530, base - oldH, 190, oldH);
      c.fillStyle = "#8affc1"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 72px Inter, Arial";
      c.fillText("79.6%", 275, base - newH - 52);
      c.fillStyle = "#f5f7fa"; c.fillText("65.1%", 625, base - oldH - 52);
      c.fillStyle = "#8affc1"; c.font = "900 44px Inter, Arial"; c.fillText("NEW", 275, H - 44);
      c.fillStyle = "#c9d4e8"; c.fillText("OLD", 625, H - 44);
    }} />
    <Person p={[-4.6, 0, -2.6]} h={3.85} look={analyst} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -2.6]} h={3.8} look={host} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[8.6, 0, -4.4]} />
    {stK > 0.02 ? <group position={[0, 9.6, -10.2]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="SMARTER TOO" color="#c9a227" /></group> : null}
    {sK > 0.02 && t < 26.0 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="GOOGLE'S OWN TEST" bg="#101828" fg="#ffd36a" size={84} frame="#c9a227" /></group> : null}
    {bK > 0.02 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "79.6% vs 65.1%", s: 68, c: "#8affc1" }, { t: "TAU VOICE TEST", s: 68, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 30.55 – 41.10  the trick: hello first, then it watches =================== */
const K4: Key[] = [
  { t: 30.55, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 41.10, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const sK = seg(t, 31.0, 31.55, Easing.out(Easing.back(1.7)));
  const hK = seg(t, 32.5, 33.05, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 36.4, 36.95, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 38.5, 39.05, Easing.out(Easing.back(1.7)));
  const pupilX = 0.25 * Math.sin(t * 0.8);
  return (<>
    <Cam t={t} keys={K4} impacts={[[32.6, 0.08]]} />
    <Lights warm="#ffe9c9" />
    <Floor kind="tile" a="#241d12" b="#1b150c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2414" line={0} />
    {/* the phone says hello while the AI thinks */}
    <Box p={[-3.6, 4.4, -5.2]} s={[1.5, 2.8, 0.16]} color="#101828" line={2} />
    <CanvasPlane p={[-3.6, 4.4, -5.1]} s={[1.3, 2.6]} px={[192, 384]} draw={(c, W, H) => {
      c.fillStyle = "#0d2f47"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#2fd46a";
      const bars = [0.5, 0.9, 0.65, 1.0, 0.75, 0.55];
      bars.forEach((h, i) => { const bw = 18; c.fillRect(14 + i * 28, H - 60 - h * 180, bw, h * 180); });
      c.fillStyle = "#8ae8ff"; c.font = "900 34px Inter, Arial"; c.textAlign = "center"; c.fillText("GEMINI", W / 2, 44);
    }} />
    {hK > 0.02 ? <group position={[-3.6, 7.4, -5.0]} scale={[hK, hK, 1]}>
      <CanvasPlane p={[0, 0, 0]} s={[3.6, 1.5]} px={[384, 160]} draw={(c, W, H) => {
        c.fillStyle = "#f5f7fa"; c.beginPath(); c.moveTo(20, 0); c.lineTo(W - 20, 0); c.quadraticCurveTo(W, 0, W, 20); c.lineTo(W, H - 40); c.quadraticCurveTo(W, H - 20, W - 20, H - 20); c.lineTo(70, H - 20); c.lineTo(40, H); c.lineTo(50, H - 20); c.lineTo(20, H - 20); c.quadraticCurveTo(0, H - 20, 0, H - 40); c.lineTo(0, 20); c.quadraticCurveTo(0, 0, 20, 0); c.fill();
        c.fillStyle = "#101828"; c.font = "900 64px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("HELLO!", W / 2, (H - 20) / 2);
      }} />
    </group> : null}
    {/* the watching eye: a camera that turns and speaks up */}
    <PressCam p={[3.8, 3.2, -5.0]} s={2.4} />
    <CanvasPlane p={[3.8, 5.9, -5.0]} s={[2.0, 2.0]} px={[256, 256]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H);
      c.fillStyle = "#f5f7fa"; c.beginPath(); c.arc(W / 2, H / 2, 110, 0, 7); c.fill();
      c.strokeStyle = "#101828"; c.lineWidth = 8; c.beginPath(); c.arc(W / 2, H / 2, 110, 0, 7); c.stroke();
      c.fillStyle = "#101828"; c.beginPath(); c.arc(W / 2 + pupilX * 90, H / 2, 44, 0, 7); c.fill();
      c.fillStyle = "#f5f7fa"; c.beginPath(); c.arc(W / 2 + pupilX * 90 + 14, H / 2 - 14, 12, 0, 7); c.fill();
    }} />
    <Glow p={[3.8, 5.9, -4.8]} r={1.2} color="#38b6d9" o={0.25} />
    <Person p={[-4.6, 0, -2.6]} h={3.85} look={user} f={f} pose={{ mood: "smile", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -2.6]} h={3.8} look={analyst} f={f} pose={{ mood: "grin", arms: "down", lookX: -0.5 }} />
    {sK > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="THINKS WHILE IT TALKS" bg="#101828" fg="#8ae8ff" size={72} frame="#38b6d9" /></group> : null}
    {bK > 0.02 && t < 38.5 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "IT WATCHES", s: 68, c: "#8ae8ff" }, { t: "THE ROOM", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 9.6, -10.2]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={12.2} text="SPEAKS UP FIRST" color="#2fd46a" /></group> : null}
  </>);
};

/* =================== S5 41.10 – 53.73  translator: 70+ languages, under 2 seconds =================== */
const K5: Key[] = [
  { t: 41.10, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 53.73, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 44.5, 45.05, Easing.out(Easing.back(1.7)));
  const uK = seg(t, 47.5, 48.05, Easing.out(Easing.back(1.7)));
  const gK = seg(t, 50.5, 51.05, Easing.out(Easing.back(1.7)));
  const langs: { lab: string; x: number; y: number; t0: number }[] = [
    { lab: "EN", x: -4.8, y: 8.8, t0: 44.5 },
    { lab: "ID", x: 4.8, y: 8.8, t0: 45.05 },
    { lab: "HI", x: -5.2, y: 4.8, t0: 45.6 },
    { lab: "ES", x: 5.2, y: 4.8, t0: 46.15 },
    { lab: "JA", x: -4.6, y: 6.8, t0: 46.7 },
    { lab: "KO", x: 4.6, y: 6.8, t0: 47.25 },
  ];
  return (<>
    <Cam t={t} keys={K5} impacts={[[44.6, 0.08]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16233a" line={0} />
    <Globe p={[0, 5.5, -6.5]} r={2.3} rotY={t * 0.35} tilt={0.25} />
    {langs.map((L) => {
      const k = seg(t, L.t0, L.t0 + 0.5, Easing.out(Easing.back(1.7)));
      if (k <= 0.02) { return null; }
      return (
        <group key={L.lab} position={[L.x, L.y, -5.6]} scale={[k, k, 1]}>
          <CanvasPlane p={[0, 0, 0]} s={[1.5, 1.5]} px={[128, 128]} draw={(c, W, H) => {
            c.fillStyle = "#0d2f47"; c.beginPath(); c.arc(W / 2, H / 2, W / 2 - 6, 0, 7); c.fill();
            c.strokeStyle = "#ffd36a"; c.lineWidth = 6; c.beginPath(); c.arc(W / 2, H / 2, W / 2 - 6, 0, 7); c.stroke();
            c.fillStyle = "#ffd36a"; c.font = "900 44px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(L.lab, W / 2, H / 2 + 2);
          }} />
        </group>
      );
    })}
    {/* smart glasses arrive with the December 10 date */}
    {gK > 0.02 ? <group position={[0, 3.6, -4.2]} scale={[gK, gK, 1]}>
      <Box p={[-1.05, 0, 0]} s={[1.7, 1.0, 0.16]} color="#101828" line={2} />
      <Box p={[1.05, 0, 0]} s={[1.7, 1.0, 0.16]} color="#101828" line={2} />
      <Box p={[0, 0.18, 0]} s={[0.6, 0.18, 0.16]} color="#c9a227" line={2} />
      <CanvasPlane p={[-1.05, 0, 0.1]} s={[1.4, 0.75]} px={[192, 103]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#38b6d9"; c.font = "900 40px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("GEMINI", W / 2, H / 2); }} />
      <CanvasPlane p={[1.05, 0, 0.1]} s={[1.4, 0.75]} px={[192, 103]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#8ae8ff"; c.font = "900 40px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("LIVE", W / 2, H / 2); }} />
    </group> : null}
    <Person p={[-4.6, 0, -2.6]} h={3.85} look={host} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -2.6]} h={3.8} look={analyst} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 47.5 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "70+ LANGUAGES", s: 76, c: "#8ae8ff" }, { t: "LIVE TRANSLATION", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {uK > 0.02 ? <group position={[0, 10.0, -10]} scale={[uK, uK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "UNDER 2 SECONDS", s: 68, c: "#ffd36a" }, { t: "WAS 3.2 SECONDS", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {gK > 0.02 ? <group position={[0, 13.6, -11]} scale={[gK, gK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="SMART GLASSES — DEC 10" bg="#0d2f1a" fg="#8affc1" size={72} frame="#2fd46a" /></group> : null}
  </>);
};

/* =================== S6 53.73 – 60.95  payoff: the pause is gone =================== */
const K6: Key[] = [
  { t: 53.73, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 60.95, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 55.5, 56.05, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 57.0, 57.55, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 59.6, 60.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Orb p={[0, 6.2, -5.5]} t={t} r={1.4} />
    <Person p={[-4.6, 0, -2.4]} h={3.85} look={user} f={f} pose={{ mood: "smile", arms: "down", lookX: 0.5 }} />
    <Person p={[4.6, 0, -2.4]} h={3.8} look={analyst} f={f} pose={{ mood: "grin", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 57.0 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "THE PAUSE", s: 76, c: "#ffd36a" }, { t: "IS GONE", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {qK > 0.02 && t < 59.6 ? <group position={[0, 13.6, -11]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "FEELS LIKE TALKING", s: 60, c: "#8affc1" }, { t: "TO A PERSON", s: 60, c: "#ffd36a" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.0, -9.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 8.94, 20.36, 30.55, 41.10, 53.73, 60.95];
export const TdnV41: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#101a2e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1b140c" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#150e1d" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1b150c" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0f1624" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#121c30" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 8.94 ? "rgba(120,190,255,.06)" : t < 20.36 ? "rgba(255,200,110,.06)" : t < 30.55 ? "rgba(150,90,255,.06)" : t < 41.10 ? "rgba(255,200,110,.06)" : t < 53.73 ? "rgba(120,190,255,.06)" : "rgba(120,170,255,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
