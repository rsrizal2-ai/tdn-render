// TDN #77 — "36 Hours on Gas Canisters"
// SHORT 22:00 slot, premake 13 Dec 2026. YouTube ONLY.
// Alalunga V sank off Rio Grande do Sul, 25 aboard, 10 rescued after
// ~36h on gas canisters+planks, 15 missing. Reuters/Xinhua/MercoPress
// 11-12 Dec 2026, verified 13 Dec. Respectful, no comedy.
// Hook-first, payoff near end. 720x1280 30fps, 1823 frames.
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#06283d", frame = "#38b6d9" }) => (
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

const fisher1: Look = { skin: "#c98a5e", body: "#e8a13a", outfit: "shirt", shirt: "#1d4a6b", hair: "short", hairColor: "#1b1b2a", shoe: "#111111" };
const fisher2: Look = { skin: "#8a5a3a", body: "#2a7ad8", outfit: "shirt", shirt: "#eef2f5", hair: "short", hairColor: "#100a06", shoe: "#111111" };
const fisher3: Look = { skin: "#f0c8a8", body: "#2f9e6e", outfit: "shirt", shirt: "#123a2a", hair: "grey", hairColor: "#888888", shoe: "#111111" };
const navy: Look = { skin: "#c98a5e", body: "#eef2f5", outfit: "shirt", shirt: "#16294d", hair: "short", hairColor: "#1b1b2a", shoe: "#111111" };
const medic: Look = { skin: "#f0c8a8", body: "#ffffff", outfit: "shirt", shirt: "#2a9ad8", hair: "short", hairColor: "#3a2410", shoe: "#ffffff" };

const Sea = ({ t, storm = false, night = false }: { t: number; storm?: boolean; night?: boolean }) => (<>
  <Lights warm={night ? "#bcd4ff" : "#ffe8c8"} />
  <Box p={[0, 7.5, -15]} s={[34, 15, 0.4]} color={night ? "#0d2242" : storm ? "#33506e" : "#7ec8e8"} line={0} />
  <Ball p={[6.8, 10.6, -14]} r={1.0} color={night ? "#eaf2ff" : "#ffd36a"} />
  {[-7, -2.5, 3].map((x, i) => <group key={i} position={[x + Math.sin(t * 0.4 + i) * 0.4, 9.6 + (i % 2) * 0.8, -13.5]}>
    <Ball p={[0, 0, 0]} r={1.1} color={storm ? "#5a708c" : "#ffffff"} s={[1.6, 0.62, 0.7]} />
    <Ball p={[1.2, 0.25, 0]} r={0.85} color={storm ? "#4a607c" : "#f2f8ff"} s={[1.5, 0.6, 0.7]} />
  </group>)}
  <Floor kind="tile" a={night ? "#0d3a5c" : "#14719e"} b={night ? "#0a2e4a" : "#0f5f8a"} unit={2.4} w={60} d={48} />
  {Array.from({ length: 16 }, (_, i) => {
    const x = -13 + (i % 8) * 3.7, z = -3.6 - Math.floor(i / 8) * 4.2;
    const bob = Math.sin(t * (storm ? 3.4 : 2.0) + i * 1.9) * (storm ? 0.34 : 0.16);
    return <Box key={i} p={[x, 0.28 + bob, z]} s={[2.6, 0.5, 0.9]} color={i % 2 ? "#1d8ab8" : "#38b6d9"} line={0} rot={[0, 0, Math.sin(t * 2 + i) * 0.08]} />;
  })}
  {storm ? Array.from({ length: 26 }, (_, i) => (
    <Box key={"r" + i} p={[-12 + (i * 1.03) % 24, 2 + ((i * 2.7 + t * 7) % 8), -6 - (i % 4)]} s={[0.09, 0.85, 0.09]} color="#cfeaff" line={0} rot={[0, 0, 0.35]} />
  )) : null}
</>);

