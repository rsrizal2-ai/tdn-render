// TDN #71 — "2,215-Pound Shark. Atlantic Record."
// SHORT 10:00 slot, premake 12 Dec 2026. YouTube + Instagram.
// Magnus, male great white tagged by OCEARCH 5 Dec 2026 ~10 mi off
// Surf City, NC: 15 ft 11 in, est. 2,215 lb, largest male OCEARCH
// has tagged in the western North Atlantic (prev. Contender 13'9",
// ~1,650 lb). Age est. 35-45, still growing. Verified 12 Dec 2026
// (WVLT/Gray News 11 Dec; Gizmodo 9 Dec). Record is OCEARCH-tagged
// western N. Atlantic males only, not world largest. Hook-first,
// payoff near end. 720x1280 30fps, 1886 frames.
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#241408", frame = "#e8a33a" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#fff4e0"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);

// Giant great white: torpedo body, white belly, dorsal + tail fins, teeth.
const Shark = ({ t, x = 0.6, y = 3.6, z = -5.6, s = 1 }: { t: number; x?: number; y?: number; z?: number; s?: number }) => {
  const swim = Math.sin(t * 1.6) * 0.55, bob = Math.sin(t * 2.1) * 0.14, wag = Math.sin(t * 3.2) * 0.16;
  return (<group position={[x + swim, y + bob, z]} scale={[s, s, s]} rotation={[0, 0, wag * 0.35]}>
    <Ball p={[0, 0, 0]} r={1.55} color="#5a6b7d" s={[2.55, 1, 0.92]} />
    <Ball p={[0.35, -0.62, 0.12]} r={1.35} color="#eef2f5" s={[2.3, 0.72, 0.85]} />
    <Ball p={[3.55, -0.05, 0]} r={0.95} color="#66788c" s={[1.25, 0.88, 0.9]} />
    <Box p={[-0.25, 1.85, 0]} s={[1.15, 1.5, 0.16]} color="#4c5d6e" rot={[0, 0, -0.5]} line={1} />
    <group position={[-3.95, 0, 0]} rotation={[0, wag, 0]}>
      <Box p={[-0.75, 0.85, 0]} s={[1.7, 1.15, 0.15]} color="#4c5d6e" rot={[0, 0, 0.62]} line={1} />
      <Box p={[-0.7, -0.8, 0]} s={[1.5, 0.95, 0.15]} color="#54687c" rot={[0, 0, -0.58]} line={1} />
    </group>
    <Box p={[1.35, -1.25, 0.85]} s={[1.55, 0.14, 0.95]} color="#54687c" rot={[0.5, 0, -0.42]} line={1} />
    <Box p={[1.35, -1.25, -0.85]} s={[1.55, 0.14, 0.95]} color="#435465" rot={[-0.5, 0, -0.42]} line={1} />
    {[0, 1, 2, 3, 4, 5].map((i) => <Box key={i} p={[3.55 + i * 0.24, -0.78, 0.72]} s={[0.15, 0.34, 0.07]} color="#ffffff" line={0} />)}
    <Ball p={[3.75, 0.32, 0.82]} r={0.14} color="#101014" />
    <Cyl p={[-0.1, 2.62, 0]} rt={0.07} rb={0.07} h={0.55} color="#ffd36a" line={0} />
    <Ball p={[-0.1, 2.98, 0]} r={0.15} color="#ff5a5a" />
  </group>);
};
const Bubbles = ({ t, seed = 1 }: { t: number; seed?: number }) => (<>
  {Array.from({ length: 30 }, (_, i) => {
    const x = ((i * 41 + seed * 53) % 160) / 10 - 8, z = -2.4 - ((i * 29 + seed * 11) % 60) / 10;
    const y = 0.5 + ((i * 1.37 + t * (0.55 + (i % 4) * 0.14)) % 8.5), r = 0.09 + (i % 4) * 0.05;
    return <Ball key={i} p={[x, y, z]} r={r} color="#bfe8ff" ink={0.02} />;
  })}
  {Array.from({ length: 12 }, (_, i) => <Ball key={`c${i}`} p={[-7.5 + i * 1.35, 0.32, -3.4 - (i % 3) * 1.1]} r={0.42 + (i % 3) * 0.16} color={i % 2 ? "#ff8a6a" : "#2fae8a"} />)}
</>);
const Boat = ({ t }: { t: number }) => {
  const bob = Math.sin(t * 1.8) * 0.09;
  return (<group position={[-4.9, 6.55 + bob, -4.6]} rotation={[0, 0, Math.sin(t * 1.8) * 0.03]}>
    <Box p={[0, 0, 0]} s={[4.6, 0.85, 1.7]} color="#c8452c" line={1} />
    <Box p={[2.55, 0.28, 0]} s={[1.15, 0.6, 1.45]} color="#a83a24" rot={[0, 0, 0.35]} line={1} />
    <Box p={[-0.7, 0.95, 0]} s={[1.9, 1.1, 1.45]} color="#f2ead2" line={1} />
    <Box p={[-0.7, 1.05, 0.74]} s={[1.5, 0.62, 0.06]} color="#7ab8ff" line={0} />
    <Cyl p={[1.35, 1.55, 0]} rt={0.07} rb={0.07} h={2.3} color="#8c7048" line={0} />
    <Box p={[1.85, 2.35, 0]} s={[1.05, 0.62, 0.05]} color="#ffd36a" line={0} />
  </group>);
};
const res1: Look = { skin: "#c98a5e", body: "#1c5a8c", outfit: "suit", shirt: "#ffd36a", hair: "short", hairColor: "#241408", shoe: "#1c1c22" };
const res2: Look = { skin: "#8a5a3b", body: "#c8452c", outfit: "suit", shirt: "#f2ead2", hair: "bob", hairColor: "#14100c", shoe: "#1c1c22" };
const Cast = ({ t, f, seed, small = false }: { t: number; f: number; seed: number; small?: boolean }) => (<>
  <Lights warm="#cfeaff" />
  <Floor kind="carpet" a="#0e4a6e" b="#0a3a58" unit={2.8} w={58} d={48} />
  <Box p={[0, 7.35, -9.5]} s={[30, 0.35, 7]} color="#2a9ad8" line={0} />
  <Ball p={[6.6, 10.4, -12]} r={1.35} color="#ffd36a" />
  <Boat t={t} />
  <Shark t={t} s={small ? 0.72 : 1} />
  {small ? <Shark t={t + 2.4} x={-3.6} y={1.55} z={-7.4} s={0.5} /> : null}
  <Bubbles t={t} seed={seed} />
  <Person p={[-6.15, 7.0, -3.55]} h={3.1} look={res1} f={f} pose={{ mood: "shock", arms: "point", lookX: 0.7 }} />
  <Person p={[-3.55, 7.0, -3.7]} h={2.95} look={res2} f={f} pose={{ mood: "grin", arms: "chest", lookX: 0.6 }} />
</>);
const B = ({ t, at, until, frame, lines }: { t: number; at: number; until: number; frame: string; lines: { t: string; s?: number; c?: string }[] }) => {
  const k = at <= 0 ? 1 : seg(t, at, at + 0.55, Easing.out(Easing.back(1.7)));
  return k > 0.02 && t < until ? <group position={[0, 12.8, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} frame={frame} lines={lines} /></group> : null;
};
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.6, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: b, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 58 }];
const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 7.12)} /><Cast t={t} f={f} seed={1} />
  <B t={t} at={0} until={3.35} frame="#ffd36a" lines={[{ t: "2,215-POUND SHARK", s: 92, c: "#ffd36a" }, { t: "15 FT 11 IN", s: 104, c: "#fff4e0" }]} />
  <B t={t} at={3.45} until={7.05} frame="#ff5a5a" lines={[{ t: "ATLANTIC", s: 122, c: "#fff4e0" }, { t: "RECORD BROKEN", s: 92, c: "#ff9a9a" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(7.12, 13.52)} /><Cast t={t} f={f} seed={2} />
  <B t={t} at={7.22} until={10.35} frame="#7ab8ff" lines={[{ t: "MEET MAGNUS", s: 112, c: "#fff4e0" }, { t: "TAGGED DEC 5", s: 80, c: "#8ae8ff" }]} />
  <B t={t} at={10.45} until={13.45} frame="#ffd36a" lines={[{ t: "10 MILES OFF", s: 92, c: "#fff4e0" }, { t: "SURF CITY, N.C.", s: 88, c: "#ffd36a" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(13.52, 21.46)} /><Cast t={t} f={f} seed={3} />
  <B t={t} at={13.62} until={17.65} frame="#ff7a2a" lines={[{ t: "MORE THAN A TON", s: 92, c: "#ffb27a" }, { t: "OF GREAT WHITE", s: 84, c: "#fff4e0" }]} />
  <B t={t} at={17.75} until={21.39} frame="#ffd36a" lines={[{ t: "LARGEST MALE EVER", s: 78, c: "#fff4e0" }, { t: "TAGGED IN THE W. ATLANTIC", s: 58, c: "#ffd36a" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(21.46, 32.62)} /><Cast t={t} f={f} seed={4} small />
  <B t={t} at={21.56} until={25.6} frame="#7ab8ff" lines={[{ t: "OLD RECORD: CONTENDER", s: 64, c: "#8ae8ff" }, { t: "13 FT 9 IN - 1,650 LB", s: 72, c: "#fff4e0" }]} />
  <B t={t} at={25.7} until={29.0} frame="#ff5a5a" lines={[{ t: "MAGNUS BEATS HIM", s: 88, c: "#fff4e0" }, { t: "BY 2+ FEET", s: 104, c: "#ff9a9a" }]} />
  <B t={t} at={29.1} until={32.55} frame="#ffd36a" lines={[{ t: "NEARLY +560 LB", s: 104, c: "#ffd36a" }, { t: "HEAVIER", s: 92, c: "#fff4e0" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(32.62, 40.64)} /><Cast t={t} f={f} seed={5} small />
  <B t={t} at={32.72} until={36.7} frame="#2fd46a" lines={[{ t: "TYPICAL MALE", s: 92, c: "#fff4e0" }, { t: "11 TO 13 FEET", s: 96, c: "#8ae8a8" }]} />
  <B t={t} at={36.8} until={40.57} frame="#ff9ad8" lines={[{ t: "BUILT LIKE THE FEMALES", s: 66, c: "#fff4e0" }, { t: "15 TO 16 FEET", s: 96, c: "#ffb8e4" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(40.64, 48.58)} /><Cast t={t} f={f} seed={6} />
  <B t={t} at={40.74} until={42.65} frame="#ffd36a" lines={[{ t: "MAGNUS = GREAT", s: 92, c: "#ffd36a" }, { t: "IN LATIN", s: 84, c: "#fff4e0" }]} />
  <B t={t} at={42.75} until={45.9} frame="#7ab8ff" lines={[{ t: "CRUISING SOUTH", s: 96, c: "#fff4e0" }, { t: "TO BALD HEAD ISLAND", s: 62, c: "#8ae8ff" }]} />
  <B t={t} at={46.0} until={48.51} frame="#ff5a5a" lines={[{ t: "TAG PINGS AT", s: 92, c: "#fff4e0" }, { t: "THE SURFACE", s: 96, c: "#ff9a9a" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(48.58, 51.31)} /><Cast t={t} f={f} seed={7} />
  <B t={t} at={48.68} until={51.24} frame="#2fd46a" lines={[{ t: "FOLLOW HIM LIVE", s: 92, c: "#8ae8a8" }, { t: "OCEARCH TRACKER", s: 84, c: "#fff4e0" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(51.31, 57.96)} /><Cast t={t} f={f} seed={8} />
  <B t={t} at={51.41} until={54.6} frame="#ff7a2a" lines={[{ t: "AGE 35 TO 45", s: 108, c: "#ffb27a" }, { t: "YEARS OLD", s: 84, c: "#fff4e0" }]} />
  <B t={t} at={54.7} until={57.89} frame="#ffd36a" lines={[{ t: "AND STILL", s: 104, c: "#fff4e0" }, { t: "GROWING", s: 122, c: "#ffd36a" }]} />
</>);
const S9 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(57.96, 60.87)} /><Cast t={t} f={f} seed={9} />
  <B t={t} at={58.06} until={60.8} frame="#ff5a5a" lines={[{ t: "THE RECORD SHARK", s: 84, c: "#fff4e0" }, { t: "IS NOT FINISHED", s: 92, c: "#ff9a9a" }]} />
</>);
const S10 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 61.0, 61.55, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(60.87, 62.86)} /><Cast t={t} f={f} seed={10} />
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#0a2a42" fg="#ffd36a" size={130} frame="#2a9ad8" /></group> : null}
  </>);
};
const CUTS = [0, 7.12, 13.52, 21.46, 32.62, 40.64, 48.58, 51.31, 57.96, 60.87, 62.86];
export const TdnV71: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a3a58">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c4266">{(c) => <S2 {...c} />}</Scene>
      <Scene trans="zoom" start={CUTS[2]} end={CUTS[3]} bg="#08324e">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a3a58">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0c4266">{(c) => <S5 {...c} />}</Scene>
      <Scene trans="zoom" start={CUTS[5]} end={CUTS[6]} bg="#08324e">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a3a58">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0c4266">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#08324e">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#06283e" trans="zoom">{(c) => <S10 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(120,200,255,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
