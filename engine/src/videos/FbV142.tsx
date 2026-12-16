import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Ball, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key } from "../style/extra";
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

// FB REEL #142 - "Wembanyama 39 - 15 of Final 16" FB 06:00 premake 17 Dec 2026. ESPN/AP+Reuters 16 Dec: Spurs 117-113 Cavs, Wemby 39pts 19 in 4th, 15 of final 16, outscored Cavs 15-14 last 7min, 22-5 NBA-best. 867 frames 28.90s. CUTS=[0,4.89,11.04,18.59,21.51,28.90]
const wemby: Look = { skin: "#8a5a34", body: "#e8e2d2", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#14100c", shoe: "#c9a227" };
const cav: Look = { skin: "#c98f5f", body: "#6e1e2e", outfit: "shirt", shirt: "#8c2e3e", hair: "short", hairColor: "#14100c", shoe: "#f5f7fa" };
const mate2: Look = { skin: "#d9a06a", body: "#2a2a32", outfit: "shirt", shirt: "#3a3a46", hair: "short", hairColor: "#14100c", shoe: "#f5f7fa" };

// Indoor arena: crowd tiers, court lines, hoop right. Generic, no logos.
const Arena = () => (<>
  <Box p={[0, 5.2, -12.6]} s={[36, 10.4, 0.6]} color="#1a2036" line={1} />
  {[3.4, 5.4, 7.4].map((y) => <group key={y}>
    {[-14, -10.5, -7, -3.5, 0, 3.5, 7, 10.5, 14].map((x) => <Ball key={x} p={[x, y, -12.1]} r={0.42} color={x % 7 === 0 ? "#ffd36a" : "#4a5a8c"} />)}
  </group>)}
  <Box p={[0, 9.8, -12.6]} s={[36, 0.8, 0.9]} color="#c9a227" line={1} />
  {[-8.5, 8.5].map((x) => <Glow key={x} p={[x, 10.8, -9.4]} r={2.8} color="#fff2c4" o={0.7} />)}
  <Box p={[0, 0.03, -1.2]} s={[18, 0.05, 0.22]} color="#f5f7fa" line={0} />
  <Box p={[0, 0.03, -6.2]} s={[18, 0.05, 0.18]} color="#ffd36a" line={0} />
  <Cyl p={[0, 0.04, -3.6]} rt={1.7} h={0.05} color="#8c5a2e" line={1} />
</>);
const Court = () => <Floor kind="tile" a="#b87a3e" b="#a66a32" unit={2.6} w={58} d={48} />;
const Hoop = ({ p }: { p: V3 }) => (
  <group position={p}>
    <Cyl p={[1.3, 2.6, 0]} rt={0.14} h={5.2} color="#3a3a46" line={1} />
    <Box p={[0.55, 5.1, 0]} s={[1.7, 0.22, 0.22]} color="#3a3a46" line={1} />
    <Box p={[-0.35, 4.75, 0]} s={[0.14, 1.5, 2.0]} color="#e8ecf4" line={1} />
    <Cyl p={[-0.85, 4.25, 0]} rt={0.46} h={0.09} color="#e06a1e" line={1} />
    <Cyl p={[-0.85, 3.85, 0]} rt={0.34} rb={0.22} h={0.75} color="#f5f7fa" line={0} />
  </group>
);
const BallArc = ({ t, a, from }: { t: number; a: number; from: V3 }) => {
  const k = clamp((t - a) / 0.9);
  if (k <= 0 || k >= 1) return null;
  const x = lerp(from[0], 3.15, k), y = lerp(from[1], 4.35, k) + Math.sin(k * Math.PI) * 1.5;
  return <Ball p={[x, y, -3.4]} r={0.34} color="#e06a1e" />;
};

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 4.89)} impacts={[[0.1, 0.07]]} /><Lights warm="#ffe9c4" />
  <Court /><Arena /><Hoop p={[4.0, 0, -3.4]} />
  <Person p={[-0.6, 0, -2.4]} h={4.6} look={wemby} f={f} pose={{ mood: "happy", arms: "point", armK: 0.95, lookX: 0.5 }} />
  <Person p={[2.0, 0, -2.0]} h={3.4} look={cav} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.5 }} />
  <BallArc t={t} a={1.2} from={[-0.2, 4.2, -3.4]} />
  <B k={1} frame="#ffd36a" lines={[{ t: "39 PTS. 19 IN THE 4TH.", s: 72, c: "#ffd36a" }, { t: "WEMBANYAMA", s: 96, c: "#f5f7fa" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(4.89, 11.04)} impacts={[[8.72, 0.08]]} /><Lights warm="#ffe9c4" />
  <Court /><Arena /><Hoop p={[4.0, 0, -3.4]} />
  <Person p={[-1.4, 0, -2.4]} h={4.6} look={wemby} f={f} pose={{ mood: "nerv", arms: "point", armK: 0.9, lookX: 0.5 }} />
  <Person p={[1.4, 0, -1.9]} h={3.4} look={cav} f={f} pose={{ mood: "happy", arms: "point", armK: 0.8, lookX: -0.4 }} />
  <BallArc t={t} a={9.0} from={[-1.0, 4.2, -3.4]} />
  {t < 8.52 ? <B k={pop(t, 4.97)} frame="#ff8a6a" lines={[{ t: "SPURS TRAILED 111-107", s: 66, c: "#f5f7fa" }, { t: "3:28 LEFT", s: 100, c: "#ff8a6a" }]} /> : null}
  {t >= 8.52 ? <B k={pop(t, 8.52)} frame="#7ac98a" lines={[{ t: "9 STRAIGHT POINTS", s: 76, c: "#7ac98a" }, { t: "WEMBY ANSWERED", s: 72, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(11.04, 18.59)} impacts={[[13.92, 0.08]]} /><Lights warm="#ffe9c4" />
  <Court /><Arena /><Hoop p={[4.0, 0, -3.4]} />
  <Person p={[-0.4, 0, -2.2]} h={4.8} look={wemby} f={f} pose={{ mood: "happy", arms: "point", armK: 1, lookX: 0.5 }} />
  <Person p={[-2.8, 0, -1.9]} h={3.4} look={mate2} f={f} pose={{ mood: "happy", arms: "point", armK: 0.7, lookX: 0.4 }} />
  <Person p={[2.2, 0, -1.9]} h={3.4} look={cav} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.5 }} />
  <BallArc t={t} a={12.2} from={[0, 4.4, -3.4]} />
  <BallArc t={t} a={15.2} from={[0, 4.4, -3.4]} />
  {t < 13.92 ? <B k={pop(t, 11.12)} frame="#ffd36a" lines={[{ t: "15 OF THE FINAL 16", s: 80, c: "#ffd36a" }, { t: "SPURS POINTS", s: 72, c: "#f5f7fa" }]} /> : null}
  {t >= 13.92 ? <B k={pop(t, 13.92)} frame="#7ac98a" lines={[{ t: "OUTSCORED THE CAVS", s: 68, c: "#f5f7fa" }, { t: "15 TO 14", s: 110, c: "#7ac98a" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(18.59, 21.51)} /><Lights warm="#ffe9c4" />
  <Court /><Arena /><Hoop p={[4.0, 0, -3.4]} />
  <Person p={[-0.4, 0, -2.3]} h={4.7} look={wemby} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, lookX: 0.4 }} />
  <Ball p={[0.6, 3.6, -3.0]} r={0.36} color="#e06a1e" />
  <B k={pop(t, 18.67)} frame="#ffd36a" lines={[{ t: "30 AFTER HALFTIME", s: 76, c: "#ffd36a" }, { t: "12 REBOUNDS", s: 84, c: "#f5f7fa" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(21.51, 28.9)} /><Lights warm="#ffe9c4" />
  <Court /><Arena /><Hoop p={[4.0, 0, -3.4]} />
  <Person p={[-0.6, 0, -2.3]} h={4.7} look={wemby} f={f} pose={{ mood: "happy", arms: "point", armK: 1, lookX: 0.3 }} />
  <Person p={[-2.8, 0, -1.9]} h={3.4} look={mate2} f={f} pose={{ mood: "happy", arms: "point", armK: 0.8, lookX: 0.4 }} />
  <Person p={[2.2, 0, -1.9]} h={3.4} look={cav} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  {t < 26.44 ? <B k={pop(t, 21.59)} frame="#7ac98a" lines={[{ t: "SPURS WIN 117-113", s: 80, c: "#7ac98a" }, { t: "22-5, NBA-BEST", s: 80, c: "#ffd36a" }]} /> : null}
  {t >= 26.44 ? <B k={pop(t, 26.44)} frame="#ffd36a" lines={[{ t: "MVP FAVORITE", s: 92, c: "#ffd36a" }, { t: "ALREADY?", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 27.6 ? <group position={[0, 6.2, -5.2]} scale={[pop(t, 27.6), pop(t, 27.6), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 4.89, 11.04, 18.59, 21.51, 28.9];
export const FbV142: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#141a30">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#12182c" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#141a30">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#12182c">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#141a30">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,210,140,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
