// FB REEL #93 — "63 Goals. 63 Games."
// FB 02:00 slot, premake 10 Dec 2026. Barcelona beat Manchester City 2-1
// at Camp Nou, Tuesday 8 Dec 2026: Fermin Lopez 34' header, Haaland
// equalizer = 63rd UCL goal in 63rd appearance, 7th all-time, Raphinha
// 78' winner four minutes later; Barca lead league phase, City 10th.
// Verified 10 Dec 2026: Sportsnet + USA Today + Fanatik (>=2 independent).
// Hook-first, payoff middle. 9:16 720x1280 30fps, 1281 frames (42.67 s).
// CUTS=[0,8.21,15.98,22.8,29.67,36.75,42.67]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";


const haaland: Look = { skin: "#f0c8a0", body: "#6cabdd", outfit: "shirt", shirt: "#8fd0f5", hair: "bob", hairColor: "#e8d27a", shoe: "#0c0c12" };
const city: Look = { skin: "#d9a06a", body: "#4a90c8", outfit: "shirt", shirt: "#6cabdd", hair: "short", hairColor: "#2a1a12", shoe: "#0c0c12" };
const barca: Look = { skin: "#c98f5f", body: "#a50044", outfit: "shirt", shirt: "#004d98", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const barca2: Look = { skin: "#a8764a", body: "#004d98", outfit: "shirt", shirt: "#a50044", hair: "bob", hairColor: "#14141c", shoe: "#0c0c12" };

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

const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ k, frame, lines, y = 11.15 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));

