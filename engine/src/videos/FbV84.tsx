// FB REEL #84 — "12,840 Cases. Half Are Dead."
// FB 08:00 slot, premake 10 Dec 2026. DRC Ebola (Bundibugyo strain):
// 12,840 cases, 6,384 deaths, 49.7% fatality, 82 new + 52 deaths in 24h,
// 970 in hospital/isolation across 8 provinces, >3,600 discharged, no
// internationally approved vaccine/treatment, fighting in east blocks aid.
// Verified 10 Dec 2026: Demócrata (INSP bulletin 9 Dec) + Health Policy
// Watch 9 Dec. Somber framing, no comedy. Hook-first, payoff middle.
// 9:16 720x1280 30fps, 1263 frames (41.99 s). Production only.
// CUTS=[0,10.31,19.39,25.43,32.63,36.33,41.99]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Ball, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key, Stars, Barrier } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const medic: Look = { skin: "#8a5a3a", body: "#f2c230", outfit: "shirt", shirt: "#f7d54a", hair: "short", hairColor: "#14100c", shoe: "#f5f7fa" };
const medic2: Look = { skin: "#6e452a", body: "#e8eef4", outfit: "shirt", shirt: "#ffffff", hair: "bob", hairColor: "#14100c", shoe: "#2a3a4a" };
const official: Look = { skin: "#7a4e2e", body: "#24344e", outfit: "shirt", shirt: "#34486a", hair: "short", hairColor: "#14100c", shoe: "#0c0c12" };
const patient: Look = { skin: "#9a6a44", body: "#7a8a9a", outfit: "shirt", shirt: "#a8bcc8", hair: "short", hairColor: "#14100c", shoe: "#0c0c12" };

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
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#140c10" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));

