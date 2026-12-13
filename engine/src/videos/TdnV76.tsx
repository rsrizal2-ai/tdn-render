// TDN #76 — "Life's Energy Chemical Found on an Asteroid"
// SHORT 16:00 slot, premake 13 Dec 2026. YouTube + Instagram.
// Bennu triphosphate (Nature Astronomy 11 Dec) + C-O-P bonds (Nature
// 2 Dec), NASA Science Dec 2026, verified 13 Dec. Guardrail: ATP itself
// and life NOT found; only building blocks; delivery "may have".
// Hook-first, payoff near end. 720x1280 30fps, 1991 frames.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor } from "../style/props";
import { Cam, Key, Globe } from "../style/extra";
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#0a2436", frame = "#38b6d9" }) => (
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

// Deterministic starfield + Bennu rock + glowing triphosphate chain.
const Stars = ({ t }: { t: number }) => (<>
  {Array.from({ length: 70 }, (_, i) => {
    const x = ((i * 37.3) % 26) - 13, y = ((i * 53.7) % 15) + 0.5, tw = 0.10 + 0.05 * Math.sin(t * 2.4 + i * 1.9);
    return <Ball key={i} p={[x, y, -13.5]} r={Math.max(0.05, tw)} color={i % 5 === 0 ? "#ffd36a" : "#eaf7ff"} />;
  })}
</>);
const Asteroid = ({ t, p = [0, 4.6, -6.5], s = 1 }: { t: number; p?: V3; s?: number }) => {
  const bob = Math.sin(t * 0.9) * 0.18, rot = Math.sin(t * 0.35) * 0.06;
  return (<group position={[p[0], p[1] + bob, p[2]]} rotation={[0, rot, rot * 0.7]} scale={[s, s, s]}>
    <Ball p={[0, 0, 0]} r={2.55} color="#5a4632" s={[1.25, 0.92, 1]} />
    <Ball p={[-2.2, 0.9, 0.6]} r={1.15} color="#6b543c" />
    <Ball p={[2.3, -0.8, 0.5]} r={1.3} color="#4c3a2a" />
    <Ball p={[1.1, 1.7, 0.9]} r={0.95} color="#7a6248" />
    <Ball p={[-1.2, -1.6, 1.0]} r={0.85} color="#3f3022" />
    <Ball p={[-0.4, 0.5, 2.25]} r={0.62} color="#2e2118" s={[1, 1, 0.4]} />
    <Ball p={[1.7, 0.9, 2.0]} r={0.45} color="#2e2118" s={[1, 1, 0.4]} />
    <Ball p={[-2.6, -0.9, 1.2]} r={0.5} color="#8a7256" />
    <Ball p={[0.6, -2.0, 0.9]} r={0.55} color="#6b543c" />
  </group>);
};
const Chain = ({ t, p, s = 1, labels = false }: { t: number; p: V3; s?: number; labels?: boolean }) => {
  const pulse = 1 + Math.sin(t * 4) * 0.07;
  const cols = ["#ffd36a", "#ff9a3d", "#2fd46a"];
  return (<group position={p} scale={[s, s, s]}>
    {[-1.7, 0, 1.7].map((x, i) => (<group key={i}>
      {i < 2 ? <Cyl p={[x + 0.85, Math.sin(t * 3 + i) * 0.12, 0]} rt={0.13} h={1.7} color="#eaf7ff" line={0} rot={[0, 0, Math.PI / 2]} /> : null}
      <Ball p={[x, Math.sin(t * 3 + i * 1.3) * 0.16, 0]} r={0.78 * pulse} color={cols[i]} />
      <Ball p={[x - 0.25, 0.3 + Math.sin(t * 3 + i * 1.3) * 0.16, 0.62]} r={0.22} color="#ffffff" />
      {labels ? <Sign p={[x, -1.25, 0.3]} s={[1.15, 0.55]} text={"P" + (i + 1)} bg="#0a2436" fg="#ffd36a" size={120} frame="#38b6d9" /> : null}
    </group>))}
  </group>);
};
const Spacecraft = ({ t, p }: { t: number; p: V3 }) => {
  const bob = Math.sin(t * 1.6) * 0.14;
  return (<group position={[p[0], p[1] + bob, p[2]]} rotation={[0, -0.25, 0.08]}>
    <Box p={[0, 0, 0]} s={[1.7, 1.5, 1.7]} color="#c8d4e2" line={1} />
    <Cyl p={[0, -1.25, 0]} rt={0.55} rb={0.95} h={1.1} color="#8a9ab2" line={1} />
    <Box p={[-2.0, 0.35, 0]} s={[2.3, 1.5, 0.14]} color="#2a5aa8" line={1} />
    <Box p={[2.0, 0.35, 0]} s={[2.3, 1.5, 0.14]} color="#2a5aa8" line={1} />
    <Ball p={[0, 0.95, 0]} r={0.42} color="#ffd36a" />
    <Cyl p={[0.9, 0.9, 0]} rt={0.07} h={1.6} color="#eaf7ff" line={0} rot={[0, 0, -0.5]} />
  </group>);
};
const sciA: Look = { skin: "#f0c8a8", body: "#eef2f5", outfit: "shirt", shirt: "#2a7ad8", hair: "short", hairColor: "#1b1b2a", shoe: "#111111" };
const sciB: Look = { skin: "#c98a5e", body: "#eef2f5", outfit: "shirt", shirt: "#e23b3b", hair: "bun", hairColor: "#100a06", shoe: "#111111" };
const Lab = ({ t, f, mode }: { t: number; f: number; mode: "grains" | "chain" | "helix" | "payoff" }) => (<>
  <Lights warm="#ffe8c8" />
  <Floor kind="tile" a="#1a2c4a" b="#142238" unit={2.6} w={58} d={48} />
  <Box p={[0, 6.6, -14.5]} s={[32, 13.2, 0.4]} color="#122540" line={0} />
  {[-6.5, 0, 6.5].map((x) => <Box key={x} p={[x, 9.3, -14.1]} s={[4.6, 2.4, 0.2]} color="#1d3d66" line={0} />)}
  <Box p={[0, 7.55, -13.9]} s={[17, 0.28, 0.5]} color="#2a4a72" line={0} />
  {[-7,-5.4,-3.8,3.8,5.4,7].map((x,i) => <Cyl key={'sh'+x} p={[x, 8.25, -13.9]} rt={0.42} h={1.15} color={["#38b6d9","#2fd46a","#ffd36a","#ff8a8a","#b8f0c0","#8ae8ff"][i]} line={1} />)}
  <Box p={[0, 2.35, -4.6]} s={[9.6, 0.32, 2.2]} color="#dfe8f2" line={1} />
  <Box p={[-4.3, 1.15, -4.6]} s={[0.4, 2.3, 1.8]} color="#8a9ab2" line={0} />
  <Box p={[4.3, 1.15, -4.6]} s={[0.4, 2.3, 1.8]} color="#8a9ab2" line={0} />
  {[-3.4, -1.7, 1.7, 3.4].map((x, i) => <Cyl key={x} p={[x, 3.05, -4.9]} rt={0.3} h={1.1} color={["#38b6d9", "#2fd46a", "#ffd36a", "#ff8a8a"][i]} line={1} />)}
  <Person p={[-2.9, 0.85, -3.0]} h={4.5} look={sciA} f={f} pose={{ mood: mode === "payoff" ? "grin" : "shock", arms: mode === "payoff" ? "up" : "point", lookX: 0.7 }} />
  <Person p={[2.9, 0.85, -3.0]} h={4.5} look={sciB} f={f} pose={{ mood: mode === "payoff" ? "grin" : "shock", arms: mode === "payoff" ? "up" : "point", lookX: -0.7 }} />
  {mode === "grains" ? <>{[-0.9, -0.3, 0.35, 0.95].map((x, i) => <Ball key={x} p={[x, 2.9 + Math.sin(t * 3 + i * 2) * 0.1, -4.1]} r={0.34} color="#5a4632" />)}</> : null}
  {mode === "chain" || mode === "payoff" ? <Chain t={t} p={[0, 4.55, -4.3]} s={mode === "payoff" ? 0.95 : 1.05} labels /> : null}
  {mode === "helix" ? <>{Array.from({ length: 9 }, (_, i) => {
    const y = 2.75 + i * 0.42, ph = t * 1.8 + i * 0.75;
    return (<group key={i}>
      <Ball p={[Math.sin(ph) * 0.95, y, -4.3 + Math.cos(ph) * 0.3]} r={0.3} color="#38b6d9" />
      <Ball p={[-Math.sin(ph) * 0.95, y, -4.3 - Math.cos(ph) * 0.3]} r={0.3} color="#ff9a3d" />
      <Cyl p={[0, y, -4.3]} rt={0.06} h={1.9} color="#eaf7ff" line={0} rot={[0, 0, Math.PI / 2]} />
    </group>);
  })}</> : null}
</>);
const Space = ({ t, children }: { t: number; children?: React.ReactNode }) => (<>
  <Lights warm="#ffe8c8" />
  <Box p={[0, 0.42, -4.2]} s={[17, 0.85, 5.5]} color="#1a2c4a" line={1} />
  <Box p={[0, 0.88, -4.2]} s={[17, 0.14, 5.5]} color="#2a4a72" line={0} />
  <Box p={[0, 6.6, -14.8]} s={[34, 14, 0.4]} color="#070d24" line={0} />
  <Stars t={t} />
  {children}
</>);

