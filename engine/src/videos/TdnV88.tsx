// TDN #88 — "3,404 Going Home — Biggest Swap of the War"
// SHORT 16:00, premake 16 Dec 2026. YouTube + Instagram.
// CNN + Meduza + AP, 15 Dec 2026. Sober humanitarian framing.
// Hook-first, payoff near end. 720x1280 30fps, 1966 frames.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, Calendar, seg, lerp, clamp, V3 } from "../style/kit";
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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.18) contrast(1.06) brightness(1.02)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
      <ThreeCanvas width={720} height={1280} camera={{ fov: 60, position: [0, 2, 8], near: 0.1, far: 200 }} gl={{ antialias: true }}>
        <color attach="background" args={[bg]} />{children({ t, f })}
      </ThreeCanvas>
      {!first && trans === "flash" ? <AbsoluteFill style={{ background: "#fff", opacity: 1 - clamp(f / 7) }} /> : null}
    </AbsoluteFill>
  );
};
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#0d1526", frame = "#38b6d9" }) => (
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

const coatA: Look = { skin: "#f0d0b0", body: "#33506e", outfit: "shirt", shirt: "#33506e", hair: "short", hairColor: "#2a2a33", shoe: "#222222" };
const coatB: Look = { skin: "#c98a5e", body: "#5e4633", outfit: "shirt", shirt: "#5e4633", hair: "short", hairColor: "#100a06", shoe: "#222222" };
const coatC: Look = { skin: "#fbe3c8", body: "#4a5d4a", outfit: "shirt", shirt: "#4a5d4a", hair: "bob", hairColor: "#3a2a1a", shoe: "#222222" };
const coatD: Look = { skin: "#e8c39a", body: "#6e3333", outfit: "shirt", shirt: "#6e3333", hair: "short", hairColor: "#555555", shoe: "#222222" };

const Bus = ({ x, z, color, flip = 1, t = 0 }: { x: number; z: number; color: string; flip?: number; t?: number }) => (
  <group position={[x, Math.abs(Math.sin(t * 6 + x)) * 0.03, z]} scale={[flip, 1, 1]}>
    <Box p={[0, 2.1, 0]} s={[7.6, 2.9, 2.2]} color={color} line={1} />
    <Box p={[0, 3.85, 0]} s={[7.7, 0.35, 2.3]} color="#e8f2fa" line={1} />
    {[-2.9, -1.5, -0.1, 1.3, 2.7].map((wx) => <Box key={wx} p={[wx, 2.75, 1.12]} s={[1.1, 1.0, 0.08]} color="#bfe3f5" line={1} />)}
    <Box p={[3.55, 1.9, 1.12]} s={[0.7, 1.9, 0.08]} color="#2a3a4a" line={1} />
    {[-2.6, 2.6].map((wx) => <Cyl key={wx} p={[wx, 0.62, 1.05]} rt={0.62} h={0.35} color="#1a1a22" line={1} rot={[Math.PI / 2, 0, 0]} />)}
    <Ball p={[3.85, 1.5, 0.8]} r={0.22} color="#fff6c8" />
  </group>
);

