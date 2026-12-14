// TDN #85 — "57 Wins — An Se-young Stopped 2 Short of Susi Susanti"
// SHORT 22:00, premake 15 Dec 2026 catch-up. YouTube only.
// BWF + Korea JoongAng Daily + Star News Korea, 11-13 Dec 2026.
// Hook-first, payoff near end. 720x1280 30fps, 1889 frames.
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


const an: Look = { skin: "#fbe3c8", body: "#e23b3b", outfit: "shirt", shirt: "#e23b3b", hair: "bob", hairColor: "#1b1b2a", shoe: "#ffffff" };
const wang: Look = { skin: "#f0d0b0", body: "#ffd36a", outfit: "shirt", shirt: "#ffd36a", hair: "bob", hairColor: "#100a06", shoe: "#222222" };
const susi: Look = { skin: "#c98a5e", body: "#2fae4e", outfit: "shirt", shirt: "#e8e8e8", hair: "bob", hairColor: "#1b1b2a", shoe: "#ffffff" };
const chen: Look = { skin: "#f0d0b0", body: "#2266cc", outfit: "shirt", shirt: "#2266cc", hair: "bob", hairColor: "#100a06", shoe: "#222222" };

const Court = ({ t }: { t: number }) => (<>
  <Lights warm="#ffe8c8" />
  <Box p={[0, 7.5, -15]} s={[34, 15, 0.4]} color="#0e2a22" line={0} />
  {[-9.5, 9.5].map((x) => <group key={x} position={[x, 0, -13]}>
    <Cyl p={[0, 6.5, 0]} rt={0.14} h={13} color="#888888" line={0} />
    <Box p={[0, 13.2, 0]} s={[3.2, 1.5, 0.3]} color="#222222" line={1} />
    {[-1.1, 0, 1.1].map((lx) => <Ball key={lx} p={[lx, 13.2, 0.3]} r={0.34} color="#fff6c8" />)}
  </group>)}
  <Box p={[0, 3.6, -12.6]} s={[30, 5.4, 1.6]} color="#17453a" line={1} />
  {Array.from({ length: 44 }, (_, i) => {
    const x = -13 + (i % 22) * 1.24, y = 2.6 + Math.floor(i / 22) * 1.7 + Math.abs(Math.sin(t * 3 + i * 1.7)) * 0.22;
    return <Ball key={i} p={[x, y, -11.6]} r={0.34} color={["#e23b3b", "#e8e8e8", "#ffd36a", "#38b6d9"][i % 4]} />;
  })}
  {/* badminton net */}
  {[-6.8, 6.8].map((x) => <Cyl key={x} p={[x, 2.6, -8.6]} rt={0.13} h={5.2} color="#dddddd" line={0} />)}
  <Box p={[0, 5.15, -8.6]} s={[13.8, 0.34, 0.12]} color="#ffffff" line={0} />
  {[2.2, 3.0, 3.8, 4.6].map((y) => <Box key={y} p={[0, y, -8.6]} s={[13.8, 0.07, 0.07]} color="#9ad8c8" line={0} />)}
  {Array.from({ length: 17 }, (_, i) => <Box key={i} p={[-6.4 + i * 0.8, 3.6, -8.6]} s={[0.07, 3.0, 0.07]} color="#9ad8c8" line={0} />)}
  <Sign p={[0, 9.4, -12.4]} s={[8.6, 1.0]} text="WORLD TOUR FINALS" bg="#0e2a22" fg="#2fd4a8" size={110} frame="#2fd4a8" />
  <Floor kind="tile" a="#1e7a5a" b="#18664c" unit={2.4} w={60} d={48} />
  {/* court lines */}
  <Box p={[0, 0.06, -3.4]} s={[13.5, 0.1, 0.22]} color="#ffffff" line={0} />
  <Box p={[0, 0.06, -8.6]} s={[13.5, 0.1, 0.22]} color="#ffffff" line={0} />
  {[-6.7, 0, 6.7].map((x) => <Box key={x} p={[x, 0.06, -6.0]} s={[0.22, 0.1, 5.4]} color="#ffffff" line={0} />)}
</>);

