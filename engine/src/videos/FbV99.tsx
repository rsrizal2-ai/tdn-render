// FB REEL #99 — "25 Students Kidnapped"
// FB 14:00 slot, premake 11 Dec 2026. Agunbelewo Secondary School, Ogga,
// Yagba West, Kogi State, noon Tue 8 Dec; 85 students, some fled; count
// 19 -> 25 (14 girls, 11 boys); teacher Seun Abraham killed; attackers
// unidentified, no claim; search under way; 40+ Borno since May.
// Verified 11 Dec 2026: AP via Apprise + AFP via Dateline Nigeria.
// Hook-first, payoff middle. Somber: no gore, no identified child faces.
// 9:16 720x1280 30fps, 1349 frames (44.88 s).
// CUTS=[0,6.32,14.27,22.47,32.63,38.94,44.88]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const parent: Look = { skin: "#8a5a34", body: "#243b6b", outfit: "shirt", shirt: "#3a5a9c", hair: "bob", hairColor: "#14141c", shoe: "#0c0c12" };
const officer: Look = { skin: "#6e4525", body: "#1e3a2e", outfit: "shirt", shirt: "#2e5a44", hair: "short", hairColor: "#101014", shoe: "#0c0c12" };
const teacher: Look = { skin: "#7a4e2c", body: "#5a4a6b", outfit: "shirt", shirt: "#7a6a8c", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };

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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.15) contrast(1.07) brightness(1.0)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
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
const B = ({ k, frame, lines, y = 11.15 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));

