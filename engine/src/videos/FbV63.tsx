// FB REEL #63 — "$13.3 Billion. The FBI Is Asking Questions."
// FB 14:00 slot, premake 8 Dec 2026. CBS News reported 6 Dec (Reuters
// reporting CBS): FBI/DOJ examining whether Alice Huang, former Megaspeed
// CEO, violated foreign-agent law (FARA); relationship with Nvidia CEO
// Jensen Huang triggered his brief exit; separate export-control probe,
// Megaspeed recorded $13.3B contracts for export-controlled Nvidia hardware;
// NOT charged; Beijing denies; AG Blanche: no evidence Nvidia/Jensen
// committed crimes. ALLEGATIONS ONLY. Verified >=2 independent (Reuters/CBS,
// Bloomberg confirmation in coverage). Hook-first, payoff (not charged) middle.
// 9:16 720x1280 30fps, 1398 frames (46.51 s). Production only.
// CUTS = [0, 4.10, 13.15, 17.54, 20.68, 28.18, 35.25, 38.68, 46.51].
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Building, StreetLamp } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const agent: Look = { skin: "#c98f5f", body: "#1c1c28", outfit: "hoodie", shirt: "#2a2a3e", hair: "short", hairColor: "#0c0c12", shoe: "#0c0c12" };
const jensen: Look = { skin: "#e8b98d", body: "#14141c", outfit: "leather", shirt: "#1c1c28", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const alice: Look = { skin: "#d9a06a", body: "#7a1f3a", outfit: "shirt", shirt: "#c94a7a", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const official: Look = { skin: "#e8b98d", body: "#2a2a3a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };
const lawmaker: Look = { skin: "#c98f5f", body: "#3a2a4e", outfit: "leather", shirt: "#5e3a7a", hair: "short", hairColor: "#0c0c12", shoe: "#0c0c12" };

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

const Servers = () => (<>
  {[-7.5, -2.6, 2.6, 7.5].map((x, i) => (<group key={x}>
    <Box p={[x, 3.6, -8.6]} s={[3.4, 7.2, 1.6]} color="#1d2a42" line={1} />
    {[1.6, 3.2, 4.8, 6.2].map((y) => <Box key={y} p={[x, y, -7.72]} s={[2.7, 0.85, 0.12]} color="#2c425e" line={0} />)}
    <Glow p={[x - 1.0, 6.2, -7.5]} r={0.42} color={i % 2 ? "#ff5a4a" : "#2fd46a"} o={0.75} />
    <Glow p={[x + 0.2, 4.8, -7.5]} r={0.36} color="#8ae8ff" o={0.7} />
  </group>))}
</>);
const House = ({ x = 0, z = -8.8 }: { x?: number; z?: number }) => (<group position={[x, 0, z]}>
  <Box p={[0, 2.4, 0]} s={[7.6, 4.8, 2.2]} color="#f2e2c4" line={1} />
  <group position={[0, 5.6, 0]} rotation={[0, 0, 0.62]}><Box p={[-2.15, 0, 0]} s={[5.4, 0.5, 2.9]} color="#b03a2e" line={1} /></group>
  <group position={[0, 5.6, 0]} rotation={[0, 0, -0.62]}><Box p={[2.15, 0, 0]} s={[5.4, 0.5, 2.9]} color="#b03a2e" line={1} /></group>
  <Box p={[0, 1.7, 1.16]} s={[1.7, 3.4, 0.14]} color="#6e4a2e" line={1} />
  <Box p={[-2.6, 3.0, 1.16]} s={[1.6, 1.6, 0.14]} color="#ffe9a8" line={1} />
  <Box p={[2.6, 3.0, 1.16]} s={[1.6, 1.6, 0.14]} color="#ffe9a8" line={1} />
</group>);
const Chip = ({ p }: { p: V3 }) => (<group position={p}>
  <Box p={[0, 1.15, 0]} s={[2.3, 2.3, 0.5]} color="#1d7a3a" line={1} />
  <Box p={[0, 1.15, 0.3]} s={[1.2, 1.2, 0.18]} color="#0e2e1a" line={1} />
  <Glow p={[0, 1.15, 0.55]} r={0.55} color="#2fd46a" o={0.8} />
  {[-0.8, -0.27, 0.27, 0.8].map((x) => <Box key={x} p={[x, 2.55, 0]} s={[0.22, 0.55, 0.3]} color="#ffd36a" line={0} />)}
  {[-0.8, -0.27, 0.27, 0.8].map((x) => <Box key={x} p={[x, -0.25, 0]} s={[0.22, 0.55, 0.3]} color="#ffd36a" line={0} />)}
</group>);
const City = () => (<>
  <Building p={[-9.4, 0, -12]} s={[4.2, 7.5, 3]} color="#22304e" seed={3} />
  <Building p={[9.4, 0, -12]} s={[4.2, 8.5, 3]} color="#1d2a42" seed={7} />
  <Building p={[0, 0, -14]} s={[6.5, 9.5, 3.5]} color="#26365a" seed={5} />
</>);


/* S1 0-4.10 hook $13.3B FBI */
const K1: Key[] = [{ t: 0, pos: [0, 4.4, 11.9], look: [0, 4.6, -6], fov: 60 }, { t: 4.10, pos: [0, 4.2, 10.5], look: [0, 4.6, -6], fov: 58 }];
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.3, 0.12]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#14263e" b="#0e1c30" unit={2.6} w={56} d={46} />
  <City /><Servers />
  <Person p={[-3.3, 0, -1.7]} h={4.4} look={agent} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.95, armR: [0.95, 0.5], lookX: 0.5 }} />
  <Person p={[3.3, 0, -1.7]} h={4.2} look={jensen} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
  <Chip p={[0, 0.3, -2.6]} />
  <B k={pop(t, 0.1)} frame="#2fd46a" lines={[{ t: "$13.3 BILLION", s: 118, c: "#8ae8a8" }, { t: "FBI ASKS QUESTIONS", s: 76, c: "#f5f7fa" }]} />
