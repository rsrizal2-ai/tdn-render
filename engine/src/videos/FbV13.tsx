// FB REEL #13 — "125,000 Files Stolen":
// Hackers using AI-enabled tools breached Canadian government data. PM Mark
// Carney confirmed Tue 1 Dec 2026 some government data was compromised
// (Reuters; AP). At least 125,000 files containing military/commercial
// information stolen from the export-control system NEXCOL (Foreign Affairs
// Minister Anita Anand; CBC sources). ~4,600 individuals/organisations
// affected, all being contacted. Breach discovered 25 Nov; NEXCOL offline,
// services restored 28 Nov. Numerous ministries affected, websites shut
// incl. a National Defence recruitment site (Defence Minister David
// McGuinty). Attackers NOT identified, exact data taken not specified.
// Verified 2 Dec 2026 (Reuters; Al Jazeera; Global Affairs Canada statement).
// 9:16 720x1280 30fps, 1342 frames (44.65 s voiceover). Production only — parent releases.
// CUTS = [0, 3.31, 8.25, 13.26, 19.56, 24.28, 29.57, 36.26, 44.65].
// S1 hook / S2 Carney confirms / S3 NEXCOL / S4 the files / S5 4,600 affected / S6 timeline / S7 ministries / S8 unknown + closing
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, Desk, Calendar, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant, Monitor } from "../style/props";
import { Cam, Key, Building } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const pm: Look = { skin: "#e8b98d", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#4a4a58", shoe: "#0c0c12" };
const minister: Look = { skin: "#d9a06a", body: "#5e2a2a", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const analyst: Look = { skin: "#c98f5f", body: "#2a3a5e", outfit: "suit", tie: "#2f8f6e", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const citizen: Look = { skin: "#f2c894", body: "#2c4a6e", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const shadow: Look = { skin: "#3a3a48", body: "#0c0c12", outfit: "suit", tie: "#0c0c12", hair: "short", hairColor: "#0c0c12", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV03) ---------- */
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

/* ---------- shared props (same as FbV03) ---------- */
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
/* a stack of paper files on a desk */
const FileStack: React.FC<{ p: V3; n?: number }> = ({ p, n = 6 }) => (
  <group position={p}>
    {Array.from({ length: n }, (_, i) => <Box key={i} p={[((i * 37) % 5) * 0.06 - 0.12, 0.09 + i * 0.18, ((i * 53) % 5) * 0.05 - 0.1]} s={[2.6, 0.16, 1.9]} color={i % 2 ? "#f7f2e6" : "#e8eef8"} line={1} />)}
    <Box p={[0, 0.09 + n * 0.18 + 0.08, 0]} s={[2.6, 0.14, 1.9]} color="#e5233a" line={1} />
  </group>
);
/* server rack: dark tower with blinking lights (deterministic blink from t) */
const ServerRack: React.FC<{ p: V3; t: number }> = ({ p, t }) => (
  <group position={p}>
    <Box p={[0, 3.0, 0]} s={[2.6, 6.0, 1.4]} color="#1b1f33" line={2} />
    {[0.8, 2.0, 3.2, 4.4, 5.2].map((y, i) => (
      <Box key={i} p={[-0.6, y, 0.72]} s={[0.5, 0.28, 0.04]} color={Math.sin(t * 3 + i * 2.1) > 0 ? "#2fd46a" : "#e5233a"} line={0} />
    ))}
    {[0.8, 2.0, 3.2, 4.4, 5.2].map((y, i) => (
      <Box key={"b" + i} p={[0.5, y, 0.72]} s={[1.1, 0.28, 0.04]} color="#2c3550" line={0} />
    ))}
  </group>
);

/* =================== S1 0 – 3.31  hook: 125,000 files stolen =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 3.31, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 2.0, 2.55, Easing.out(Easing.back(2.2)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[2.0, 0.09]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#0d1a2e" b="#0a1424" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#101d33" line={0} />
    <ServerRack p={[-6.4, 0, -6.2]} t={t} />
    <ServerRack p={[6.4, 0, -6.2]} t={t} />
    <ServerRack p={[0, 0, -7.6]} t={t} />
    <Person p={[-4.4, 0, -4.6]} h={3.85} look={analyst} f={f} pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.4, 0, -4.6]} h={3.85} look={minister} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3, nerv: 0.25 }} />
    {b0K > 0.02 && t < 2.0 ? <group position={[0, 13.4, -10.4]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "125,000 FILES", s: 88, c: "#ff3b3b" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 7.2, -9.0]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="STOLEN" /></group> : null}
  </>);
};

/* =================== S2 3.31 – 8.25  Carney confirms =================== */
const K2: Key[] = [
  { t: 3.31, pos: [-1.2, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 8.25, pos: [-0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const sK = seg(t, 3.46, 4.01, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 5.45, 6.0, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#14263e" b="#101e33" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Desk p={[0, 0, -5.2]} w={5.2} />
    <Monitor p={[-2.2, 1.1, -5.6]} s={1.4} screen="#1c2a5a" />
    <Monitor p={[2.2, 1.1, -5.6]} s={1.4} screen="#3a0f14" />
    <Person p={[0, 0, -4.2]} h={4.1} look={pm} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.3 }} />
    <Person p={[-5.8, 0, -5.4]} h={3.85} look={analyst} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.25 }} />
    <Person p={[5.8, 0, -5.4]} h={3.85} look={minister} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.25 }} />
    {sK > 0.02 && t < 5.45 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.4, 0.95]} text="PRIME MINISTER CARNEY" bg="#101828" fg="#ffd36a" size={100} frame="#c9a227" /></group> : null}
    {bK > 0.02 ? <group position={[0, 10.0, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "HACKERS BROKE IN", s: 64, c: "#ff9a8a" }, { t: "WITH AI TOOLS", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 8.25 – 13.26  the target: NEXCOL =================== */
const K3: Key[] = [
  { t: 8.25, pos: [1.2, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 13.26, pos: [0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const sK = seg(t, 8.8, 9.35, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 11.35, 11.9, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 12.38, 12.93, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#0d1a2e" b="#0a1424" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#101d33" line={0} />
    <Desk p={[0, 0, -5.2]} w={6.4} />
    <Monitor p={[0, 1.1, -5.6]} s={2.2} screen="#0d2f47" />
    <FileStack p={[-5.2, 0, -5.2]} n={5} />
    <FileStack p={[5.2, 0, -5.2]} n={5} />
    <Person p={[-4.4, 0, -4.4]} h={3.85} look={analyst} f={f} pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.4, 0, -4.4]} h={3.85} look={minister} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {sK > 0.02 && t < 11.35 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[9.4, 0.95]} text="NEXCOL" bg="#0d2f47" fg="#8ae8ff" size={96} frame="#38b6d9" /></group> : null}
    {bK > 0.02 && t < 12.38 ? <group position={[0, 10.0, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "EXPORT + IMPORT", s: 64, c: "#ffd36a" }, { t: "PERMITS", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 ? <group position={[0, 6.6, -9.4]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[10.4, 0.95]} text="MILITARY GOODS" bg="#101828" fg="#ffd36a" size={110} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S4 13.26 – 19.56  the files: military + commercial =================== */
const K4: Key[] = [
  { t: 13.26, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 19.56, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 16.56, 17.11, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 17.54, 18.09, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[18.9, 0.08]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#1a1214" b="#140d0f" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3d1a22" line={0} />
    <Desk p={[0, 0, -5.2]} w={7.0} />
    <FileStack p={[-5.6, 0, -5.2]} n={7} />
    <FileStack p={[0, 1.1, -5.2]} n={7} />
    <FileStack p={[5.6, 0, -5.2]} n={7} />
    <Glow p={[0, 3.4, -5.2]} r={4.0} color="#ff3b3b" o={0.22} />
    <Person p={[-6.4, 0, -4.4]} h={3.85} look={analyst} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.3, nerv: 0.25 }} />
    <Person p={[6.4, 0, -4.4]} h={3.85} look={minister} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "125,000 FILES", s: 88, c: "#ff3b3b" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 10.0, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "MILITARY + COMMERCIAL", s: 56, c: "#ffd36a" }]} /></group> : null}
  </>);
};

/* =================== S5 19.56 – 24.28  4,600 affected =================== */
const K5: Key[] = [
  { t: 19.56, pos: [-1.0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 24.28, pos: [-0.6, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 19.78, 20.33, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 23.56, 24.11, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#14263e" b="#101e33" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Person p={[-6.4, 0, -5.4]} h={3.85} look={citizen} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.25 }} />
    <Person p={[-2.2, 0, -5.0]} h={3.85} look={analyst} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.3, hunch: 0.25 }} />
    <Person p={[2.2, 0, -5.0]} h={3.85} look={minister} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.3, hunch: 0.25 }} />
    <Person p={[6.4, 0, -5.4]} h={3.85} look={citizen} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.25 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 23.56 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "4,600 AFFECTED", s: 76, c: "#ffd36a" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 10.0, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "ALL BEING CONTACTED", s: 56, c: "#8ae8ff" }]} /></group> : null}
  </>);
};

