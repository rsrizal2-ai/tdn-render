// TDN #84 — "62 Dead — China Quake While They Slept"
// SHORT 16:00, premake 15 Dec 2026. SOBER: no graphic imagery, no victims, no comedy.
// Reuters + USA TODAY + AP + CNN, 14 Dec 2026; toll always at least 62. Freshness rechecked 15 Dec.
// 720x1280 30fps, 2149 frames.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor } from "../style/props";
import { Cam, Key } from "../style/extra";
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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.32) contrast(1.07) brightness(1.02)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
      <ThreeCanvas width={720} height={1280} camera={{ fov: 60, position: [0, 2, 8], near: 0.1, far: 200 }} gl={{ antialias: true }}>
        <color attach="background" args={[bg]} />{children({ t, f })}
      </ThreeCanvas>
      {!first && trans === "flash" ? <AbsoluteFill style={{ background: "#fff", opacity: 1 - clamp(f / 7) }} /> : null}
    </AbsoluteFill>
  );
};
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#120a1a", frame = "#e23b3b" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#eaf7ff"; c.font = `900 ${s}px Inter, Arial`; const tw = c.measureText(l.t).width; const fs = tw > W - 56 ? Math.floor(s * (W - 56) / tw) : s; c.font = `900 ${fs}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ t, at, until, frame, lines }: { t: number; at: number; until: number; frame: string; lines: { t: string; s?: number; c?: string }[] }) => {
  const k = at <= 0 ? 1 : seg(t, at, at + 0.55, Easing.out(Easing.back(1.7)));
  return k > 0.02 && t < until ? <group position={[0, 12.4, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} frame={frame} lines={lines} /></group> : null;
};
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.9, 11.4], look: [0, 5.0, -6], fov: 60 }, { t: b, pos: [0, 4.7, 10.3], look: [0, 5.0, -6], fov: 58 }];

const rescuer: Look = { skin: "#c98a5e", body: "#e86a17", outfit: "shirt", shirt: "#e86a17", hair: "short", hairColor: "#100a06", shoe: "#111111" };
const rescuer2: Look = { skin: "#f0c8a8", body: "#d9530f", outfit: "shirt", shirt: "#d9530f", hair: "short", hairColor: "#2a1a0a", shoe: "#111111" };
const official: Look = { skin: "#f0c8a8", body: "#26324a", outfit: "shirt", shirt: "#26324a", hair: "short", hairColor: "#111111", shoe: "#111111" };