</>);

/* S2 4.10-13.15 CBS, Alice, unregistered foreign agent? */
const K2: Key[] = [{ t: 4.10, pos: [-1.2, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 13.15, pos: [-0.4, 4.2, 9.9], look: [0, 4.4, -6], fov: 58 }];
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K2} impacts={[[4.3, 0.09], [8.9, 0.1], [11.4, 0.1]]} /><Lights warm="#cfe8ff" />
  <Floor kind="tile" a="#1e2c42" b="#162234" unit={2.6} w={58} d={48} />
  <Servers />
  <Person p={[-3.3, 0, -1.7]} h={4.4} look={agent} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.6], lookX: 0.5 }} />
  <Person p={[3.3, 0, -1.7]} h={4.2} look={alice} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
  <Chip p={[0, 0.3, -2.8]} />
  {t < 8.8 ? <B k={pop(t, 4.3)} frame="#8ae8ff" lines={[{ t: "CBS: FBI PROBES", s: 92, c: "#8ae8ff" }, { t: "ALICE HUANG", s: 110, c: "#f5f7fa" }]} /> : null}
  {t >= 8.8 && t < 11.3 ? <B k={pop(t, 8.9)} frame="#ffb84a" lines={[{ t: "EX-MEGASPEED CEO", s: 88, c: "#ffb84a" }, { t: "SINGAPORE FIRM", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 11.3 ? <B k={pop(t, 11.4)} frame="#e5233a" lines={[{ t: "UNREGISTERED", s: 104, c: "#ff9a8a" }, { t: "FOREIGN AGENT?", s: 104, c: "#f5f7fa" }]} /> : null}
</>);

/* S3 13.15-17.54 relationship, brief exit */
const K3: Key[] = [{ t: 13.15, pos: [0, 4.4, 11.1], look: [0, 4.4, -6], fov: 60 }, { t: 17.54, pos: [0, 4.2, 10.0], look: [0, 4.4, -6], fov: 58 }];
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[13.3, 0.09], [15.6, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#4a3428" b="#38281e" unit={2.6} w={58} d={48} />
  <City />
  <Person p={[-3.3, 0, -1.7]} h={4.2} look={alice} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5, sweat: 0.7, lookX: 0.5 }} />
  <Person p={[3.3, 0, -1.7]} h={4.2} look={jensen} f={f} pose={{ mood: "gulp", arms: "down", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
  <Chip p={[0, 0.3, -2.8]} />
  {t < 15.5 ? <B k={pop(t, 13.3)} frame="#ff9ac4" lines={[{ t: "HER RELATIONSHIP", s: 88, c: "#ff9ac4" }, { t: "WITH JENSEN HUANG", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 15.5 ? <B k={pop(t, 15.6)} frame="#e5233a" lines={[{ t: "TRIGGERED HIS", s: 92, c: "#ff9a8a" }, { t: "BRIEF EXIT", s: 118, c: "#f5f7fa" }]} /> : null}
</>);

/* S4 17.54-20.68 payoff: NOT charged */
const K4: Key[] = [{ t: 17.54, pos: [0, 4.4, 11.1], look: [0, 4.4, -6], fov: 60 }, { t: 20.68, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[17.7, 0.1], [19.0, 0.12]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#2a3a6e" b="#202c54" unit={2.6} w={58} d={48} />
  <Servers />
  <Person p={[0, 0, -2.3]} h={4.4} look={official} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: 0 }} />
  <Person p={[-3.3, 0, -1.7]} h={4.2} look={alice} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.6, sweat: 0.8, lookX: 0.5 }} />
  <Person p={[3.3, 0, -1.7]} h={4.2} look={jensen} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
  {t < 18.9 ? <B k={pop(t, 17.7)} frame="#ffd36a" lines={[{ t: "HERE IS", s: 104, c: "#ffd36a" }, { t: "THE TWIST", s: 118, c: "#f5f7fa" }]} /> : null}
  {t >= 18.9 ? <B k={pop(t, 19.0)} frame="#2fd46a" lines={[{ t: "NOT CHARGED", s: 124, c: "#8ae8a8" }, { t: "WITH ANY CRIME", s: 88, c: "#f5f7fa" }]} /> : null}
</>);

/* S5 20.68-28.18 separate probe chips to China? */
const K5: Key[] = [{ t: 20.68, pos: [0, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 28.18, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K5} impacts={[[20.9, 0.09], [24.5, 0.09]]} /><Lights warm="#d8ffd8" />
  <Floor kind="tile" a="#1e4a38" b="#16382a" unit={2.6} w={58} d={48} />
  <City /><Servers />
  <Person p={[-3.3, 0, -1.7]} h={4.4} look={agent} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[3.3, 0, -1.7]} h={4.2} look={alice} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5, sweat: 0.7, lookX: -0.5 }} />
  <Chip p={[0, 0.3, -2.6]} />
  {t < 24.4 ? <B k={pop(t, 20.9)} frame="#ffb84a" lines={[{ t: "SECOND PROBE:", s: 92, c: "#ffb84a" }, { t: "CHIPS TO CHINA?", s: 100, c: "#f5f7fa" }]} /> : null}
  {t >= 24.4 ? <B k={pop(t, 24.5)} frame="#2fd46a" lines={[{ t: "$13.3B CONTRACTS", s: 92, c: "#8ae8a8" }, { t: "EXPORT-CONTROLLED", s: 76, c: "#f5f7fa" }]} /> : null}
</>);

