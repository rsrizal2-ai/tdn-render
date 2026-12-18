// FB REEL #153 - "20-Year-Old Butcher Beat the Champion 3-1" FB 22:00 premake 19 Dec 2026. Sky Sports + Scottish Sun 18 Dec: Coates 20 part-time butcher, No.85, beat Wright 3-1 Ally Pally debut, avg 99.11 vs 89, four 180s, 160 checkout, 1000+ burgers, Wright first R1 loss in 15 years, next No.2 seed van Veen. 935 frames 31.16s.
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
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; const tw = c.measureText(l.t).width; const fs = tw > W - 56 ? Math.floor(s * (W - 56) / tw) : s; c.font = `900 ${fs}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ k, frame, lines, y = 10.9 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={13.9} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const coates: Look = { skin: "#f0c8a0", body: "#7a1e1e", outfit: "shirt", shirt: "#a82a2a", hair: "short", hairColor: "#4a3220", shoe: "#f5f7fa" };
const wright: Look = { skin: "#e8b88a", body: "#1e3a5a", outfit: "shirt", shirt: "#2a5a8a", hair: "short", hairColor: "#c8c8c8", shoe: "#f5f7fa" };
const mate: Look = { skin: "#c98f5f", body: "#3a3a46", outfit: "shirt", shirt: "#4c4c5c", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };

// Darts stage: backdrop, crowd rows, giant dartboard. Generic toon stand-ins.
const Stage = () => (<>
  <Box p={[0, 3.2, -11.6]} s={[32, 6.4, 0.6]} color="#241a30" line={1} />
  {[-12, -8, -4, 0, 4, 8, 12].map((x, i) => <group key={x}>
    {[1.6, 3.0, 4.4, 5.8].map((y, j) => <Box key={y} p={[x + (j % 2 ? 0.7 : -0.7), y, -11.2]} s={[2.6, 0.55, 0.08]} color={(i + j) % 3 ? "#453a5e" : "#c8ccd8"} line={0} />)}
  </group>)}
  {[-7.5, 7.5].map((x) => <group key={x}>
    <Cyl p={[x, 4.5, -9.5]} rt={0.09} h={9} color="#8a93a8" line={1} />
    <Glow p={[x, 9.2, -9.2]} r={2.2} color="#fff2c4" o={0.8} />
  </group>)}
  <group position={[4.6, 5.6, -8.6]}>
    <Cyl p={[0, 0, 0]} rt={2.3} h={0.35} color="#1c1c22" line={1} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 0, 0.2]} rt={1.85} h={0.1} color="#e8dcc0" line={0} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 0, 0.28]} rt={1.25} h={0.1} color="#2e6b46" line={0} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 0, 0.36]} rt={0.62} h={0.1} color="#c22a1e" line={0} rot={[Math.PI / 2, 0, 0]} />
    <Ball p={[0, 0, 0.48]} r={0.22} color="#ffd36a" />
  </group>
</>);
const FloorStage = () => <Floor kind="plank" a="#5a3a5e" b="#4a2e4e" unit={2.2} w={58} d={48} />;
const Dart = ({ p }: { p: V3 }) => (<group position={p} rotation={[0, 0, -0.5]}>
  <Cyl p={[0, 0, 0]} rt={0.07} h={1.1} color="#c8ccd8" line={1} rot={[0, 0, Math.PI / 2]} />
  <Box p={[-0.65, 0.18, 0]} s={[0.45, 0.3, 0.06]} color="#e0483e" line={0} />
  <Box p={[-0.65, -0.18, 0]} s={[0.45, 0.3, 0.06]} color="#e0483e" line={0} />
</group>);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 4.02)} impacts={[[0.15, 0.1], [2.03, 0.1]]} /><Lights warm="#ffe9c4" />
  <FloorStage /><Stage />
  <Person p={[-1.9, 0, -0.9]} h={5.1} look={coates} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
  <Person p={[1.6, 0, -1.3]} h={4.7} look={wright} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  <Dart p={[lerp(-1.2, 4.2, seg(t, 1.82, 2.4)), lerp(3.4, 5.6, seg(t, 1.82, 2.4)), -4.5]} />
  {t < 2.03 ? <B k={1} frame="#e0483e" lines={[{ t: "20-YEAR-OLD BUTCHER", s: 80, c: "#ffd36a" }, { t: "PART-TIME. WORLD No.85", s: 72, c: "#f5f7fa" }]} /> : null}
  {t >= 2.03 ? <B k={pop(t, 2.03)} frame="#e0483e" lines={[{ t: "BEAT THE CHAMPION", s: 88, c: "#f5f7fa" }, { t: "TWO-TIME WORLD CHAMP", s: 72, c: "#ff6a4a" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(4.02, 10.53)} impacts={[[4.15, 0.09], [7.6, 0.1]]} /><Lights warm="#e8eef7" />
  <FloorStage /><Stage />
  <Person p={[-2.0, 0, -0.9]} h={5.1} look={coates} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.4 }} />
  <Person p={[1.7, 0, -1.3]} h={4.7} look={wright} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.3 }} />
  {t < 7.2 ? <B k={pop(t, 4.1)} frame="#ffd36a" lines={[{ t: "HENRY COATES, No.85", s: 80, c: "#ffd36a" }, { t: "STUNNED PETER WRIGHT", s: 76, c: "#f5f7fa" }]} /> : null}
  {t >= 7.2 ? <B k={pop(t, 7.2)} frame="#e0483e" lines={[{ t: "3-1 ON HIS DEBUT", s: 96, c: "#ff6a4a" }, { t: "AT ALLY PALLY", s: 88, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(10.53, 18.23)} impacts={[[11.45, 0.1], [14.6, 0.1], [17.1, 0.1]]} /><Lights warm="#ffe9c4" />
  <FloorStage /><Stage /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[-2.0, 0, -0.9]} h={5.2} look={coates} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
  <Person p={[1.7, 0, -1.3]} h={4.7} look={wright} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.3 }} />
  <Dart p={[lerp(-1.2, 4.4, seg(t, 16.36, 17.07)), lerp(3.6, 5.6, seg(t, 16.36, 17.07)), -4.5]} />
  {t < 13.99 ? <B k={pop(t, 10.61)} frame="#2fd46a" lines={[{ t: "AVERAGED 99.11", s: 96, c: "#2fd46a" }, { t: "TO WRIGHT'S 89", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 13.99 && t < 16.36 ? <B k={pop(t, 13.99)} frame="#ffd36a" lines={[{ t: "FOUR 180s", s: 120, c: "#ffd36a" }, { t: "ON DEBUT", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 16.36 ? <B k={pop(t, 16.36)} frame="#e0483e" lines={[{ t: "MASSIVE 160 CHECKOUT", s: 76, c: "#f5f7fa" }, { t: "OPENED SET TWO", s: 84, c: "#ff6a4a" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(18.23, 25.92)} impacts={[[18.35, 0.09], [22.9, 0.1]]} /><Lights warm="#e8eef7" />
  <FloorStage /><Stage />
  <Box p={[-3.4, 1.0, -3.4]} s={[3.2, 0.3, 1.6]} color="#8a93a8" line={1} />
  {[-4.3, -3.4, -2.5].map((x) => <group key={x} position={[x, 1.35, -3.4]}>
    <Ball p={[0, 0, 0]} r={0.42} color="#d89a4a" s={[1, 0.55, 1]} />
    <Ball p={[0, 0.22, 0]} r={0.4} color="#e8b86a" s={[1, 0.5, 1]} />
  </group>)}
  <Person p={[-0.6, 0, -0.9]} h={5.1} look={coates} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.2 }} />
  <Person p={[2.4, 0, -1.3]} h={4.7} look={wright} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  {t < 21.63 ? <B k={pop(t, 18.31)} frame="#ffd36a" lines={[{ t: "TWO DAYS EARLIER:", s: 80, c: "#f5f7fa" }, { t: "1,000+ BURGERS MADE", s: 80, c: "#ffd36a" }]} /> : null}
  {t >= 21.63 ? <B k={pop(t, 21.63)} frame="#38b6d9" lines={[{ t: "WRIGHT, 56: FIRST R1 LOSS", s: 68, c: "#f5f7fa" }, { t: "IN 15 YEARS", s: 104, c: "#8ae8ff" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(25.92, 31.16)} impacts={[[26.1, 0.09], [28.85, 0.1]]} /><Lights warm="#ffe9c4" />
  <FloorStage /><Stage /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[-1.9, 0, -0.9]} h={5.2} look={coates} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
  <Person p={[2.1, 0, -1.3]} h={4.9} look={mate} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.3 }} />
  {t < 28.76 ? <B k={pop(t, 26.0)} frame="#38b6d9" lines={[{ t: "NEXT: No.2 SEED", s: 88, c: "#f5f7fa" }, { t: "GIAN VAN VEEN", s: 96, c: "#8ae8ff" }]} /> : null}
  {t >= 28.76 ? <B k={pop(t, 28.76)} frame="#e0483e" lines={[{ t: "GIANT-KILLER,", s: 96, c: "#ffd36a" }, { t: "OR JUST THE START?", s: 84, c: "#ff6a4a" }]} /> : null}
  {t >= 30.0 ? <group position={[0, 6.4, -5.2]} scale={[pop(t, 30.0), pop(t, 30.0), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#0c1424" fg="#ffd36a" size={170} frame="#e0483e" /></group> : null}
</>);

const CUTS = [0, 4.02, 10.53, 18.23, 25.92, 31.16];
export const FbV153: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1c1428">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#181020" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1c1428" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#181020">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1c1428" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,110,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
