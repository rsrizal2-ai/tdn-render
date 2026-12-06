// FB REEL #46 — "260 Times. 'I Don't Recall.'"
// FB 04:00 slot, premake 7 Dec 2026. Story: Nvidia CEO Jensen Huang told
// Congress "I do not recall" 138 times and "I don't know" 122 times — 260
// in total — in a closed-door House interview on Tue 1 Dec 2026; the
// 253-page transcript was released Fri 4 Dec (5 Dec WITA). The questions
// were about his affair with Alice Huang, a former executive of Singapore
// cloud firm Megaspeed, and whether Nvidia's AI chips were smuggled into
// China. At the Senate Banking Committee hearing on Thu 3 Dec (3+ hours),
// Huang finally admitted it: "Regretfully, I do believe that computers are
// being smuggled with our chips in it." Senator Pete Ricketts (R-NE):
// "You don't have credibility here. I don't believe a single word that you
// say." Senator Elizabeth Warren (D-MA) said he "demonstrably lied to
// Congress" and will start the process of a criminal referral to the DOJ.
// Verified 7 Dec 2026 (WSJ; Reuters 4 Dec; AP; USA Today 3-4 Dec;
// TechCrunch 3 Dec; Le Monde 4 Dec; Senate Banking Committee site).
// CORRECTION vs the brief: the 138/122 counts are from the Tue closed-door
// House interview, NOT the Thu Senate hearing — the script says so.
// Hook-first, payoff (the admission + the two verdicts) in the middle.
// 9:16 720x1280 30fps, 1427 frames (47.49 s voiceover). Production only — parent releases.
// CUTS = [0, 6.62, 11.75, 17.74, 25.47, 33.48, 37.57, 43.08, 47.49].
// S1 hook 260 TIMES / I DON'T RECALL / S2 138 + 122 counts / S3 253-page
// transcript, released Friday / S4 the questions: Alice Huang + chips to
// China? / S5 the admission: chips were smuggled / S6 Ricketts: I don't
// believe a single word / S7 Warren: lied to Congress, DOJ referral /
// S8 260 answers, zero credibility + brand.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Building } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const huang: Look = { skin: "#d9a06a", body: "#1d2c49", outfit: "shirt", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };
const ricketts: Look = { skin: "#e8b98d", body: "#5a2a1a", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#3a3a44", shoe: "#0c0c12" };
const warren: Look = { skin: "#e8b98d", body: "#2a4a6a", outfit: "shirt", shirt: "#f5f7fa", hair: "bob", hairColor: "#8a8a96", shoe: "#0c0c12" };
const senator: Look = { skin: "#c98f5f", body: "#2a2a3a", outfit: "shirt", shirt: "#dfe8f2", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const reporter: Look = { skin: "#d9a06a", body: "#2a5e8f", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV45/FbV33) ---------- */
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

/* ---------- shared props (same as FbV45) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);

/* ---------- shared hearing-room dressing ---------- */
const Bench = () => (<>
  <Box p={[0, 5.4, -10.6]} s={[26, 10.8, 0.4]} color="#1d2c49" line={0} />
  <Box p={[0, 1.9, -9.4]} s={[24, 0.5, 2.2]} color="#6b4423" line={1} />
  <Box p={[-8.2, 2.6, -9.4]} s={[1.0, 1.0, 1.0]} color="#f5f7fa" line={1} />
  <Box p={[8.2, 2.6, -9.4]} s={[1.0, 1.0, 1.0]} color="#f5f7fa" line={1} />
</>);
const WitnessTable = () => (<>
  <Box p={[0, 1.1, -4.6]} s={[13, 2.2, 1.4]} color="#6b4423" line={1} />
  <Cyl p={[-1.6, 2.5, -4.2]} rt={0.07} rb={0.07} h={1.0} color="#2a2a3a" line={1} />
  <Box p={[-1.6, 3.05, -4.2]} s={[0.5, 0.35, 0.35]} color="#2a2a3a" line={1} />
  <Cyl p={[1.6, 2.5, -4.2]} rt={0.07} rb={0.07} h={1.0} color="#2a2a3a" line={1} />
  <Box p={[1.6, 3.05, -4.2]} s={[0.5, 0.35, 0.35]} color="#2a2a3a" line={1} />
</>);
const PaperStack = ({ p }: { p: V3 }) => (<>
  <Box p={[p[0], p[1] + 0.12, p[2]]} s={[2.6, 0.24, 1.9]} color="#f5f7fa" line={1} />
  <Box p={[p[0], p[1] + 0.36, p[2]]} s={[2.6, 0.24, 1.9]} color="#e8ecf2" line={1} />
  <Box p={[p[0], p[1] + 0.6, p[2]]} s={[2.6, 0.24, 1.9]} color="#f5f7fa" line={1} />
</>);

/* =================== S1 0 – 6.62  hook: 260 times =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 6.62, pos: [0, 4.2, 16.6], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.55, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={56} d={46} />
    <Bench />
    <WitnessTable />
    <Person p={[-5.4, 0, -2.8]} h={3.7} look={senator} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[4.6, 0, -2.8]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    <Person p={[0, 0, -3.4]} h={3.7} look={huang} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, sweat: 0.7, lookX: 0 }} />
    {bK > 0.02 ? <group position={[0, 12.7, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "260 TIMES", s: 104, c: "#ffd36a" }, { t: "I DON'T RECALL", s: 76, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 6.62 – 11.75  the counts: 138 + 122 =================== */
const K2: Key[] = [
  { t: 6.62, pos: [-1.2, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 11.75, pos: [-0.8, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 6.92, 7.47, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 9.5, 10.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[6.9, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={58} d={48} />
    <Bench />
    <WitnessTable />
    <Person p={[0, 0, -3.4]} h={3.7} look={huang} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.5, sweat: 0.8, lookX: 0 }} />
    <Person p={[-5.4, 0, -2.8]} h={3.7} look={senator} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -2.8]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 && t < 9.5 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "138 × I DO NOT RECALL", s: 62, c: "#ff9a8a" }, { t: "THE COUNT", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "122 × I DON'T KNOW", s: 62, c: "#ff9a8a" }, { t: "THE COUNT", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 11.75 – 17.74  the 253-page transcript =================== */
const K3: Key[] = [
  { t: 11.75, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 17.74, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 12.05, 12.6, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[12.0, 0.09]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#1d2c49" b="#16233a" unit={2.6} w={58} d={48} />
    <Bench />
    <WitnessTable />
    <PaperStack p={[-3.4, 2.3, -4.2]} />
    <PaperStack p={[3.4, 2.3, -4.2]} />
    <Person p={[0, 0, -3.4]} h={3.7} look={huang} f={f} pose={{ mood: "gulp", arms: "hold", nerv: 0.4, sweat: 0.6, lookX: 0 }} />
    <Person p={[-5.4, 0, -2.8]} h={3.7} look={reporter} f={f} pose={{ mood: "smile", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "253 PAGES", s: 96, c: "#ffd36a" }, { t: "RELEASED FRIDAY", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 17.74 – 25.47  the questions: Alice Huang + chips =================== */
const K4: Key[] = [
  { t: 17.74, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 25.47, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 18.05, 18.6, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 22.1, 22.65, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[18.0, 0.08], [22.1, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={58} d={48} />
    <Bench />
    <WitnessTable />
    <Glow p={[0, 8.6, -9.6]} r={3.0} color="#ffd36a" o={0.3} />
    <Person p={[0, 0, -3.4]} h={3.7} look={huang} f={f} pose={{ mood: "shock", arms: "down", nerv: 0.55, sweat: 0.9, lookX: 0 }} />
    <Person p={[-5.4, 0, -2.8]} h={3.7} look={senator} f={f} pose={{ mood: "angry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
    <Person p={[5.4, 0, -2.8]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 && t < 22.1 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#38b6d9" lines={[{ t: "ALICE HUANG", s: 88, c: "#8ae8ff" }, { t: "THE AFFAIR", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "CHIPS TO CHINA?", s: 88, c: "#ff9a8a" }, { t: "THE SMUGGLING", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 25.47 – 33.48  the admission: chips were smuggled =================== */
const K5: Key[] = [
  { t: 25.47, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 33.48, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 25.77, 26.32, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[25.7, 0.09], [29.6, 0.08]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#241a3e" b="#1a142e" unit={2.6} w={58} d={48} />
    <Bench />
    <WitnessTable />
    <Person p={[0, 0, -3.4]} h={3.9} look={huang} f={f} pose={{ mood: "gulp", arms: "hold", nerv: 0.45, sweat: 0.7, lookX: 0 }} />
    <Person p={[-5.6, 0, -2.8]} h={3.7} look={senator} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -2.8]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "CHIPS WERE SMUGGLED", s: 62, c: "#ffd36a" }, { t: "HE ADMITTED IT", s: 80, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 33.48 – 37.57  Ricketts: I don't believe a single word =================== */
const K6: Key[] = [
  { t: 33.48, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 37.57, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 33.78, 34.33, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[33.7, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1c1430" b="#150e24" unit={2.6} w={58} d={48} />
    <Bench />
    <WitnessTable />
    <Person p={[-3.4, 0, -2.6]} h={3.9} look={ricketts} f={f} pose={{ mood: "angry", arms: "point", armK: 0.95, armR: [0.95, 0.5], lookX: 0.5 }} />
    <Person p={[2.6, 0, -3.4]} h={3.7} look={huang} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.6, sweat: 0.9, lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "I DON'T BELIEVE", s: 72, c: "#ff9a8a" }, { t: "A SINGLE WORD", s: 80, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S7 37.57 – 43.08  Warren: lied to Congress, DOJ referral =================== */
const K7: Key[] = [
  { t: 37.57, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 43.08, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 37.87, 38.42, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[37.8, 0.09]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Bench />
    <WitnessTable />
    <Person p={[-3.4, 0, -2.6]} h={3.9} look={warren} f={f} pose={{ mood: "angry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
    <Person p={[2.6, 0, -3.4]} h={3.7} look={huang} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.5, sweat: 0.8, lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "LIED TO CONGRESS", s: 72, c: "#ffd36a" }, { t: "DOJ REFERRAL", s: 84, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S8 43.08 – 47.49  260 answers, zero credibility + brand =================== */
const K8: Key[] = [
  { t: 43.08, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 47.49, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S8 = ({ t, f }: Ctx) => {
  const sK = seg(t, 43.38, 43.93, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 46.1, 46.65, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[0, 6.8, -10.6]} r={4.4} color="#ff8a3c" o={0.4} />
    {/* dusk skyline — brand sign sits high at y=8.2, clear of every roofline (fb26 lesson) */}
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Building p={[0, 0, -13]} s={[4.2, 5.0, 3]} color="#1a2440" seed={11} />
    <Person p={[-5.2, 0, -5.2]} h={3.85} look={huang} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, sweat: 0.6, lookX: 0.5 }} />
    <Person p={[5.2, 0, -5.2]} h={3.85} look={reporter} f={f} pose={{ mood: "smile", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {sK > 0.02 && t < 46.1 ? <group position={[0, 9.6, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="260 ANSWERS · ZERO CREDIBILITY" bg="#101828" fg="#ffd36a" size={130} frame="#c9a227" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 6.62, 11.75, 17.74, 25.47, 33.48, 37.57, 43.08, 47.49];
export const FbV46: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#121c30">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#121c30" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#16233a" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#121c30">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1a142e" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#150e24">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#121c30" trans="flash">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0c1626" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 6.62 ? "rgba(120,190,255,.06)" : t < 11.75 ? "rgba(120,190,255,.06)" : t < 17.74 ? "rgba(255,200,110,.06)" : t < 25.47 ? "rgba(255,200,110,.06)" : t < 33.48 ? "rgba(120,190,255,.05)" : t < 37.57 ? "rgba(120,190,255,.06)" : t < 43.08 ? "rgba(255,200,110,.05)" : "rgba(255,160,80,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