const Border = ({ t }: { t: number }) => (<>
  <Lights warm="#dfeaf5" />
  <Box p={[0, 7.5, -15]} s={[36, 15, 0.4]} color="#16233a" line={0} />
  {/* distant snowy hills + pines */}
  {[-12, -6, 6, 12].map((x) => <Cyl key={x} p={[x, 3.4, -13.5]} rt={0.1} rb={1.5} h={6.8} color="#1e3a34" line={0} />)}
  {[-9, 0, 9].map((x) => <Ball key={x} p={[x, 1.2, -13.8]} r={2.6} color="#dfeaf5" s={[1.6, 0.5, 0.6]} ink={0} />)}
  {/* border gate posts + barrier */}
  {[-4.6, 4.6].map((x) => <group key={x} position={[x, 0, -8.8]}>
    <Box p={[0, 3.4, 0]} s={[0.7, 6.8, 0.7]} color="#8a97a8" line={1} />
    <Box p={[0, 6.95, 0]} s={[1.1, 0.35, 1.1]} color="#e8f2fa" line={1} />
    <Ball p={[0, 6.3, 0.45]} r={0.24} color="#ffd36a" />
  </group>)}
  <Box p={[0, 6.55, -8.8]} s={[9.9, 0.55, 0.5]} color="#8a97a8" line={1} />
  {[-3.6, -1.8, 0, 1.8, 3.6].map((x, i) => <Box key={x} p={[x, 3.1, -8.8]} s={[1.7, 0.32, 0.14]} color={i % 2 ? "#e8e8e8" : "#c0392b"} line={0} rot={[0, 0, 0.0]} />)}
  <Sign p={[0, 9.3, -12.4]} s={[9.2, 1.0]} text="UKRAINE — BELARUS BORDER" bg="#16233a" fg="#8ae8ff" size={96} frame="#38b6d9" />
  <Floor kind="tile" a="#cfe0ee" b="#bccfe2" unit={2.6} w={60} d={48} />
  {/* road lanes */}
  <Box p={[0, 0.05, -5.2]} s={[30, 0.08, 3.4]} color="#3a4656" line={0} />
  {[-12, -8, -4, 0, 4, 8, 12].map((x) => <Box key={x} p={[x, 0.11, -5.2]} s={[1.8, 0.05, 0.28]} color="#e8f2fa" line={0} />)}
  {/* falling snow */}
  {Array.from({ length: 42 }, (_, i) => {
    const x = -13 + (i * 37 % 26), y = 11 - ((t * (0.9 + (i % 5) * 0.22) + i * 1.37) % 11), z = -4 - (i % 7);
    return <Ball key={i} p={[x + Math.sin(t * 1.6 + i) * 0.35, y, z]} r={0.11} color="#ffffff" ink={0} />;
  })}
</>);

const Walkers = ({ t, f, dir = 1, z = -3.4 }: { t: number; f: number; dir?: number; z?: number }) => (<>
  {[coatA, coatB, coatC, coatD].map((look, i) => {
    const span = 17, x = dir > 0 ? -8.5 + ((t * 1.15 + i * 2.6) % span) : 8.5 - ((t * 1.15 + i * 2.6) % span);
    return <Person key={i} p={[x, Math.abs(Math.sin(t * 5 + i * 1.9)) * 0.09, z - (i % 2) * 0.9]} h={4.5 - (i % 3) * 0.25} look={look} f={f} pose={{ mood: i === 0 ? "grin" : "worry", arms: i === 0 ? "up" : "down", hunch: i === 0 ? 0 : 0.3, lookX: dir * 0.5 }} />;
  })}
</>);

