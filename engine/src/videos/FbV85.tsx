// FB REEL #85 — "46 Charges. Andrew Tate."
// FB 10:00 slot, premake 10 Dec 2026. Legal process only, allegation
// framing, no victim identification, no description of alleged acts,
// no comedy. 9 Dec 2026 CPS added four further charges (alleged 2012),
// total UK charges 46 up from 42 incl. 10 rape counts + trafficking;
// spokesperson: Tate categorically denies; custody in Florida fighting
// extradition, full hearing 14 Jan 2027; CPS prejudice warning.
// Verified 10 Dec 2026: CPS official + CNN + Reuters (>=2).
// Hook-first, payoff middle. 720x1280 30fps, 1402 frames (46.64 s).
// CUTS=[0,8.53,16.91,24.94,29.82,38.88,46.64]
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

const judge: Look = { skin: "#e8b98d", body: "#1a1a26", outfit: "shirt", shirt: "#3a3a5c", hair: "bob", hairColor: "#d8d8dc", shoe: "#0c0c12" };
const prosecutor: Look = { skin: "#c98f5f", body: "#24304a", outfit: "shirt", shirt: "#3a5a9c", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const defendant: Look = { skin: "#d9a06a", body: "#3a3a42", outfit: "shirt", shirt: "#7a7a88", hair: "short", hairColor: "#14141a", shoe: "#0c0c12" };
const officer: Look = { skin: "#a8764a", body: "#1c2c4a", outfit: "shirt", shirt: "#2c4a7c", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };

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

const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];


