// FB REEL #8 — "Amazon Just Declared War on Microsoft Word — With an AI That Writes With You":
// Amazon Web Services announced on 30 Nov three AI-native office apps
// inside AWS Quick: Quick Docs, Quick Sheets and Quick Slides — direct
// rivals to Microsoft 365 and Google Workspace. Unlike rivals' "bolted-on"
// AI, Amazon says the apps were built from the ground up so AI agents work
// inside the same file as people, taking assignments, suggesting edits and
// showing where they are working. Quick Docs enters customer preview in
// December 2026; Quick Sheets and Quick Slides follow in January 2027.
// Pricing for AWS Quick starts at $20 per user per month, and files can be
// imported/exported in Microsoft formats. Amazon also announced a
// collaboration with HP to bring Quick to selected HP AI PCs in 2027. The
// announcement came on the eve of AWS re:Invent in Las Vegas. Payoff:
// Amazon is attacking Microsoft while being one of Microsoft's biggest
// customers — it reportedly pays Microsoft $1 billion for Microsoft 365
// itself.
// Sources: TechCrunch 30 Nov 2026; GeekWire 30 Nov 2026. Verified 1 Dec 2026.
// CAUTION: this is a PREVIEW announcement, not a launch — the apps are not
// generally available yet. The $1B Microsoft deal is "reported by Business
// Insider" — attributed on screen.
// 9:16 720x1280 30fps, 1313 frames (43.67 s voiceover). Production only — parent releases.
// CUTS = [0, 3.58, 11.56, 17.02, 25.98, 34.47, 43.67].
// S1 hook / S2 the announcement / S3 built from scratch / S4 preview + price /
// S5 the twist: one billion dollars / S6 HP + the question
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

const worker1: Look = { skin: "#e8b98d", body: "#2c4a6e", outfit: "shirt", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const worker2: Look = { skin: "#d9a06a", body: "#5e2a2a", outfit: "shirt", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const exec1: Look = { skin: "#f2c894", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const exec2: Look = { skin: "#c98f5f", body: "#2a3a5e", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };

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
/* a document sheet on a desk, with a coloured header bar */
const Doc: React.FC<{ p: V3; title: string; color: string; rot?: number }> = ({ p, title, color, rot = 0 }) => (
  <group position={p} rotation={[0, 0, rot]}>
    <Box p={[0, 0, 0]} s={[2.6, 3.4, 0.08]} color="#f5f7fa" line={2} />
    <Box p={[0, 1.35, 0.06]} s={[2.6, 0.7, 0.06]} color={color} line={0} />
    <CanvasPlane p={[0, 0.1, 0.08]} s={[2.2, 1.6]} px={[256, 186]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H);
      c.fillStyle = "#14141f"; c.textAlign = "center"; c.textBaseline = "middle";
      c.font = "900 44px Inter, Arial"; c.fillText(title, W / 2, H / 2);
      c.strokeStyle = "#8a8f9c"; c.lineWidth = 4;
      for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(20, 120 + i * 20); c.lineTo(W - 20, 120 + i * 20); c.stroke(); }
    }} />
  </group>
);
/* a laptop with a live-looking document on screen */
const Laptop: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 0.9, 0]} s={[3.4, 0.18, 2.4]} color="#2c2c38" line={2} />
    <Box p={[0, 2.1, -0.9]} s={[3.4, 2.4, 0.16]} color="#14141f" line={2} rot={[-0.22, 0, 0]} />
    <CanvasPlane p={[0, 2.12, -0.78]} s={[3.0, 2.0]} px={[512, 341]} rot={[-0.22, 0, 0]} draw={(c, W, H) => {
      c.fillStyle = "#f5f7fa"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#2f6fb2"; c.fillRect(0, 0, W, 64);
      c.fillStyle = "#ffffff"; c.font = "900 40px Inter, Arial"; c.textAlign = "left"; c.textBaseline = "middle";
      c.fillText("QUICK DOCS", 24, 34);
      c.strokeStyle = "#8a8f9c"; c.lineWidth = 4;
      for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(24, 110 + i * 48); c.lineTo(24 + 300 - i * 40, 110 + i * 48); c.stroke(); }
      c.fillStyle = "#8a7bff"; c.beginPath(); c.arc(430, 250, 26, 0, 7); c.fill();
      c.fillStyle = "#ffffff"; c.font = "900 30px Inter, Arial"; c.textAlign = "center"; c.fillText("AI", 430, 252);
    }} />
    <Glow p={[0, 2.1, 0.2]} r={2.2} color="#8a7bff" o={0.22} />
  </group>
);

