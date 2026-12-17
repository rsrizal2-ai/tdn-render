// TDN #96 — "$200M Nvidia Chips. 2 Stolen Trucks."
// SHORT 16:00 batch 18 Dec 2026. USA TODAY + Fox Business + Reuters/TBS, Dec 16-17 2026.
// Alleged theft; both pleaded not guilty; $200M = police estimated retail value; chip models undisclosed.
// Hook-first, payoff near end (third load prevented, believed syndicate). 720x1280 30fps, 2015 frames.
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101a2e", frame = "#76b900" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#ffffff"; c.font = `900 ${s}px Inter, Arial`; const tw = c.measureText(l.t).width; const fs = tw > W - 56 ? Math.floor(s * (W - 56) / tw) : s; c.font = `900 ${fs}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ t, at, until, frame, lines }: { t: number; at: number; until: number; frame: string; lines: { t: string; s?: number; c?: string }[] }) => {
  const k = at <= 0 ? 1 : seg(t, at, at + 0.55, Easing.out(Easing.back(1.7)));
  return k > 0.02 && t < until ? <group position={[0, 12.4, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} frame={frame} lines={lines} /></group> : null;
};
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.9, 11.4], look: [0, 5.0, -6], fov: 60 }, { t: b, pos: [0, 4.7, 10.3], look: [0, 5.0, -6], fov: 58 }];