const House = ({ x, z = -10.5, s = 1, c = "#6a5a4a" }: { x: number; z?: number; s?: number; c?: string }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Box p={[0, 1.6, 0]} s={[3.0, 3.2, 2.0]} color={c} line={1} />
    <Box p={[-0.85, 3.65, 0]} s={[2.1, 0.28, 2.4]} color="#3a3f52" line={1} rot={[0, 0, 0.55]} />
    <Box p={[0.85, 3.65, 0]} s={[2.1, 0.28, 2.4]} color="#3a3f52" line={1} rot={[0, 0, -0.55]} />
    <Box p={[0, 4.25, 0]} s={[0.7, 0.22, 2.5]} color="#e8f2ff" line={0} />
    <Box p={[-0.75, 1.9, 1.05]} s={[0.75, 0.9, 0.1]} color="#ffd36a" line={1} />
    <Box p={[0.75, 1.3, 1.05]} s={[0.8, 2.2, 0.1]} color="#2c2430" line={1} />
  </group>
);
const Tent = ({ x, z = -8.6 }: { x: number; z?: number }) => (
  <group position={[x, 0, z]}>
    <Box p={[-1.0, 1.25, 0]} s={[2.6, 0.22, 2.6]} color="#2e6a8a" line={1} rot={[0, 0, 0.72]} />
    <Box p={[1.0, 1.25, 0]} s={[2.6, 0.22, 2.6]} color="#245a76" line={1} rot={[0, 0, -0.72]} />
    <Box p={[0, 0.9, 1.32]} s={[1.0, 1.8, 0.1]} color="#16303e" line={1} />
  </group>
);
const Lamp = ({ x }: { x: number }) => (<group position={[x, 0, -7.6]}>
  <Cyl p={[0, 2.6, 0]} rt={0.1} h={5.2} color="#555c6e" line={0} />
  <Ball p={[0, 5.4, 0]} r={0.42} color="#fff0b8" />
</group>);
const Snow = ({ t }: { t: number }) => (<>{Array.from({ length: 42 }, (_, i) => {
  const x = -9 + ((i * 1.73) % 18), y = 11 - ((t * 1.1 + i * 0.83) % 11);
  return <Ball key={i} p={[x, y, -6 - (i % 5)]} r={0.09} color="#ffffff" />;
})}</>);
const Village = ({ t, snow = false, tents = false }: { t: number; snow?: boolean; tents?: boolean }) => (<>
  <Lights warm="#cfe0ff" />
  <Box p={[0, 8, -16]} s={[38, 17, 0.4]} color="#131c33" line={0} />
  <Ball p={[7.6, 13.6, -14.5]} r={1.15} color="#f2ecd8" />
  {Array.from({ length: 26 }, (_, i) => <Ball key={i} p={[-13 + ((i * 2.31) % 26), 10.5 + ((i * 1.37) % 5.5), -14.8]} r={0.08} color="#dfeaff" />)}
  <Ball p={[-10, 2.2, -14]} r={6} color="#1d2a47" s={[1.4, 0.55, 0.4]} />
  <Ball p={[10, 2.6, -14]} r={6.5} color="#18233d" s={[1.4, 0.6, 0.4]} />
  <House x={-7.4} c="#5d5044" /><House x={-3.7} z={-11.4} s={0.9} c="#6a5a4a" />
  <House x={0.2} z={-11.8} s={0.85} c="#55483e" /><House x={4.0} z={-11.2} s={0.92} c="#66584a" /><House x={7.6} c="#5d5044" />
  <Lamp x={-5.6} /><Lamp x={5.6} />
  {tents ? <><Tent x={-4.6} /><Tent x={4.8} /></> : null}
  <Floor kind="tile" a="#c9d8ea" b="#b4c6dc" unit={2.6} w={60} d={48} />
  {snow ? <Snow t={t} /> : null}
</>);
const Gauge = ({ x }: { x: number }) => (<group position={[x, 0, -6.4]}>
  <Box p={[0, 2.6, 0]} s={[3.4, 5.2, 0.35]} color="#e8eef7" line={1} />
  {[4.6, 3.8, 3.0, 2.2, 1.4].map((y, i) => <Box key={y} p={[0, y, 0.25]} s={[2.4 - i * 0.25, 0.16, 0.1]} color={i < 2 ? "#c23b3b" : "#35506e"} line={0} />)}
</group>);

