// TDN #66 — "First Moons Beyond Our Solar System?"
// SHORT 04:00 slot, premake 11 Dec 2026. YouTube + Instagram.
// Three CANDIDATE exomoons around STORM 58 in the Orion Nebula (~1,500 ly),
// seen as four light dips by JWST; dust clumps not ruled out; fastest
// candidate crossed twice; team wants more Webb time. Candidate framing
// mandatory throughout. Verified 11 Dec 2026 (University of Cambridge,
// AAS Nova, both 9 Dec 2026). Hook-first, payoff near end.
// 9:16 720x1280 30fps, 1884 frames (62.69 s voiceover). Production only.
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
const astro: Look = { skin: "#c98f5f", body: "#243a6e", outfit: "suit", shirt: "#dbe8ff", hair: "bob", hairColor: "#2a1c12", shoe: "#0c0c12" };
const sci: Look = { skin: "#e8b98d", body: "#6e2a4a", outfit: "suit", shirt: "#f5f7fa", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#0a1030", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ t, at, until, frame, lines }: { t: number; at: number; until: number; frame?: string; lines: { t: string; s?: number; c?: string }[] }) => {
  const k = at <= 0 ? 1 : seg(t, at, at + 0.55, Easing.out(Easing.back(1.7)));
  return k > 0.02 && t < until ? <group position={[0, 12.8, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} frame={frame} lines={lines} /></group> : null;
};
const Stars = ({ seed = 1 }: { seed?: number }) => (<>
  {Array.from({ length: 90 }, (_, i) => {
    const x = ((i * 37 + seed * 53) % 240) / 10 - 12, y = ((i * 61 + seed * 29) % 130) / 10 + 1.5, s = 0.07 + ((i * 13) % 5) * 0.035;
    return <Box key={i} p={[x, y, -11.2]} s={[s, s, 0.05]} color={i % 4 === 0 ? "#ffd36a" : "#eaf2ff"} line={0} />;
  })}
</>);
const Telescope = ({ p = [3.9, 0, -5.2] as V3 }: { p?: V3 }) => (<group position={p}>
  <Cyl p={[0, 2.6, 0]} rt={1.15} h={4.6} color="#d8deea" line={1} />
  <Cyl p={[0, 5.0, 0]} rt={1.3} h={0.35} color="#c9a227" line={1} />
  <Box p={[-2.2, 2.4, 0]} s={[2.6, 1.5, 0.12]} color="#243a6e" line={1} />
  <Box p={[2.2, 2.4, 0]} s={[2.6, 1.5, 0.12]} color="#243a6e" line={1} />
  <Box p={[0, 0.35, 0]} s={[1.6, 0.7, 1.6]} color="#8a94aa" line={1} />
</group>);
const PlanetGrid = ({ dim = false }: { dim?: boolean }) => (<>
  {Array.from({ length: 18 }, (_, i) => {
    const x = -7.5 + (i % 6) * 3, y = 3.2 + Math.floor(i / 6) * 2.6;
    const cols = ["#7ab8ff", "#ff9a5a", "#8ae8a8", "#c99aff", "#ffd36a", "#ff7a9a"];
    return <Ball key={i} p={[x, y, -9.5]} r={0.85} color={dim ? "#3a4460" : cols[i % 6]} />;
  })}
</>);
const Hosts = ({ f, mood = "shock" }: { f: number; mood?: string }) => (<>
  <Person p={[-1.9, 0, -3.2]} h={4.6} look={astro} f={f} pose={{ mood: mood as never, arms: "point", lookX: 0.6 }} />
  <Person p={[-3.9, 0, -4.0]} h={4.3} look={sci} f={f} pose={{ mood: "grin", arms: "chest", lookX: 0.5 }} />
</>);
const Orbits = ({ t, glow = false }: { t: number; glow?: boolean }) => (<>
  <Ball p={[2.8, 5.6, -7.5]} r={1.9} color="#ff9a5a" />
  {[0, 1, 2].map((i) => {
    const a = t * (1.6 - i * 0.45) + i * 2.1, R = 2.9 + i * 1.15;
    return <Ball key={i} p={[2.8 + Math.cos(a) * R, 5.6 + Math.sin(a) * R * 0.55, -7.5 + Math.sin(a) * 0.8]} r={0.42 + i * 0.14} color={glow ? "#ffe9a8" : "#d8deea"} />;
  })}
</>);
const LightCurve = ({ t, at }: { t: number; at: number }) => (<>
  {Array.from({ length: 44 }, (_, i) => {
    const x = -8 + i * 0.37;
    const dip = [9, 18, 27, 36].some((d) => Math.abs(i - d) <= 1) ? 1.1 : 0;
    const on = t > at + i * 0.045;
    return on ? <Box key={i} p={[x, 6.4 - dip, -9.2]} s={[0.3, 0.3, 0.1]} color={dip ? "#ff5a5a" : "#8ae8ff"} line={0} /> : null;
  })}
</>);
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.6, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: b, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 58 }];
const Base = ({ t, f, seed, fa, fb, children }: Ctx & { seed: number; fa: string; fb: string; children?: React.ReactNode }) => (<>
  <Lights warm="#cfe0ff" />
  <Floor kind="tile" a={fa} b={fb} unit={2.6} w={58} d={48} />
  <Stars seed={seed} />
  {children}
  <Hosts f={f} />
</>);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 6.54)} />
  <Base t={t} f={f} seed={1} fa="#1a2450" fb="#141c40"><PlanetGrid /></Base>
  <B t={t} at={0} until={3.3} frame="#ffd36a" lines={[{ t: "6,500 ALIEN WORLDS", s: 64, c: "#ffd36a" }, { t: "ZERO MOONS", s: 96 }]} />
  <B t={t} at={3.37} until={6.48} frame="#7ab8ff" lines={[{ t: "UNTIL NOW...", s: 80 }, { t: "THREE CANDIDATES?", s: 64, c: "#8ae8ff" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(6.54, 15.64)} />
  <Base t={t} f={f} seed={2} fa="#22305e" fb="#1a264c"><PlanetGrid dim /></Base>
  <B t={t} at={6.7} until={10.6} lines={[{ t: "~6,500 PLANETS", s: 72 }, { t: "CONFIRMED", s: 88, c: "#ffd36a" }]} />
  <B t={t} at={10.7} until={13.2} frame="#ff5a5a" lines={[{ t: "MOONS KNOWN:", s: 72 }, { t: "ZERO", s: 104, c: "#ff8a8a" }]} />
  <B t={t} at={13.3} until={15.58} frame="#7ab8ff" lines={[{ t: "TOO SMALL,", s: 80 }, { t: "TOO DIM TO SEE", s: 64, c: "#8ae8ff" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(15.64, 26.6)} />
  <Base t={t} f={f} seed={3} fa="#2a1e56" fb="#201744">
    <Telescope />
    <Ball p={[3.4, 7.6, -9.8]} r={1.7} color="#c99aff" />
    <Ball p={[5.4, 6.4, -9.8]} r={1.1} color="#7ab8ff" />
    <Ball p={[1.8, 6.2, -9.8]} r={0.9} color="#ff7a9a" />
  </Base>
  <B t={t} at={15.8} until={20.4} lines={[{ t: "WEBB: ORION NEBULA", s: 60 }, { t: "1,500 LIGHT-YEARS", s: 64, c: "#ffd36a" }]} />
  <B t={t} at={20.5} until={26.54} frame="#ff9a5a" lines={[{ t: "STORM 58", s: 96, c: "#ffb27a" }, { t: "8.5x JUPITER'S MASS", s: 56 }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(26.6, 33.61)} />
  <Base t={t} f={f} seed={4} fa="#3e1c44" fb="#321636"><LightCurve t={t} at={26.8} /></Base>
  <B t={t} at={26.75} until={29.9} frame="#ff5a5a" lines={[{ t: "ITS LIGHT DIPPED", s: 64 }, { t: "FOUR TIMES", s: 88, c: "#ff8a8a" }]} />
  <B t={t} at={30.0} until={33.55} frame="#ffd36a" lines={[{ t: "STRONGEST EXOMOON", s: 60, c: "#ffd36a" }, { t: "SIGNALS EVER", s: 80 }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(33.61, 42.24)} />
  <Base t={t} f={f} seed={5} fa="#18304e" fb="#12263e"><Orbits t={t} /></Base>
  <B t={t} at={33.8} until={37.6} frame="#8ae8ff" lines={[{ t: "BEST EXPLANATION:", s: 60 }, { t: "3 CANDIDATE MOONS ?", s: 64, c: "#8ae8ff" }]} />
  <B t={t} at={37.7} until={42.18} lines={[{ t: "3-7x EARTH'S SIZE", s: 64, c: "#ffd36a" }, { t: "ORBITS: <1 TO ~3 DAYS", s: 56 }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(42.24, 53.07)} />
  <Base t={t} f={f} seed={6} fa="#1c344e" fb="#162a40">
    <LightCurve t={t} at={42.4} />
    {Array.from({ length: 14 }, (_, i) => <Ball key={i} p={[-6 + (i % 7) * 2, 3.4 + Math.floor(i / 7) * 1.6, -8.6]} r={0.34} color="#9a8a7a" />)}
  </Base>
  <B t={t} at={42.4} until={46.4} frame="#ff9a5a" lines={[{ t: "BUT THE CATCH:", s: 72 }, { t: "DUST CLUMPS?", s: 88, c: "#ffb27a" }]} />
  <B t={t} at={46.5} until={50.0} frame="#7ab8ff" lines={[{ t: "SMOOTH, SYMMETRICAL", s: 56 }, { t: "DIPS FAVOUR MOONS", s: 64, c: "#8ae8ff" }]} />
  <B t={t} at={50.1} until={53.0} lines={[{ t: "FASTEST CANDIDATE:", s: 60 }, { t: "CROSSED TWICE", s: 80, c: "#ffd36a" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(53.07, 57.1)} />
  <Base t={t} f={f} seed={7} fa="#1a2450" fb="#141c40"><Telescope /></Base>
  <B t={t} at={53.2} until={57.04} frame="#7ab8ff" lines={[{ t: "MORE WEBB TIME:", s: 68 }, { t: "ONE MORE DIP?", s: 84, c: "#8ae8ff" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(57.1, 61.13)} />
  <Base t={t} f={f} seed={8} fa="#2a1e56" fb="#201744"><Orbits t={t} glow /></Base>
  <B t={t} at={57.25} until={61.07} frame="#ffd36a" lines={[{ t: "IF CONFIRMED: FIRST", s: 56 }, { t: "MOONS BEYOND OUR", s: 64, c: "#ffd36a" }, { t: "SOLAR SYSTEM?", s: 72 }]} />
</>);
const S9 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 61.2, 61.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K(61.13, 62.69)} />
    <Base t={t} f={f} seed={9} fa="#1a2450" fb="#141c40"><Orbits t={t} glow /></Base>
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={130} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 6.54, 15.64, 26.6, 33.61, 42.24, 53.07, 57.1, 61.13, 62.69];
export const TdnV66: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1030">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101a44">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#160f38" trans="zoom">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#2a1030">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0c1e3a">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#10243a">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a1030">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#160f38" trans="flash">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#0a1030" trans="zoom">{(c) => <S9 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(120,160,255,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
