// TDN #62 — "Velociraptor Was Wrong for 100 Years"
// SHORT 04:00 slot, premake 10 Dec 2026. YouTube + Instagram.
// PNAS study (7 Dec 2026, AMNH + Stony Brook): Gobi fossils long called
// Velociraptor mongoliensis (holotype found 1923) are four species:
// V. mongoliensis, V. galtuul (Mongolian for volcano), V. djadokhtari,
// and new genus Pterolestes fenex ("feather thief", quill knobs).
// Statistical algorithm on early-life skull traits (nerve/blood-vessel
// positions). Lead author James Napoli: like thinking lions, tigers and
// leopards were the same cat. Verified 10 Dec 2026 (AMNH, Phys.org,
// Stony Brook). Hook-first; payoff near end. 720x1280 30fps, 2136 frames.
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
const paleo: Look = { skin: "#c98f5f", body: "#8a5a2a", outfit: "suit", shirt: "#f5e8d0", hair: "short", hairColor: "#2a1c12", shoe: "#0c0c12" };
const sci: Look = { skin: "#e8b98d", body: "#2a6e5a", outfit: "suit", shirt: "#f5f7fa", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#2a1408", frame = "#ffd36a" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ t, a, b, lines, frame = "#ffd36a" }: { t: number; a: number; b: number; lines: { t: string; s?: number; c?: string }[]; frame?: string }) => {
  const k = seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
  return k > 0.02 && t < b ? <group position={[0, 12.8, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} frame={frame} lines={lines} /></group> : null;
};
const Dunes = ({ seed = 1 }: { seed?: number }) => (<>
  {Array.from({ length: 7 }, (_, i) => (
    <Box key={i} p={[-12 + i * 4 + (seed % 3), 0.5 + (i % 3) * 0.35, -11 + (i % 2)]} s={[5.5, 1 + (i % 3) * 0.7, 1.2]} color={i % 2 ? "#c97a3a" : "#b8642e"} line={1} />
  ))}
  <Cyl p={[8.5, 10.5, -11]} rt={1.5} h={0.3} color="#ffd36a" line={0} />
</>);
const Raptor = ({ p = [3.4, 0, -5.0] as V3, color = "#3a8a4a", belly = "#d8e8b0", s = 1 }: { p?: V3; color?: string; belly?: string; s?: number }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 2.5, 0]} s={[3.4, 1.5, 1.1]} color={color} line={1} />
    <Box p={[0.2, 2.0, 0.35]} s={[2.8, 0.8, 0.5]} color={belly} line={0} />
    <Box p={[-2.7, 2.9, 0]} s={[2.6, 0.55, 0.6]} color={color} line={1} />
    <Box p={[-4.4, 3.3, 0]} s={[1.4, 0.32, 0.4]} color={color} line={1} />
    <Box p={[1.9, 3.5, 0]} s={[0.8, 1.4, 0.8]} color={color} line={1} />
    <Box p={[2.7, 4.3, 0]} s={[1.7, 0.85, 0.9]} color={color} line={1} />
    <Box p={[3.7, 4.1, 0]} s={[0.9, 0.45, 0.7]} color={belly} line={1} />
    <Box p={[2.9, 4.55, 0.48]} s={[0.28, 0.28, 0.1]} color="#101010" line={0} />
    <Box p={[1.2, 2.2, 0.65]} s={[0.35, 1.1, 0.35]} color={color} line={1} />
    <Box p={[-0.7, 1.15, 0.35]} s={[0.55, 2.3, 0.55]} color={color} line={1} />
    <Box p={[0.7, 1.15, -0.35]} s={[0.55, 2.3, 0.55]} color={color} line={1} />
    <Box p={[-0.35, 0.12, 0.35]} s={[1.2, 0.24, 0.5]} color={belly} line={1} />
    <Box p={[1.05, 0.12, -0.35]} s={[1.2, 0.24, 0.5]} color={belly} line={1} />
    <Box p={[0.35, 0.45, 0.35]} s={[0.22, 0.7, 0.22]} color="#f5f7fa" line={1} />
  </group>
);
const Cast = ({ f, mood = "shock" }: { f: number; mood?: string }) => (<>
  <Person p={[-2.8, 0, -3.2]} h={4.6} look={paleo} f={f} pose={{ mood: mood as never, arms: "point", lookX: 0.6 }} />
  <Person p={[-5.0, 0, -4.0]} h={4.3} look={sci} f={f} pose={{ mood: "grin", arms: "chest", lookX: 0.5 }} />
</>);
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.6, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: b, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 3.99)} /><Lights warm="#ffe0b8" />
  <Floor kind="tile" a="#d89a55" b="#c9853f" unit={2.6} w={58} d={48} />
  <Dunes seed={1} /><Raptor /><Cast f={f} />
  <B t={t} a={0} b={1.85} lines={[{ t: "100 YEARS", s: 104, c: "#ffd36a" }, { t: "ONE DINOSAUR", s: 76, c: "#f5f7fa" }]} />
  <B t={t} a={1.95} b={3.92} frame="#ff7a5a" lines={[{ t: "SPLIT INTO", s: 84, c: "#f5f7fa" }, { t: "FOUR!", s: 110, c: "#ff9a5a" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(3.99, 18.23)} /><Lights warm="#ffe0b8" />
  <Floor kind="tile" a="#cf8f4a" b="#bd7c38" unit={2.6} w={58} d={48} />
  <Dunes seed={2} /><Raptor color="#3a8a4a" /><Cast f={f} mood="grin" />
  <B t={t} a={4.05} b={7.9} lines={[{ t: "VELOCIRAPTOR", s: 80, c: "#ffd36a" }, { t: "MONGOLIENSIS", s: 72, c: "#f5f7fa" }]} />
  <B t={t} a={7.95} b={12.15} frame="#7ab8ff" lines={[{ t: "GOBI DESERT", s: 84, c: "#f5f7fa" }, { t: "FOUND 1923", s: 84, c: "#8ae8ff" }]} />
  <B t={t} a={12.3} b={16.0} frame="#c9a227" lines={[{ t: "NEW STUDY:", s: 80, c: "#f5f7fa" }, { t: "P.N.A.S.", s: 96, c: "#ffd36a" }]} />
  <B t={t} a={16.05} b={18.16} frame="#ff7a5a" lines={[{ t: "FOUR DIFFERENT", s: 68, c: "#f5f7fa" }, { t: "ANIMALS", s: 96, c: "#ff9a5a" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(18.23, 34.38)} /><Lights warm="#d8f0ff" />
  <Floor kind="tile" a="#b87a45" b="#a56a38" unit={2.6} w={58} d={48} />
  <Dunes seed={3} /><Raptor color="#2a7a8a" belly="#cfe8e0" /><Cast f={f} mood="grin" />
  <B t={t} a={18.35} b={22.2} frame="#7ab8ff" lines={[{ t: "AMNH + STONY BROOK", s: 58, c: "#f5f7fa" }, { t: "RESEARCHERS", s: 80, c: "#8ae8ff" }]} />
  <B t={t} a={22.3} b={26.45} frame="#2fd46a" lines={[{ t: "STATISTICAL", s: 80, c: "#f5f7fa" }, { t: "ALGORITHM", s: 88, c: "#8ae8a8" }]} />
  <B t={t} a={26.6} b={30.2} lines={[{ t: "SKULL FEATURES", s: 72, c: "#ffd36a" }, { t: "SET EARLY IN LIFE", s: 60, c: "#f5f7fa" }]} />
  <B t={t} a={30.3} b={34.3} frame="#ff7a5a" lines={[{ t: "NERVE + BLOOD-", s: 68, c: "#f5f7fa" }, { t: "VESSEL POSITIONS", s: 64, c: "#ffb27a" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(34.38, 55.8)} /><Lights warm="#ffe0b8" />
  <Floor kind="tile" a="#d89a55" b="#c9853f" unit={2.6} w={58} d={48} />
  <Dunes seed={4} />
  <Raptor p={[1.6, 0, -5.6]} s={0.82} color="#3a8a4a" />
  <Raptor p={[5.2, 0, -6.4]} s={0.72} color="#c94a2a" belly="#f0d0a0" />
  <Cast f={f} />
  <B t={t} a={34.5} b={38.7} lines={[{ t: "GOBI FOSSILS", s: 84, c: "#ffd36a" }, { t: "DUG UP: 1990s", s: 76, c: "#f5f7fa" }]} />
  <B t={t} a={38.85} b={42.3} frame="#2fd46a" lines={[{ t: "#1 THE ORIGINAL", s: 64, c: "#f5f7fa" }, { t: "MONGOLIENSIS", s: 76, c: "#8ae8a8" }]} />
  <B t={t} a={42.45} b={46.05} frame="#ff7a5a" lines={[{ t: "#2 GALTUUL", s: 88, c: "#ff9a5a" }, { t: "= VOLCANO", s: 80, c: "#f5f7fa" }]} />
  <B t={t} a={46.2} b={49.3} frame="#7ab8ff" lines={[{ t: "#3 VELOCIRAPTOR", s: 64, c: "#f5f7fa" }, { t: "DJADOKHTARI", s: 76, c: "#8ae8ff" }]} />
  <B t={t} a={49.45} b={52.8} frame="#c94ad4" lines={[{ t: "#4 PTEROLESTES", s: 72, c: "#f0a8ff" }, { t: "A NEW GENUS!", s: 72, c: "#f5f7fa" }]} />
  <B t={t} a={52.9} b={55.72} lines={[{ t: "FEATHER THIEF", s: 80, c: "#ffd36a" }, { t: "QUILL KNOBS", s: 72, c: "#f5f7fa" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(55.8, 67.81)} /><Lights warm="#ffe8c8" />
  <Floor kind="tile" a="#c9853f" b="#b57634" unit={2.6} w={58} d={48} />
  <Dunes seed={5} />
  <Raptor p={[1.4, 0, -5.4]} s={0.8} color="#8a5a2a" belly="#f0e0b8" />
  <Raptor p={[5.4, 0, -6.6]} s={0.68} color="#2a2a3a" belly="#d8d8e8" />
  <Cast f={f} />
  <B t={t} a={55.9} b={60.0} frame="#7ab8ff" lines={[{ t: "JAMES NAPOLI:", s: 76, c: "#f5f7fa" }, { t: "OVERCORRECTED", s: 72, c: "#8ae8ff" }]} />
  <B t={t} a={60.15} b={63.0} lines={[{ t: "SPECIES-DEFINING", s: 64, c: "#ffd36a" }, { t: "DIFFERENCES", s: 80, c: "#f5f7fa" }]} />
  <B t={t} a={63.15} b={66.8} frame="#ff7a5a" lines={[{ t: "LIONS. TIGERS.", s: 80, c: "#ffb27a" }, { t: "LEOPARDS.", s: 88, c: "#f5f7fa" }]} />
  <B t={t} a={66.85} b={67.74} frame="#ff7a5a" lines={[{ t: "THE SAME CAT?", s: 80, c: "#ff9a5a" }]} />
</>);
const S6 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 69.75, 70.3, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K(67.81, 71.11)} /><Lights warm="#ffe0b8" />
    <Floor kind="tile" a="#d89a55" b="#c9853f" unit={2.6} w={58} d={48} />
    <Dunes seed={6} /><Raptor /><Cast f={f} mood="grin" />
    <B t={t} a={67.9} b={69.65} lines={[{ t: "ONE ICON.", s: 88, c: "#f5f7fa" }, { t: "FOUR SPECIES.", s: 80, c: "#ffd36a" }]} />
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={130} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 3.99, 18.23, 34.38, 55.8, 67.81, 71.11];
export const TdnV62: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#3a1c08">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#46220c">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#2a2438" trans="zoom">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#3a1c08">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#402008" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#3a1c08">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,90,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
