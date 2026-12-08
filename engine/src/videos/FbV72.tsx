// FB REEL #72 — "80,000 Troops. Trump Threatens to Pull Them Out."
// FB 08:00 slot, premake 9 Dec 2026. Trump threatened on Truth Social
// (Monday) to pull US forces from Asia/Europe incl. NATO/Africa and stop
// foreign aid incl. Ukraine if Democrats force a shutdown. Threat, not a
// decision: Hegseth prepared an unsigned draft memo to suspend Ukraine
// support + redeploy from Europe if funding lapses; memo gives no number,
// law generally bars dropping below 76,000 in Europe. Funding runs out
// after midnight Friday; would be Trump's fourth shutdown since returning.
// Verified: Reuters / WSJ / The Times. Hook-first, payoff middle.
// 9:16 720x1280 30fps, 1211 frames (40.30 s). Production only.
// CUTS=[0,4.37,8.27,12.52,17.38,21.09,26.78,32.76,40.30]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Ball, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, StreetLamp, Globe, Building, Arrow3D, Barrier } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const president: Look = { skin: "#e8b98d", body: "#1c2a4a", outfit: "suit", shirt: "#f5f7fa", hair: "short", hairColor: "#e8c85a", shoe: "#0c0c12" };
const soldier: Look = { skin: "#c98f5f", body: "#4a5a34", outfit: "shirt", shirt: "#5a6e3e", hair: "short", hairColor: "#2a2a22", shoe: "#0c0c12" };
const soldier2: Look = { skin: "#8c5a34", body: "#3e4e2c", outfit: "shirt", shirt: "#4e6238", hair: "short", hairColor: "#14141a", shoe: "#0c0c12" };
const official: Look = { skin: "#d9a06a", body: "#2a2a3a", outfit: "suit", shirt: "#dfe8f4", hair: "short", hairColor: "#3a3a44", shoe: "#0c0c12" };
const ally: Look = { skin: "#e8c49a", body: "#2e5a9c", outfit: "shirt", shirt: "#3a74c4", hair: "bob", hairColor: "#6e4a22", shoe: "#0c0c12" };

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

