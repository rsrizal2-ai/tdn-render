// TDN #70 — "Lakers Blew It in 10 Seconds"
// SHORT 04:00 slot, premake 12 Dec 2026. YouTube + Instagram.
// Utah Jazz 120-119 at Los Angeles Lakers, Thu night: George step-back
// 3 with 0.2s left; Lakers led by five with 10.7s left; first such
// Lakers loss in 30 years, now 1,098-1 (Elias via ESPN/Bleacher).
// Verified 12 Dec 2026 (Reuters/FLM; AP via theScore; Bleacher).
// Hook-first, payoff near end. 720x1280 30fps, 1911 frames.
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
const laker: Look = { skin: "#8a5a3b", body: "#552583", outfit: "shirt", shirt: "#fdb927", hair: "short", hairColor: "#14100c", shoe: "#f5f5f5" };
const laker2: Look = { skin: "#c89878", body: "#552583", outfit: "shirt", shirt: "#fdb927", hair: "bob", hairColor: "#3a2410", shoe: "#f5f5f5" };
const jazz: Look = { skin: "#6e452a", body: "#002b5c", outfit: "shirt", shirt: "#f9a01b", hair: "short", hairColor: "#0c0c10", shoe: "#f5f5f5" };
const jazz2: Look = { skin: "#e8c8a8", body: "#00471b", outfit: "shirt", shirt: "#f9a01b", hair: "bob", hairColor: "#6a4a22", shoe: "#f5f5f5" };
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#160a2e", frame = "#fdb927" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#fff4e0"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const Hoop = () => (<group position={[5.1, 0, -6.2]}>
  <Cyl p={[0.9, 3.4, -0.6]} rt={0.16} rb={0.2} h={6.8} color="#2a2a3a" line={1} />
  <Box p={[0.45, 6.55, -0.3]} s={[1.1, 0.18, 0.18]} color="#2a2a3a" line={1} />
  <Box p={[0, 6.6, 0]} s={[2.3, 1.55, 0.12]} color="#f5f7fa" line={1} />
  <Box p={[0, 6.35, 0.08]} s={[1.0, 0.75, 0.06]} color="#ff7a2a" line={0} />
  <Cyl p={[0, 5.85, 0.55]} rt={0.58} rb={0.58} h={0.09} color="#ff5a1a" line={0} />
  <Cyl p={[0, 5.35, 0.55]} rt={0.55} rb={0.34} h={0.95} color="#e8ecf2" line={0} />
