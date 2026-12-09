// FB REEL #82 — "99 Floors. Hit Overnight."
// FB 04:00 slot, premake 10 Dec 2026. Kingdom Tower (99 floors, 302.3 m)
// Riyadh struck by a projectile early Wed 9 Dec, 13 injured (7 Saudi +
// 6 foreign residents); Saudi Civil Defense blamed Yemen's Houthis, type
// of projectile still being determined; Houthi spokesman warned people
// to evacuate hours earlier; Houthis claimed it as retaliation; owner
// Prince Alwaleed bin Talal ordered major repairs to begin next day.
// Verified 10 Dec 2026: CNN + WSJ + Reuters (>=2 independent).
// Hook-first, payoff middle. 9:16 720x1280 30fps, 1280 frames (42.57 s).
// CUTS=[0,8.65,15.2,21.12,31.72,38.44,42.57]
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

const resident: Look = { skin: "#c98f5f", body: "#1a5ac8", outfit: "shirt", shirt: "#2a7ae8", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const official: Look = { skin: "#e8b98d", body: "#14663c", outfit: "shirt", shirt: "#1a8a4c", hair: "short", hairColor: "#2a1a12", shoe: "#0c0c12" };
const worker: Look = { skin: "#a8764a", body: "#e8761a", outfit: "shirt", shirt: "#f59a2a", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const prince: Look = { skin: "#d9a06a", body: "#f5f7fa", outfit: "shirt", shirt: "#ffffff", hair: "short", hairColor: "#3a2a1a", shoe: "#0c0c12" };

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
const B = ({ k, frame, lines, y = 11.15 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));

const Tower = ({ damaged = false }: { damaged?: boolean }) => (<>
  {/* skyline */}
  {[-11,-8.5,8.5,11].map((x,i)=><Box key={x} p={[x,2.2+(i%2)*1.2,-11]} s={[2.2,4.4+(i%2)*2.4,0.8]} color="#16233c" line={1} />)}
  {[-11,-8.5,8.5,11].map((x,i)=><Box key={'w'+x} p={[x,3.4+(i%2)*1.2,-10.5]} s={[1.4,0.5,0.2]} color="#ffd36a" line={0} />)}
  {/* Kingdom Tower: two pillars + inverted arch + skybridge */}
  <Box p={[-2.6,4.1,-9]} s={[2.4,8.2,1.2]} color="#2a4a7a" line={1} />
  <Box p={[2.6,4.1,-9]} s={[2.4,8.2,1.2]} color="#2a4a7a" line={1} />
  <Box p={[0,7.9,-9]} s={[7.6,1.0,1.3]} color="#3a6aaa" line={1} />
  <Box p={[0,7.0,-9]} s={[3.2,0.85,1.25]} color="#1c3358" line={1} />
  <Box p={[0,0.8,-9]} s={[8.4,1.6,1.4]} color="#223c66" line={1} />
  {/* lit windows */}
  {[1.8,3.2,4.6,6.0].map((y)=><Box key={'l'+y} p={[-2.6,y,-8.3]} s={[1.5,0.45,0.15]} color="#ffd36a" line={0} />)}
  {[2.5,3.9,5.3].map((y)=><Box key={'r'+y} p={[2.6,y,-8.3]} s={[1.5,0.45,0.15]} color="#ffe9a8" line={0} />)}
  <Box p={[0,7.9,-8.3]} s={[6.6,0.5,0.15]} color="#a8d8f0" line={0} />
  {damaged ? <><Glow p={[2.6,6.5,-7.8]} r={1.5} color="#ff7a3c" o={0.85} /><Box p={[2.6,6.5,-8.25]} s={[1.7,1.1,0.18]} color="#3a2418" line={0} /></> : null}
</>);
const Streak = ({ t, t0 }: { t: number; t0: number }) => {
  const k = clamp((t - t0) / 1.1); if (k <= 0 || k >= 1) return null;
  const x = lerp(-11, 2.6, k), y = lerp(12.5, 6.7, k * k);
  return <><Glow p={[x, y, -7.6]} r={0.55} color="#ffb36a" o={0.95} /><Box p={[x - 1.1, y + 0.55, -7.7]} s={[2.2, 0.22, 0.22]} color="#ffd36a" line={0} /></>;
};
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.6, 11.8], look: [0, 5.0, -7], fov: 60 }, { t: b, pos: [0, 4.4, 10.4], look: [0, 5.0, -7], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 8.65)} impacts={[[0.15, 0.12], [3.4, 0.09], [5.6, 0.13], [7.3, 0.1]]} /><Lights warm="#d8e8ff" />
  <Floor kind="tile" a="#2a3550" b="#1e2740" unit={2.6} w={58} d={48} /><Stars p={[0, 12, -13]} s={[30, 9]} t={t} /><Tower damaged={t >= 5.5} /><Streak t={t} t0={4.5} />
  <Person p={[-2.35, 0, -0.9]} h={4.3} look={resident} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.5 }} />
  <Person p={[2.35, 0, -0.9]} h={4.2} look={official} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.6], lookX: -0.5 }} />
  {t < 3.3 ? <B k={pop(t, 0.1)} frame="#e8761a" lines={[{ t: "99 FLOORS", s: 150, c: "#ffd36a" }, { t: "HIT OVERNIGHT", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 3.3 && t < 6.9 ? <B k={pop(t, 3.4)} frame="#e8761a" lines={[{ t: "KINGDOM TOWER", s: 104, c: "#ffd36a" }, { t: "STRUCK IN RIYADH", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 6.9 ? <B k={pop(t, 7.0)} frame="#ff5a6a" lines={[{ t: "13 PEOPLE", s: 136, c: "#ff8a9a" }, { t: "INJURED", s: 136, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(8.65, 15.2)} impacts={[[8.8, 0.09], [11.0, 0.09], [13.4, 0.1]]} /><Lights warm="#d8e8ff" />
  <Floor kind="tile" a="#2a3550" b="#1e2740" unit={2.6} w={58} d={48} /><Stars p={[0, 12, -13]} s={[30, 9]} t={t} /><Tower damaged />
  <Person p={[-2.35, 0, -0.9]} h={4.3} look={official} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.35, 0, -0.9]} h={4.2} look={resident} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.5 }} />
  {t < 10.9 ? <B k={pop(t, 8.8)} frame="#1a8a4c" lines={[{ t: "SAUDI CIVIL DEFENSE", s: 76, c: "#8ae8b0" }, { t: "BLAMED THE HOUTHIS", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 10.9 && t < 13.3 ? <B k={pop(t, 11.0)} frame="#ffd36a" lines={[{ t: "AUTHORITIES STILL", s: 88, c: "#ffd36a" }, { t: "DETERMINING", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 13.3 ? <B k={pop(t, 13.4)} frame="#8ac8e8" lines={[{ t: "WHAT TYPE OF", s: 96, c: "#a8d8f0" }, { t: "PROJECTILE?", s: 120, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(15.2, 21.12)} impacts={[[15.4, 0.09], [17.7, 0.1], [19.5, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#33304a" b="#262338" unit={2.6} w={58} d={48} /><Stars p={[0, 12, -13]} s={[30, 9]} t={t} /><Tower />
  <Person p={[-2.35, 0, -0.9]} h={4.3} look={worker} f={f} pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
  <Person p={[2.35, 0, -0.9]} h={4.2} look={resident} f={f} pose={{ mood: "worry", arms: "head", lookX: -0.5 }} />
  {t < 17.6 ? <B k={pop(t, 15.4)} frame="#ffd36a" lines={[{ t: "HOURS EARLIER", s: 104, c: "#ffd36a" }, { t: "A WARNING", s: 120, c: "#f5f7fa" }]} /> : null}
  {t >= 17.6 && t < 19.4 ? <B k={pop(t, 17.7)} frame="#e8761a" lines={[{ t: "EVACUATE", s: 136, c: "#ffb36a" }, { t: "STAY AWAY", s: 120, c: "#f5f7fa" }]} /> : null}
  {t >= 19.4 ? <B k={pop(t, 19.5)} frame="#ff5a6a" lines={[{ t: "\"LEGITIMATE", s: 104, c: "#ff8a9a" }, { t: "TARGET\"", s: 128, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(21.12, 31.72)} impacts={[[21.3, 0.1], [23.4, 0.1], [26.2, 0.13], [29.7, 0.11]]} /><Lights warm="#d8e8ff" />
  <Floor kind="tile" a="#2a3550" b="#1e2740" unit={2.6} w={58} d={48} /><Stars p={[0, 12, -13]} s={[30, 9]} t={t} /><Tower damaged />
  <Glow p={[2.6, 8.2, -7.4]} r={1.1} color="#ff7a3c" o={0.7} />
  <Person p={[-2.35, 0, -0.9]} h={4.3} look={resident} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.5 }} />
  <Person p={[2.35, 0, -0.9]} h={4.2} look={official} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  {t < 23.3 ? <B k={pop(t, 21.3)} frame="#e8761a" lines={[{ t: "HOUTHIS CLAIMED", s: 96, c: "#ffb36a" }, { t: "THE ATTACK", s: 120, c: "#f5f7fa" }]} /> : null}
  {t >= 23.3 && t < 26.0 ? <B k={pop(t, 23.4)} frame="#ffd36a" lines={[{ t: "RETALIATION FOR", s: 96, c: "#ffd36a" }, { t: "SAUDI STRIKES", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 26.0 && t < 29.5 ? <B k={pop(t, 26.15)} frame="#ff5a6a" lines={[{ t: "7 SAUDI + 6 FOREIGN", s: 84, c: "#ff8a9a" }, { t: "RESIDENTS WOUNDED", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 29.5 ? <B k={pop(t, 29.65)} frame="#8ac8e8" lines={[{ t: "INSIDE RIYADH'S", s: 96, c: "#a8d8f0" }, { t: "TOP LANDMARK", s: 104, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(31.72, 38.44)} impacts={[[31.9, 0.1], [34.3, 0.09], [36.2, 0.1]]} /><Lights warm="#fff2d8" />
  <Floor kind="tile" a="#3a3450" b="#2a263e" unit={2.6} w={58} d={48} /><Tower damaged />
  <Person p={[-2.35, 0, -0.9]} h={4.3} look={prince} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.6], lookX: 0.5 }} />
  <Person p={[2.35, 0, -0.9]} h={4.2} look={worker} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.5 }} />
  {t < 34.2 ? <B k={pop(t, 31.9)} frame="#ffd36a" lines={[{ t: "302 METERS", s: 128, c: "#ffd36a" }, { t: "HOTEL + OFFICES", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 34.2 && t < 36.1 ? <B k={pop(t, 34.3)} frame="#8ac8e8" lines={[{ t: "APARTMENTS", s: 112, c: "#a8d8f0" }, { t: "AND A MALL", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 36.1 ? <B k={pop(t, 36.2)} frame="#ffd36a" lines={[{ t: "OWNER: PRINCE", s: 96, c: "#ffd36a" }, { t: "ALWALEED BIN TALAL", s: 80, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(38.44, 42.57)} impacts={[[38.6, 0.1], [41.1, 0.08]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#3a3450" b="#2a263e" unit={2.6} w={60} d={52} /><Tower damaged />
  <Person p={[-2.35, 0, -0.9]} h={4.3} look={worker} f={f} pose={{ mood: "worry", arms: "up", lookX: 0.4 }} />
  <Person p={[0, 0, -1.8]} h={4.4} look={prince} f={f} pose={{ mood: "gulp", arms: "point", armK: 0.9, armR: [0.9, 0.6], lookX: 0 }} />
  <Person p={[2.35, 0, -0.9]} h={4.2} look={official} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.4 }} />
  {t < 40.9 ? <B k={pop(t, 38.6)} frame="#e8761a" lines={[{ t: "MAJOR REPAIRS", s: 112, c: "#ffb36a" }, { t: "BEGIN NEXT DAY", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 40.9 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 41.05), pop(t, 41.05), 1]}><Sign p={[0, 0, 0]} s={[12.6, 2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 8.65, 15.2, 21.12, 31.72, 38.44, 42.57];
export const FbV82: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0c1424">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0e1828" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#181428">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#101826" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1a1626">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#141426" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(160,200,240,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
