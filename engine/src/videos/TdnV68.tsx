// TDN #68 — "Butchered 2.6 Million Years Ago"
// SHORT 16:00 slot, premake 11 Dec 2026. YouTube + Instagram.
// Ali Toyta 2, Ledi-Geraru, Afar, Ethiopia: 2.6M-year-old elephant
// butchery, 513 stone tools, 750+ bone/tooth fragments, 2 hammerstones,
// 4 cut marks on a rib; ~820,000 years before Olduvai. No proof of a
// kill; species unknown. Verified 11 Dec 2026 (Nature Braun et al.
// 9 Dec 2026; National Geographic; Science). Hook-first, payoff near
// end. No gore: bones/tools/boards only. 720x1280 30fps, 1902 frames.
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
const anc1: Look = { skin: "#8a5a3b", body: "#7a4a22", outfit: "suit", shirt: "#e8d8b0", hair: "short", hairColor: "#14100c", shoe: "#3a2a1a" };
const anc2: Look = { skin: "#6e452a", body: "#5c3a1e", outfit: "suit", shirt: "#d8c090", hair: "bob", hairColor: "#14100c", shoe: "#3a2a1a" };
const anc3: Look = { skin: "#a06a42", body: "#8c5a2a", outfit: "suit", shirt: "#f0e0b8", hair: "short", hairColor: "#1c140c", shoe: "#3a2a1a" };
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
// Giant elephant silhouette (no gore): body, head, ear, trunk, tusks, legs.
const Elephant = ({ t, x = 2.2, z = -6.4, s = 1 }: { t: number; x?: number; z?: number; s?: number }) => {
  const bob = Math.sin(t * 1.4) * 0.06;
  return (<group position={[x, bob, z]} scale={[s, s, s]}>
    <Ball p={[0, 3.4, 0]} r={2.15} color="#6a6f7d" />
    <Ball p={[2.15, 3.7, 0.35]} r={1.25} color="#767c8c" />
    <Ball p={[1.65, 3.9, 1.05]} r={0.85} color="#565c6a" />
    <Cyl p={[3.25, 2.5, 0.45]} rt={0.3} rb={0.17} h={2.6} color="#767c8c" line={1} />
    <Cyl p={[3.05, 2.9, 0.95]} rt={0.06} rb={0.14} h={1.5} color="#f2ead2" line={0} />
    {[-1.45, -0.85, 1.05, 1.6].map((dx, i) => <Cyl key={i} p={[dx, 1.05, i % 2 ? 0.75 : -0.55]} rt={0.42} rb={0.48} h={2.1} color="#5c6270" line={1} />)}
    <Cyl p={[-2.2, 3.0, 0]} rt={0.09} rb={0.05} h={1.7} color="#565c6a" line={0} />
    <Ball p={[2.55, 4.15, 1.15]} r={0.13} color="#101014" />
  </group>);
};
const Acacia = ({ x, z, s = 1 }: { x: number; z: number; s?: number }) => (<group position={[x, 0, z]} scale={[s, s, s]}>
  <Cyl p={[0, 1.9, 0]} rt={0.14} rb={0.24} h={3.8} color="#4a3018" line={1} />
  <Ball p={[0, 4.15, 0]} r={1.7} color="#4a6e2a" />
  <Ball p={[-1.25, 3.8, 0.3]} r={1.05} color="#557c30" />
  <Ball p={[1.25, 3.85, -0.25]} r={1.1} color="#3f6124" />
</group>);
const Rocks = ({ seed = 1 }: { seed?: number }) => (<>
  {Array.from({ length: 26 }, (_, i) => {
    const x = ((i * 37 + seed * 61) % 150) / 10 - 7.5, z = -2.2 - ((i * 23 + seed * 7) % 55) / 10, s = 0.22 + ((i * 11) % 4) * 0.13;
    return <Ball key={i} p={[x, s * 0.55, z]} r={s} color={i % 3 ? "#9a8a74" : "#c8b898"} />;
  })}
  {Array.from({ length: 10 }, (_, i) => <Cyl key={`b${i}`} p={[-5.5 + i * 1.15, 0.22, -3.1 - (i % 3) * 0.7]} rt={0.09} rb={0.09} h={1.05} color="#f2ead2" line={0} />)}
</>);
const Sun = () => (<><Ball p={[-6.4, 9.6, -12]} r={1.5} color="#ffd36a" /><Ball p={[-6.4, 9.6, -12.4]} r={2.1} color="#ff9a3a" /></>);
const Rivals = ({ t }: { t: number }) => {
  const cx = -3.4 + Math.sin(t * 0.9) * 0.5, hx = 4.6 + Math.cos(t * 1.1) * 0.45;
  return (<>
    {/* crocodile: long body, snout, tail, teeth */}
    <group position={[cx, 0, -3.4]}>
      <Box p={[0, 0.42, 0]} s={[3.4, 0.75, 1.05]} color="#3f6e3a" line={1} />
      <Box p={[2.25, 0.36, 0]} s={[1.5, 0.5, 0.8]} color="#4a7c42" line={1} />
      <Box p={[-2.5, 0.34, 0]} s={[1.9, 0.42, 0.55]} color="#356030" line={1} />
      {[-0.45, -0.15, 0.15, 0.45].map((dx, i) => <Box key={i} p={[2.55 + dx, 0.62, 0.42]} s={[0.12, 0.3, 0.08]} color="#f5f7fa" line={0} />)}
      <Ball p={[1.45, 0.95, 0.35]} r={0.17} color="#101014" /><Ball p={[1.45, 0.95, -0.35]} r={0.17} color="#101014" />
    </group>
    {/* hyena: body, head, ears, sloped back */}
    <group position={[hx, 0, -4.6]}>
      <Ball p={[0, 1.15, 0]} r={0.95} color="#a8895a" />
      <Ball p={[1.05, 1.5, 0.2]} r={0.52} color="#b89a6a" />
      <Box p={[1.55, 1.28, 0.2]} s={[0.65, 0.4, 0.45]} color="#8c7048" line={1} />
      <Ball p={[0.85, 2.05, 0.5]} r={0.2} color="#6e5638" /><Ball p={[0.85, 2.05, -0.15]} r={0.2} color="#6e5638" />
      {[-0.65, 0.6].map((dx, i) => <Cyl key={i} p={[dx, 0.45, i ? 0.4 : -0.35]} rt={0.16} rb={0.18} h={0.95} color="#8c7048" line={1} />)}
      <Ball p={[1.3, 1.68, 0.62]} r={0.09} color="#101014" />
    </group>
  </>);
};
const Cast = ({ t, f, seed, rivals = false, lake = false }: { t: number; f: number; seed: number; rivals?: boolean; lake?: boolean }) => (<>
  <Lights warm="#ffe0b0" />
  <Floor kind="carpet" a="#c89858" b="#b8863e" unit={2.8} w={58} d={48} />
  <Sun /><Acacia x={-6.8} z={-9.5} s={1.25} /><Acacia x={7.2} z={-10.5} s={1.05} /><Acacia x={-8.6} z={-6.5} s={0.8} />
  {lake ? <Box p={[0, 0.05, -8.6]} s={[17, 0.1, 3.4]} color="#3a7ca8" line={0} /> : null}
  <Elephant t={t} />
  <Rocks seed={seed} />
  {rivals ? <Rivals t={t} /> : null}
  <Person p={[-2.7, 0, -3.6]} h={4.35} look={anc1} f={f} pose={{ mood: "shock", arms: "point", lookX: 0.7 }} />
  <Person p={[-4.5, 0, -4.4]} h={4.15} look={anc2} f={f} pose={{ mood: "grin", arms: "chest", lookX: 0.6 }} />
  <Person p={[0.1, 0, -2.9]} h={4.0} look={anc3} f={f} pose={{ mood: "shock", arms: "chest", lookX: 0.5 }} />
</>);
const B = ({ t, at, until, frame, lines }: { t: number; at: number; until: number; frame: string; lines: { t: string; s?: number; c?: string }[] }) => {
  const k = at <= 0 ? 1 : seg(t, at, at + 0.55, Easing.out(Easing.back(1.7)));
  return k > 0.02 && t < until ? <group position={[0, 12.8, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} frame={frame} lines={lines} /></group> : null;
};
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.6, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: b, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 58 }];
const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 5.0)} /><Cast t={t} f={f} seed={1} />
  <B t={t} at={0} until={2.75} frame="#ffd36a" lines={[{ t: "10-TON ELEPHANT", s: 104, c: "#ffd36a" }, { t: "500+ STONE TOOLS", s: 88, c: "#fff4e0" }]} />
  <B t={t} at={2.81} until={4.95} frame="#ff7a2a" lines={[{ t: "2.6 MILLION", s: 118, c: "#fff4e0" }, { t: "YEARS AGO", s: 118, c: "#ffb27a" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(5.0, 10.19)} /><Cast t={t} f={f} seed={2} />
  <B t={t} at={5.1} until={7.55} frame="#7ab8ff" lines={[{ t: "AFAR, ETHIOPIA", s: 92, c: "#fff4e0" }, { t: "ARCHAEOLOGISTS FOUND...", s: 58, c: "#8ae8ff" }]} />
  <B t={t} at={7.65} until={10.12} frame="#ffd36a" lines={[{ t: "OLDEST KNOWN", s: 96, c: "#fff4e0" }, { t: "ELEPHANT BUTCHERY", s: 72, c: "#ffd36a" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(10.19, 15.33)} /><Cast t={t} f={f} seed={3} />
  <B t={t} at={10.3} until={12.8} frame="#ff9a5a" lines={[{ t: "ONE EXTINCT ELEPHANT", s: 64, c: "#fff4e0" }, { t: "ABOUT 10 TONNES", s: 92, c: "#ffb27a" }]} />
  <B t={t} at={12.9} until={15.26} frame="#e8d8b0" lines={[{ t: "HUNDREDS OF", s: 88, c: "#fff4e0" }, { t: "SHARP STONE FLAKES", s: 70, c: "#ffe8a8" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(15.33, 25.01)} /><Cast t={t} f={f} seed={4} />
  <B t={t} at={15.43} until={16.7} frame="#ff5a5a" lines={[{ t: "THE NUMBERS", s: 96, c: "#fff4e0" }, { t: "ARE STAGGERING", s: 84, c: "#ff9a9a" }]} />
  <B t={t} at={16.8} until={19.08} frame="#ffd36a" lines={[{ t: "750+", s: 150, c: "#ffd36a" }, { t: "BONE + TOOTH FRAGMENTS", s: 56, c: "#fff4e0" }]} />
  <B t={t} at={19.18} until={21.12} frame="#7ab8ff" lines={[{ t: "513", s: 150, c: "#8ae8ff" }, { t: "FLAKED STONE TOOLS", s: 66, c: "#fff4e0" }]} />
  <B t={t} at={21.22} until={22.42} frame="#2fd46a" lines={[{ t: "2", s: 150, c: "#8ae8a8" }, { t: "HAMMERSTONES", s: 84, c: "#fff4e0" }]} />
  <B t={t} at={22.52} until={24.94} frame="#ff7a2a" lines={[{ t: "4 CUT MARKS", s: 104, c: "#ffb27a" }, { t: "ON ONE RIGHT RIB", s: 72, c: "#fff4e0" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(25.01, 35.05)} /><Cast t={t} f={f} seed={5} />
  <B t={t} at={25.11} until={28.82} frame="#e8a33a" lines={[{ t: "40+ POUNDS OF ROCK", s: 72, c: "#fff4e0" }, { t: "CARRIED IN FROM AFAR", s: 62, c: "#ffd36a" }]} />
  <B t={t} at={28.92} until={31.1} frame="#7ab8ff" lines={[{ t: "KNIVES MADE", s: 96, c: "#fff4e0" }, { t: "BESIDE THE CARCASS", s: 66, c: "#8ae8ff" }]} />
  <B t={t} at={31.2} until={34.98} frame="#ff5a5a" lines={[{ t: "NOT ALONE", s: 110, c: "#ff9a9a" }, { t: "EVERY MINUTE: DANGER", s: 62, c: "#fff4e0" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(35.05, 41.39)} /><Cast t={t} f={f} seed={6} rivals />
  <B t={t} at={35.15} until={37.52} frame="#2fd46a" lines={[{ t: "CROCODILE BITE MARKS", s: 62, c: "#8ae8a8" }, { t: "HYENA DROPPINGS", s: 80, c: "#fff4e0" }]} />
  <B t={t} at={37.62} until={41.32} frame="#ff5a5a" lines={[{ t: "HUNGRY RIVALS", s: 96, c: "#ff9a9a" }, { t: "SAME ENORMOUS FEAST", s: 64, c: "#fff4e0" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(41.39, 48.05)} /><Cast t={t} f={f} seed={7} lake />
  <B t={t} at={41.49} until={43.24} frame="#7ab8ff" lines={[{ t: "NO PROOF", s: 118, c: "#fff4e0" }, { t: "THEY KILLED IT", s: 88, c: "#8ae8ff" }]} />
  <B t={t} at={43.34} until={45.2} frame="#3a7ca8" lines={[{ t: "DIED AT A LAKESHORE?", s: 66, c: "#fff4e0" }, { t: "THEY MOVED IN FAST", s: 68, c: "#8ae8ff" }]} />
  <B t={t} at={45.3} until={47.98} frame="#ffd36a" lines={[{ t: "SLICING AWAY", s: 92, c: "#fff4e0" }, { t: "MEAT AND FAT", s: 92, c: "#ffd36a" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(48.05, 56.36)} /><Cast t={t} f={f} seed={8} />
  <B t={t} at={48.15} until={49.75} frame="#ff5a5a" lines={[{ t: "THE RECORD", s: 104, c: "#fff4e0" }, { t: "IT SHATTERS", s: 104, c: "#ff9a9a" }]} />
  <B t={t} at={49.85} until={52.66} frame="#ffd36a" lines={[{ t: "820,000 YEARS", s: 110, c: "#ffd36a" }, { t: "BEFORE THE OLD RECORD", s: 58, c: "#fff4e0" }]} />
  <B t={t} at={52.76} until={56.29} frame="#7ab8ff" lines={[{ t: "OLDUVAI, TANZANIA", s: 76, c: "#8ae8ff" }, { t: "PREVIOUS OLDEST SITE", s: 60, c: "#fff4e0" }]} />
</>);
const S9 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(56.36, 62.05)} /><Cast t={t} f={f} seed={9} />
  <B t={t} at={56.46} until={58.8} frame="#e8a33a" lines={[{ t: "LONG BEFORE", s: 96, c: "#fff4e0" }, { t: "MODERN HUMANS", s: 92, c: "#ffd36a" }]} />
  <B t={t} at={58.9} until={61.98} frame="#ff7a2a" lines={[{ t: "TEAMING UP ON A", s: 76, c: "#fff4e0" }, { t: "TEN-TON GIANT", s: 104, c: "#ffb27a" }]} />
</>);
const S10 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 62.1, 62.65, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(62.05, 63.3)} /><Cast t={t} f={f} seed={10} />
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#241408" fg="#ffd36a" size={130} frame="#e8a33a" /></group> : null}
  </>);
};
const CUTS = [0, 5.0, 10.19, 15.33, 25.01, 35.05, 41.39, 48.05, 56.36, 62.05, 63.3];
export const TdnV68: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#3a2410">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#2e1e0c">{(c) => <S2 {...c} />}</Scene>
      <Scene trans="zoom" start={CUTS[2]} end={CUTS[3]} bg="#402a12">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#33200e">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#3a2410">{(c) => <S5 {...c} />}</Scene>
      <Scene trans="zoom" start={CUTS[5]} end={CUTS[6]} bg="#26301a">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#1c2c38">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#402a12">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#3a2410">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#241408" trans="zoom">{(c) => <S10 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,120,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
