// FB REEL #24 — "100–0. One Signature Decides Everything":
// On Wednesday 2 Dec 2026 the U.S. Senate passed the Epstein Files
// Transparency Act II by unanimous consent — not a single senator
// objected — after Sen. Jeff Merkley brought it to the floor, one day
// after the House passed it 419–4. The bill now sits on President
// Trump's desk; the White House will not say if he will sign or veto
// it ("we will review it", 3 Dec). The first transparency law forced
// out 3.5M pages, but about 2.5M pages are still hidden or never
// released; the new bill lets survivors, lawmakers and state attorneys
// general sue the DOJ over withheld files. The DOJ calls it "deeply
// flawed"; Congress passed it anyway, unanimously.
// Verified 4 Dec 2026 (CNN 2 + 3 Dec; USA Today; WSJ; The Times;
// AP via Missouri Lawyers Media). FB #11 covered the House 419–4 vote
// — this reel is the NEW development only (Senate 100–0 + Trump's desk).
// 9:16 720x1280 30fps, 1389 frames (46.20 s voiceover). Production only — parent releases.
// CUTS = [0, 4.62, 11.58, 16.12, 23.36, 31.77, 39.38, 43.61, 46.20].
// S1 hook / S2 the vote / S3 Merkley + House / S4 the desk /
// S5 payoff: 2.5M pages still hidden / S6 sue the DOJ /
// S7 DOJ pushback / S8 closing question
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane, BrickWall } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Arrow3D, Lectern, PressCam, ChipStack, Building } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const senator: Look = { skin: "#e8b98d", body: "#2a2a3a", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#c8c8c8", shoe: "#0c0c12" };
const senator2: Look = { skin: "#d9a06a", body: "#1d2f4d", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const merkley: Look = { skin: "#f2c894", body: "#3a2a1e", outfit: "suit", tie: "#2fd46a", hair: "short", hairColor: "#e8e8e8", shoe: "#0c0c12" };
const official: Look = { skin: "#c98f5f", body: "#1d2f4d", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const keeper: Look = { skin: "#e8b98d", body: "#5a3a1e", outfit: "suit", tie: "#f5f7fa", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV20) ---------- */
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

/* ---------- shared props (same as FbV20) ---------- */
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
/* a stack of paper files, height in boxes */
const FileStack: React.FC<{ p: V3; n: number; color?: string }> = ({ p, n, color = "#f5f7fa" }) => (
  <group position={p}>
    {Array.from({ length: n }, (_, i) => (
      <Box key={i} p={[0, 0.28 + i * 0.55, 0]} s={[3.4, 0.5, 2.4]} color={i % 2 ? color : "#e8e8f0"} line={1} />
    ))}
    <Box p={[0, 0.28 + n * 0.55, 0]} s={[3.0, 0.22, 2.1]} color="#c9a227" line={1} />
  </group>
);

/* =================== S1 0 – 4.62  hook: 100–0, zero no votes =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 4.62, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 2.73, 3.28, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.6, 0.09]]} />
    <Lights warm="#dfe8ff" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#141428" b="#101024" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#131328" line={0} />
    {/* the Senate floor at night: two senators, one giant tally */}
    <Box p={[-5.4, 1.0, -5.2]} s={[4.6, 0.35, 2.0]} color="#3a2a3a" line={2} />
    <Box p={[5.4, 1.0, -5.2]} s={[4.6, 0.35, 2.0]} color="#3a2a3a" line={2} />
    {/* centre desk with the bill folder and the gavel — fills the middle */}
    <Box p={[0, 1.0, -5.2]} s={[4.6, 0.35, 2.0]} color="#3a2a3a" line={2} />
    <Box p={[0, 1.5, -5.2]} s={[2.6, 0.35, 2.0]} color="#f5f7fa" line={1} />
    <Cyl p={[1.6, 1.45, -5.2]} rt={0.12} rb={0.12} h={0.9} color="#c9a227" rot={[0, 0, Math.PI / 2]} line={1} />
    <Person p={[-4.2, 0, -4.2]} h={3.7} look={senator} f={f} pose={{ mood: "shock", arms: "up", lookX: 0.5, nerv: 0.4 }} />
    <Person p={[4.2, 0, -4.2]} h={3.7} look={senator2} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.5, nerv: 0.4, sweat: 0.4 }} />
    {bK > 0.02 && t < 2.73 ? <group position={[0, 12.6, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "100–0", s: 110, c: "#f5f7fa" }, { t: "ZERO NO VOTES", s: 64, c: "#ff9a8a" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 8.6, -9.6]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "ONE SIGNATURE", s: 72, c: "#ffd36a" }, { t: "DECIDES ALL", s: 76, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 4.62 – 11.58  the vote: Epstein Files Act II, unanimous =================== */
const K2: Key[] = [
  { t: 4.62, pos: [-1.2, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 11.58, pos: [-0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 4.75, 5.3, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 7.0, 7.55, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 9.82, 10.37, Easing.out(Easing.back(2.2)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[4.9, 0.09], [9.9, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1a1428" b="#140f20" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1c1830" line={0} />
    {/* rows of Senate desks, hands going up in unison */}
    <Box p={[-6.4, 0.9, -6.0]} s={[3.6, 0.3, 1.8]} color="#3a2a3a" line={2} />
    <Box p={[0, 0.9, -6.4]} s={[3.6, 0.3, 1.8]} color="#3a2a3a" line={2} />
    <Box p={[6.4, 0.9, -6.0]} s={[3.6, 0.3, 1.8]} color="#3a2a3a" line={2} />
    <Box p={[-3.4, 1.6, -5.6]} s={[1.0, 0.65, 0.06]} color="#f5f7fa" rot={[0.1, 0.1, 0.08]} line={1} />
    <Box p={[3.4, 1.6, -5.6]} s={[1.0, 0.65, 0.06]} color="#f5f7fa" rot={[-0.1, -0.1, -0.08]} line={1} />
    <Person p={[-4.6, 0, -4.0]} h={3.7} look={senator} f={f} pose={{ mood: "deadpan", arms: "up", lookX: 0.5 }} />
    <Person p={[0, 0, -3.6]} h={3.7} look={senator2} f={f} pose={{ mood: "deadpan", arms: "up", lookX: 0.2 }} />
    <Person p={[4.6, 0, -4.0]} h={3.7} look={merkley} f={f} pose={{ mood: "deadpan", arms: "up", lookX: -0.5 }} />
    {bK > 0.02 && t < 7.0 ? <group position={[0, 13.0, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "EPSTEIN FILES", s: 76, c: "#8ae8ff" }, { t: "ACT II", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 9.82 ? <group position={[0, 9.6, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="UNANIMOUS CONSENT" bg="#2a0f14" fg="#ff9a8a" size={76} frame="#e5233a" /></group> : null}
    {stK > 0.02 ? <group position={[0, 6.4, -9.2]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={11.5} text="NO ONE OBJECTED" color="#2fd46a" /></group> : null}
  </>);
};

/* =================== S3 11.58 – 16.12  Merkley brings it; the House, a day earlier =================== */
const K3: Key[] = [
  { t: 11.58, pos: [1.2, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 16.12, pos: [0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const sK = seg(t, 11.79, 12.34, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 13.9, 14.45, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 15.0, 15.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[12.0, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#14202e" b="#0f1824" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#182636" line={0} />
    {/* Merkley stands BESIDE the lectern (never behind it), cameras rolling */}
    <Box p={[0, 7.2, -9.8]} s={[10.5, 5.2, 0.3]} color="#0b0d1a" line={2} />
    <Glow p={[0, 7.2, -9.2]} r={3.4} color="#38b6d9" o={0.25} />
    <Lectern p={[2.9, 0, -4.6]} h={2.3} color="#1d2f4d" label="SEN" />
    <Person p={[-1.9, 0, -5.0]} h={3.85} look={merkley} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.4 }} />
    <Person p={[-5.2, 0, -4.4]} h={3.7} look={senator2} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.4]} h={3.7} look={senator} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    <PressCam p={[-8.6, 1.4, -3.4]} s={1.6} />
    <PressCam p={[8.6, 1.4, -3.4]} s={1.6} />
    {sK > 0.02 && t < 13.9 ? <group position={[0, 13.2, -10.2]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="SEN. JEFF MERKLEY" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" /></group> : null}
    {bK > 0.02 && t < 15.0 ? <group position={[0, 10.6, -9.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "HOUSE: 419–4", s: 80, c: "#ff9a8a" }, { t: "ONE DAY EARLIER", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 ? <group position={[0, 6.4, -9.2]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="BROUGHT IT FORWARD" bg="#101828" fg="#8ae8ff" size={68} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S4 16.12 – 23.36  the bill sits on Trump's desk =================== */
const K4: Key[] = [
  { t: 16.12, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 23.36, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 16.27, 16.82, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 18.21, 18.76, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 21.33, 21.88, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[16.5, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    {/* the desk: one thin bill folder on a big empty desk, a pen waiting */}
    <Box p={[0, 1.0, -5.2]} s={[9.0, 0.5, 3.4]} color="#5a3a1e" line={2} />
    <Box p={[-3.2, 1.5, -5.2]} s={[2.6, 0.35, 2.0]} color="#f5f7fa" line={1} />
    <Box p={[-3.2, 1.75, -5.2]} s={[2.3, 0.12, 1.8]} color="#c9a227" line={1} />
    <Cyl p={[3.4, 1.45, -5.2]} rt={0.12} rb={0.12} h={0.9} color="#14141f" rot={[0, 0, Math.PI / 2]} line={1} />
    <Glow p={[0, 3.2, -4.6]} r={3.2} color="#ffd36a" o={0.25} />
    <Person p={[-5.6, 0, -4.0]} h={3.8} look={official} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.6, 0, -4.0]} h={3.8} look={senator} f={f} pose={{ mood: "worry", arms: "head", lookX: -0.5, nerv: 0.35 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 18.21 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "ON TRUMP'S DESK", s: 76, c: "#ffd36a" }, { t: "ONE BILL, WAITING", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 && t < 21.33 ? <group position={[0, 9.2, -9.6]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "SIGN IT", s: 80, c: "#ff9a8a" }, { t: "OR VETO IT?", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 6.2, -9.2]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="“WE WILL REVIEW IT”" bg="#101828" fg="#8ae8ff" size={76} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S5 23.36 – 31.77  payoff: 2.5 million pages still hidden =================== */
const K5: Key[] = [
  { t: 23.36, pos: [-1.0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 31.77, pos: [-0.6, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const sK = seg(t, 23.36, 23.91, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 24.13, 24.68, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 27.51, 28.06, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[24.3, 0.09], [27.7, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#200f16" b="#180a10" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2a1218" line={0} />
    {/* the records room: a small released stack, a towering hidden stack */}
    <FileStack p={[-6.4, 0, -5.4]} n={4} color="#2fd46a" />
    <FileStack p={[5.6, 0, -5.4]} n={12} color="#e5233a" />
    <Box p={[5.6, 0.28 + 12 * 0.55 + 0.3, -5.4]} s={[2.2, 0.5, 1.8]} color="#14141f" line={2} />
    <Glow p={[5.6, 4.5, -4.8]} r={2.6} color="#e5233a" o={0.3} />
    <Person p={[0, 0, -3.6]} h={3.8} look={keeper} f={f} pose={{ mood: "shock", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5, nerv: 0.35 }} />
    <Person p={[-3.6, 0, -4.0]} h={3.7} look={senator2} f={f} pose={{ mood: "worry", arms: "head", lookX: -0.5, nerv: 0.4 }} />
    {sK > 0.02 && t < 24.13 ? <group position={[0, 13.4, -10.2]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="HERE IS THE STAKE" bg="#101828" fg="#ffd36a" size={84} frame="#c9a227" /></group> : null}
    {bK > 0.02 && t < 27.51 ? <group position={[0, 10.6, -10.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#2fd46a" lines={[{ t: "3.5 MILLION PAGES", s: 68, c: "#2fd46a" }, { t: "RELEASED", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 7.0, -9.4]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "2.5 MILLION PAGES", s: 68, c: "#ff9a8a" }, { t: "STILL HIDDEN", s: 76, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 31.77 – 39.38  the bill's power: sue the DOJ =================== */
const K6: Key[] = [
  { t: 31.77, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 39.38, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 31.77, 32.32, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 33.02, 33.57, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 36.0, 36.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[33.2, 0.08]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#1a1a2e" b="#121222" unit={2.6} w={60} d={52} />
    <BrickWall p={[0, 5.8, -10.4]} s={[27, 11.6]} a="#4a3421" b="#38260f" />
    {/* the courthouse steps: three columns, three people standing together */}
    <Cyl p={[-7.6, 3.4, -6.2]} rt={0.55} rb={0.65} h={6.8} color="#d8d2c4" line={2} />
    <Cyl p={[0, 3.4, -6.6]} rt={0.55} rb={0.65} h={6.8} color="#d8d2c4" line={2} />
    <Cyl p={[7.6, 3.4, -6.2]} rt={0.55} rb={0.65} h={6.8} color="#d8d2c4" line={2} />
    <Box p={[0, 7.2, -6.4]} s={[19.5, 0.8, 1.6]} color="#d8d2c4" line={2} />
    <Box p={[-5.4, 0.35, -4.6]} s={[4.4, 0.7, 2.4]} color="#8a7a5a" line={2} />
    <Box p={[5.4, 0.35, -4.6]} s={[4.4, 0.7, 2.4]} color="#8a7a5a" line={2} />
    <Person p={[-4.6, 0, -3.8]} h={3.7} look={senator} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[0, 0, -3.4]} h={3.7} look={senator2} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.2 }} />
    <Person p={[4.6, 0, -3.8]} h={3.7} look={merkley} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [-0.9, 0.4], lookX: -0.5 }} />
    {bK > 0.02 && t < 33.02 ? <group position={[0, 13.0, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "THIS BILL", s: 80, c: "#ffd36a" }, { t: "CHANGES THAT", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 && t < 36.0 ? <group position={[0, 9.6, -9.8]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "SUE THE", s: 76, c: "#ff9a8a" }, { t: "JUSTICE DEPARTMENT", s: 52, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 8.6, -9.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="SURVIVORS · LAWMAKERS · STATE AGS" bg="#101828" fg="#8ae8ff" size={56} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S7 39.38 – 43.61  DOJ calls it deeply flawed — Congress passed it anyway =================== */
const K7: Key[] = [
  { t: 39.38, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 43.61, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const stK = seg(t, 39.38, 39.93, Easing.out(Easing.back(2.2)));
  const bK = seg(t, 41.53, 42.08, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[39.6, 0.09], [41.7, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1c1830" b="#140f20" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#232340" line={0} />
    {/* the DOJ facade: dark stone, one red stamp across the frame */}
    <Box p={[-8.0, 3.0, -6.4]} s={[2.6, 6.0, 1.6]} color="#2b2b45" line={2} />
    <Box p={[8.0, 3.0, -6.4]} s={[2.6, 6.0, 1.6]} color="#2b2b45" line={2} />
    <Box p={[0, 6.8, -6.4]} s={[14.0, 1.0, 1.6]} color="#2b2b45" line={2} />
    <Box p={[0, 2.6, -6.2]} s={[4.0, 5.2, 0.4]} color="#14141f" line={2} />
    <Person p={[-4.6, 0, -4.0]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[4.6, 0, -4.0]} h={3.7} look={senator} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.5, nerv: 0.4 }} />
    {stK > 0.02 && t < 41.53 ? <group position={[0, 10.6, -9.6]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={12.0} text="DEEPLY FLAWED" color="#e5233a" /></group> : null}
    {bK > 0.02 ? <group position={[0, 9.6, -9.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#2fd46a" lines={[{ t: "CONGRESS PASSED IT", s: 64, c: "#2fd46a" }, { t: "ANYWAY, UNANIMOUSLY", s: 56, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S8 43.61 – 46.20  closing: will Trump sign it? =================== */
const K8: Key[] = [
  { t: 43.61, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 46.20, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S8 = ({ t, f }: Ctx) => {
  const bK = seg(t, 43.77, 44.32, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 44.72, 45.27, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[6.5, 8.5, -9.5]} r={3.2} color="#ffd36a" o={0.4} />
    {/* dawn over the skyline: the question hangs over the city */}
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Building p={[-4.6, 0, -12]} s={[3.0, 5.5, 3]} color="#282840" seed={5} />
    <Building p={[4.8, 0, -12]} s={[3.0, 6.2, 3]} color="#202038" seed={9} />
    <Person p={[-5.4, 0, -5.2]} h={3.85} look={senator} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5, hunch: 0.35 }} />
    <Person p={[5.4, 0, -5.2]} h={3.85} look={senator2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5, hunch: 0.35 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 44.72 ? <group position={[0, 12.4, -10.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "WILL TRUMP", s: 80, c: "#ff9a8a" }, { t: "SIGN IT?", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 3.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 4.62, 11.58, 16.12, 23.36, 31.77, 39.38, 43.61, 46.20];
export const FbV24: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a0a18">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#120e20" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0e1622">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d1608" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#180a10" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#170e04">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0c1626" trans="flash">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0c1626">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 4.62 ? "rgba(255,90,90,.05)" : t < 11.58 ? "rgba(255,200,110,.06)" : t < 16.12 ? "rgba(120,190,255,.06)" : t < 23.36 ? "rgba(255,200,110,.06)" : t < 31.77 ? "rgba(255,90,90,.05)" : t < 39.38 ? "rgba(255,200,110,.06)" : t < 43.61 ? "rgba(255,90,90,.05)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
