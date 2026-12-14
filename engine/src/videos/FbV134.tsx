// FB REEL #134 - "459 Goals. Mbappe Just Passed Messi" FB 06:00 premake 15 Dec 2026. Eurofootball/AP + SoyFutbol 14 Dec: 459 before 28 vs Messi 458, penalty vs Osasuna, Madrid 5-0, breakdown 256/109/67/27, UCL 78 vs 77. Hook-first, payoff middle. 938 frames 31.17s. CUTS=[0,5.21,8.93,14.47,20.71,26.44,31.17]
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

const star: Look = { skin: "#8a5a34", body: "#e8e2d2", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#14100c", shoe: "#c9a227" };
const legend: Look = { skin: "#e8b88a", body: "#6ab8e8", outfit: "shirt", shirt: "#a8d8f5", hair: "short", hairColor: "#2a1c12", shoe: "#0c0c12" };
const mate: Look = { skin: "#e8b88a", body: "#24406e", outfit: "shirt", shirt: "#2e5aa8", hair: "short", hairColor: "#2a2a2a", shoe: "#f5f7fa" };

// Floodlit stadium: stands, pitch lines, goal frame. Generic toon stand-ins, no logos.
const Stadium = () => (<>
  <Box p={[0, 3.2, -11.6]} s={[32, 6.4, 0.6]} color="#1c2a52" line={1} />
  {[-12, -8, -4, 0, 4, 8, 12].map((x, i) => <group key={x}>
    {[1.6, 3.0, 4.4, 5.8].map((y, j) => <Box key={y} p={[x + (j % 2 ? 0.7 : -0.7), y, -11.2]} s={[2.6, 0.55, 0.08]} color={(i + j) % 3 ? "#33477a" : "#c9a227"} line={0} />)}
  </group>)}
  {[-7.5, 7.5].map((x) => <group key={x}>
    <Cyl p={[x, 4.5, -9.5]} rt={0.09} h={9} color="#8a93a8" line={1} />
    <Glow p={[x, 9.2, -9.2]} r={2.2} color="#fff2c4" o={0.8} />
  </group>)}
  <Box p={[0, 0.03, -2.2]} s={[16, 0.05, 0.18]} color="#f5f7fa" line={0} />
  <Box p={[-4.6, 1.7, -7.4]} s={[0.16, 3.4, 0.16]} color="#f5f7fa" line={1} />
  <Box p={[4.6, 1.7, -7.4]} s={[0.16, 3.4, 0.16]} color="#f5f7fa" line={1} />
  <Box p={[0, 3.4, -7.4]} s={[9.4, 0.16, 0.16]} color="#f5f7fa" line={1} />
</>);
const Pitch = () => <Floor kind="tile" a="#1e7a3e" b="#176331" unit={2.6} w={58} d={48} />;
const Football = ({ p }: { p: V3 }) => (<group position={p}>
  <Ball p={[0, 0, 0]} r={0.55} color="#f5f7fa" />
  <Box p={[0, 0, 0.52]} s={[0.4, 0.4, 0.06]} color="#14181f" line={0} />
</group>);


const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 5.21)} impacts={[[2.8, 0.1]]} /><Lights warm="#ffe9c4" />
  <Pitch /><Stadium />
  <Person p={[-1.9, 0, -0.9]} h={4.8} look={star} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
  <Person p={[2.1, 0, -1.2]} h={4.5} look={legend} f={f} pose={{ mood: "smile", arms: "chest", lookX: -0.4 }} />
  <Football p={[-0.2, 0.55, -0.4]} />
  {t < 3.42 ? <B k={1} frame="#ffd36a" lines={[{ t: "459", s: 150, c: "#ffd36a" }, { t: "MBAPPE", s: 92, c: "#f5f7fa" }, { t: "PASSED MESSI", s: 66, c: "#ff6a4a" }]} /> : null}
  {t >= 3.42 ? <B k={pop(t, 3.42)} frame="#e0483e" lines={[{ t: "PASSED LIONEL MESSI", s: 66, c: "#f5f7fa" }, { t: "BEFORE TURNING 28", s: 66, c: "#ffd36a" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(5.21, 8.93)} impacts={[[6.21, 0.09]]} /><Lights warm="#e8eef7" />
  <Pitch /><Stadium />
  <Person p={[0, 0, -1.0]} h={4.6} look={legend} f={f} pose={{ mood: "smile", arms: "point", armK: 0.9, lookX: 0 }} />
  <Football p={[1.6, 0.55, -0.5]} />
  {t < 7.8 ? <B k={pop(t, 5.29)} frame="#6ab8e8" lines={[{ t: "MESSI: 458", s: 104, c: "#a8d8f5" }, { t: "AT THE SAME AGE", s: 64, c: "#f5f7fa" }]} /> : null}
  {t >= 7.8 ? <B k={pop(t, 7.8)} frame="#ffd36a" lines={[{ t: "THE MOST", s: 88, c: "#f5f7fa" }, { t: "THIS CENTURY", s: 88, c: "#ffd36a" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => {
  const bx = lerp(-1.6, 2.6, seg(t, 10.17, 11.44));
  return (<>
  <Cam t={t} keys={K(8.93, 14.47)} impacts={[[10.17, 0.1], [12.15, 0.09]]} /><Lights warm="#ffe9c4" />
  <Pitch /><Stadium />
  <Person p={[-2.2, 0, -0.9]} h={4.8} look={star} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.5 }} />
  <Person p={[2.4, 0, -1.4]} h={4.4} look={mate} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  <Football p={[bx, 0.55 + Math.sin(seg(t, 10.17, 11.44) * Math.PI) * 0.9, -0.4]} />
  {t < 11.85 ? <B k={pop(t, 9.01)} frame="#ffd36a" lines={[{ t: "PENALTY", s: 108, c: "#ffd36a" }, { t: "vs OSASUNA", s: 76, c: "#f5f7fa" }]} /> : null}
  {t >= 11.85 && t < 13.63 ? <B k={pop(t, 11.85)} frame="#e0483e" lines={[{ t: "RECORD FLIPPED", s: 76, c: "#f5f7fa" }, { t: "BY ONE: 459-458", s: 72, c: "#ff6a4a" }]} /> : null}
  {t >= 13.63 ? <B k={pop(t, 13.63)} frame="#ffd36a" lines={[{ t: "MADRID 5-0", s: 104, c: "#ffd36a" }, { t: "OSASUNA", s: 72, c: "#f5f7fa" }]} /> : null}
  </>);
};
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(14.47, 20.71)} impacts={[[17.67, 0.09]]} /><Lights warm="#ffe9c4" />
  <Pitch /><Stadium />
  <Person p={[-2.6, 0, -1.0]} h={4.6} look={star} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
  <Person p={[0, 0, -1.3]} h={4.6} look={mate} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0 }} />
  <Person p={[2.6, 0, -1.0]} h={4.6} look={woman} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.3 }} />
  <Football p={[0.4, 0.55, -0.4]} />
  {t < 17.67 ? <B k={pop(t, 14.55)} frame="#ffd36a" lines={[{ t: "256 PARIS", s: 88, c: "#ffd36a" }, { t: "109 MADRID", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 17.67 ? <B k={pop(t, 17.67)} frame="#2e5aa8" lines={[{ t: "67 FRANCE", s: 88, c: "#a8c4e8" }, { t: "27 MONACO", s: 88, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(20.71, 26.44)} impacts={[[24.71, 0.1]]} /><Lights warm="#e8eef7" />
  <Pitch /><Stadium />
  <Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[-2.0, 0, -0.9]} h={4.8} look={star} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.4 }} />
  <Person p={[2.1, 0, -1.2]} h={4.5} look={legend} f={f} pose={{ mood: "smile", arms: "chest", lookX: -0.4 }} />
  <Football p={[0.1, 0.55, -0.4]} />
  {t < 24.71 ? <B k={pop(t, 20.79)} frame="#6ab8e8" lines={[{ t: "DAYS EARLIER", s: 80, c: "#f5f7fa" }, { t: "ANOTHER MESSI MARK", s: 62, c: "#a8d8f5" }]} /> : null}
  {t >= 24.71 ? <B k={pop(t, 24.71)} frame="#ffd36a" lines={[{ t: "CHAMPIONS LEAGUE", s: 62, c: "#f5f7fa" }, { t: "78 vs 77 BEFORE 28", s: 68, c: "#ffd36a" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(26.44, 31.17)} /><Lights warm="#e8eef7" />
  <Pitch /><Stadium />
  <Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[0, 0, -1.0]} h={4.8} look={star} f={f} pose={{ mood: "grin", arms: "up", lookX: 0 }} />
  <Football p={[1.6, 0.55, -0.5]} />
  {t < 28.38 ? <B k={pop(t, 26.52)} frame="#ffd36a" lines={[{ t: "TURNS 28", s: 104, c: "#ffd36a" }, { t: "DECEMBER 20", s: 76, c: "#f5f7fa" }]} /> : null}
  {t >= 28.38 && t < 30.26 ? <B k={pop(t, 28.38)} frame="#e0483e" lines={[{ t: "WILL MBAPPE FINISH", s: 64, c: "#f5f7fa" }, { t: "ABOVE MESSI?", s: 84, c: "#ffd36a" }]} /> : null}
  {t >= 30.26 ? <B k={pop(t, 30.26)} frame="#e0483e" lines={[{ t: "OR NEVER?", s: 110, c: "#ff6a4a" }]} /> : null}
  {t >= 30.2 ? <group position={[0, 6.4, -5.2]} scale={[pop(t, 30.2), pop(t, 30.2), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 5.21, 8.93, 14.47, 20.71, 26.44, 31.17];
export const FbV134: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#14264a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#10243e" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#14264a">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#14264a">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#101a38">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#101a38">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,110,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
