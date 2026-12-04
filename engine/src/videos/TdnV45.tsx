// TDN v45 — "South Korea Cuts Ex-President Yoon's Drone Case Sentence: 30 Years to 23":
// Seoul High Court, Friday 4 Dec 2026, cut former President Yoon Suk Yeol's sentence
// from 30 to 23 years in the Pyongyang drone case. Court found he ordered military
// drones over Pyongyang in October 2024 to provoke the North and create a pretext for
// the 3 Dec 2024 martial law declaration. NOT cleared: scheme harmed South Korea's
// military interests. Cut because abuse of power + aiding the enemy count as ONE
// offence, and the drones never triggered the armed clash they were meant to provoke.
// Prosecutors wanted 30 kept, warning of localised clash to all-out war. Co-defendants:
// ex-defence minister Kim Yong-hyun 30 -> 23; intel chief Yeo In-hyung 15 -> 10.
// Conviction stands; other martial-law trials still ongoing.
// Sources: Reuters (Yonhap) 4 Dec 2026; Xinhua 4 Dec 2026; SBS/KBS 4 Dec 2026;
// Aju Press 4 Dec 2026. Verified 5 Dec 2026.
// 9:16 720x1280 30fps, 1940 frames (64.59 s voiceover). Production only — parent releases.
// CUTS = [0, 7.71, 21.93, 29.55, 39.95, 47.07, 56.43, 64.59].
// S1 hook / S2 the drone case / S3 not cleared / S4 why the cut /
// S5 prosecutors / S6 co-defendants / S7 conviction stands + close
// DRAFT — not yet placed in engine/src/videos (repo worktree blocked, see detail file).
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, Calendar, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const judge: Look = { skin: "#e8b98d", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const yoon: Look = { skin: "#d9a06a", body: "#2a2a33", outfit: "suit", tie: "#8a8f9c", hair: "short", hairColor: "#3a3a44", shoe: "#0c0c12" };
const prosecutor: Look = { skin: "#f2c894", body: "#4d1d1d", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const analyst: Look = { skin: "#c98f5f", body: "#2a3a5e", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const kim: Look = { skin: "#e8b98d", body: "#3a2c1c", outfit: "suit", tie: "#2fd46a", hair: "short", hairColor: "#1c1c24", shoe: "#0c0c12" };
const intel: Look = { skin: "#d9a06a", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#4a4a58", shoe: "#0c0c12" };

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
/* a small toon quadcopter drone: body + 4 spinning rotors (spin via t) */
const Drone: React.FC<{ p: V3; t: number }> = ({ p, t }) => {
  const spin = t * 40;
  return (
    <group position={p}>
      <Box p={[0, 0, 0]} s={[0.9, 0.28, 0.9]} color="#2a2a33" line={2} />
      <Ball p={[0, -0.22, 0]} r={0.22} color="#e5233a" ink={0.02} />
      {[[0.55, 0.55], [-0.55, 0.55], [0.55, -0.55], [-0.55, -0.55]].map(([x, z], i) => (
        <group key={i} position={[x, 0.22, z]} rotation={[0, spin, 0]}>
          <Cyl p={[0, 0, 0]} rt={0.34} h={0.05} color="#8a8f9c" line={1} />
          <Box p={[0.3, 0, 0]} s={[0.5, 0.04, 0.08]} color="#c9d4e8" line={0} />
        </group>
      ))}
    </group>
  );
};

/* =================== S1 0 – 7.71  hook: 30 years cut to 23 =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.6, 17.5], look: [0, 3.8, -6], fov: 60 },
  { t: 7.71, pos: [0, 4.4, 15.5], look: [0, 3.8, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 3.66, 4.21, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#1a1426" b="#130e1d" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241430" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={4.0} color="#c9a227" o={0.3} />
    {/* judge's bench */}
    <Box p={[0, 1.1, -6.4]} s={[9.0, 2.2, 1.6]} color="#3a2c1c" line={2} />
    <Person p={[-5.8, 0, -2.4]} h={3.85} look={judge} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.8, 0, -2.4]} h={3.8} look={yoon} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.3 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    <Sign p={[0, 17.4, -12]} s={[12.4, 0.95]} text="SEOUL HIGH COURT — DEC 4" bg="#101828" fg="#ffd36a" size={72} frame="#c9a227" />
    {bK > 0.02 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "30 YEARS → 23 YEARS", s: 68, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.2, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="SEVEN YEARS CUT" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S2 7.71 – 21.93  the drone case: Pyongyang, martial law =================== */
const K2: Key[] = [
  { t: 7.71, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 21.93, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 14.37, 14.92, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 20.32, 20.87, Easing.out(Easing.back(1.7)));
  const fly = clamp(seg(t, 12.21, 16.0));
  const dx = lerp(2.6, -1.8, fly), dy = lerp(3.4, 6.6, fly), dz = -6.2;
  return (<>
    <Cam t={t} keys={K2} impacts={[[14.4, 0.08]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#101c2e" b="#0c1524" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16233a" line={0} />
    {/* stylised peninsula panel: Seoul below, Pyongyang above, dotted flight arc */}
    <CanvasPlane p={[0, 6.4, -8.6]} s={[10.5, 7.0]} px={[900, 600]} frame="#38b6d9" draw={(c, W, H) => {
      c.fillStyle = "#0d2f47"; c.fillRect(0, 0, W, H);
      c.strokeStyle = "rgba(138,232,255,.55)"; c.lineWidth = 4;
      c.beginPath(); c.moveTo(330, 540); c.quadraticCurveTo(300, 380, 380, 260); c.quadraticCurveTo(450, 150, 520, 110); c.quadraticCurveTo(620, 80, 660, 200); c.quadraticCurveTo(690, 320, 600, 430); c.quadraticCurveTo(520, 520, 420, 540); c.quadraticCurveTo(370, 550, 330, 540); c.stroke();
      c.fillStyle = "#e5233a"; c.beginPath(); c.arc(520, 130, 18, 0, 7); c.fill();
      c.fillStyle = "#f5f7fa"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 40px Inter, Arial";
      c.fillText("PYONGYANG", 520, 78);
      c.fillStyle = "#38b6d9"; c.beginPath(); c.arc(420, 470, 18, 0, 7); c.fill();
      c.fillStyle = "#f5f7fa"; c.fillText("SEOUL", 420, 528);
      c.fillStyle = "#ffd36a";
      for (let i = 0; i <= 8; i++) { const u = i / 8; const x = (1 - u) * (1 - u) * 420 + 2 * (1 - u) * u * 640 + u * u * 520; const y = (1 - u) * (1 - u) * 470 + 2 * (1 - u) * u * 260 + u * u * 130; c.beginPath(); c.arc(x, y, 7, 0, 7); c.fill(); }
    }} />
    <Drone p={[dx, dy, dz]} t={t} />
    <Person p={[-5.6, 0, -2.6]} h={3.85} look={analyst} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -2.6]} h={3.8} look={yoon} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 20.32 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "DRONES OVER", s: 68, c: "#8ae8ff" }, { t: "PYONGYANG", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {cK > 0.02 ? <group position={[0, 13.6, -11]} scale={[cK, cK, 1]}><Calendar p={[0, 0, 0]} s={6.4} month="DEC" day="3" mark="2024" markK={1} /></group> : null}
  </>);
};

/* =================== S3 21.93 – 29.55  not cleared: the scheme harmed South Korea =================== */
const K3: Key[] = [
  { t: 21.93, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 29.55, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 22.81, 23.36, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 24.07, 24.62, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[22.9, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    <Box p={[0, 1.1, -6.4]} s={[9.0, 2.2, 1.6]} color="#3a2c1c" line={2} />
    <Person p={[-2.6, 0, -2.6]} h={3.85} look={judge} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[2.6, 0, -2.6]} h={3.8} look={yoon} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.3 }} />
    <Plant p={[8.6, 0, -4.4]} />
    {bK > 0.02 && t < 24.07 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "NOT CLEARED", s: 76, c: "#ff6a7a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="HARMED SOUTH KOREA" color="#c9a227" /></group> : null}
  </>);
};

/* =================== S4 29.55 – 39.95  why the cut: two charges become one =================== */
const K4: Key[] = [
  { t: 29.55, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 39.95, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const merge = clamp(seg(t, 31.5, 34.5));
  const lx = lerp(-3.6, -1.35, merge), rx = lerp(3.6, 1.35, merge);
  const bK = seg(t, 34.83, 35.38, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 37.64, 38.19, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[34.9, 0.08]]} />
    <Lights warm="#d8c9ff" />
    <Floor kind="tile" a="#1d1426" b="#150e1d" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241430" line={0} />
    {/* two charge tiles slide together into one */}
    <CanvasPlane p={[lx, 6.4, -8.6]} s={[2.9, 2.9]} px={[256, 256]} frame="#e5233a" draw={(c, W, H) => {
      c.fillStyle = "#2e1414"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#ff6a7a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 44px Inter, Arial";
      c.fillText("ABUSE OF", W / 2, H / 2 - 30); c.fillText("POWER", W / 2, H / 2 + 30);
    }} />
    <CanvasPlane p={[rx, 6.4, -8.6]} s={[2.9, 2.9]} px={[256, 256]} frame="#e5233a" draw={(c, W, H) => {
      c.fillStyle = "#2e1414"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#ff6a7a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 44px Inter, Arial";
      c.fillText("AIDING THE", W / 2, H / 2 - 30); c.fillText("ENEMY", W / 2, H / 2 + 30);
    }} />
    <Person p={[-5.6, 0, -2.6]} h={3.85} look={analyst} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -2.6]} h={3.8} look={judge} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 37.64 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "ONE OFFENCE,", s: 68, c: "#8affc1" }, { t: "NOT TWO", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.2} text="NO ARMED CLASH" color="#2fd46a" /></group> : null}
  </>);
};