const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 4.69)} /><Border t={t} />
  <Bus x={-4.4} z={-6.4} color="#33506e" t={t} /><Bus x={4.6} z={-6.4} color="#6e4633" flip={-1} t={t} />
  <Walkers t={t} f={f} />
  <B t={t} at={0} until={4.62} frame="#ffd36a" lines={[{ t: "3,404 GOING HOME", s: 128, c: "#ffd36a" }, { t: "BIGGEST SWAP OF THE WAR", s: 72, c: "#ffffff" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(4.69, 12.75)} /><Border t={t} />
  <Bus x={-4.6 + Math.sin(t * 0.7) * 0.5} z={-6.4} color="#33506e" t={t} /><Bus x={4.6 - Math.sin(t * 0.7) * 0.5} z={-6.4} color="#6e4633" flip={-1} t={t} />
  <Walkers t={t} f={f} /><Walkers t={t + 3} f={f} dir={-1} z={-2.2} />
  <B t={t} at={4.79} until={8.2} frame="#38b6d9" lines={[{ t: "DECEMBER 15: FIRST", s: 80, c: "#ffffff" }, { t: "1,000 CROSSED", s: 122, c: "#8ae8ff" }]} />
  <B t={t} at={8.3} until={12.68} frame="#ffd36a" lines={[{ t: "500 ONE WAY", s: 104, c: "#ffd36a" }, { t: "500 THE OTHER", s: 104, c: "#ffffff" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(12.75, 19.38)} /><Border t={t} /><Bus x={4.8} z={-6.4} color="#33506e" t={t} />
  <Person p={[-2.4, 0, -3.8]} h={5.0} look={coatA} f={f} pose={{ mood: "worry", arms: "chest", hunch: 0.4 }} />
  <Person p={[1.8, 0, -4.2]} h={4.7} look={coatC} f={f} pose={{ mood: "worry", arms: "down", hunch: 0.45, lookX: -0.6 }} />
  <B t={t} at={12.85} until={16.1} frame="#38b6d9" lines={[{ t: "SOME HELD SINCE", s: 84, c: "#ffffff" }, { t: "2022", s: 150, c: "#8ae8ff" }]} />
  <B t={t} at={16.2} until={19.31} frame="#e8e8e8" lines={[{ t: "SOME RETURNED", s: 88, c: "#ffffff" }, { t: "SERIOUSLY ILL OR WOUNDED", s: 60, c: "#cfe0ee" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(19.38, 23.34)} /><Border t={t} />
  <Person p={[-3.0, 0, -4.0]} h={5.2} look={coatB} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.5 }} />
  <Person p={[3.0, 0, -4.0]} h={4.6} look={coatD} f={f} pose={{ mood: "worry", arms: "chest", hunch: 0.35, lookX: -0.5 }} />
  <B t={t} at={19.48} until={21.6} frame="#ffd36a" lines={[{ t: "YOUNGEST RELEASED", s: 72, c: "#ffffff" }, { t: "27", s: 150, c: "#ffd36a" }]} />
  <B t={t} at={21.7} until={23.27} frame="#38b6d9" lines={[{ t: "OLDEST", s: 88, c: "#ffffff" }, { t: "62", s: 150, c: "#8ae8ff" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(23.34, 30.12)} /><Border t={t} />
  <Bus x={-4.4} z={-6.4} color="#33506e" t={t} /><Bus x={4.6} z={-6.4} color="#6e4633" flip={-1} t={t} />
  <Walkers t={t} f={f} />
  <B t={t} at={23.44} until={26.6} frame="#ffd36a" lines={[{ t: "78TH EXCHANGE", s: 110, c: "#ffd36a" }, { t: "OF THE WAR", s: 84, c: "#ffffff" }]} />
  <B t={t} at={26.7} until={30.05} frame="#38b6d9" lines={[{ t: "LARGEST NUMBER RETURNED", s: 64, c: "#ffffff" }, { t: "AT ONE TIME", s: 104, c: "#8ae8ff" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(30.12, 35.69)} /><Border t={t} /><Bus x={-4.2} z={-6.2} color="#33506e" t={t} />
  <Person p={[2.2, 0, -3.6]} h={5.0} look={coatA} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.4 }} />
  <Person p={[4.4, 0, -3.9]} h={4.7} look={coatC} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.6 }} />
  <B t={t} at={30.22} until={33.2} frame="#38b6d9" lines={[{ t: "BUSES WAITED", s: 104, c: "#8ae8ff" }, { t: "FOR HOURS", s: 104, c: "#ffffff" }]} />
  <B t={t} at={33.3} until={35.62} frame="#ffd36a" lines={[{ t: "\"I AM HOME\"", s: 128, c: "#ffd36a" }, { t: "AFTER YEARS OF WAITING", s: 60, c: "#ffffff" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(35.69, 43.76)} /><Border t={t} />
  <Person p={[-3.2, 0, -4.2]} h={5.0} look={coatB} f={f} pose={{ mood: "worry", arms: "shrug", lookX: 0.6 }} />
  <Person p={[3.2, 0, -4.2]} h={5.0} look={coatD} f={f} pose={{ mood: "worry", arms: "shrug", lookX: -0.6 }} />
  <B t={t} at={35.79} until={38.9} frame="#ffd36a" lines={[{ t: "THE PLAN: TRUMP + PUTIN", s: 68, c: "#ffffff" }, { t: "AGREED IN ABU DHABI", s: 72, c: "#ffd36a" }]} />
  <B t={t} at={39.0} until={43.69} frame="#38b6d9" lines={[{ t: "1,702 + 1,702", s: 128, c: "#8ae8ff" }, { t: "FROM EACH COUNTRY", s: 72, c: "#ffffff" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(43.76, 47.83)} /><Border t={t} /><Bus x={4.6} z={-6.4} color="#6e4633" flip={-1} t={t} />
  <group position={[-3.4, 4.6, -6.0]}><Calendar p={[0, 0, 0]} month="DEC" day="16" s={2.6} /></group>
  <Person p={[1.6, 0, -3.8]} h={5.0} look={coatA} f={f} pose={{ mood: "worry", arms: "point", lookX: -0.7 }} />
  <B t={t} at={43.86} until={47.76} frame="#ffd36a" lines={[{ t: "STAGE TWO PLANNED", s: 84, c: "#ffffff" }, { t: "DECEMBER 16", s: 116, c: "#ffd36a" }]} />
</>);
const S9 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(47.83, 55.15)} /><Border t={t} />
  <Person p={[-2.6, 0, -4.0]} h={5.0} look={coatA} f={f} pose={{ mood: "worry", arms: "down", hunch: 0.4, lookX: 0.6 }} />
  <Person p={[2.8, 0, -4.2]} h={4.8} look={coatD} f={f} pose={{ mood: "worry", arms: "down", hunch: 0.4, lookX: -0.6 }} />
  <B t={t} at={47.93} until={51.2} frame="#e8e8e8" lines={[{ t: "BUT THIS DOES NOT", s: 84, c: "#ffffff" }, { t: "END THE WAR", s: 116, c: "#cfe0ee" }]} />
  <B t={t} at={51.3} until={55.08} frame="#38b6d9" lines={[{ t: "ONLY TANGIBLE RESULT", s: 72, c: "#8ae8ff" }, { t: "FROM LAST MONTH'S TALKS", s: 64, c: "#ffffff" }]} />
</>);
const S10 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 64.35, 64.8, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(55.15, 65.52)} /><Border t={t} />
    <Bus x={-4.4} z={-6.4} color="#33506e" t={t} /><Walkers t={t} f={f} />
    <B t={t} at={55.25} until={60.9} frame="#ffd36a" lines={[{ t: "IF ALL 3,404 MAKE IT HOME", s: 66, c: "#ffffff" }, { t: "BIGGEST HOMECOMING", s: 84, c: "#ffd36a" }]} />
    <B t={t} at={61.0} until={64.2} frame="#38b6d9" lines={[{ t: "2,404 STILL WAITING", s: 96, c: "#8ae8ff" }, { t: "TO CROSS", s: 88, c: "#ffffff" }]} />
    {brandK > 0.02 ? <group position={[0, 7.55, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#16233a" fg="#ffd36a" size={130} frame="#38b6d9" /></group> : null}
  </>);
};
const CUTS = [0, 4.69, 12.75, 19.38, 23.34, 30.12, 35.69, 43.76, 47.83, 55.15, 65.52];
export const TdnV88: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#16233a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#16233a" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#16233a">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#16233a" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#16233a">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#16233a" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#16233a">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#16233a" trans="flash">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#16233a">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#16233a" trans="zoom">{(c) => <S10 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(120,180,255,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
