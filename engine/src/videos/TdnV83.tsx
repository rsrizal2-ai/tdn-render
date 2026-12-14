// TDN #83 — "$200,000 to Lose? UFC Fixing Scandal"
// SHORT 10:00 slot, premake 15 Dec 2026. YouTube + Instagram.
// ALL allegations: prosecutors allege / charged / pleaded not guilty.
// NBC Sports Boston + TSN/ESPN 10 Dec, MMA Junkie 13 Dec, WSJ.
// Hook-first, payoff near end. 720x1280 30fps, 2171 frames.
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

const fighter: Look = { skin: "#f0c8a8", body: "#e23b3b", outfit: "shirt", shirt: "#222222", hair: "short", hairColor: "#2a1a0a", shoe: "#111111" };
const opponent: Look = { skin: "#8a5a3a", body: "#2266cc", outfit: "shirt", shirt: "#2266cc", hair: "short", hairColor: "#100a06", shoe: "#111111" };
const coach: Look = { skin: "#c98a5e", body: "#333344", outfit: "shirt", shirt: "#333344", hair: "short", hairColor: "#111111", shoe: "#111111" };
const gambler: Look = { skin: "#f0c8a8", body: "#1e7a3a", outfit: "shirt", shirt: "#1e7a3a", hair: "grey", hairColor: "#666666", shoe: "#111111" };
const official: Look = { skin: "#8a5a3a", body: "#e8e8e8", outfit: "shirt", shirt: "#e8e8e8", hair: "short", hairColor: "#100a06", shoe: "#111111" };
const dana: Look = { skin: "#f0c8a8", body: "#111111", outfit: "shirt", shirt: "#111111", hair: "grey", hairColor: "#999999", shoe: "#111111" };

const Arena = ({ t, court = false }: { t: number; court?: boolean }) => (<>
  <Lights warm="#ffe8c8" />
  <Box p={[0, 7.5, -15]} s={[34, 15, 0.4]} color={court ? "#2a2118" : "#141422"} line={0} />
  {[-9.5, 9.5].map((x) => <group key={x} position={[x, 0, -13]}>
    <Cyl p={[0, 6.5, 0]} rt={0.14} h={13} color="#888888" line={0} />
    <Box p={[0, 13.2, 0]} s={[3.2, 1.5, 0.3]} color="#222222" line={1} />
    {[-1.1, 0, 1.1].map((lx) => <Ball key={lx} p={[lx, 13.2, 0.3]} r={0.34} color="#fff6c8" />)}
  </group>)}
  {court ? <>
    {[-6, -2, 2, 6].map((x) => <Cyl key={x} p={[x, 4.5, -12]} rt={0.55} h={9} color="#8a6a42" line={1} />)}
    <Box p={[0, 1.1, -8.5]} s={[14, 2.2, 2.2]} color="#5a3d22" line={1} />
    <Sign p={[0, 10.2, -12.4]} s={[8.4, 1.1]} text="FEDERAL COURT" bg="#2a2118" fg="#ffd36a" size={120} frame="#ffd36a" />
  </> : <>
    <Box p={[0, 3.6, -12.6]} s={[30, 5.4, 1.6]} color="#3a3a48" line={1} />
    {Array.from({ length: 44 }, (_, i) => {
      const x = -13 + (i % 22) * 1.24, y = 2.6 + Math.floor(i / 22) * 1.7 + Math.abs(Math.sin(t * 3 + i * 1.7)) * 0.22;
      return <Ball key={i} p={[x, y, -11.6]} r={0.34} color={["#e23b3b", "#e8e8e8", "#ffd36a", "#38b6d9"][i % 4]} />;
    })}
    {/* octagon fence posts + rails behind fighters */}
    {[-6.5, -3.3, 0, 3.3, 6.5].map((x) => <Cyl key={x} p={[x, 3.4, -9.2]} rt={0.13} h={6.8} color="#aaaaaa" line={0} />)}
    {[1.2, 3.4, 5.6, 6.7].map((y) => <Box key={y} p={[0, y, -9.2]} s={[13.4, 0.14, 0.14]} color="#888888" line={0} />)}
    <Sign p={[0, 9.6, -12.4]} s={[7.8, 1.0]} text="FIGHT NIGHT" bg="#141422" fg="#e23b3b" size={130} frame="#e23b3b" />
  </>}
  <Floor kind="tile" a={court ? "#6a5136" : "#2e2e3a"} b={court ? "#57422c" : "#23232e"} unit={2.4} w={60} d={48} />
  <Cyl p={[0, 0.12, -5.2]} rt={5.6} h={0.24} color={court ? "#7a5f3e" : "#c8c8d0"} line={1} />
</>);

