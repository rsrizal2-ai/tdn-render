// TDN v21 — "Apple and OpenAI Are Suing Each Other Now":
// Apple sued OpenAI, io Products and ex-Apple engineers Tang Tan and Chang Liu on
// 10 Jul 2026, alleging trade-secret theft to build a secret AI device. On Friday
// 27 Nov 2026 OpenAI countersued in California federal court, alleging Apple stole
// OpenAI's own secrets via a rehired engineer (100+ confidential documents about
// unreleased hardware, per the filing via Reuters), pressured and threatened the
// suppliers both companies share, and runs iCloud/iMessage "trapdoor" employment
// practices. Apple calls the countersuit "a transparent attempt to distract" and
// notes OpenAI was already ordered to stop using Apple's confidential information.
// Both sides requested a jury trial; Apple's case is set for trial 19 Jul 2027.
// The two companies partnered in 2024 to put ChatGPT inside Siri. ALL claims are
// allegations in court filings — framed as such throughout.
// Sources: CNN, TechCrunch, 9to5Mac, Barron's/Reuters, Engadget, Gizmodo,
// MacObserver (Reuters). Verified 29 Nov 2026.
// 9:16 720x1280 30fps, 1905 frames (63.42 s voiceover). Production only — parent releases.
// CUTS = [0, 4.31, 13.84, 28.19, 42.35, 52.64, 63.44].
// S1 hook / S2 Apple struck first / S3 OpenAI fires back + the engineer /
// S4 suppliers + trapdoors / S5 Apple's answer / S6 jury + the courtroom war
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Lectern, PressCam } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const appleExec: Look = { skin: "#f2c894", body: "#26262f", outfit: "suit", tie: "#b03a3a", hair: "short", hairColor: "#c9c9d2", shoe: "#14141f" };
const aiExec: Look = { skin: "#eec39a", body: "#1d3a34", outfit: "suit", tie: "#2f8f6e", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const engineer: Look = { skin: "#e8b98d", body: "#4a4a55", outfit: "hoodie", hair: "short", hairColor: "#3a2c1c", shoe: "#23231f" };
const supplier: Look = { skin: "#f2c894", body: "#37455e", outfit: "suit", tie: "#3f6212", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as TdnV6–TdnV20) ---------- */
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

/* ---------- shared props ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const Stamp: React.FC<{ p: V3; w: number; text: string; color?: string }> = ({ p, w, text, color = "#e5233a" }) => (
  <group position={p} rotation={[0, 0, -0.16]}>
    <CanvasPlane p={[0, 0, 0]} s={[w, w * 0.3]} px={[1024, 307]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.strokeStyle = color; c.lineWidth = 16; c.strokeRect(14, 14, W - 28, H - 28);
      c.fillStyle = color; c.textAlign = "center"; c.textBaseline = "middle";
      let fs = 118; c.font = `900 ${fs}px Inter, Arial`;
      while (c.measureText(text).width > W - 110 && fs > 30) { fs -= 6; c.font = `900 ${fs}px Inter, Arial`; }
      c.fillText(text, W / 2, H / 2 + 4);
    }} />
  </group>
);
/* a glowing AI chip prop */
const Chip: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0, 0]} s={[1.7, 1.7, 0.3]} color="#123524" line={2} />
    <Box p={[0, 0, 0.2]} s={[1.1, 1.1, 0.12]} color="#2f8f6e" line={1} />
    {[-0.6, -0.2, 0.2, 0.6].map((o, i) => (
      <group key={i}>
        <Box p={[o, 1.05, 0]} s={[0.14, 0.45, 0.14]} color="#c9c9d2" line={1} />
        <Box p={[o, -1.05, 0]} s={[0.14, 0.45, 0.14]} color="#c9c9d2" line={1} />
        <Box p={[1.05, o, 0]} s={[0.45, 0.14, 0.14]} color="#c9c9d2" line={1} />
        <Box p={[-1.05, o, 0]} s={[0.45, 0.14, 0.14]} color="#c9c9d2" line={1} />
      </group>
    ))}
  </group>
);
/* a stack of confidential documents */
const DocStack: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 0.25, 0]} s={[1.5, 0.5, 1.05]} color="#e8e4da" line={2} rot={[0, 0.12, 0]} />
    <Box p={[0.06, 0.72, 0]} s={[1.45, 0.45, 1.0]} color="#f5f7fa" line={2} rot={[0, -0.09, 0]} />
    <Box p={[-0.04, 1.16, 0]} s={[1.4, 0.42, 0.95]} color="#e8e4da" line={2} rot={[0, 0.06, 0]} />
    <CanvasPlane p={[0, 0.95, 0.56]} s={[1.15, 0.5]} px={[512, 224]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.fillStyle = "#e5233a"; c.font = "900 74px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText("CONFIDENTIAL", W / 2, H / 2);
    }} />
  </group>
);

