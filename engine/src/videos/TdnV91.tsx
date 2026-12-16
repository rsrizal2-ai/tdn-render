// TDN #91 — "60-90 Days. Zelensky Offers to Quit."
// SHORT 10:00 batch 17 Dec 2026. YouTube + Instagram.
// Reuters Dec 15 + Defense News + ISW + USA Today/NY Post (Trump reply). Offer is CONDITIONAL: Russia stops war + US-backed guarantees.
// Hook-first, payoff near end. 720x1280 30fps, 1986 frames.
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





const zelensky: Look = { skin: "#e8b88a", body: "#3a4a2a", outfit: "shirt", shirt: "#3a4a2a", hair: "short", hairColor: "#241408", shoe: "#222222" };
const putin: Look = { skin: "#f0c8a0", body: "#1a1a2e", outfit: "suit", shirt: "#e8e8e8", tie: "#8a1a1a", hair: "grey", hairColor: "#a9aab4", shoe: "#111111" };
const trump: Look = { skin: "#f0a868", body: "#1d2a6a", outfit: "suit", shirt: "#ffffff", tie: "#c81e1e", hair: "swept", hairColor: "#e8c85a", shoe: "#111111" };
const reporter: Look = { skin: "#d9a878", body: "#7a2a4a", outfit: "blazer", shirt: "#f2e8e8", hair: "bob", hairColor: "#1b1b2a", shoe: "#ffffff" };

// Press-room set: blue/yellow flag wall, podium, mics, cameras, calendar prop
const Set = ({ t, sign = "KYIV", signFg = "#ffd36a" }: { t: number; sign?: string; signFg?: string }) => (<>
  <Lights warm="#ffe8d0" />
  <Box p={[0, 7.5, -15]} s={[34, 15, 0.4]} color="#0a1428" line={0} />
  <Box p={[-7.5, 8.6, -14.6]} s={[7.5, 2.6, 0.2]} color="#1d5fc4" line={1} />
  <Box p={[-7.5, 6.0, -14.6]} s={[7.5, 2.6, 0.2]} color="#f2c81e" line={1} />
  <Box p={[7.5, 8.6, -14.6]} s={[7.5, 2.6, 0.2]} color="#1d5fc4" line={1} />
  <Box p={[7.5, 6.0, -14.6]} s={[7.5, 2.6, 0.2]} color="#f2c81e" line={1} />
  <Box p={[0, 2.2, -12.8]} s={[26, 4.4, 1.4]} color="#101c38" line={1} />
  {Array.from({ length: 36 }, (_, i) => {
    const x = -11.5 + (i % 18) * 1.35, y = 1.6 + Math.floor(i / 18) * 1.6 + Math.abs(Math.sin(t * 2.6 + i * 1.9)) * 0.16;
    return <Ball key={i} p={[x, y, -11.9]} r={0.3} color={["#2a3a5a", "#3a4a6a", "#e8e8e8", "#f2c81e"][i % 4]} />;
  })}
  <Sign p={[0, 10.6, -13.4]} s={[7.2, 1.0]} text={sign} bg="#0a1428" fg={signFg} size={130} frame="#1d5fc4" />
  <Floor kind="tile" a="#26324e" b="#1c2740" unit={2.4} w={60} d={48} />
  <Box p={[0, 0.06, -3.2]} s={[15, 0.1, 0.22]} color="#f2c81e" line={0} />
  <Box p={[0, 0.06, -8.8]} s={[15, 0.1, 0.22]} color="#1d5fc4" line={0} />
</>);
const Podium = ({ x = 0 }: { x?: number }) => (<group position={[x, 0, -3.6]}>
  <Box p={[0, 1.5, 0]} s={[2.2, 3.0, 1.0]} color="#4a3418" line={1} />
  <Box p={[0, 3.1, 0]} s={[2.7, 0.22, 1.3]} color="#6a4a22" line={1} />
  {[-0.7, 0, 0.7].map((mx) => <group key={mx}><Cyl p={[mx, 3.7, 0.2]} rt={0.05} h={1.1} color="#222222" line={0} /><Ball p={[mx, 4.3, 0.2]} r={0.17} color="#c81e1e" /></group>)}
</group>);
const Calendar = ({ t, x = 3.9 }: { t: number; x?: number }) => (
  <group position={[x, 3.4 + Math.sin(t * 2.2) * 0.12, -5.4]} rotation={[0, -0.18, Math.sin(t * 1.8) * 0.05]}>
    <Box p={[0, 0, 0]} s={[3.0, 3.4, 0.16]} color="#f4f0e2" line={1} />
    <Box p={[0, 1.25, 0.12]} s={[3.0, 0.9, 0.06]} color="#c81e1e" line={0} />
    {Array.from({ length: 20 }, (_, i) => <Box key={i} p={[-1.05 + (i % 5) * 0.52, 0.45 - Math.floor(i / 5) * 0.55, 0.12]} s={[0.36, 0.36, 0.05]} color={i < 12 ? "#1d5fc4" : "#c8c2ae"} line={0} />)}
  </group>
);
const Ballot = ({ x = -3.9 }: { x?: number }) => (<group position={[x, 0, -5.2]}>
  <Box p={[0, 1.1, 0]} s={[2.0, 2.2, 1.4]} color="#e8e2d2" line={1} />
  <Box p={[0, 2.28, 0]} s={[1.1, 0.14, 0.3]} color="#222222" line={0} />
  <Box p={[0.2, 2.85, 0]} s={[1.0, 1.1, 0.06]} color="#ffffff" line={1} />
  <Box p={[0, 1.1, 0.74]} s={[1.5, 0.8, 0.05]} color="#1d5fc4" line={0} />
</group>);

