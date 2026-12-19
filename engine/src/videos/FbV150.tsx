// FB REEL #150 - "2 Touchdowns in 108 Seconds - 49ers Still 13-1" FB 06:00 premake 19 Dec 2026. Reuters + NBC Sports 18 Dec: 49ers 31-21 Chargers, led 31-7, Herbert-Davis TD + 2pt at 1:48, blocked FG returned 54 yd by Donte Jackson, Purdy 327 yd/3 TD, McCaffrey 152 yd, 13-1. 928 frames 30.91s.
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
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const red: Look = { skin: "#c98f5f", body: "#7a1e1e", outfit: "shirt", shirt: "#aa0000", hair: "short", hairColor: "#14100c", shoe: "#f5f7fa" };
const gold: Look = { skin: "#e8b88a", body: "#8a6a1e", outfit: "shirt", shirt: "#b3995d", hair: "short", hairColor: "#2a2a2a", shoe: "#f5f7fa" };
const blue: Look = { skin: "#f0c8a0", body: "#1e3a5a", outfit: "shirt", shirt: "#002a5e", hair: "short", hairColor: "#c8a86a", shoe: "#ffd36a" };
const bolt: Look = { skin: "#b97f4e", body: "#2a5a8a", outfit: "shirt", shirt: "#ffc20e", hair: "short", hairColor: "#14100c", shoe: "#f5f7fa" };