/* =================== S1 0 – 4.31  hook: partners in 2024, suing in 2026 =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 19.5], look: [0, 5.2, -8], fov: 60 },
  { t: 4.31, pos: [0, 4.2, 16.8], look: [0, 5.2, -8], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.35, 0.9, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 3.24, 3.7, Easing.out(Easing.back(2.2)));
  const turned = t >= 3.2;
  return (<>
    <Cam t={t} keys={K1} impacts={[[3.3, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#232c3e" b="#1b2333" unit={2.6} w={60} d={52} />
    <Box p={[0, 6.2, -12.5]} s={[30, 12.4, 0.4]} color="#2b3852" line={0} />
    {/* two office camps: the Apple side left, the OpenAI side right */}
    <Box p={[-6.4, 2.6, -10.8]} s={[4.6, 5.2, 0.5]} color="#1a1a22" line={2} />
    <Box p={[6.4, 2.6, -10.8]} s={[4.6, 5.2, 0.5]} color="#12291f" line={2} />
    <Sign p={[-5.9, 6.1, -10.4]} s={[4.4, 0.8]} text="APPLE" bg="#101828" fg="#f5f7fa" size={110} frame="#8a8f9c" />
    <Sign p={[5.9, 6.1, -10.4]} s={[4.4, 0.8]} text="OPENAI" bg="#0d2f1a" fg="#8affc1" size={110} frame="#2f8f6e" />
    {/* the two executives face each other in the middle */}
    <Person p={[-1.8, 0, -6.2]} h={3.9} look={appleExec} f={f} pose={{ mood: turned ? "angry" : "deadpan", arms: turned ? "point" : "down", armK: 0.8, armR: [0.85, 0.5], lookX: 0.55 }} />
    <Person p={[1.8, 0, -6.2]} h={3.9} look={aiExec} f={f} pose={{ mood: turned ? "angry" : "deadpan", arms: turned ? "point" : "down", armK: 0.8, armR: [0.85, 0.5], lookX: -0.55 }} />
    <Sign p={[0, 17.2, -12]} s={[12.4, 0.95]} text="SILICON VALLEY — THIS WEEK" bg="#101828" fg="#8ae8ff" size={88} frame="#38b6d9" />
    {bK > 0.02 ? <group position={[0, 13.1, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={11.6} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "TWO YEARS AGO:", s: 62, c: "#8affc1" }, { t: "PARTNERS", s: 100, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 8.6, -10.2]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={10.6} text="NOW SUING EACH OTHER" /></group> : null}
  </>);
};