const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 5.92)} /><Village t={t} />
  <Person p={[-2.6, 0, -4.4]} h={5.1} look={rescuer} f={f} pose={{ mood: "worry", arms: "chest", hunch: 0.3 }} />
  <Person p={[2.6, 0, -4.6]} h={4.9} look={official} f={f} pose={{ mood: "worry", arms: "down", hunch: 0.35 }} />
  <B t={t} at={0} until={5.85} frame="#c23b3b" lines={[{ t: "62 DEAD", s: 150, c: "#ffffff" }, { t: "CHINA QUAKE", s: 104, c: "#ff9a9a" }, { t: "WHILE THEY SLEPT", s: 66, c: "#cfe0ff" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(5.92, 14.44)} /><Village t={t} />
  <Sign p={[3.4, 4.4, -7.2]} s={[3.6, 1.5]} text="05:13" bg="#131c33" fg="#ffd36a" size={150} frame="#ffd36a" />
  <Person p={[-2.4, 0, -4.4]} h={5.2} look={official} f={f} pose={{ mood: "deadpan", arms: "point", lookX: 0.6 }} />
  <B t={t} at={6.02} until={10.2} frame="#38b6d9" lines={[{ t: "HUINING, GANSU", s: 92, c: "#ffffff" }, { t: "5:13 MONDAY MORNING", s: 66, c: "#8ae8ff" }]} />
  <B t={t} at={10.3} until={14.37} frame="#ffd36a" lines={[{ t: "NEAR THE NINGXIA BORDER", s: 60, c: "#ffffff" }, { t: "JUST 10 KM DEEP", s: 96, c: "#ffd36a" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(14.44, 19.95)} /><Village t={t} /><Gauge x={3.6} />
  <Person p={[-2.6, 0, -4.4]} h={5.2} look={official} f={f} pose={{ mood: "deadpan", arms: "point", lookX: 0.7 }} />
  <B t={t} at={14.54} until={17.05} frame="#c23b3b" lines={[{ t: "CHINA MEASURED", s: 78, c: "#ffffff" }, { t: "MAGNITUDE 5.8", s: 104, c: "#ff9a9a" }]} />
  <B t={t} at={17.15} until={19.88} frame="#38b6d9" lines={[{ t: "U.S. GEOLOGICAL SURVEY", s: 60, c: "#ffffff" }, { t: "MAGNITUDE 5.4", s: 104, c: "#8ae8ff" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(19.95, 26.26)} /><Village t={t} />
  <Person p={[-2.8, 0, -4.4]} h={5.0} look={rescuer} f={f} pose={{ mood: "worry", arms: "down", hunch: 0.4 }} />
  <Person p={[2.8, 0, -4.6]} h={4.9} look={official} f={f} pose={{ mood: "worry", arms: "chest", hunch: 0.3 }} />
  <B t={t} at={20.05} until={23.2} frame="#c23b3b" lines={[{ t: "60 IN GANSU", s: 104, c: "#ffffff" }, { t: "2 IN NINGXIA", s: 92, c: "#ff9a9a" }]} />
  <B t={t} at={23.3} until={26.19} frame="#ffd36a" lines={[{ t: "MORE THAN 120", s: 96, c: "#ffd36a" }, { t: "INJURED", s: 110, c: "#ffffff" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(26.26, 31.23)} /><Village t={t} />
  <Sign p={[3.4, 4.4, -7.2]} s={[3.6, 1.5]} text="05:13" bg="#131c33" fg="#ffd36a" size={150} frame="#ffd36a" />
  <Person p={[-2.4, 0, -4.4]} h={5.2} look={official} f={f} pose={{ mood: "worry", arms: "chest", hunch: 0.35 }} />
  <B t={t} at={26.36} until={31.16} frame="#38b6d9" lines={[{ t: "MOST WERE STILL ASLEEP", s: 62, c: "#ffffff" }, { t: "NO TIME TO SEEK SAFETY", s: 62, c: "#8ae8ff" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(31.23, 38.32)} /><Village t={t} tents />
  <Person p={[0, 0, -4.2]} h={5.1} look={rescuer} f={f} pose={{ mood: "worry", arms: "point" }} />
  <B t={t} at={31.33} until={34.9} frame="#c23b3b" lines={[{ t: "6,300+ HOUSES", s: 100, c: "#ffffff" }, { t: "DAMAGED OR DESTROYED", s: 66, c: "#ff9a9a" }]} />
  <B t={t} at={35.0} until={38.25} frame="#38b6d9" lines={[{ t: "7,500+ PEOPLE", s: 96, c: "#8ae8ff" }, { t: "RESETTLED", s: 110, c: "#ffffff" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(38.32, 46.99)} /><Village t={t} snow tents />
  <Person p={[-2.8, 0, -4.4]} h={5.1} look={rescuer} f={f} pose={{ mood: "worry", arms: "hold", hunch: 0.25 }} />
  <Person p={[2.8, 0, -4.6]} h={4.9} look={rescuer2} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
  <B t={t} at={38.42} until={42.6} frame="#38b6d9" lines={[{ t: "RESCUE THROUGH SNOW", s: 72, c: "#ffffff" }, { t: "ICE AND FREEZING COLD", s: 66, c: "#8ae8ff" }]} />
  <B t={t} at={42.7} until={46.92} frame="#ffd36a" lines={[{ t: "LOWS: -15 TO -7 C", s: 92, c: "#ffd36a" }, { t: "FORECAST", s: 84, c: "#ffffff" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(46.99, 52.73)} /><Village t={t} tents />
  <Person p={[-2.6, 0, -4.4]} h={5.1} look={rescuer} f={f} pose={{ mood: "deadpan", arms: "chest" }} />
  <Person p={[2.6, 0, -4.6]} h={4.9} look={rescuer2} f={f} pose={{ mood: "worry", arms: "down", hunch: 0.25 }} />
  <B t={t} at={47.09} until={52.66} frame="#38b6d9" lines={[{ t: "BY MONDAY NIGHT", s: 84, c: "#ffffff" }, { t: "RESCUE LARGELY CONCLUDED", s: 58, c: "#8ae8ff" }, { t: "AFTER TWO ROUNDS", s: 60, c: "#ffffff" }]} />
</>);
const S9 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(52.73, 57.78)} /><Village t={t} tents />
  <Person p={[0, 0, -4.2]} h={5.3} look={official} f={f} pose={{ mood: "deadpan", arms: "point" }} />
  <B t={t} at={52.83} until={57.71} frame="#ffd36a" lines={[{ t: "XI IN MIAMI FOR THE G20", s: 62, c: "#ffffff" }, { t: "ALL-OUT RESCUE ORDERED", s: 66, c: "#ffd36a" }]} />
</>);
const S10 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(57.78, 64.36)} /><Village t={t} tents />
  <Box p={[3.6, 1.4, -6.6]} s={[2.6, 2.8, 1.8]} color="#2e6a8a" line={1} />
  <Sign p={[3.6, 2.0, -5.6]} s={[2.2, 1.0]} text="AID" bg="#e8eef7" fg="#16303e" size={140} frame="#2e6a8a" />
  <Person p={[-2.4, 0, -4.4]} h={5.2} look={rescuer} f={f} pose={{ mood: "deadpan", arms: "hold" }} />
  <B t={t} at={57.88} until={61.0} frame="#c23b3b" lines={[{ t: "LEVEL II RESPONSE", s: 84, c: "#ffffff" }, { t: "THE SECOND-HIGHEST", s: 66, c: "#ff9a9a" }]} />
  <B t={t} at={61.1} until={64.29} frame="#38b6d9" lines={[{ t: "TENS OF MILLIONS", s: 84, c: "#8ae8ff" }, { t: "IN RELIEF FUNDS", s: 84, c: "#ffffff" }]} />
</>);
const S11 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 70.9, 71.35, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(64.36, 71.633)} /><Village t={t} snow tents />
    <Person p={[-2.6, 0, -4.4]} h={5.1} look={rescuer} f={f} pose={{ mood: "worry", arms: "chest", hunch: 0.25 }} />
    <Person p={[2.6, 0, -4.6]} h={4.9} look={official} f={f} pose={{ mood: "worry", arms: "down", hunch: 0.3 }} />
    <B t={t} at={64.46} until={70.8} frame="#ffd36a" lines={[{ t: "THE DANGER IS NOT OVER", s: 64, c: "#ffd36a" }, { t: "M4-5 AFTERSHOCKS", s: 88, c: "#ffffff" }, { t: "COULD FOLLOW", s: 72, c: "#ff9a9a" }]} />
    {brandK > 0.02 ? <group position={[0, 8.6, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#131c33" fg="#ffd36a" size={130} frame="#c23b3b" /></group> : null}
  </>);
};
const CUTS = [0, 5.92, 14.44, 19.95, 26.26, 31.23, 38.32, 46.99, 52.73, 57.78, 64.36, 71.633];
export const TdnV84: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#131c33">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#131c33">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#131c33">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#131c33">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#131c33">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#131c33">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#131c33">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#131c33">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#131c33">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#131c33">{(c) => <S10 {...c} />}</Scene>
      <Scene start={CUTS[10]} end={CUTS[11]} bg="#131c33">{(c) => <S11 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(120,160,255,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
