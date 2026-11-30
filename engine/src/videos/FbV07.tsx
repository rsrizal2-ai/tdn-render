// FB REEL #7 — "Hackers Used AI to Break Into the SAT — Right Before College Deadlines":
// The College Board confirmed Fri 27 Nov 2026 that hackers got into the
// systems students use to create accounts and submit CSS Profile
// financial-aid applications. Students first reported unexpected password
// changes on Thanksgiving (26 Nov). Attackers accessed basic account info
// (names, emails) for a small subset of users and triggered password
// resets. The Board's preliminary assessment: "sophisticated AI tools"
// were used — reportedly the open-source ARTEX framework — to find a
// vulnerability in a professional-account signup page. New account
// registration and the CSS Profile form are temporarily offline, with some
// financial-aid deadlines as early as 1 Dec. Test scores were not
// accessed, the Board says. A linked third-party vendor that stores
// financial-aid documents was also breached, under investigation.
// Payoff: the hackers went for the money form, not test answers.
// Sources: NPR/KDLG 29 Nov 2026; BleepingComputer 28 Nov 2026. Verified
// 1 Dec 2026. CAUTION: the AI/ARTEX claim is the Board's preliminary
// assessment only ("the College Board says" / "reportedly"); the
// vendor-breach exposure is at-risk, not confirmed stolen; no victim count.
// 9:16 720x1280 30fps, 1305 frames (43.42 s voiceover). Production only — parent releases.
// CUTS = [0, 3.91, 11.44, 19.69, 27.83, 31.62, 43.42].
// S1 hook / S2 the confirmation / S3 the AI break-in / S4 offline + deadlines /
// S5 the vendor breach / S6 the payoff: the money form
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const student: Look = { skin: "#e8b98d", body: "#2c4a6e", outfit: "shirt", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const official: Look = { skin: "#d9a06a", body: "#1d2f4d", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const hacker: Look = { skin: "#c98f5f", body: "#1a1a22", outfit: "shirt", hair: "short", hairColor: "#0c0c12", shoe: "#0c0c12" };
const parent: Look = { skin: "#f2c894", body: "#5e2a2a", outfit: "shirt", hair: "short", hairColor: "#3a2c1c", shoe: "#0c0c12" };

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
/* a laptop: base + tilted screen with a glowing display */
const Laptop: React.FC<{ p: V3; screen?: string; glow?: string }> = ({ p, screen = "#2f6fb2", glow = "#8ae8ff" }) => (
  <group position={p}>
    <Box p={[0, 0.9, 0]} s={[3.4, 0.18, 2.4]} color="#2c2c38" line={2} />
    <Box p={[0, 2.1, -0.9]} s={[3.4, 2.4, 0.16]} color="#14141f" line={2} rot={[-0.22, 0, 0]} />
    <CanvasPlane p={[0, 2.12, -0.78]} s={[3.0, 2.0]} px={[512, 341]} rot={[-0.22, 0, 0]} draw={(c, W, H) => {
      c.fillStyle = screen; c.fillRect(0, 0, W, H);
      c.strokeStyle = glow; c.lineWidth = 6;
      for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(30, 60 + i * 52); c.lineTo(30 + 120 + ((i * 97) % 260), 60 + i * 52); c.stroke(); }
    }} />
    <Glow p={[0, 2.1, 0.2]} r={2.2} color={glow} o={0.22} />
  </group>
);
/* a filing cabinet with labelled drawers */
const Cabinet: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 2.2, 0]} s={[3.2, 4.4, 1.6]} color="#3a4a63" line={2} />
    {[0, 1, 2].map((i) => (
      <group key={i}>
        <Box p={[0, 1.1 + i * 1.45, 0.85]} s={[2.7, 1.15, 0.08]} color="#2c3a52" line={1} />
        <Box p={[0, 1.1 + i * 1.45, 0.92]} s={[0.9, 0.14, 0.06]} color="#c9a227" line={1} />
      </group>
    ))}
  </group>
);

