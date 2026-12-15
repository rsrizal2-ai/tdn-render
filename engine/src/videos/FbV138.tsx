// FB REEL #138 - "19 Years Old - Flagg Passed LeBron" FB 06:00 premake 16 Dec 2026. SI + USA Today + AP/theScore 14 Dec: 35/11/7, Dallas 119-104 Milwaukee, 23rd teen 25/5/5 vs LeBron 22, 12th teen 30/5/5 vs 11, turns 20 on 21 Dec. Hook-first, payoff middle. 916 frames 30.51s. CUTS=[0,3.33,10.93,18.48,24.42,30.51]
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
  <Cam t={t} keys={K(0, 3.33)} impacts={[[1.99, 0.1]]} /><Lights warm="#ffe9c4" />
  <Court /><Arena />
  <Person p={[-1.7, 0, -0.9]} h={5.2} look={star} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
  <Person p={[2.2, 0, -1.2]} h={4.8} look={legend} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  <Basketball p={[-0.1, 0.55, -0.3]} />
  <B k={1} frame="#ffd36a" lines={[{ t: "19 YEARS OLD", s: 104, c: "#ffd36a" }, { t: "PASSED LEBRON", s: 96, c: "#f5f7fa" }, { t: "COOPER FLAGG", s: 76, c: "#6ab8e8" }]} />
</>);
const S2 = ({ t, f }: Ctx) => {
  const bx = lerp(-1.2, 3.6, seg(t, 5.31, 7.0));
  return (<>
  <Cam t={t} keys={K(3.33, 10.93)} impacts={[[5.31, 0.1], [8.77, 0.09]]} /><Lights warm="#ffe9c4" />
  <Court /><Arena />
  <Person p={[-2.1, 0, -0.9]} h={5.2} look={star} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.5 }} />
  <Person p={[2.3, 0, -1.5]} h={4.6} look={mate} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  <Basketball p={[bx, 1.2 + Math.sin(seg(t, 5.31, 7.0) * Math.PI) * 3.6, -2.2]} />
  {t < 5.31 ? <B k={pop(t, 3.41)} frame="#6ab8e8" lines={[{ t: "VS MILWAUKEE", s: 88, c: "#f5f7fa" }, { t: "FLAGG EXPLODED", s: 76, c: "#ffd36a" }]} /> : null}
  {t >= 5.31 && t < 8.23 ? <B k={pop(t, 5.31)} frame="#ffd36a" lines={[{ t: "35 PTS  11 AST", s: 92, c: "#ffd36a" }, { t: "7 REBOUNDS", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 8.23 ? <B k={pop(t, 8.23)} frame="#e0483e" lines={[{ t: "DALLAS 119-104", s: 92, c: "#ffd36a" }]} /> : null}
  </>);
};
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(10.93, 18.48)} impacts={[[13.04, 0.1], [16.88, 0.1]]} /><Lights warm="#ffe9c4" />
  <Court /><Arena /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[-1.8, 0, -0.9]} h={5.2} look={star} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
  <Person p={[2.0, 0, -1.2]} h={4.8} look={legend} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  <Basketball p={[0.1, 0.55, -0.3]} />
  {t < 13.04 ? <B k={pop(t, 11.01)} frame="#ffd36a" lines={[{ t: "23RD GAME", s: 108, c: "#ffd36a" }, { t: "AS A TEENAGER", s: 72, c: "#f5f7fa" }]} /> : null}
  {t >= 13.04 && t < 16.88 ? <B k={pop(t, 13.04)} frame="#6ab8e8" lines={[{ t: "25 PTS  5 REB", s: 92, c: "#f5f7fa" }, { t: "5 ASSISTS", s: 88, c: "#ffd36a" }]} /> : null}
  {t >= 16.88 ? <B k={pop(t, 16.88)} frame="#e0483e" lines={[{ t: "LEBRON: 22", s: 118, c: "#ff6a4a" }, { t: "FLAGG: 23", s: 118, c: "#ffd36a" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(18.48, 24.42)} impacts={[[19.59, 0.1]]} /><Lights warm="#e8eef7" />
  <Court /><Arena />
  <Person p={[-1.7, 0, -0.9]} h={5.2} look={star} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.4 }} />
  <Person p={[1.9, 0, -1.2]} h={4.8} look={legend} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  <Basketball p={[0.2, 0.55, -0.3]} />
  {t < 20.12 ? <B k={pop(t, 18.56)} frame="#ffd36a" lines={[{ t: "ALSO 12 GAMES", s: 92, c: "#ffd36a" }]} /> : null}
  {t >= 20.12 && t < 22.48 ? <B k={pop(t, 20.12)} frame="#6ab8e8" lines={[{ t: "30  /  5  /  5", s: 130, c: "#f5f7fa" }, { t: "AS A TEEN", s: 72, c: "#ffd36a" }]} /> : null}
  {t >= 22.48 ? <B k={pop(t, 22.48)} frame="#e0483e" lines={[{ t: "LEBRON: 11", s: 104, c: "#ff6a4a" }, { t: "FLAGG: 12", s: 104, c: "#ffd36a" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(24.42, 30.51)} impacts={[[27.96, 0.09]]} /><Lights warm="#ffe9c4" />
  <Court /><Arena /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[-1.4, 0, -0.9]} h={5.2} look={star} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.2 }} />
  <Person p={[1.8, 0, -1.2]} h={4.6} look={mate} f={f} pose={{ mood: "laugh", arms: "up", lookX: -0.3 }} />
  <Basketball p={[0.3, 0.55, -0.3]} />
  {t < 26.53 ? <B k={pop(t, 24.5)} frame="#ffd36a" lines={[{ t: "TURNS 20", s: 118, c: "#ffd36a" }, { t: "DECEMBER 21", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 26.53 ? <B k={pop(t, 26.53)} frame="#e0483e" lines={[{ t: "HOW MANY MORE", s: 80, c: "#f5f7fa" }, { t: "RECORDS FALL?", s: 88, c: "#ff6a4a" }]} /> : null}
  {t >= 29.5 ? <group position={[0, 6.4, -5.2]} scale={[pop(t, 29.5), pop(t, 29.5), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 3.33, 10.93, 18.48, 24.42, 30.51];
export const FbV138: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#181c30">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#181c30" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#181c30">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#141826">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#181c30">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,110,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