const officer: Look = { skin: "#a06a42", body: "#1d2a44", outfit: "suit", shirt: "#1d2a44", hair: "short", hairColor: "#14100c", shoe: "#111111" };
const driver: Look = { skin: "#e8b98a", body: "#7a1e2e", outfit: "blazer", shirt: "#7a1e2e", hair: "short", hairColor: "#100a06", shoe: "#222222" };
const suspect2: Look = { skin: "#f0c8a0", body: "#333333", outfit: "suit", shirt: "#333333", hair: "grey", hairColor: "#8a8a8a", shoe: "#111111" };
const Truck = ({ x = 0, z = -9.8, flip = false }: { x?: number; z?: number; flip?: boolean }) => (
  <group position={[x, 0, z]} scale={[flip ? -1 : 1, 1, 1]}>
    <Box p={[-1.2, 3.1, 0]} s={[7.6, 3.8, 2.2]} color="#e9e4d8" line={2} />
    <Sign p={[-1.2, 3.4, 1.15]} s={[5.6, 1.5]} text="NVIDIA CHIPS" bg="#101828" fg="#a6e22e" size={150} frame="#76b900" />
    <Box p={[3.9, 2.2, 0]} s={[2.2, 2.6, 2.1]} color="#1d2a44" line={2} />
    <Box p={[4.35, 3.15, 0]} s={[1.3, 0.9, 1.9]} color="#8ae8ff" line={1} />
    <Box p={[5.15, 1.15, 0]} s={[0.7, 1.1, 2.0]} color="#16233a" line={1} />
    {[-3.6, -2.2, 3.9].map((wx) => <Cyl key={wx} p={[wx, 0.75, 1.05]} rt={0.75} h={0.35} color="#14141f" line={1} rot={[Math.PI / 2, 0, 0]} />)}
  </group>
);
const Crate = ({ x, y = 0, z = -6.8 }: { x: number; y?: number; z?: number }) => (
  <group position={[x, y, z]}>
    <Box p={[0, 0.85, 0]} s={[1.9, 1.7, 1.4]} color="#24365e" line={2} />
    <Sign p={[0, 0.95, 0.75]} s={[1.6, 0.8]} text="GPU" bg="#101828" fg="#a6e22e" size={200} frame="#76b900" />
  </group>
);
const Room = ({ t }: { t: number }) => (<>
  <Lights warm="#ffe9c8" />
  <Box p={[0, 7.5, -15]} s={[34, 15, 0.4]} color="#101c2e" line={0} />
  {[-9, -6, -3, 0, 3, 6, 9].map((x) => <Ball key={x} p={[x, 12.6 + ((x + 9) % 3), -14.4]} r={0.09} color="#f5f7fa" ink={0.01} />)}
  <Sign p={[0, 10.6, -14.2]} s={[10, 1.1]} text="15 FREEWAY — CALIFORNIA" bg="#101a2e" fg="#ffd36a" size={110} frame="#76b900" />
  <Truck />
  <Crate x={-6.2} /><Crate x={-6.2} y={1.75} /><Crate x={6.2} />
  <Floor kind="tile" a="#232a36" b="#1a2029" unit={2.4} w={60} d={48} />
  {[-4, 0, 4].map((x) => <Box key={x} p={[x, 0.03, -5.2]} s={[2.2, 0.05, 0.28]} color="#ffd36a" line={0} />)}
  {[-6.4, 6.4].map((x, i) => <group key={x} position={[x, 7.8 + Math.sin(t * 2 + i * 2) * 0.22, -10]}><Sign p={[0, 0, 0]} s={[1.4, 1.4]} text="?" bg="#101a2e" fg="#a6e22e" size={220} frame="#76b900" /></group>)}
</>);
const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 5.05)} /><Room t={t} />
  <Person p={[-3.2, 0, -4.2]} h={5.5} look={officer} f={f} pose={{ mood: "shock", arms: "point", lookX: 0.6 }} />
  <Person p={[3.2, 0, -4.4]} h={5.4} look={driver} f={f} pose={{ mood: "gulp", arms: "head", lookX: -0.6 }} />
  <B t={t} at={0} until={4.98} frame="#76b900" lines={[{ t: "$200M NVIDIA CHIPS", s: 96, c: "#a6e22e" }, { t: "2 STOLEN TRUCKS", s: 104, c: "#ffffff" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(5.05, 8.43)} /><Room t={t} />
  <Person p={[0, 0, -4.2]} h={5.6} look={officer} f={f} pose={{ mood: "worry", arms: "shrug" }} />
  <B t={t} at={5.15} until={8.36} frame="#e5233a" lines={[{ t: "STRANGEST PART:", s: 88, c: "#ff9a9a" }, { t: "STILL NOT REVEALED", s: 84, c: "#ffffff" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(8.43, 14.61)} /><Room t={t} />
  <Person p={[-3.0, 0, -4.4]} h={5.4} look={driver} f={f} pose={{ mood: "deadpan", arms: "point", lookX: 0.6 }} />
  <Person p={[3.2, 0, -4.6]} h={5.2} look={suspect2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.6 }} />
  <B t={t} at={8.53} until={11.4} frame="#38b6d9" lines={[{ t: "1:42 AM — DEC 9", s: 104, c: "#8ae8ff" }, { t: "ONTARIO, CALIFORNIA", s: 76, c: "#ffffff" }]} />
  <B t={t} at={11.5} until={14.54} frame="#e5233a" lines={[{ t: "STOLEN", s: 120, c: "#ff9a9a" }, { t: "TRACTOR-TRAILER", s: 92, c: "#ffffff" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(14.61, 20.05)} /><Room t={t} />
  <Person p={[-3.2, 0, -4.2]} h={5.5} look={officer} f={f} pose={{ mood: "angry", arms: "point", lookX: 0.7 }} />
  <Person p={[3.0, 0, -4.4]} h={5.4} look={driver} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.5, lookX: -0.6 }} />
  <B t={t} at={14.71} until={17.4} frame="#ffd36a" lines={[{ t: "15 FREEWAY", s: 116, c: "#ffd36a" }, { t: "RIG PULLED OVER", s: 88, c: "#ffffff" }]} />
  <B t={t} at={17.5} until={19.98} frame="#38b6d9" lines={[{ t: "DRIVER, 25", s: 110, c: "#ffffff" }, { t: "DETAINED", s: 110, c: "#8ae8ff" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(20.05, 27.24)} /><Room t={t} />
  <Person p={[0, 0, -4.2]} h={5.6} look={officer} f={f} pose={{ mood: "shock", arms: "up" }} />
  <B t={t} at={20.15} until={23.6} frame="#76b900" lines={[{ t: "INSIDE: NVIDIA CHIPS", s: 84, c: "#a6e22e" }, { t: "THE CARGO", s: 104, c: "#ffffff" }]} />
  <B t={t} at={23.7} until={27.17} frame="#ffd36a" lines={[{ t: "OVER $200M", s: 118, c: "#ffd36a" }, { t: "POLICE EST. RETAIL VALUE", s: 64, c: "#ffffff" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(27.24, 38.73)} /><Room t={t} />
  <Person p={[-3.2, 0, -4.4]} h={5.4} look={officer} f={f} pose={{ mood: "angry", arms: "point", lookX: 0.7 }} />
  <Person p={[3.2, 0, -4.4]} h={5.3} look={suspect2} f={f} pose={{ mood: "gulp", arms: "head", lookX: -0.6 }} />
  <B t={t} at={27.34} until={31.0} frame="#38b6d9" lines={[{ t: "2 VEHICLES FOLLOWED", s: 80, c: "#8ae8ff" }, { t: "THE STOLEN TRUCK", s: 88, c: "#ffffff" }]} />
  <B t={t} at={31.1} until={34.8} frame="#ffd36a" lines={[{ t: "TASK FORCE TRACKED", s: 84, c: "#ffffff" }, { t: "BOTH VEHICLES", s: 96, c: "#ffd36a" }]} />
  <B t={t} at={34.9} until={38.66} frame="#e5233a" lines={[{ t: "2ND SUSPECT, 36 +", s: 88, c: "#ffffff" }, { t: "2ND TRAILER: PALMDALE", s: 76, c: "#ff9a9a" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(38.73, 47.77)} /><Room t={t} />
  <Person p={[-3.0, 0, -4.4]} h={5.4} look={driver} f={f} pose={{ mood: "deadpan", arms: "shrug", lookX: 0.6 }} />
  <Person p={[3.0, 0, -4.4]} h={5.3} look={suspect2} f={f} pose={{ mood: "deadpan", arms: "shrug", lookX: -0.6 }} />
  <B t={t} at={38.83} until={42.6} frame="#38b6d9" lines={[{ t: "BOTH PLEADED", s: 100, c: "#ffffff" }, { t: "NOT GUILTY", s: 116, c: "#8ae8ff" }]} />
  <B t={t} at={42.7} until={45.5} frame="#ffd36a" lines={[{ t: "FELONY GRAND THEFT", s: 82, c: "#ffffff" }, { t: "ALLEGED LOSS OVER $3M", s: 76, c: "#ffd36a" }]} />
  <B t={t} at={45.7} until={47.7} frame="#76b900" lines={[{ t: "BAIL: $100,000", s: 110, c: "#a6e22e" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(47.77, 51.79)} /><Room t={t} />
  <Person p={[0, 0, -4.2]} h={5.6} look={officer} f={f} pose={{ mood: "worry", arms: "shrug" }} />
  <B t={t} at={47.87} until={51.72} frame="#e5233a" lines={[{ t: "WHICH CHIP MODELS?", s: 88, c: "#ff9a9a" }, { t: "POLICE HAVE NOT SAID", s: 80, c: "#ffffff" }]} />
</>);
const S9 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(51.79, 62.83)} /><Room t={t} />
  <Person p={[-3.2, 0, -4.2]} h={5.5} look={officer} f={f} pose={{ mood: "shock", arms: "point", lookX: 0.6 }} />
  <Person p={[3.2, 0, -4.6]} h={5.2} look={suspect2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.6 }} />
  <B t={t} at={51.89} until={56.4} frame="#76b900" lines={[{ t: "TWIST: A 3RD LOAD", s: 92, c: "#a6e22e" }, { t: "WAS PREVENTED", s: 100, c: "#ffffff" }]} />
  <B t={t} at={56.5} until={60.3} frame="#e5233a" lines={[{ t: "BELIEVED: A SOPHISTICATED", s: 68, c: "#ffffff" }, { t: "CRIMINAL SYNDICATE", s: 84, c: "#ff9a9a" }]} />
  <B t={t} at={60.45} until={62.76} frame="#38b6d9" lines={[{ t: "STILL HUNTING", s: 104, c: "#8ae8ff" }, { t: "ANYONE ELSE INVOLVED", s: 72, c: "#ffffff" }]} />
</>);
const S10 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 66.25, 66.7, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(62.83, 67.15)} /><Room t={t} />
    <Person p={[-3.0, 0, -4.4]} h={5.4} look={officer} f={f} pose={{ mood: "worry", arms: "shrug", lookX: 0.6 }} />
    <Person p={[3.0, 0, -4.4]} h={5.4} look={driver} f={f} pose={{ mood: "shock", arms: "shrug", lookX: -0.6 }} />
    <B t={t} at={62.83} until={66.1} frame="#ffd36a" lines={[{ t: "LUCK, OR THE TIP OF", s: 84, c: "#ffffff" }, { t: "SOMETHING BIGGER?", s: 96, c: "#ffd36a" }]} />
    {brandK > 0.02 ? <group position={[0, 8.6, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#101a2e" fg="#a6e22e" size={130} frame="#76b900" /></group> : null}
  </>);
};
const CUTS = [0, 5.05, 8.43, 14.61, 20.05, 27.24, 38.73, 47.77, 51.79, 62.83, 67.15];
export const TdnV96: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#101c2e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101c2e" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#101c2e">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#101c2e" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#101c2e">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#101c2e" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#101c2e">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#101c2e" trans="flash">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#101c2e">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#101c2e" trans="zoom">{(c) => <S10 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(118,185,0,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