/* =================== S1 0 – 3.91  hook: the SAT was hacked, by AI =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 3.91, pos: [0, 4.2, 16.0], look: [0, 4.4, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const aK = seg(t, 1.42, 1.97, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 3.15, 3.7, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.08]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#101d33" line={0} />
    {/* a student at a desk at night, laptop flashing a password warning */}
    <Box p={[-1.2, 1.0, -5.2]} s={[5.2, 2.0, 2.2]} color="#5a3a1e" line={2} />
    <Laptop p={[0.4, 2.0, -5.0]} screen="#2a0f14" glow="#ff5a4c" />
    <Person p={[-3.6, 2.0, -5.0]} h={3.85} look={student} f={f} pose={{ mood: "shock", arms: "up", armK: 0.8, armR: [0.4, 1.3], lookX: 0.5, nerv: 0.4 }} />
    <Person p={[4.6, 0, -4.6]} h={3.7} look={parent} f={f} pose={{ mood: "worry", arms: "head", armK: 0.7, lookX: -0.5, nerv: 0.35 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 1.42 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "THE SAT WAS", s: 72, c: "#ff9a8a" }, { t: "HACKED", s: 96, c: "#ff3b3b" }]} /></group> : null}
    {aK > 0.02 && t < 3.15 ? <group position={[0, 10.0, -10]} scale={[aK, aK, 1]}><Board p={[0, 0, 0]} w={10.6} bg="#160d18" frame="#8a7bff" lines={[{ t: "BY AI", s: 108, c: "#c9b8ff" }]} /></group> : null}
    {dK > 0.02 ? <group position={[0, 6.6, -9.6]} scale={[dK, dK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#1d1608" frame="#c9a227" lines={[{ t: "DAYS BEFORE", s: 68, c: "#ffd36a" }, { t: "COLLEGE DEADLINES", s: 62, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 3.91 – 11.44  the College Board confirms =================== */
const K2: Key[] = [
  { t: 3.91, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 11.44, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 4.05, 4.6, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 9.89, 10.44, Easing.out(Easing.back(2.2)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[4.1, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    {/* the College Board office: official at a desk, monitors behind */}
    <Box p={[-4.4, 1.0, -5.4]} s={[4.6, 2.0, 2.0]} color="#5a3a1e" line={2} />
    <Laptop p={[-3.4, 2.0, -5.2]} screen="#0d2f47" glow="#8ae8ff" />
    <Box p={[4.4, 5.6, -8.6]} s={[5.4, 3.0, 0.3]} color="#101d33" line={2} />
    <CanvasPlane p={[4.4, 5.6, -8.4]} s={[5.0, 2.6]} px={[512, 266]} draw={(c, W, H) => {
      c.fillStyle = "#0d2f47"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#ff5a4c"; c.font = "900 64px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText("BREACH", W / 2, H / 2 - 40);
      c.fillStyle = "#f5f7fa"; c.font = "900 44px Inter, Arial"; c.fillText("CONFIRMED FRIDAY", W / 2, H / 2 + 44);
    }} />
    <Person p={[-2.2, 2.0, -5.0]} h={3.85} look={official} f={f} pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -4.6]} h={3.7} look={student} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3, nerv: 0.3 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 9.89 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#38b6d9" lines={[{ t: "COLLEGE BOARD", s: 72, c: "#8ae8ff" }, { t: "CONFIRMS THE BREACH", s: 58, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 7.2, -9.4]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.0} text="PASSWORDS CHANGED" /></group> : null}
  </>);
};

/* =================== S3 11.44 – 19.69  AI tools found the flaw =================== */
const K3: Key[] = [
  { t: 11.44, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 19.69, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 15.27, 15.82, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 16.78, 17.33, Easing.out(Easing.back(1.7)));
  const fK = seg(t, 17.9, 18.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[15.3, 0.09]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#0f1624" b="#0a101d" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#101d33" line={0} />
    {/* a dark room: hooded figure at a glowing terminal, code on the wall */}
    <Box p={[-4.4, 1.0, -5.4]} s={[4.6, 2.0, 2.0]} color="#1a1a22" line={2} />
    <Laptop p={[-3.4, 2.0, -5.2]} screen="#0d2f1a" glow="#2fd46a" />
    <CanvasPlane p={[4.6, 5.8, -8.6]} s={[6.4, 3.4]} px={[640, 340]} frame="#2fd46a" draw={(c, W, H) => {
      c.fillStyle = "#0d1a12"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#2fd46a"; c.font = "900 52px Inter, Arial"; c.textAlign = "left"; c.textBaseline = "middle";
      c.fillText("> scan signup page", 30, 60);
      c.fillText("> flaw found", 30, 140);
      c.fillStyle = "#ff5a4c"; c.fillText("> access granted", 30, 220);
      c.fillStyle = "#8ae8ff"; c.fillText("> AI AGENT ACTIVE", 30, 300);
    }} />
    <Person p={[-2.2, 2.0, -5.0]} h={3.85} look={hacker} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Glow p={[-3.4, 3.4, -4.4]} r={3.0} color="#2fd46a" o={0.22} />
    {bK > 0.02 && t < 16.78 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#160d18" frame="#8a7bff" lines={[{ t: "AI TOOLS", s: 88, c: "#c9b8ff" }, { t: "FOUND THE FLAW", s: 62, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 17.9 ? <group position={[0, 9.8, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[8.0, 0.95]} text="REPORTEDLY: ARTEX" bg="#101828" fg="#ffd36a" size={92} frame="#c9a227" /></group> : null}
    {fK > 0.02 ? <group position={[0, 6.4, -9.6]} scale={[fK, fK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#38b6d9" lines={[{ t: "A FLAW IN A", s: 68, c: "#8ae8ff" }, { t: "SIGN-UP PAGE", s: 68, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 19.69 – 27.83  registration offline, deadlines 1 Dec =================== */
const K4: Key[] = [
  { t: 19.69, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 27.83, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 19.86, 20.41, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 22.5, 23.05, Easing.out(Easing.back(1.7)));
  const tK = seg(t, 25.52, 26.07, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[19.9, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    {/* a wall calendar stuck on December 1, a form stamped OFFLINE */}
    <CanvasPlane p={[-4.6, 6.2, -9.6]} s={[5.6, 5.15]} px={[512, 471]} frame="#e5233a" draw={(c, W, H) => {
      c.fillStyle = "#f5f7fa"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#e5233a"; c.fillRect(0, 0, W, 108);
      c.fillStyle = "#ffffff"; c.font = "900 62px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText("DECEMBER", W / 2, 56);
      c.fillStyle = "#14141f"; c.font = "900 150px Inter, Arial"; c.fillText("1", W / 2, 245);
      c.fillStyle = "#e5233a"; c.font = "900 47px Inter, Arial"; c.fillText("DEADLINES", W / 2, H - 52);
    }} />
    <Box p={[4.6, 3.4, -6.4]} s={[4.6, 3.2, 0.3]} color="#f5f7fa" line={2} rot={[0, 0, 0.06]} />
    <CanvasPlane p={[4.6, 3.4, -6.2]} s={[4.2, 2.8]} px={[512, 341]} rot={[0, 0, 0.06]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H);
      c.fillStyle = "#14141f"; c.font = "900 56px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText("CSS PROFILE", W / 2, 70);
      c.fillText("FINANCIAL AID", W / 2, 140);
      c.fillStyle = "#e5233a"; c.font = "900 64px Inter, Arial"; c.fillText("OFFLINE", W / 2, 250);
    }} />
    <Person p={[-0.6, 0, -4.6]} h={3.85} look={student} f={f} pose={{ mood: "worry", arms: "up", armK: 0.7, armR: [0.5, 1.2], lookX: 0.4, nerv: 0.35 }} />
    <Person p={[0.6, 0, -3.4]} h={3.7} look={parent} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.3 }} />
    {bK > 0.02 && t < 22.5 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "REGISTRATION", s: 72, c: "#ff9a8a" }, { t: "OFFLINE", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {cK > 0.02 && t < 25.52 ? <group position={[0, 10.0, -10]} scale={[cK, cK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.95]} text="CSS PROFILE: OFFLINE" bg="#101828" fg="#ffd36a" size={80} frame="#c9a227" /></group> : null}
    {tK > 0.02 ? <group position={[0, 6.6, -9.6]} scale={[tK, tK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "TEST SCORES", s: 68, c: "#8affc1" }, { t: "NOT ACCESSED", s: 68, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 27.83 – 31.62  the vendor breach =================== */
const K5: Key[] = [
  { t: 27.83, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 31.62, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const sK = seg(t, 27.9, 28.45, Easing.out(Easing.back(2.2)));
  const bK = seg(t, 29.8, 30.35, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[27.9, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#2a0f14" b="#1d0a0e" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3d1a22" line={0} />
    {/* the vendor's archive: cabinets with drawers hanging open, papers scattered */}
    <Cabinet p={[-5.4, 0, -5.6]} />
    <Cabinet p={[5.4, 0, -5.6]} />
    <Box p={[-5.4, 1.1, -4.6]} s={[2.7, 1.15, 1.4]} color="#2c3a52" line={1} rot={[0, 0.15, 0]} />
    <Box p={[-1.8, 0.1, -3.4]} s={[1.6, 0.06, 1.1]} color="#f5f7fa" line={1} rot={[0, 0.4, 0]} />
    <Box p={[1.6, 0.1, -3.8]} s={[1.6, 0.06, 1.1]} color="#f5f7fa" line={1} rot={[0, -0.3, 0]} />
    <Box p={[3.4, 0.1, -3.0]} s={[1.6, 0.06, 1.1]} color="#e8d9b0" line={1} rot={[0, 0.7, 0]} />
    <Person p={[0, 0, -4.4]} h={3.85} look={official} f={f} pose={{ mood: "shock", arms: "up", armK: 0.8, armR: [0.4, 1.3], lookX: 0.3, nerv: 0.4 }} />
    {sK > 0.02 && t < 29.8 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.2} text="VENDOR BREACHED" /></group> : null}
    {bK > 0.02 ? <group position={[0, 7.2, -9.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "AID DOCUMENTS", s: 68, c: "#ffd36a" }, { t: "AT RISK", s: 68, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 31.62 – 43.42  the payoff: the money form =================== */
const K6: Key[] = [
  { t: 31.62, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 43.42, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 32.93, 33.48, Easing.out(Easing.back(1.7)));
  const mK = seg(t, 35.61, 36.16, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 37.6, 38.15, Easing.out(Easing.back(1.7)));
  const tK = seg(t, 39.84, 40.39, Easing.out(Easing.back(2.2)));
  const brandK = seg(t, 42.33, 42.88, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[35.6, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* the money form on the desk: a tax return and a Social Security card */}
    <Box p={[-1.2, 1.0, -5.2]} s={[5.2, 2.0, 2.2]} color="#5a3a1e" line={2} />
    <Box p={[-1.6, 2.15, -5.0]} s={[2.2, 1.5, 0.06]} color="#f5f7fa" line={2} rot={[0, 0, -0.08]} />
    <CanvasPlane p={[-1.6, 2.15, -4.94]} s={[2.0, 1.3]} px={[256, 166]} rot={[0, 0, -0.08]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H);
      c.fillStyle = "#14141f"; c.font = "900 34px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText("TAX RETURN", W / 2, 40); c.fillText("1040", W / 2, 90);
      c.strokeStyle = "#e5233a"; c.lineWidth = 5; c.strokeRect(8, 8, W - 16, H - 16);
    }} />
    <Box p={[1.8, 2.15, -5.0]} s={[2.2, 1.5, 0.06]} color="#dfe8ff" line={2} rot={[0, 0, 0.08]} />
    <CanvasPlane p={[1.8, 2.15, -4.94]} s={[2.0, 1.3]} px={[256, 166]} rot={[0, 0, 0.08]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H);
      c.fillStyle = "#1d2a44"; c.font = "900 30px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText("SOCIAL SECURITY", W / 2, 40); c.fillText("••• •• ••••", W / 2, 100);
    }} />
    <Person p={[-4.4, 0, -4.6]} h={3.85} look={student} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.3, nerv: 0.35 }} />
    <Person p={[4.8, 0, -4.6]} h={3.7} look={parent} f={f} pose={{ mood: "worry", arms: "head", armK: 0.7, lookX: -0.5, nerv: 0.3 }} />
    <Glow p={[0, 3.4, -4.6]} r={3.4} color="#ffd36a" o={0.18} />
    {bK > 0.02 && t < 35.61 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#38b6d9" lines={[{ t: "NOT TEST ANSWERS", s: 68, c: "#8ae8ff" }, { t: "THE MONEY FORM", s: 68, c: "#ffd36a" }]} /></group> : null}
    {mK > 0.02 && t < 37.6 ? <group position={[0, 10.0, -10]} scale={[mK, mK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "TAX RETURNS +", s: 64, c: "#ff9a8a" }, { t: "SOCIAL SECURITY NUMBERS", s: 52, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 39.84 ? <group position={[0, 6.6, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.0, 0.95]} text="THEY WENT FOR THE MONEY" bg="#1d1608" fg="#ffd36a" size={76} frame="#c9a227" /></group> : null}
    {tK > 0.02 && t < 42.33 ? <group position={[0, 6.6, -9.6]} scale={[tK, tK, 1]}><Stamp p={[0, 0, 0]} w={11.4} text="THANKSGIVING" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 3.4, -9.0]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 3.91, 11.44, 19.69, 27.83, 31.62, 43.42];
export const FbV07: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1424">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101c30" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0a101d" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#141d2e" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1d0a0e" trans="flash">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0c1626" trans="whip">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 3.91 ? "rgba(255,80,80,.06)" : t < 11.44 ? "rgba(255,200,110,.06)" : t < 19.69 ? "rgba(80,255,150,.05)" : t < 27.83 ? "rgba(255,200,110,.06)" : t < 31.62 ? "rgba(255,80,80,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
