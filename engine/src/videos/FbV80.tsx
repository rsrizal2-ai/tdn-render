// FB REEL #80 — "$12.5 Billion. No Team Yet."
// FB 00:00 slot, premake 9 Dec 2026. Nancy Walton Laurie + Bill Laurie
// reportedly frontrunners for NBA Las Vegas expansion: $10.5B team
// valuation + $2B new arena = $12.5B; governors meet virtually 16 Dec
// 2026; both teams expected 2029-30 if approved; Seattle bid >$7B.
// NOT official — reportedly framing throughout. Verified 9 Dec 2026
// >=2 independent: ESPN via TSN, Reuters/Field Level Media, NY Post,
// Bleacher Report. Hook-first, payoff middle. 720x1280 30fps,
// 1210 frames (40.25 s). Production only.
// CUTS=[0,6.26,10.82,16.32,21.49,28.01,33.02,36.32,40.25]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Ball, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key, Stars, Building, StreetLamp, ChipStack } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const nancy: Look = { skin: "#e8b98d", body: "#7a1a3a", outfit: "shirt", shirt: "#a0204e", hair: "bob", hairColor: "#c9a86a", shoe: "#0c0c12" };
const bill: Look = { skin: "#d9a06a", body: "#1a2a4a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };
const fan: Look = { skin: "#c98f5f", body: "#c96a1a", outfit: "shirt", shirt: "#e87d1a", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const exec: Look = { skin: "#a8764a", body: "#2a2a3a", outfit: "suit", shirt: "#f5f7fa", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };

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
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));

