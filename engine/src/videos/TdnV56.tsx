// TDN #56 — "200 Buildings Destroyed. Zero Deaths."
// SHORT 16:00 slot, premake 8 Dec 2026. YouTube + Instagram (no TikTok/FB).
// Story: EF3 tornado (135-145 mph, 5.4-mile path, up to 900 yards wide)
// tore through Siloam Springs, Arkansas just after midnight Sun 6 Dec 2026
// in ~7 minutes. 200+ buildings damaged/destroyed (10 homes, 7 businesses,
// 35 multifamily residences destroyed; ~50 mobile homes hit; middle school
// heavily damaged); 36 injured, 25-30 taken to hospital, no deaths.
// Gov. Sarah Huckabee Sanders declared a state of emergency; 9,000+ lost
// power; schools closed through 9 Dec; 100+ warnings across the South.
// Verified 8 Dec 2026 (AP, CNN, Fox Weather, Weather.com, NWS Tulsa survey).
// Hook-first: 200+ BUILDINGS in frame one; payoff (zero deaths) near end.
// 9:16 720x1280 30fps, 1890 frames (62.90 s voiceover). Production only.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Building } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const resident1: Look = { skin: "#c98f5f", body: "#7a2a3a", outfit: "shirt", shirt: "#f0e2e8", hair: "bob", hairColor: "#3a2a1a", shoe: "#0c0c12" };
const resident2: Look = { skin: "#8a5a32", body: "#2a4a7a", outfit: "shirt", shirt: "#e2e8f0", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const rescuer: Look = { skin: "#e8b98d", body: "#e86a1a", outfit: "shirt", shirt: "#ffd36a", hair: "short", hairColor: "#4a3220", shoe: "#0c0c12" };
const official: Look = { skin: "#d9a06a", body: "#24304a", outfit: "suit", shirt: "#f5f7fa", hair: "bob", hairColor: "#5a3a22", shoe: "#0c0c12" };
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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.32) contrast(1.07) brightness(1.02)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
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
// Damaged small town: tilted houses, a flipped car, debris, snapped poles.
const Town = ({ dawn = 0 }: { dawn?: number }) => (<>
  <Box p={[-8.4, 1.9, -10.5]} s={[4.6, 3.8, 2.6]} color="#5a6a8c" rot={[0, 0, 0.06]} line={1} />
  <Box p={[-8.4, 4.15, -10.5]} s={[5.0, 0.7, 3.0]} color="#8c3a3a" rot={[0, 0, -0.14]} line={1} />
  <Box p={[8.4, 2.2, -10.5]} s={[4.6, 4.4, 2.6]} color="#4a5a7c" rot={[0, 0, -0.05]} line={1} />
  <Box p={[8.2, 4.8, -10.5]} s={[5.0, 0.7, 3.0]} color="#6a4a2a" rot={[0, 0, 0.2]} line={1} />
  <Box p={[0, 1.4, -12]} s={[6.4, 2.8, 2.4]} color="#3c4a68" line={1} />
  <Glow p={[0, 8.6, -10]} r={3.8} color={dawn ? "#ffb84a" : "#8ab8ff"} o={0.22 + dawn * 0.18} />
  {/* flipped car */}
  <group position={[-6.2, 0.55, -5.4]} rotation={[0, 0.5, Math.PI]}>
    <Box p={[0, 0, 0]} s={[2.6, 0.7, 1.2]} color="#c93a3a" line={1} />
    <Box p={[0, 0.55, 0]} s={[1.5, 0.55, 1.1]} color="#e8eef8" line={1} />
  </group>
  {/* snapped power poles + debris */}
  <Cyl p={[6.4, 1.5, -5.6]} rt={0.09} h={3.2} color="#5a4632" rot={[0, 0, 0.5]} line={1} />
  <Cyl p={[-3.4, 0.25, -4.6]} rt={0.09} h={2.6} color="#5a4632" rot={[0, 0, Math.PI / 2.2]} line={1} />
  {[[-2.2, -3.8, 0.4], [2.6, -4.2, -0.7], [5.2, -3.4, 1.1], [-5.4, -3.2, 0.2], [0.6, -3.0, 0.9]].map(([x, z, r], i) => (
    <Box key={i} p={[x, 0.22, z]} s={[1.1, 0.32, 0.6]} color={i % 2 ? "#8a7a5c" : "#6a7a94"} rot={[0, r, 0.08]} line={1} />
  ))}
</>);
// Tornado funnel: stacked tapering cylinders swaying, debris orbiting.
const Funnel = ({ t, x = 0 }: { t: number; x?: number }) => (<>
  {[0, 1, 2, 3, 4, 5, 6].map((i) => {
    const y = 1.1 + i * 1.25, r = 0.55 + i * 0.42;
    return <Cyl key={i} p={[x + Math.sin(t * 2.2 + i * 0.7) * (0.25 + i * 0.16), y, -8.6]} rt={r + 0.38} rb={r} h={1.35} color={i % 2 ? "#7c8aa8" : "#5c6c8e"} line={1} />;
  })}
  {[0, 1, 2, 3, 4, 5].map((i) => {
    const a = t * 3.4 + i * 1.05, rad = 1.6 + (i % 3) * 0.9, y = 1.6 + (i % 4) * 1.5 + Math.sin(t * 2 + i) * 0.3;
    return <Box key={i} p={[x + Math.cos(a) * rad, y, -8.6 + Math.sin(a) * 0.8]} s={[0.55, 0.22, 0.35]} color="#a89a7c" rot={[a, a * 0.7, 0]} line={1} />;
  })}
  <Ball p={[x, 0.5, -8.6]} r={1.5} color="#8a94ac" s={[1.5, 0.45, 1]} />
</>);
type BoardSpec = { at: number; until?: number; frame: string; lines: { t: string; s?: number; c?: string }[]; instant?: boolean };
const View: React.FC<{ c: Ctx; start: number; end: number; floorA: string; floorB: string; funnel?: boolean; dawn?: number; mood: string; center: Look; boards: BoardSpec[] }> = ({ c, start, end, floorA, floorB, funnel, dawn = 0, mood, center, boards }) => {
  const { t, f } = c;
  const keys: Key[] = [{ t: start, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: end, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
  return (<>
    <Cam t={t} keys={keys} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a={floorA} b={floorB} unit={2.6} w={58} d={48} />
    <Town dawn={dawn} />
    {funnel ? <Funnel t={t} /> : null}
    <Person p={[-4.6, 0, -2.8]} h={3.7} look={resident1} f={f} pose={{ mood: mood as never, arms: "chest", nerv: mood === "worry" ? 0.4 : 0, sweat: mood === "worry" ? 0.6 : 0, lookX: 0.5 }} />
    <Person p={[0, 0, -3.6]} h={3.7} look={center} f={f} pose={{ mood: mood as never, arms: mood === "smile" ? "up" : "down", lookX: 0 }} />
    <Person p={[4.6, 0, -2.8]} h={3.7} look={resident2} f={f} pose={{ mood: mood as never, arms: "down", nerv: mood === "worry" ? 0.4 : 0, sweat: mood === "worry" ? 0.6 : 0, lookX: -0.5 }} />
    {boards.map((b, i) => {
      const k = b.instant ? 1 : seg(t, b.at, b.at + 0.55, Easing.out(Easing.back(1.7)));
      if (k <= 0.02 || (b.until !== undefined && t >= b.until)) return null;
      return <group key={i} position={[0, 12.8, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame={b.frame} lines={b.lines} /></group>;
    })}
  </>);
};
const CUTS = [0, 7.97, 14.85, 23.94, 29.21, 34.07, 38.28, 41.25, 45.74, 50.26, 62.9];
const S10 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 50.4, 50.95, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 56.51, 57.06, Easing.out(Easing.back(1.7)));
  const signK = seg(t, 59.26, 59.81, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 61.4, 61.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={[{ t: 50.26, pos: [0, 4.5, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 62.9, pos: [0, 4.3, 16.2], look: [0, 4.6, -6], fov: 58 }]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#4a5e86" b="#3a4c72" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2c3c62" line={0} />
    <Glow p={[0, 7.4, -10.6]} r={4.6} color="#ffb84a" o={0.4} />
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#2a3452" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#24304c" seed={7} />
    <Town dawn={1} />
    <Person p={[-4.6, 0, -4.6]} h={3.85} look={resident1} f={f} pose={{ mood: "smile", arms: "chest", lookX: 0.5 }} />
    <Person p={[0, 0, -5.2]} h={3.85} look={rescuer} f={f} pose={{ mood: "smile", arms: "up", lookX: 0 }} />
    <Person p={[4.6, 0, -4.6]} h={3.85} look={resident2} f={f} pose={{ mood: "smile", arms: "down", lookX: -0.5 }} />
    <Plant p={[-8.6, 0, -3.6]} />
    <Plant p={[8.6, 0, -3.6]} />
    {b0K > 0.02 && t < 56.44 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "HOW DID IT KILL", s: 80, c: "#f5f7fa" }, { t: "NO ONE?", s: 104, c: "#ffd36a" }]} /></group> : null}
    {b1K > 0.02 && t < 59.19 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#2fd46a" lines={[{ t: "DEVASTATION EVERYWHERE", s: 56, c: "#f5f7fa" }, { t: "NO LOSS OF LIFE", s: 84, c: "#8ae8a8" }]} /></group> : null}
    {signK > 0.02 && t < 61.33 ? <group position={[0, 9.6, -9.6]} scale={[signK, signK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="200 BUILDINGS. ZERO DEATHS." bg="#101828" fg="#ffd36a" size={150} frame="#2fd46a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={130} frame="#7a4a8c" /></group> : null}
  </>);
};
export const TdnV56: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1e2a48">{(c) => <View c={c} start={CUTS[0]} end={CUTS[1]} floorA="#46587e" floorB="#36466a" funnel mood="shock" center={rescuer} boards={[
        { at: 0, until: 3.92, instant: true, frame: "#e5233a", lines: [{ t: "200+ BUILDINGS", s: 104, c: "#ff9a8a" }, { t: "DAMAGED OR DESTROYED", s: 62, c: "#ffd36a" }] },
        { at: 3.99, frame: "#2fd46a", lines: [{ t: "NOT ONE DEATH", s: 96, c: "#8ae8a8" }, { t: "THE MIRACLE COUNT", s: 68, c: "#f5f7fa" }] },
      ]} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#243254">{(c) => <View c={c} start={CUTS[1]} end={CUTS[2]} floorA="#50648e" floorB="#3e5078" funnel mood="worry" center={rescuer} boards={[
        { at: 8.2, until: 10.3, frame: "#c9a227", lines: [{ t: "MIDNIGHT TORNADO", s: 80, c: "#f5f7fa" }, { t: "SUNDAY, DECEMBER 6", s: 64, c: "#ffd36a" }] },
        { at: 10.37, frame: "#e5233a", lines: [{ t: "EF3 TORNADO", s: 104, c: "#ff9a8a" }, { t: "IN ABOUT 7 MINUTES", s: 68, c: "#f5f7fa" }] },
      ]} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#2c2a52">{(c) => <View c={c} start={CUTS[2]} end={CUTS[3]} floorA="#5a5484" floorB="#464268" funnel mood="shock" center={official} boards={[
        { at: 15.1, until: 20.13, frame: "#e5233a", lines: [{ t: "135-145 MPH WINDS", s: 80, c: "#ff9a8a" }, { t: "NATIONAL WEATHER SERVICE", s: 54, c: "#f5f7fa" }] },
        { at: 20.2, frame: "#c9a227", lines: [{ t: "5.4-MILE PATH", s: 92, c: "#ffd36a" }, { t: "900 YARDS WIDE", s: 84, c: "#f5f7fa" }] },
      ]} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#26355a">{(c) => <View c={c} start={CUTS[3]} end={CUTS[4]} floorA="#46587e" floorB="#36466a" mood="worry" center={official} boards={[
        { at: 24.2, frame: "#e5233a", lines: [{ t: "10 HOMES + 7 BUSINESSES", s: 60, c: "#ff9a8a" }, { t: "35 RESIDENCES DESTROYED", s: 60, c: "#ffd36a" }] },
      ]} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#2e4066" trans="zoom">{(c) => <View c={c} start={CUTS[4]} end={CUTS[5]} floorA="#50648e" floorB="#3e5078" mood="worry" center={rescuer} boards={[
        { at: 29.4, until: 32.5, frame: "#e5233a", lines: [{ t: "~50 MOBILE HOMES HIT", s: 68, c: "#ff9a8a" }, { t: "MIDDLE SCHOOL DAMAGED", s: 62, c: "#f5f7fa" }] },
        { at: 32.57, frame: "#c9a227", lines: [{ t: "VEHICLES FLIPPED", s: 84, c: "#ffd36a" }, { t: "ACROSS THE CITY", s: 72, c: "#f5f7fa" }] },
      ]} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#453058">{(c) => <View c={c} start={CUTS[5]} end={CUTS[6]} floorA="#624a78" floorB="#4e3a62" mood="worry" center={rescuer} boards={[
        { at: 34.3, frame: "#c9a227", lines: [{ t: "36 INJURED", s: 104, c: "#ffd36a" }, { t: "25-30 TAKEN TO HOSPITAL", s: 60, c: "#f5f7fa" }] },
      ]} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#26355a">{(c) => <View c={c} start={CUTS[6]} end={CUTS[7]} floorA="#46587e" floorB="#36466a" dawn={0.4} mood="deadpan" center={official} boards={[
        { at: 38.5, frame: "#c9a227", lines: [{ t: "STATE OF EMERGENCY", s: 72, c: "#ffd36a" }, { t: "GOV. SARAH HUCKABEE SANDERS", s: 50, c: "#f5f7fa" }] },
      ]} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#2e4066">{(c) => <View c={c} start={CUTS[7]} end={CUTS[8]} floorA="#50648e" floorB="#3e5078" dawn={0.6} mood="worry" center={official} boards={[
        { at: 41.5, until: 43.83, frame: "#e5233a", lines: [{ t: "9,000+ LOST POWER", s: 84, c: "#ff9a8a" }, { t: "LINES DOWN EVERYWHERE", s: 62, c: "#f5f7fa" }] },
        { at: 43.9, frame: "#c9a227", lines: [{ t: "SCHOOLS CLOSED", s: 88, c: "#ffd36a" }, { t: "THROUGH DECEMBER 9", s: 68, c: "#f5f7fa" }] },
      ]} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#453058">{(c) => <View c={c} start={CUTS[8]} end={CUTS[9]} floorA="#624a78" floorB="#4e3a62" funnel dawn={0.3} mood="worry" center={rescuer} boards={[
        { at: 46.0, frame: "#e5233a", lines: [{ t: "100+ WARNINGS", s: 96, c: "#ff9a8a" }, { t: "ACROSS THE SOUTH", s: 76, c: "#ffd36a" }] },
      ]} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#2c3c62" trans="zoom">{(c) => <S10 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,190,110,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
