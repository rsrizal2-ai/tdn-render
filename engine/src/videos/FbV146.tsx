// FB REEL #146 - "31 in 12 Minutes: Luka Broke Kobe's Record" FB 06:00 premake 18 Dec 2026. AP/theScore + Reuters + TSN: Lakers 121-118 Timberwolves 16 Dec, Doncic 31 first-quarter points broke Kobe Bryant's Lakers quarter record 30, finished 42, back from bruised calf. 870 frames 29.0s.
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

const star: Look = { skin: "#e8b88a", body: "#3a1e5c", outfit: "shirt", shirt: "#552583", hair: "short", hairColor: "#3a2a1a", shoe: "#fdb927" };
const legend: Look = { skin: "#8a5a34", body: "#fdb927", outfit: "shirt", shirt: "#ffd36a", hair: "short", hairColor: "#14100c", shoe: "#552583" };
const mate: Look = { skin: "#e8b88a", body: "#24406e", outfit: "shirt", shirt: "#2e5aa8", hair: "short", hairColor: "#2a2a2a", shoe: "#f5f7fa" };


// Indoor basketball arena: stands, court lines, hoop. Generic toon stand-ins, no logos.
const Arena = () => (<>
  <Box p={[0, 3.2, -11.6]} s={[32, 6.4, 0.6]} color="#20243a" line={1} />
  {[-12, -8, -4, 0, 4, 8, 12].map((x, i) => <group key={x}>
    {[1.6, 3.0, 4.4, 5.8].map((y, j) => <Box key={y} p={[x + (j % 2 ? 0.7 : -0.7), y, -11.2]} s={[2.6, 0.55, 0.08]} color={(i + j) % 3 ? "#3a4266" : "#c8ccd8"} line={0} />)}
  </group>)}
  {[-7.5, 7.5].map((x) => <group key={x}>
    <Cyl p={[x, 4.5, -9.5]} rt={0.09} h={9} color="#8a93a8" line={1} />
    <Glow p={[x, 9.2, -9.2]} r={2.2} color="#fff2c4" o={0.8} />
  </group>)}
  <Box p={[0, 0.03, -2.2]} s={[16, 0.05, 0.18]} color="#f5f7fa" line={0} />
  <Box p={[0, 0.04, -5.6]} s={[7, 0.05, 0.16]} color="#20243a" line={0} />
  <Cyl p={[4.4, 3.2, -7.2]} rt={0.12} h={6.4} color="#3a3a46" line={1} />
  <Box p={[4.4, 6.9, -7.0]} s={[2.7, 1.8, 0.14]} color="#f5f7fa" line={1} />
  <Box p={[4.4, 6.7, -6.9]} s={[1.2, 0.9, 0.08]} color="#e0483e" line={0} />
  <Box p={[4.4, 6.05, -6.45]} s={[1.25, 0.12, 0.7]} color="#e06a1e" line={1} />
</>);
const Court = () => <Floor kind="plank" a="#c88a4a" b="#b2763a" unit={2.2} w={58} d={48} />;
const Basketball = ({ p }: { p: V3 }) => (<group position={p}>
  <Ball p={[0, 0, 0]} r={0.55} color="#d86a1e" />
  <Box p={[0, 0, 0.53]} s={[1.0, 0.08, 0.05]} color="#2a1a10" line={0} />
  <Box p={[0, 0, 0.53]} s={[0.08, 1.0, 0.05]} color="#2a1a10" line={0} />
</group>);