const Raft = ({ t, f, mood = "worry" }: { t: number; f: number; mood?: "worry" | "shock" | "smile" }) => {
  const bob = Math.sin(t * 2.1) * 0.18, tilt = Math.sin(t * 1.7) * 0.045;
  return <group position={[0, bob, -4.0]} rotation={[0, 0, tilt]} scale={[1.18, 1.18, 1.18]}>
    {[-2.9, -1.45, 0, 1.45, 2.9].map((x, i) => <Cyl key={x} p={[x, 0.55, 0]} rt={0.62} h={3.4} color={i % 2 ? "#e23b3b" : "#f2b63a"} line={1} rot={[Math.PI / 2, 0, 0]} />)}
    {[-1.15, 0, 1.15].map((z) => <Box key={z} p={[0, 1.22, z]} s={[7.6, 0.22, 0.95]} color="#a9713d" line={1} />)}
    <Person p={[-2.4, 1.33, -0.2]} h={3.5} look={fisher1} f={f} pose={{ mood, arms: "chest", hunch: 0.55, lookX: 0.4 }} />
    <Person p={[0, 1.33, -0.5]} h={3.7} look={fisher2} f={f} pose={{ mood, arms: mood === "smile" ? "up" : "chest", hunch: 0.45, lookX: 0 }} />
    <Person p={[2.4, 1.33, -0.2]} h={3.4} look={fisher3} f={f} pose={{ mood, arms: "shrug", hunch: 0.6, lookX: -0.4 }} />
  </group>;
};

const Boat = ({ t, f, tilt = 0, sink = 0, crew = true }: { t: number; f: number; tilt?: number; sink?: number; crew?: boolean }) => {
  const bob = Math.sin(t * 1.8) * 0.14;
  return <group position={[0, bob - sink, -5.0]} rotation={[0, 0, tilt]} scale={[1.12, 1.12, 1.12]}>
    <Box p={[0, 1.5, 0]} s={[10.5, 1.7, 3.2]} color="#1d4a6b" line={1} />
    <Box p={[0, 2.45, 0]} s={[10.9, 0.35, 3.5]} color="#e23b3b" line={1} />
    <Box p={[-2.6, 4.0, -0.4]} s={[3.6, 2.9, 2.7]} color="#eef2f5" line={1} />
    <Box p={[-2.6, 4.65, 1.0]} s={[2.8, 0.9, 0.15]} color="#38b6d9" line={1} />
    <Cyl p={[2.8, 5.2, -0.6]} rt={0.14} h={5.4} color="#5a3a22" line={1} />
    <Box p={[3.9, 6.9, -0.6]} s={[2.0, 0.14, 0.14]} color="#5a3a22" line={0} rot={[0, 0, -0.5]} />
    {[-4.4, -3.4, 4.2].map((x) => <Cyl key={x} p={[x, 2.95, 1.2]} rt={0.42} h={0.95} color="#f2b63a" line={1} />)}
    <Sign p={[1.6, 1.55, 1.68]} s={[4.6, 0.85]} text="ALALUNGA V" bg="#0a2a42" fg="#ffd36a" size={120} frame="#ffd36a" />
    {crew ? <>
      <Person p={[0.6, 2.62, 0.7]} h={3.3} look={fisher1} f={f} pose={{ mood: "worry", arms: "point", lookX: 0.7 }} />
      <Person p={[3.6, 2.62, 0.5]} h={3.2} look={fisher2} f={f} pose={{ mood: "shock", arms: "shrug", hunch: 0.4 }} />
    </> : null}
  </group>;
};

