// TDN #72 - "Cat-Sized Crocodile Hunted on Land"
// SHORT 16:00 slot, premake 12 Dec 2026. YouTube + Instagram, no TikTok/FB.
// Florencechampsa bobsimoni, ~100M years ago, SE Idaho Wayan Formation:
// just over 3 ft, cat height/weight, long-legged land hunter; first
// North American gobiosuchid (prev. China/Mongolia/Spain), 5th worldwide;
// named for Florence + the Machine + Bob Simon; same rocks: giant
// semi-aquatic relative ~23 ft, 4-ft skull. Study J. Vertebrate
// Paleontology 10 Dec 2026. Verified: Discover + Phys.org/Utah + NHMU.
// Hook-first, payoff near end (continents crossed earlier). 720x1280 30fps, 2013 frames (67.02s).
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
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


const Croc = ({ t, x = 0.4, y = 2.5, z = -5.4, s = 1, giant = false }: { t: number; x?: number; y?: number; z?: number; s?: number; giant?: boolean }) => {
  const run = Math.sin(t * 5.2) * 0.5, bob = Math.abs(Math.sin(t * 5.2)) * 0.16, wag = Math.sin(t * 3.4) * 0.14;
  const body = giant ? "#3f5a3a" : "#5a8a3c", belly = giant ? "#8a9a72" : "#c8d89a";
  return (<group position={[x + (giant ? 0 : Math.sin(t * 0.9) * 0.7), y + (giant ? Math.sin(t*1.4)*0.08 : bob), z]} scale={[s, s, s]} rotation={[0, 0, wag * 0.3]}>
    <Ball p={[0, 0, 0]} r={1.05} color={body} s={[2.3, 0.78, 0.85]} />
    <Ball p={[0.25, -0.42, 0.1]} r={0.9} color={belly} s={[2.0, 0.55, 0.78]} />
    <Box p={[2.55, -0.08, 0]} s={[1.7, 0.52, 0.92]} color={body} line={1} />
    <Box p={[2.7, -0.42, 0]} s={[1.45, 0.24, 0.8]} color={belly} line={1} />
    {[0,1,2,3].map((i)=><Box key={i} p={[2.05 + i * 0.36, -0.58, 0.42]} s={[0.13, 0.3, 0.07]} color="#ffffff" line={0} />)}
    <Ball p={[1.95, 0.52, 0.48]} r={0.17} color="#101014" />
    <Ball p={[1.95, 0.52, -0.48]} r={0.17} color="#101014" />
    {[-1.4,-0.7,0,0.7,1.3].map((rx)=><Box key={rx} p={[rx, 0.82, 0]} s={[0.34, 0.42, 0.2]} color="#2f4a22" rot={[0,0,0.35]} line={1} />)}
    <group position={[-2.3, -0.05, 0]} rotation={[0, wag, 0.12]}>
      <Box p={[-1.15, 0, 0]} s={[2.5, 0.42, 0.55]} color={body} rot={[0,0,0.1]} line={1} />
    </group>
    {giant ? null : ([[1.35, 0.55], [1.35, -0.55], [-1.35, 0.55], [-1.35, -0.55]] as [number, number][]).map(([lx, lz], i) => (
      <group key={i} position={[lx, -0.55, lz]} rotation={[0, 0, (i % 2 === 0 ? run : -run) * (lx > 0 ? 1 : -1)]}>
        <Cyl p={[0, -0.75, 0]} rt={0.15} rb={0.11} h={1.55} color={body} line={1} />
        <Box p={[0.22, -1.55, 0]} s={[0.62, 0.16, 0.3]} color="#2f4a22" line={1} />
      </group>))}
  </group>);
};
const Cat = ({ t }: { t: number }) => (<group position={[-4.3, 1.15 + Math.abs(Math.sin(t*4.6))*0.1, -3.4]}>
  <Ball p={[0, 0, 0]} r={0.62} color="#e08a3c" s={[1.5, 0.85, 0.8]} />
  <Ball p={[1.0, 0.42, 0]} r={0.46} color="#e89a4c" />
  <Box p={[0.82, 0.92, 0.22]} s={[0.2, 0.42, 0.1]} color="#c8742c" rot={[0,0,-0.25]} line={1} />
  <Box p={[0.82, 0.92, -0.22]} s={[0.2, 0.42, 0.1]} color="#c8742c" rot={[0,0,-0.25]} line={1} />
  <Ball p={[1.32, 0.52, 0.3]} r={0.09} color="#101014" />
  <Box p={[-1.15, 0.55, 0]} s={[1.0, 0.18, 0.18]} color="#e08a3c" rot={[0,0,0.75]} line={1} />
  {[[0.55,0.3],[0.55,-0.3],[-0.55,0.3],[-0.55,-0.3]].map(([lx,lz],i)=><Cyl key={i} p={[lx,-0.72,lz]} rt={0.1} rb={0.08} h={0.95} color="#d07c34" line={1} />)}
</group>);
const Land = ({ seed }: { seed: number }) => (<>
  <Lights warm="#fff2d8" />
  <Floor kind="carpet" a="#7a9a4a" b="#68853e" unit={2.8} w={58} d={48} />
  <Box p={[0, 0.08, -8.6]} s={[30, 0.16, 3.2]} color="#3a8ab8" line={0} />
  <Ball p={[6.4, 10.6, -12]} r={1.3} color="#ffd36a" />
  <Glow p={[6.4, 10.6, -11.6]} r={2.1} color="#ffb84a" o={0.35} />
  {[-8,-5.5,5.8,8.2].map((x,i)=>(<group key={x} position={[x, 0, -8.8 - (i%2)*1.4]}>
    <Cyl p={[0, 1.9, 0]} rt={0.22} rb={0.34} h={3.8} color="#6a4a2c" line={1} />
    <Ball p={[0, 4.6, 0]} r={1.55} color={i%2 ? "#3f7a34" : "#4c8a3a"} s={[1, 1.15, 1]} />
    <Ball p={[0.9, 3.9, 0.3]} r={1.0} color="#5a9a44" />
  </group>))}
  {Array.from({ length: 14 }, (_, i) => {
    const x = ((i * 37 + seed * 41) % 150) / 10 - 7.5, z = -2.6 - ((i * 23 + seed * 7) % 55) / 10;
    return <Ball key={i} p={[x, 0.28, z]} r={0.3 + (i % 3) * 0.14} color={i % 3 ? "#9a8a72" : "#7a9a4a"} s={[1.25, 0.65, 1]} />;
  })}
  <Box p={[0, 5.9, -11.6]} s={[30, 2.2, 0.6]} color="#8ab86a" line={0} />
</>);
const sci1: Look = { skin: "#c98a5e", body: "#8a5a2c", outfit: "shirt", shirt: "#e8d8a8", hair: "short", hairColor: "#241408", shoe: "#3a2a1a" };
const sci2: Look = { skin: "#8a5a3b", body: "#3a6a8c", outfit: "shirt", shirt: "#d8e8f2", hair: "bob", hairColor: "#14100c", shoe: "#1c1c22" };
const Cast = ({ t, f, seed, mode = "run" }: { t: number; f: number; seed: number; mode?: "run" | "cat" | "giant" | "skull" }) => (<>
  <Land seed={seed} />
  {mode === "giant" ? <Croc t={t} x={-0.6} y={1.7} z={-7.6} s={1.55} giant /> : null}
  <Croc t={t} x={mode === "giant" ? 2.2 : 0.7} y={2.55} z={-5.2} s={mode === "giant" ? 0.62 : 0.92} />
  {mode === "cat" ? <Cat t={t} /> : null}
  {mode === "skull" ? (<group position={[-3.9, 1.5, -3.2]}>
    <Box p={[0, 0.35, 0]} s={[2.5, 0.7, 1.1]} color="#f2ead2" line={1} />
    <Box p={[1.15, 0.05, 0]} s={[1.5, 0.4, 0.9]} color="#e8dcbc" line={1} />
    <Ball p={[0.55, 0.62, 0.58]} r={0.3} color="#2a2418" />
    {[0,1,2,3].map((i)=><Box key={i} p={[0.7 + i*0.34, -0.28, 0.48]} s={[0.12, 0.34, 0.07]} color="#ffffff" line={0} />)}
  </group>) : null}
  <Person p={[-5.2, 0, -2.2]} h={3.6} look={sci1} f={f} pose={{ mood: "shock", arms: "point", lookX: 0.7 }} />
  <Person p={[5.3, 0, -2.4]} h={3.45} look={sci2} f={f} pose={{ mood: "grin", arms: "chest", lookX: -0.6 }} />
</>);
const B = ({ t, at, until, frame, lines }: { t: number; at: number; until: number; frame: string; lines: { t: string; s?: number; c?: string }[] }) => {
  const k = at <= 0 ? 1 : seg(t, at, at + 0.55, Easing.out(Easing.back(1.7)));
  return k > 0.02 && t < until ? <group position={[0, 11.6, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} frame={frame} lines={lines} /></group> : null;
};
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.6, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: b, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 10.2)} /><Cast t={t} f={f} seed={1} mode="cat" />
  <B t={t} at={0} until={2.85} frame="#ffd36a" lines={[{ t: "CAT-SIZED CROCODILE", s: 82, c: "#ffd36a" }, { t: "HUNTED ON LAND", s: 96, c: "#fff4e0" }]} />
  <B t={t} at={2.95} until={4.75} frame="#ff7a2a" lines={[{ t: "100 MILLION", s: 122, c: "#ffb27a" }, { t: "YEARS AGO", s: 112, c: "#fff4e0" }]} />
  <B t={t} at={4.85} until={7.05} frame="#7ab8ff" lines={[{ t: "NOT A SWAMP", s: 112, c: "#fff4e0" }, { t: "NOT A RIVER", s: 112, c: "#8ae8ff" }]} />
  <B t={t} at={7.15} until={10.15} frame="#2fd46a" lines={[{ t: "RUNNING ON LONG LEGS", s: 72, c: "#8ae8a8" }, { t: "THROUGH IDAHO", s: 104, c: "#fff4e0" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(10.2, 17.8)} /><Cast t={t} f={f} seed={2} mode="cat" />
  <B t={t} at={10.3} until={14.15} frame="#ff9ad8" lines={[{ t: "MEET FLORENCECHAMPSA", s: 72, c: "#ffb8e4" }, { t: "BOBSIMONI", s: 112, c: "#fff4e0" }]} />
  <B t={t} at={14.25} until={15.65} frame="#ffd36a" lines={[{ t: "JUST OVER", s: 104, c: "#fff4e0" }, { t: "3 FEET LONG", s: 122, c: "#ffd36a" }]} />
  <B t={t} at={15.75} until={17.75} frame="#ff7a2a" lines={[{ t: "HEIGHT + WEIGHT OF", s: 80, c: "#ffb27a" }, { t: "A HOUSE CAT", s: 112, c: "#fff4e0" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(17.8, 24.8)} /><Cast t={t} f={f} seed={3} />
  <B t={t} at={17.9} until={21.45} frame="#2fd46a" lines={[{ t: "LITTLE PREDATOR", s: 104, c: "#8ae8a8" }, { t: "HUNTED SMALL ANIMALS", s: 72, c: "#fff4e0" }]} />
  <B t={t} at={21.55} until={24.75} frame="#ffd36a" lines={[{ t: "SPEED ON DRY GROUND", s: 76, c: "#ffd36a" }, { t: "NOT WATER AMBUSH", s: 92, c: "#fff4e0" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(24.8, 36.8)} /><Cast t={t} f={f} seed={4} mode="skull" />
  <B t={t} at={24.9} until={28.35} frame="#7ab8ff" lines={[{ t: "SKULL IN THE", s: 104, c: "#8ae8ff" }, { t: "WAYAN FORMATION", s: 92, c: "#fff4e0" }]} />
  <B t={t} at={28.45} until={31.0} frame="#ff5a5a" lines={[{ t: "MICRO-CT SCAN", s: 104, c: "#ff9a9a" }, { t: "REVEALED:", s: 112, c: "#fff4e0" }]} />
  <B t={t} at={31.1} until={34.75} frame="#ffd36a" lines={[{ t: "A GOBIOSUCHID", s: 112, c: "#ffd36a" }, { t: "RARE + EXTINCT", s: 96, c: "#fff4e0" }]} />
  <B t={t} at={34.85} until={36.75} frame="#ff7a2a" lines={[{ t: "ONLY KNOWN FROM", s: 92, c: "#ffb27a" }, { t: "CHINA - MONGOLIA - SPAIN", s: 64, c: "#fff4e0" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(36.8, 42.4)} /><Cast t={t} f={f} seed={5} />
  <B t={t} at={36.9} until={39.85} frame="#2fd46a" lines={[{ t: "FIRST EVER IN", s: 104, c: "#8ae8a8" }, { t: "NORTH AMERICA", s: 104, c: "#fff4e0" }]} />
  <B t={t} at={39.95} until={42.35} frame="#ffd36a" lines={[{ t: "ONLY THE 5TH", s: 112, c: "#ffd36a" }, { t: "KNOWN WORLDWIDE", s: 92, c: "#fff4e0" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(42.4, 48.3)} /><Cast t={t} f={f} seed={6} mode="cat" />
  <B t={t} at={42.5} until={45.55} frame="#ff9ad8" lines={[{ t: "NAMED FOR THE BAND", s: 84, c: "#ffb8e4" }, { t: "FLORENCE + THE MACHINE", s: 68, c: "#fff4e0" }]} />
  <B t={t} at={45.65} until={48.25} frame="#7ab8ff" lines={[{ t: "PLUS MENTOR", s: 104, c: "#8ae8ff" }, { t: "BOB SIMON", s: 122, c: "#fff4e0" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(48.3, 55.1)} /><Cast t={t} f={f} seed={7} mode="giant" />
  <B t={t} at={48.4} until={51.45} frame="#ff5a5a" lines={[{ t: "BUT SHE WAS NOT ALONE", s: 72, c: "#ff9a9a" }, { t: "GIANT RELATIVE", s: 104, c: "#fff4e0" }]} />
  <B t={t} at={51.55} until={53.65} frame="#ffd36a" lines={[{ t: "23 FEET LONG", s: 122, c: "#ffd36a" }, { t: "SEMI-AQUATIC", s: 104, c: "#fff4e0" }]} />
  <B t={t} at={53.75} until={55.05} frame="#ff7a2a" lines={[{ t: "4-FOOT SKULL", s: 122, c: "#ffb27a" }, { t: "SAME ROCKS", s: 104, c: "#fff4e0" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(55.1, 63.2)} /><Cast t={t} f={f} seed={8} mode="skull" />
  <B t={t} at={55.2} until={58.45} frame="#2fd46a" lines={[{ t: "CAT-SIZED LAND HUNTER", s: 76, c: "#8ae8a8" }, { t: "IN IDAHO MEANS:", s: 96, c: "#fff4e0" }]} />
  <B t={t} at={58.55} until={63.15} frame="#ffd36a" lines={[{ t: "CROSSED CONTINENTS", s: 92, c: "#ffd36a" }, { t: "FAR EARLIER THAN KNOWN", s: 72, c: "#fff4e0" }]} />
</>);
const S9 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 65.85, 66.4, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(63.2, 67.12)} /><Cast t={t} f={f} seed={9} mode="skull" />
    <B t={t} at={63.3} until={65.75} frame="#ff5a5a" lines={[{ t: "ONE TINY SKULL", s: 104, c: "#ff9a9a" }, { t: "REDREW THE MAP", s: 104, c: "#fff4e0" }]} />
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#1c2a10" fg="#ffd36a" size={130} frame="#5a8a3c" /></group> : null}
  </>);
};
const CUTS = [0, 10.2, 17.8, 24.8, 36.8, 42.4, 48.3, 55.1, 63.2, 67.12];
export const TdnV72: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#9ac86a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#a8d078">{(c) => <S2 {...c} />}</Scene>
      <Scene trans="zoom" start={CUTS[2]} end={CUTS[3]} bg="#8ab85a">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#9ac86a">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#a8d078">{(c) => <S5 {...c} />}</Scene>
      <Scene trans="zoom" start={CUTS[5]} end={CUTS[6]} bg="#8ab85a">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#7aa84e">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#9ac86a">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#68853e" trans="zoom">{(c) => <S9 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,220,140,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