/* =================== S1 0 – 3.58  hook: Amazon is coming for your office =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 3.58, pos: [0, 4.2, 16.0], look: [0, 4.4, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const wK = seg(t, 1.75, 2.2, Easing.out(Easing.back(1.7)));
  const eK = seg(t, 2.23, 2.68, Easing.out(Easing.back(1.7)));
  const pK = seg(t, 2.69, 3.14, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    {/* an office desk with the three familiar documents */}
    <Box p={[0, 1.0, -5.2]} s={[9.0, 2.0, 2.4]} color="#5a3a1e" line={2} />
    <Doc p={[-3.2, 2.9, -5.0]} title="WORD" color="#2f6fb2" rot={-0.06} />
    <Doc p={[0, 2.9, -5.0]} title="EXCEL" color="#2f8f6e" rot={0.04} />
    <Doc p={[3.2, 2.9, -5.0]} title="PPT" color="#e2701d" rot={-0.03} />
    <Person p={[-5.6, 0, -4.4]} h={3.85} look={worker1} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.8, 0, -4.4]} h={3.7} look={worker2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    {bK > 0.02 && t < 1.75 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "AMAZON IS COMING", s: 64, c: "#ffd36a" }, { t: "FOR YOUR OFFICE", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {wK > 0.02 && t < 2.23 ? <group position={[-3.2, 7.6, -9.0]} scale={[wK, wK, 1]}><Sign p={[0, 0, 0]} s={[3.6, 0.9]} text="WORD" bg="#0d2f47" fg="#8ae8ff" size={100} frame="#38b6d9" /></group> : null}
    {eK > 0.02 && t < 2.69 ? <group position={[0, 7.6, -9.0]} scale={[eK, eK, 1]}><Sign p={[0, 0, 0]} s={[3.6, 0.9]} text="EXCEL" bg="#0d2f1a" fg="#8affc1" size={100} frame="#2fd46a" /></group> : null}
    {pK > 0.02 ? <group position={[3.2, 7.6, -9.0]} scale={[pK, pK, 1]}><Sign p={[0, 0, 0]} s={[4.6, 0.9]} text="POWERPOINT" bg="#2a0f14" fg="#ff9a8a" size={84} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S2 3.58 – 11.56  three new office apps inside AWS Quick =================== */
const K2: Key[] = [
  { t: 3.58, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 11.56, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 3.74, 4.29, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 6.0, 6.55, Easing.out(Easing.back(1.7)));
  const aK = seg(t, 7.5, 8.05, Easing.out(Easing.back(1.7)));
  const rK = seg(t, 8.56, 9.11, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[3.8, 0.08]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#101d33" line={0} />
    {/* a keynote stage: executive presenting, three app tiles on the wall */}
    <Box p={[0, 0.6, -6.0]} s={[10.0, 1.2, 3.0]} color="#2c2c38" line={2} />
    <Person p={[-3.4, 1.2, -5.6]} h={3.85} look={exec1} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.2, 0, -4.4]} h={3.7} look={worker1} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Glow p={[0, 7.0, -9.0]} r={5.0} color="#ff9a3a" o={0.18} />
    {bK > 0.02 && t < 6.0 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "THREE NEW", s: 72, c: "#ffd36a" }, { t: "OFFICE APPS", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {qK > 0.02 && t < 7.5 ? <group position={[0, 10.0, -10]} scale={[qK, qK, 1]}><Sign p={[0, 0, 0]} s={[8.4, 0.95]} text="AWS QUICK" bg="#0d2f47" fg="#8ae8ff" size={96} frame="#38b6d9" /></group> : null}
    {aK > 0.02 && t < 8.56 ? <group position={[0, 6.8, -9.6]} scale={[aK, aK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#160d18" frame="#8a7bff" lines={[{ t: "QUICK DOCS · SHEETS", s: 56, c: "#c9b8ff" }, { t: "· SLIDES", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {rK > 0.02 ? <group position={[0, 6.8, -9.6]} scale={[rK, rK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "RIVALS TO MICROSOFT", s: 56, c: "#ff9a8a" }, { t: "365 + GOOGLE WORKSPACE", s: 48, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 11.56 – 17.02  built from scratch, agents in the file =================== */
const K3: Key[] = [
  { t: 11.56, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 17.02, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 13.49, 14.04, Easing.out(Easing.back(1.7)));
  const aK = seg(t, 14.64, 15.19, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[13.5, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#1d1426" b="#150e1d" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241430" line={0} />
    {/* a worker at a laptop while an AI cursor edits the same document */}
    <Box p={[-1.2, 1.0, -5.2]} s={[5.2, 2.0, 2.2]} color="#5a3a1e" line={2} />
    <Laptop p={[0.4, 2.0, -5.0]} />
    <Person p={[-4.4, 0, -4.6]} h={3.85} look={worker1} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.8, 0, -4.6]} h={3.7} look={worker2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 14.64 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#160d18" frame="#8a7bff" lines={[{ t: "BUILT FROM", s: 72, c: "#c9b8ff" }, { t: "SCRATCH", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {aK > 0.02 ? <group position={[0, 7.2, -9.6]} scale={[aK, aK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "AI AGENTS WORK", s: 64, c: "#8ae8ff" }, { t: "INSIDE THE FILE", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 17.02 – 25.98  preview in December, twenty dollars a month =================== */
const K4: Key[] = [
  { t: 17.02, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 25.98, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const dK = seg(t, 17.92, 18.47, Easing.out(Easing.back(1.7)));
  const jK = seg(t, 19.6, 20.15, Easing.out(Easing.back(1.7)));
  const pK = seg(t, 21.23, 21.78, Easing.out(Easing.back(1.7)));
  const mK = seg(t, 25.18, 25.73, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[21.3, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    {/* two calendar pages on the wall: December preview, January follow-up */}
    <CanvasPlane p={[-4.6, 6.2, -9.6]} s={[5.2, 4.78]} px={[512, 471]} frame="#2f6fb2" draw={(c, W, H) => {
      c.fillStyle = "#f5f7fa"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#2f6fb2"; c.fillRect(0, 0, W, 108);
      c.fillStyle = "#ffffff"; c.font = "900 62px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText("DECEMBER", W / 2, 56);
      c.fillStyle = "#14141f"; c.font = "900 120px Inter, Arial"; c.fillText("DOCS", W / 2, 245);
      c.fillStyle = "#2f6fb2"; c.font = "900 47px Inter, Arial"; c.fillText("PREVIEW", W / 2, H - 52);
    }} />
    <CanvasPlane p={[4.6, 6.2, -9.6]} s={[5.2, 4.78]} px={[512, 471]} frame="#2f8f6e" draw={(c, W, H) => {
      c.fillStyle = "#f5f7fa"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#2f8f6e"; c.fillRect(0, 0, W, 108);
      c.fillStyle = "#ffffff"; c.font = "900 62px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText("JANUARY", W / 2, 56);
      c.fillStyle = "#14141f"; c.font = "900 120px Inter, Arial"; c.fillText("SHEETS", W / 2, 245);
      c.fillStyle = "#2f8f6e"; c.font = "900 47px Inter, Arial"; c.fillText("+ SLIDES", W / 2, H - 52);
    }} />
    <Person p={[-2.4, 0, -3.4]} h={3.85} look={exec1} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.4 }} />
    <Person p={[2.4, 0, -3.4]} h={3.7} look={worker2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
    {dK > 0.02 && t < 19.6 ? <group position={[0, 13.4, -10.4]} scale={[dK, dK, 1]}><Sign p={[0, 0, 0]} s={[10.4, 0.95]} text="QUICK DOCS: DECEMBER" bg="#0d2f47" fg="#8ae8ff" size={80} frame="#38b6d9" /></group> : null}
    {jK > 0.02 && t < 21.23 ? <group position={[0, 10.0, -10]} scale={[jK, jK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.95]} text="SHEETS + SLIDES: JANUARY" bg="#0d2f1a" fg="#8affc1" size={76} frame="#2fd46a" /></group> : null}
    {pK > 0.02 && t < 25.18 ? <group position={[0, 6.6, -9.6]} scale={[pK, pK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#1d1608" frame="#c9a227" lines={[{ t: "$20 A MONTH", s: 84, c: "#ffd36a" }, { t: "PER USER", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {mK > 0.02 ? <group position={[0, 6.6, -9.6]} scale={[mK, mK, 1]}><Sign p={[0, 0, 0]} s={[11.8, 0.95]} text="MICROSOFT FORMATS" bg="#101828" fg="#ffd36a" size={80} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S5 25.98 – 34.47  the twist: one billion dollars =================== */
const K5: Key[] = [
  { t: 25.98, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 34.47, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const vK = seg(t, 26.95, 27.5, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 32.3, 32.85, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 33.4, 33.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[32.3, 0.1]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#2a0f14" b="#1d0a0e" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3d1a22" line={0} />
    {/* two towers face off: an orange Amazon tower and a blue Microsoft tower */}
    <Box p={[-4.8, 3.4, -6.4]} s={[4.2, 6.8, 3.0]} color="#e2701d" line={2} />
    <CanvasPlane p={[-4.8, 7.6, -4.8]} s={[3.4, 0.9]} px={[512, 135]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.fillStyle = "#f5f7fa"; c.font = "900 84px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("AMAZON", W / 2, H / 2);
    }} />
    <Box p={[4.8, 3.4, -6.4]} s={[4.2, 6.8, 3.0]} color="#2f6fb2" line={2} />
    <CanvasPlane p={[4.8, 7.6, -4.8]} s={[3.4, 0.9]} px={[512, 135]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.fillStyle = "#f5f7fa"; c.font = "900 76px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("MICROSOFT", W / 2, H / 2);
    }} />
    <Person p={[-1.6, 0, -3.0]} h={3.85} look={exec1} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[1.6, 0, -3.0]} h={3.7} look={exec2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    <Glow p={[0, 8.0, -8.0]} r={5.0} color="#ff9a3a" o={0.2} />
    {vK > 0.02 && t < 32.3 ? <group position={[0, 13.4, -10.4]} scale={[vK, vK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "ATTACKING MICROSOFT", s: 56, c: "#ffd36a" }, { t: "AS ITS BIGGEST CUSTOMER", s: 48, c: "#f5f7fa" }]} /></group> : null}
    {bK > 0.02 && t < 33.4 ? <group position={[0, 10.0, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "$1 BILLION", s: 96, c: "#ff9a8a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 6.6, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.9]} text="REPORTED BY BUSINESS INSIDER" bg="#101828" fg="#8ae8ff" size={66} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S6 34.47 – 43.67  HP deal + the question =================== */
const K6: Key[] = [
  { t: 34.47, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 43.67, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const hK = seg(t, 35.76, 36.31, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 41.45, 42.0, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 42.2, 42.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* an HP laptop on the desk, glowing, with a 2027 tag */}
    <Box p={[-1.2, 1.0, -5.2]} s={[5.2, 2.0, 2.2]} color="#5a3a1e" line={2} />
    <Laptop p={[0.4, 2.0, -5.0]} />
    <Person p={[-4.6, 0, -4.6]} h={3.85} look={worker1} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.8, 0, -4.6]} h={3.7} look={worker2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {hK > 0.02 && t < 41.45 ? <group position={[0, 13.4, -10.4]} scale={[hK, hK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "HP AI PCs", s: 76, c: "#8ae8ff" }, { t: "IN 2027", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {qK > 0.02 && t < 42.58 ? <group position={[0, 7.2, -9.6]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "CAN THE CLOUD", s: 64, c: "#ffd36a" }, { t: "STEAL THE OFFICE?", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 13.4, -9.4]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 3.58, 11.56, 17.02, 25.98, 34.47, 43.67];
export const FbV08: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1424">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101c30" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1d1426" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#141d2e" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1d0a0e" trans="flash">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0c1626" trans="whip">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 3.58 ? "rgba(255,200,110,.06)" : t < 11.56 ? "rgba(120,190,255,.06)" : t < 17.02 ? "rgba(150,90,255,.06)" : t < 25.98 ? "rgba(255,200,110,.06)" : t < 34.47 ? "rgba(255,80,80,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