const Flag = ({ x = 0, z = -7.5 }: { x?: number; z?: number }) => (<group position={[x, 0, z]}>
  <Cyl p={[0, 4.2, 0]} rt={0.09} h={8.4} color="#c9ccd4" line={1} />
  {[0, 1, 2, 3, 4, 5].map((i) => <Box key={i} p={[1.55, 7.9 - i * 0.34, 0]} s={[3.1, 0.34, 0.08]} color={i % 2 ? "#f5f7fa" : "#c43a3a"} line={0} />)}
  <Box p={[0.78, 7.56, 0.06]} s={[1.55, 1.02, 0.08]} color="#2a3a7c" line={0} />
  <Ball p={[0, 8.55, 0]} r={0.22} color="#ffd36a" />
</group>);
const Base = () => (<>
  <Building p={[-7.5, 0, -11]} s={[5, 6, 3]} color="#5a6e8c" seed={3} />
  <Building p={[7.5, 0, -11.5]} s={[5.5, 7.5, 3]} color="#4a5e7c" seed={7} />
  <Box p={[0, 1.1, -8.8]} s={[8.5, 2.2, 2]} color="#6e7d5a" line={1} />
  <Box p={[0, 2.45, -8.8]} s={[9.2, 0.5, 2.4]} color="#4a5a3a" line={1} />
  <Barrier p={[-5.6, 0, -3.2]} w={3.4} /><Barrier p={[5.6, 0, -3.2]} w={3.4} />
</>);
const Plane = ({ x = 0, y = 6.4, z = -8 }: { x?: number; y?: number; z?: number }) => (<group position={[x, y, z]} rotation={[0, 0, 0.1]} scale={[0.72, 0.72, 0.72]}>
  <Cyl p={[0, 0, 0]} rt={0.85} h={7.5} color="#8c9aa8" line={1} rot={[0, 0, Math.PI / 2]} />
  <Ball p={[3.9, 0, 0]} r={0.85} color="#7c8a98" />
  <Box p={[-0.4, 0.1, 0]} s={[2.2, 0.22, 5.6]} color="#6e7d8c" line={1} />
  <Box p={[-3.6, 1.0, 0]} s={[1.4, 1.9, 0.22]} color="#5a6e8c" line={1} />
  <Box p={[2.6, 0.45, 0.8]} s={[1.7, 0.55, 0.1]} color="#2a3a4a" line={0} />
</group>);
const Crates = ({ x = 0 }: { x?: number }) => (<group position={[x, 0, -4.6]}>
  <Box p={[-1.3, 0.85, 0]} s={[2.4, 1.7, 1.7]} color="#7c8a4a" line={1} />
  <Box p={[1.3, 0.85, 0]} s={[2.4, 1.7, 1.7]} color="#6e7d42" line={1} />
  <Box p={[0, 2.4, 0]} s={[2.4, 1.4, 1.7]} color="#8c9a54" line={1} />
  <Box p={[0, 3.25, 0.9]} s={[2.0, 0.3, 0.1]} color="#3a74c4" line={0} />
  <Box p={[0, 2.92, 0.9]} s={[2.0, 0.3, 0.1]} color="#ffd23a" line={0} />
</group>);
const Memo = ({ x = 0, tilt = -0.12 }: { x?: number; tilt?: number }) => (<group position={[x, 3.1, -4.4]} rotation={[0, 0, tilt]}>
  <Box p={[0, 0, 0]} s={[3.4, 4.4, 0.14]} color="#f5f2e6" line={1} />
  {[1.5, 0.95, 0.4, -0.15, -0.7].map((y) => <Box key={y} p={[0, y, 0.1]} s={[2.6, 0.17, 0.05]} color="#8c94a8" line={0} />)}
  <Box p={[0, -1.7, 0.1]} s={[2.2, 0.14, 0.05]} color="#c43a3a" line={0} />
</group>);
const Capitol = () => (<group position={[0, 0, -10.5]}>
  <Box p={[0, 1.8, 0]} s={[13, 3.6, 2.4]} color="#d8dce4" line={1} />
  {[-5, -3, -1, 1, 3, 5].map((x) => <Cyl key={x} p={[x, 1.8, 1.35]} rt={0.3} h={3.4} color="#eef0f4" line={1} />)}
  <Box p={[0, 3.95, 0]} s={[13.6, 0.7, 2.8]} color="#c4cad6" line={1} />
  <Ball p={[0, 5.1, 0]} r={2.1} color="#e8ecf2" s={[1.25, 0.95, 0.8]} />
  <Cyl p={[0, 7.0, 0]} rt={0.16} h={1.5} color="#c9a227" line={1} />
</group>);
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 4.37)} impacts={[[0.2, 0.12], [2.2, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#3a4250" b="#2e3542" unit={2.6} w={58} d={48} /><Base /><Flag x={-4.6} />
  <Person p={[0, 0, -1.6]} h={4.6} look={president} f={f} pose={{ mood: "angry", arms: "point", armK: 0.95, armR: [0.95, 0.55], lookX: 0 }} />
  <Person p={[-3.1, 0, -0.9]} h={4.3} look={soldier} f={f} pose={{ mood: "shock", arms: "chest", lookX: 0.5 }} />
  <Person p={[3.1, 0, -0.9]} h={4.3} look={soldier2} f={f} pose={{ mood: "shock", arms: "chest", lookX: -0.5 }} />
  {t < 2.1 ? <B k={pop(t, 0.05)} frame="#e8b84a" lines={[{ t: "80,000 TROOPS", s: 124, c: "#ffd36a" }, { t: "PULL THEM OUT?", s: 100, c: "#f5f7fa" }]} /> : null}
  {t >= 2.1 ? <B k={pop(t, 2.2)} frame="#c43a3a" lines={[{ t: "TRUMP THREATENS", s: 100, c: "#ff9a8a" }, { t: "OUT OF EUROPE", s: 108, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(4.37, 8.27)} impacts={[[4.5, 0.09], [6.6, 0.1]]} /><Lights warm="#d8e8f4" />
  <Floor kind="tile" a="#2c3648" b="#222a3a" unit={2.6} w={58} d={48} /><Capitol />
  <StreetLamp p={[-8.2, 0, -3.6]} /><StreetLamp p={[8.2, 0, -3.6]} /><Plant p={[6.6, 0, -2.4]} />
  <Person p={[-2.8, 0, -0.9]} h={4.5} look={president} f={f} pose={{ mood: "angry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.8, 0, -0.9]} h={4.3} look={official} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  {t < 6.4 ? <B k={pop(t, 4.5)} frame="#8ac8e8" lines={[{ t: "TRUTH SOCIAL", s: 112, c: "#a8d8f0" }, { t: "ON MONDAY", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 6.4 ? <B k={pop(t, 6.5)} frame="#c43a3a" lines={[{ t: "IF DEMOCRATS FORCE", s: 84, c: "#ff9a8a" }, { t: "A SHUTDOWN", s: 116, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(8.27, 12.52)} impacts={[[8.4, 0.09], [10.7, 0.1]]} /><Lights warm="#cfe8f4" />
  <Floor kind="tile" a="#2e3e4e" b="#24323e" unit={2.6} w={58} d={48} />
  <Globe p={[0, 5.6, -9.5]} r={3.4} rotY={t * 0.25} />
  <Plane x={-5.5 + (t - 8.27) * 2.6} y={7.6} z={-7} />
  <Person p={[-2.9, 0, -0.9]} h={4.3} look={soldier} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.6], lookX: 0.5 }} />
  <Person p={[2.9, 0, -0.9]} h={4.3} look={soldier2} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  {t < 10.5 ? <B k={pop(t, 8.4)} frame="#e8b84a" lines={[{ t: "TROOPS WOULD MOVE", s: 88, c: "#ffd36a" }, { t: "ASIA + EUROPE", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 10.5 ? <B k={pop(t, 10.6)} frame="#8ac8e8" lines={[{ t: "INCLUDING NATO", s: 100, c: "#a8d8f0" }, { t: "AFRICA + ELSEWHERE", s: 84, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(12.52, 17.38)} impacts={[[12.7, 0.1], [15.5, 0.12]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#3e3a2c" b="#302c22" unit={2.6} w={58} d={48} /><Base /><Crates x={0} />
  <Barrier p={[0, 0, -2.6]} w={4.6} />
  <Person p={[-3.2, 0, -0.9]} h={4.3} look={ally} f={f} pose={{ mood: "shock", arms: "chest", lookX: 0.5 }} />
  <Person p={[3.2, 0, -0.9]} h={4.4} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: -0.5 }} />
  {t < 15.3 ? <B k={pop(t, 12.7)} frame="#3a74c4" lines={[{ t: "FOREIGN AID STOPS", s: 96, c: "#a8c8f0" }, { t: "INCLUDING UKRAINE", s: 92, c: "#ffd36a" }]} /> : null}
  {t >= 15.3 ? <B k={pop(t, 15.45)} frame="#e8b84a" lines={[{ t: "A THREAT —", s: 116, c: "#ffd36a" }, { t: "NOT A DECISION", s: 104, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(17.38, 21.09)} impacts={[[17.6, 0.09], [19.7, 0.1]]} /><Lights warm="#e8dcc8" />
  <Floor kind="tile" a="#34303e" b="#282432" unit={2.6} w={58} d={48} />
  <Building p={[-8, 0, -11]} s={[5, 8, 3]} color="#4a4460" seed={5} />
  <Building p={[8, 0, -11]} s={[5, 6.5, 3]} color="#3e3a52" seed={9} />
  <Memo x={0} />
  <Person p={[-3.1, 0, -0.9]} h={4.4} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[3.1, 0, -0.9]} h={4.3} look={soldier} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  {t < 19.5 ? <B k={pop(t, 17.55)} frame="#8ac8e8" lines={[{ t: "HEGSETH PREPARED", s: 92, c: "#a8d8f0" }, { t: "A DRAFT MEMO", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 19.5 ? <B k={pop(t, 19.6)} frame="#c43a3a" lines={[{ t: "UNSIGNED", s: 128, c: "#ff9a8a" }, { t: "NOT YET IN FORCE", s: 92, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(21.09, 26.78)} impacts={[[21.3, 0.1], [24.0, 0.1]]} /><Lights warm="#d8e8f4" />
  <Floor kind="tile" a="#2c3a34" b="#222e28" unit={2.6} w={58} d={48} /><Base /><Flag x={4.8} />
  <Plane x={6.5 - (t - 21.09) * 2.2} y={7.4} z={-7.2} />
  <Arrow3D p={[-3.7, 5.2, -5.5]} rot={[0, 0, -2.2]} L={3.6} color="#ff8a5a" />
  <Person p={[-2.9, 0, -0.9]} h={4.3} look={soldier} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.5 }} />
  <Person p={[2.9, 0, -0.9]} h={4.3} look={ally} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  {t < 23.8 ? <B k={pop(t, 21.25)} frame="#3a74c4" lines={[{ t: "SUSPEND ALL SUPPORT", s: 84, c: "#a8c8f0" }, { t: "FOR UKRAINE", s: 108, c: "#ffd36a" }]} /> : null}
  {t >= 23.8 ? <B k={pop(t, 23.9)} frame="#e8b84a" lines={[{ t: "REDEPLOY FROM EUROPE", s: 82, c: "#ffd36a" }, { t: "IF FUNDING LAPSES", s: 92, c: "#f5f7fa" }]} /> : null}
</>);
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(26.78, 32.76)} impacts={[[27.0, 0.09], [31.2, 0.12]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#363c4a" b="#2a303c" unit={2.6} w={58} d={48} /><Base /><Flag x={-4.8} />
  <Memo x={4.9} tilt={0.1} />
  <Person p={[-2.6, 0, -0.9]} h={4.4} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.4 }} />
  <Person p={[1.4, 0, -0.9]} h={4.3} look={soldier2} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.4 }} />
  {t < 29.2 ? <B k={pop(t, 26.95)} frame="#8ac8e8" lines={[{ t: "MEMO GIVES", s: 104, c: "#a8d8f0" }, { t: "NO NUMBER", s: 116, c: "#f5f7fa" }]} /> : null}
  {t >= 29.2 && t < 31.0 ? <B k={pop(t, 29.3)} frame="#e8b84a" lines={[{ t: "LAW GENERALLY BARS", s: 84, c: "#ffd36a" }, { t: "DROPPING BELOW", s: 100, c: "#f5f7fa" }]} /> : null}
  {t >= 31.0 ? <B k={pop(t, 31.1)} frame="#c43a3a" lines={[{ t: "76,000 IN EUROPE", s: 104, c: "#ff9a8a" }, { t: "THE LEGAL FLOOR", s: 92, c: "#f5f7fa" }]} /> : null}
</>);
const S8 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(32.76, 40.30)} impacts={[[33.0, 0.1], [35.5, 0.11], [39.2, 0.08]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#2c2c3e" b="#222232" unit={2.6} w={60} d={52} /><Capitol />
  <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
  <StreetLamp p={[-8.4, 0, -3.6]} /><StreetLamp p={[8.4, 0, -3.6]} />
  <Glow p={[0, 6.8, -6]} r={1.1} color="#ffb84a" o={0.55} />
  <Person p={[-2.8, 0, -0.9]} h={4.5} look={president} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.8, 0, -0.9]} h={4.3} look={official} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.4 }} />
  {t < 35.3 ? <B k={pop(t, 32.9)} frame="#e8b84a" lines={[{ t: "FUNDING RUNS OUT", s: 92, c: "#ffd36a" }, { t: "MIDNIGHT FRIDAY", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 35.3 && t < 39.0 ? <B k={pop(t, 35.45)} frame="#c43a3a" lines={[{ t: "NO DEAL =", s: 112, c: "#ff9a8a" }, { t: "4TH SHUTDOWN", s: 116, c: "#f5f7fa" }]} /> : null}
  {t >= 39.0 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 39.1), pop(t, 39.1), 1]}><Sign p={[0, 0, 0]} s={[12.6, 2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 4.37, 8.27, 12.52, 17.38, 21.09, 26.78, 32.76, 40.30];
export const FbV72: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#232c3a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1a2434" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#16262e">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#2a261c" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#201e2c">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#18242e">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#222834" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#1a1a2c" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(140,180,220,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