const Money = ({ t, x = 0, z = -5.6, s = 1, crossed = false }: { t: number; x?: number; z?: number; s?: number; crossed?: boolean }) => (
  <group position={[x, Math.sin(t * 2.2) * 0.07, z]} scale={[s, s, s]}>
    <Ball p={[0, 1.5, 0]} r={1.45} color="#2fae4e" s={[1, 1.15, 0.8]} />
    <Cyl p={[0, 3.25, 0]} rt={0.42} h={0.55} color="#1e7a3a" line={1} />
    <Sign p={[0, 1.6, 1.22]} s={[1.5, 1.5]} text="$" bg="#2fae4e" fg="#ffffff" size={200} frame="#1e7a3a" />
    {crossed ? <><Box p={[0, 1.7, 1.45]} s={[3.6, 0.34, 0.14]} color="#e23b3b" line={0} rot={[0, 0, 0.7]} /><Box p={[0, 1.7, 1.45]} s={[3.6, 0.34, 0.14]} color="#e23b3b" line={0} rot={[0, 0, -0.7]} /></> : null}
  </group>
);

const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 7.96)} /><Arena t={t} /><Money t={t} x={3.3} z={-5.8} s={1.05} />
  <Person p={[-1.4, 0, -4.2]} h={5.4} look={fighter} f={f} pose={{ mood: "gulp", arms: "shrug", nerv: 0.7 }} />
  <Person p={[-4.2, 0, -5.6]} h={4.4} look={opponent} f={f} pose={{ mood: "shock", arms: "up", lookX: 0.8 }} />
  <B t={t} at={0} until={4.4} frame="#ffd36a" lines={[{ t: "$200,000", s: 150, c: "#ffd36a" }, { t: "TO LOSE?", s: 110, c: "#ffffff" }, { t: "ALLEGED — NOT PROVEN", s: 54, c: "#ff9a9a" }]} />
  <B t={t} at={4.5} until={7.89} frame="#e23b3b" lines={[{ t: "ISAAC DULGARIAN", s: 84, c: "#ffffff" }, { t: "BACKED OUT. LOST ANYWAY.", s: 62, c: "#ff9a9a" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(7.96, 18.67)} /><Arena t={t} court />
  <Person p={[-3.6, 0, -4.6]} h={4.8} look={coach} f={f} pose={{ mood: "worry", arms: "chest", hunch: 0.35 }} />
  <Person p={[0, 0, -4.2]} h={5.0} look={fighter} f={f} pose={{ mood: "gulp", arms: "shrug", nerv: 0.6 }} />
  <Person p={[3.6, 0, -4.6]} h={4.8} look={gambler} f={f} pose={{ mood: "shock", arms: "head" }} />
  <B t={t} at={8.06} until={11.6} frame="#ffd36a" lines={[{ t: "DECEMBER 10: INDICTMENT", s: 66, c: "#ffd36a" }, { t: "UNSEALED IN BROOKLYN", s: 72, c: "#ffffff" }]} />
  <B t={t} at={11.7} until={15.2} frame="#e23b3b" lines={[{ t: "KRAUSE + MINNER + MOLINA", s: 62, c: "#ffffff" }, { t: "+ TWO GAMBLERS CHARGED", s: 66, c: "#ff9a9a" }]} />
  <B t={t} at={15.3} until={18.60} frame="#38b6d9" lines={[{ t: "SPORTS BRIBERY", s: 96, c: "#8ae8ff" }, { t: "WIRE FRAUD CONSPIRACY", s: 66, c: "#ffffff" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(18.67, 25.28)} /><Arena t={t} court />
  <Person p={[0, 0, -4.2]} h={5.2} look={fighter} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5 }} />
  <Box p={[4.0, 2.6, -6.8]} s={[3.2, 5.2, 0.35]} color="#e8e8e8" line={1} />
  <Sign p={[4.0, 4.2, -6.5]} s={[2.8, 1.4]} text="PLEA?" bg="#ffffff" fg="#222222" size={130} frame="#e23b3b" />
  <B t={t} at={18.77} until={22.6} frame="#ffd36a" lines={[{ t: "DULGARIAN: SEPARATE CASE", s: 62, c: "#ffd36a" }, { t: "INTENDS TO ENTER A PLEA", s: 64, c: "#ffffff" }]} />
  <B t={t} at={22.7} until={25.21} frame="#e23b3b" lines={[{ t: "ALLEGATIONS,", s: 104, c: "#ff9a9a" }, { t: "NOT CONVICTIONS", s: 92, c: "#ffffff" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(25.28, 31.26)} /><Arena t={t} />
  <Person p={[-3.4, 0, -4.6]} h={4.8} look={gambler} f={f} pose={{ mood: "grin", arms: "point", lookX: 0.7 }} />
  <Money t={t} x={0.4} z={-5.6} />
  <Person p={[3.8, 0, -4.6]} h={4.8} look={coach} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.7 }} />
  <B t={t} at={25.38} until={28.4} frame="#ffd36a" lines={[{ t: "PROSECUTORS ALLEGE:", s: 72, c: "#ffd36a" }, { t: "PRIVATE FIGHT INFO + BRIBES", s: 58, c: "#ffffff" }]} />
  <B t={t} at={28.5} until={31.19} frame="#2fd46a" lines={[{ t: "TO PROFIT FROM", s: 88, c: "#ffffff" }, { t: "FRAUDULENT BETS", s: 92, c: "#8ae8a8" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(31.26, 38.08)} /><Arena t={t} /><Money t={t} x={3.4} z={-5.8} s={0.95} />
  <Person p={[-1.6, 0, -4.2]} h={5.2} look={fighter} f={f} pose={{ mood: "gulp", arms: "down", hunch: 0.55, nerv: 0.6 }} />
  <Person p={[-4.2, 0, -5.4]} h={4.4} look={opponent} f={f} pose={{ mood: "shock", arms: "up", lookX: 0.8 }} />
  <B t={t} at={31.36} until={34.6} frame="#ffd36a" lines={[{ t: "NOVEMBER 2022: MINNER", s: 70, c: "#ffd36a" }, { t: "ALLEGEDLY AGREED TO LOSE", s: 62, c: "#ffffff" }]} />
  <B t={t} at={34.7} until={38.01} frame="#e23b3b" lines={[{ t: "ROUND ONE", s: 104, c: "#ffffff" }, { t: "FOR ABOUT $150,000", s: 80, c: "#ff9a9a" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(38.08, 42.4)} /><Arena t={t} /><Money t={t} x={2.6} z={-5.6} crossed />
  <Person p={[-2.8, 0, -4.4]} h={5.0} look={fighter} f={f} pose={{ mood: "shock", arms: "head" }} />
  <B t={t} at={38.18} until={40.3} frame="#38b6d9" lines={[{ t: "SPORTSBOOKS REFUSED", s: 74, c: "#8ae8ff" }, { t: "MANY PAYOUTS", s: 96, c: "#ffffff" }]} />
  <B t={t} at={40.4} until={42.33} frame="#e23b3b" lines={[{ t: "HE NEVER GOT", s: 96, c: "#ffffff" }, { t: "THE BRIBE", s: 110, c: "#ff9a9a" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(42.4, 49.32)} /><Arena t={t} /><Money t={t} x={0} z={-6.4} s={1.1} />
  <Person p={[-3.8, 0, -4.6]} h={4.9} look={coach} f={f} pose={{ mood: "grin", arms: "point", lookX: 0.8 }} />
  <Person p={[3.8, 0, -4.6]} h={5.1} look={fighter} f={f} pose={{ mood: "gulp", arms: "shrug", lookX: -0.8, nerv: 0.7 }} />
  <B t={t} at={42.5} until={45.8} frame="#ffd36a" lines={[{ t: "THREE YEARS LATER", s: 84, c: "#ffd36a" }, { t: "MOLINA ALLEGEDLY OFFERED", s: 62, c: "#ffffff" }]} />
  <B t={t} at={45.9} until={49.25} frame="#e23b3b" lines={[{ t: "ABOUT $200,000 TO LOSE", s: 70, c: "#ff9a9a" }, { t: "TO YADIER DEL VALLE", s: 72, c: "#ffffff" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(49.32, 53.76)} /><Arena t={t} />
  <Person p={[-3.2, 0, -4.4]} h={5.0} look={official} f={f} pose={{ mood: "angry", arms: "point", lookX: 0.8 }} />
  <Person p={[2.8, 0, -4.4]} h={5.2} look={fighter} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.8, nerv: 0.9, sweat: 0.8 }} />
  <B t={t} at={49.42} until={51.6} frame="#ffd36a" lines={[{ t: "HOURS BEFORE IT:", s: 92, c: "#ffd36a" }, { t: "UFC OFFICIAL CONFRONTED HIM", s: 56, c: "#ffffff" }]} />
  <B t={t} at={51.7} until={53.69} frame="#e23b3b" lines={[{ t: "SUSPICIOUS", s: 110, c: "#ffffff" }, { t: "BETTING", s: 120, c: "#ff9a9a" }]} />
</>);
const S9 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(53.76, 59.43)} /><Arena t={t} />
  <Person p={[-1.8, 0, -4.4]} h={5.2} look={fighter} f={f} pose={{ mood: "worry", arms: "down", hunch: 0.6 }} />
  <Person p={[3.2, 0, -4.8]} h={5.0} look={opponent} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.7 }} />
  <B t={t} at={53.86} until={56.6} frame="#2fd46a" lines={[{ t: "HE DECIDED NOT TO THROW IT", s: 60, c: "#8ae8a8" }, { t: "TOLD NOBODY", s: 104, c: "#ffffff" }]} />
  <B t={t} at={56.7} until={59.36} frame="#e23b3b" lines={[{ t: "LOST BY FIRST-ROUND", s: 72, c: "#ffffff" }, { t: "SUBMISSION ANYWAY", s: 80, c: "#ff9a9a" }]} />
</>);
const S10 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(59.43, 62.0)} /><Arena t={t} />
  <Person p={[0, 0, -4.2]} h={5.4} look={dana} f={f} pose={{ mood: "angry", arms: "point" }} />
  <B t={t} at={59.53} until={61.93} frame="#ffd36a" lines={[{ t: "DANA WHITE:", s: 96, c: "#ffd36a" }, { t: "UFC CALLED THE FBI", s: 78, c: "#ffffff" }]} />
</>);
const S11 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(62.0, 66.9)} /><Arena t={t} court />
  <Person p={[-2.6, 0, -4.4]} h={5.0} look={gambler} f={f} pose={{ mood: "deadpan", arms: "chest" }} />
  <Person p={[3.0, 0, -4.8]} h={4.7} look={coach} f={f} pose={{ mood: "worry", arms: "shrug", hunch: 0.3 }} />
  <B t={t} at={62.1} until={64.6} frame="#38b6d9" lines={[{ t: "WEINGARTEN PLEADED", s: 76, c: "#8ae8ff" }, { t: "NOT GUILTY", s: 120, c: "#ffffff" }]} />
  <B t={t} at={64.7} until={66.83} frame="#ffd36a" lines={[{ t: "THE OTHERS: NO PLEAS", s: 76, c: "#ffd36a" }, { t: "ENTERED YET", s: 100, c: "#ffffff" }]} />
