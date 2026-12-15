// TDN #87 — "80 Agencies — NASA Reportedly Hacked by AI"
// SHORT 10:00 batch 16 Dec 2026. YouTube + Instagram.
// Reuters Dec 14 + Cybernews/Infrawatch Dec 15 2026. Alleged framing kept.
// Hook-first, payoff near end. 720x1280 30fps, 2145 frames.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#06121f", frame = "#e23b3b" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#eaf7ff"; c.font = `900 ${s}px Inter, Arial`; const tw = c.measureText(l.t).width; const fs = tw > W - 56 ? Math.floor(s * (W - 56) / tw) : s; c.font = `900 ${fs}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ t, at, until, frame, lines }: { t: number; at: number; until: number; frame: string; lines: { t: string; s?: number; c?: string }[] }) => {
  const k = at <= 0 ? 1 : seg(t, at, at + 0.55, Easing.out(Easing.back(1.7)));
  return k > 0.02 && t < until ? <group position={[0, 12.4, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} frame={frame} lines={lines} /></group> : null;
};
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.9, 11.4], look: [0, 5.0, -6], fov: 60 }, { t: b, pos: [0, 4.7, 10.3], look: [0, 5.0, -6], fov: 58 }];

const hacker: Look = { skin: "#d9a878", body: "#1b2a3a", outfit: "hoodie", shirt: "#1b2a3a", hair: "short", hairColor: "#100a06", shoe: "#111111" };
const defender: Look = { skin: "#f0c8a0", body: "#2a6fd9", outfit: "shirt", shirt: "#2a6fd9", hair: "bob", hairColor: "#1b1b2a", shoe: "#ffffff" };
const official: Look = { skin: "#fbe3c8", body: "#3a3f4a", outfit: "suit", shirt: "#e8e8e8", hair: "grey", hairColor: "#9a9a9a", shoe: "#111111" };

const ServerRoom = ({ t, alert = false }: { t: number; alert?: boolean }) => (<>
  <Lights warm="#cfe8ff" />
  <Box p={[0, 7.5, -15]} s={[34, 15, 0.4]} color="#06121f" line={0} />
  {Array.from({ length: 40 }, (_, i) => <Ball key={i} p={[-14 + (i * 37 % 28), 9 + (i * 13 % 5), -14.6]} r={0.09} color="#bfe3ff" />)}
  {/* server racks */}
  {[-8.6, -5.6, 5.6, 8.6].map((x, r) => <group key={x} position={[x, 0, -11]}>
    <Box p={[0, 4.2, 0]} s={[2.5, 8.4, 1.4]} color="#12283d" line={1} />
    {Array.from({ length: 7 }, (_, i) => <group key={i}>
      <Box p={[0, 1.1 + i * 1.05, 0.75]} s={[2.1, 0.78, 0.08]} color="#0a1a2c" line={0} />
      {[-0.7, -0.25, 0.2, 0.65].map((lx, j) => {
        const on = Math.sin(t * 4 + r * 3 + i * 1.7 + j * 2.3) > -0.2;
        return <Ball key={j} p={[lx, 1.1 + i * 1.05, 0.84]} r={0.11} color={alert && j === 0 ? "#ff4444" : on ? "#39e07a" : "#175c34"} />;
      })}
    </group>)}
  </group>)}
  {/* rocket */}
  <group position={[0, 0, -12.6]}>
    <Cyl p={[0, 5.6, 0]} rt={0.85} rb={1.05} h={6.4} color="#eef3f8" line={1} />
    <Cyl p={[0, 9.5, 0]} rt={0.05} rb={0.85} h={1.6} color="#e23b3b" line={1} />
    <Ball p={[0, 7.2, 0.95]} r={0.42} color="#38b6d9" />
    {[-1.35, 1.35].map((x) => <Box key={x} p={[x, 3.1, 0]} s={[0.28, 2.6, 0.9]} color="#e23b3b" line={1} />)}
    <Ball p={[0, 2.15 + Math.abs(Math.sin(t * 5)) * 0.25, 0]} r={0.55} color="#ffb03a" />
  </group>
  <Sign p={[0, 10.6, -12.4]} s={[7.4, 0.95]} text="NASA" bg="#06121f" fg="#8ae8ff" size={150} frame="#2a6fd9" />
  <Floor kind="tile" a="#10283f" b="#0b1e31" unit={2.4} w={60} d={48} />
  <Box p={[0, 0.06, -3.4]} s={[13.5, 0.1, 0.22]} color={alert ? "#ff4444" : "#38b6d9"} line={0} />
</>);