const Pitch = () => (<>
  <Box p={[0, 1.5, -9.5]} s={[30, 3, 0.6]} color="#123a6e" line={1} />
  <Box p={[0, 3.15, -9.5]} s={[30, 0.3, 0.7]} color="#e8b84a" line={0} />
  <Box p={[0, 0.06, -4.5]} s={[30, 0.12, 0.5]} color="#f5f7fa" line={0} />
  <Box p={[0, 0.06, -7.5]} s={[30, 0.12, 0.5]} color="#f5f7fa" line={0} />
  {[-9, -6, -3, 0, 3, 6, 9].map((x, i) => <Box key={x} p={[x, 5.6 + (i % 2) * 1.1, -11.5]} s={[1.1, 1.1, 0.4]} color={i % 3 === 0 ? "#a50044" : i % 3 === 1 ? "#f5f7fa" : "#004d98"} line={0} />)}
</>);
const Goal = ({ x = 4.6 }: { x?: number }) => (<group position={[x, 0, -6.2]}>
  <Box p={[-1.4, 1.4, 0]} s={[0.22, 2.8, 0.22]} color="#f5f7fa" line={1} />
  <Box p={[1.4, 1.4, 0]} s={[0.22, 2.8, 0.22]} color="#f5f7fa" line={1} />
  <Box p={[0, 2.85, 0]} s={[3.0, 0.22, 0.22]} color="#f5f7fa" line={1} />
  <Box p={[0, 1.4, -0.9]} s={[2.8, 2.7, 0.12]} color="#cfeaf8" line={0} />
</group>);
const Ball = ({ t, x0 = -4 }: { t: number; x0?: number }) => {
  const x = x0 + ((t * 3.2) % 8);
  return <Box p={[x, 0.35, -3.2]} s={[0.7, 0.7, 0.7]} color="#f5f7fa" line={1} />;
};
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 8.21)} impacts={[[0.2, 0.12], [2.6, 0.09], [6.1, 0.1]]} /><Lights warm="#eaf4ff" />
  <Floor kind="tile" a="#2e7d46" b="#256b3a" unit={2.6} w={58} d={48} /><Pitch /><Goal /><Ball t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.5} look={haaland} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={barca} f={f} pose={{ mood: "laugh", arms: "up", lookX: -0.5 }} />
  {t < 2.5 ? <B k={pop(t, 0.1)} frame="#6cabdd" lines={[{ t: "63 GOALS", s: 150, c: "#ffd36a" }, { t: "63 GAMES", s: 150, c: "#f5f7fa" }]} /> : null}
  {t >= 2.5 && t < 6.0 ? <B k={pop(t, 2.6)} frame="#6cabdd" lines={[{ t: "A GOAL A GAME", s: 104, c: "#8fd0f5" }, { t: "HAALAND", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 6.0 ? <B k={pop(t, 6.1)} frame="#a50044" lines={[{ t: "BARCA STILL BEAT", s: 92, c: "#ff8ab5" }, { t: "MAN CITY", s: 128, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(8.21, 15.98)} impacts={[[8.3, 0.09], [10.3, 0.09], [12.9, 0.1]]} /><Lights warm="#eaf4ff" />
  <Floor kind="tile" a="#2a7441" b="#216033" unit={2.6} w={58} d={48} /><Pitch /><Goal x={-4.6} /><Ball t={t} x0={-2} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={barca} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.4} look={city} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.5 }} />
  {t < 10.2 ? <B k={pop(t, 8.3)} frame="#a50044" lines={[{ t: "FERMIN LOPEZ", s: 112, c: "#ffd36a" }, { t: "HEADER", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 10.2 && t < 12.8 ? <B k={pop(t, 10.3)} frame="#ffd36a" lines={[{ t: "34TH MINUTE", s: 112, c: "#ffd36a" }, { t: "CAMP NOU", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 12.8 ? <B k={pop(t, 12.9)} frame="#6cabdd" lines={[{ t: "DONNARUMMA", s: 112, c: "#8fd0f5" }, { t: "FLAPPED AT IT", s: 104, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(15.98, 22.8)} impacts={[[16.1, 0.08], [18.5, 0.11], [21.6, 0.09]]} /><Lights warm="#fff2d8" />
  <Floor kind="tile" a="#2e7d46" b="#256b3a" unit={2.6} w={58} d={48} /><Pitch /><Goal /><Ball t={t} x0={-3} />
  <Glow p={[0, 6.4, -5]} r={1.1} color="#ffd36a" o={0.7} />
  <Person p={[0, 0, -1.6]} h={4.6} look={haaland} f={f} pose={{ mood: "grin", arms: "up", lookX: 0 }} />
  <Person p={[-3.0, 0, -0.9]} h={4.2} look={city} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0.5 }} />
  <Person p={[3.0, 0, -0.9]} h={4.2} look={barca2} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.5 }} />
  {t < 18.4 ? <B k={pop(t, 16.1)} frame="#6cabdd" lines={[{ t: "CITY PUSHED", s: 120, c: "#8fd0f5" }, { t: "AFTER HALFTIME", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 18.4 && t < 21.5 ? <B k={pop(t, 18.5)} frame="#ffd36a" lines={[{ t: "HAALAND HEADED", s: 100, c: "#ffd36a" }, { t: "THE EQUALIZER", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 21.5 ? <B k={pop(t, 21.6)} frame="#6cabdd" lines={[{ t: "LOOPED OVER", s: 112, c: "#8fd0f5" }, { t: "JOAN GARCIA", s: 112, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(22.8, 29.67)} impacts={[[23.9, 0.12], [26.2, 0.1], [28.1, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#2a7441" b="#216033" unit={2.6} w={58} d={48} /><Pitch /><Goal /><Ball t={t} />
  <Glow p={[0, 6.4, -5]} r={1.3} color="#ffd36a" o={0.8} />
  <Person p={[-2.7, 0, -0.9]} h={4.6} look={haaland} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={barca} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  {t < 26.1 ? <B k={pop(t, 23.9)} frame="#ffd36a" lines={[{ t: "63RD UCL GOAL", s: 104, c: "#ffd36a" }, { t: "THE PAYOFF", s: 120, c: "#f5f7fa" }]} /> : null}
  {t >= 26.1 && t < 28.0 ? <B k={pop(t, 26.2)} frame="#6cabdd" lines={[{ t: "IN ONLY HIS", s: 104, c: "#8fd0f5" }, { t: "63RD GAME", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 28.0 ? <B k={pop(t, 28.1)} frame="#ffd36a" lines={[{ t: "ALREADY 7TH", s: 120, c: "#ffd36a" }, { t: "ALL-TIME", s: 140, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(29.67, 36.75)} impacts={[[30.2, 0.09], [33.3, 0.11], [36.0, 0.1]]} /><Lights warm="#eaf4ff" />
  <Floor kind="tile" a="#2e7d46" b="#256b3a" unit={2.6} w={58} d={48} /><Pitch /><Goal x={-4.6} /><Ball t={t} x0={-2} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={barca2} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.5} look={haaland} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.5 }} />
  {t < 33.2 ? <B k={pop(t, 30.2)} frame="#a50044" lines={[{ t: "CELEBRATION LASTED", s: 84, c: "#ff8ab5" }, { t: "JUST 4 MINUTES", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 33.2 && t < 35.9 ? <B k={pop(t, 33.3)} frame="#ffd36a" lines={[{ t: "78TH MINUTE", s: 120, c: "#ffd36a" }, { t: "RAPHINHA", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 35.9 ? <B k={pop(t, 36.0)} frame="#a50044" lines={[{ t: "BARCA TOOK IT", s: 104, c: "#ff8ab5" }, { t: "2-1", s: 170, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(36.75, 42.67)} impacts={[[36.8, 0.1], [38.7, 0.1], [41.3, 0.08]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#2a7441" b="#216033" unit={2.6} w={60} d={52} /><Pitch /><Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={barca} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0.4 }} />
  <Person p={[0, 0, -1.8]} h={4.4} look={barca2} f={f} pose={{ mood: "grin", arms: "up", lookX: 0 }} />
  <Person p={[2.7, 0, -0.9]} h={4.5} look={haaland} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.4 }} />
  {t < 38.6 ? <B k={pop(t, 36.8)} frame="#a50044" lines={[{ t: "BARCA LEAD", s: 128, c: "#ffd36a" }, { t: "THE LEAGUE PHASE", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 38.6 && t < 41.1 ? <B k={pop(t, 38.7)} frame="#6cabdd" lines={[{ t: "CITY SIT 10TH", s: 120, c: "#8fd0f5" }, { t: "OUTSIDE AUTOMATIC", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 41.1 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 41.25), pop(t, 41.25), 1]}><Sign p={[0, 0, 0]} s={[12.6, 2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 8.21, 15.98, 22.8, 29.67, 36.75, 42.67];
export const FbV93: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0d2138">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0d1e33" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#10243a">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1c1420" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0d1e33">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#141426" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(160,200,240,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
