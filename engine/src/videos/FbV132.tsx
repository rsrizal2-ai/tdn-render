// FB REEL #132 - "Nvidia's Jensen Huang Apologises, Poor Judgment"
// FB 18:00 slot, premake 14 Dec 2026 (Monid test, 25-35s).
// Bloomberg via Moneyweb + AAP/Reuters/AP: third hearing in two weeks,
// apology for "poor judgment", Alice Huang SUSPECTED - NOT PROVEN - of
// spying; US intelligence still lacks evidence to firmly prove she is a
// spy or asset; phone+laptop left unattended in China; Beijing denies.
// Suspected/alleged framing on every relevant board, never stated as fact.
// 9:16 720x1280 30fps, 909 frames (30.23 s). CUTS=[0,6.42,13.10,20.44,24.73,30.23]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Ball, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const jensen: Look = { skin: "#e8b88a", body: "#14141c", outfit: "leather", hair: "grey", hairColor: "#9aa0a8", glasses: true, shoe: "#0c0c12" };
const suit: Look = { skin: "#d9a06a", body: "#1a2340", outfit: "suit", shirt: "#e8ecf4", tie: "#b03030", hair: "short", hairColor: "#2a2a2a", shoe: "#0c0c12" };
const suit2: Look = { skin: "#8a5a3a", body: "#26304a", outfit: "suit", shirt: "#e8ecf4", tie: "#2a5a9c", hair: "short", hairColor: "#14100c", shoe: "#0c0c12" };
const woman: Look = { skin: "#eec39a", body: "#3a2a4a", outfit: "blazer", shirt: "#5a4470", hair: "bob", hairColor: "#14100c", shoe: "#0c0c12" };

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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.24) contrast(1.07) brightness(1.04)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
      <ThreeCanvas width={720} height={1280} camera={{ fov: 60, position: [0, 2, 8], near: 0.1, far: 200 }} gl={{ antialias: true }}>
        <color attach="background" args={[bg]} />{children({ t, f })}
      </ThreeCanvas>
      {!first && trans === "flash" ? <AbsoluteFill style={{ background: "#fff", opacity: 1 - clamp(f / 7) }} /> : null}
    </AbsoluteFill>
  );
};