const Ward = () => (<>
  <Box p={[0, 2.2, -9.5]} s={[30, 4.4, 0.6]} color="#dfe8ee" line={1} />
  <Box p={[0, 4.55, -9.5]} s={[30, 0.3, 0.7]} color="#c8402e" line={0} />
  <Box p={[0, 0.06, -4.5]} s={[30, 0.12, 0.5]} color="#8aa4b4" line={0} />
  {[-8, -4, 0, 4, 8].map((x) => <group key={x}><Box p={[x, 2.9, -9.1]} s={[0.28, 1.5, 0.15]} color="#c8402e" line={0} /><Box p={[x, 2.9, -9.05]} s={[1.0, 0.28, 0.15]} color="#c8402e" line={0} /></group>)}
</>);
const Bed = ({ x, z = -5.6 }: { x: number; z?: number }) => (<group position={[x, 0, z]}>
  <Box p={[0, 0.75, 0]} s={[3.4, 0.35, 1.5]} color="#f5f7fa" line={1} />
  <Box p={[0, 0.35, 0]} s={[3.2, 0.5, 1.3]} color="#8aa4b4" line={1} />
  <Box p={[-1.25, 1.05, 0]} s={[0.8, 0.3, 1.1]} color="#ffffff" line={1} />
  <Box p={[0.45, 0.98, 0]} s={[2.3, 0.18, 1.35]} color="#3a7ca8" line={0} />
</group>);
const Virus = ({ t, x, y, r = 0.85 }: { t: number; x: number; y: number; r?: number }) => {
  const bob = Math.sin(t * 1.6 + x) * 0.18;
  return (<group position={[x, y + bob, -4.6]}>
    <Ball p={[0, 0, 0]} r={r} color="#c8402e" />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i / 8) * Math.PI * 2 + t * 0.25; return <Ball key={i} p={[Math.cos(a) * r * 1.25, Math.sin(a) * r * 1.25, 0]} r={r * 0.28} color="#e86a4a" />; })}
  </group>);
};
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 10.31)} impacts={[[0.15, 0.12], [2.15, 0.11], [4.65, 0.09], [7.2, 0.08]]} /><Lights warm="#f4e8dc" />
  <Floor kind="tile" a="#cfdbe2" b="#b4c6d2" unit={2.6} w={58} d={48} /><Ward /><Bed x={-4.4} /><Bed x={4.4} />
  <Virus t={t} x={0} y={6.6} r={0.95} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={medic} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={medic2} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.5 }} />
  {t < 2.1 ? <B k={pop(t, 0.1)} frame="#c8402e" lines={[{ t: "12,840 CASES", s: 128, c: "#ffd36a" }, { t: "CONGO EBOLA", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 2.1 && t < 4.6 ? <B k={pop(t, 2.15)} frame="#c8402e" lines={[{ t: "HALF", s: 150, c: "#ff8a7a" }, { t: "ARE DEAD", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 4.6 && t < 7.15 ? <B k={pop(t, 4.65)} frame="#ffd36a" lines={[{ t: "6,384 PEOPLE", s: 116, c: "#ffd36a" }, { t: "KILLED", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 7.15 ? <B k={pop(t, 7.2)} frame="#8ac8e8" lines={[{ t: "REPORTED", s: 104, c: "#a8d8f0" }, { t: "DECEMBER 9", s: 120, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(10.31, 19.39)} impacts={[[10.45, 0.09], [11.6, 0.1], [14.4, 0.11], [17.25, 0.11]]} /><Lights warm="#f4e8dc" />
  <Floor kind="tile" a="#c8d6de" b="#aec2ce" unit={2.6} w={58} d={48} /><Ward /><Bed x={0} z={-6.2} />
  <Virus t={t} x={-4.6} y={6.2} r={0.7} /><Virus t={t} x={4.6} y={6.8} r={0.6} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={official} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={medic} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.5 }} />
  {t < 11.55 ? <B k={pop(t, 10.45)} frame="#8ac8e8" lines={[{ t: "IN JUST", s: 104, c: "#a8d8f0" }, { t: "24 HOURS", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 11.55 && t < 14.35 ? <B k={pop(t, 11.6)} frame="#c8402e" lines={[{ t: "82 NEW CASES", s: 112, c: "#ffd36a" }, { t: "52 MORE DEATHS", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 14.35 && t < 17.2 ? <B k={pop(t, 14.4)} frame="#c8402e" lines={[{ t: "49.7%", s: 170, c: "#ff8a7a" }, { t: "FATALITY RATE", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 17.2 ? <B k={pop(t, 17.25)} frame="#ffd36a" lines={[{ t: "NEARLY 1 IN 2", s: 116, c: "#ffd36a" }, { t: "PATIENTS DIES", s: 104, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(19.39, 25.43)} impacts={[[19.55, 0.1], [20.85, 0.11], [22.85, 0.12]]} /><Lights warm="#ffe4c4" />
  <Floor kind="tile" a="#d2dce0" b="#b8c8cc" unit={2.6} w={58} d={48} /><Ward />
  <Glow p={[0, 6.6, -5]} r={1.4} color="#ff6a4a" o={0.75} /><Virus t={t} x={0} y={6.6} r={1.05} />
  <Cyl p={[-4.4, 1.1, -4.2]} rt={0.55} h={2.2} color="#a8bcc8" /><Box p={[-4.4, 2.45, -4.2]} s={[1.3, 0.22, 0.22]} color="#c8402e" line={0} rot={[0, 0, 0.7]} /><Box p={[-4.4, 2.45, -4.2]} s={[1.3, 0.22, 0.22]} color="#c8402e" line={0} rot={[0, 0, -0.7]} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={medic} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={medic2} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  {t < 20.8 ? <B k={pop(t, 19.55)} frame="#ffd36a" lines={[{ t: "THE PAYOFF", s: 120, c: "#ffd36a" }, { t: "NO CURE YET", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 20.8 && t < 22.8 ? <B k={pop(t, 20.85)} frame="#c8402e" lines={[{ t: "BUNDIBUGYO", s: 124, c: "#ff8a7a" }, { t: "STRAIN", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 22.8 ? <B k={pop(t, 22.85)} frame="#c8402e" lines={[{ t: "NO APPROVED", s: 112, c: "#ffd36a" }, { t: "VACCINE / TREATMENT", s: 82, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(25.43, 32.63)} impacts={[[25.55, 0.1], [28.55, 0.09], [29.9, 0.09]]} /><Lights warm="#eaf4ff" />
  <Floor kind="tile" a="#cfdbe2" b="#b4c6d2" unit={2.6} w={58} d={48} /><Ward /><Bed x={-4.4} /><Bed x={4.4} /><Bed x={0} z={-7.2} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={medic2} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={patient} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.5 }} />
  {t < 28.5 ? <B k={pop(t, 25.55)} frame="#8ac8e8" lines={[{ t: "970 IN HOSPITAL", s: 104, c: "#a8d8f0" }, { t: "OR ISOLATION", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 28.5 && t < 29.85 ? <B k={pop(t, 28.55)} frame="#ffd36a" lines={[{ t: "ACROSS", s: 104, c: "#ffd36a" }, { t: "8 PROVINCES", s: 124, c: "#f5f7fa" }]} /> : null}
  {t >= 29.85 ? <B k={pop(t, 29.9)} frame="#7ac88a" lines={[{ t: "3,600+", s: 150, c: "#a8e8b4" }, { t: "DISCHARGED", s: 120, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(32.63, 36.33)} impacts={[[32.75, 0.11], [34.1, 0.1]]} /><Lights warm="#f0dcc8" />
  <Floor kind="tile" a="#c4b8a4" b="#a89a84" unit={2.6} w={58} d={48} /><Ward />
  <Barrier p={[0, 0, -5.2]} w={7.5} /><Barrier p={[-4.6, 0, -3.8]} w={3.4} /><Barrier p={[4.6, 0, -3.8]} w={3.4} />
  <Box p={[0, 1.9, -6.8]} s={[4.6, 2.2, 1.6]} color="#f5f7fa" line={1} /><Box p={[0, 1.9, -5.95]} s={[0.35, 1.5, 0.12]} color="#c8402e" line={0} /><Box p={[0, 1.9, -5.9]} s={[1.1, 0.35, 0.12]} color="#c8402e" line={0} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={medic} f={f} pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={medic2} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  {t < 34.05 ? <B k={pop(t, 32.75)} frame="#c8402e" lines={[{ t: "FIGHTING IN", s: 112, c: "#ff8a7a" }, { t: "THE EAST", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 34.05 ? <B k={pop(t, 34.1)} frame="#ffd36a" lines={[{ t: "AID BLOCKED", s: 120, c: "#ffd36a" }, { t: "STAFF FLEEING", s: 112, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(36.33, 41.99)} impacts={[[36.45, 0.1], [38.15, 0.11], [40.65, 0.08]]} /><Lights warm="#e8d8c8" />
  <Floor kind="tile" a="#c8d2da" b="#acbcc6" unit={2.6} w={60} d={52} /><Ward /><Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
  <Virus t={t} x={0} y={6.8} r={0.8} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={official} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={medic} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.4 }} />
  {t < 38.1 ? <B k={pop(t, 36.45)} frame="#ffd36a" lines={[{ t: "OFFICIALS WARN", s: 104, c: "#ffd36a" }, { t: "IT COULD SURPASS", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 38.1 && t < 40.55 ? <B k={pop(t, 38.15)} frame="#c8402e" lines={[{ t: "WEST AFRICA", s: 120, c: "#ff8a7a" }, { t: "2014 OUTBREAK", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 40.55 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 40.65), pop(t, 40.65), 1]}><Sign p={[0, 0, 0]} s={[12.6, 2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 10.31, 19.39, 25.43, 32.63, 36.33, 41.99];
export const FbV84: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1c1418">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#181216" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#201216" trans="zoom">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#121a20">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1e1810" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#16141e" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(240,180,160,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
