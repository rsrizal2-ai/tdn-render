// FB REEL #133 - "989: Ronaldo Is 11 Goals From 1,000" FB 22:00 premake 14 Dec 2026. ESPN+Flashscore 12 Dec: goal 989, 11 from 1000, 2-1 Al Nassr v Al Shabab, Costa 84 winner assisted by Ronaldo; Pele/Romario 1000 claims included unofficial games. Hook-first, payoff middle. 904 frames 30.06s. CUTS=[0,7.08,14.19,21.24,26.49,30.06]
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

const star: Look = { skin: "#d9a06a", body: "#c9a227", outfit: "shirt", shirt: "#ffd36a", hair: "short", hairColor: "#14100c", shoe: "#f5f7fa" };
const legend: Look = { skin: "#8a5a34", body: "#1e6a3a", outfit: "shirt", shirt: "#2e9a52", hair: "short", hairColor: "#14100c", shoe: "#0c0c12" };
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
  <Cam t={t} keys={K(0, 7.08)} impacts={[[3.22, 0.1]]} /><Lights warm="#ffe9c4" />
  <Pitch /><Stadium />
  <Person p={[0, 0, -1.0]} h={4.8} look={star} f={f} pose={{ mood: "grin", arms: "up", lookX: 0 }} />
  <Football p={[1.6, 0.55, -0.5]} />
  {t < 4.03 ? <B k={1} frame="#ffd36a" lines={[{ t: "989", s: 140, c: "#ffd36a" }, { t: "RONALDO", s: 84, c: "#f5f7fa" }, { t: "11 FROM 1,000", s: 62, c: "#ff6a4a" }]} /> : null}
  {t >= 4.03 ? <B k={pop(t, 4.03)} frame="#e0483e" lines={[{ t: "1,000 GOALS", s: 104, c: "#ffd36a" }, { t: "NEVER OFFICIALLY REACHED", s: 50, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(7.08, 14.19)} impacts={[[10.37, 0.09]]} /><Lights warm="#e8dcc8" />
  <Pitch /><Stadium />
  <Person p={[-3.2, 0, -0.9]} h={4.4} look={legend} f={f} pose={{ mood: "smile", arms: "chest", lookX: 0.4 }} />
  <Person p={[0, 0, -1.3]} h={4.4} look={legend} f={f} pose={{ mood: "smile", arms: "down", lookX: 0 }} />
  <Person p={[3.2, 0, -0.9]} h={4.7} look={star} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: -0.4 }} />
  {t < 9.56 ? <B k={pop(t, 7.16)} frame="#2e9a52" lines={[{ t: "PELE + ROMARIO", s: 76, c: "#f5f7fa" }, { t: "CLAIMED 1,000", s: 80, c: "#ffd36a" }]} /> : null}
  {t >= 9.56 && t < 11.65 ? <B k={pop(t, 9.64)} frame="#e0483e" lines={[{ t: "ONLY COUNTING", s: 72, c: "#f5f7fa" }, { t: "UNOFFICIAL GAMES", s: 72, c: "#ff6a4a" }]} /> : null}
  {t >= 11.65 ? <B k={pop(t, 11.73)} frame="#ffd36a" lines={[{ t: "RONALDO: THE FIRST", s: 68, c: "#ffd36a" }, { t: "OFFICIALLY RECOGNISED", s: 54, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => {
  const bx = lerp(-3.4, 2.6, seg(t, 18.22, 20.07));
  return (<>
  <Cam t={t} keys={K(14.19, 21.24)} impacts={[[15.22, 0.1]]} /><Lights warm="#ffe9c4" />
  <Pitch /><Stadium />
  <Person p={[-3.0, 0, -0.9]} h={4.5} look={mate} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.5 }} />
  <Person p={[2.8, 0, -0.9]} h={4.8} look={star} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.3 }} />
  <Football p={[bx, 0.55 + Math.sin(seg(t, 18.22, 20.07) * Math.PI) * 1.1, -0.4]} />
  {t < 16.09 ? <B k={pop(t, 14.27)} frame="#ffd36a" lines={[{ t: "AT 41", s: 118, c: "#ffd36a" }, { t: "HE EQUALISED", s: 72, c: "#f5f7fa" }]} /> : null}
  {t >= 16.09 && t < 18.22 ? <B k={pop(t, 16.17)} frame="#2e5aa8" lines={[{ t: "AL NASSR", s: 92, c: "#f5f7fa" }, { t: "vs AL SHABAB, SATURDAY", s: 54, c: "#a8c4e8" }]} /> : null}
  {t >= 18.22 ? <B k={pop(t, 18.3)} frame="#ffd36a" lines={[{ t: "JOAO FELIX", s: 88, c: "#ffd36a" }, { t: "COUNTERATTACK", s: 72, c: "#f5f7fa" }]} /> : null}
  </>);
};
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(21.24, 26.49)} impacts={[[24.6, 0.1]]} /><Lights warm="#ffe9c4" />
  <Pitch /><Stadium />
  <Person p={[-2.9, 0, -0.9]} h={4.8} look={star} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.5 }} />
  <Person p={[2.9, 0, -0.9]} h={4.5} look={mate} f={f} pose={{ mood: "laugh", arms: "up", lookX: -0.3 }} />
  <Football p={[0.4, 0.55, -0.4]} />
  {t < 23.98 ? <B k={pop(t, 21.32)} frame="#ffd36a" lines={[{ t: "THEN THE ASSIST", s: 72, c: "#f5f7fa" }, { t: "SAMU COSTA", s: 88, c: "#ffd36a" }]} /> : null}
  {t >= 23.98 && t < 24.6 ? <B k={pop(t, 23.98)} frame="#e0483e" lines={[{ t: "84TH-MINUTE", s: 84, c: "#ff6a4a" }, { t: "WINNER", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 24.6 ? <B k={pop(t, 24.6)} frame="#ffd36a" lines={[{ t: "2-1", s: 130, c: "#ffd36a" }, { t: "RIYADH DERBY COMEBACK", s: 54, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(26.49, 30.06)} /><Lights warm="#e8eef7" />
  <Pitch /><Stadium />
  <Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[0, 0, -1.0]} h={4.8} look={star} f={f} pose={{ mood: "grin", arms: "up", lookX: 0 }} />
  <Football p={[1.6, 0.55, -0.5]} />
  {t < 28.09 ? <B k={pop(t, 26.57)} frame="#ffd36a" lines={[{ t: "989 + 11", s: 110, c: "#ffd36a" }, { t: "DOES RONALDO REACH 1,000?", s: 50, c: "#f5f7fa" }]} /> : null}
  {t >= 28.09 ? <B k={pop(t, 28.17)} frame="#e0483e" lines={[{ t: "OR DOES TIME", s: 80, c: "#f5f7fa" }, { t: "FINALLY CATCH HIM?", s: 68, c: "#ff6a4a" }]} /> : null}
  {t >= 29.2 ? <group position={[0, 6.4, -5.2]} scale={[pop(t, 29.2), pop(t, 29.2), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 7.08, 14.19, 21.24, 26.49, 30.06];
export const FbV133: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#14264a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#16301f" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#14264a">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#14264a">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#101a38">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,110,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
