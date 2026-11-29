// TDN v20 — "Trump Meets Putin in Alaska: Ceasefire, or Consequences?":
// A PREVIEW story. Trump and Putin are due to meet in Anchorage on Sunday
// 29 Nov 2026 at 11:30 a.m. local time — their second Alaska summit after the
// August 2025 meeting ended without a deal. Trump wants a ceasefire (per
// Macron, after Friday's virtual summit with France, Germany and Ukraine) and
// warns of "very severe consequences" if Russia refuses to end the war.
// Territory is for Putin and Zelenskyy to decide; Ukraine is not in the room;
// Zelenskyy calls Putin's peace talk "bluffing" and warns Moscow is finishing
// preparations for a massive strike on Ukraine's power grid; Moscow's demands
// are unchanged. Nothing about the meeting is presented as decided — it has
// not happened yet. All quotes attributed.
// Sources: CFR Daily News Brief (28–29 Nov 2026), News One USA, The Tower Post,
// AP (26 Nov 2026), BBC on the August 2025 summit. Verified 29 Nov 2026.
// 9:16 720x1280 30fps, 1963 frames (65.35 s voiceover). Production only — parent releases.
// CUTS = [0, 4.50, 13.37, 32.95, 40.47, 51.42, 58.27, 65.44].
// S1 hook / S2 last time in Alaska / S3 the goal + Europe lines up / S4 the threat /
// S5 Ukraine not in the room + the grid warning / S6 Moscow's price / S7 what happens next
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane, INK } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant, Chair } from "../style/props";
import { Cam, Key, Stars, Lectern, PressCam } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const trump: Look = { skin: "#f2c894", body: "#20304f", outfit: "suit", tie: "#b03a3a", hair: "swept", hairColor: "#c9a86a", shoe: "#14141f" };
const putin: Look = { skin: "#f2c894", body: "#26262f", outfit: "suit", tie: "#31456e", hair: "short", hairColor: "#c9c9d2", shoe: "#14141f" };
const zelenskyy: Look = { skin: "#eec39a", body: "#4a5230", outfit: "hoodie", hair: "short", hairColor: "#3a2c1c", shoe: "#23231f" };
const aide: Look = { skin: "#e8b98d", body: "#37455e", outfit: "suit", tie: "#3f6212", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as TdnV6–TdnV19) ---------- */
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
/* a national flag on a pole, drawn in code */
const Flag: React.FC<{ p: V3; kind: "us" | "ru" | "ua" | "fr" | "de"; s?: number }> = ({ p, kind, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[-1.02, 2.2, 0]} s={[0.16, 4.4, 0.16]} color="#8a8f9c" line={2} />
    <CanvasPlane p={[0, 3.62, 0]} s={[2.0, 1.3]} px={[512, 333]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H);
      if (kind === "us") {
        for (let i = 0; i < 7; i++) { c.fillStyle = i % 2 ? "#ffffff" : "#b31942"; c.fillRect(0, i * H / 7, W, H / 7 + 1); }
        c.fillStyle = "#0a3161"; c.fillRect(0, 0, W * 0.42, H * 4 / 7);
        c.fillStyle = "#ffffff";
        for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(24 + i * 38, 22 + r * 32, 7, 0, 7); c.fill(); }
      } else if (kind === "ru") {
        c.fillStyle = "#ffffff"; c.fillRect(0, 0, W, H / 3);
        c.fillStyle = "#1c3f94"; c.fillRect(0, H / 3, W, H / 3 + 1);
        c.fillStyle = "#d22730"; c.fillRect(0, 2 * H / 3, W, H / 3 + 1);
      } else if (kind === "ua") {
        c.fillStyle = "#2f6fb2"; c.fillRect(0, 0, W, H / 2);
        c.fillStyle = "#f2c41c"; c.fillRect(0, H / 2, W, H / 2 + 1);
      } else if (kind === "fr") {
        c.fillStyle = "#27418f"; c.fillRect(0, 0, W / 3, H);
        c.fillStyle = "#ffffff"; c.fillRect(W / 3, 0, W / 3 + 1, H);
        c.fillStyle = "#d22730"; c.fillRect(2 * W / 3, 0, W / 3 + 1, H);
      } else {
        c.fillStyle = "#15151a"; c.fillRect(0, 0, W, H / 3);
        c.fillStyle = "#d22730"; c.fillRect(0, H / 3, W, H / 3 + 1);
        c.fillStyle = "#f2c41c"; c.fillRect(0, 2 * H / 3, W, H / 3 + 1);
      }
      c.strokeStyle = "rgba(10,10,16,.55)"; c.lineWidth = 6; c.strokeRect(0, 0, W, H);
    }} />
  </group>
);
/* the long summit table */
const SummitTable: React.FC<{ p: V3; w?: number }> = ({ p, w = 11.5 }) => (
  <group position={p}>
    <Box p={[0, 1.12, 0]} s={[w, 0.32, 2.3]} color="#4a3620" line={2} />
    <Box p={[-w / 2 + 0.5, 0.5, 0]} s={[0.35, 1.0, 1.9]} color="#33270f" line={2} />
    <Box p={[w / 2 - 0.5, 0.5, 0]} s={[0.35, 1.0, 1.9]} color="#33270f" line={2} />
    {[-3.6, 0, 3.6].map((x, i) => (
      <group key={i} position={[x, 1.28, -0.5]}>
        <Box p={[0, 0.28, 0]} s={[0.09, 0.55, 0.09]} color="#23232e" line={1} rot={[0.5, 0, 0]} />
        <Ball p={[0, 0.6, 0.14]} r={0.11} color="#23232e" ink={0.02} />
      </group>
    ))}
    <Box p={[0, 1.31, 0.55]} s={[3.2, 0.05, 0.8]} color="#f5f7fa" line={1} />
  </group>
);
/* snowy mountain backdrop plane */
const Peaks: React.FC<{ p: V3; w?: number }> = ({ p, w = 46 }) => (
  <CanvasPlane p={p} s={[w, w * 0.42]} px={[1024, 430]} draw={(c, W, H) => {
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#7d94c4"); g.addColorStop(0.55, "#c8a37e"); g.addColorStop(1, "#e8d9b8");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    const ridge = (base: number, amp: number, col: string, seed: number) => {
      c.fillStyle = col; c.beginPath(); c.moveTo(0, H);
      for (let x = 0; x <= W; x += 32) { const y = base - Math.abs(Math.sin(x * 0.011 + seed) * amp + Math.sin(x * 0.031 + seed * 2) * amp * 0.4); c.lineTo(x, y); }
      c.lineTo(W, H); c.closePath(); c.fill();
    };
    ridge(H * 0.62, 90, "#8fa3c8", 1.7);
    ridge(H * 0.78, 120, "#dfe8f2", 4.2);
    c.fillStyle = "#ffffff";
    for (let i = 0; i < 9; i++) { const x = 60 + rnd(i * 7) * (W - 120), y = H * 0.3 + rnd(i * 13) * H * 0.3; c.beginPath(); c.moveTo(x, y - 26); c.lineTo(x + 20, y + 8); c.lineTo(x - 20, y + 8); c.closePath(); c.fill(); }
  }} />
);
/* an electricity pylon */
const Pylon: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[-0.85, 2.2, 0]} s={[0.18, 4.4, 0.18]} color="#2c3542" line={1} rot={[0, 0, 0.18]} />
    <Box p={[0.85, 2.2, 0]} s={[0.18, 4.4, 0.18]} color="#2c3542" line={1} rot={[0, 0, -0.18]} />
    <Box p={[0, 4.35, 0]} s={[3.1, 0.2, 0.2]} color="#2c3542" line={1} />
    <Box p={[0, 3.55, 0]} s={[2.5, 0.18, 0.18]} color="#2c3542" line={1} />
    <Box p={[0, 2.8, 0]} s={[1.7, 0.15, 0.15]} color="#2c3542" line={1} />
  </group>
);