/* =================== S2 4.31 – 13.84  July: Apple struck first =================== */
const K2: Key[] = [
  { t: 4.31, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 13.84, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const jK = seg(t, 4.6, 5.15, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 7.5, 8.05, Easing.out(Easing.back(1.7)));
  const gK = seg(t, 12.2, 12.7, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[5.3, 0.08]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="carpet" a="#27334d" b="#202b42" unit={2} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#31405e" line={0} />
    {/* Apple files first, from the lectern */}
    <Lectern p={[-3.6, 0, -5.8]} h={1.7} color="#23232e" label="A" />
    <Person p={[-3.6, 0, -6.9]} h={3.95} look={appleExec} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.7, 1.0], lookX: 0.4 }} />
    {/* the accused side: the AI exec and a former-Apple engineer */}
    <Person p={[3.4, 0, -6.4]} h={3.9} look={aiExec} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.45 }} />
    <Person p={[6.3, 0, -6.8]} h={3.75} look={engineer} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.3 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {jK > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[jK, jK, 1]}><Board p={[0, 0, 0]} w={11.8} lines={[{ t: "JULY 2026", s: 88, c: "#ffd36a" }, { t: "APPLE SUES FIRST", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {cK > 0.02 ? <group position={[1.8, 9.3, -10]} scale={[cK, cK, 1]}><Board p={[0, 0, 0]} w={11.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "THE CHARGE:", s: 62, c: "#ff9a8a" }, { t: "STOLEN TRADE SECRETS", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {gK > 0.02 ? <group position={[5.6, 4.6, -8.6]} scale={[gK, gK, 1]}><Chip p={[0, 0, 0]} s={0.9} /></group> : null}
    {gK > 0.02 ? <group position={[5.6, 6.9, -9.6]} scale={[gK, gK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.9]} text="TO BUILD A SECRET AI GADGET" bg="#0d2f1a" fg="#8affc1" size={84} frame="#2f8f6e" /></group> : null}
    <Glow p={[5.6, 4.6, -8]} r={2.6} color="#2fd46a" o={0.3} />
  </>);
};

/* =================== S3 13.84 – 28.19  Friday: OpenAI fires back, and the engineer who crossed =================== */
const K3: Key[] = [
  { t: 13.84, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 28.19, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const sK = seg(t, 14.1, 14.65, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 16.2, 16.75, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 24.6, 25.15, Easing.out(Easing.back(1.7)));
  const hK = seg(t, 26.8, 27.3, Easing.out(Easing.back(1.7)));
  const cross = clamp(seg(t, 19.6, 22.4));
  return (<>
    <Cam t={t} keys={K3} impacts={[[15.1, 0.09]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    {/* the AI exec files the countersuit */}
    <Person p={[-4.6, 0, -5.6]} h={3.9} look={aiExec} f={f} pose={{ mood: "angry", arms: "point", armK: 0.85, armR: [0.8, 0.7], lookX: 0.5 }} />
    {/* the engineer crosses the floor, documents in hand */}
    <group position={[lerp(-1.6, 4.9, Easing.inOut(Easing.cubic)(cross)), 0, -5.2]}>
      <Person p={[0, 0, 0]} h={3.75} look={engineer} f={f} pose={{ mood: "worry", arms: "down", lookX: cross < 0.5 ? 0.5 : -0.4, walk: cross > 0 && cross < 1 ? t * 5.6 : 0, speed: 1.3, nerv: 0.25 }} />
    </group>
    <group position={[lerp(-0.1, 6.4, Easing.inOut(Easing.cubic)(cross)), 0, -4.4]}>
      <DocStack p={[0, 0, 0]} />
    </group>
    {sK > 0.02 ? <group position={[0, 13.6, -10.5]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="FRIDAY — OPENAI FIRES BACK" bg="#2a0f14" fg="#ff9a8a" size={84} frame="#e5233a" /></group> : null}
    {/* the countersuit board renders as a DOM overlay in the root component:
        this scene's 3D canvas texture resolved too slowly in the swangle lane
        (stills + first render both showed it striped until ~26 s) */}
    {dK > 0.02 ? <group position={[-2.2, 6.6, -9.8]} scale={[dK, dK, 1]}><Board p={[0, 0, 0]} w={10.4} bg="#1d1608" frame="#c9a227" lines={[{ t: "100+ CONFIDENTIAL", s: 76, c: "#ffd36a" }, { t: "DOCUMENTS CARRIED OUT", s: 58, c: "#f5f7fa" }]} /></group> : null}
    {hK > 0.02 ? <group position={[3.4, 3.3, -9.6]} scale={[hK, hK, 1]}><Sign p={[0, 0, 0]} s={[9.2, 0.9]} text="ABOUT UNRELEASED HARDWARE" bg="#101828" fg="#8ae8ff" size={80} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S4 28.19 – 42.35  pressure on suppliers, then the trapdoor =================== */
const K4: Key[] = [
  { t: 28.19, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 42.35, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const pK = seg(t, 29.5, 30.05, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 32.9, 33.4, Easing.out(Easing.back(1.7)));
  const tK = seg(t, 35.8, 36.3, Easing.out(Easing.back(1.7)));
  const fK = seg(t, 38.6, 39.1, Easing.out(Easing.back(1.7)));
  const aK = seg(t, 40.9, 41.4, Easing.out(Easing.back(2.2)));
  const trap = t >= 36.17;
  return (<>
    <Cam t={t} keys={K4} impacts={[[36.2, 0.1], [41.0, 0.08]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#2b1d24" b="#21161c" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3d2430" line={0} />
    {/* phase A: Apple leans on the two suppliers both companies share */}
    {t < 34.7 ? <>
      <Person p={[-5.2, 0, -5.8]} h={3.95} look={appleExec} f={f} pose={{ mood: "angry", arms: "point", armK: 0.9, armR: [0.75, 0.9], lookX: 0.5 }} />
      <Box p={[1.2, 0.85, -6.4]} s={[3.4, 1.7, 1.6]} color="#4a3620" line={2} />
      <Person p={[1.2, 0, -7.6]} h={3.7} look={supplier} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.35 }} />
      <Box p={[6.6, 0.85, -6.4]} s={[3.4, 1.7, 1.6]} color="#4a3620" line={2} />
      <Person p={[6.6, 0, -7.6]} h={3.7} look={supplier} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.55, nerv: 0.35 }} />
      <Sign p={[1.2, 5.6, -8.2]} s={[3.6, 0.72]} text="SUPPLIER" bg="#101828" fg="#ffd36a" size={92} frame="#c9a227" />
      <Sign p={[6.6, 5.6, -8.2]} s={[3.6, 0.72]} text="SUPPLIER" bg="#101828" fg="#ffd36a" size={92} frame="#c9a227" />
    </> : <>
      {/* phase B: the trapdoor — an employee, a pit in the floor, an accusation */}
      <Box p={[2.4, 0.03, -5.2]} s={[2.6, 0.06, 2.6]} color={trap ? "#04060a" : "#3a2c33"} line={trap ? 0 : 2} />
      {trap ? <Glow p={[2.4, 0.4, -4.6]} r={1.8} color="#e5233a" o={0.35} /> : null}
      <Person p={[2.4, trap ? -0.55 : 0, -5.2]} h={3.75} look={engineer} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.4 }} />
      <Person p={[-4.6, 0, -5.6]} h={3.9} look={aiExec} f={f} pose={{ mood: "angry", arms: "point", armK: 0.85, armR: [0.8, 0.7], lookX: 0.5 }} />
      <DocStack p={[-1.2, 0, -4.2]} />
    </>}
    {t < 34.7 && pK > 0.02 ? <group position={[0, 13.3, -10.4]} scale={[pK, pK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "PRESSURED + THREATENED", s: 72, c: "#ff9a8a" }, { t: "THE SHARED SUPPLIERS", s: 66, c: "#f5f7fa" }]} /></group> : null}
    {t < 34.7 && sK > 0.02 ? <group position={[0.8, 9.6, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.6, 0.95]} text="TO STRANGLE THE DEVICE PLANS" bg="#101828" fg="#ffd36a" size={80} frame="#c9a227" /></group> : null}
    {t >= 34.7 && tK > 0.02 ? <group position={[0, 13.3, -10.4]} scale={[tK, tK, 1]}><Board p={[0, 0, 0]} w={11.8} bg="#160d18" frame="#e5233a" lines={[{ t: "THE “TRAPDOOR” CLAIM", s: 72, c: "#ff9a8a" }, { t: "SET FOR PEOPLE WHO LEAVE", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {t >= 34.7 && fK > 0.02 ? <group position={[-1.6, 9.8, -10]} scale={[fK, fK, 1]}><Sign p={[0, 0, 0]} s={[12.8, 0.95]} text="WORK FILES → PERSONAL ACCOUNTS" bg="#101828" fg="#8ae8ff" size={78} frame="#38b6d9" /></group> : null}
    {t >= 34.7 && aK > 0.02 ? <group position={[3.2, 6.4, -9.4]} scale={[aK, aK, 1]}><Stamp p={[0, 0, 0]} w={8.2} text="ACCUSED OF THEFT" /></group> : null}
  </>);
};

/* =================== S5 42.35 – 52.64  Apple's answer =================== */
const K5: Key[] = [
  { t: 42.35, pos: [0, 4.4, 16.6], look: [0, 4.6, -6], fov: 60 },
  { t: 52.64, pos: [0, 4.3, 14.6], look: [0, 4.6, -6], fov: 56 },
];
const S5 = ({ t, f }: Ctx) => {
  const qK = seg(t, 43.5, 44.05, Easing.out(Easing.back(1.7)));
  const aK = seg(t, 44.5, 45.0, Easing.out(Easing.back(1.7)));
  const oK = seg(t, 48.2, 48.75, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 49.1, 49.6, Easing.out(Easing.back(2.2)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[49.2, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#232c3e" b="#1b2333" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2b3852" line={0} />
    {/* Apple answers at the lectern, press in front */}
    <Lectern p={[0, 0, -5.8]} h={1.7} color="#23232e" label="A" />
    <Person p={[0, 0, -6.9]} h={3.95} look={appleExec} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.7, 0.9], lookX: 0 }} />
    <PressCam p={[-4.4, 1.1, -1.6]} s={1.15} />
    <PressCam p={[4.4, 1.1, -1.6]} s={1.15} />
    <PressCam p={[0, 0.9, -0.6]} s={1.0} />
    {qK > 0.02 && t < 48.15 ? <group position={[0, 13.2, -10.5]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#8a8f9c" lines={[{ t: "“A TRANSPARENT ATTEMPT", s: 64, c: "#f5f7fa" }, { t: "TO DISTRACT”", s: 72, c: "#ffd36a" }]} /></group> : null}
    {aK > 0.02 && t < 48.1 ? <group position={[0, 9.9, -10.2]} scale={[aK, aK, 1]}><Sign p={[0, 0, 0]} s={[10.4, 0.9]} text="— APPLE, ON THE COUNTERSUIT" bg="#101828" fg="#ffd36a" size={84} frame="#c9a227" /></group> : null}
    {oK > 0.02 ? <group position={[0, 10.6, -10.3]} scale={[oK, oK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "THE COURT HAS ALREADY ORDERED:", s: 54, c: "#8ae8ff" }, { t: "OPENAI — STOP USING", s: 68, c: "#f5f7fa" }, { t: "APPLE'S CONFIDENTIAL INFORMATION", s: 50, c: "#ffd36a" }]} /></group> : null}
    {stK > 0.02 ? <group position={[4.1, 6.2, -9.2]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={7.2} text="COURT ORDER" color="#38b6d9" /></group> : null}
  </>);
};

/* =================== S6 52.64 – 63.44  a jury will decide: partners to courtroom war =================== */
const K6: Key[] = [
  { t: 52.64, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 63.44, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const jK = seg(t, 52.95, 53.5, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 57.9, 58.45, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 61.6, 62.1, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* courtroom columns */}
    <Cyl p={[-7.6, 4.6, -10.2]} rt={0.55} rb={0.7} h={9.2} color="#8a8f9c" line={2} />
    <Cyl p={[7.6, 4.6, -10.2]} rt={0.55} rb={0.7} h={9.2} color="#8a8f9c" line={2} />
    <Box p={[-7.6, 9.5, -10.2]} s={[2.2, 0.6, 1.2]} color="#6d727e" line={2} />
    <Box p={[7.6, 9.5, -10.2]} s={[2.2, 0.6, 1.2]} color="#6d727e" line={2} />
    {/* the two camps stand apart, facing the court */}
    <Person p={[-3.6, 0, -5.8]} h={3.9} look={appleExec} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.3 }} />
    <Person p={[3.6, 0, -5.8]} h={3.9} look={aiExec} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.3 }} />
    {/* one top board, two phases: the jury -> the trial date */}
    {jK > 0.02 ? <group position={[0, 13.3, -10.5]} scale={[jK, jK, 1]}><Board p={[0, 0, 0]} w={12.0}
      bg={t < 55.4 ? "#101828" : "#1d1608"} frame={t < 55.4 ? "#c9a227" : "#ffd36a"}
      lines={t < 55.4
        ? [{ t: "BOTH SIDES", s: 72, c: "#f5f7fa" }, { t: "WANT A JURY", s: 84, c: "#ffd36a" }]
        : [{ t: "FIRST TRIAL — JULY 2027", s: 68, c: "#ffd36a" }, { t: "APPLE'S CASE GOES FIRST", s: 54, c: "#f5f7fa" }]} /></group> : null}
    {qK > 0.02 ? <group position={[0, 9.7, -10.1]} scale={[qK, qK, 1]}><Sign p={[0, 0, 0]} s={[12.6, 1.0]} text="WHO STOLE WHAT?" bg="#2a0f14" fg="#ff9a8a" size={92} frame="#e5233a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 6.9, -9.9]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 4.31, 13.84, 28.19, 42.35, 52.64, 63.44];
export const TdnV21: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#141d2e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#141f36" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#101c30">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d1016" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#141d2e">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0c1626" trans="whip">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 4.31 ? "rgba(255,200,110,.06)" : t < 13.84 ? "rgba(120,190,255,.06)" : t < 28.19 ? "rgba(255,90,80,.06)" : t < 42.35 ? "rgba(255,120,100,.06)" : t < 52.64 ? "rgba(255,200,110,.05)" : "rgba(120,190,255,.06)"} />
      {/* S1 chip: what this is */}
      {t > 0.4 && t < 2.6 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center" }}>
          <span style={{ display: "inline-block", background: "rgba(10,16,30,.88)", color: "#ffd36a", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 46, padding: "16px 30px", borderRadius: 18 }}>
            TECH'S BIGGEST FIGHT GOES TO COURT
          </span>
        </div>
      ) : null}
      {/* S3 countersuit board as a DOM overlay (the 3D texture resolved too slowly) */}
      {t > 16.2 && t < 28.19 ? (
        <div style={{ position: "absolute", left: "5%", right: "5%", top: "18.5%", textAlign: "center", background: "#160d18", border: "6px solid #e5233a", borderRadius: 18, padding: "28px 8px", transform: `scale(${seg(t, 16.2, 16.75, Easing.out(Easing.back(1.7)))})` }}>
          <div style={{ color: "#ff9a8a", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 46, lineHeight: 1.15 }}>THE COUNTERSUIT:</div>
          <div style={{ color: "#f5f7fa", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 60, lineHeight: 1.15 }}>APPLE STOLE OURS</div>
        </div>
      ) : null}
      <Captions />
    </AbsoluteFill>
  );
};