// School building: wall, roof, dark windows, gate posts, empty desks.
const School = ({ dark }: { dark?: boolean }) => (<>
  <Box p={[0, 3.4, -9.8]} s={[24, 6.8, 0.6]} color={dark ? "#2a2f3a" : "#8a7a5c"} line={1} />
  <Box p={[0, 7.15, -9.8]} s={[25, 0.7, 0.9]} color="#5a3a2a" line={1} />
  {[-8, -4, 0, 4, 8].map((x) => <Box key={x} p={[x, 4.6, -9.4]} s={[2.2, 2.4, 0.3]} color="#101828" line={1} />)}
  {[-8, -4, 0, 4, 8].map((x) => <Box key={'d' + x} p={[x, 1.5, -9.4]} s={[1.6, 3, 0.3]} color="#3a2c1e" line={1} />)}
  <Box p={[-5.2, 2.2, -5.5]} s={[0.45, 4.4, 0.45]} color="#4a4a55" line={1} />
  <Box p={[5.2, 2.2, -5.5]} s={[0.45, 4.4, 0.45]} color="#4a4a55" line={1} />
  {[-3.4, 0, 3.4].map((x) => <Box key={'desk' + x} p={[x, 0.55, -3.4]} s={[2.0, 0.25, 1.1]} color="#a8845a" line={1} />)}
  {[-3.4, 0, 3.4].map((x) => <Box key={'leg' + x} p={[x, 0.25, -3.4]} s={[1.7, 0.5, 0.8]} color="#6e5638" line={0} />)}
</>);
const Sun = ({ t }: { t: number }) => <Glow p={[4.6, 8.6, -7]} r={1.3 + Math.sin(t * 1.6) * 0.12} color="#ffd36a" o={0.75} />;
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 6.32)} impacts={[[0.2, 0.12], [2.4, 0.1], [4.6, 0.08]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#4a4234" b="#3c362a" unit={2.6} w={58} d={48} /><School /><Sun t={t} />
  <Person p={[-2.35, 0, -0.9]} h={4.4} look={parent} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.5 }} />
  <Person p={[-2.35, 0, -0.9]} h={4.4} look={officer} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  {t < 2.4 ? <B k={pop(t, 0.1)} frame="#e74c3c" lines={[{ t: "25 STUDENTS", s: 140, c: "#ffd36a" }, { t: "TAKEN", s: 150, c: "#f5f7fa" }]} /> : null}
  {t >= 2.4 && t < 4.5 ? <B k={pop(t, 2.5)} frame="#e74c3c" lines={[{ t: "1 TEACHER", s: 132, c: "#ff9a8a" }, { t: "DEAD", s: 150, c: "#f5f7fa" }]} /> : null}
  {t >= 4.5 ? <B k={pop(t, 4.6)} frame="#ffd36a" lines={[{ t: "NIGERIA SCHOOL RAID", s: 84, c: "#ffd36a" }, { t: "SEARCH STILL ON", s: 104, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(6.32, 14.27)} impacts={[[6.5, 0.09], [8.7, 0.1], [12.8, 0.09]]} /><Lights warm="#fff2d8" />
  <Floor kind="tile" a="#4a4234" b="#3c362a" unit={2.6} w={58} d={48} /><School /><Sun t={t} />
  <Person p={[-2.35, 0, -0.9]} h={4.4} look={officer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[-2.35, 0, -0.9]} h={4.4} look={parent} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.5 }} />
  {t < 8.7 ? <B k={pop(t, 6.5)} frame="#c9a227" lines={[{ t: "UNIDENTIFIED", s: 112, c: "#ffd36a" }, { t: "ARMED MEN", s: 120, c: "#f5f7fa" }]} /> : null}
  {t >= 8.7 && t < 12.1 ? <B k={pop(t, 8.8)} frame="#c9a227" lines={[{ t: "AGUNBELEWO SCHOOL", s: 84, c: "#ffd36a" }, { t: "KOGI STATE · TUESDAY", s: 80, c: "#f5f7fa" }]} /> : null}
  {t >= 12.1 ? <B k={pop(t, 12.25)} frame="#e74c3c" lines={[{ t: "85 STUDENTS", s: 128, c: "#ffd36a" }, { t: "SOME FLED", s: 118, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(14.27, 22.47)} impacts={[[14.4, 0.1], [16.2, 0.1], [19.4, 0.13]]} /><Lights warm="#eaf4ff" />
  <Floor kind="tile" a="#2c3444" b="#222836" unit={2.6} w={58} d={48} /><School dark />
  <Glow p={[0, 6.4, -5]} r={1.1} color="#ffd36a" o={0.55} />
  <Person p={[-2.35, 0, -0.9]} h={4.4} look={officer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[-2.35, 0, -0.9]} h={4.4} look={parent} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.5 }} />
  {t < 16.1 ? <B k={pop(t, 14.4)} frame="#ffd36a" lines={[{ t: "THE COUNT", s: 120, c: "#ffd36a" }, { t: "CHANGED", s: 132, c: "#f5f7fa" }]} /> : null}
  {t >= 16.1 && t < 19.3 ? <B k={pop(t, 16.25)} frame="#9b7ede" lines={[{ t: "FIRST COUNT", s: 104, c: "#c9b8ff" }, { t: "19 MISSING", s: 132, c: "#f5f7fa" }]} /> : null}
  {t >= 19.3 && t < 20.6 ? <B k={pop(t, 19.45)} frame="#e74c3c" lines={[{ t: "RECOUNTED", s: 112, c: "#ff9a8a" }, { t: "25", s: 190, c: "#ffd36a" }]} /> : null}
  {t >= 20.6 ? <B k={pop(t, 20.7)} frame="#e74c3c" lines={[{ t: "14 GIRLS", s: 124, c: "#ffd36a" }, { t: "11 BOYS", s: 124, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(22.47, 32.63)} impacts={[[22.6, 0.1], [24.7, 0.09], [28.8, 0.09]]} /><Lights warm="#ffe2d8" />
  <Floor kind="tile" a="#342c38" b="#28222c" unit={2.6} w={58} d={48} /><School dark />
  <Glow p={[0, 1.6, -3.2]} r={0.85} color="#ffb84d" o={0.8} />
  <Box p={[0, 0.9, -3.2]} s={[0.35, 1.1, 0.35]} color="#f5f0e0" line={1} />
  <Person p={[-2.45, 0, -0.9]} h={4.4} look={teacher} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.5 }} />
  <Person p={[-2.45, 0, -0.9]} h={4.4} look={officer} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.5 }} />
  {t < 24.6 ? <B k={pop(t, 22.6)} frame="#c9a227" lines={[{ t: "TEACHER SEUN", s: 112, c: "#ffd36a" }, { t: "ABRAHAM KILLED", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 24.6 && t < 28.6 ? <B k={pop(t, 24.7)} frame="#e74c3c" lines={[{ t: "NO CLAIM", s: 128, c: "#ff9a8a" }, { t: "ATTACKERS UNKNOWN", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 28.6 ? <B k={pop(t, 28.75)} frame="#2ecc71" lines={[{ t: "SEARCH UNDER WAY", s: 92, c: "#8affc1" }, { t: "FAMILIES WAIT", s: 112, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(32.63, 38.94)} impacts={[[32.8, 0.1], [35.9, 0.1]]} /><Lights warm="#e8e2ff" />
  <Floor kind="tile" a="#2c2838" b="#211e2c" unit={2.6} w={58} d={48} /><School dark />
  <Person p={[-2.35, 0, -0.9]} h={4.4} look={parent} f={f} pose={{ mood: "gulp", arms: "chest", lookX: 0.5 }} />
  <Person p={[-2.35, 0, -0.9]} h={4.4} look={officer} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
  {t < 35.8 ? <B k={pop(t, 32.8)} frame="#9b7ede" lines={[{ t: "SCHOOL ABDUCTIONS", s: 88, c: "#c9b8ff" }, { t: "COMMON IN NIGERIA", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 35.8 ? <B k={pop(t, 35.9)} frame="#e74c3c" lines={[{ t: "PRESSURE GOVERNMENT", s: 76, c: "#ff9a8a" }, { t: "DEMAND RANSOMS", s: 96, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(38.94, 44.88)} impacts={[[39.1, 0.1], [42.2, 0.1], [43.7, 0.09]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#2c3444" b="#222836" unit={2.6} w={60} d={52} /><School dark /><Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
  <Glow p={[0, 1.6, -3.2]} r={0.8} color="#ffb84d" o={0.7} />
  <Person p={[-2.35, 0, -0.9]} h={4.4} look={parent} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[-2.35, 0, -0.9]} h={4.4} look={officer} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.4 }} />
  {t < 42.1 ? <B k={pop(t, 39.1)} frame="#e74c3c" lines={[{ t: "40+ IN BORNO", s: 120, c: "#ff9a8a" }, { t: "SINCE MAY", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 42.1 && t < 43.55 ? <B k={pop(t, 42.25)} frame="#c9a227" lines={[{ t: "STILL IN", s: 112, c: "#ffd36a" }, { t: "CAPTIVITY", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 43.55 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 43.65), pop(t, 43.65), 1]}><Sign p={[0, 0, 0]} s={[12.6, 2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 6.32, 14.27, 22.47, 32.63, 38.94, 44.88];
export const FbV99: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#2e2a20">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#2e2a20" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1a2030" trans="zoom">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#201a26">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1c1a2c">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#1a2030" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,200,140,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
