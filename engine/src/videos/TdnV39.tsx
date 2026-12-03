// TDN v39 — "First Time in 125 Years — Nobel Peace Prize Chair Thrown Out":
// Norway's governing Labour Party refused to renominate Jorgen Watne
// Frydnes for a second term as chairman of the Norwegian Nobel Committee
// (decision Wednesday 2 Dec 2026, announced ahead of the 10 Dec ceremony).
// First time in the prize's 125-year history a chairman was denied a
// second term; no reason given; term ends 31 Dec. Frydnes, 42, became
// the youngest chairman ever in 2024. Replacement: theologian Sturla
// Stalsett; parliament votes before Christmas. Frydnes faced accusations
// of financial mismanagement at a Labour-linked charity that rebuilt
// Utoya Island after the 2011 attacks; he denies wrongdoing. The 2026
// prize goes to Navi Pillay on 10 Dec. Trump cheered the ouster on
// 3 Dec, saying it proves the prize is politically controlled.
// Sources: CNN (2 Dec 2026), USA Today (2-3 Dec 2026), The Times,
// Helsinki Times, Reuters. Verified 4 Dec 2026.
// 9:16 720x1280 30fps, 2148 frames (71.52 s voiceover). Production only — parent releases.
// CUTS = [0, 9.36, 18.31, 28.8, 40.76, 55.3, 71.52].
// S1 hook / S2 the decision / S3 the man / S4 replacement + mystery /
// S5 accusations + ceremony / S6 Trump + close
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, Calendar, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const frydnes: Look = { skin: "#e8b98d", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const labour: Look = { skin: "#d9a06a", body: "#5e1a1a", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#f0f0f0", shoe: "#1b1b2a" };
const stalsett: Look = { skin: "#f2c894", body: "#2a2a3a", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const trump: Look = { skin: "#f2c894", body: "#1d2f4d", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#f0d060", shoe: "#0c0c12" };
const analyst: Look = { skin: "#f2c894", body: "#2a3a5e", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const crowd: Look = { skin: "#c98f5f", body: "#3a5e2a", outfit: "shirt", hair: "short", hairColor: "#3a2c1c", shoe: "#1b1b2a" };

/* ---------- scene wrapper (same pattern as TdnV37) ---------- */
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

/* ---------- shared props (same pattern as TdnV37) ---------- */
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

/* =================== S1 0 – 9.36  hook: first time in 125 years =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.6, 17.5], look: [0, 3.8, -6], fov: 60 },
  { t: 9.36, pos: [0, 4.4, 15.5], look: [0, 3.8, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.15, 0.7, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 6.2, 6.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.09]]} />
    <Lights warm="#ffe9b0" />
    <Floor kind="tile" a="#1a2438" b="#131c2e" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#22304d" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={4.0} color="#c9a227" o={0.3} />
    {/* gold Nobel medal on a pedestal */}
    <Box p={[0, 1.0, -5.6]} s={[3.2, 2.0, 2.0]} color="#8a6a2f" line={1} />
    <Cyl p={[0, 4.6, -5.6]} rt={1.15} h={0.16} color="#c9a227" line={2} rot={[Math.PI / 2, 0, 0]} />
    <Box p={[0, 6.1, -5.6]} s={[0.7, 1.4, 0.1]} color="#e5233a" line={1} />
    <CanvasPlane p={[0, 4.6, -5.4]} s={[1.6, 1.6]} px={[256, 256]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#7a5a1a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 150px Inter, Arial"; c.fillText("N", W / 2, H / 2 + 6); }} />
    <Person p={[-5.2, 0, -2.4]} h={3.85} look={frydnes} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, nerv: 0.3 }} />
    <Person p={[5.2, 0, -2.4]} h={3.8} look={labour} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    <Sign p={[0, 17.4, -12]} s={[11.2, 0.95]} text="THE NOBEL PEACE PRIZE" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" />
    {bK > 0.02 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#c9a227" lines={[{ t: "FIRST TIME IN", s: 68, c: "#f5f7fa" }, { t: "125 YEARS", s: 96, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.2, -10.2]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="CHAIRMAN OUSTED" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S2 9.36 – 18.31  the decision: Labour says no =================== */
const K2: Key[] = [
  { t: 9.36, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 18.31, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const sK = seg(t, 9.5, 10.05, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 11.9, 12.45, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 15.6, 16.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[15.7, 0.08]]} />
    <Lights warm="#ffd9d9" />
    <Floor kind="tile" a="#2e1414" b="#241010" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3a1a1a" line={0} />
    {/* ballot box with a rejected ballot card */}
    <Box p={[0, 1.2, -4.6]} s={[4.0, 2.4, 2.4]} color="#7a1f1f" line={1} />
    <Box p={[0, 2.45, -4.6]} s={[2.4, 0.16, 1.2]} color="#101828" line={0} />
    {cK > 0.02 ? <group position={[0, 4.4, -5.0]} rotation={[0, 0, 0.2]} scale={[cK, cK, 1]}><CanvasPlane p={[0, 0, 0]} s={[2.4, 3.0]} px={[256, 320]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#f5f7fa"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#e5233a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 170px Inter, Arial"; c.fillText("✕", W / 2, H / 2 - 20);
      c.fillStyle = "#101828"; c.font = "900 44px Inter, Arial"; c.fillText("NO 2ND TERM", W / 2, H - 44);
    }} /></group> : null}
    <Person p={[-5.0, 0, -2.6]} h={3.85} look={labour} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.0, 0, -2.6]} h={3.8} look={frydnes} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.3 }} />
    <Plant p={[8.6, 0, -4.4]} />
    {sK > 0.02 && t < 15.6 ? <group position={[0, 13.6, -11]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="WEDNESDAY — DECEMBER 2" bg="#101828" fg="#ff9a9a" size={84} frame="#e5233a" /></group> : null}
    {bK > 0.02 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2e1414" frame="#e5233a" lines={[{ t: "NO REASON GIVEN", s: 68, c: "#ff9a9a" }, { t: "TERM ENDS DEC 31", s: 68, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 18.31 – 28.8  the man: 42, youngest chairman ever =================== */
const K3: Key[] = [
  { t: 18.31, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 28.8, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 19.0, 19.55, Easing.out(Easing.back(1.7)));
  const gK = seg(t, 21.0, 21.55, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 25.9, 26.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[19.1, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    {/* giant 42 beside the chairman */}
    <CanvasPlane p={[-4.4, 6.2, -8.4]} s={[4.4, 4.4]} px={[512, 512]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.fillStyle = "#ffd36a"; c.textAlign = "center"; c.textBaseline = "middle";
      c.font = "900 340px Inter, Arial"; c.fillText("42", W / 2, H / 2 + 10);
    }} />
    <Person p={[1.8, 0, -3.2]} h={4.1} look={frydnes} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.3 }} />
    <Person p={[5.2, 0, -2.6]} h={3.8} look={analyst} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Plant p={[-9.0, 0, -3.6]} />
    {bK > 0.02 && t < 25.9 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#241a12" frame="#c9a227" lines={[{ t: "YOUNGEST CHAIRMAN", s: 64, c: "#ffd36a" }, { t: "EVER", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {gK > 0.02 && t < 25.9 ? <group position={[0, 10.0, -10]} scale={[gK, gK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="2021 JOINED — 2024 CHAIRMAN" bg="#101828" fg="#8ae8ff" size={72} frame="#38b6d9" /></group> : null}
    {sK > 0.02 ? <group position={[0, 10.2, -10]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="NEVER DENIED — UNTIL NOW" color="#c9a227" /></group> : null}
  </>);
};

/* =================== S4 28.8 – 40.76  replacement + mystery =================== */
const K4: Key[] = [
  { t: 28.8, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 40.76, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const sK = seg(t, 29.6, 30.15, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 36.1, 36.65, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[36.2, 0.08]]} />
    <Lights warm="#c9e8ff" />
    <Floor kind="tile" a="#14242e" b="#0f1c24" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c3a" line={0} />
    {/* lectern with the theologian's book */}
    <Box p={[-4.8, 1.1, -5.0]} s={[1.6, 2.2, 1.2]} color="#5e4632" line={1} />
    <Box p={[-4.8, 2.35, -5.0]} s={[1.5, 0.22, 1.0]} color="#3a2c5e" line={1} />
    <Person p={[-3.2, 0, -3.4]} h={3.85} look={stalsett} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.2, 0, -2.6]} h={3.8} look={frydnes} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3, nerv: 0.3 }} />
    <Plant p={[8.8, 0, -4.4]} />
    <Plant p={[-8.8, 0, -4.4]} />
    {sK > 0.02 && t < 36.1 ? <group position={[0, 13.6, -11]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="STURLA STALSETT — THEOLOGIAN" bg="#101828" fg="#8ae8ff" size={72} frame="#38b6d9" /></group> : null}
    {bK > 0.02 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#14242e" frame="#38b6d9" lines={[{ t: "PRAISED — THEN", s: 68, c: "#8ae8ff" }, { t: "PUSHED OUT", s: 68, c: "#ff9a9a" }]} /></group> : null}
  </>);
};