</>);
const S12 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 71.45, 71.95, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(66.9, 72.35)} /><Arena t={t} /><Money t={t} x={3.6} z={-6.0} crossed />
    <Person p={[-1.8, 0, -4.2]} h={5.4} look={fighter} f={f} pose={{ mood: "gulp", arms: "shrug", nerv: 0.6 }} />
    <Person p={[-4.3, 0, -5.4]} h={4.4} look={dana} f={f} pose={{ mood: "angry", arms: "point", lookX: 0.8 }} />
    <B t={t} at={67.0} until={71.35} frame="#ffd36a" lines={[{ t: "DUMBEST BET IN UFC HISTORY?", s: 60, c: "#ffd36a" }, { t: "OR FAIL TO PROVE IT?", s: 78, c: "#ffffff" }]} />
    {brandK > 0.02 ? <group position={[0, 8.6, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#141422" fg="#ffd36a" size={130} frame="#e23b3b" /></group> : null}
  </>);
};
const CUTS = [0, 7.96, 18.67, 25.28, 31.26, 38.08, 42.4, 49.32, 53.76, 59.43, 62.0, 66.9, 72.35];
export const TdnV83: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#141422">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#2a2118" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#2a2118">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#141422" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#141422">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#141422" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#141422">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#141422" trans="flash">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#141422">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#141422" trans="zoom">{(c) => <S10 {...c} />}</Scene>
      <Scene start={CUTS[10]} end={CUTS[11]} bg="#2a2118">{(c) => <S11 {...c} />}</Scene>
      <Scene start={CUTS[11]} end={CUTS[12]} bg="#141422">{(c) => <S12 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,120,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
