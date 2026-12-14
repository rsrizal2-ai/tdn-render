// TDN #78 — "58 Seconds! Lopes Knocked Out Oliveira"
// SHORT 04:00 slot, batch 14 Dec 2026. YouTube + Instagram.
// Lopes KO Oliveira 0:58 R1, UFC 335 BMF, T-Mobile Arena.
// BJPenn + HornFootball/UFC.com/ESPN, verified 14 Dec.
// Hook-first, payoff near end. 720x1280 30fps, 1947 frames.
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#0a2436", frame = "#38b6d9" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#eaf7ff"; c.font = `900 ${s}px Inter, Arial`; const tw = c.measureText(l.t).width; const fs = tw > W - 56 ? Math.floor(s * (W - 56) / tw) : s; c.font = `900 ${fs}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);


// Las Vegas octagon: crowd stands, cage fence, canvas, BMF belt, timer.
const crowdCols = ["#ffd36a","#ff8a8a","#8ae8ff","#b8f0c0","#ffb8e4","#eaf7ff"];
const Crowd = ({ t }: { t: number }) => (<>
  {[0,1,2,3].map((row) => <Box key={"st"+row} p={[0, 7.2 + row * 1.15, -11.5 - row * 0.7]} s={[26, 1.0, 0.7]} color={row % 2 ? "#241a4a" : "#2d2160"} line={0} />)}
  {Array.from({ length: 72 }, (_, i) => {
    const row = Math.floor(i / 18), col = i % 18;
    const bob = Math.sin(t * 3.4 + i * 1.7) * 0.1;
    return <Ball key={i} p={[-11.9 + col * 1.4, 7.85 + row * 1.15 + bob, -11.0 - row * 0.7]} r={0.34} color={crowdCols[i % 6]} />;
  })}
</>);
const Octagon = () => (<>
  <Box p={[0, 0.45, -5.6]} s={[11.8, 0.9, 5.4]} color="#1c1c26" line={1} />
  <Box p={[0, 0.95, -5.6]} s={[11.0, 0.18, 5.0]} color="#c9ccd6" line={1} />
  <Box p={[0, 1.06, -5.6]} s={[7.6, 0.06, 3.4]} color="#aeb4c4" line={0} rot={[0, 0.0, 0]} />
  <Box p={[0, 1.1, -5.6]} s={[3.2, 0.07, 1.4]} color="#e23b3b" line={0} />
  {[-5.6, -3.8, 3.8, 5.6].map((x) => <Cyl key={"b"+x} p={[x, 3.2, -8.1]} rt={0.14} h={4.6} color="#111118" line={1} />)}
  {[-5.6, 5.6].map((x) => <Cyl key={"f"+x} p={[x, 3.2, -3.1]} rt={0.14} h={4.6} color={x < 0 ? "#e23b3b" : "#2a7ad8"} line={1} />)}
  {[1.4, 2.5, 3.6, 4.7, 5.5].map((y) => <Box key={"h"+y} p={[0, y, -8.1]} s={[11.2, 0.06, 0.06]} color="#7d879c" line={0} />)}
  {Array.from({ length: 17 }, (_, i) => <Box key={"v"+i} p={[-5.6 + i * 0.7, 3.45, -8.1]} s={[0.05, 4.2, 0.05]} color="#646e84" line={0} />)}
  <Box p={[0, 5.62, -8.1]} s={[11.4, 0.28, 0.22]} color="#111118" line={1} />
  <Box p={[-5.6, 5.62, -5.6]} s={[0.22, 0.28, 5.0]} color="#111118" line={1} />
  <Box p={[5.6, 5.62, -5.6]} s={[0.22, 0.28, 5.0]} color="#111118" line={1} />
</>);
const Belt = ({ p, s = 1 }: { p: V3; s?: number }) => (<group position={p} scale={[s, s, s]}>
  <Box p={[0, 0, 0]} s={[2.6, 0.85, 0.28]} color="#14141c" line={1} />
  <Cyl p={[0, 0, 0.22]} rt={0.52} h={0.22} color="#ffd36a" line={1} rot={[Math.PI / 2, 0, 0]} />
  <Ball p={[-0.95, 0, 0.2]} r={0.2} color="#ffd36a" />
  <Ball p={[0.95, 0, 0.2]} r={0.2} color="#ffd36a" />
</group>);
const lopes: Look = { skin: "#c98a5e", body: "#149a5a", outfit: "shirt", shirt: "#0e6e42", hair: "short", hairColor: "#100a06", shoe: "#111111" };
const oliveira: Look = { skin: "#a86a42", body: "#f2c21a", outfit: "shirt", shirt: "#e23b3b", hair: "short", hairColor: "#f2d24a", shoe: "#111111" };
const ref: Look = { skin: "#f0c8a8", body: "#eef2f5", outfit: "shirt", shirt: "#111111", hair: "short", hairColor: "#2a1a0c", shoe: "#111111" };
type Mode = "apart" | "punch" | "dropped" | "ref" | "belt" | "beltO" | "stats";
const Cast = ({ t, f, mode = "apart" }: { t: number; f: number; mode?: Mode }) => {
  const close = mode === "punch" || mode === "dropped" || mode === "ref";
  const lx = close ? -1.5 : -2.7, ox = close ? 1.6 : 2.7;
  const bounce = Math.abs(Math.sin(t * 4.4)) * 0.14;
  const fallen = mode === "dropped" || mode === "ref";
  return (<>
    <Lights warm="#ffe8c8" />
    <Floor kind="tile" a="#18122e" b="#120d24" unit={2.6} w={58} d={48} />
    <Box p={[0, 6.6, -14.5]} s={[32, 13.2, 0.4]} color="#140f2c" line={0} />
    <Crowd t={t} />
    <Ball p={[-6.4, 6.1, -8]} r={0.4} color="#ffd36a" />
    <Ball p={[6.4, 6.1, -8]} r={0.4} color="#ff5a8a" />
    <Octagon />
    <Person p={[lx, 1.05 + bounce, -4.7]} h={4.35} look={lopes} f={f} pose={mode === "belt" ? { mood: "grin", arms: "up", lookX: 0.4 } : mode === "punch" ? { mood: "angry", arms: "point", lookX: 0.9, hunch: 0.55, tilt: 0.12 } : fallen ? { mood: "grin", arms: "up", lookX: 0.6 } : { mood: "angry", arms: "box", lookX: 0.7 }} />
    {fallen
      ? <group position={[ox + 0.4, 1.15, -4.7]} rotation={[0, 0, -1.25]}><Person p={[0, 0, 0]} h={4.3} look={oliveira} f={f} shadow={false} pose={{ mood: "shock", arms: "shrug", lookX: -0.5 }} /></group>
      : <Person p={[ox, 1.05 + bounce * 0.7, -4.7]} h={4.4} look={oliveira} f={f} pose={mode === "punch" ? { mood: "shock", arms: "chest", lookX: -0.8, hunch: 0.8, tilt: -0.18, sweat: 0.8 } : mode === "belt" ? { mood: "deadpan", arms: "shrug", lookX: -0.5 } : mode === "beltO" ? { mood: "grin", arms: "up", lookX: -0.3 } : { mood: "grin", arms: "box", lookX: -0.7 }} />}
    {!fallen ? <Ball p={[lx + 1.05, 3.8 + bounce, -3.9]} r={0.3} color="#111118" /> : null}
    {!fallen ? <Ball p={[ox - 1.0, 3.85 + bounce * 0.7, -3.9]} r={0.3} color="#e23b3b" /> : null}
    {mode === "punch" ? <Ball p={[0.35, 4.35, -3.8]} r={0.55} color="#ffd36a" /> : null}
    {mode === "ref" ? <Person p={[0.1, 1.05, -3.6]} h={3.8} look={ref} f={f} pose={{ mood: "angry", arms: "shrug", lookX: 0.5 }} /> : null}
    {mode === "belt" ? <Belt p={[lx, 5.95 + bounce, -4.1]} s={1.05} /> : null}
    {mode === "beltO" ? <Belt p={[ox, 6.0 + bounce * 0.7, -4.1]} s={1.05} /> : null}
    {mode === "stats" ? <Belt p={[0, 1.7, -3.0]} s={1.25} /> : null}
  </>);
};
const B = ({ t, at, until, frame, lines }: { t: number; at: number; until: number; frame: string; lines: { t: string; s?: number; c?: string }[] }) => {
  const k = at <= 0 ? 1 : seg(t, at, at + 0.55, Easing.out(Easing.back(1.7)));
  return k > 0.02 && t < until ? <group position={[0, 12.4, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} frame={frame} lines={lines} /></group> : null;
};
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.9, 11.4], look: [0, 5.0, -6], fov: 60 }, { t: b, pos: [0, 4.7, 10.3], look: [0, 5.0, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 6.09)} /><Cast t={t} f={f} mode={t < 3.1 ? "punch" : "belt"} />
  <B t={t} at={0} until={3.0} frame="#ffd36a" lines={[{ t: "58 SECONDS!", s: 128, c: "#ffd36a" }, { t: "LOPES KO'd OLIVEIRA", s: 82, c: "#eaf7ff" }]} />
  <B t={t} at={3.15} until={6.02} frame="#2fd46a" lines={[{ t: "NEW BMF", s: 112, c: "#8ae8a8" }, { t: "CHAMPION", s: 104, c: "#eaf7ff" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(6.09, 10.27)} /><Cast t={t} f={f} mode="punch" />
  <B t={t} at={6.19} until={8.2} frame="#ffd36a" lines={[{ t: "WAIT FOR THE", s: 92, c: "#eaf7ff" }, { t: "ONE PUNCH", s: 112, c: "#ffd36a" }]} />
  <B t={t} at={8.3} until={10.2} frame="#ff5a5a" lines={[{ t: "HE NEVER SAW", s: 96, c: "#ff9a9a" }, { t: "IT COMING", s: 104, c: "#eaf7ff" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(10.27, 17.22)} /><Cast t={t} f={f} mode="apart" />
  <B t={t} at={10.37} until={13.1} frame="#ff5a5a" lines={[{ t: "UFC 335", s: 128, c: "#ff9a9a" }, { t: "MAIN EVENT", s: 92, c: "#eaf7ff" }]} />
  <B t={t} at={13.2} until={15.0} frame="#38b6d9" lines={[{ t: "T-MOBILE ARENA", s: 84, c: "#8ae8ff" }, { t: "LAS VEGAS", s: 104, c: "#eaf7ff" }]} />
  <B t={t} at={15.1} until={17.15} frame="#ffd36a" lines={[{ t: "LAST UFC EVENT", s: 84, c: "#ffd36a" }, { t: "OF 2026", s: 112, c: "#eaf7ff" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(17.22, 21.66)} /><Cast t={t} f={f} mode="beltO" />
  <B t={t} at={17.32} until={19.4} frame="#ffd36a" lines={[{ t: "OLIVEIRA WON IT", s: 88, c: "#ffd36a" }, { t: "IN MARCH", s: 104, c: "#eaf7ff" }]} />
  <B t={t} at={19.5} until={21.59} frame="#38b6d9" lines={[{ t: "BEAT MAX HOLLOWAY", s: 76, c: "#8ae8ff" }, { t: "UNANIMOUS DECISION", s: 70, c: "#eaf7ff" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(21.66, 30.14)} /><Cast t={t} f={f} mode="apart" />
  <B t={t} at={21.76} until={25.4} frame="#2fd46a" lines={[{ t: "LOPES: FIRST UFC", s: 84, c: "#8ae8a8" }, { t: "LIGHTWEIGHT FIGHT", s: 80, c: "#eaf7ff" }]} />
  <B t={t} at={25.6} until={28.3} frame="#ff5a5a" lines={[{ t: "TWICE FELL SHORT", s: 84, c: "#ff9a9a" }, { t: "AT FEATHERWEIGHT", s: 80, c: "#eaf7ff" }]} />
  <B t={t} at={28.4} until={30.07} frame="#ffd36a" lines={[{ t: "AGAINST", s: 92, c: "#eaf7ff" }, { t: "VOLKANOVSKI", s: 100, c: "#ffd36a" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(30.14, 37.23)} /><Cast t={t} f={f} mode={t < 32.1 ? "apart" : "punch"} />
  <B t={t} at={30.24} until={32.05} frame="#38b6d9" lines={[{ t: "BIG SHOTS", s: 112, c: "#8ae8ff" }, { t: "EARLY", s: 104, c: "#eaf7ff" }]} />
  <B t={t} at={32.2} until={34.4} frame="#ff7a2a" lines={[{ t: "HUGE ONE-TWO", s: 100, c: "#ffb27a" }, { t: "FROM LOPES", s: 92, c: "#eaf7ff" }]} />
  <B t={t} at={34.5} until={37.16} frame="#ff5a5a" lines={[{ t: "LEFT HOOK THROUGH", s: 80, c: "#ff9a9a" }, { t: "THE GUARD!", s: 112, c: "#eaf7ff" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(37.23, 44.48)} /><Cast t={t} f={f} mode={t < 39.9 ? "dropped" : "ref"} />
  <B t={t} at={37.33} until={39.7} frame="#ff5a5a" lines={[{ t: "OLIVEIRA DROPPED", s: 84, c: "#ff9a9a" }, { t: "TWO HAMMERFISTS", s: 80, c: "#eaf7ff" }]} />
  <B t={t} at={39.85} until={41.9} frame="#38b6d9" lines={[{ t: "REFEREE JASON HERZOG", s: 68, c: "#8ae8ff" }, { t: "JUMPED IN", s: 104, c: "#eaf7ff" }]} />
  <B t={t} at={42.0} until={44.41} frame="#ffd36a" lines={[{ t: "0:58", s: 140, c: "#ffd36a" }, { t: "ROUND ONE — OVER", s: 80, c: "#eaf7ff" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(44.48, 49.55)} /><Cast t={t} f={f} mode="stats" />
  <B t={t} at={44.58} until={47.5} frame="#2fd46a" lines={[{ t: "7 OF 10", s: 128, c: "#8ae8a8" }, { t: "SIGNIFICANT STRIKES", s: 72, c: "#eaf7ff" }]} />
  <B t={t} at={47.65} until={49.48} frame="#ffd36a" lines={[{ t: "ONE CHANGED", s: 96, c: "#eaf7ff" }, { t: "EVERYTHING", s: 104, c: "#ffd36a" }]} />
</>);
const S9 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(49.55, 59.47)} /><Cast t={t} f={f} mode="belt" />
  <B t={t} at={49.65} until={53.6} frame="#2fd46a" lines={[{ t: "LOPES 29-8", s: 112, c: "#8ae8a8" }, { t: "AGE 31 — PAYOFF", s: 76, c: "#eaf7ff" }]} />
  <B t={t} at={53.8} until={57.2} frame="#38b6d9" lines={[{ t: "OLIVEIRA 37-12", s: 96, c: "#8ae8ff" }, { t: "AGE 37", s: 92, c: "#eaf7ff" }]} />
  <B t={t} at={57.35} until={59.4} frame="#ff5a5a" lines={[{ t: "SEVENTH KNOCKOUT", s: 80, c: "#ff9a9a" }, { t: "LOSS OF HIS CAREER", s: 76, c: "#eaf7ff" }]} />
</>);
const S10 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(59.47, 63.49)} /><Cast t={t} f={f} mode="belt" />
  <B t={t} at={59.57} until={61.85} frame="#38b6d9" lines={[{ t: "3 YEARS AGO:", s: 92, c: "#8ae8ff" }, { t: "\"NOBODY KNEW ME\"", s: 80, c: "#eaf7ff" }]} />
  <B t={t} at={61.99} until={63.42} frame="#ffd36a" lines={[{ t: "NOW EVERYBODY", s: 96, c: "#ffd36a" }, { t: "DOES", s: 120, c: "#eaf7ff" }]} />
</>);
const S11 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 63.55, 64.1, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(63.49, 64.9)} /><Cast t={t} f={f} mode="belt" />
    {brandK > 0.02 ? <group position={[0, 8.6, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#0a2a42" fg="#ffd36a" size={130} frame="#2a9ad8" /></group> : null}
  </>);
};
const CUTS = [0, 6.09, 10.27, 17.22, 21.66, 30.14, 37.23, 44.48, 49.55, 59.47, 63.49, 64.9];
export const TdnV78: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#140f2c">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#100b24" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#140f2c">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#100b24" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#140f2c">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#100b24" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#140f2c" trans="flash">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#100b24">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#140f2c" trans="zoom">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#100b24">{(c) => <S10 {...c} />}</Scene>
      <Scene start={CUTS[10]} end={CUTS[11]} bg="#0c0820" trans="zoom">{(c) => <S11 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,200,120,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