/* =================== S6 24.28 – 29.57  timeline: found Nov 25, restored Nov 28 =================== */
const K6: Key[] = [
  { t: 24.28, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 29.57, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 24.78, 25.33, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 26.8, 27.35, Easing.out(Easing.back(2.2)));
  const b2K = seg(t, 28.09, 28.64, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#0d2f47" b="#0a2438" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d3a52" line={0} />
    <Calendar p={[-4.6, 6.4, -9.6]} month="NOV" day="25" s={2.6} />
    <Calendar p={[4.6, 6.4, -9.6]} month="NOV" day="28" s={2.6} mark="OK" markK={1} />
    <Person p={[-5.4, 0, -5.4]} h={3.85} look={analyst} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -5.4]} h={3.85} look={minister} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 26.8 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "FOUND NOV 25", s: 72, c: "#ff9a8a" }]} /></group> : null}
    {stK > 0.02 && t < 28.09 ? <group position={[0, 10.0, -10]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={11.0} text="OFFLINE" /></group> : null}
    {b2K > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "RESTORED NOV 28", s: 68, c: "#8affc1" }]} /></group> : null}
  </>);
};

/* =================== S7 29.57 – 36.26  ministries hit, websites shut =================== */
const K7: Key[] = [
  { t: 29.57, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 36.26, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 31.73, 32.28, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 32.77, 33.32, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 35.01, 35.56, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#14263e" b="#101e33" unit={2.6} w={60} d={52} />
    <Building p={[-8.0, 0, -8.5]} s={[6, 11, 5]} color="#232038" seed={2} lit={0.3} />
    <Building p={[0, 0, -9.5]} s={[7, 14, 5]} color="#1d2c49" seed={3} lit={0.35} />
    <Building p={[8.0, 0, -8.5]} s={[6, 9, 5]} color="#2c2418" seed={4} lit={0.25} />
    <Glow p={[0, 8.5, -9.0]} r={3.0} color="#ff3b3b" o={0.25} />
    <Person p={[-5.4, 0, -5.4]} h={3.85} look={analyst} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.3 }} />
    <Person p={[5.4, 0, -5.4]} h={3.85} look={minister} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    {bK > 0.02 && t < 32.77 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "MINISTRIES HIT", s: 72, c: "#ff9a8a" }]} /></group> : null}
    {b2K > 0.02 && t < 35.01 ? <group position={[0, 10.0, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "WEBSITES SHUT DOWN", s: 56, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 6.6, -9.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.4, 0.95]} text="DEFENCE RECRUITMENT SITE" bg="#101828" fg="#ffd36a" size={90} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S8 36.26 – 44.65  who did it? nobody knows =================== */
const K8: Key[] = [
  { t: 36.26, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 44.65, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S8 = ({ t, f }: Ctx) => {
  const bK = seg(t, 36.5, 37.05, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 38.0, 38.55, Easing.out(Easing.back(2.2)));
  const b2K = seg(t, 39.42, 39.97, Easing.out(Easing.back(1.7)));
  const b3K = seg(t, 42.07, 42.62, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 43.42, 43.97, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#0d1a2e" b="#0a1424" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#101d33" line={0} />
    <Glow p={[0, 6.0, -9.5]} r={3.5} color="#8a8a96" o={0.3} />
    <Person p={[0, 0, -5.2]} h={4.2} look={shadow} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Person p={[-6.0, 0, -5.4]} h={3.85} look={analyst} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[6.0, 0, -5.4]} h={3.85} look={minister} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    {bK > 0.02 && t < 39.42 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "WHO DID IT?", s: 84, c: "#ffd36a" }]} /></group> : null}
    {stK > 0.02 && t < 39.42 ? <group position={[0, 7.2, -9.0]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={11.0} text="UNKNOWN" /></group> : null}
    {b2K > 0.02 && t < 42.07 ? <group position={[0, 10.0, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "125,000 FILES, GONE", s: 60, c: "#ff9a8a" }]} /></group> : null}
    {b3K > 0.02 && t < 43.42 ? <group position={[0, 6.6, -9.4]} scale={[b3K, b3K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "NOBODY KNOWS", s: 64, c: "#8ae8ff" }, { t: "WHO HAS THEM", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {/* brand sign rides high: the shadow figure (h 4.2) hid it at y 3.0 — found on final MP4 frame check */}
    {brandK > 0.02 ? <group position={[0, 5.4, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 3.31, 8.25, 13.26, 19.56, 24.28, 29.57, 36.26, 44.65];
export const FbV13: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1424">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101e33" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0a1424" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#140d0f" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#101e33">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a2438" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#101e33" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0a1424">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 3.31 ? "rgba(120,190,255,.06)" : t < 8.25 ? "rgba(255,200,110,.06)" : t < 13.26 ? "rgba(120,190,255,.06)" : t < 19.56 ? "rgba(255,80,80,.06)" : t < 24.28 ? "rgba(120,190,255,.06)" : t < 29.57 ? "rgba(255,200,110,.06)" : t < 36.26 ? "rgba(120,190,255,.06)" : "rgba(120,190,255,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