// Night stadium: stands, floodlights, goalpost, yard lines. Generic toon stand-ins, no logos.
const Stadium = () => (<>
  <Box p={[0, 3.2, -11.6]} s={[32, 6.4, 0.6]} color="#14243a" line={1} />
  {[-12, -8, -4, 0, 4, 8, 12].map((x, i) => <group key={x}>
    {[1.6, 3.0, 4.4, 5.8].map((y, j) => <Box key={y} p={[x + (j % 2 ? 0.7 : -0.7), y, -11.2]} s={[2.6, 0.55, 0.08]} color={(i + j) % 3 ? "#2a4a6e" : "#c8ccd8"} line={0} />)}
  </group>)}
  {[-7.5, 7.5].map((x) => <group key={x}>
    <Cyl p={[x, 4.5, -9.5]} rt={0.09} h={9} color="#8a93a8" line={1} />
    <Glow p={[x, 9.2, -9.2]} r={2.2} color="#fff2c4" o={0.8} />
  </group>)}
  <group position={[5.2, 0, -8.4]}>
    <Cyl p={[0, 2.2, 0]} rt={0.09} h={4.4} color="#ffd36a" line={1} />
    <Cyl p={[0, 4.4, 0]} rt={0.08} h={2.6} color="#ffd36a" line={1} rot={[0, 0, Math.PI / 2]} />
    <Cyl p={[-1.3, 5.6, 0]} rt={0.08} h={2.4} color="#ffd36a" line={1} />
    <Cyl p={[1.3, 5.6, 0]} rt={0.08} h={2.4} color="#ffd36a" line={1} />
  </group>
  {[-6, -3, 0, 3, 6].map((z) => <Box key={z} p={[0, 0.03, z - 4]} s={[20, 0.05, 0.18]} color="#f5f7fa" line={0} />)}
</>);
const Field = () => <Floor kind="carpet" a="#1e6b3a" b="#185c30" unit={2.2} w={58} d={48} />;
const Football = ({ p }: { p: V3 }) => (<group position={p} rotation={[0, 0, -0.6]}>
  <Ball p={[0, 0, 0]} r={0.42} color="#8a4a22" s={[1.45, 0.9, 0.9]} />
  <Box p={[0, 0.34, 0]} s={[0.5, 0.08, 0.1]} color="#f5f7fa" line={0} />
</group>);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 4.27)} impacts={[[0.99, 0.1], [2.44, 0.1]]} /><Lights warm="#ffe9c4" />
  <Field /><Stadium />
  <Person p={[-1.9, 0, -0.9]} h={5.1} look={red} f={f} pose={{ mood: "nerv", arms: "up", lookX: 0.3 }} />
  <Person p={[1.7, 0, -1.3]} h={4.9} look={blue} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.4 }} />
  <Football p={[lerp(-1.2, 3.8, seg(t, 0.27, 1.2)), lerp(3.2, 5.4, seg(t, 0.27, 1.2)), -4.2]} />
  {t < 2.44 ? <B k={1} frame="#e0483e" lines={[{ t: "2 TOUCHDOWNS", s: 104, c: "#ffd36a" }, { t: "IN 108 SECONDS", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 2.44 ? <B k={pop(t, 2.44)} frame="#e0483e" lines={[{ t: "49ERS STILL 13-1", s: 96, c: "#f5f7fa" }, { t: "AND WON BY 10", s: 84, c: "#ff6a4a" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(4.27, 8.67)} impacts={[[4.4, 0.09], [5.57, 0.1]]} /><Lights warm="#e8eef7" />
  <Field /><Stadium />
  <Person p={[-2.0, 0, -0.9]} h={5.1} look={red} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.4 }} />
  <Person p={[1.8, 0, -1.3]} h={4.7} look={blue} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.3 }} />
  {t < 6.57 ? <B k={pop(t, 4.35)} frame="#ffd36a" lines={[{ t: "SAN FRANCISCO LED", s: 84, c: "#f5f7fa" }, { t: "THE CHARGERS 31-7", s: 92, c: "#ffd36a" }]} /> : null}
  {t >= 6.57 ? <B k={pop(t, 6.57)} frame="#38b6d9" lines={[{ t: "UNDER 2 MINUTES LEFT", s: 76, c: "#f5f7fa" }, { t: "THURSDAY NIGHT", s: 92, c: "#8ae8ff" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(8.67, 13.43)} impacts={[[8.8, 0.09], [10.34, 0.1], [12.53, 0.1]]} /><Lights warm="#ffe9c4" />
  <Field /><Stadium /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[-2.1, 0, -0.9]} h={5.1} look={blue} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.4 }} />
  <Person p={[1.8, 0, -1.3]} h={4.9} look={bolt} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.3 }} />
  <Football p={[lerp(-1.4, 1.8, seg(t, 9.37, 10.34)), lerp(3.8, 4.6, seg(t, 9.37, 10.34)) + Math.sin(seg(t, 9.37, 10.34) * Math.PI) * 1.2, -4.2]} />
  {t < 11.18 ? <B k={pop(t, 8.75)} frame="#38b6d9" lines={[{ t: "HERBERT HIT DAVIS", s: 84, c: "#f5f7fa" }, { t: "TOUCHDOWN", s: 104, c: "#8ae8ff" }]} /> : null}
  {t >= 11.18 ? <B k={pop(t, 11.18)} frame="#ffd36a" lines={[{ t: "PLUS TWO-POINT CONVERSION", s: 64, c: "#f5f7fa" }, { t: "AT 1:48", s: 120, c: "#ffd36a" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(13.43, 19.63)} impacts={[[14.31, 0.12], [17.72, 0.12]]} /><Lights warm="#e8eef7" />
  <Field /><Stadium />
  <Person p={[-2.0, 0, -0.9]} h={5.0} look={bolt} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
  <Person p={[1.8, 0, -1.3]} h={4.8} look={red} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  <Football p={[lerp(0.5, 4.6, seg(t, 14.31, 15.6)), lerp(2.4, 5.8, seg(t, 14.31, 15.6)), -4.4]} />
  {t < 15.6 ? <B k={pop(t, 13.51)} frame="#e0483e" lines={[{ t: "BLOCKED FIELD GOAL", s: 84, c: "#f5f7fa" }, { t: "MOMENTS LATER", s: 92, c: "#ff6a4a" }]} /> : null}
  {t >= 15.6 && t < 17.72 ? <B k={pop(t, 15.6)} frame="#ffd36a" lines={[{ t: "RETURNED 54 YARDS", s: 88, c: "#ffd36a" }, { t: "BY DONTE JACKSON", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 17.72 ? <B k={pop(t, 17.72)} frame="#e0483e" lines={[{ t: "SUDDENLY", s: 96, c: "#f5f7fa" }, { t: "31 TO 21", s: 120, c: "#ff6a4a" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(19.63, 26.97)} impacts={[[19.8, 0.09], [21.43, 0.1], [25.43, 0.1]]} /><Lights warm="#ffe9c4" />
  <Field /><Stadium /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[-2.0, 0, -0.9]} h={5.1} look={red} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.4 }} />
  <Person p={[1.8, 0, -1.3]} h={4.9} look={gold} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.3 }} />
  <Football p={[lerp(-1.4, 2.2, seg(t, 20.52, 21.43)), lerp(3.8, 4.8, seg(t, 20.52, 21.43)) + Math.sin(seg(t, 20.52, 21.43) * Math.PI) * 1.1, -4.2]} />
  {t < 23.08 ? <B k={pop(t, 19.71)} frame="#ffd36a" lines={[{ t: "PURDY: 327 YARDS", s: 92, c: "#ffd36a" }, { t: "AND 3 TOUCHDOWNS", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 23.08 ? <B k={pop(t, 23.08)} frame="#2fd46a" lines={[{ t: "McCAFFREY PILED UP", s: 84, c: "#f5f7fa" }, { t: "152 YARDS", s: 112, c: "#2fd46a" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(26.97, 30.91)} impacts={[[27.73, 0.1], [28.85, 0.1]]} /><Lights warm="#ffe9c4" />
  <Field /><Stadium /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[-1.9, 0, -0.9]} h={5.2} look={red} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
  <Person p={[1.9, 0, -1.3]} h={4.9} look={blue} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.3 }} />
  {t < 28.85 ? <B k={pop(t, 27.05)} frame="#ffd36a" lines={[{ t: "THE 49ERS ARE", s: 92, c: "#f5f7fa" }, { t: "13 AND 1", s: 128, c: "#ffd36a" }]} /> : null}
  {t >= 28.85 ? <B k={pop(t, 28.85)} frame="#e0483e" lines={[{ t: "CHAOS,", s: 112, c: "#ffd36a" }, { t: "OR A WARNING?", s: 96, c: "#ff6a4a" }]} /> : null}
  {t >= 29.9 ? <group position={[0, 6.4, -5.2]} scale={[pop(t, 29.9), pop(t, 29.9), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#0c1424" fg="#ffd36a" size={170} frame="#e0483e" /></group> : null}
</>);

const CUTS = [0, 4.27, 8.67, 13.43, 19.63, 26.97, 30.91];
export const FbV150: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#101c2e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c1626" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#101c2e" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0c1626">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#101c2e" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0c1626" trans="whip">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,110,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
