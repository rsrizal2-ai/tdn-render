// TDN #61 — "300 Million Stars. One Image."
// SHORT 22:00 slot, premake 9 Dec 2026. YouTube ONLY (no IG/TikTok/FB).
// NASA released the first seven science images from the Nancy Grace Roman
// Space Telescope on 7 Dec 2026 (AGU, San Francisco). Milky Way core mosaic:
// 28 fields, >10 billion pixels, ~300 million stars, ~26,000 light-years.
// Carina Cosmic Cliffs: 1.3 billion pixels, ~2.5 million stars; Isaacman
// called it relatively modest by Roman standards. Mirror ~Hubble size, field
// of view >=100x Hubble, surveys ~1,000x faster. Launched 30 Aug 2026 early
// and under budget; fuel for at least 22 years vs planned 10. Full science
// operations begin in January.
// Verified 9 Dec 2026 (Scientific American, Astronomy.com, Smithsonian).
// Hook-first: 300 MILLION STARS / ONE IMAGE frame one; payoff near end.
// 9:16 720x1280 30fps, 1997 frames (66.49 s voiceover). Production only.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane } from "../style/toon";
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
const Telescope = ({ p = [4.8, 0, -5.2] as V3 }: { p?: V3 }) => (<group position={p}>
  <Cyl p={[0, 2.6, 0]} rt={1.15} h={4.6} color="#d8deea" line={1} />
  <Cyl p={[0, 5.0, 0]} rt={1.3} h={0.35} color="#c9a227" line={1} />
  <Box p={[-2.2, 2.4, 0]} s={[2.6, 1.5, 0.12]} color="#243a6e" line={1} />
  <Box p={[2.2, 2.4, 0]} s={[2.6, 1.5, 0.12]} color="#243a6e" line={1} />
  <Box p={[0, 0.35, 0]} s={[1.6, 0.7, 1.6]} color="#8a94aa" line={1} />
</group>);