const Vegas = () => (<>
  <Building p={[-9.4, 0, -12]} s={[4.2, 8.5, 3]} color="#2a1a4a" seed={3} lit={0.6} />
  <Building p={[9.4, 0, -12]} s={[4.2, 9.5, 3]} color="#1d2a42" seed={7} lit={0.6} />
  <Building p={[-4.8, 0, -13]} s={[3.6, 6.5, 3]} color="#3a1a3a" seed={5} lit={0.55} />
  <Building p={[4.8, 0, -13]} s={[3.6, 7.5, 3]} color="#1a3a4a" seed={9} lit={0.55} />
  <StreetLamp p={[-8.2, 0, -3.6]} /><StreetLamp p={[8.2, 0, -3.6]} />
</>);
const Hoop = ({ x = 0, z = -6.4 }: { x?: number; z?: number }) => (<group position={[x, 0, z]}>
  <Box p={[0, 3.4, 0]} s={[0.35, 6.8, 0.35]} color="#2b3350" line={1} />
  <Box p={[0, 6.6, 0.35]} s={[2.6, 1.7, 0.16]} color="#f5f7fa" line={1} />
  <Box p={[0, 6.6, 0.46]} s={[1.5, 1.0, 0.06]} color="#e87d1a" line={0} />
  <Cyl p={[0, 5.85, 0.85]} rt={0.62} h={0.14} color="#e5233a" line={1} />
</group>);
const Bball = ({ p, r = 0.85 }: { p: V3; r?: number }) => (<group position={p}>
  <Ball p={[0, 0, 0]} r={r} color="#e87d1a" />
  <Box p={[0, 0, r * 0.92]} s={[r * 1.7, 0.09, 0.06]} color="#1c1c22" line={0} />
  <Box p={[0, 0, r * 0.92]} s={[0.09, r * 1.7, 0.06]} color="#1c1c22" line={0} />
</group>);
const Arena = ({ x = 0, z = -8.8, glow = "#ffd36a" }: { x?: number; z?: number; glow?: string }) => (<group position={[x, 0, z]}>
  <Box p={[0, 1.9, 0]} s={[11, 3.8, 2.6]} color="#26365a" line={1} />
  <Ball p={[0, 3.8, 0]} r={4.6} s={[1.25, 0.55, 0.5]} color="#3a5a8c" />
  <Box p={[0, 1.5, 1.36]} s={[3.2, 3.0, 0.14]} color="#ffe9a8" line={1} />
  <Glow p={[0, 4.6, 1.2]} r={1.4} color={glow} o={0.55} />
</group>);
const Money = () => (<>
  <ChipStack p={[-4.6, 0, -3.2]} n={9} color="#1d7a4a" r={0.8} />
  <ChipStack p={[4.6, 0, -3.2]} n={9} color="#c9a227" r={0.8} />
  <ChipStack p={[-3.4, 0, -2.4]} n={6} color="#b3122e" r={0.7} />
  <ChipStack p={[3.4, 0, -2.4]} n={6} color="#2a5a9c" r={0.7} />
</>);
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 6.26)} impacts={[[0.3, 0.1], [4.9, 0.09]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#241a3e" b="#1c1430" unit={2.6} w={58} d={48} /><Vegas /><Hoop />
  <Stars p={[0, 11, -12]} s={[26, 9]} t={t} />
  <Bball p={[-2.7, 1.0 + Math.abs(Math.sin(t * 3.2)) * 1.1, -1.6]} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={fan} f={f} pose={{ mood: "shock", arms: "chest", lookX: -0.5 }} />
  {t < 2.9 ? <B k={pop(t, 0.1)} frame="#ffd36a" lines={[{ t: "$12.5 BILLION", s: 124, c: "#ffd36a" }, { t: "NO TEAM YET", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 2.9 ? <B k={pop(t, 3.0)} frame="#e87d1a" lines={[{ t: "NBA TO", s: 104, c: "#ffb08a" }, { t: "LAS VEGAS?", s: 120, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(6.26, 10.82)} impacts={[[6.4, 0.08], [9.5, 0.08]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#2c1e3e" b="#221730" unit={2.6} w={58} d={48} /><Vegas /><Money />
  <Person p={[-2.7, 0, -0.9]} h={4.2} look={nancy} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={bill} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: -0.5 }} />
  {t < 8.9 ? <B k={pop(t, 6.4)} frame="#ffd36a" lines={[{ t: "WALMART HEIRESS", s: 96, c: "#ffd36a" }, { t: "NANCY + BILL LAURIE", s: 80, c: "#f5f7fa" }]} /> : null}
  {t >= 8.9 ? <B k={pop(t, 9.0)} frame="#8ac8e8" lines={[{ t: "REPORTEDLY THE", s: 92, c: "#a8d8f0" }, { t: "FRONTRUNNERS", s: 112, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(10.82, 16.32)} impacts={[[10.9, 0.08], [14.3, 0.11]]} /><Lights warm="#d8e8f4" />
  <Floor kind="tile" a="#1e2c44" b="#172238" unit={2.6} w={58} d={48} /><Vegas /><Hoop x={-4.6} /><Money />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={exec} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: -0.5 }} />
  <Person p={[-0.6, 0, -0.9]} h={4.2} look={fan} f={f} pose={{ mood: "shock", arms: "chest", lookX: 0.5 }} />
  {t < 13.3 ? <B k={pop(t, 10.9)} frame="#8ac8e8" lines={[{ t: "ESPN SAYS", s: 112, c: "#a8d8f0" }, { t: "EXPANSION TEAM", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 13.3 ? <B k={pop(t, 13.4)} frame="#ffd36a" lines={[{ t: "VALUED AT", s: 96, c: "#ffd36a" }, { t: "$10.5 BILLION", s: 116, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(16.32, 21.49)} impacts={[[16.5, 0.09], [17.9, 0.12], [20.9, 0.09]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#2c2418" b="#221c12" unit={2.6} w={58} d={48} /><Vegas /><Arena />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={fan} f={f} pose={{ mood: "shock", arms: "chest", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={nancy} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: -0.5 }} />
  {t < 17.7 ? <B k={pop(t, 16.5)} frame="#e87d1a" lines={[{ t: "HERE IS", s: 104, c: "#ffb08a" }, { t: "THE TWIST", s: 120, c: "#f5f7fa" }]} /> : null}
  {t >= 17.7 && t < 19.9 ? <B k={pop(t, 17.8)} frame="#ffd36a" lines={[{ t: "ANOTHER", s: 104, c: "#ffd36a" }, { t: "$2 BILLION", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 19.9 ? <B k={pop(t, 20.0)} frame="#8ac8e8" lines={[{ t: "JUST TO BUILD", s: 96, c: "#a8d8f0" }, { t: "A NEW ARENA", s: 108, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(21.49, 28.01)} impacts={[[21.6, 0.09], [25.1, 0.09]]} /><Lights warm="#d8e8f4" />
  <Floor kind="tile" a="#222e44" b="#1a2436" unit={2.6} w={58} d={48} /><Vegas />
  <Box p={[0, 1.1, -5.6]} s={[12, 0.5, 2.6]} color="#4a3a24" line={1} />
  <Person p={[-3.4, 0, -0.9]} h={4.3} look={exec} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: 0.4 }} />
  <Person p={[0, 0, -1.4]} h={4.4} look={bill} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0 }} />
  <Person p={[3.4, 0, -0.9]} h={4.2} look={nancy} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: -0.4 }} />
  {t < 22.8 ? <B k={pop(t, 21.6)} frame="#c96a4a" lines={[{ t: "NOTHING IS", s: 108, c: "#ffb08a" }, { t: "OFFICIAL YET", s: 108, c: "#f5f7fa" }]} /> : null}
  {t >= 22.8 && t < 25.9 ? <B k={pop(t, 22.9)} frame="#8ac8e8" lines={[{ t: "GOVERNORS MEET", s: 96, c: "#a8d8f0" }, { t: "DECEMBER 16", s: 120, c: "#f5f7fa" }]} /> : null}
  {t >= 25.9 ? <B k={pop(t, 26.0)} frame="#ffd36a" lines={[{ t: "LAS VEGAS +", s: 104, c: "#ffd36a" }, { t: "SEATTLE PLANS", s: 104, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(28.01, 33.02)} impacts={[[28.2, 0.09], [31.0, 0.09]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#24303e" b="#1c2632" unit={2.6} w={58} d={48} /><Vegas /><Arena x={-3.6} z={-9.4} /><Arena x={3.6} z={-9.4} glow="#8ac8e8" />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={fan} f={f} pose={{ mood: "shock", arms: "chest", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={exec} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: -0.5 }} />
  {t < 30.0 ? <B k={pop(t, 28.2)} frame="#8ac8e8" lines={[{ t: "IF APPROVED", s: 112, c: "#a8d8f0" }, { t: "BOTH TEAMS PLAY", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 30.0 ? <B k={pop(t, 30.1)} frame="#ffd36a" lines={[{ t: "STARTING", s: 104, c: "#ffd36a" }, { t: "2029-30 SEASON", s: 104, c: "#f5f7fa" }]} /> : null}
</>);
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(33.02, 36.32)} impacts={[[33.1, 0.09], [34.8, 0.11]]} /><Lights warm="#d8f4e8" />
  <Floor kind="tile" a="#1e3630" b="#172a26" unit={2.6} w={58} d={48} /><Vegas /><Money />
  <Person p={[0, 0, -1.6]} h={4.4} look={exec} f={f} pose={{ mood: "shock", arms: "chest", lookX: 0 }} />
  <Person p={[-3.2, 0, -0.9]} h={4.2} look={fan} f={f} pose={{ mood: "shock", arms: "chest", lookX: 0.5 }} />
  <Person p={[3.2, 0, -0.9]} h={4.2} look={nancy} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
  {t < 34.6 ? <B k={pop(t, 33.1)} frame="#8ac8e8" lines={[{ t: "SEATTLE'S BID", s: 104, c: "#a8d8f0" }, { t: "MUST TOP", s: 108, c: "#f5f7fa" }]} /> : null}
  {t >= 34.6 ? <B k={pop(t, 34.7)} frame="#ffd36a" lines={[{ t: "$7 BILLION+", s: 132, c: "#ffd36a" }, { t: "REPORTEDLY", s: 96, c: "#f5f7fa" }]} /> : null}
</>);
const S8 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(36.32, 40.25)} impacts={[[36.4, 0.09], [38.4, 0.08]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#241a3e" b="#1c1430" unit={2.6} w={60} d={52} /><Vegas /><Hoop />
  <Stars p={[0, 11, -12]} s={[26, 9]} t={t} />
  <Bball p={[0, 0.85, -2.6]} r={0.8} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={fan} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={nancy} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: -0.4 }} />
  {t < 38.7 ? <B k={pop(t, 36.4)} frame="#ffd36a" lines={[{ t: "YEARS TO WAIT", s: 108, c: "#ffd36a" }, { t: "FOR TIP-OFF", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 38.7 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 38.85), pop(t, 38.85), 1]}><Sign p={[0, 0, 0]} s={[12.6, 2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 6.26, 10.82, 16.32, 21.49, 28.01, 33.02, 36.32, 40.25];
export const FbV80: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1a1230">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#20142e" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#14202e">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#241a10" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#16202e">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#18222c" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#12241e">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#1a1230" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,210,120,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