const Court = () => (<>
  <Box p={[0, 4.5, -9.8]} s={[30, 9, 0.6]} color="#4a4266" line={1} />
  {[-8.5, -4.5, 4.5, 8.5].map((x) => <Box key={x} p={[x, 4.2, -9.2]} s={[1.1, 8.4, 0.8]} color="#b89a6c" line={1} />)}
  <Box p={[0, 8.6, -9.2]} s={[20, 0.7, 0.8]} color="#c9a227" line={0} />
  <Box p={[0, 1.1, -7.6]} s={[9, 2.2, 1.2]} color="#8a684a" line={1} />
  <Box p={[0, 2.35, -7.6]} s={[9.6, 0.35, 1.5]} color="#a87e58" line={1} />
  <Box p={[-6.8, 6.4, -9.3]} s={[2.6, 1.7, 0.2]} color="#1a2c5c" line={1} />
  <Box p={[-6.8, 6.4, -9.15]} s={[2.6, 0.45, 0.1]} color="#c8102e" line={0} />
  <Box p={[6.8, 6.4, -9.3]} s={[2.6, 1.7, 0.2]} color="#1a2c5c" line={1} />
  <Box p={[6.8, 6.4, -9.15]} s={[0.45, 1.7, 0.1]} color="#f5f7fa" line={0} />
  {[-6, -3, 0, 3, 6].map((x, i) => <Box key={x} p={[x, 0.55, -4.6]} s={[2.2, 1.1, 0.5]} color={i % 2 ? "#4a3628" : "#8a684a"} line={1} />)}
</>);
const Papers = ({ x, y = 2.7 }: { x: number; y?: number }) => (
  <group position={[x, y, -6.9]} rotation={[-0.35, 0, 0.08]}><Box p={[0, 0, 0]} s={[1.5, 0.08, 2.0]} color="#f2ead8" line={1} /></group>
);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 8.53)} impacts={[[0.2, 0.1], [2.7, 0.08], [5.6, 0.08]]} /><Lights warm="#e8e4da" />
  <Floor kind="tile" a="#7a7296" b="#655e80" unit={2.6} w={58} d={48} /><Court />
  <Person p={[-2.2, 0, -0.9]} h={4.3} look={prosecutor} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.2, 0, -0.9]} h={4.3} look={defendant} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
  {t < 2.6 ? <B k={pop(t, 0.1)} frame="#c8102e" lines={[{ t: "46 CHARGES", s: 140, c: "#ffd36a" }, { t: "ANDREW TATE", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 2.6 && t < 5.5 ? <B k={pop(t, 2.7)} frame="#c9a227" lines={[{ t: "4 FURTHER", s: 124, c: "#ffd36a" }, { t: "CHARGES ADDED", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 5.5 ? <B k={pop(t, 5.6)} frame="#8a94b8" lines={[{ t: "ALLEGED OFFENCES", s: 84, c: "#c8d2ea" }, { t: "FROM 2012", s: 124, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(8.53, 16.91)} impacts={[[8.7, 0.08], [11.8, 0.08], [14.2, 0.09]]} /><Lights warm="#e8e4da" />
  <Floor kind="tile" a="#726a8e" b="#5e5678" unit={2.6} w={58} d={48} /><Court /><Papers x={-1.8} /><Papers x={1.6} y={2.85} />
  <Person p={[-2.2, 0, -0.9]} h={4.3} look={prosecutor} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.2, 0, -0.9]} h={4.2} look={officer} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
  {t < 11.7 ? <B k={pop(t, 8.7)} frame="#c9a227" lines={[{ t: "CPS SAYS", s: 124, c: "#ffd36a" }, { t: "NEW EVIDENCE", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 11.7 && t < 14.1 ? <B k={pop(t, 11.8)} frame="#8a94b8" lines={[{ t: "BEDFORDSHIRE", s: 96, c: "#c8d2ea" }, { t: "POLICE FILE", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 14.1 ? <B k={pop(t, 14.2)} frame="#c8102e" lines={[{ t: "SUFFICIENT", s: 116, c: "#ffd36a" }, { t: "EVIDENCE", s: 124, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(16.91, 24.94)} impacts={[[17.1, 0.09], [19.0, 0.12], [21.1, 0.09], [22.6, 0.09]]} /><Lights warm="#f0e6d2" />
  <Floor kind="tile" a="#7a7296" b="#655e80" unit={2.6} w={58} d={48} /><Court />
  <Glow p={[0, 6.6, -5]} r={1.0} color="#ffd36a" o={0.5} />
  <Person p={[-2.2, 0, -0.9]} h={4.3} look={prosecutor} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.2, 0, -0.9]} h={4.3} look={defendant} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.5 }} />
  {t < 20.0 ? <B k={pop(t, 17.1)} frame="#c8102e" lines={[{ t: "46 CHARGES", s: 140, c: "#ffd36a" }, { t: "IN THE UK", s: 116, c: "#f5f7fa" }]} /> : null}
  {t >= 20.0 && t < 22.1 ? <B k={pop(t, 20.1)} frame="#c9a227" lines={[{ t: "UP FROM", s: 124, c: "#ffd36a" }, { t: "42", s: 150, c: "#f5f7fa" }]} /> : null}
  {t >= 22.1 ? <B k={pop(t, 22.2)} frame="#8a94b8" lines={[{ t: "10 RAPE COUNTS", s: 96, c: "#c8d2ea" }, { t: "+ TRAFFICKING", s: 96, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(24.94, 29.82)} impacts={[[25.2, 0.08], [27.4, 0.1]]} /><Lights warm="#e8e4da" />
  <Floor kind="tile" a="#726a8e" b="#5e5678" unit={2.6} w={58} d={48} /><Court />
  <Person p={[0, 0, -1.4]} h={4.4} look={defendant} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: 0 }} />
  <Person p={[-2.6, 0, -0.9]} h={4.2} look={prosecutor} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5 }} />
  <Person p={[2.6, 0, -0.9]} h={4.2} look={officer} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
  {t < 27.3 ? <B k={pop(t, 25.2)} frame="#c9a227" lines={[{ t: "TATE DENIES", s: 116, c: "#ffd36a" }, { t: "CATEGORICALLY", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 27.3 ? <B k={pop(t, 27.4)} frame="#8a94b8" lines={[{ t: "WILL DEFEND", s: 112, c: "#c8d2ea" }, { t: "HIMSELF", s: 124, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(29.82, 38.88)} impacts={[[30.0, 0.08], [32.9, 0.09], [34.3, 0.08], [36.6, 0.1]]} /><Lights warm="#e4e8f0" />
  <Floor kind="tile" a="#66708e" b="#545e7a" unit={2.6} w={58} d={48} /><Court />
  <Person p={[-2.2, 0, -0.9]} h={4.3} look={defendant} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4 }} />
  <Person p={[2.2, 0, -0.9]} h={4.2} look={officer} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: -0.4 }} />
  {t < 32.8 ? <B k={pop(t, 30.0)} frame="#8a94b8" lines={[{ t: "IN CUSTODY", s: 116, c: "#c8d2ea" }, { t: "FLORIDA", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 32.8 && t < 34.2 ? <B k={pop(t, 32.9)} frame="#c9a227" lines={[{ t: "FIGHTING", s: 124, c: "#ffd36a" }, { t: "EXTRADITION", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 34.2 && t < 36.5 ? <B k={pop(t, 34.3)} frame="#8a94b8" lines={[{ t: "FULL HEARING", s: 104, c: "#c8d2ea" }, { t: "SCHEDULED", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 36.5 ? <B k={pop(t, 36.6)} frame="#c8102e" lines={[{ t: "HEARING", s: 116, c: "#ffd36a" }, { t: "14 JAN 2027", s: 116, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(38.88, 46.64)} impacts={[[39.0, 0.08], [42.6, 0.09], [45.4, 0.08]]} /><Lights warm="#e8e4da" />
  <Floor kind="tile" a="#726a8e" b="#5e5678" unit={2.6} w={60} d={52} /><Court /><Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
  <Person p={[-2.2, 0, -0.9]} h={4.3} look={judge} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.4 }} />
  <Person p={[2.2, 0, -0.9]} h={4.2} look={officer} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
  {t < 42.5 ? <B k={pop(t, 39.0)} frame="#c9a227" lines={[{ t: "PROSECUTORS", s: 104, c: "#ffd36a" }, { t: "WARNED", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 42.5 && t < 45.1 ? <B k={pop(t, 42.6)} frame="#c8102e" lines={[{ t: "DO NOT PREJUDICE", s: 88, c: "#ffd36a" }, { t: "PROCEEDINGS", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 45.1 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 45.3), pop(t, 45.3), 1]}><Sign p={[0, 0, 0]} s={[12.6, 2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 8.53, 16.91, 24.94, 29.82, 38.88, 46.64];
export const FbV85: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#322c4a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#2e2844" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#382e4a" trans="zoom">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#2e2844">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#28324a">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#322c4a" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(200,190,220,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