const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 5.08)} impacts={[[1.13, 0.1]]} /><Lights warm="#ffe9c4" />
  <Court /><Arena />
  <Person p={[-1.7, 0, -0.9]} h={5.2} look={star} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
  <Person p={[2.2, 0, -1.2]} h={4.6} look={mate} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  <Basketball p={[0.2, 0.55, -0.3]} />
  {t < 3.22 ? <B k={1} frame="#fdb927" lines={[{ t: "31 IN 12 MINUTES", s: 96, c: "#ffd36a" }, { t: "LUKA DONCIC", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 3.22 ? <B k={pop(t, 3.22)} frame="#e0483e" lines={[{ t: "BROKE KOBE'S", s: 92, c: "#f5f7fa" }, { t: "LAKERS RECORD", s: 92, c: "#ffd36a" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => {
  const k = seg(t, 7.4, 9.7);
  return (<>
  <Cam t={t} keys={K(5.08, 11.78)} impacts={[[9.71, 0.1]]} /><Lights warm="#e8eef7" />
  <Court /><Arena />
  <Person p={[-2.0, 0, -0.9]} h={5.2} look={star} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.4 }} />
  <Person p={[1.6, 0, -1.2]} h={4.6} look={mate} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.3 }} />
  <Basketball p={[lerp(1.2, 4.2, k), lerp(1.4, 6.1, k) + Math.sin(k * Math.PI) * 1.2, lerp(-0.6, -6.2, k)]} />
  {t < 7.41 ? <B k={pop(t, 5.16)} frame="#8a93a8" lines={[{ t: "BACK FROM A", s: 84, c: "#f5f7fa" }, { t: "BRUISED CALF", s: 92, c: "#ffd36a" }]} /> : null}
  {t >= 7.41 ? <B k={pop(t, 7.41)} frame="#fdb927" lines={[{ t: "LUKA 31 - WOLVES 30", s: 76, c: "#ffd36a" }, { t: "ONE QUARTER", s: 92, c: "#f5f7fa" }]} /> : null}
  </>);
};
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(11.78, 16.28)} impacts={[[14.5, 0.1]]} /><Lights warm="#ffe9c4" />
  <Court /><Arena /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[-1.8, 0, -0.9]} h={5.2} look={star} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
  <Person p={[2.0, 0, -1.3]} h={4.6} look={legend} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  <Basketball p={[0.2, 0.55, -0.3]} />
  {t < 14.5 ? <B k={pop(t, 11.86)} frame="#fdb927" lines={[{ t: "SEVEN THREES", s: 92, c: "#ffd36a" }, { t: "4 STRAIGHT TRIPS", s: 80, c: "#f5f7fa" }]} /> : null}
  {t >= 14.5 ? <B k={pop(t, 14.5)} frame="#e0483e" lines={[{ t: "KOBE'S OLD MARK", s: 84, c: "#f5f7fa" }, { t: "30", s: 140, c: "#ff6a4a" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(16.28, 23.16)} impacts={[[19.53, 0.09]]} /><Lights warm="#e8eef7" />
  <Court /><Arena />
  <Person p={[-1.2, 0, -0.8]} h={5.3} look={star} f={f} pose={{ mood: "nerv", arms: "down", lookX: 0.4 }} />
  <Person p={[2.4, 0, -1.4]} h={4.5} look={mate} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.4 }} />
  <Basketball p={[-2.8, 0.55, -0.3]} />
  {t < 19.53 ? <B k={pop(t, 16.36)} frame="#e0483e" lines={[{ t: "MINNESOTA NEARLY", s: 80, c: "#f5f7fa" }, { t: "STOLE IT BACK", s: 92, c: "#ff6a4a" }]} /> : null}
  {t >= 19.53 && t < 21.4 ? <B k={pop(t, 19.53)} frame="#fdb927" lines={[{ t: "LAKERS HOLD ON", s: 84, c: "#f5f7fa" }, { t: "121-118", s: 140, c: "#ffd36a" }]} /> : null}
  {t >= 21.4 ? <B k={pop(t, 21.4)} frame="#c8ccd8" lines={[{ t: "AUSTIN REAVES", s: 84, c: "#f5f7fa" }, { t: "35 POINTS", s: 96, c: "#ffd36a" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(23.16, 29.0)} impacts={[[23.8, 0.1]]} /><Lights warm="#ffe9c4" />
  <Court /><Arena /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[-1.7, 0, -0.9]} h={5.3} look={star} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.2 }} />
  <Person p={[1.9, 0, -1.2]} h={4.8} look={legend} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.3 }} />
  <Basketball p={[0.2, 0.55, -0.3]} />
  {t < 24.78 ? <B k={pop(t, 23.24)} frame="#fdb927" lines={[{ t: "LUKA FINISHED", s: 84, c: "#f5f7fa" }, { t: "42 POINTS", s: 110, c: "#ffd36a" }]} /> : null}
  {t >= 24.78 ? <B k={pop(t, 24.78)} frame="#e0483e" lines={[{ t: "LAKERS LEGEND...", s: 80, c: "#f5f7fa" }, { t: "OR KOBE UNTOUCHABLE?", s: 68, c: "#ff6a4a" }]} /> : null}
  {t >= 27.9 ? <group position={[0, 6.4, -5.2]} scale={[pop(t, 27.9), pop(t, 27.9), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 5.08, 11.78, 16.28, 23.16, 29.0];
export const FbV146: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#181c30">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#141826" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#181c30">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#141826" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#181c30">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,110,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
