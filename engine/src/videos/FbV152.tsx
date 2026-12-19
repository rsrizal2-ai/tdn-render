// FB REEL #152 - "341 Drones - Russia Says Ukraine Hit Putin's Bridge Again" FB 18:00 premake 19 Dec 2026. Reuters+AP 18 Dec strike/no critical damage/rail resumed; 341 = Russian Defence Ministry claim via Al Jazeera/TASS, attributed, never claim bridge destroyed. 926 frames 30.85s.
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
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={13.9} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const official: Look = { skin: "#e8b88a", body: "#1a2340", outfit: "shirt", shirt: "#33477a", hair: "short", hairColor: "#2a2a2a", shoe: "#0c0c12" };
const officer: Look = { skin: "#c98f5f", body: "#2e4028", outfit: "shirt", shirt: "#42563a", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const worker: Look = { skin: "#b97f4e", body: "#5a3a1e", outfit: "shirt", shirt: "#7a5228", hair: "short", hairColor: "#14100c", shoe: "#0c0c12" };

// Kerch bridge set: sea, long twin deck on pylons, arch span, watch lights. Generic toon stand-ins.
const Bridge = ({ brokenRoad = false }: { brokenRoad?: boolean }) => (<>
  <Box p={[0, 3.4, -11.6]} s={[32, 6.8, 0.6]} color="#14283e" line={1} />
  {[-11, -6.5, 6.5, 11].map((x) => <Box key={x} p={[x, 6.9, -11.2]} s={[3.4, 0.5, 0.08]} color="#8ae8ff" line={0} />)}
  {[-8, -4, 0, 4, 8].map((x) => <Box key={x} p={[x, 1.6, -8.6]} s={[0.7, 3.2, 0.7]} color="#8a93a8" line={1} />)}
  <Box p={[0, 3.35, -8.6]} s={[19, 0.35, 1.5]} color="#4c5a72" line={1} />
  {brokenRoad
    ? <><Box p={[-5.6, 3.95, -9.7]} s={[7.6, 0.3, 1.1]} color="#5c6a82" line={1} /><Box p={[5.6, 3.7, -9.7]} s={[7.6, 0.3, 1.1]} color="#5c6a82" line={1} rot={[0, 0, -0.06]} /></>
    : <Box p={[0, 3.95, -9.7]} s={[19, 0.3, 1.1]} color="#5c6a82" line={1} />}
  {[-2.2, 2.2].map((x) => <Cyl key={x} p={[x, 5.4, -9.1]} rt={0.14} h={3.6} color="#c9a227" line={1} />)}
  <Box p={[0, 7.25, -9.1]} s={[4.8, 0.28, 0.28]} color="#c9a227" line={1} />
  {[-7.5, 7.5].map((x) => <Glow key={x} p={[x, 4.6, -8.2]} r={1.5} color="#fff2c4" o={0.7} />)}
</>);
const Sea = () => <Floor kind="tile" a="#123c5c" b="#0d3049" unit={2.4} w={58} d={48} />;
const Train = ({ x }: { x: number }) => (<group position={[x, 3.95, -8.6]}>
  <Box p={[0, 0, 0]} s={[3.4, 0.85, 1.0]} color="#93392a" line={1} />
  <Box p={[2.3, 0, 0]} s={[1.1, 0.85, 1.0]} color="#33477a" line={1} />
  {[-1.2, -0.4, 0.4, 1.2].map((dx) => <Box key={dx} p={[dx, 0.12, 0.52]} s={[0.55, 0.4, 0.05]} color="#ffe9a8" line={0} />)}
</group>);
const Drones = ({ t, a, b }: { t: number; a: number; b: number }) => (<>
  {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
    const k = seg(t, a + i * 0.16, b);
    const x = lerp(-8.5 - (i % 3), 8.5, k), y = 8.6 - (i % 4) * 0.55 + Math.sin(t * 3 + i) * 0.12;
    return <group key={i} position={[x, y, -8.8 - (i % 3) * 0.5]}>
      <Ball p={[0, 0, 0]} r={0.17} color="#1c2434" />
      <Glow p={[0, 0, 0.2]} r={0.55} color="#ff6a4a" o={0.85} />
    </group>;
  })}