const Shuttle = ({ t, x = 0, y = 6.4, z = -6.4 }: { t: number; x?: number; y?: number; z?: number }) => (
  <group position={[x + Math.sin(t * 2.4) * 0.8, y + Math.abs(Math.sin(t * 2.4)) * 0.7, z]} rotation={[0, 0, Math.sin(t * 2.4) * 0.8]}>
    <Ball p={[0, -0.35, 0]} r={0.34} color="#ffffff" />
    <Cyl p={[0, 0.25, 0]} rt={0.55} rb={0.18} h={0.95} color="#e8f6ff" line={1} />
  </group>
);
const Trophy = ({ t, x = 3.4 }: { t: number; x?: number }) => (
  <group position={[x, Math.sin(t * 2.2) * 0.07, -5.8]}>
    <Cyl p={[0, 2.9, 0]} rt={1.15} rb={0.55} h={1.9} color="#ffd36a" line={1} />
    <Cyl p={[0, 1.55, 0]} rt={0.22} h={1.0} color="#d9a92a" line={1} />
    <Box p={[0, 0.85, 0]} s={[1.7, 0.5, 1.2]} color="#5a3d22" line={1} />
  </group>
);

const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 5.72)} /><Court t={t} /><Shuttle t={t} x={2.8} />
  <Person p={[-1.6, 0, -4.2]} h={5.4} look={an} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.6 }} />
  <Person p={[3.4, 0, -5.4]} h={4.6} look={susi} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.7 }} />
  <B t={t} at={0} until={5.65} frame="#ffd36a" lines={[{ t: "57 WINS", s: 150, c: "#ffd36a" }, { t: "AN SE-YOUNG", s: 104, c: "#ffffff" }, { t: "2 SHORT OF SUSI SUSANTI", s: 62, c: "#ff9a9a" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(5.72, 15.08)} /><Court t={t} /><Shuttle t={t} />
  <Person p={[-3.2, 0, -4.6]} h={5.0} look={an} f={f} pose={{ mood: "worry", arms: "down", hunch: 0.4, lookX: 0.7 }} />
  <Person p={[3.2, 0, -4.6]} h={5.0} look={wang} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.7 }} />
  <B t={t} at={5.82} until={9.6} frame="#e23b3b" lines={[{ t: "WORLD NUMBER ONE LOSES", s: 66, c: "#ffffff" }, { t: "21-11, 21-15", s: 120, c: "#ff9a9a" }]} />
  <B t={t} at={9.7} until={12.4} frame="#ffd36a" lines={[{ t: "TO CHINA'S", s: 84, c: "#ffffff" }, { t: "WANG ZHIYI", s: 116, c: "#ffd36a" }]} />
  <B t={t} at={12.5} until={15.01} frame="#2fd4a8" lines={[{ t: "HANGZHOU", s: 116, c: "#8ae8d8" }, { t: "DECEMBER 11", s: 84, c: "#ffffff" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(15.08, 19.16)} /><Court t={t} />
  <Person p={[0, 0, -4.2]} h={5.4} look={an} f={f} pose={{ mood: "gulp", arms: "head", nerv: 0.7, sweat: 0.7 }} />
  <B t={t} at={15.18} until={17.2} frame="#e23b3b" lines={[{ t: "FIRST DEFEAT", s: 104, c: "#ff9a9a" }, { t: "IN NINE MONTHS", s: 84, c: "#ffffff" }]} />
  <B t={t} at={17.3} until={19.09} frame="#ffd36a" lines={[{ t: "KNOCKED OUT BEFORE", s: 70, c: "#ffffff" }, { t: "THE SEMIFINALS", s: 84, c: "#ffd36a" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(19.16, 24.02)} /><Court t={t} /><Shuttle t={t} x={-2} />
  <Person p={[-3.2, 0, -4.6]} h={5.0} look={an} f={f} pose={{ mood: "worry", arms: "shrug", lookX: 0.7 }} />
  <Person p={[3.2, 0, -4.6]} h={5.0} look={wang} f={f} pose={{ mood: "grin", arms: "point", lookX: -0.7 }} />
  <B t={t} at={19.26} until={21.6} frame="#ffd36a" lines={[{ t: "WANG: FIRST 5 POINTS", s: 72, c: "#ffd36a" }, { t: "LED 11-4", s: 120, c: "#ffffff" }]} />
  <B t={t} at={21.7} until={23.95} frame="#e23b3b" lines={[{ t: "AN NEVER LED", s: 104, c: "#ff9a9a" }, { t: "IN THE OPENING GAME", s: 66, c: "#ffffff" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(24.02, 30.48)} /><Court t={t} /><Shuttle t={t} x={2} />
  <Person p={[-3.2, 0, -4.6]} h={5.0} look={an} f={f} pose={{ mood: "shock", arms: "up", lookX: 0.7 }} />
  <Person p={[3.2, 0, -4.6]} h={5.2} look={wang} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.7 }} />
  <B t={t} at={24.12} until={26.8} frame="#2fd4a8" lines={[{ t: "AN FOUGHT BACK", s: 88, c: "#8ae8d8" }, { t: "13-9", s: 130, c: "#ffffff" }]} />
  <B t={t} at={26.9} until={30.41} frame="#e23b3b" lines={[{ t: "7 STRAIGHT POINTS", s: 80, c: "#ff9a9a" }, { t: "THEN 5 UNANSWERED", s: 72, c: "#ffffff" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(30.48, 38.08)} /><Court t={t} />
  <Person p={[-2.8, 0, -4.4]} h={5.2} look={an} f={f} pose={{ mood: "worry", arms: "chest", hunch: 0.35 }} />
  <Person p={[3.2, 0, -4.8]} h={4.8} look={wang} f={f} pose={{ mood: "grin", arms: "point", lookX: -0.7 }} />
  <B t={t} at={30.58} until={34.0} frame="#ffd36a" lines={[{ t: "73 WINS", s: 130, c: "#ffd36a" }, { t: "ONLY 2 DEFEATS", s: 84, c: "#ffffff" }]} />
  <B t={t} at={34.1} until={38.01} frame="#e23b3b" lines={[{ t: "BOTH AGAINST WANG", s: 80, c: "#ff9a9a" }, { t: "ALL ENGLAND, MARCH TOO", s: 64, c: "#ffffff" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(38.08, 45.45)} /><Court t={t} /><Trophy t={t} />
  <Person p={[-2.2, 0, -4.2]} h={5.4} look={an} f={f} pose={{ mood: "worry", arms: "shrug", lookX: 0.6 }} />
  <B t={t} at={38.18} until={41.6} frame="#ffd36a" lines={[{ t: "11 TITLES", s: 130, c: "#ffd36a" }, { t: "TYING HER OWN RECORD", s: 64, c: "#ffffff" }]} />
  <B t={t} at={41.7} until={45.38} frame="#e23b3b" lines={[{ t: "MISSED THE FIRST EVER", s: 68, c: "#ffffff" }, { t: "12 IN ONE SEASON", s: 84, c: "#ff9a9a" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(45.45, 51.86)} /><Court t={t} /><Trophy t={t} x={0.2} />
  <Person p={[-3.6, 0, -4.6]} h={5.0} look={wang} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.6 }} />
  <Person p={[3.8, 0, -4.8]} h={4.8} look={chen} f={f} pose={{ mood: "worry", arms: "down", hunch: 0.4, lookX: -0.7 }} />
  <B t={t} at={45.55} until={48.8} frame="#ffd36a" lines={[{ t: "TWO DAYS LATER:", s: 80, c: "#ffd36a" }, { t: "WANG TAKES THE TITLE", s: 72, c: "#ffffff" }]} />
  <B t={t} at={48.9} until={51.79} frame="#2fd4a8" lines={[{ t: "BEAT WORLD", s: 96, c: "#ffffff" }, { t: "1, 2 AND 4", s: 120, c: "#8ae8d8" }]} />
</>);
const S9 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(51.86, 54.89)} /><Court t={t} />
  <Person p={[0, 0, -4.2]} h={5.4} look={an} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5 }} />
  <B t={t} at={51.96} until={54.82} frame="#38b6d9" lines={[{ t: "THE PRESSURE GOT TO HER", s: 64, c: "#8ae8ff" }, { t: "SHE WILL BE BACK", s: 84, c: "#ffffff" }]} />
</>);
const S10 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 62.05, 62.5, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(54.89, 62.95)} /><Court t={t} /><Shuttle t={t} />
    <Person p={[-3.2, 0, -4.6]} h={5.0} look={an} f={f} pose={{ mood: "worry", arms: "shrug", lookX: 0.7 }} />
    <Person p={[3.2, 0, -4.4]} h={5.4} look={susi} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.6 }} />
    <B t={t} at={54.99} until={58.6} frame="#ffd36a" lines={[{ t: "SUSI SUSANTI: 59", s: 96, c: "#ffd36a" }, { t: "1993-94 — STILL STAND", s: 70, c: "#ffffff" }]} />
    <B t={t} at={58.7} until={61.95} frame="#e23b3b" lines={[{ t: "2 WINS BEYOND", s: 96, c: "#ff9a9a" }, { t: "THE BEST PLAYER ON EARTH", s: 62, c: "#ffffff" }]} />
    {brandK > 0.02 ? <group position={[0, 8.6, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#0e2a22" fg="#ffd36a" size={130} frame="#e23b3b" /></group> : null}
  </>);
};
const CUTS = [0, 5.72, 15.08, 19.16, 24.02, 30.48, 38.08, 45.45, 51.86, 54.89, 62.95];
export const TdnV85: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0e2a22">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0e2a22" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0e2a22">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0e2a22" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0e2a22">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0e2a22" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0e2a22">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0e2a22" trans="flash">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#0e2a22">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#0e2a22" trans="zoom">{(c) => <S10 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(120,255,200,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
