// FB REEL #127 - "Day One, 10 Dead in Gaza"
// FB 22:00 slot, premake 13 Dec 2026. Israeli strikes across Gaza on
// Fri 11 Dec killed at least ten Palestinians incl. a six-year-old girl
// in Al-Mawasi, a married couple in a tent in Gaza City and former
// national basketball player Musa Khaled Musa (Reuters/AFP, Gaza health
// officials and hospitals). Israel's military confirmed three strikes
// saying it targeted Hamas operatives, reviewing five other deaths.
// Gadi Eisenkot's first full day as PM after a 58-50 vote replacing
// Netanyahu. Hook-first, payoff middle, somber, no graphic detail,
// no victim comedy. 9:16 720x1280 30fps, 1283 frames (42.68 s).
// CUTS=[0,4.28,10.63,15.67,19.6,27.73,33.13,36.09,42.68]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Ball, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const suit: Look = { skin: "#e8b88a", body: "#1a2340", outfit: "shirt", shirt: "#33477a", hair: "short", hairColor: "#2a2a2a", shoe: "#0c0c12" };
const man: Look = { skin: "#c98f5f", body: "#3a3a46", outfit: "shirt", shirt: "#4c4c5c", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const woman: Look = { skin: "#d9a06a", body: "#63304a", outfit: "shirt", shirt: "#7a3a58", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const player: Look = { skin: "#b97f4e", body: "#7a2a1e", outfit: "shirt", shirt: "#93392a", hair: "short", hairColor: "#14100c", shoe: "#e8e2d2" };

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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.18) contrast(1.07) brightness(1.02)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
      <ThreeCanvas width={720} height={1280} camera={{ fov: 60, position: [0, 2, 8], near: 0.1, far: 200 }} gl={{ antialias: true }}>
        <color attach="background" args={[bg]} />{children({ t, f })}
      </ThreeCanvas>
      {!first && trans === "flash" ? <AbsoluteFill style={{ background: "#fff", opacity: 1 - clamp(f / 7) }} /> : null}
    </AbsoluteFill>
  );
};

const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ k, frame, lines, y = 10.9 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={13.9} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