/* =================== S5 39.95 – 47.07  prosecutors wanted 30 kept =================== */
const K5: Key[] = [
  { t: 39.95, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 47.07, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 41.66, 42.21, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 46.36, 46.91, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[41.7, 0.08]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    {/* podium */}
    <Box p={[0, 1.0, -5.2]} s={[3.4, 2.0, 1.4]} color="#3a2c1c" line={2} />
    <Person p={[0, 0, -3.4]} h={3.9} look={prosecutor} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[-5.8, 0, -2.4]} h={3.8} look={yoon} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.3 }} />
    <Person p={[5.8, 0, -2.4]} h={3.85} look={judge} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 46.36 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "PROSECUTORS WANTED", s: 60, c: "#ffd36a" }, { t: "30 YEARS KEPT", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="RISKED ALL-OUT WAR" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S6 47.07 – 56.43  co-defendants cut too =================== */
const K6: Key[] = [
  { t: 47.07, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 56.43, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 49.9, 50.45, Easing.out(Easing.back(1.7)));
  const iK = seg(t, 54.96, 55.51, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[49.9, 0.08]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16233a" line={0} />
    <Person p={[-5.4, 0, -2.4]} h={3.85} look={yoon} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, nerv: 0.3 }} />
    <Person p={[0, 0, -2.8]} h={3.85} look={kim} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Person p={[5.4, 0, -2.4]} h={3.8} look={intel} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 54.96 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "KIM: 30 → 23 YEARS", s: 60, c: "#8ae8ff" }, { t: "DEFENCE MINISTER", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {iK > 0.02 ? <group position={[0, 13.6, -11]} scale={[iK, iK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "INTEL CHIEF: 15 → 10", s: 60, c: "#8ae8ff" }, { t: "YEARS", s: 60, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S7 56.43 – 64.59  conviction stands, trials to come + close =================== */
const K7: Key[] = [
  { t: 56.43, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 64.59, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 57.82, 58.37, Easing.out(Easing.back(1.7)));
  const tK = seg(t, 60.61, 61.16, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 63.18, 63.73, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Person p={[-5.4, 0, -2.4]} h={3.85} look={yoon} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.3 }} />
    <Person p={[5.4, 0, -2.4]} h={3.8} look={judge} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 60.61 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "CONVICTION STANDS", s: 68, c: "#ff6a7a" }]} /></group> : null}
    {tK > 0.02 && t < 63.18 ? <group position={[0, 13.6, -11]} scale={[tK, tK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "OTHER TRIALS", s: 68, c: "#8ae8ff" }, { t: "STILL TO COME", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.0, -9.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 7.71, 21.93, 29.55, 39.95, 47.07, 56.43, 64.59];
export const TdnV45: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#130e1d">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c1524" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1b140c" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#150e1d" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1b140c" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0f1624" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#121c30" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 7.71 ? "rgba(255,200,110,.06)" : t < 21.93 ? "rgba(120,190,255,.06)" : t < 29.55 ? "rgba(255,200,110,.06)" : t < 39.95 ? "rgba(150,90,255,.06)" : t < 47.07 ? "rgba(255,200,110,.06)" : t < 56.43 ? "rgba(120,190,255,.06)" : "rgba(120,170,255,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