/* =================== S5 40.76 – 55.3  accusations + ceremony countdown =================== */
const K5: Key[] = [
  { t: 40.76, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 55.3, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 41.6, 42.15, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 53.4, 53.95, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 53.4, 53.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[41.7, 0.08]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#0e2a3e" b="#0a2030" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16233a" line={0} />
    {/* Utoya island: green isle, small house being rebuilt */}
    <Cyl p={[0, 0.25, -4.8]} rt={5.2} h={0.5} color="#2f7a4a" line={1} />
    <Box p={[-1.2, 1.1, -4.8]} s={[2.0, 1.6, 1.6]} color="#e8d9b0" line={1} />
    <Box p={[-1.2, 2.2, -4.8]} s={[2.4, 0.9, 1.9]} color="#8a2a2a" line={1} rot={[0, 0, 0]} />
    <Ball p={[1.8, 0.9, -4.8]} r={0.5} color="#5e8a3a" ink={0.02} />
    <Ball p={[2.6, 0.8, -4.2]} r={0.4} color="#5e8a3a" ink={0.02} />
    <Person p={[-5.0, 0, -2.6]} h={3.85} look={frydnes} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5, nerv: 0.3 }} />
    <Person p={[5.0, 0, -2.6]} h={3.8} look={analyst} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 53.4 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0e2a3e" frame="#e5233a" lines={[{ t: "ACCUSATIONS —", s: 68, c: "#ff9a9a" }, { t: "HE DENIES IT", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {cK > 0.02 ? <group position={[0, 6.4, -8.4]} scale={[cK, cK, 1]}><Calendar p={[0, 0, 0]} month="DEC" day="10" s={2.4} /></group> : null}
    {dK > 0.02 ? <group position={[0, 13.6, -11]} scale={[dK, dK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#c9a227" lines={[{ t: "8 DAYS — DECEMBER 10", s: 64, c: "#ffd36a" }, { t: "NAVI PILLAY", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 55.3 – 71.52  Trump + close: who controls the prize? =================== */
const K6: Key[] = [
  { t: 55.3, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 71.52, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 58.3, 58.85, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 67.5, 68.05, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 69.9, 70.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#2e1a12" b="#241410" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3a2418" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={4.0} color="#e5233a" o={0.25} />
    <Person p={[-3.4, 0, -3.0]} h={4.0} look={trump} f={f} pose={{ mood: "laugh", arms: "up", armK: 0.9, lookX: 0.3 }} />
    <Person p={[3.4, 0, -3.0]} h={3.8} look={crowd} f={f} pose={{ mood: "grin", arms: "up", armK: 0.85, lookX: -0.3 }} />
    <Person p={[5.0, 0, -2.4]} h={3.7} look={analyst} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-8.8, 0, -4.4]} />
    {bK > 0.02 && t < 67.5 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2e1a12" frame="#e5233a" lines={[{ t: "TRUMP: PROOF IT'S", s: 64, c: "#ff9a9a" }, { t: "POLITICAL", s: 64, c: "#ffd36a" }]} /></group> : null}
    {qK > 0.02 && t < 69.9 ? <group position={[0, 13.6, -11]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "WHO CONTROLS", s: 68, c: "#f5f7fa" }, { t: "THE PRIZE?", s: 68, c: "#ffd36a" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.0, -9.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 9.36, 18.31, 28.8, 40.76, 55.3, 71.52];
export const TdnV39: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#131c2e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#241010" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1b140c" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0f1c24" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a2030" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#241410" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 9.36 ? "rgba(255,210,110,.06)" : t < 18.31 ? "rgba(255,120,120,.06)" : t < 28.8 ? "rgba(255,200,110,.06)" : t < 40.76 ? "rgba(120,190,255,.06)" : t < 55.3 ? "rgba(120,190,255,.06)" : "rgba(255,170,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