const K1: Key[] = [{ t: 0, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 5.75, pos: [0, 4.2, 16.2], look: [0, 4.6, -6], fov: 58 }];
const S1 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 0.0, 0.55, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 2.62, 3.17, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} />
    <Lights warm="#cfe0ff" />
    <Floor kind="tile" a="#1a2450" b="#141c40" unit={2.6} w={58} d={48} />
    <Stars seed={1} />
    <Telescope />
    <Person p={[-3.6,0,-3.2]} h={3.8} look={astro} f={f} pose={{mood:"shock",arms:"point",lookX:0.6}} />
    <Person p={[-6.8,0,-4.0]} h={3.6} look={sci} f={f} pose={{mood:"grin",arms:"chest",lookX:0.5}} />
    {b0K > 0.02 && t < 2.55 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#ffd36a" lines={[{ t: "300 MILLION STARS", s: 72, c: "#ffd36a" }, { t: "ONE IMAGE", s: 96, c: "#f5f7fa" }]} /></group> : null}
    {b1K > 0.02 && t < 5.68 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#7ab8ff" lines={[{ t: "JUST THE", s: 80, c: "#f5f7fa" }, { t: "BEGINNING", s: 88, c: "#8ae8ff" }]} /></group> : null}
  </>);
};
const K2: Key[] = [{ t: 5.75, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 14.48, pos: [0, 4.2, 16.2], look: [0, 4.6, -6], fov: 58 }];
const S2 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 5.9, 6.45, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 10.3, 10.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} />
    <Lights warm="#cfe0ff" />
    <Floor kind="tile" a="#22305e" b="#1a264c" unit={2.6} w={58} d={48} />
    <Stars seed={2} />
    <Telescope />
    <Person p={[-3.6,0,-3.2]} h={3.8} look={astro} f={f} pose={{mood:"grin",arms:"point",lookX:0.6}} />
    <Person p={[-6.8,0,-4.0]} h={3.6} look={sci} f={f} pose={{mood:"grin",arms:"chest",lookX:0.5}} />
    {b0K > 0.02 && t < 10.2 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#c9a227" lines={[{ t: "NASA: FIRST 7", s: 72, c: "#f5f7fa" }, { t: "SCIENCE IMAGES", s: 72, c: "#ffd36a" }]} /></group> : null}
    {b1K > 0.02 && t < 14.4 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#7ab8ff" lines={[{ t: "ROMAN SPACE", s: 80, c: "#f5f7fa" }, { t: "TELESCOPE", s: 88, c: "#8ae8ff" }]} /></group> : null}
  </>);
};
const K3: Key[] = [{ t: 14.48, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 26.99, pos: [0, 4.2, 16.2], look: [0, 4.6, -6], fov: 58 }];
const S3 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 14.65, 15.2, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 20.05, 20.6, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 23.9, 24.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} />
    <Lights warm="#cfe0ff" />
    <Floor kind="tile" a="#2a1e56" b="#201744" unit={2.6} w={58} d={48} />
    <Stars seed={3} />
    <Telescope />
    <Person p={[-3.6,0,-3.2]} h={3.8} look={astro} f={f} pose={{mood:"shock",arms:"point",lookX:0.6}} />
    <Person p={[-6.8,0,-4.0]} h={3.6} look={sci} f={f} pose={{mood:"grin",arms:"chest",lookX:0.5}} />
    {b0K > 0.02 && t < 19.9 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#c9a227" lines={[{ t: "MILKY WAY HEART", s: 68, c: "#f5f7fa" }, { t: "26,000 LIGHT-YEARS", s: 60, c: "#ffd36a" }]} /></group> : null}
    {b1K > 0.02 && t < 23.8 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#7ab8ff" lines={[{ t: "28 VIEWS", s: 88, c: "#f5f7fa" }, { t: "10 BILLION PIXELS", s: 60, c: "#8ae8ff" }]} /></group> : null}
    {b2K > 0.02 && t < 26.9 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#ffd36a" lines={[{ t: "300 MILLION", s: 88, c: "#ffd36a" }, { t: "STARS, ONE FRAME", s: 60, c: "#f5f7fa" }]} /></group> : null}
  </>);
};
const K4: Key[] = [{ t: 26.99, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 39.89, pos: [0, 4.2, 16.2], look: [0, 4.6, -6], fov: 58 }];
const S4 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 27.15, 27.7, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 32.6, 33.15, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 35.9, 36.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} />
    <Lights warm="#cfe0ff" />
    <Floor kind="tile" a="#3e1c44" b="#321636" unit={2.6} w={58} d={48} />
    <Stars seed={4} />
    <Telescope />
    <Person p={[-3.6,0,-3.2]} h={3.8} look={astro} f={f} pose={{mood:"grin",arms:"point",lookX:0.6}} />
    <Person p={[-6.8,0,-4.0]} h={3.6} look={sci} f={f} pose={{mood:"grin",arms:"chest",lookX:0.5}} />
    {b0K > 0.02 && t < 32.5 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#ff9a5a" lines={[{ t: "CARINA: COSMIC", s: 68, c: "#f5f7fa" }, { t: "CLIFFS", s: 96, c: "#ffb27a" }]} /></group> : null}
    {b1K > 0.02 && t < 35.8 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#c9a227" lines={[{ t: "1.3 BILLION PIXELS", s: 60, c: "#ffd36a" }, { t: "2.5 MILLION STARS", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 && t < 39.8 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#7ab8ff" lines={[{ t: "ISAACMAN:", s: 76, c: "#f5f7fa" }, { t: "RELATIVELY MODEST", s: 56, c: "#8ae8ff" }]} /></group> : null}
  </>);
};
const K5: Key[] = [{ t: 39.89, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 50.45, pos: [0, 4.2, 16.2], look: [0, 4.6, -6], fov: 58 }];
const S5 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 40.05, 40.6, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 43.7, 44.25, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 47.0, 47.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} />
    <Lights warm="#cfe0ff" />
    <Floor kind="tile" a="#18304e" b="#12263e" unit={2.6} w={58} d={48} />
    <Stars seed={5} />
    <Telescope />
    <Person p={[-3.6,0,-3.2]} h={3.8} look={astro} f={f} pose={{mood:"shock",arms:"point",lookX:0.6}} />
    <Person p={[-6.8,0,-4.0]} h={3.6} look={sci} f={f} pose={{mood:"grin",arms:"chest",lookX:0.5}} />
    {b0K > 0.02 && t < 43.6 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#c9a227" lines={[{ t: "SAME MIRROR SIZE", s: 64, c: "#f5f7fa" }, { t: "AS HUBBLE", s: 88, c: "#ffd36a" }]} /></group> : null}
    {b1K > 0.02 && t < 46.9 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#2fd46a" lines={[{ t: "VIEW: 100x", s: 88, c: "#8ae8a8" }, { t: "WIDER", s: 88, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 && t < 50.38 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#2fd46a" lines={[{ t: "SURVEYS ~1,000x", s: 64, c: "#f5f7fa" }, { t: "FASTER", s: 96, c: "#8ae8a8" }]} /></group> : null}
  </>);
};
const K6: Key[] = [{ t: 50.45, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 60.01, pos: [0, 4.2, 16.2], look: [0, 4.6, -6], fov: 58 }];
const S6 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 50.6, 51.15, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 54.9, 55.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#cfe0ff" />
    <Floor kind="tile" a="#1c344e" b="#162a40" unit={2.6} w={58} d={48} />
    <Stars seed={6} />
    <Telescope />
    <Person p={[-3.6,0,-3.2]} h={3.8} look={astro} f={f} pose={{mood:"grin",arms:"point",lookX:0.6}} />
    <Person p={[-6.8,0,-4.0]} h={3.6} look={sci} f={f} pose={{mood:"grin",arms:"chest",lookX:0.5}} />
    {b0K > 0.02 && t < 54.8 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#c9a227" lines={[{ t: "LAUNCHED AUG 30", s: 68, c: "#f5f7fa" }, { t: "EARLY, UNDER BUDGET", s: 56, c: "#ffd36a" }]} /></group> : null}
    {b1K > 0.02 && t < 60.0 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#ffd36a" lines={[{ t: "FUEL FOR 22 YEARS", s: 64, c: "#ffd36a" }, { t: "PLANNED: 10", s: 80, c: "#f5f7fa" }]} /></group> : null}
  </>);
};
const K7: Key[] = [{ t: 60.01, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 66.49, pos: [0, 4.2, 16.2], look: [0, 4.6, -6], fov: 58 }];
const S7 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 60.15, 60.7, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 62.3, 62.85, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 65.08, 65.63, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#cfe0ff" />
    <Floor kind="tile" a="#1a2450" b="#141c40" unit={2.6} w={58} d={48} />
    <Stars seed={7} />
    <Telescope />
    <Person p={[-3.6,0,-3.2]} h={3.8} look={astro} f={f} pose={{mood:"shock",arms:"point",lookX:0.6}} />
    <Person p={[-6.8,0,-4.0]} h={3.6} look={sci} f={f} pose={{mood:"grin",arms:"chest",lookX:0.5}} />
    {b0K > 0.02 && t < 62.2 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#7ab8ff" lines={[{ t: "FULL SCIENCE", s: 80, c: "#f5f7fa" }, { t: "BEGINS IN JANUARY", s: 56, c: "#8ae8ff" }]} /></group> : null}
    {b1K > 0.02 && t < 65.0 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} frame="#ffd36a" lines={[{ t: "300 MILLION STARS", s: 64, c: "#ffd36a" }, { t: "WAS THE WARM-UP", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={130} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 5.75, 14.48, 26.99, 39.89, 50.45, 60.01, 66.49];
export const TdnV61: React.FC = () => {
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
