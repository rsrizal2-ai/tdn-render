// FB #114 - "87,293 ETH Woke After 11 Years" FB 20:00, premake 12 Dec 2026.
// Two Jan-2016 wallets moved 87,292.53 ETH (~$127M at $1,459 Dec 11) to six
// new addresses Dec 10; no identifiable exchange transfer = moved, not sold.
// Separate 2015 genesis wallet sold 3,000 ETH. Verified 12 Dec 2026
// (AInvest 11 Dec; CoinNess 11 Dec). 720x1280 30fps, 1378 frames.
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#141824", frame = "#e8a33a" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#fff4e0"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ t, at, until, frame, lines }: { t: number; at: number; until: number; frame: string; lines: { t: string; s?: number; c?: string }[] }) => {
  const k = at <= 0 ? 1 : seg(t, at, at + 0.55, Easing.out(Easing.back(1.7)));
  return k > 0.02 && t < until ? <group position={[0, 12.8, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} frame={frame} lines={lines} /></group> : null;
};
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.6, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: b, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 58 }];

const Whale = ({ t, x = 0.4, y = 3.8, s = 1 }: { t: number; x?: number; y?: number; s?: number }) => {
  const swim = Math.sin(t * 1.5) * 0.5, bob = Math.sin(t * 2.0) * 0.15, wag = Math.sin(t * 3.0) * 0.15;
  return (<group position={[x + swim, y + bob, -5.6]} scale={[s, s, s]} rotation={[0, 0, wag * 0.3]}>
    <Ball p={[0, 0, 0]} r={1.7} color="#3a6ad8" s={[2.5, 1.05, 0.95]} />
    <Ball p={[0.4, -0.7, 0.12]} r={1.45} color="#dfeaff" s={[2.25, 0.7, 0.85]} />
    <Ball p={[3.7, -0.1, 0]} r={1.05} color="#4a7ae8" s={[1.2, 0.9, 0.9]} />
    <group position={[-4.1, 0.2, 0]} rotation={[0, wag, 0]}>
      <Box p={[-0.8, 0.9, 0]} s={[1.8, 1.2, 0.16]} color="#2f56b8" rot={[0, 0, 0.62]} line={1} />
      <Box p={[-0.75, -0.75, 0]} s={[1.6, 1.0, 0.16]} color="#3a6ad8" rot={[0, 0, -0.58]} line={1} />
    </group>
    <Box p={[1.3, -1.35, 0.9]} s={[1.6, 0.15, 1.0]} color="#2f56b8" rot={[0.5, 0, -0.42]} line={1} />
    <Ball p={[3.95, 0.35, 0.88]} r={0.17} color="#101014" />
    <Ball p={[4.02, 0.42, 0.98]} r={0.06} color="#ffffff" />
    {[0,1,2].map((i) => <Ball key={i} p={[2.6 - i * 0.35, 1.9 + i * 0.55 + Math.sin(t * 3 + i) * 0.12, 0]} r={0.22 + i * 0.09} color="#bfe8ff" />)}
  </group>);
};
const Eth = ({ t, x, y, s = 1 }: { t: number; x: number; y: number; s?: number }) => {
  const bob = Math.sin(t * 2.4 + x) * 0.14;
  return (<group position={[x, y + bob, -3.6]} scale={[s, s, s]} rotation={[0, Math.sin(t * 1.8 + x) * 0.35, 0]}>
    <Box p={[0, 0.55, 0]} s={[1.05, 1.35, 0.32]} color="#8aa8ff" rot={[0, 0, 0.78]} line={1} />
    <Box p={[0, -0.75, 0]} s={[0.85, 1.1, 0.32]} color="#5a7ae8" rot={[0, 0, -0.72]} line={1} />
  </group>);
};
const Wallet = ({ x, y, c }: { x: number; y: number; c: string }) => (<group position={[x, y, -4.4]}>
  <Box p={[0, 0, 0]} s={[1.9, 1.25, 0.5]} color={c} line={1} />
  <Box p={[0.55, 0, 0.28]} s={[0.7, 0.5, 0.08]} color="#ffd36a" line={1} />
  <Ball p={[0.55, 0, 0.36]} r={0.11} color="#141824" />
</group>);
const tr1: Look = { skin: "#c98a5e", body: "#1c5a8c", outfit: "suit", shirt: "#ffd36a", hair: "short", hairColor: "#241408", shoe: "#1c1c22" };
const Cast = ({ t, f, seed }: { t: number; f: number; seed: number }) => (<>
  <Lights warm="#cfeaff" />
  <Floor kind="carpet" a="#0e3a5e" b="#0a2c48" unit={2.8} w={58} d={48} />
  <Ball p={[7, 11, -13]} r={1.2} color="#ffd36a" />
  {Array.from({ length: 26 }, (_, i) => {
    const x = ((i * 41 + seed * 53) % 160) / 10 - 8, z = -2.4 - ((i * 29 + seed * 11) % 60) / 10;
    const y = 0.5 + ((i * 1.37 + t * (0.5 + (i % 4) * 0.13)) % 8.5);
    return <Ball key={i} p={[x, y, z]} r={0.08 + (i % 4) * 0.045} color="#bfe8ff" />;
  })}
  <Whale t={t} />
  <Eth t={t} x={-5.6} y={6.8} s={1.15} />
  <Eth t={t} x={5.9} y={7.3} s={0.95} />
  <Eth t={t} x={-6.4} y={2.2} s={0.8} />
  <Wallet x={-4.9} y={0.75} c="#7a4a2a" />
  <Wallet x={-2.2} y={0.75} c="#5a3a6e" />
  <Wallet x={0.6} y={0.75} c="#1c6e4a" />
  <Wallet x={3.4} y={0.75} c="#8c2a3a" />
  <Wallet x={6.1} y={0.75} c="#2a4a8c" />
  <Person p={[-6.6, 0, -2.6]} h={3.1} look={tr1} f={f} pose={{ mood: "shock", arms: "point", lookX: 0.7 }} />
</>);
const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 5.32)} /><Cast t={t} f={f} seed={1} />
  <B t={t} at={0} until={2.9} frame="#ffd36a" lines={[{ t: "87,293 ETH", s: 128, c: "#ffd36a" }, { t: "JUST WOKE UP", s: 92, c: "#fff4e0" }]} />
  <B t={t} at={3.0} until={5.25} frame="#ff5a5a" lines={[{ t: "AFTER NEARLY", s: 92, c: "#fff4e0" }, { t: "11 YEARS", s: 128, c: "#ff9a9a" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(5.32, 14.11)} /><Cast t={t} f={f} seed={2} />
  <B t={t} at={5.42} until={9.2} frame="#7ab8ff" lines={[{ t: "2 WALLETS FROM", s: 84, c: "#fff4e0" }, { t: "JANUARY 2016", s: 92, c: "#8ae8ff" }]} />
  <B t={t} at={9.3} until={14.04} frame="#ffd36a" lines={[{ t: "$127 MILLION", s: 104, c: "#ffd36a" }, { t: "TO 6 NEW ADDRESSES", s: 66, c: "#fff4e0" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(14.11, 22.89)} /><Cast t={t} f={f} seed={3} />
  <B t={t} at={14.21} until={18.3} frame="#7ab8ff" lines={[{ t: "ETH WAS $1.45", s: 96, c: "#8ae8ff" }, { t: "BACK THEN", s: 88, c: "#fff4e0" }]} />
  <B t={t} at={18.4} until={22.82} frame="#2fd46a" lines={[{ t: "$127,000 THEN", s: 92, c: "#fff4e0" }, { t: "ABOUT 1,000x", s: 104, c: "#8ae8a8" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(22.89, 30.65)} /><Cast t={t} f={f} seed={4} />
  <B t={t} at={22.99} until={26.8} frame="#ff5a5a" lines={[{ t: "MOVED,", s: 122, c: "#fff4e0" }, { t: "NOT SOLD", s: 122, c: "#ff9a9a" }]} />
  <B t={t} at={26.9} until={30.58} frame="#ffd36a" lines={[{ t: "NO EXCHANGE", s: 104, c: "#ffd36a" }, { t: "TRANSFER SEEN", s: 88, c: "#fff4e0" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(30.65, 35.44)} /><Cast t={t} f={f} seed={5} />
  <B t={t} at={30.75} until={35.37} frame="#ff7a2a" lines={[{ t: "SEPARATE WALLET", s: 80, c: "#ffb27a" }, { t: "SOLD 3,000 ETH", s: 88, c: "#fff4e0" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(35.44, 44.09)} /><Cast t={t} f={f} seed={6} />
  <B t={t} at={35.54} until={39.4} frame="#7ab8ff" lines={[{ t: "GIANT WAKE-UP,", s: 84, c: "#8ae8ff" }, { t: "NOT A GIANT DUMP", s: 72, c: "#fff4e0" }]} />
  <B t={t} at={39.5} until={44.02} frame="#ffd36a" lines={[{ t: "WATCH THE", s: 104, c: "#fff4e0" }, { t: "6 WALLETS", s: 112, c: "#ffd36a" }]} />
</>);
const S7 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 44.25, 44.8, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(44.09, 45.92)} /><Cast t={t} f={f} seed={7} />
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#0a2a42" fg="#ffd36a" size={130} frame="#2a9ad8" /></group> : null}
  </>);
};

const CUTS = [0, 5.32, 14.11, 22.89, 30.65, 35.44, 44.09, 45.92];
export const FbV114: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a3a58">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c4266">{(c) => <S2 {...c} />}</Scene>
      <Scene trans="zoom" start={CUTS[2]} end={CUTS[3]} bg="#08324e">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a3a58">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0c4266">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#08324e">{(c) => <S6 {...c} />}</Scene>
      <Scene trans="zoom" start={CUTS[6]} end={CUTS[7]} bg="#0a3a58">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,210,140,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
