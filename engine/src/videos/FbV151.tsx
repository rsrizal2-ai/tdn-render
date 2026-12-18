// FB REEL #151 - "90 Miles From Florida - US Reportedly Planning Cuba Operation Options?" FB 12:00 premake 19 Dec 2026. CNN+NBC/Military.com+Reuters 16-17 Dec: reported planning for POTENTIAL operation only, no operation ordered/authorized. 829 frames 27.65s.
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

const official: Look = { skin: "#e8b88a", body: "#1a2340", outfit: "shirt", shirt: "#33477a", hair: "short", hairColor: "#2a2a2a", shoe: "#0c0c12" };
const officer: Look = { skin: "#c98f5f", body: "#2e4028", outfit: "shirt", shirt: "#42563a", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const cuban: Look = { skin: "#b97f4e", body: "#5a2a1e", outfit: "shirt", shirt: "#7a3a28", hair: "short", hairColor: "#14100c", shoe: "#0c0c12" };

// Sea strait set: backdrop, island strip, watch towers, crates. Generic toon stand-ins.
const Strait = () => (<>
  <Box p={[0, 3.4, -11.6]} s={[32, 6.8, 0.6]} color="#16324a" line={1} />
  {[-11, -6.5, 6.5, 11].map((x) => <Box key={x} p={[x, 6.9, -11.2]} s={[3.4, 0.5, 0.08]} color="#8ae8ff" line={0} />)}
  {[-7.5, 7.5].map((x) => <group key={x}>
    <Cyl p={[x, 3.4, -9.5]} rt={0.1} h={6.8} color="#8a93a8" line={1} />
    <Glow p={[x, 7.0, -9.2]} r={1.9} color="#fff2c4" o={0.75} />
  </group>)}
  <Box p={[0, 0.35, -7.6]} s={[15, 0.7, 2.6]} color="#2e6b46" line={1} />
  <Box p={[-4.8, 0.9, -5.4]} s={[1.5, 1.1, 1.2]} color="#8a6a3a" line={1} />
  <Box p={[5.0, 0.9, -5.6]} s={[1.5, 1.1, 1.2]} color="#6b7a3a" line={1} />
  <Box p={[5.0, 2.0, -5.6]} s={[1.2, 1.0, 1.0]} color="#8a6a3a" line={1} />
</>);
const Sea = () => <Floor kind="tile" a="#14506e" b="#0f425e" unit={2.4} w={58} d={48} />;
const Plane = ({ p }: { p: V3 }) => (<group position={p}>
  <Cyl p={[0, 0, 0]} rt={0.55} h={3.6} color="#c8ccd8" line={1} rot={[0, 0, Math.PI / 2]} />
  <Box p={[0, 0.15, 0]} s={[1.1, 0.14, 3.4]} color="#8a93a8" line={1} />
  <Box p={[-1.8, 0.55, 0]} s={[0.5, 1.1, 0.14]} color="#33477a" line={1} />
  <Ball p={[1.85, 0, 0]} r={0.5} color="#e8ecf4" />
</group>);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 5.48)} impacts={[[0.15, 0.1], [2.2, 0.08]]} /><Lights warm="#ffe9c4" />
  <Sea /><Strait />
  <Plane p={[lerp(-6.5, 5.5, seg(t, 0, 5.48)), 7.6, -8.6]} />
  <Person p={[-1.9, 0, -0.9]} h={5.0} look={official} f={f} pose={{ mood: "nerv", arms: "point", armK: 0.9, lookX: 0.4 }} />
  <Person p={[2.2, 0, -1.3]} h={4.7} look={cuban} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  {t < 2.16 ? <B k={1} frame="#e0483e" lines={[{ t: "90 MILES", s: 128, c: "#ffd36a" }, { t: "FROM FLORIDA", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 2.16 ? <B k={pop(t, 2.16)} frame="#e0483e" lines={[{ t: "US REPORTEDLY PLANNING", s: 68, c: "#f5f7fa" }, { t: "CUBA OPTIONS?", s: 104, c: "#ff6a4a" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(5.48, 13.24)} impacts={[[5.6, 0.09], [10.0, 0.09]]} /><Lights warm="#e8eef7" />
  <Sea /><Strait />
  <Box p={[0, 1.15, -2.6]} s={[6.4, 0.35, 2.0]} color="#4a3421" line={1} />
  <Person p={[-2.3, 0, -1.0]} h={5.0} look={official} f={f} pose={{ mood: "nerv", arms: "point", armK: 0.85, lookX: 0.4 }} />
  <Person p={[0.2, 0, -3.9]} h={4.8} look={officer} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.2 }} />
  <Person p={[2.6, 0, -1.2]} h={4.8} look={officer} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  {t < 9.6 ? <B k={pop(t, 5.56)} frame="#38b6d9" lines={[{ t: "CNN: HIGH-LEVEL MEETING", s: 66, c: "#f5f7fa" }, { t: "SOUTHCOM + JSOC", s: 92, c: "#8ae8ff" }]} /> : null}
  {t >= 9.6 ? <B k={pop(t, 9.6)} frame="#ffd36a" lines={[{ t: "LEANING TOWARD", s: 80, c: "#f5f7fa" }, { t: "SPECIAL OPERATIONS", s: 80, c: "#ffd36a" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(13.24, 22.64)} impacts={[[13.4, 0.1], [16.5, 0.09], [19.9, 0.09]]} /><Lights warm="#ffe9c4" />
  <Sea /><Strait /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Plane p={[lerp(-6.5, 6.0, seg(t, 13.24, 16.36)), 7.4, -8.4]} />
  <Person p={[-2.0, 0, -0.9]} h={4.9} look={officer} f={f} pose={{ mood: "nerv", arms: "up", lookX: 0.3 }} />
  <Person p={[2.2, 0, -1.2]} h={4.8} look={cuban} f={f} pose={{ mood: "nerv", arms: "point", armK: 0.9, lookX: -0.4 }} />
  {t < 16.36 ? <B k={pop(t, 13.32)} frame="#38b6d9" lines={[{ t: "GUANTANAMO CARGO FLIGHTS", s: 62, c: "#f5f7fa" }, { t: "NEARLY TRIPLED", s: 104, c: "#8ae8ff" }]} /> : null}
  {t >= 16.36 && t < 19.91 ? <B k={pop(t, 16.36)} frame="#e0483e" lines={[{ t: "CUBA ON ALERT", s: 104, c: "#ff6a4a" }, { t: "1,700+ DEFENCE EXERCISES", s: 64, c: "#f5f7fa" }]} /> : null}
  {t >= 19.91 ? <B k={pop(t, 19.91)} frame="#ffd36a" lines={[{ t: "VOWS TO RESPOND", s: 84, c: "#f5f7fa" }, { t: "WITH ALL ITS STRENGTH", s: 76, c: "#ffd36a" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(22.64, 27.65)} impacts={[[22.8, 0.09], [24.95, 0.1]]} /><Lights warm="#e8eef7" />
  <Sea /><Strait /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[-1.8, 0, -0.9]} h={5.0} look={official} f={f} pose={{ mood: "nerv", arms: "down", lookX: 0.3 }} />
  <Person p={[2.1, 0, -1.2]} h={4.8} look={cuban} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.3 }} />
  {t < 24.86 ? <B k={pop(t, 22.72)} frame="#2fd46a" lines={[{ t: "BUT NO OPERATION", s: 88, c: "#f5f7fa" }, { t: "HAS BEEN AUTHORIZED", s: 76, c: "#2fd46a" }]} /> : null}
  {t >= 24.86 ? <B k={pop(t, 24.86)} frame="#e0483e" lines={[{ t: "PRESSURE TACTIC,", s: 84, c: "#ffd36a" }, { t: "OR A REAL WARNING?", s: 84, c: "#ff6a4a" }]} /> : null}
  {t >= 26.5 ? <group position={[0, 6.4, -5.2]} scale={[pop(t, 26.5), pop(t, 26.5), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#0c1424" fg="#8ae8ff" size={170} frame="#38b6d9" /></group> : null}
</>);

const CUTS = [0, 5.48, 13.24, 22.64, 27.65];
export const FbV151: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0d2438">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#10202e" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0d2438" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#10202e">{(c) => <S4 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(120,190,255,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
