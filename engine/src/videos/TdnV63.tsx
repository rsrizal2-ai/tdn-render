// TDN #63 — "570 Light-Years Apart"
// SHORT 10:00 slot, premake 10 Dec 2026. YouTube + Instagram.
// NASA Chandra confirmed 9 Dec 2026 the tightest supermassive black hole
// pair in the young universe: MG B2016+112, ~570 light-years apart
// (projected), universe ~2 billion years old, each >=10 million solar
// masses (MUSE estimates >=15M and >=20-23M). Seen via gravitational
// lensing. Two galaxies merged; pair not yet gravitationally bound;
// must shrink to well under 100 light-years, then gravitational waves
// and a merger over ~2 billion years.
// Verified 10 Dec 2026 (Chandra/Harvard press release 9 Dec 2026;
// Phys.org MUSE study report). Hook-first, payoff near end.
// 9:16 720x1280 30fps, 1815 frames (60.39 s voiceover). Production only.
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
const sci: Look = { skin: "#e8b98d", body: "#5a2a6e", outfit: "suit", shirt: "#f5f7fa", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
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
const Stars = ({ seed = 1 }: { seed?: number }) => (<>
  {Array.from({ length: 90 }, (_, i) => {
    const x = ((i * 37 + seed * 53) % 240) / 10 - 12, y = ((i * 61 + seed * 29) % 130) / 10 + 1.5, s = 0.07 + ((i * 13) % 5) * 0.035;
    return <Box key={i} p={[x, y, -11.2]} s={[s, s, 0.05]} color={i % 4 === 0 ? "#ffd36a" : "#eaf2ff"} line={0} />;
  })}
</>);
// Twin black holes: black sphere + tilted glowing accretion disc + jet.
const Hole = ({ p, r = 1.15, disc = "#ff9a3a" }: { p: V3; r?: number; disc?: string }) => (<group position={p}>
  <Cyl p={[0, 0, -0.15]} rt={r * 1.9} h={0.16} color={disc} line={1} rot={[1.15, 0, 0.25]} />
  <Cyl p={[0, 0, -0.1]} rt={r * 1.45} h={0.14} color="#ffd36a" line={1} rot={[1.15, 0, 0.25]} />
  <Ball p={[0, 0, 0]} r={r} color="#05050c" />
  <Cyl p={[0, r * 1.9, 0]} rt={0.14} rb={0.34} h={r * 1.7} color="#8ae8ff" line={0} />
</group>);
const Pair = () => (<>
  <Hole p={[1.3, 3.5, -5.6]} r={1.25} />
  <Hole p={[4.4, 5.3, -6.4]} r={0.95} disc="#ff6a8a" />
</>);

const K1: Key[] = [{ t: 0, pos: [0, 4.6, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: 6.2, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 58 }];
const S1 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 0.0, 0.55, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 3.48, 4.03, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} />
    <Lights warm="#cfe0ff" />
    <Floor kind="tile" a="#1a2450" b="#141c40" unit={2.6} w={58} d={48} />
    <Stars seed={1} />
    <Pair />
    <Person p={[-1.8,0,-3.2]} h={4.6} look={astro} f={f} pose={{mood:"shock",arms:"point",lookX:0.6}} />
    <Person p={[-4.0,0,-4.0]} h={4.3} look={sci} f={f} pose={{mood:"grin",arms:"chest",lookX:0.5}} />
    {b0K > 0.02 && t < 3.4 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#ffd36a" lines={[{ t: "570 LIGHT-YEARS", s: 88, c: "#ffd36a" }, { t: "APART", s: 140, c: "#f5f7fa" }]} /></group> : null}
    {b1K > 0.02 && t < 6.12 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#7ab8ff" lines={[{ t: "TWO SUPERMASSIVE", s: 64, c: "#f5f7fa" }, { t: "BLACK HOLES", s: 88, c: "#8ae8ff" }]} /></group> : null}
  </>);
};
const K2: Key[] = [{ t: 6.2, pos: [0, 4.6, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: 15.19, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 58 }];
const S2 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 6.35, 6.9, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 11.5, 12.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} />
    <Lights warm="#cfe0ff" />
    <Floor kind="tile" a="#22305e" b="#1a264c" unit={2.6} w={58} d={48} />
    <Stars seed={2} />
    <Pair />
    <Person p={[-1.8,0,-3.2]} h={4.6} look={astro} f={f} pose={{mood:"grin",arms:"point",lookX:0.6}} />
    <Person p={[-4.0,0,-4.0]} h={4.3} look={sci} f={f} pose={{mood:"grin",arms:"chest",lookX:0.5}} />
    {b0K > 0.02 && t < 11.3 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#c9a227" lines={[{ t: "NASA CHANDRA", s: 84, c: "#f5f7fa" }, { t: "CONFIRMS IT", s: 84, c: "#ffd36a" }]} /></group> : null}
    {b1K > 0.02 && t < 15.1 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#7ab8ff" lines={[{ t: "UNIVERSE: ONLY", s: 68, c: "#f5f7fa" }, { t: "2 BILLION YEARS OLD", s: 56, c: "#8ae8ff" }]} /></group> : null}
  </>);
};
const K3: Key[] = [{ t: 15.19, pos: [0, 4.6, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: 22.92, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 58 }];
const S3 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 15.35, 15.9, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 18.9, 19.45, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 21.75, 22.3, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} />
    <Lights warm="#cfe0ff" />
    <Floor kind="tile" a="#2a1e56" b="#201744" unit={2.6} w={58} d={48} />
    <Stars seed={3} />
    <Pair />
    <Person p={[-1.8,0,-3.2]} h={4.6} look={astro} f={f} pose={{mood:"shock",arms:"point",lookX:0.6}} />
    <Person p={[-4.0,0,-4.0]} h={4.3} look={sci} f={f} pose={{mood:"grin",arms:"chest",lookX:0.5}} />
    {b0K > 0.02 && t < 18.65 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#ffd36a" lines={[{ t: "EACH: 10 MILLION+", s: 60, c: "#ffd36a" }, { t: "TIMES THE SUN", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {b1K > 0.02 && t < 21.55 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#ff9a5a" lines={[{ t: "ONE: UP TO", s: 76, c: "#f5f7fa" }, { t: "23M SOLAR MASSES", s: 58, c: "#ffb27a" }]} /></group> : null}
    {b2K > 0.02 && t < 22.85 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#2fd46a" lines={[{ t: "BOTH STILL", s: 80, c: "#f5f7fa" }, { t: "GROWING", s: 88, c: "#8ae8a8" }]} /></group> : null}
  </>);
};
const K4: Key[] = [{ t: 22.92, pos: [0, 4.6, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: 33.07, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 58 }];
const S4 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 23.05, 23.6, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 26.8, 27.35, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 29.6, 30.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} />
    <Lights warm="#cfe0ff" />
    <Floor kind="tile" a="#3e1c44" b="#321636" unit={2.6} w={58} d={48} />
    <Stars seed={4} />
    <Pair />
    <Person p={[-1.8,0,-3.2]} h={4.6} look={astro} f={f} pose={{mood:"grin",arms:"point",lookX:0.6}} />
    <Person p={[-4.0,0,-4.0]} h={4.3} look={sci} f={f} pose={{mood:"grin",arms:"chest",lookX:0.5}} />
    {b0K > 0.02 && t < 26.55 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#7ab8ff" lines={[{ t: "TOO FAR TO", s: 80, c: "#f5f7fa" }, { t: "SEPARATE ALONE", s: 64, c: "#8ae8ff" }]} /></group> : null}
    {b1K > 0.02 && t < 29.45 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#c9a227" lines={[{ t: "A GALAXY BENDS", s: 68, c: "#f5f7fa" }, { t: "THEIR LIGHT", s: 84, c: "#ffd36a" }]} /></group> : null}
    {b2K > 0.02 && t < 33.0 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#ffd36a" lines={[{ t: "A NATURAL", s: 84, c: "#f5f7fa" }, { t: "COSMIC LENS", s: 84, c: "#ffd36a" }]} /></group> : null}
  </>);
};
const K5: Key[] = [{ t: 33.07, pos: [0, 4.6, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: 42.35, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 58 }];
const S5 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 33.2, 33.75, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 36.7, 37.25, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 38.4, 38.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} />
    <Lights warm="#cfe0ff" />
    <Floor kind="tile" a="#18304e" b="#12263e" unit={2.6} w={58} d={48} />
    <Stars seed={5} />
    <Pair />
    <Person p={[-1.8,0,-3.2]} h={4.6} look={astro} f={f} pose={{mood:"shock",arms:"point",lookX:0.6}} />
    <Person p={[-4.0,0,-4.0]} h={4.3} look={sci} f={f} pose={{mood:"grin",arms:"chest",lookX:0.5}} />
    {b0K > 0.02 && t < 36.55 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#ff9a5a" lines={[{ t: "TWO GALAXIES", s: 80, c: "#f5f7fa" }, { t: "COLLIDED", s: 92, c: "#ffb27a" }]} /></group> : null}
    {b1K > 0.02 && t < 38.3 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#7ab8ff" lines={[{ t: "EACH CARRIED A", s: 64, c: "#f5f7fa" }, { t: "BLACK HOLE", s: 84, c: "#8ae8ff" }]} /></group> : null}
    {b2K > 0.02 && t < 42.28 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#2fd46a" lines={[{ t: "GRAVITY DRAGGED", s: 64, c: "#f5f7fa" }, { t: "THEM INWARD", s: 76, c: "#8ae8a8" }]} /></group> : null}
  </>);
};
const K6: Key[] = [{ t: 42.35, pos: [0, 4.6, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: 58.93, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 58 }];
const S6 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 42.5, 43.05, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 45.85, 46.4, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 50.1, 50.65, Easing.out(Easing.back(1.7)));
  const b3K = seg(t, 54.0, 54.55, Easing.out(Easing.back(1.7)));
  const b4K = seg(t, 56.55, 57.1, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#cfe0ff" />
    <Floor kind="tile" a="#1c344e" b="#162a40" unit={2.6} w={58} d={48} />
    <Stars seed={6} />
    <Pair />
    <Person p={[-1.8,0,-3.2]} h={4.6} look={astro} f={f} pose={{mood:"shock",arms:"point",lookX:0.6}} />
    <Person p={[-4.0,0,-4.0]} h={4.3} look={sci} f={f} pose={{mood:"grin",arms:"chest",lookX:0.5}} />
    {b0K > 0.02 && t < 45.6 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#ff5a5a" lines={[{ t: "NOT YET BOUND", s: 76, c: "#f5f7fa" }, { t: "TO EACH OTHER", s: 68, c: "#ff9a9a" }]} /></group> : null}
    {b1K > 0.02 && t < 49.9 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#ffd36a" lines={[{ t: "MUST SHRINK UNDER", s: 60, c: "#f5f7fa" }, { t: "100 LIGHT-YEARS", s: 72, c: "#ffd36a" }]} /></group> : null}
    {b2K > 0.02 && t < 53.9 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#7ab8ff" lines={[{ t: "GRAVITATIONAL", s: 72, c: "#8ae8ff" }, { t: "WAVES", s: 96, c: "#f5f7fa" }]} /></group> : null}
    {b3K > 0.02 && t < 56.45 ? <group position={[0, 12.8, -10.2]} scale={[b3K, b3K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#ff9a5a" lines={[{ t: "MERGE INTO ONE", s: 68, c: "#f5f7fa" }, { t: "BIGGER HOLE", s: 84, c: "#ffb27a" }]} /></group> : null}
    {b4K > 0.02 && t < 58.86 ? <group position={[0, 12.8, -10.2]} scale={[b4K, b4K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#ffd36a" lines={[{ t: "~2 BILLION YEARS", s: 64, c: "#ffd36a" }, { t: "TO MERGE", s: 88, c: "#f5f7fa" }]} /></group> : null}
  </>);
};
const K7: Key[] = [{ t: 58.93, pos: [0, 4.6, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: 60.39, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 58 }];
const S7 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 58.98, 59.53, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#cfe0ff" />
    <Floor kind="tile" a="#1a2450" b="#141c40" unit={2.6} w={58} d={48} />
    <Stars seed={7} />
    <Pair />
    <Person p={[-1.8,0,-3.2]} h={4.6} look={astro} f={f} pose={{mood:"grin",arms:"point",lookX:0.6}} />
    <Person p={[-4.0,0,-4.0]} h={4.3} look={sci} f={f} pose={{mood:"grin",arms:"chest",lookX:0.5}} />
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={130} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 6.2, 15.19, 22.92, 33.07, 42.35, 58.93, 60.39];
export const TdnV63: React.FC = () => {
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
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a1030" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(120,160,255,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
