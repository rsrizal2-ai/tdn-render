// FB REEL #149 - "19 Years Old. 35 + 13. Only Jordan Did This." FB 22:00 premake 18 Dec 2026. Reuters + AP/theScore + Bleacher Report/Opta: Flagg 35pts/13ast/7reb, Mavs 124-118 Nets 16 Dec, five-game 161/37/52/14/5 matched only Jordan since 1973-74. No triple-double claim. 978 frames 32.6s.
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

const star: Look = { skin: "#f0c8a0", body: "#00538c", outfit: "shirt", shirt: "#007dc5", hair: "short", hairColor: "#6a4a2a", shoe: "#f5f7fa" };
const legend: Look = { skin: "#8a5a34", body: "#ce1141", outfit: "shirt", shirt: "#e0483e", hair: "short", hairColor: "#14100c", shoe: "#f5f7fa" };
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
  <Cam t={t} keys={K(0, 5.56)} impacts={[[1.07, 0.1]]} /><Lights warm="#ffe9c4" />
  <Court /><Arena />
  <Person p={[-1.7, 0, -0.9]} h={5.2} look={star} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
  <Person p={[2.2, 0, -1.2]} h={4.6} look={legend} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  <Basketball p={[0.2, 0.55, -0.3]} />
  {t < 3.05 ? <B k={1} frame="#007dc5" lines={[{ t: "19 YEARS OLD. 35 + 13.", s: 88, c: "#8ae8ff" }, { t: "COOPER FLAGG", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 3.05 ? <B k={pop(t, 3.05)} frame="#ce1141" lines={[{ t: "ONLY JORDAN", s: 104, c: "#f5f7fa" }, { t: "DID THIS", s: 104, c: "#ff6a4a" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => {
  const k = seg(t, 8.7, 11.4);
  return (<>
  <Cam t={t} keys={K(5.56, 12.08)} impacts={[[6.72, 0.1]]} /><Lights warm="#e8eef7" />
  <Court /><Arena />
  <Person p={[-2.0, 0, -0.9]} h={5.2} look={star} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.4 }} />
  <Person p={[1.6, 0, -1.2]} h={4.6} look={mate} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.3 }} />
  <Basketball p={[lerp(1.2, 4.2, k), lerp(1.4, 6.1, k) + Math.sin(k * Math.PI) * 1.2, lerp(-0.6, -6.2, k)]} />
  {t < 8.7 ? <B k={pop(t, 5.64)} frame="#007dc5" lines={[{ t: "DALLAS BEAT BROOKLYN", s: 76, c: "#f5f7fa" }, { t: "124-118", s: 140, c: "#8ae8ff" }]} /> : null}
  {t >= 8.7 ? <B k={pop(t, 8.7)} frame="#e0483e" lines={[{ t: "BLEW AN 18-POINT LEAD", s: 72, c: "#f5f7fa" }, { t: "FELL BEHIND BY 10", s: 84, c: "#ff6a4a" }]} /> : null}
  </>);
};
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(12.08, 20.45)} impacts={[[14.4, 0.1]]} /><Lights warm="#ffe9c4" />
  <Court /><Arena /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[-1.8, 0, -0.9]} h={5.2} look={star} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
  <Person p={[2.0, 0, -1.3]} h={4.6} look={legend} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  <Basketball p={[0.2, 0.55, -0.3]} />
  {t < 16.03 ? <B k={pop(t, 12.16)} frame="#007dc5" lines={[{ t: "FIVE DECEMBER GAMES", s: 76, c: "#f5f7fa" }, { t: "161 POINTS", s: 110, c: "#8ae8ff" }]} /> : null}
  {t >= 16.03 ? <B k={pop(t, 16.03)} frame="#ce1141" lines={[{ t: "37 REB - 52 AST", s: 88, c: "#f5f7fa" }, { t: "14 STEALS - 5 BLOCKS", s: 76, c: "#ff6a4a" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(20.45, 25.81)} impacts={[[23.48, 0.1]]} /><Lights warm="#e8eef7" />
  <Court /><Arena /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[-1.2, 0, -0.8]} h={5.3} look={star} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.4 }} />
  <Person p={[2.4, 0, -1.4]} h={4.8} look={legend} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  <Basketball p={[-2.8, 0.55, -0.3]} />
  {t < 23.48 ? <B k={pop(t, 20.53)} frame="#8a93a8" lines={[{ t: "STEALS + BLOCKS OFFICIAL", s: 68, c: "#f5f7fa" }, { t: "SINCE 1973", s: 104, c: "#ffd36a" }]} /> : null}
  {t >= 23.48 ? <B k={pop(t, 23.48)} frame="#ce1141" lines={[{ t: "ONLY JORDAN HAD DONE", s: 76, c: "#f5f7fa" }, { t: "THAT IN FIVE GAMES", s: 80, c: "#ff6a4a" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(25.81, 32.59)} impacts={[[29.86, 0.1]]} /><Lights warm="#ffe9c4" />
  <Court /><Arena /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[-1.7, 0, -0.9]} h={5.3} look={star} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.2 }} />
  <Person p={[1.9, 0, -1.2]} h={4.8} look={legend} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.3 }} />
  <Basketball p={[0.2, 0.55, -0.3]} />
  {t < 29.86 ? <B k={pop(t, 25.89)} frame="#007dc5" lines={[{ t: "PLUS 7 REB - 4 STEALS", s: 76, c: "#f5f7fa" }, { t: "18 FREE THROWS MADE", s: 72, c: "#8ae8ff" }]} /> : null}
  {t >= 29.86 ? <B k={pop(t, 29.86)} frame="#ce1141" lines={[{ t: "NEXT FACE OF THE NBA,", s: 72, c: "#f5f7fa" }, { t: "OR TOO EARLY?", s: 96, c: "#ff6a4a" }]} /> : null}
  {t >= 31.7 ? <group position={[0, 6.4, -5.2]} scale={[pop(t, 31.7), pop(t, 31.7), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#0c1424" fg="#8ae8ff" size={170} frame="#007dc5" /></group> : null}
</>);

const CUTS = [0, 5.56, 12.08, 20.45, 25.81, 32.59];
export const FbV149: React.FC = () => {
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