const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 6.23)} /><Set t={t} /><Podium /><Calendar t={t} />
  <Person p={[-1.7, 0, -4.6]} h={5.6} look={zelensky} f={f} pose={{ mood: "deadpan", arms: "point", lookX: 0.5 }} />
  <Person p={[2.9, 0, -6.4]} h={5.0} look={reporter} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.7 }} />
  <B t={t} at={0} until={3.0} frame="#f2c81e" lines={[{ t: "60-90 DAYS.", s: 132, c: "#f2c81e" }, { t: "ZELENSKY OFFERS TO QUIT", s: 76, c: "#ffffff" }]} />
  <B t={t} at={3.1} until={6.16} frame="#1d5fc4" lines={[{ t: "HIS PRICE FOR", s: 84, c: "#ffffff" }, { t: "AN ELECTION", s: 110, c: "#8ac8ff" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(6.23, 13.2)} /><Set t={t} /><Podium />
  <Person p={[-1.7, 0, -4.6]} h={5.6} look={zelensky} f={f} pose={{ mood: "worry", arms: "up", lookX: 0.5 }} />
  <Person p={[3.0, 0, -5.6]} h={5.0} look={reporter} f={f} pose={{ mood: "shock", arms: "point", lookX: -0.7 }} />
  <B t={t} at={6.33} until={9.6} frame="#f2c81e" lines={[{ t: "READY TO STEP DOWN", s: 76, c: "#ffffff" }, { t: "NEVER RUN AGAIN", s: 88, c: "#f2c81e" }]} />
  <B t={t} at={9.7} until={13.13} frame="#c81e1e" lines={[{ t: "BUT ONLY IF...", s: 110, c: "#ff8a8a" }, { t: "THE CONDITION", s: 80, c: "#ffffff" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(13.2, 21.79)} /><Set t={t} /><Podium />
  <Person p={[-2.6, 0, -4.6]} h={5.6} look={zelensky} f={f} pose={{ mood: "deadpan", arms: "point", lookX: 0.7 }} />
  <Person p={[2.9, 0, -4.8]} h={5.5} look={putin} f={f} pose={{ mood: "angry", arms: "down", lookX: -0.7 }} />
  <B t={t} at={13.3} until={16.4} frame="#c81e1e" lines={[{ t: "RUSSIA STOPS THE WAR", s: 72, c: "#ff8a8a" }, { t: "+ US-BACKED GUARANTEES", s: 64, c: "#ffffff" }]} />
  <B t={t} at={16.5} until={21.72} frame="#f2c81e" lines={[{ t: "\"IF THE PRICE IS ME,", s: 72, c: "#ffffff" }, { t: "I'M READY YESTERDAY\"", s: 76, c: "#f2c81e" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(21.79, 30.95)} /><Set t={t} sign="G20" signFg="#8ac8ff" />
  <Box p={[0, 1.4, -5.6]} s={[9.5, 0.35, 2.2]} color="#4a3418" line={1} />
  <Person p={[-2.8, 0, -4.8]} h={5.5} look={putin} f={f} pose={{ mood: "angry", arms: "point", lookX: 0.7 }} />
  <Person p={[2.8, 0, -4.8]} h={5.6} look={zelensky} f={f} pose={{ mood: "angry", arms: "up", lookX: -0.7 }} />
  <B t={t} at={21.89} until={25.4} frame="#1d5fc4" lines={[{ t: "PUTIN AT THE G20:", s: 76, c: "#8ac8ff" }, { t: "\"LEGITIMATE GOVERNMENT\"", s: 62, c: "#ffffff" }]} />
  <B t={t} at={25.5} until={30.88} frame="#c81e1e" lines={[{ t: "ZELENSKY: \"CRAZY EXCUSE\"", s: 66, c: "#ff8a8a" }, { t: "TO AVOID PEACE TALKS", s: 70, c: "#ffffff" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(30.95, 40.98)} /><Set t={t} /><Calendar t={t} x={3.7} /><Ballot x={-3.9} />
  <Person p={[0, 0, -4.6]} h={5.6} look={zelensky} f={f} pose={{ mood: "worry", arms: "point" }} />
  <B t={t} at={31.05} until={34.6} frame="#f2c81e" lines={[{ t: "TERM ENDED 2024", s: 88, c: "#f2c81e" }, { t: "MARTIAL LAW: NO VOTE", s: 68, c: "#ffffff" }]} />
  <B t={t} at={34.7} until={37.8} frame="#1d5fc4" lines={[{ t: "ANY ELECTION NEEDS", s: 74, c: "#ffffff" }, { t: "A CEASEFIRE FIRST", s: 80, c: "#8ac8ff" }]} />
  <B t={t} at={37.9} until={40.91} frame="#f2c81e" lines={[{ t: "60 TO 90 DAYS", s: 118, c: "#f2c81e" }, { t: "OF CEASEFIRE", s: 80, c: "#ffffff" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(40.98, 50.06)} /><Set t={t} sign="FRONT LINE" signFg="#8ac8ff" />
  <Box p={[0, 0.5, -5.4]} s={[0.28, 1.0, 4.6]} color="#f2c81e" line={0} />
  {[-3.4, -1.8, 1.8, 3.4].map((x) => <Box key={x} p={[x, 0.35, -5.4]} s={[0.9, 0.7, 0.9]} color="#3a4a6a" line={1} />)}
  <Person p={[-2.7, 0, -4.6]} h={5.6} look={zelensky} f={f} pose={{ mood: "deadpan", arms: "point", lookX: 0.7 }} />
  <Person p={[2.8, 0, -4.8]} h={5.5} look={putin} f={f} pose={{ mood: "angry", arms: "down", lookX: -0.7 }} />
  <B t={t} at={41.08} until={44.3} frame="#1d5fc4" lines={[{ t: "FREEZE THE FRONT LINE", s: 68, c: "#8ac8ff" }, { t: "WHERE IT IS", s: 88, c: "#ffffff" }]} />
  <B t={t} at={44.4} until={47.2} frame="#c81e1e" lines={[{ t: "NO HANDING OVER", s: 80, c: "#ffffff" }, { t: "THE REST OF DONBAS", s: 70, c: "#ff8a8a" }]} />
  <B t={t} at={47.3} until={49.99} frame="#f2c81e" lines={[{ t: "NO MOSCOW MEETING", s: 78, c: "#f2c81e" }, { t: "NEUTRAL COUNTRY ONLY", s: 66, c: "#ffffff" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(50.06, 56.12)} /><Set t={t} sign="G20" signFg="#8ac8ff" /><Podium x={-1.6} />
  <Person p={[1.8, 0, -4.6]} h={5.7} look={trump} f={f} pose={{ mood: "grin", arms: "point", lookX: -0.5 }} />
  <Person p={[-3.6, 0, -5.6]} h={5.6} look={zelensky} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.7 }} />
  <B t={t} at={50.16} until={53.0} frame="#c81e1e" lines={[{ t: "TRUMP ANSWERS:", s: 88, c: "#ffffff" }, { t: "\"THEN HE SHOULD DO IT\"", s: 66, c: "#ff8a8a" }]} />
  <B t={t} at={53.1} until={56.05} frame="#f2c81e" lines={[{ t: "HOLD AN ELECTION", s: 84, c: "#f2c81e" }, { t: "ANYWAY", s: 100, c: "#ffffff" }]} />
</>);
const S8 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 64.6, 65.05, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(56.12, 66.19)} /><Set t={t} /><Podium />
    <Person p={[-2.7, 0, -4.6]} h={5.6} look={zelensky} f={f} pose={{ mood: "worry", arms: "point", lookX: 0.7 }} />
    <Person p={[2.8, 0, -4.8]} h={5.5} look={putin} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.7 }} />
    <B t={t} at={56.22} until={59.4} frame="#1d5fc4" lines={[{ t: "THE OFFER IS REAL", s: 84, c: "#8ac8ff" }, { t: "THE CONDITION IS NOT MET", s: 58, c: "#ffffff" }]} />
    <B t={t} at={59.5} until={62.1} frame="#c81e1e" lines={[{ t: "RUSSIA HAS NOT GIVEN:", s: 66, c: "#ffffff" }, { t: "STOP THE WAR", s: 112, c: "#ff8a8a" }]} />
    <B t={t} at={62.2} until={64.5} frame="#f2c81e" lines={[{ t: "REAL SACRIFICE, OR", s: 76, c: "#ffffff" }, { t: "A BLUFF PUTIN REJECTS?", s: 66, c: "#f2c81e" }]} />
    {brandK > 0.02 ? <group position={[0, 8.6, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#0a1428" fg="#ffd36a" size={130} frame="#f2c81e" /></group> : null}
  </>);
};
const CUTS = [0, 6.23, 13.2, 21.79, 30.95, 40.98, 50.06, 56.12, 66.19];
export const TdnV91: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1428">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1428" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0a1428">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1428" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1428">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1428" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a1428" trans="flash">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0a1428" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,80,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