/* S6 28.18-35.25 Beijing denies / AG no evidence */
const K6: Key[] = [{ t: 28.18, pos: [0, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 35.25, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K6} impacts={[[28.4, 0.1], [31.0, 0.1]]} /><Lights warm="#ffd8e8" />
  <Floor kind="tile" a="#46284a" b="#341e38" unit={2.6} w={58} d={48} />
  <City />
  <Person p={[0, 0, -2.3]} h={4.4} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0 }} />
  <Person p={[-3.3, 0, -1.7]} h={4.2} look={alice} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: 0.5 }} />
  <Person p={[3.3, 0, -1.7]} h={4.2} look={jensen} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, lookX: -0.5 }} />
  {t < 30.9 ? <B k={pop(t, 28.4)} frame="#ff5a9a" lines={[{ t: "BEIJING DENIES", s: 100, c: "#ff9ac4" }, { t: "SPY ALLEGATIONS", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 30.9 ? <B k={pop(t, 31.0)} frame="#2fd46a" lines={[{ t: "AG: NO EVIDENCE", s: 96, c: "#8ae8a8" }, { t: "NVIDIA / JENSEN CRIMES", s: 68, c: "#f5f7fa" }]} /> : null}
</>);

/* S7 35.25-38.68 lawmakers closed doors */
const K7: Key[] = [{ t: 35.25, pos: [0, 4.4, 11.1], look: [0, 4.4, -6], fov: 60 }, { t: 38.68, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K7} impacts={[[35.4, 0.09], [37.0, 0.1]]} /><Lights warm="#cfe8ff" />
  <Floor kind="tile" a="#243a5e" b="#1a2c48" unit={2.6} w={58} d={48} />
  <City />
  <Box p={[0, 3.4, -6.2]} s={[3.2, 6.8, 0.4]} color="#6e4a2e" line={1} />
  <Glow p={[1.0, 3.4, -5.8]} r={0.35} color="#ffd36a" o={0.8} />
  <Person p={[-3.3, 0, -1.7]} h={4.4} look={lawmaker} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.95, armR: [0.95, 0.5], lookX: 0.5 }} />
  <Person p={[3.3, 0, -1.7]} h={4.2} look={jensen} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
  {t < 36.9 ? <B k={pop(t, 35.4)} frame="#8ae8ff" lines={[{ t: "THIS WEEK:", s: 100, c: "#8ae8ff" }, { t: "JENSEN FACES LAWMAKERS", s: 66, c: "#f5f7fa" }]} /> : null}
  {t >= 36.9 ? <B k={pop(t, 37.0)} frame="#ffd36a" lines={[{ t: "BEHIND", s: 104, c: "#ffd36a" }, { t: "CLOSED DOORS", s: 110, c: "#f5f7fa" }]} /> : null}
</>);