const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.40]} px={[1024, 410]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ k, frame, lines, y = 11.0 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={13.9} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

// Capitol hearing room: columns, long desk, microphones, flags as plain panels
const Capitol = () => (<>
  <Box p={[0, 3.4, -11.4]} s={[30, 6.8, 0.6]} color="#2e3a5c" line={1} />
  {[-9.5, -6.4, -3.2, 3.2, 6.4, 9.5].map((x) => <group key={x}>
    <Cyl p={[x, 3.2, -10.8]} rt={0.42} h={6.4} color="#d8dce6" line={1} />
    <Box p={[x, 6.55, -10.8]} s={[1.15, 0.35, 0.9]} color="#c9a227" line={1} />
  </group>)}
  <Box p={[0, 6.9, -10.9]} s={[16, 0.55, 0.8]} color="#e8e2d2" line={2} />
  <Ball p={[0, 7.6, -10.9]} r={1.15} color="#d8dce6" />
  {[-5.2, 5.2].map((x) => <group key={x} position={[x, 0, -9.6]}>
    <Cyl p={[0, 3.0, 0]} rt={0.07} h={6.0} color="#c9a227" line={0} />
    <Box p={[x < 0 ? 0.85 : -0.85, 5.2, 0]} s={[1.7, 1.05, 0.06]} color="#b03030" line={1} />
    <Box p={[x < 0 ? 0.42 : -0.42, 5.48, 0.05]} s={[0.85, 0.55, 0.06]} color="#24365e" line={0} />
  </group>)}
  <Glow p={[0, 7.8, -10.6]} r={5.0} color="#ffd36a" o={0.22} />
</>);
const Desk = ({ z = -5.6 }: { z?: number }) => (<group position={[0, 0, z]}>
  <Box p={[0, 1.15, 0]} s={[9.6, 2.3, 1.4]} color="#5a3d24" line={2} />
  <Box p={[0, 2.38, 0]} s={[10.0, 0.22, 1.7]} color="#7a5636" line={2} />
  {[-3.4, 0, 3.4].map((x) => <group key={x} position={[x, 2.5, 0.3]}>
    <Cyl p={[0, 0.45, 0]} rt={0.05} h={0.95} color="#1c1c22" line={0} />
    <Ball p={[0, 0.98, 0.08]} r={0.2} color="#2a2a34" />
    <Box p={[0, 0.06, 0.55]} s={[1.15, 0.08, 0.8]} color="#f0ead8" line={1} />
  </group>)}
</group>);
// Generic AI chip, green circuit glow, no brand logo
const Chip = ({ t, p }: { t: number; p: V3 }) => (<group position={p} rotation={[0, Math.sin(t * 0.9) * 0.16, 0]}>
  <Box p={[0, 0, 0]} s={[3.6, 3.6, 0.35]} color="#12351c" line={2} />
  <Box p={[0, 0, 0.22]} s={[2.0, 2.0, 0.18]} color="#76b900" line={2} />
  <Box p={[0, 0, 0.34]} s={[1.15, 1.15, 0.1]} color="#0c1424" line={1} />
  {[-1.35, -0.7, 0, 0.7, 1.35].map((v) => <group key={v}>
    <Box p={[v, 2.15, 0]} s={[0.22, 0.75, 0.12]} color="#c9ccd8" line={1} />
    <Box p={[v, -2.15, 0]} s={[0.22, 0.75, 0.12]} color="#c9ccd8" line={1} />
    <Box p={[-2.15, v, 0]} s={[0.75, 0.22, 0.12]} color="#c9ccd8" line={1} />
    <Box p={[2.15, v, 0]} s={[0.75, 0.22, 0.12]} color="#c9ccd8" line={1} />
  </group>)}
  <Glow p={[0, 0, 0.6]} r={2.4 + Math.sin(t * 3) * 0.3} color="#76b900" o={0.35} />
</group>);
const Folder = ({ p }: { p: V3 }) => (<group position={p} rotation={[0, -0.12, 0.05]}>
  <Box p={[0, 0, 0]} s={[3.4, 2.4, 0.16]} color="#c9a86a" line={2} />
  <Box p={[-0.9, 1.32, 0]} s={[1.5, 0.3, 0.16]} color="#c9a86a" line={2} />
  <Box p={[0.25, 0.55, 0.14]} s={[2.7, 1.7, 0.06]} color="#f0ead8" line={1} />
  {[-0.45, 0, 0.45].map((dy) => <Box key={dy} p={[0.25, 0.55 + dy, 0.2]} s={[2.1, 0.12, 0.04]} color="#8a94a8" line={0} />)}
  <Box p={[0, -0.55, 0.22]} s={[2.2, 0.5, 0.05]} color="#b03030" line={1} />
</group>);
const Phone = ({ p }: { p: V3 }) => (<group position={p} rotation={[0, 0.15, -0.06]}>
  <Box p={[0, 0, 0]} s={[1.15, 2.3, 0.14]} color="#14141c" line={2} />
  <Box p={[0, 0, 0.1]} s={[0.95, 2.05, 0.05]} color="#2a6ea8" line={0} />
  <Glow p={[0, 0.3, 0.3]} r={0.9} color="#5ac8fa" o={0.5} />
</group>);
const Laptop = ({ p }: { p: V3 }) => (<group position={p}>
  <Box p={[0, 0.1, 0.5]} s={[2.7, 0.16, 1.8]} color="#3a3f4c" line={2} />
  <group position={[0, 0.15, -0.35]} rotation={[-0.22, 0, 0]}>
    <Box p={[0, 1.0, 0]} s={[2.7, 2.0, 0.14]} color="#14141c" line={2} />
    <Box p={[0, 1.0, 0.1]} s={[2.4, 1.7, 0.05]} color="#76b900" line={0} />
  </group>
</group>);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 6.42)} impacts={[[3.47, 0.08], [5.43, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#26304a" b="#1a2238" unit={2.6} w={58} d={48} /><Capitol /><Desk />
  <Person p={[0, 0, -2.2]} h={4.7} look={jensen} f={f} pose={{ mood: "worry", arms: "chest", hunch: 0.5, lookX: 0 }} />
  <Person p={[-3.6, 0, -4.2]} h={4.3} look={suit} f={f} pose={{ mood: "angry", arms: "point", armK: 0.85, lookX: 0.5 }} />
  <Person p={[3.6, 0, -4.2]} h={4.3} look={suit2} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: -0.5 }} />
  {t < 3.47 ? <B k={1} frame="#76b900" lines={[{ t: "3 HEARINGS. 2 WEEKS.", s: 76, c: "#ffd36a" }, { t: "JENSEN HUANG", s: 112, c: "#f5f7fa" }, { t: "ALLEGED SPY — NOT PROVEN", s: 44, c: "#ff9a8a" }]} /> : null}
  {t >= 3.47 && t < 5.43 ? <B k={pop(t, 3.55)} frame="#e0483e" lines={[{ t: "NVIDIA CEO", s: 72, c: "#a8c4e8" }, { t: "APOLOGISES", s: 112, c: "#f5f7fa" }, { t: "TO US LAWMAKERS", s: 58, c: "#ffd36a" }]} /> : null}
  {t >= 5.43 ? <B k={pop(t, 5.51)} frame="#e0483e" lines={[{ t: "\"POOR", s: 118, c: "#ff6a4a" }, { t: "JUDGMENT\"", s: 118, c: "#ff6a4a" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(6.42, 13.10)} impacts={[[10.08, 0.09]]} /><Lights warm="#d8f0c8" />
  <Floor kind="tile" a="#1c2e24" b="#14221a" unit={2.6} w={58} d={48} /><Capitol />
  <Chip t={t} p={[0, 4.6, -8.2]} />
  <Person p={[-2.7, 0, -2.4]} h={4.6} look={jensen} f={f} pose={{ mood: "gulp", arms: "down", hunch: 0.4, lookX: 0.5 }} />
  <Person p={[2.7, 0, -2.4]} h={4.4} look={woman} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: -0.5 }} />
  {t < 8.66 ? <B k={pop(t, 6.5)} frame="#ffd36a" lines={[{ t: "HE ADMITTED AN AFFAIR", s: 58, c: "#f5f7fa" }, { t: "ALICE HUANG", s: 104, c: "#ffd36a" }]} /> : null}
  {t >= 8.66 && t < 10.08 ? <B k={pop(t, 8.74)} frame="#76b900" lines={[{ t: "FORMER MEGASPEED", s: 68, c: "#f5f7fa" }, { t: "EXECUTIVE", s: 96, c: "#9ae04a" }]} /> : null}
  {t >= 10.08 ? <B k={pop(t, 10.16)} frame="#e0483e" lines={[{ t: "SUSPECTED SPYING", s: 70, c: "#ff9a8a" }, { t: "NOT PROVEN", s: 118, c: "#f5f7fa" }, { t: "ALLEGATION ONLY", s: 50, c: "#ffd36a" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(13.10, 20.44)} impacts={[[16.4, 0.1]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#26304a" b="#1a2238" unit={2.6} w={58} d={48} /><Capitol /><Desk z={-6.4} />
  <Folder p={[0, 3.6, -4.6]} />
  <Person p={[-2.9, 0, -2.4]} h={4.4} look={suit} f={f} pose={{ mood: "worry", arms: "point", armK: 0.85, lookX: 0.5 }} />
  <Person p={[2.9, 0, -2.4]} h={4.4} look={suit2} f={f} pose={{ mood: "gulp", arms: "shrug", lookX: -0.4 }} />
  {t < 14.08 ? <B k={pop(t, 13.18)} frame="#ffd36a" lines={[{ t: "HERE IS", s: 84, c: "#f5f7fa" }, { t: "THE PAYOFF", s: 104, c: "#ffd36a" }]} /> : null}
  {t >= 14.08 && t < 16.4 ? <B k={pop(t, 14.16)} frame="#3a6ea8" lines={[{ t: "BLOOMBERG REPORTS:", s: 62, c: "#a8c4e8" }, { t: "US INTELLIGENCE", s: 80, c: "#f5f7fa" }]} /> : null}
  {t >= 16.4 && t < 18.71 ? <B k={pop(t, 16.48)} frame="#e0483e" lines={[{ t: "STILL LACKS", s: 88, c: "#f5f7fa" }, { t: "EVIDENCE", s: 128, c: "#ff6a4a" }]} /> : null}
  {t >= 18.71 ? <B k={pop(t, 18.79)} frame="#ffd36a" lines={[{ t: "TO FIRMLY PROVE SHE IS", s: 54, c: "#a8c4e8" }, { t: "A SPY OR ASSET", s: 88, c: "#f5f7fa" }, { t: "NOT PROVEN", s: 58, c: "#ffd36a" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(20.44, 24.73)} impacts={[[23.32, 0.1]]} /><Lights warm="#ffe0c0" />
  <Floor kind="tile" a="#33263a" b="#241b2c" unit={2.6} w={58} d={48} /><Capitol />
  <Box p={[0, 1.05, -4.4]} s={[7.6, 0.28, 2.6]} color="#5a3d24" line={2} />
  {[-3.4, 3.4].map((x) => <Box key={x} p={[x, 0.5, -4.4]} s={[0.35, 1.0, 2.2]} color="#3d2a18" line={1} />)}
  <Phone p={[-1.9, 2.5, -4.0]} /><Laptop p={[1.7, 1.2, -4.2]} />
  <Person p={[-3.1, 0, -2.6]} h={4.5} look={jensen} f={f} pose={{ mood: "gulp", arms: "head", hunch: 0.5, lookX: 0.5 }} />
  {t < 21.83 ? <B k={pop(t, 20.52)} frame="#ffd36a" lines={[{ t: "HE ALSO", s: 84, c: "#f5f7fa" }, { t: "ADMITTED", s: 112, c: "#ffd36a" }]} /> : null}
  {t >= 21.83 && t < 23.32 ? <B k={pop(t, 21.91)} frame="#76b900" lines={[{ t: "HIS PHONE AND", s: 76, c: "#f5f7fa" }, { t: "LAPTOP", s: 128, c: "#9ae04a" }]} /> : null}
  {t >= 23.32 ? <B k={pop(t, 23.4)} frame="#e0483e" lines={[{ t: "LEFT WITH HER", s: 72, c: "#f5f7fa" }, { t: "UNATTENDED", s: 104, c: "#ff6a4a" }, { t: "IN CHINA", s: 62, c: "#ffd36a" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(24.73, 30.23)} impacts={[[26.9, 0.08]]} /><Lights warm="#e8eef7" />
  <Floor kind="tile" a="#26304a" b="#1a2238" unit={2.6} w={60} d={52} /><Capitol /><Desk />
  <Person p={[-2.9, 0, -2.4]} h={4.5} look={suit} f={f} pose={{ mood: "angry", arms: "point", armK: 0.9, lookX: 0.5 }} />
  <Person p={[0, 0, -1.6]} h={4.6} look={jensen} f={f} pose={{ mood: "worry", arms: "chest", hunch: 0.5, lookX: 0 }} />
  <Person p={[2.9, 0, -2.4]} h={4.5} look={suit2} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, lookX: -0.5 }} />
  {t < 26.9 ? <B k={pop(t, 24.81)} frame="#e0483e" lines={[{ t: "BEIJING DENIES", s: 88, c: "#ff9a8a" }, { t: "THE ALLEGATIONS", s: 72, c: "#f5f7fa" }]} /> : null}
  {t >= 26.9 && t < 28.65 ? <B k={pop(t, 26.98)} frame="#ffd36a" lines={[{ t: "LAWMAKERS STILL", s: 72, c: "#f5f7fa" }, { t: "WANT ANSWERS", s: 96, c: "#ffd36a" }]} /> : null}
  {t >= 28.65 ? <group position={[0, 8.6, -5.2]} scale={[pop(t, 28.75), pop(t, 28.75), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 6.42, 13.10, 20.44, 24.73, 30.23];
export const FbV132: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1a2340">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#12241a">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#16203a" trans="zoom">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#241a30">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1a2340">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,190,110,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