const Laptop = ({ t, x = 0, c = "#39e07a" }: { t: number; x?: number; c?: string }) => (
  <group position={[x, 0, -5.2]}>
    <Box p={[0, 1.5, 0]} s={[2.6, 0.18, 1.7]} color="#222831" line={1} />
    <Box p={[0, 2.6, -0.8]} s={[2.6, 2.1, 0.16]} color="#141a22" line={1} />
    <Box p={[0, 2.6, -0.7]} s={[2.3, 1.8, 0.06]} color="#06121f" line={0} />
    {Array.from({ length: 5 }, (_, i) => <Box key={i} p={[-0.5 + Math.sin(t * 3 + i) * 0.25, 3.25 - i * 0.32, -0.64]} s={[1.1 - i * 0.12, 0.13, 0.05]} color={c} line={0} />)}
    <Box p={[0, 0.75, 0]} s={[0.5, 1.5, 0.5]} color="#2c3542" line={1} />
  </group>
);

const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 4.71)} /><ServerRoom t={t} alert /><Laptop t={t} x={3.1} c="#ff6a6a" />
  <Person p={[-2.2, 0, -4.4]} h={5.4} look={hacker} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.6 }} />
  <B t={t} at={0} until={2.8} frame="#e23b3b" lines={[{ t: "80 AGENCIES", s: 150, c: "#ff6a6a" }, { t: "NASA HACKED BY AI?", s: 96, c: "#ffffff" }]} />
  <B t={t} at={2.9} until={4.64} frame="#ffd36a" lines={[{ t: "AND THE HACKERS", s: 92, c: "#ffffff" }, { t: "EXPOSED THEMSELVES", s: 84, c: "#ffd36a" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(4.71, 14.2)} /><ServerRoom t={t} /><Laptop t={t} x={-3.2} />
  <Person p={[2.4, 0, -4.4]} h={5.4} look={defender} f={f} pose={{ mood: "shock", arms: "point", lookX: -0.6 }} />
  <B t={t} at={4.81} until={7.8} frame="#38b6d9" lines={[{ t: "REUTERS REVIEWED", s: 88, c: "#8ae8ff" }, { t: "DATA LEFT ONLINE", s: 96, c: "#ffffff" }]} />
  <B t={t} at={7.9} until={11.0} frame="#e23b3b" lines={[{ t: "NASA - ENERGY DEPT", s: 82, c: "#ffffff" }, { t: "PATENT OFFICE", s: 100, c: "#ff6a6a" }]} />
  <B t={t} at={11.1} until={14.13} frame="#ffd36a" lines={[{ t: "NEARLY 80 OTHER", s: 96, c: "#ffd36a" }, { t: "GOVERNMENT BODIES", s: 80, c: "#ffffff" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(14.2, 22.11)} /><ServerRoom t={t} alert />
  <Person p={[-2.8, 0, -4.6]} h={5.2} look={official} f={f} pose={{ mood: "worry", arms: "head", lookX: 0.7 }} />
  <Person p={[3.0, 0, -4.4]} h={5.4} look={hacker} f={f} pose={{ mood: "grin", arms: "point", lookX: -0.6 }} />
  <B t={t} at={14.3} until={18.0} frame="#38b6d9" lines={[{ t: "FEDERAL COURTS", s: 96, c: "#ffffff" }, { t: "NATIONAL PARK SERVICE", s: 66, c: "#8ae8ff" }]} />
  <B t={t} at={18.1} until={22.04} frame="#e23b3b" lines={[{ t: "OAK RIDGE LAB", s: 104, c: "#ff6a6a" }, { t: "NEVADA TEST SITE", s: 88, c: "#ffffff" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(22.11, 33.43)} /><ServerRoom t={t} alert /><Laptop t={t} x={3.2} c="#ff6a6a" />
  <Person p={[-2.4, 0, -4.4]} h={5.4} look={defender} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.6 }} />
  <B t={t} at={22.21} until={26.8} frame="#ffd36a" lines={[{ t: "HOW DID THEY GET IN?", s: 76, c: "#ffffff" }, { t: "NemesIIS FLAW", s: 110, c: "#ffd36a" }]} />
  <B t={t} at={26.9} until={30.6} frame="#38b6d9" lines={[{ t: "CRITICAL FLAW IN", s: 80, c: "#ffffff" }, { t: "MICROSOFT IIS SERVERS", s: 68, c: "#8ae8ff" }]} />
  <B t={t} at={30.7} until={33.36} frame="#e23b3b" lines={[{ t: "1 DAY AFTER THE PATCH", s: 72, c: "#ff6a6a" }, { t: "DECEMBER 8", s: 110, c: "#ffffff" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(33.43, 44.3)} /><ServerRoom t={t} alert /><Laptop t={t} x={-3.2} c="#ff6a6a" />
  <Person p={[2.4, 0, -4.4]} h={5.4} look={hacker} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.6 }} />
  <B t={t} at={33.53} until={38.6} frame="#e23b3b" lines={[{ t: "81 SERVERS", s: 140, c: "#ff6a6a" }, { t: "BACKDOORS PLANTED", s: 80, c: "#ffffff" }]} />
  <B t={t} at={38.7} until={41.6} frame="#ffd36a" lines={[{ t: "UNDER 13 HOURS", s: 104, c: "#ffd36a" }, { t: "ONE OPERATOR", s: 84, c: "#ffffff" }]} />
  <B t={t} at={41.7} until={44.23} frame="#38b6d9" lines={[{ t: "REPORTEDLY USING", s: 80, c: "#ffffff" }, { t: "ARTEX AI FRAMEWORK", s: 76, c: "#8ae8ff" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(44.3, 54.38)} /><ServerRoom t={t} />
  <Person p={[-2.8, 0, -4.6]} h={5.2} look={official} f={f} pose={{ mood: "deadpan", arms: "shrug", lookX: 0.7 }} />
  <Person p={[3.0, 0, -4.4]} h={5.4} look={defender} f={f} pose={{ mood: "worry", arms: "point", lookX: -0.6 }} />
  <B t={t} at={44.4} until={49.2} frame="#e23b3b" lines={[{ t: "RECORDS INDICATE", s: 88, c: "#ffffff" }, { t: "STOLEN CREDENTIALS?", s: 80, c: "#ff6a6a" }]} />
  <B t={t} at={49.3} until={54.31} frame="#ffd36a" lines={[{ t: "NASA HAS NOT CONFIRMED", s: 70, c: "#ffd36a" }, { t: "SEVERITY UNKNOWN", s: 92, c: "#ffffff" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(54.38, 57.63)} /><ServerRoom t={t} />
  <Person p={[0, 0, -4.2]} h={5.4} look={official} f={f} pose={{ mood: "smile", arms: "point" }} />
  <B t={t} at={54.48} until={57.56} frame="#39e07a" lines={[{ t: "PATENT OFFICE:", s: 92, c: "#ffffff" }, { t: "\"VERY LIMITED\" BREACH", s: 76, c: "#7dffb0" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(57.63, 67.81)} /><ServerRoom t={t} /><Laptop t={t} x={0} />
  <Person p={[-3.4, 0, -4.6]} h={5.2} look={defender} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.7 }} />
  <Person p={[3.4, 0, -4.6]} h={5.2} look={hacker} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.7 }} />
  <B t={t} at={57.73} until={61.6} frame="#38b6d9" lines={[{ t: "HERE IS THE TWIST", s: 84, c: "#8ae8ff" }, { t: "AI HELPED DEFENDERS FIRST", s: 60, c: "#ffffff" }]} />
  <B t={t} at={61.7} until={64.6} frame="#e23b3b" lines={[{ t: "THEN HELPED ATTACKERS", s: 70, c: "#ffffff" }, { t: "EXPLOIT IT A WEEK LATER", s: 64, c: "#ff6a6a" }]} />
  <B t={t} at={64.7} until={67.74} frame="#ffd36a" lines={[{ t: "UP TO 100x FASTER", s: 104, c: "#ffd36a" }]} />
</>);
const S9 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 69.9, 70.35, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(67.81, 71.5)} /><ServerRoom t={t} />
    <Person p={[-3.2, 0, -4.6]} h={5.2} look={defender} f={f} pose={{ mood: "shock", arms: "up", lookX: 0.7 }} />
    <Person p={[3.2, 0, -4.4]} h={5.4} look={hacker} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.6 }} />
    <B t={t} at={67.91} until={71.43} frame="#e23b3b" lines={[{ t: "WHO WINS THE AI RACE?", s: 72, c: "#ffffff" }, { t: "DEFENDERS OR HACKERS?", s: 72, c: "#ff6a6a" }]} />
    {brandK > 0.02 ? <group position={[0, 8.6, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#06121f" fg="#ffd36a" size={130} frame="#e23b3b" /></group> : null}
  </>);
};
const CUTS = [0, 4.71, 14.2, 22.11, 33.43, 44.3, 54.38, 57.63, 67.81, 71.5];
export const TdnV87: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#06121f">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#06121f" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#06121f">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#06121f" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#06121f">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#06121f" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#06121f">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#06121f" trans="flash">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#06121f" trans="zoom">{(c) => <S9 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(80,160,255,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