</>);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 5.47)} impacts={[[0.15, 0.1], [3.9, 0.09]]} /><Lights warm="#ffe9c4" />
  <Sea /><Bridge /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Drones t={t} a={0} b={5.2} />
  <Train x={-3.5} />
  <Person p={[-1.9, 0, -0.9]} h={5.0} look={official} f={f} pose={{ mood: "nerv", arms: "point", armK: 0.9, lookX: 0.4 }} />
  <Person p={[2.2, 0, -1.3]} h={4.7} look={officer} f={f} pose={{ mood: "nerv", arms: "up", lookX: -0.4 }} />
  {t < 2.19 ? <B k={1} frame="#e0483e" lines={[{ t: "341 DRONES", s: 140, c: "#ffd36a" }, { t: "IN ONE NIGHT", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 2.19 ? <B k={pop(t, 2.19)} frame="#e0483e" lines={[{ t: "RUSSIA SAYS INTERCEPTED", s: 66, c: "#f5f7fa" }, { t: "PUTIN'S BRIDGE HIT AGAIN", s: 72, c: "#ff6a4a" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(5.47, 16.11)} impacts={[[5.6, 0.09], [9.5, 0.09], [13.2, 0.09]]} /><Lights warm="#e8eef7" />
  <Sea /><Bridge />
  <Drones t={t} a={5.47} b={9.4} />
  <Train x={t < 14.31 ? -1.5 : lerp(-1.5, 5.5, seg(t, 14.31, 16.11))} />
  <Person p={[-2.3, 0, -1.0]} h={5.0} look={official} f={f} pose={{ mood: "nerv", arms: "point", armK: 0.85, lookX: 0.4 }} />
  <Person p={[2.4, 0, -1.2]} h={4.8} look={worker} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  {t < 9.44 ? <B k={pop(t, 5.55)} frame="#38b6d9" lines={[{ t: "UKRAINE STRUCK", s: 92, c: "#f5f7fa" }, { t: "19-KM KERCH BRIDGE", s: 80, c: "#8ae8ff" }]} /> : null}
  {t >= 9.44 && t < 12.91 ? <B k={pop(t, 9.44)} frame="#ffd36a" lines={[{ t: "TRAINS HALTED", s: 104, c: "#ffd36a" }, { t: "FOR HOURS", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 12.91 ? <B k={pop(t, 12.91)} frame="#2fd46a" lines={[{ t: "NO CRITICAL DAMAGE", s: 84, c: "#2fd46a" }, { t: "RAIL RESUMED SAME DAY", s: 72, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(16.11, 26.21)} impacts={[[16.3, 0.1], [19.5, 0.09], [23.1, 0.09]]} /><Lights warm="#ffe9c4" />
  <Sea /><Bridge brokenRoad /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Train x={lerp(-6, 6, seg(t, 16.11, 26.21))} />
  <Person p={[-2.0, 0, -0.9]} h={4.9} look={worker} f={f} pose={{ mood: "nerv", arms: "point", armK: 0.9, lookX: 0.3 }} />
  <Person p={[2.2, 0, -1.2]} h={4.8} look={official} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  {t < 19.39 ? <B k={pop(t, 16.19)} frame="#e0483e" lines={[{ t: "ROAD SECTION", s: 104, c: "#ff6a4a" }, { t: "COLLAPSED IN NOVEMBER", s: 72, c: "#f5f7fa" }]} /> : null}
  {t >= 19.39 && t < 23.09 ? <B k={pop(t, 19.39)} frame="#ffd36a" lines={[{ t: "THIS TARGETED", s: 92, c: "#f5f7fa" }, { t: "THE SURVIVING RAIL LINK", s: 68, c: "#ffd36a" }]} /> : null}
  {t >= 23.09 ? <B k={pop(t, 23.09)} frame="#38b6d9" lines={[{ t: "THREE 48-HOUR CEASEFIRES", s: 64, c: "#f5f7fa" }, { t: "BEGIN DECEMBER 24", s: 88, c: "#8ae8ff" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(26.21, 30.85)} impacts={[[26.35, 0.09], [28.05, 0.1]]} /><Lights warm="#e8eef7" />
  <Sea /><Bridge brokenRoad /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Train x={4.5} />
  <Person p={[-1.8, 0, -0.9]} h={5.0} look={official} f={f} pose={{ mood: "nerv", arms: "down", lookX: 0.3 }} />
  <Person p={[2.1, 0, -1.2]} h={4.8} look={officer} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.3 }} />
  {t < 27.99 ? <B k={pop(t, 26.29)} frame="#38b6d9" lines={[{ t: "KYIV HAS NOT", s: 104, c: "#f5f7fa" }, { t: "CLAIMED THE ATTACK", s: 80, c: "#8ae8ff" }]} /> : null}
  {t >= 27.99 ? <B k={pop(t, 27.99)} frame="#e0483e" lines={[{ t: "PRESSURE BEFORE CEASEFIRE,", s: 64, c: "#ffd36a" }, { t: "OR A WARNING?", s: 104, c: "#ff6a4a" }]} /> : null}
  {t >= 29.9 ? <group position={[0, 6.4, -5.2]} scale={[pop(t, 29.9), pop(t, 29.9), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#0c1424" fg="#8ae8ff" size={170} frame="#38b6d9" /></group> : null}
</>);

const CUTS = [0, 5.47, 16.11, 26.21, 30.85];
export const FbV152: React.FC = () => {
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
