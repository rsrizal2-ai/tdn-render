// TDN #55 — "2 Laps Left. Verstappen Stole It."
// SHORT 10:00 slot, batch 8 Dec 2026. YouTube + Instagram.
// Story: Abu Dhabi F1 finale — Verstappen passed Piastri with two laps
// left and won by 1.672s, record sixth Yas Marina win, 76th career win;
// Antonelli third, youngest champion ever at 20, 10 wins, 442 points,
// 101 clear, first Italian champion since Ascari in 1953; Norris crossed
// fourth, got five seconds for leaving the track and gaining a lasting
// advantage against Russell, dropped to fifth; Red Bull 485 vs McLaren
// 484 for third in constructors'; McLaren evaluating a right of review,
// final order provisional. Verified 8 Dec 2026 (Formula1.com, Bleacher
// Report, Grandprix.com). Hook-first: 2 LAPS LEFT in frame one.
// 9:16 720x1280 30fps, 1957 frames (65.16 s voiceover). Production only.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Building } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const maxL: Look = { skin: "#e8b98d", body: "#1b2a6b", outfit: "shirt", shirt: "#e5233a", hair: "short", hairColor: "#c98f3a", shoe: "#0c0c12" };
const kimiL: Look = { skin: "#f0c8a0", body: "#0f3d3a", outfit: "shirt", shirt: "#2fd4c4", hair: "short", hairColor: "#3a2a1a", shoe: "#0c0c12" };
const landoL: Look = { skin: "#e8b98d", body: "#7a3a0a", outfit: "shirt", shirt: "#ff8c1a", hair: "short", hairColor: "#4a3220", shoe: "#0c0c12" };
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
// Night circuit: grandstand blocks, floodlight glows, track kerbs.
const Circuit = () => (<>
  <Box p={[-8.2, 3.1, -11]} s={[5.4, 6.2, 2.4]} color="#2c3a5e" line={1} />
  <Box p={[8.2, 3.6, -11]} s={[5.4, 7.2, 2.4]} color="#243252" line={1} />
  <Box p={[0, 2.1, -12.5]} s={[7, 4.2, 2.4]} color="#1f2c4a" line={1} />
  <Glow p={[-6.5, 8.6, -10]} r={2.6} color="#cfe8ff" o={0.4} />
  <Glow p={[6.5, 8.6, -10]} r={2.6} color="#cfe8ff" o={0.4} />
  <Glow p={[0, 9.6, -10]} r={3.2} color="#ffb84a" o={0.22} />
  {[-7.5, -4.5, -1.5, 1.5, 4.5, 7.5].map((x, i) => (
    <Box key={i} p={[x, 0.09, -0.6]} s={[2.9, 0.18, 0.7]} color={i % 2 ? "#f5f7fa" : "#e5233a"} line={1} />
  ))}
</>);
// Simple F1 car sweeping left to right across the scene.
const Car = ({ t, start, end, color, z = -5.4 }: { t: number; start: number; end: number; color: string; z?: number }) => {
  const k = clamp((t - start) / Math.max(0.1, end - start));
  const x = lerp(-8.5, 8.5, k);
  return (
    <group position={[x, 0, z]}>
      <Box p={[0, 0.55, 0]} s={[3.6, 0.5, 1.1]} color={color} line={2} />
      <Box p={[1.9, 0.42, 0]} s={[1.3, 0.26, 0.55]} color={color} line={2} />
      <Box p={[2.55, 0.3, 0]} s={[0.35, 0.5, 1.5]} color="#14141c" line={2} />
      <Box p={[-1.85, 0.95, 0]} s={[0.3, 0.7, 1.6]} color="#14141c" line={2} />
      <Box p={[-0.2, 0.95, 0]} s={[1.1, 0.45, 0.8]} color="#f5f7fa" line={2} />
      <Cyl p={[1.35, 0.42, 0.62]} rt={0.42} h={0.34} color="#14141c" rot={[Math.PI / 2, 0, 0]} line={2} />
      <Cyl p={[-1.35, 0.42, 0.62]} rt={0.42} h={0.34} color="#14141c" rot={[Math.PI / 2, 0, 0]} line={2} />
      <Cyl p={[1.35, 0.42, -0.62]} rt={0.42} h={0.34} color="#14141c" rot={[Math.PI / 2, 0, 0]} line={2} />
      <Cyl p={[-1.35, 0.42, -0.62]} rt={0.42} h={0.34} color="#14141c" rot={[Math.PI / 2, 0, 0]} line={2} />
    </group>
  );
};
type BoardSpec = { at: number; until?: number; frame: string; lines: { t: string; s?: number; c?: string }[] };
const Stage = ({ t, f, start, end, floorA, floorB, boards, car, center, left, right }: {
  t: number; f: number; start: number; end: number; floorA: string; floorB: string;
  boards: BoardSpec[]; car: string;
  center: { look: Look; mood: "grin" | "smile" | "shock" | "deadpan" | "worry" | "angry" | "laugh" | "gulp"; arms: "down" | "up" | "hold" | "point" | "head" | "chest" | "box" | "shrug" };
  left: { look: Look; mood: "grin" | "smile" | "shock" | "deadpan" | "worry" | "angry" | "laugh" | "gulp" };
  right: { look: Look; mood: "grin" | "smile" | "shock" | "deadpan" | "worry" | "angry" | "laugh" | "gulp" };
}) => {
  const keys: Key[] = [{ t: start, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: end, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
  return (<>
    <Cam t={t} keys={keys} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a={floorA} b={floorB} unit={2.6} w={58} d={48} />
    <Circuit />
    <Car t={t} start={start} end={end} color={car} />
    <Person p={[-4.6, 0, -2.8]} h={3.7} look={left.look} f={f} pose={{ mood: left.mood, arms: "chest", lookX: 0.5 }} />
    <Person p={[0, 0, -3.6]} h={3.7} look={center.look} f={f} pose={{ mood: center.mood, arms: center.arms, lookX: 0 }} />
    <Person p={[4.6, 0, -2.8]} h={3.7} look={right.look} f={f} pose={{ mood: right.mood, arms: "down", lookX: -0.5 }} />
    {boards.map((b, i) => {
      const bk = seg(t, b.at, b.at + 0.55, Easing.out(Easing.back(1.7)));
      if (bk <= 0.02 || (b.until !== undefined && t >= b.until)) return null;
      return <group key={i} position={[0, 12.8, -10.2]} scale={[bk, bk, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame={b.frame} lines={b.lines} /></group>;
    })}
  </>);
};
const CUTS = [0, 6.85, 11.18, 16.13, 21.69, 26.4, 31.57, 37.34, 42.12, 49.55, 56.17, 65.16];
const S11 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 56.4, 56.95, Easing.out(Easing.back(1.7)));
  const provK = seg(t, 60.58, 61.13, Easing.out(Easing.back(1.7)));
  const recapK = seg(t, 61.4, 61.95, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 63.58, 64.13, Easing.out(Easing.back(1.7)));
  const keys: Key[] = [{ t: 56.17, pos: [0, 4.5, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 65.16, pos: [0, 4.3, 16.2], look: [0, 4.6, -6], fov: 58 }];
  return (<>
    <Cam t={t} keys={keys} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#3a4a78" b="#2c3a62" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26355a" line={0} />
    <Glow p={[0, 6.8, -10.6]} r={4.4} color="#ffb84a" o={0.35} />
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Car t={t} start={56.17} end={65.16} color="#ff8c1a" z={-5.8} />
    <Person p={[-4.6, 0, -4.6]} h={3.85} look={landoL} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.5 }} />
    <Person p={[4.6, 0, -4.6]} h={3.85} look={maxL} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.5 }} />
    <Plant p={[-8.6, 0, -3.6]} />
    <Plant p={[8.6, 0, -3.6]} />
    {b0K > 0.02 && t < 60.5 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#ff8c1a" lines={[{ t: "McLAREN DISAGREES", s: 68, c: "#ffb36a" }, { t: "RIGHT OF REVIEW?", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {provK > 0.02 && t < 61.32 ? <group position={[0, 9.6, -9.6]} scale={[provK, provK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="ORDER STILL PROVISIONAL" bg="#101828" fg="#ffd36a" size={150} frame="#e5233a" /></group> : null}
    {recapK > 0.02 && t < 63.5 ? <group position={[0, 9.6, -9.6]} scale={[recapK, recapK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="2 LAPS. 5 SECONDS. 1 POINT." bg="#101828" fg="#ffd36a" size={140} frame="#c9a227" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={130} frame="#7a4a8c" /></group> : null}
  </>);
};
export const TdnV55: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1c2a4a">{(c) => <Stage {...c} start={CUTS[0]} end={CUTS[1]} floorA="#3a4a78" floorB="#2c3a62" car="#1b2a6b"
        center={{ look: maxL, mood: "grin", arms: "up" }} left={{ look: kimiL, mood: "shock" }} right={{ look: landoL, mood: "shock" }}
        boards={[
          { at: 0, until: 3.42, frame: "#e5233a", lines: [{ t: "2 LAPS LEFT", s: 112, c: "#ffd36a" }, { t: "VERSTAPPEN STOLE IT", s: 72, c: "#f5f7fa" }] },
          { at: 3.49, frame: "#c9a227", lines: [{ t: "+5 SECONDS", s: 104, c: "#ff9a8a" }, { t: "FLIPPED 3RD BY 1 POINT", s: 60, c: "#f5f7fa" }] },
        ]} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#243252">{(c) => <Stage {...c} start={CUTS[1]} end={CUTS[2]} floorA="#46587e" floorB="#36466a" car="#1b2a6b"
        center={{ look: maxL, mood: "deadpan", arms: "point" }} left={{ look: kimiL, mood: "smile" }} right={{ look: landoL, mood: "smile" }}
        boards={[
          { at: 7.1, until: 9.85, frame: "#c9a227", lines: [{ t: "STARTED P4", s: 96, c: "#f5f7fa" }, { t: "FELL TO P6", s: 96, c: "#ff9a8a" }] },
          { at: 9.93, frame: "#e5233a", lines: [{ t: "SOFT TYRES", s: 96, c: "#ffd36a" }, { t: "CHARGED BACK", s: 80, c: "#f5f7fa" }] },
        ]} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#2e2a52">{(c) => <Stage {...c} start={CUTS[2]} end={CUTS[3]} floorA="#524a7e" floorB="#403a66" car="#1b2a6b"
        center={{ look: maxL, mood: "grin", arms: "point" }} left={{ look: kimiL, mood: "shock" }} right={{ look: landoL, mood: "shock" }}
        boards={[
          { at: 11.4, until: 12.97, frame: "#2fd4c4", lines: [{ t: "PASSED CHAMPION", s: 68, c: "#f5f7fa" }, { t: "ANTONELLI", s: 96, c: "#8ae8dc" }] },
          { at: 13.04, frame: "#ff8c1a", lines: [{ t: "SWEPT BY NORRIS", s: 72, c: "#ffb36a" }, { t: "HUNTING PIASTRI", s: 72, c: "#f5f7fa" }] },
        ]} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1c2a4a" trans="zoom">{(c) => <Stage {...c} start={CUTS[3]} end={CUTS[4]} floorA="#3a4a78" floorB="#2c3a62" car="#e5233a"
        center={{ look: maxL, mood: "laugh", arms: "up" }} left={{ look: kimiL, mood: "shock" }} right={{ look: landoL, mood: "shock" }}
        boards={[
          { at: 16.35, until: 19.0, frame: "#e5233a", lines: [{ t: "2 LAPS TO GO", s: 96, c: "#ffd36a" }, { t: "DIVED PAST PIASTRI", s: 64, c: "#f5f7fa" }] },
          { at: 19.07, frame: "#c9a227", lines: [{ t: "WON BY 1.672s", s: 92, c: "#ffd36a" }, { t: "ABU DHABI FINALE", s: 64, c: "#f5f7fa" }] },
        ]} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#243252">{(c) => <Stage {...c} start={CUTS[4]} end={CUTS[5]} floorA="#46587e" floorB="#36466a" car="#1b2a6b"
        center={{ look: maxL, mood: "grin", arms: "up" }} left={{ look: kimiL, mood: "smile" }} right={{ look: landoL, mood: "deadpan" }}
        boards={[
          { at: 21.9, until: 24.34, frame: "#c9a227", lines: [{ t: "RECORD 6TH WIN", s: 80, c: "#ffd36a" }, { t: "AT YAS MARINA", s: 80, c: "#f5f7fa" }] },
          { at: 24.41, frame: "#e5233a", lines: [{ t: "76TH CAREER WIN", s: 84, c: "#ffd36a" }, { t: "VERSTAPPEN", s: 80, c: "#f5f7fa" }] },
        ]} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#123a3a">{(c) => <Stage {...c} start={CUTS[5]} end={CUTS[6]} floorA="#2a5a5e" floorB="#1f464a" car="#0f3d3a"
        center={{ look: kimiL, mood: "laugh", arms: "up" }} left={{ look: maxL, mood: "smile" }} right={{ look: landoL, mood: "smile" }}
        boards={[
          { at: 26.6, until: 28.38, frame: "#2fd4c4", lines: [{ t: "ANTONELLI 3RD", s: 88, c: "#8ae8dc" }, { t: "CHAMPION", s: 88, c: "#ffd36a" }] },
          { at: 28.45, frame: "#c9a227", lines: [{ t: "YOUNGEST EVER", s: 88, c: "#ffd36a" }, { t: "AGE 20", s: 96, c: "#f5f7fa" }] },
        ]} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#123a3a">{(c) => <Stage {...c} start={CUTS[6]} end={CUTS[7]} floorA="#2a5a5e" floorB="#1f464a" car="#0f3d3a"
        center={{ look: kimiL, mood: "grin", arms: "point" }} left={{ look: maxL, mood: "deadpan" }} right={{ look: landoL, mood: "deadpan" }}
        boards={[
          { at: 31.8, until: 34.28, frame: "#2fd4c4", lines: [{ t: "10 RACES WON", s: 88, c: "#8ae8dc" }, { t: "442 POINTS", s: 96, c: "#ffd36a" }] },
          { at: 34.35, frame: "#c9a227", lines: [{ t: "101 POINTS CLEAR", s: 76, c: "#ffd36a" }, { t: "OF VERSTAPPEN", s: 72, c: "#f5f7fa" }] },
        ]} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#2e2a52">{(c) => <Stage {...c} start={CUTS[7]} end={CUTS[8]} floorA="#524a7e" floorB="#403a66" car="#0f3d3a"
        center={{ look: kimiL, mood: "laugh", arms: "up" }} left={{ look: maxL, mood: "smile" }} right={{ look: landoL, mood: "smile" }}
        boards={[
          { at: 37.55, until: 39.16, frame: "#2fd46a", lines: [{ t: "FIRST ITALIAN", s: 84, c: "#8ae8a8" }, { t: "CHAMPION", s: 88, c: "#f5f7fa" }] },
          { at: 39.23, frame: "#c9a227", lines: [{ t: "SINCE ASCARI", s: 84, c: "#ffd36a" }, { t: "1953", s: 112, c: "#f5f7fa" }] },
        ]} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#3a2410" trans="zoom">{(c) => <Stage {...c} start={CUTS[8]} end={CUTS[9]} floorA="#6e4a26" floorB="#573a1e" car="#ff8c1a"
        center={{ look: landoL, mood: "shock", arms: "head" }} left={{ look: maxL, mood: "deadpan" }} right={{ look: kimiL, mood: "shock" }}
        boards={[
          { at: 42.35, until: 45.11, frame: "#ff8c1a", lines: [{ t: "THEN THE TWIST", s: 80, c: "#ffb36a" }, { t: "NORRIS CROSSED 4TH", s: 64, c: "#f5f7fa" }] },
          { at: 45.18, frame: "#e5233a", lines: [{ t: "+5 SECONDS", s: 104, c: "#ff9a8a" }, { t: "LEFT THE TRACK", s: 76, c: "#f5f7fa" }] },
        ]} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#243252">{(c) => <Stage {...c} start={CUTS[9]} end={CUTS[10]} floorA="#46587e" floorB="#36466a" car="#ff8c1a"
        center={{ look: landoL, mood: "worry", arms: "chest" }} left={{ look: maxL, mood: "grin" }} right={{ look: kimiL, mood: "deadpan" }}
        boards={[
          { at: 49.75, until: 52.84, frame: "#e5233a", lines: [{ t: "NORRIS DROPS", s: 84, c: "#ff9a8a" }, { t: "TO 5TH", s: 104, c: "#f5f7fa" }] },
          { at: 52.91, frame: "#c9a227", lines: [{ t: "RED BULL 485", s: 88, c: "#ffd36a" }, { t: "McLAREN 484", s: 88, c: "#ffb36a" }] },
        ]} />}</Scene>
      <Scene start={CUTS[10]} end={CUTS[11]} bg="#1c2a4a" trans="zoom">{(c) => <S11 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,190,110,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