/* S8 38.68-46.51 recap + brand */
const K8: Key[] = [{ t: 38.68, pos: [0, 4.5, 11.5], look: [0, 4.5, -6], fov: 60 }, { t: 46.51, pos: [0, 4.3, 10.1], look: [0, 4.5, -6], fov: 58 }];
const S8 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K8} impacts={[[38.9, 0.1], [41.6, 0.1], [43.2, 0.09]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#14263e" b="#0e1c30" unit={2.6} w={60} d={52} />
  <Box p={[0, 5.8, -11]} s={[27, 11.6, 0.4]} color="#101c2e" line={0} />
  <City /><Servers />
  <StreetLamp p={[-8.6, 0, -3.6]} /><StreetLamp p={[8.6, 0, -3.6]} />
  <Plant p={[-6.8, 0, -2.6]} /><Plant p={[6.8, 0, -2.6]} />
  <Person p={[-3.3, 0, -1.9]} h={4.2} look={alice} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: 0.5 }} />
  <Person p={[3.3, 0, -1.9]} h={4.2} look={jensen} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: -0.5 }} />
  <Chip p={[0, 0.3, -2.7]} />
  {t < 41.5 ? <B k={pop(t, 38.9)} frame="#2fd46a" lines={[{ t: "$13 BILLION IN CHIPS", s: 80, c: "#8ae8a8" }, { t: "ONE RELATIONSHIP", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 41.5 && t < 43.1 ? <B k={pop(t, 41.6)} frame="#e5233a" lines={[{ t: "TWO FEDERAL", s: 104, c: "#ff9a8a" }, { t: "INVESTIGATIONS", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 43.1 && t < 45.0 ? <B k={pop(t, 43.2)} frame="#ffd36a" lines={[{ t: "NOBODY KNOWS", s: 104, c: "#ffd36a" }, { t: "WHERE THIS ENDS", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 45.0 ? <group position={[0, 7.7, -5.2]} scale={[pop(t, 45.15), pop(t, 45.15), 1]}><Sign p={[0, 0, 0]} s={[12.6, 2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 4.10, 13.15, 17.54, 20.68, 28.18, 35.25, 38.68, 46.51];
export const FbV63: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0e1c30">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101c2e" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#2c1e16">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#16224a" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0e2e22">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#2e1830" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#14263e">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0e1c30" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 4.10 ? "rgba(80,255,140,.06)" : t < 13.15 ? "rgba(120,190,255,.05)" : t < 17.54 ? "rgba(255,180,110,.06)" : t < 20.68 ? "rgba(255,210,110,.06)" : t < 28.18 ? "rgba(140,255,180,.05)" : t < 35.25 ? "rgba(255,150,200,.05)" : t < 38.68 ? "rgba(120,190,255,.05)" : "rgba(80,255,140,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