const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 8.6)} /><Space t={t} />
  <Asteroid t={t} p={[0, 4.3, -6.5]} s={1.12} />
  <Chain t={t} p={[0.7, 2.55, -3.6]} s={0.9} />
  <Person p={[-3.1, 0.95, -2.6]} h={4.2} look={sciA} f={f} pose={{ mood: "shock", arms: "point", lookX: 0.7 }} />
  <B t={t} at={0} until={5.55} frame="#ffd36a" lines={[{ t: "4.5 BILLION YEARS", s: 96, c: "#ffd36a" }, { t: "LIFE'S ENERGY CHAIN FOUND", s: 66, c: "#eaf7ff" }]} />
  <B t={t} at={5.65} until={8.53} frame="#ff9a3d" lines={[{ t: "WAIT FOR WHAT SCIENTISTS", s: 62, c: "#eaf7ff" }, { t: "FOUND HIDING INSIDE", s: 76, c: "#ffb27a" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(8.6, 16.6)} /><Space t={t} />
  <Asteroid t={t} p={[-2.4, 3.9, -7]} s={0.95} />
  <Spacecraft t={t} p={[1.55, 6.4, -5.2]} />
  {t > 13.1 ? <><Floor kind="sand" a="#d8a860" b="#c2944e" unit={2.6} w={58} d={30} />
    <Cyl p={[0.6, 1.15 + Math.max(0, 14.6 - t) * 1.5, -3.4]} rt={0.85} rb={1.05} h={1.5} color="#e8ecf2" line={1} />
    <Ball p={[0.6, 2.15 + Math.max(0, 14.6 - t) * 1.5, -3.4]} r={0.5} color="#e23b3b" s={[1.6, 0.55, 1.6]} />
    <Person p={[-2.7, 0.95, -2.8]} h={4.2} look={sciA} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.6 }} /></> : null}
  <B t={t} at={8.7} until={12.9} frame="#38b6d9" lines={[{ t: "THE ROCK IS BENNU", s: 88, c: "#8ae8ff" }, { t: "NASA'S OSIRIS-REX GRABBED IT", s: 60, c: "#eaf7ff" }]} />
  <B t={t} at={13.0} until={16.53} frame="#ffd36a" lines={[{ t: "DROPPED INTO UTAH'S DESERT", s: 62, c: "#eaf7ff" }, { t: "2023", s: 118, c: "#ffd36a" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(16.6, 29.1)} />
  <Lab t={t} f={f} mode={t < 20.8 ? "grains" : "chain"} />
  <B t={t} at={16.7} until={20.7} frame="#38b6d9" lines={[{ t: "TWO JAPAN-LED TEAMS", s: 76, c: "#8ae8ff" }, { t: "CRACKED OPEN THE GRAINS", s: 66, c: "#eaf7ff" }]} />
  <B t={t} at={20.8} until={24.9} frame="#ffd36a" lines={[{ t: "TRIPHOSPHATE FOUND", s: 84, c: "#ffd36a" }, { t: "A CHAIN OF THREE PHOSPHATES", s: 58, c: "#eaf7ff" }]} />
  <B t={t} at={25.0} until={29.03} frame="#2fd46a" lines={[{ t: "THE HEART OF ATP", s: 92, c: "#8ae8a8" }, { t: "CELLS SPEND IT LIKE CASH", s: 66, c: "#eaf7ff" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(29.1, 40.5)} />
  <Lab t={t} f={f} mode={t < 34.5 ? "chain" : "helix"} />
  <B t={t} at={29.2} until={34.4} frame="#ff9a3d" lines={[{ t: "FIRST TIME EVER FOUND", s: 78, c: "#ffb27a" }, { t: "IN MATERIAL BEYOND EARTH", s: 64, c: "#eaf7ff" }]} />
  <B t={t} at={34.5} until={37.6} frame="#38b6d9" lines={[{ t: "CARBON + OXYGEN + PHOSPHORUS", s: 56, c: "#8ae8ff" }, { t: "BONDED TOGETHER", s: 84, c: "#eaf7ff" }]} />
  <B t={t} at={37.7} until={40.43} frame="#2fd46a" lines={[{ t: "THE LINKS HOLDING", s: 80, c: "#eaf7ff" }, { t: "DNA + RNA TOGETHER", s: 80, c: "#8ae8a8" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(40.5, 51.6)} />
  <Lab t={t} f={f} mode="payoff" />
  {t > 45.7 ? <><Sign p={[-2.9, 6.9, -4.6]} s={[2.5, 0.85]} text="ADENINE" bg="#0a2436" fg="#8ae8ff" size={110} frame="#38b6d9" />
    <Sign p={[2.9, 6.9, -4.6]} s={[2.5, 0.85]} text="RIBOSE" bg="#0a2436" fg="#ffb27a" size={110} frame="#ff9a3d" /></> : null}
  <B t={t} at={40.6} until={45.6} frame="#38b6d9" lines={[{ t: "EARLIER GRAINS GAVE UP", s: 72, c: "#eaf7ff" }, { t: "ADENINE + RIBOSE", s: 92, c: "#8ae8ff" }]} />
  <B t={t} at={45.7} until={51.53} frame="#ffd36a" lines={[{ t: "EVERY INGREDIENT OF ATP", s: 70, c: "#ffd36a" }, { t: "IN ONE ANCIENT ASTEROID", s: 72, c: "#eaf7ff" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(51.6, 59.0)} /><Space t={t} />
  <Asteroid t={t} p={[0, 4.5, -6.8]} s={1.05} />
  <Cyl p={[0.7, 2.2, -4.2]} rt={2.3} h={0.5} color="#38b6d9" line={1} />
  <Person p={[-3.0, 0.95, -2.7]} h={4.2} look={sciB} f={f} pose={{ mood: "worry", arms: "shrug", lookX: 0.6 }} />
  <B t={t} at={51.7} until={56.7} frame="#ff5a5a" lines={[{ t: "BUT HERE'S THE TWIST", s: 80, c: "#ff9a9a" }, { t: "NOT PROOF OF LIFE ON BENNU", s: 60, c: "#eaf7ff" }]} />
  <B t={t} at={56.8} until={58.93} frame="#38b6d9" lines={[{ t: "ITS SALTY WATER", s: 84, c: "#8ae8ff" }, { t: "DRIED UP TOO FAST", s: 84, c: "#eaf7ff" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(59.0, 63.9)} /><Space t={t} />
  <Asteroid t={t} p={[-2.6, 4.4, -7]} s={0.9} />
  <Chain t={t} p={[2.2, 4.6, -4.6]} s={0.85} />
  <Person p={[0, 0.95, -2.7]} h={4.2} look={sciA} f={f} pose={{ mood: "grin", arms: "point", lookX: 0.7 }} />
  <B t={t} at={59.1} until={63.83} frame="#2fd46a" lines={[{ t: "ORDINARY CHEMISTRY MADE", s: 68, c: "#eaf7ff" }, { t: "LIFE'S FUEL INGREDIENTS IN SPACE", s: 54, c: "#8ae8a8" }]} />
</>);
const S8 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 64.9, 65.45, Easing.out(Easing.back(1.7)));
  const drop = clamp((t - 63.9) / 1.6);
  return (<><Cam t={t} keys={K(63.9, 66.35)} /><Space t={t} />
    <Globe p={[0, 3.1, -6.2]} r={2.5} rotY={t * 0.25} />
    <Asteroid t={t} p={[lerp(-4.2, -1.6, drop), lerp(8.6, 6.4, drop), -5]} s={0.42} />
    <Chain t={t} p={[2.6, 6.9, -4.4]} s={0.6} />
    <Person p={[-2.9, 0.95, -2.7]} h={4.2} look={sciB} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.5 }} />
    <B t={t} at={64.0} until={66.28} frame="#ffd36a" lines={[{ t: "MAY HAVE DELIVERED THEM", s: 70, c: "#ffd36a" }, { t: "TO A YOUNG EARTH", s: 88, c: "#eaf7ff" }]} />
    {brandK > 0.02 ? <group position={[0, 8.15, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#0a2a42" fg="#ffd36a" size={130} frame="#2a9ad8" /></group> : null}
  </>);
};
const CUTS = [0, 8.6, 16.6, 29.1, 40.5, 51.6, 59.0, 63.9, 66.35];
export const TdnV76: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#070d24">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1230" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#122540">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0f1f3a" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#122540" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#070d24" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a1230">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#070d24" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(120,180,255,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