const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 6.38)} /><Sea t={t} /><Raft t={t} f={f} />
  <B t={t} at={0} until={3.1} frame="#ffd36a" lines={[{ t: "36 HOURS", s: 128, c: "#ffd36a" }, { t: "ON GAS CANISTERS", s: 84, c: "#eaf7ff" }]} />
  <B t={t} at={3.2} until={6.31} frame="#2fd46a" lines={[{ t: "10 FISHERMEN", s: 100, c: "#8ae8a8" }, { t: "SURVIVED OFF BRAZIL", s: 76, c: "#eaf7ff" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(6.38, 11.19)} /><Sea t={t} night /><Raft t={t} f={f} mood="shock" />
  <B t={t} at={6.48} until={8.9} frame="#ff5a5a" lines={[{ t: "BUT 15 CREWMATES", s: 84, c: "#ff9a9a" }, { t: "ARE STILL MISSING", s: 84, c: "#eaf7ff" }]} />
  <B t={t} at={9.0} until={11.12} frame="#ffd36a" lines={[{ t: "THE FIRST MINUTE", s: 92, c: "#ffd36a" }, { t: "EXPLAINS WHY", s: 92, c: "#eaf7ff" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(11.19, 18.19)} /><Sea t={t} /><Boat t={t} f={f} />
  <B t={t} at={11.29} until={14.4} frame="#38b6d9" lines={[{ t: "TUNA BOAT ALALUNGA V", s: 72, c: "#8ae8ff" }, { t: "25 PEOPLE ABOARD", s: 88, c: "#eaf7ff" }]} />
  <B t={t} at={14.5} until={18.12} frame="#ffd36a" lines={[{ t: "LEFT ITAJAI A MONTH AGO", s: 66, c: "#eaf7ff" }, { t: "HEADING BACK TO UNLOAD", s: 66, c: "#ffd36a" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(18.19, 22.93)} /><Sea t={t} storm /><Boat t={t} f={f} tilt={Math.sin(t * 2.4) * 0.07} />
  <B t={t} at={18.29} until={20.6} frame="#ff5a5a" lines={[{ t: "A STORM HIT OFF", s: 88, c: "#ff9a9a" }, { t: "RIO GRANDE DO SUL", s: 80, c: "#eaf7ff" }]} />
  <B t={t} at={20.7} until={22.86} frame="#ffd36a" lines={[{ t: "ABOUT 70 KM FROM SHORE", s: 66, c: "#ffd36a" }, { t: "ON WEDNESDAY", s: 92, c: "#eaf7ff" }]} />
</>);
const S5 = ({ t, f }: Ctx) => {
  const k = seg(t, 24.9, 26.6);
  return (<><Cam t={t} keys={K(22.93, 30.81)} /><Sea t={t} storm /><Boat t={t} f={f} tilt={k * 0.42} sink={k * 1.5} />
    <B t={t} at={23.03} until={25.6} frame="#38b6d9" lines={[{ t: "SURVIVOR, AGED 26:", s: 84, c: "#8ae8ff" }, { t: "CAPSIZED IN A MINUTE", s: 76, c: "#eaf7ff" }]} />
    <B t={t} at={26.7} until={30.74} frame="#ff5a5a" lines={[{ t: "WOKE, RAN AS SEAWATER", s: 72, c: "#eaf7ff" }, { t: "POURED INTO THE GALLEY", s: 68, c: "#ff9a9a" }]} />
  </>);
};
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(30.81, 35.48)} /><Sea t={t} storm /><Boat t={t} f={f} tilt={0.42} sink={1.7} crew={false} />
  {[-3.2, 0, 3.2].map((x, i) => <group key={x} position={[x, 1.35 + Math.sin(t * 2.6 + i * 2) * 0.22, -2.9]} scale={[1.25, 1.25, 1.25]}>
    <Box p={[0, 0, 0]} s={[1.15, 1.35, 0.4]} color="#ff7a2a" line={1} rot={[0, 0, Math.sin(t * 2 + i) * 0.25]} />
    <Box p={[0, 0.1, 0.24]} s={[0.22, 1.1, 0.08]} color="#eaf7ff" line={0} />
  </group>)}
  <B t={t} at={30.91} until={33.0} frame="#ff7a2a" lines={[{ t: "LIFE JACKETS + LIFEBOATS", s: 64, c: "#ffb27a" }, { t: "WERE ABOARD", s: 92, c: "#eaf7ff" }]} />
  <B t={t} at={33.1} until={35.41} frame="#ff5a5a" lines={[{ t: "THE STORM MADE THEM", s: 76, c: "#eaf7ff" }, { t: "IMPOSSIBLE TO USE", s: 84, c: "#ff9a9a" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(35.48, 40.38)} /><Sea t={t} />
  <Box p={[-3.4, 3.4, -8.5]} s={[5.6, 6.8, 2.6]} color="#dfe8f2" line={1} />
  <Box p={[-3.4, 7.1, -8.5]} s={[6.2, 0.6, 3.0]} color="#16294d" line={1} />
  <Sign p={[-3.4, 5.6, -7.1]} s={[4.8, 1.0]} text="NAVY" bg="#16294d" fg="#ffd36a" size={150} frame="#ffd36a" />
  <Person p={[1.1, 0.55, -4.2]} h={4.4} look={navy} f={f} pose={{ mood: "worry", arms: "point", lookX: 0.8 }} />
  <Person p={[3.9, 0.55, -4.5]} h={4.0} look={fisher1} f={f} pose={{ mood: "shock", arms: "chest", lookX: -0.6, hunch: 0.4 }} />
  <B t={t} at={35.58} until={38.2} frame="#ffd36a" lines={[{ t: "OWNER ALERTED THE NAVY", s: 68, c: "#ffd36a" }, { t: "THURSDAY MORNING", s: 84, c: "#eaf7ff" }]} />
  <B t={t} at={38.3} until={40.31} frame="#ff5a5a" lines={[{ t: "A DAY AFTER CONTACT", s: 76, c: "#eaf7ff" }, { t: "STOPPED", s: 104, c: "#ff9a9a" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(40.38, 45.66)} /><Sea t={t} /><Raft t={t} f={f} mood="smile" />
  <group position={[4.9, 1.1, -4.6]} scale={[0.72, 0.72, 0.72]}><Boat t={t} f={f} crew={false} /></group>
  <B t={t} at={40.48} until={42.8} frame="#2fd46a" lines={[{ t: "THURSDAY AFTERNOON:", s: 76, c: "#8ae8a8" }, { t: "ANOTHER BOAT SPOTTED THEM", s: 60, c: "#eaf7ff" }]} />
  <B t={t} at={42.9} until={45.59} frame="#ffd36a" lines={[{ t: "10 MEN CLINGING TO", s: 84, c: "#ffd36a" }, { t: "THE MAKESHIFT RAFT", s: 80, c: "#eaf7ff" }]} />
</>);
const S9 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(45.66, 50.37)} /><Lights warm="#fff2d8" />
  <Box p={[0, 7.5, -13]} s={[32, 15, 0.4]} color="#dfeef5" line={0} />
  <Floor kind="tile" a="#bcd8e2" b="#a8c8d8" unit={2.4} w={56} d={44} />
  <Sign p={[0, 9.7, -12.4]} s={[3.2, 3.2]} text="+" bg="#ffffff" fg="#e23b3b" size={300} frame="#e23b3b" />
  {[-3.4, 3.4].map((x) => <group key={x} position={[x, 0.5, -4.8]} scale={[1.15, 1.15, 1.15]}>
    <Box p={[0, 1.05, 0]} s={[4.6, 0.5, 2.0]} color="#ffffff" line={1} />
    <Box p={[0, 1.42, 0]} s={[4.6, 0.28, 2.0]} color="#8ae8ff" line={1} />
    <Box p={[-1.9, 1.75, 0]} s={[0.9, 0.45, 1.5]} color="#ffffff" line={1} />
  </group>)}
  <Person p={[0, 0.1, -3.7]} h={4.5} look={medic} f={f} pose={{ mood: "smile", arms: "shrug", lookX: 0 }} />
  <Person p={[-3.4, 2.25, -4.8]} h={3.1} look={fisher1} f={f} pose={{ mood: "worry", arms: "chest", hunch: 0.5 }} />
  <Person p={[3.4, 2.25, -4.8]} h={3.1} look={fisher2} f={f} pose={{ mood: "worry", arms: "chest", hunch: 0.5 }} />
  <B t={t} at={45.76} until={48.3} frame="#38b6d9" lines={[{ t: "HOSPITAL: FRACTURES,", s: 76, c: "#8ae8ff" }, { t: "HYPOTHERMIA + SHOCK", s: 76, c: "#eaf7ff" }]} />
  <B t={t} at={48.4} until={50.3} frame="#2fd46a" lines={[{ t: "OFFICIALS SAID", s: 88, c: "#eaf7ff" }, { t: "THEY WERE STABLE", s: 88, c: "#8ae8a8" }]} />
</>);
const S10 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(50.37, 55.81)} /><Sea t={t} />
  <group position={[-4.3, 0.9, -4.4]} scale={[0.78, 0.78, 0.78]}><Boat t={t} f={f} crew={false} /></group>
  <group position={[3.8 + Math.sin(t * 0.9) * 1.4, 8.3, -10.5]}>
    <Box p={[0, 0, 0]} s={[3.4, 1.5, 1.7]} color="#e8a13a" line={1} />
    <Box p={[-2.6, 0.35, 0]} s={[2.2, 0.5, 0.6]} color="#16294d" line={1} />
    <Box p={[0, 1.05, 0]} s={[4.8, 0.12, 0.5]} color="#16294d" line={0} rot={[0, t * 9, 0]} />
    <Ball p={[1.25, 0.1, 0.9]} r={0.62} color="#38b6d9" s={[1, 0.85, 0.35]} />
  </group>
  <Person p={[0.4, 0.55, -4.0]} h={4.5} look={navy} f={f} pose={{ mood: "worry", arms: "point", lookX: 0.7 }} />
  <B t={t} at={50.47} until={53.2} frame="#38b6d9" lines={[{ t: "NAVY + AIR FORCE", s: 88, c: "#8ae8ff" }, { t: "STILL SEARCHING", s: 88, c: "#eaf7ff" }]} />
  <B t={t} at={53.3} until={55.74} frame="#ff5a5a" lines={[{ t: "FOR THE OTHER 15", s: 92, c: "#ff9a9a" }, { t: "WIND SCATTERS WRECKAGE", s: 64, c: "#eaf7ff" }]} />
</>);
const S11 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 59.95, 60.45, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(55.81, 60.77)} /><Sea t={t} night /><Raft t={t} f={f} />
    <B t={t} at={55.91} until={59.85} frame="#ffd36a" lines={[{ t: "NAVY WILL INVESTIGATE", s: 72, c: "#ffd36a" }, { t: "WHY SHE WENT DOWN SO FAST", s: 60, c: "#eaf7ff" }]} />
    {brandK > 0.02 ? <group position={[0, 8.6, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#0a2a42" fg="#ffd36a" size={130} frame="#2a9ad8" /></group> : null}
  </>);
};
const CUTS = [0, 6.38, 11.19, 18.19, 22.93, 30.81, 35.48, 40.38, 45.66, 50.37, 55.81, 60.77];
export const TdnV77: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#7ec8e8">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0d2242" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#7ec8e8">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#33506e" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#33506e">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#33506e" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#7ec8e8">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#7ec8e8" trans="flash">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#dfeef5">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#7ec8e8" trans="zoom">{(c) => <S10 {...c} />}</Scene>
      <Scene start={CUTS[10]} end={CUTS[11]} bg="#0d2242">{(c) => <S11 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(120,200,255,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