</group>);
const Crowd = ({ t }: { t: number }) => (<>
  {[0, 1, 2].map((r) => <Box key={r} p={[0, 2.2 + r * 1.15, -11.5 - r * 1.1]} s={[24, 1.0, 1.0]} color={r % 2 ? "#241448" : "#1c0f3a"} line={0} />)}
  {Array.from({ length: 42 }, (_, i) => {
    const r = i % 3, x = -10.5 + (i * 1.73) % 21, bob = Math.abs(Math.sin(t * 3 + i * 1.7)) * 0.22;
    return <Ball key={i} p={[x, 3.05 + r * 1.15 + bob, -11.2 - r * 1.1]} r={0.34} color={["#fdb927", "#552583", "#f9a01b", "#e8c8a8", "#7ab8ff"][i % 5]} />;
  })}
</>);
const BallArc = ({ t }: { t: number }) => {
  // S5 shot: launch 31.67 -> swish 34.9, parabola to the rim at (5.1,5.9,-5.65)
  const k = clamp((t - 31.67) / 3.23);
  const x = lerp(-2.4, 5.1, k), z = lerp(-3.4, -5.65, k);
  const y = lerp(4.6, 5.9, k) + Math.sin(k * Math.PI) * 3.4 - (t > 34.9 ? Math.min(2.6, (t - 34.9) * 3.2) : 0);
  return <Ball p={[x, y, z]} r={0.42} color="#e86a1e" />;
};
const Cast = ({ t, f, seed, shot = false }: { t: number; f: number; seed: number; shot?: boolean }) => {
  const dx = (seed % 3 - 1) * 0.7, bounce = Math.abs(Math.sin(t * 4.2)) * 1.1;
  return (<>
    <Lights warm="#ffe8c0" />
    <Floor kind="carpet" a="#c88a4a" b="#b87a3e" unit={2.8} w={58} d={48} />
    <Box p={[0, 0.06, -3.8]} s={[15, 0.08, 0.22]} color="#f5f0e0" line={0} />
    <Box p={[-3.4, 0.06, -5.2]} s={[0.22, 0.08, 5.6]} color="#552583" line={0} />
    <Box p={[3.4, 0.06, -5.2]} s={[0.22, 0.08, 5.6]} color="#552583" line={0} />
    <Crowd t={t} /><Hoop />
    <Person p={[-2.7 + dx, 0, -3.6]} h={4.5} look={jazz} f={f} pose={{ mood: "grin", arms: "point", lookX: 0.7 }} />
    <Person p={[-4.7 + dx, 0, -4.6]} h={4.7} look={jazz2} f={f} pose={{ mood: "grin", arms: "chest", lookX: 0.6 }} />
    <Person p={[0.2 + dx, 0, -3.0]} h={4.35} look={laker} f={f} pose={{ mood: "shock", arms: "chest", lookX: 0.5 }} />
    <Person p={[2.6 + dx, 0, -4.8]} h={4.55} look={laker2} f={f} pose={{ mood: "shock", arms: "point", lookX: 0.4 }} />
    {shot ? <BallArc t={t} /> : <Ball p={[-1.7 + dx, 0.45 + bounce, -2.9]} r={0.42} color="#e86a1e" />}
  </>);
};
const B = ({ t, at, until, frame, lines }: { t: number; at: number; until: number; frame: string; lines: { t: string; s?: number; c?: string }[] }) => {
  const k = at <= 0 ? 1 : seg(t, at, at + 0.55, Easing.out(Easing.back(1.7)));
  return k > 0.02 && t < until ? <group position={[0, 12.8, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} frame={frame} lines={lines} /></group> : null;
};
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.6, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: b, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 58 }];
const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 8.89)} /><Cast t={t} f={f} seed={1} />
  <B t={t} at={0} until={2.77} frame="#fdb927" lines={[{ t: "1,098-1", s: 170, c: "#fdb927" }, { t: "LAKERS BLEW IT IN 10 SECONDS", s: 52, c: "#fff4e0" }]} />
  <B t={t} at={2.81} until={5.5} frame="#b18cff" lines={[{ t: "LED BY 5+", s: 118, c: "#fff4e0" }, { t: "FINAL 10 SECONDS", s: 84, c: "#d8c8ff" }]} />
  <B t={t} at={5.54} until={8.89} frame="#ff5a5a" lines={[{ t: "30 YEARS", s: 132, c: "#ff9a9a" }, { t: "BROKEN THURSDAY NIGHT", s: 62, c: "#fff4e0" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(8.89, 13.84)} /><Cast t={t} f={f} seed={2} />
  <B t={t} at={8.95} until={11.6} frame="#fdb927" lines={[{ t: "LAKERS +5", s: 124, c: "#fdb927" }, { t: "10.7 SECONDS LEFT", s: 76, c: "#fff4e0" }]} />
  <B t={t} at={11.66} until={13.84} frame="#2fd46a" lines={[{ t: "GAME OVER?", s: 118, c: "#8ae8a8" }, { t: "NOT QUITE...", s: 72, c: "#fff4e0" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(13.84, 19.14)} /><Cast t={t} f={f} seed={3} />
  <B t={t} at={13.9} until={16.1} frame="#f9a01b" lines={[{ t: "MARKKANEN", s: 104, c: "#fff4e0" }, { t: "SCORES!", s: 104, c: "#f9a01b" }]} />
  <B t={t} at={16.17} until={18.0} frame="#ff5a5a" lines={[{ t: "NURKIC STEALS", s: 92, c: "#ff9a9a" }, { t: "THE INBOUND!", s: 92, c: "#fff4e0" }]} />
  <B t={t} at={18.05} until={19.14} frame="#f9a01b" lines={[{ t: "118-117", s: 150, c: "#f9a01b" }, { t: "ONE POINT GAME", s: 62, c: "#fff4e0" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(19.14, 28.01)} /><Cast t={t} f={f} seed={4} />
  <B t={t} at={19.2} until={22.0} frame="#b18cff" lines={[{ t: "118-117", s: 124, c: "#d8c8ff" }, { t: "REAVES AT THE LINE", s: 66, c: "#fff4e0" }]} />
  <B t={t} at={22.05} until={24.9} frame="#fdb927" lines={[{ t: "4.2 SECONDS", s: 116, c: "#fdb927" }, { t: "TWO FREE THROWS", s: 72, c: "#fff4e0" }]} />
  <B t={t} at={24.95} until={28.01} frame="#ff5a5a" lines={[{ t: "ONE MADE,", s: 104, c: "#fff4e0" }, { t: "ONE MISSED!", s: 104, c: "#ff9a9a" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(28.01, 38.64)} /><Cast t={t} f={f} seed={5} shot />
  <B t={t} at={28.07} until={31.6} frame="#f9a01b" lines={[{ t: "GEORGE", s: 118, c: "#fff4e0" }, { t: "STEP-BACK...", s: 98, c: "#f9a01b" }]} />
  <B t={t} at={31.67} until={34.9} frame="#7ab8ff" lines={[{ t: "26-FOOT THREE", s: 96, c: "#8ae8ff" }, { t: "IN THE AIR...", s: 84, c: "#fff4e0" }]} />
  <B t={t} at={34.95} until={36.4} frame="#ff5a5a" lines={[{ t: "0.2 SECONDS!", s: 122, c: "#ff9a9a" }, { t: "IT DROPS!", s: 92, c: "#fff4e0" }]} />
  <B t={t} at={36.45} until={38.64} frame="#2fd46a" lines={[{ t: "UTAH 120-119", s: 104, c: "#8ae8a8" }, { t: "LAKERS LOSE!", s: 88, c: "#fff4e0" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(38.64, 53.12)} /><Cast t={t} f={f} seed={6} />
  <B t={t} at={38.7} until={41.5} frame="#b18cff" lines={[{ t: "REAVES 34", s: 118, c: "#d8c8ff" }, { t: "WASTED", s: 98, c: "#fff4e0" }]} />
  <B t={t} at={41.55} until={44.5} frame="#ff5a5a" lines={[{ t: "DONCIC OUT", s: 108, c: "#ff9a9a" }, { t: "RIGHT CALF INJURY", s: 64, c: "#fff4e0" }]} />
  <B t={t} at={44.55} until={47.5} frame="#f9a01b" lines={[{ t: "GEORGE 26 PTS", s: 96, c: "#f9a01b" }, { t: "+ 13 ASSISTS", s: 88, c: "#fff4e0" }]} />
  <B t={t} at={47.55} until={50.6} frame="#2fd46a" lines={[{ t: "MARKKANEN 24", s: 100, c: "#8ae8a8" }, { t: "BROKEN-HAND COMEBACK", s: 58, c: "#fff4e0" }]} />
  <B t={t} at={50.65} until={53.12} frame="#7ab8ff" lines={[{ t: "TRAILED BY 18!", s: 104, c: "#8ae8ff" }, { t: "IN THE THIRD QUARTER", s: 58, c: "#fff4e0" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(53.12, 60.49)} /><Cast t={t} f={f} seed={7} />
  <B t={t} at={53.18} until={56.1} frame="#fdb927" lines={[{ t: "THE PAYOFF", s: 112, c: "#fdb927" }, { t: "ACCORDING TO ELIAS", s: 66, c: "#fff4e0" }]} />
  <B t={t} at={56.17} until={58.7} frame="#ff5a5a" lines={[{ t: "1,098-1", s: 170, c: "#ff9a9a" }, { t: "IN THESE GAMES", s: 66, c: "#fff4e0" }]} />
  <B t={t} at={58.75} until={60.49} frame="#ff5a5a" lines={[{ t: "FIRST LOSS", s: 112, c: "#fff4e0" }, { t: "IN 30 YEARS", s: 112, c: "#ff9a9a" }]} />
</>);
const S8 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 61.9, 62.45, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(60.49, 63.7)} /><Cast t={t} f={f} seed={8} />
    <B t={t} at={60.55} until={63.7} frame="#fdb927" lines={[{ t: "THAT ONE LOSS", s: 104, c: "#fff4e0" }, { t: "HAPPENED.", s: 118, c: "#fdb927" }]} />
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#160a2e" fg="#fdb927" size={130} frame="#fdb927" /></group> : null}
  </>);
};
const CUTS = [0, 8.89, 13.84, 19.14, 28.01, 38.64, 53.12, 60.49, 63.7];
export const TdnV70: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1c0f3a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#241448">{(c) => <S2 {...c} />}</Scene>
      <Scene trans="zoom" start={CUTS[2]} end={CUTS[3]} bg="#0a1c38">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1c0f3a">{(c) => <S4 {...c} />}</Scene>
      <Scene trans="flash" start={CUTS[4]} end={CUTS[5]} bg="#0a2438">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#241448">{(c) => <S6 {...c} />}</Scene>
      <Scene trans="zoom" start={CUTS[6]} end={CUTS[7]} bg="#2e0f1c">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#160a2e" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(253,185,39,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