/* =================== S1 0 – 4.50  hook: two presidents, one room, one ultimatum =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 19.5], look: [0, 5.2, -8], fov: 60 },
  { t: 4.50, pos: [0, 4.2, 16.8], look: [0, 5.2, -8], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.3, 0.85, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 2.45, 2.9, Easing.out(Easing.back(2.2)));
  const wL = clamp(seg(t, 0.2, 1.9)), wR = clamp(seg(t, 0.2, 1.9));
  return (<>
    <Cam t={t} keys={K1} impacts={[[2.5, 0.08]]} />
    <Lights warm="#ffd9a8" />
    <Peaks p={[0, 9.5, -30]} w={64} />
    <Floor kind="tile" a="#dfe9f2" b="#c9d8e6" unit={2.6} w={64} d={56} />
    {/* the summit hall */}
    <group position={[0, 0, -13]}>
      <Box p={[0, 3.4, 0]} s={[13, 6.8, 2.2]} color="#5d4433" line={2} />
      <Box p={[0, 7.15, 0]} s={[14.6, 0.7, 3.2]} color="#3d2c1e" line={2} />
      <Box p={[0, 3.2, 1.25]} s={[8.6, 4.6, 0.15]} color="#bcd6ea" line={1} />
      <Box p={[0, 0.75, 1.3]} s={[2.6, 1.5, 0.2]} color="#2b1d12" line={2} />
      <Flag p={[-5.2, 0, 1.6]} kind="us" s={0.95} />
      <Flag p={[5.2, 0, 1.6]} kind="ru" s={0.95} />
    </group>
    {/* the two leaders walk in from opposite sides and meet in the middle */}
    <group position={[lerp(-8.6, -1.7, Easing.inOut(Easing.cubic)(wL)), 0, -8.6]}>
      <Person p={[0, 0, 0]} h={3.9} look={trump} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5, walk: wL > 0 && wL < 1 ? t * 5.6 : 0, speed: 1.35 }} />
    </group>
    <group position={[lerp(8.6, 1.7, Easing.inOut(Easing.cubic)(wR)), 0, -8.6]}>
      <Person p={[0, 0, 0]} h={3.85} look={putin} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5, walk: wR > 0 && wR < 1 ? -t * 5.6 : 0, speed: 1.35 }} />
    </group>
    <Sign p={[0, 17.4, -12]} s={[11.6, 0.95]} text="ANCHORAGE, ALASKA — TODAY" bg="#101828" fg="#8ae8ff" size={92} frame="#38b6d9" />
    {bK > 0.02 ? <group position={[0, 12.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={11.4} bg="#0d1b2e" frame="#38b6d9" lines={[{ t: "TWO PRESIDENTS", s: 96, c: "#8ae8ff" }, { t: "ONE ROOM", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 8.2, -10.4]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={8.8} text="ONE ULTIMATUM" /></group> : null}
  </>);
};

/* =================== S2 4.50 – 13.37  last time: August 2025 ended with nothing =================== */
const K2: Key[] = [
  { t: 4.50, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 13.37, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const calK = seg(t, 9.7, 10.25, Easing.out(Easing.back(1.7)));
  const outK = clamp(seg(t, 11.5, 13.3));
  const dK = seg(t, 11.55, 12.0, Easing.out(Easing.back(2.2)));
  const cK = seg(t, 12.45, 13.0, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[11.6, 0.09]]} />
    <Lights warm="#cfd8ea" />
    <Floor kind="carpet" a="#27334d" b="#202b42" unit={2} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#31405e" line={0} />
    <Flag p={[-8.6, 0, -9.6]} kind="us" s={1.15} />
    <Flag p={[8.6, 0, -9.6]} kind="ru" s={1.15} />
    <SummitTable p={[0, 0, -6.4]} />
    {/* the two leaders rise and walk out in opposite directions */}
    <group position={[lerp(-2.6, -8.8, Easing.inOut(Easing.cubic)(outK)), 0, lerp(-4.4, -3.0, outK)]}>
      <Person p={[0, 0, 0]} h={3.9} look={trump} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, walk: outK > 0 && outK < 1 ? -t * 5.6 : 0, speed: 1.35 }} />
    </group>
    <group position={[lerp(2.6, 8.8, Easing.inOut(Easing.cubic)(outK)), 0, lerp(-4.4, -3.0, outK)]}>
      <Person p={[0, 0, 0]} h={3.85} look={putin} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5, walk: outK > 0 && outK < 1 ? t * 5.6 : 0, speed: 1.35 }} />
    </group>
    <Plant p={[-9.4, 0, -3.6]} />
    <Plant p={[9.4, 0, -3.6]} />
    {calK > 0.02 ? <group position={[0, 13.2, -10.2]} scale={[calK, calK, 1]}><Board p={[0, 0, 0]} w={9.6} lines={[{ t: "AUGUST 2025", s: 92, c: "#ffd36a" }, { t: "THE FIRST SUMMIT", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {dK > 0.02 ? <group position={[-3.4, 8.8, -9.6]} scale={[dK, dK, 1]}><Stamp p={[0, 0, 0]} w={7.2} text="NO DEAL" /></group> : null}
    {cK > 0.02 ? <group position={[3.6, 8.6, -9.8]} scale={[cK, cK, 1]}><Sign p={[0, 0, 0]} s={[8.2, 0.95]} text="NO CEASEFIRE" bg="#2a0f14" fg="#ff9a8a" size={100} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S3 13.37 – 32.95  the goal, and Europe lines up behind it =================== */
const K3: Key[] = [
  { t: 13.37, pos: [0, 4.5, 17.6], look: [0, 4.5, -6], fov: 60 },
  { t: 32.95, pos: [0, 4.3, 15.4], look: [0, 4.5, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const gK = seg(t, 14.05, 14.6, Easing.out(Easing.back(1.7)));
  const callK = seg(t, 15.6, 16.15, Easing.out(Easing.back(1.7)));
  const frK = seg(t, 17.62, 18.05, Easing.out(Easing.back(1.7)));
  const deK = seg(t, 18.24, 18.67, Easing.out(Easing.back(1.7)));
  const uaK = seg(t, 18.81, 19.24, Easing.out(Easing.back(1.7)));
  const lK = seg(t, 27.5, 28.05, Easing.out(Easing.back(1.7)));
  const flagTile = (x: number, k: number, kind: "fr" | "de" | "ua", name: string) => k > 0.02 ? (
    <group key={name} position={[x, 9.15, -9.8]} scale={[k, k, 1]}>
      <CanvasPlane p={[0, 0, 0]} s={[2.55, 3.0]} px={[420, 494]} frame="#39496b" draw={(c, W, H) => {
        c.fillStyle = "#16283f"; c.fillRect(0, 0, W, H);
        const fw = W - 56, fh = 190, fx = 28, fy = 30;
        if (kind === "fr") {
          c.fillStyle = "#27418f"; c.fillRect(fx, fy, fw / 3, fh);
          c.fillStyle = "#ffffff"; c.fillRect(fx + fw / 3, fy, fw / 3 + 1, fh);
          c.fillStyle = "#d22730"; c.fillRect(fx + 2 * fw / 3, fy, fw / 3 + 1, fh);
        } else if (kind === "de") {
          c.fillStyle = "#15151a"; c.fillRect(fx, fy, fw, fh / 3);
          c.fillStyle = "#d22730"; c.fillRect(fx, fy + fh / 3, fw, fh / 3 + 1);
          c.fillStyle = "#f2c41c"; c.fillRect(fx, fy + 2 * fh / 3, fw, fh / 3 + 1);
        } else {
          c.fillStyle = "#2f6fb2"; c.fillRect(fx, fy, fw, fh / 2);
          c.fillStyle = "#f2c41c"; c.fillRect(fx, fy + fh / 2, fw, fh / 2 + 1);
        }
        c.strokeStyle = "rgba(240,246,255,.5)"; c.lineWidth = 5; c.strokeRect(fx, fy, fw, fh);
        c.fillStyle = "#f5f7fa"; c.font = "900 56px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle";
        c.fillText(name, W / 2, 300);
        c.fillStyle = "#8affc1"; c.beginPath(); c.arc(W / 2 - 62, 392, 13, 0, 7); c.fill();
        c.fillStyle = "#cfe3d8"; c.font = "900 40px Inter, Arial"; c.textAlign = "left"; c.fillText("ON THE CALL", W / 2 - 38, 394);
      }} />
    </group>
  ) : null;
  return (<>
    <Cam t={t} keys={K3} />
    <Lights warm="#ffe9c4" />
    <Floor kind="carpet" a="#1d2a44" b="#182338" unit={2} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    <SummitTable p={[0, 0, -7.2]} w={9.5} />
    {/* Trump at the table, laying out the goal */}
    <Person p={[-3.4, 0, -5.4]} h={3.9} look={trump} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.85, 0.6], lookX: 0.45 }} />
    <Person p={[4.3, 0, -8.6]} h={3.8} look={aide} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
    {/* the Friday call screen */}
    {callK > 0.02 ? <CanvasPlane p={[4.6, 9.5, -10.1]} s={[8.8, 4.7]} px={[1024, 547]} frame="#38b6d9" draw={(c, W, H) => {
      c.fillStyle = "#0a1a2e"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#8ae8ff"; c.font = "900 64px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText("FRIDAY — THE CALL", W / 2, 58);
    }} /> : null}
    {flagTile(2.05, frK, "fr", "FRANCE")}
    {flagTile(4.65, deK, "de", "GERMANY")}
    {flagTile(7.25, uaK, "ua", "UKRAINE")}
    {/* one top board, three phases: the goal -> the guarantees -> who decides the land */}
    {gK > 0.02 ? <group position={[-1.4, 13.7, -10.5]} scale={[gK, gK, 1]}><Board p={[0, 0, 0]} w={11.8}
      bg={t < 21.6 ? "#0d2f1a" : t < 28.8 ? "#101828" : "#0d2f47"} frame={t < 21.6 ? "#2fd46a" : t < 28.8 ? "#c9a227" : "#38b6d9"}
      lines={t < 21.6
        ? [{ t: "THE GOAL:", s: 62, c: "#8affc1" }, { t: "A CEASEFIRE", s: 92, c: "#f5f7fa" }]
        : t < 28.8
          ? [{ t: "SECURITY GUARANTEES", s: 68, c: "#ffd36a" }, { t: "US + EUROPE — JOINTLY", s: 62, c: "#f5f7fa" }]
          : [{ t: "THE LAND?", s: 62, c: "#8ae8ff" }, { t: "PUTIN + ZELENSKYY DECIDE", s: 58, c: "#f5f7fa" }]} /></group> : null}
    {lK > 0.02 ? <group position={[-2.6, 6.9, -6.2]} scale={[lK, lK, 1]}><Sign p={[0, 0, 0]} s={[9.6, 0.95]} text="LAND: NOT NEGOTIATED HERE" bg="#2a0f14" fg="#ff9a8a" size={88} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S4 32.95 – 40.47  the threat =================== */
const K4: Key[] = [
  { t: 32.95, pos: [0, 4.4, 16.6], look: [0, 4.6, -6], fov: 60 },
  { t: 40.47, pos: [0, 4.3, 14.6], look: [0, 4.6, -6], fov: 56 },
];
const S4 = ({ t, f }: Ctx) => {
  const nK = seg(t, 34.8, 35.35, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 38.55, 39.1, Easing.out(Easing.back(2.0)));
  const aK = seg(t, 39.2, 39.7, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[38.6, 0.1]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#2b1d24" b="#21161c" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3d2430" line={0} />
    <Flag p={[-7.8, 0, -9.8]} kind="us" s={1.2} />
    <Flag p={[7.8, 0, -9.8]} kind="us" s={1.2} />
    {/* Trump at the lectern, finger up */}
    <Lectern p={[0, 0, -5.8]} h={1.7} color="#2a2438" label="US" />
    <Person p={[0, 0, -6.9]} h={3.95} look={trump} f={f} pose={{ mood: "angry", arms: "point", armK: 0.9, armR: [0.7, 1.0], lookX: 0 }} />
    {/* the press pack in front */}
    <PressCam p={[-4.4, 1.1, -1.6]} s={1.15} />
    <PressCam p={[4.4, 1.1, -1.6]} s={1.15} />
    <PressCam p={[0, 0.9, -0.6]} s={1.0} />
    {nK > 0.02 ? <group position={[0, 8.3, -9.9]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={9.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "IF RUSSIA", s: 72, c: "#ff9a8a" }, { t: "SAYS NO…", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {qK > 0.02 ? <group position={[0, 12.9, -10.5]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "“VERY SEVERE", s: 88, c: "#ff9a8a" }, { t: "CONSEQUENCES”", s: 88, c: "#f5f7fa" }]} /></group> : null}
    {aK > 0.02 ? <group position={[0, 10.15, -10.3]} scale={[aK, aK, 1]}><Sign p={[0, 0, 0]} s={[7.6, 0.9]} text="— TRUMP'S WARNING" bg="#101828" fg="#ffd36a" size={96} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S5 40.47 – 51.42  Ukraine is not in the room + the grid warning =================== */
const K5: Key[] = [
  { t: 40.47, pos: [-1.2, 4.4, 17.4], look: [-1, 4.4, -6], fov: 60 },
  { t: 46.8, pos: [-0.6, 4.3, 16.4], look: [0, 4.4, -6], fov: 58 },
  { t: 51.42, pos: [1.4, 4.3, 15.8], look: [1.8, 4.6, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const rK = seg(t, 40.7, 41.25, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 42.7, 43.25, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 44.4, 44.95, Easing.out(Easing.back(1.7)));
  const wK = seg(t, 47.3, 47.85, Easing.out(Easing.back(1.7)));
  const warn = t > 47.2;
  return (<>
    <Cam t={t} keys={K5} impacts={[[47.3, 0.09]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="carpet" a="#232f47" b="#1c2639" unit={2} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2c3a58" line={0} />
    <SummitTable p={[-1.6, 0, -6.6]} w={10} />
    {/* two chairs taken, the middle chair pointedly EMPTY under Ukraine's flag */}
    <Chair p={[-5.2, 0, -8.3]} color="#3b4a8a" />
    <Chair p={[2.0, 0, -8.3]} color="#3b4a8a" />
    <group position={[-1.6, 0, -8.3]}>
      <Chair p={[0, 0, 0]} color="#8a6a1d" />
      <Glow p={[0, 2.6, 0.4]} r={1.9} color="#ffd36a" o={0.35} />
    </group>
    <Flag p={[-1.6, 0, -9.9]} kind="ua" s={1.15} />
    <Flag p={[-8.8, 0, -9.7]} kind="us" s={1.05} />
    <Flag p={[5.6, 0, -9.7]} kind="ru" s={1.05} />
    {/* Zelenskyy, outside in the cold with the pylons behind him */}
    <Person p={[-6.6, 0, -3.4]} h={3.8} look={zelenskyy} f={f} pose={{ mood: "angry", arms: "down", lookX: 0.55, nerv: 0.3 }} />
    <Pylon p={[6.9, 0, -8.8]} s={1.25} />
    <Pylon p={[10.6, 0, -10.5]} s={1.5} />
    <Ball p={[6.9, 5.6, -8.6]} r={0.34} color={warn ? "#ff4a3c" : "#3a4353"} ink={0.02} />
    <Glow p={[6.9, 5.6, -8.2]} r={2.4} color="#ff4a3c" o={warn ? 0.5 + 0.25 * Math.sin(t * 6) : 0} />
    {rK > 0.02 ? <group position={[-1.6, 13.1, -10.4]} scale={[rK, rK, 1]}><Board p={[0, 0, 0]} w={11.2} lines={[{ t: "UKRAINE:", s: 66, c: "#8ae8ff" }, { t: "NOT IN THE ROOM", s: 76, c: "#ffd36a" }]} /></group> : null}
    {bK > 0.02 ? <group position={[-4.2, 8.3, -4.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={7.6} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "“BLUFFING”", s: 84, c: "#8affc1" }, { t: "— ZELENSKYY", s: 54, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[2.8, 10.6, -10]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={9.6} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "HE DEMANDS A SEAT", s: 62, c: "#8affc1" }, { t: "AT THE TABLE", s: 62, c: "#f5f7fa" }]} /></group> : null}
    {wK > 0.02 ? <group position={[4.4, 13.2, -10.6]} scale={[wK, wK, 1]}><Board p={[0, 0, 0]} w={11.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "A MASSIVE STRIKE ON", s: 64, c: "#ff9a8a" }, { t: "THE POWER GRID — PREPARING", s: 52, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 51.42 – 58.27  Moscow's price: unchanged =================== */
const K6: Key[] = [
  { t: 51.42, pos: [0, 4.5, 17.2], look: [0, 4.6, -6], fov: 60 },
  { t: 58.27, pos: [0, 4.3, 15.4], look: [0, 4.6, -6], fov: 57 },
];
const S6 = ({ t, f }: Ctx) => {
  const dK = seg(t, 51.8, 52.35, Easing.out(Easing.back(1.7)));
  const lK = seg(t, 53.4, 53.95, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 56.35, 56.8, Easing.out(Easing.back(2.2)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[56.4, 0.09]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="carpet" a="#1a2438" b="#141c2c" unit={2} w={56} d={46} />
    <Box p={[0, 5.9, -10.6]} s={[27, 11.8, 0.4]} color="#232f47" line={0} />
    {/* the map of Ukraine: the east shaded where Russia partly holds */}
    <CanvasPlane p={[1.8, 7.3, -10.2]} s={[13.6, 8.5]} px={[1024, 640]} frame="#39496b" draw={(c, W, H) => {
      c.fillStyle = "#0d1830"; c.fillRect(0, 0, W, H);
      const ukr: [number, number][] = [[120, 190], [300, 140], [520, 118], [760, 128], [905, 185], [945, 300], [862, 420], [700, 468], [622, 545], [655, 462], [420, 482], [238, 432], [108, 332]];
      const path = () => { c.beginPath(); ukr.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); };
      path(); c.fillStyle = "#2f6fb2"; c.fill();
      c.save(); path(); c.clip();
      const g = c.createLinearGradient(0, 330, 0, 640); g.addColorStop(0, "rgba(47,111,178,0)"); g.addColorStop(1, "#f2c41c");
      c.fillStyle = g; c.fillRect(0, 330, W, 310);
      c.fillStyle = "rgba(210,39,48,.78)"; c.fillRect(648, 100, 330, 420);
      c.strokeStyle = "rgba(255,120,110,.9)"; c.lineWidth = 5;
      for (let x = 664; x < 970; x += 34) { c.beginPath(); c.moveTo(x, 500); c.lineTo(x + 130, 130); c.stroke(); }
      c.restore();
      path(); c.strokeStyle = "#e8eef8"; c.lineWidth = 7; c.stroke();
      c.fillStyle = "#f5f7fa"; c.font = "900 58px Inter, Arial"; c.textAlign = "left"; c.textBaseline = "middle";
      c.fillText("UKRAINE", 52, 52);
      c.fillStyle = "#ffb3ab"; c.font = "900 40px Inter, Arial"; c.textAlign = "right";
      c.fillText("PARTLY HELD", W - 40, 84);
      c.fillStyle = "#ffd36a"; c.beginPath(); c.arc(468, 268, 13, 0, 7); c.fill();
      c.font = "900 34px Inter, Arial"; c.textAlign = "left"; c.fillText("KYIV", 492, 268);
    }} />
    {/* Putin at the map, arm raised to the shaded east */}
    <Person p={[-6.6, 0, -5.6]} h={3.85} look={putin} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.8], lookX: 0.55 }} />
    <Plant p={[8.9, 0, -4.2]} />
    {dK > 0.02 ? <group position={[0, 14.6, -10.6]} scale={[dK, dK, 1]}><Board p={[0, 0, 0]} w={11.8} lines={[{ t: "MOSCOW'S DEMANDS:", s: 70, c: "#ff9a8a" }, { t: "UNCHANGED", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {lK > 0.02 ? <group position={[-2.8, 11.3, -10.2]} scale={[lK, lK, 1]}><Sign p={[0, 0, 0]} s={[10.4, 0.95]} text="ALL THE LAND IT PARTLY HOLDS" bg="#101828" fg="#ffd36a" size={82} frame="#c9a227" /></group> : null}
    {nK > 0.02 ? <group position={[3.4, 4.6, -7.6]} scale={[nK, nK, 1]}><Stamp p={[0, 0, 0]} w={7.8} text="NO NATO — EVER" /></group> : null}
  </>);
};

/* =================== S7 58.27 – 65.44  what happens next =================== */
const K7: Key[] = [
  { t: 58.27, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 65.44, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 58.6, 59.15, Easing.out(Easing.back(1.7)));
  const chK = clamp(seg(t, 60.6, 61.4));
  const qK = seg(t, 62.05, 62.6, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 64.3, 64.8, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 15, -28]} s={[50, 16]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <SummitTable p={[0, 0, -7.4]} w={10.5} />
    <Flag p={[-7.6, 0, -9.8]} kind="us" s={1.1} />
    <Flag p={[7.6, 0, -9.8]} kind="ru" s={1.1} />
    {/* Trump steps to the microphones to brief the allies */}
    <Person p={[-3.2, 0, -5.2]} h={3.9} look={trump} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.4 }} />
    <PressCam p={[5.4, 1.1, -3.4]} s={1.1} />
    <PressCam p={[-6.2, 1.0, -3.0]} s={1.0} />
    {/* a third chair slides in beside the table */}
    <group position={[lerp(10.8, 5.9, Easing.inOut(Easing.cubic)(chK)), 0, -6.9]}>
      <Chair p={[0, 0, 0]} color="#8a6a1d" />
      <Flag p={[0.4, 0, -0.9]} kind="ua" s={0.72} />
    </group>
    {bK > 0.02 ? <group position={[0, 13.2, -10.5]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "AFTER THE TALKS:", s: 60, c: "#8ae8ff" }, { t: "TRUMP BRIEFS UKRAINE + ALLIES", s: 52, c: "#f5f7fa" }]} /></group> : null}
    {chK > 0.5 ? <group position={[5.4, 8.9, -8.6]} scale={[seg(t, 60.95, 61.45, Easing.out(Easing.back(1.7))), seg(t, 60.95, 61.45, Easing.out(Easing.back(1.7))), 1]}><Sign p={[0, 0, 0]} s={[9.2, 0.9]} text="A THREE-WAY TABLE NEXT?" bg="#0d2f1a" fg="#8affc1" size={88} frame="#2fd46a" /></group> : null}
    {qK > 0.02 ? <group position={[0, 11.3, -10.6]} scale={[qK, qK, 1]}><Sign p={[0, 0, 0]} s={[13.0, 1.0]} text="CEASEFIRE — OR CONSEQUENCES?" bg="#101828" fg="#ffd36a" size={74} frame="#c9a227" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.9, -10.4]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 4.50, 13.37, 32.95, 40.47, 51.42, 58.27, 65.44];
export const TdnV20: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#2c3a58">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#141f36" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#101c30">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d1016" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0d1626">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1220">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0c1626" trans="whip">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 4.50 ? "rgba(120,190,255,.06)" : t < 13.37 ? "rgba(150,170,220,.05)" : t < 32.95 ? "rgba(255,200,110,.06)" : t < 40.47 ? "rgba(255,90,80,.07)" : t < 51.42 ? "rgba(120,190,255,.06)" : t < 58.27 ? "rgba(255,120,100,.05)" : "rgba(120,190,255,.06)"} />
      {/* S3 attribution chip: the ceasefire goal + guarantees are Macron's account */}
      {t > 20.5 && t < 26 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 190, textAlign: "center" }}>
          <span style={{ display: "inline-block", background: "rgba(10,16,30,.88)", color: "#ffd36a", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 50, padding: "16px 30px", borderRadius: 18 }}>
            PER MACRON · AFTER FRIDAY'S CALL
          </span>
        </div>
      ) : null}
      <Captions />
    </AbsoluteFill>
  );
};