// Dusk skyline + displacement tents, muted and still. No fire, no blasts.
const Skyline = () => (<>
  <Box p={[0, 1.0, -11.2]} s={[32, 2.0, 0.6]} color="#232636" line={1} />
  {[-12, -8.6, -5.4, 5.4, 8.6, 12].map((x, i) => <group key={x}>
    <Box p={[x, 2.4 + (i % 3) * 0.7, -11.8]} s={[2.6, 4.8 + (i % 3) * 1.4, 0.5]} color={i % 2 ? "#2e3448" : "#3a415c"} line={1} />
    {[-0.6, 0.6].map((dx) => [2.2, 3.6, 5.0].map((y) => <Box key={`${dx}-${y}`} p={[x + dx, y + (i % 3) * 0.7, -11.5]} s={[0.42, 0.55, 0.06]} color={(i + Math.round(y)) % 3 ? "#3a3f52" : "#c9a86a"} line={0} />))}
  </group>)}
  <Glow p={[0, 7.6, -11.4]} r={5.2} color="#b06a3a" o={0.28} />
</>);
const Tent = ({ p, c = "#8a7a5c" }: { p: V3; c?: string }) => (<group position={p}>
  <Box p={[-0.85, 0.85, 0]} s={[2.1, 0.14, 2.4]} color={c} rot={[0, 0, 0.72]} line={2} />
  <Box p={[0.85, 0.85, 0]} s={[2.1, 0.14, 2.4]} color={c} rot={[0, 0, -0.72]} line={2} />
  <Box p={[0, 0.62, 1.16]} s={[1.15, 1.24, 0.08]} color="#241d14" line={1} />
</group>);
const Tents = () => (<>
  <Tent p={[-4.8, 0, -5.0]} c="#a8906a" /><Tent p={[4.8, 0, -5.0]} c="#97835f" /><Tent p={[0, 0, -7.0]} c="#b09a70" />
</>);
const Candles = ({ t, n = 10 }: { t: number; n?: number }) => (<>
  {Array.from({ length: n }, (_, i) => {
    const x = (i - (n - 1) / 2) * 0.92, fl = 0.75 + 0.25 * Math.sin(t * 7 + i * 2.3);
    return <group key={i} position={[x, 0, -2.6]}>
      <Cyl p={[0, 0.28, 0]} rt={0.13} h={0.56} color="#e8e0cc" line={1} />
      <Glow p={[0, 0.78, 0.15]} r={0.42 * fl} color="#ffb03a" o={0.75} />
    </group>;
  })}
</>);
const Hospital = () => (<group position={[0, 0, -7.6]}>
  <Box p={[0, 2.5, 0]} s={[6.4, 5.0, 0.8]} color="#c8ccd4" line={2} />
  <Box p={[0, 3.9, 0.45]} s={[0.55, 1.7, 0.08]} color="#b03030" line={0} />
  <Box p={[0, 3.9, 0.45]} s={[1.7, 0.55, 0.08]} color="#b03030" line={0} />
  {[-2.2, -1.1, 1.1, 2.2].map((x) => <Box key={x} p={[x, 1.7, 0.45]} s={[0.7, 1.0, 0.06]} color="#4a5468" line={1} />)}
</group>);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 4.28)} impacts={[[2.28, 0.1]]} /><Lights warm="#e8c9a8" />
  <Floor kind="tile" a="#2c2638" b="#201b2c" unit={2.6} w={58} d={48} /><Skyline /><Tents /><Candles t={t} />
  {t < 2.28 ? <B k={1} frame="#e0483e" lines={[{ t: "DAY ONE.", s: 128, c: "#f5f7fa" }, { t: "NEW LEADER: EISENKOT", s: 56, c: "#ffd36a" }]} /> : null}
  {t >= 2.28 ? <B k={pop(t, 2.28)} frame="#e0483e" lines={[{ t: "10 DEAD", s: 128, c: "#ff6a4a" }, { t: "IN GAZA", s: 92, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(4.28, 10.63)} impacts={[[6.41, 0.08]]} /><Lights warm="#e8c9a8" />
  <Floor kind="tile" a="#2c2638" b="#201b2c" unit={2.6} w={58} d={48} /><Skyline /><Tents />
  <Person p={[-3.1, 0, -0.9]} h={4.4} look={man} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[3.1, 0, -0.9]} h={4.2} look={woman} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.4 }} />
  {t < 6.41 ? <B k={pop(t, 4.36)} frame="#ffd36a" lines={[{ t: "FRIDAY: STRIKES", s: 78, c: "#f5f7fa" }, { t: "ACROSS GAZA", s: 88, c: "#ffd36a" }]} /> : null}
  {t >= 6.41 && t < 8.34 ? <B k={pop(t, 6.49)} frame="#e0483e" lines={[{ t: "AT LEAST 10", s: 104, c: "#ff6a4a" }, { t: "PALESTINIANS KILLED", s: 58, c: "#f5f7fa" }]} /> : null}
  {t >= 8.34 ? <B k={pop(t, 8.42)} frame="#3a6ea8" lines={[{ t: "GAZA HEALTH OFFICIALS", s: 56, c: "#a8c4e8" }, { t: "AND HOSPITALS SAY", s: 64, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(10.63, 15.67)} /><Lights warm="#e2d4c2" />
  <Floor kind="tile" a="#2c2638" b="#201b2c" unit={2.6} w={58} d={48} /><Skyline /><Tents />
  <Person p={[-3.0, 0, -0.9]} h={4.3} look={woman} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[3.0, 0, -0.9]} h={4.4} look={man} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.4 }} />
  {t < 13.48 ? <B k={pop(t, 10.71)} frame="#e0483e" lines={[{ t: "A SIX-YEAR-OLD GIRL", s: 62, c: "#ff9a8a" }, { t: "IN AL-MAWASI", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 13.48 ? <B k={pop(t, 13.56)} frame="#ffd36a" lines={[{ t: "A MARRIED COUPLE", s: 72, c: "#f5f7fa" }, { t: "IN A TENT, GAZA CITY", s: 56, c: "#ffd36a" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(15.67, 19.6)} /><Lights warm="#e8dcc8" />
  <Floor kind="tile" a="#2c2638" b="#201b2c" unit={2.6} w={58} d={48} /><Skyline /><Tents />
  <Person p={[-1.6, 0, -0.9]} h={4.7} look={player} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.3 }} />
  <Ball p={[0.6, 1.05, -0.6]} r={0.72} color="#c96a2e" />
  <Box p={[0.6, 1.05, 0.14]} s={[1.46, 0.07, 0.04]} color="#3a2415" line={0} />
  <Box p={[0.6, 1.05, 0.14]} s={[0.07, 1.46, 0.04]} color="#3a2415" line={0} />
  <Candles t={t} n={5} />
  {t < 18.15 ? <B k={pop(t, 15.75)} frame="#ffd36a" lines={[{ t: "FORMER NATIONAL", s: 72, c: "#f5f7fa" }, { t: "BASKETBALL PLAYER", s: 64, c: "#ffd36a" }]} /> : null}
  {t >= 18.15 ? <B k={pop(t, 18.23)} frame="#e0483e" lines={[{ t: "MUSA KHALED MUSA", s: 74, c: "#ff9a8a" }, { t: "AMONG THE DEAD", s: 64, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(19.6, 27.73)} impacts={[[21.89, 0.1], [25.58, 0.08]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#26304a" b="#1a2238" unit={2.6} w={58} d={48} /><Skyline /><Hospital />
  <Person p={[-3.3, 0, -0.7]} h={4.4} look={suit} f={f} pose={{ mood: "worry", arms: "point", armK: 0.85, lookX: 0.5 }} />
  <Person p={[3.3, 0, -0.7]} h={4.2} look={woman} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.4 }} />
  {t < 20.49 ? <B k={pop(t, 19.68)} frame="#ffd36a" lines={[{ t: "HERE IS", s: 84, c: "#f5f7fa" }, { t: "THE PAYOFF", s: 96, c: "#ffd36a" }]} /> : null}
  {t >= 20.49 && t < 22.85 ? <B k={pop(t, 20.57)} frame="#e0483e" lines={[{ t: "ISRAEL'S MILITARY:", s: 62, c: "#a8c4e8" }, { t: "3 STRIKES CONFIRMED", s: 66, c: "#ff6a4a" }]} /> : null}
  {t >= 22.85 && t < 24.97 ? <B k={pop(t, 22.93)} frame="#3a6ea8" lines={[{ t: "\"TARGETED HAMAS", s: 68, c: "#f5f7fa" }, { t: "OPERATIVES,\" IT SAID", s: 60, c: "#a8c4e8" }]} /> : null}
  {t >= 24.97 ? <B k={pop(t, 25.05)} frame="#ffd36a" lines={[{ t: "5 OTHER DEATHS", s: 80, c: "#ffd36a" }, { t: "STILL BEING REVIEWED", s: 56, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(27.73, 33.13)} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#2a2e42" b="#1e2234" unit={2.6} w={58} d={48} /><Skyline />
  <Box p={[0, 1.6, -7.2]} s={[7.6, 3.2, 0.8]} color="#3d4666" line={2} />
  {[-2.8, -1.4, 0, 1.4, 2.8].map((x) => <Box key={x} p={[x, 1.6, -6.75]} s={[0.55, 2.6, 0.08]} color="#c9ccd8" line={1} />)}
  <Person p={[0, 0, -1.2]} h={4.6} look={suit} f={f} pose={{ mood: "worry", arms: "down", lookX: 0 }} />
  {t < 29.53 ? <B k={pop(t, 27.81)} frame="#ffd36a" lines={[{ t: "GADI EISENKOT", s: 88, c: "#ffd36a" }, { t: "ISRAEL'S NEW LEADER", s: 58, c: "#f5f7fa" }]} /> : null}
  {t >= 29.53 ? <B k={pop(t, 29.61)} frame="#3a6ea8" lines={[{ t: "HIS FIRST FULL DAY", s: 66, c: "#f5f7fa" }, { t: "AS PRIME MINISTER", s: 66, c: "#a8c4e8" }]} /> : null}
</>);
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(33.13, 36.09)} impacts={[[33.21, 0.09]]} /><Lights warm="#e8dcc8" />
  <Floor kind="tile" a="#2a2e42" b="#1e2234" unit={2.6} w={58} d={48} /><Skyline />
  <Box p={[0, 1.6, -7.2]} s={[7.6, 3.2, 0.8]} color="#3d4666" line={2} />
  {[-2.8, -1.4, 0, 1.4, 2.8].map((x) => <Box key={x} p={[x, 1.6, -6.75]} s={[0.55, 2.6, 0.08]} color="#c9ccd8" line={1} />)}
  <Person p={[-2.9, 0, -0.9]} h={4.5} look={suit} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4 }} />
  <Person p={[2.9, 0, -0.9]} h={4.4} look={man} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.4 }} />
  {t < 34.41 ? <B k={pop(t, 33.21)} frame="#ffd36a" lines={[{ t: "LAWMAKERS BACKED HIM", s: 56, c: "#f5f7fa" }, { t: "58 TO 50", s: 116, c: "#ffd36a" }]} /> : null}
  {t >= 34.41 ? <B k={pop(t, 34.49)} frame="#3a6ea8" lines={[{ t: "REPLACING", s: 84, c: "#f5f7fa" }, { t: "BENJAMIN NETANYAHU", s: 58, c: "#a8c4e8" }]} /> : null}
</>);
const S8 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(36.09, 42.68)} /><Lights warm="#e8eef7" />
  <Floor kind="tile" a="#262a3e" b="#1a1e2e" unit={2.6} w={60} d={52} /><Skyline /><Tents /><Candles t={t} />
  <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
  {t < 38.94 ? <B k={pop(t, 36.17)} frame="#3a6ea8" lines={[{ t: "A NEW LEADER", s: 84, c: "#f5f7fa" }, { t: "PROMISED CHANGE", s: 76, c: "#a8c4e8" }]} /> : null}
  {t >= 38.94 && t < 41.13 ? <B k={pop(t, 39.02)} frame="#e0483e" lines={[{ t: "DAY ONE IN GAZA:", s: 70, c: "#ff9a8a" }, { t: "PAINFULLY FAMILIAR", s: 62, c: "#f5f7fa" }]} /> : null}
  {t >= 41.13 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 41.23), pop(t, 41.23), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 4.28, 10.63, 15.67, 19.6, 27.73, 33.13, 36.09, 42.68];
export const FbV127: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#2a2133">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#2a2133">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#281f31">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#281f31">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#16203a" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#20263a">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#20263a">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#181c2c">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,110,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
