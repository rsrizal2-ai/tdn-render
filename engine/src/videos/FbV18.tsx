// FB REEL #18 — "Shut Down Before Anything Happened":
// On Monday 30 Nov 2026 police in Trier, Germany, closed the city's
// Christmas market after a warning that a 22-year-old Jordanian student
// posed a serious threat. The student studies at Trier University; police
// say he posted material online that set off the alarm. Officers searched
// his apartment in the afternoon — he was not there. Hours later they found
// him in the city centre and brought him to the ground. German media report
// he had allegedly announced an attack in a video; police have NOT confirmed
// that, and say the motive is still under investigation. By 6 p.m. the market
// was open again and police said the danger had passed. It came almost six
// years to the day after a deadly car rampage in the same streets.
// Verified 3 Dec 2026 (Reuters; Deutsche Welle; Fox News; Seznam Zpravy via
// Der Spiegel/Bild for the alleged-video reports only — police unconfirmed).
// 9:16 720x1280 30fps, 1328 frames (44.18 s voiceover). Production only — parent releases.
// CUTS = [0, 4.95, 12.31, 18.52, 25.19, 32.46, 36.44, 44.18].
// S1 hook / S2 the closure / S3 the student / S4 the search and arrest /
// S5 payoff: reported vs not confirmed / S6 reopening / S7 closing
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const officer: Look = { skin: "#d9a06a", body: "#1d2f4d", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const officer2: Look = { skin: "#e8b98d", body: "#24344f", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const student: Look = { skin: "#c98f5f", body: "#3a2a4d", outfit: "hoodie", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const official: Look = { skin: "#f2c894", body: "#2c4a6e", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const resident: Look = { skin: "#e8b98d", body: "#5e2a2a", outfit: "suit", tie: "#2f8f6e", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };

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
/* a market stall: striped awning, counter, warm lamp glow */
const Stall: React.FC<{ p: V3; awn: string; flip?: boolean }> = ({ p, awn, flip }) => (
  <group position={p} scale={[flip ? -1 : 1, 1, 1]}>
    <Box p={[-1.6, 1.0, 0]} s={[0.28, 2.0, 0.28]} color="#5a3a1e" line={1} />
    <Box p={[1.6, 1.0, 0]} s={[0.28, 2.0, 0.28]} color="#5a3a1e" line={1} />
    <Box p={[0, 1.1, 0]} s={[3.6, 1.1, 1.4]} color="#6e4423" line={2} />
    <Box p={[0, 2.35, 0.1]} s={[4.0, 0.5, 1.8]} color={awn} line={2} />
    <Box p={[0, 2.0, 0.75]} s={[0.5, 0.5, 0.1]} color="#ffd36a" line={1} />
    <Glow p={[0, 2.0, 1.0]} r={1.4} color="#ffd36a" o={0.45} />
  </group>
);
/* police tape strung between two posts */
const Tape: React.FC<{ p: V3; w?: number }> = ({ p, w = 9 }) => (
  <group position={p}>
    <Cyl p={[-w / 2, 0.9, 0]} rt={0.09} rb={0.11} h={1.8} color="#3a3a48" line={1} />
    <Cyl p={[w / 2, 0.9, 0]} rt={0.09} rb={0.11} h={1.8} color="#3a3a48" line={1} />
    <Box p={[0, 1.55, 0]} s={[w, 0.42, 0.06]} color="#ffd21f" line={1} />
    <CanvasPlane p={[0, 1.55, 0.05]} s={[w, 0.42]} px={[1024, 48]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.fillStyle = "#14141f"; c.font = "900 34px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText("POLICE  •  POLICE  •  POLICE", W / 2, H / 2);
    }} />
  </group>
);

/* =================== S1 0 – 4.95  hook: market shut down, student arrested =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 4.95, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 3.01, 3.56, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[1.0, 0.08]]} />
    <Lights warm="#ffd9a8" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#1a2036" b="#141a2c" unit={2.6} w={56} d={46} />
    {/* dusk Christmas market: two stalls, police tape across the square */}
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#101d33" line={0} />
    <Stall p={[-5.2, 0, -5.6]} awn="#7a1f2b" />
    <Stall p={[5.2, 0, -5.6]} awn="#1d4a3a" flip />
    <Tape p={[0, 0, -3.2]} w={10} />
    <Person p={[-3.6, 0, -4.4]} h={3.85} look={officer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[3.6, 0, -4.4]} h={3.85} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3, nerv: 0.25 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 3.01 ? <group position={[0, 12.6, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "CHRISTMAS MARKET", s: 72, c: "#ff9a8a" }, { t: "SHUT DOWN", s: 88, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 7.0, -9.6]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "ONE STUDENT", s: 72, c: "#ffd36a" }, { t: "ARRESTED", s: 80, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 4.95 – 12.31  Monday: police close the market =================== */
const K2: Key[] = [
  { t: 4.95, pos: [-1.2, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 12.31, pos: [-0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const sK = seg(t, 5.11, 5.66, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 6.16, 6.71, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 11.14, 11.69, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[6.2, 0.08]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#14263e" b="#101e33" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* officers at the barrier, the empty market behind them */}
    <Tape p={[0, 0, -5.0]} w={12} />
    <Stall p={[-6.4, 0, -7.6]} awn="#7a1f2b" />
    <Person p={[-4.4, 0, -4.6]} h={3.85} look={officer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.4, 0, -4.6]} h={3.85} look={officer2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.25 }} />
    <Person p={[0, 0, -3.4]} h={3.7} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.3, nerv: 0.25 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {sK > 0.02 && t < 6.16 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[9.6, 0.95]} text="MONDAY" bg="#101828" fg="#ffd36a" size={96} frame="#c9a227" /></group> : null}
    {s2K > 0.02 && t < 11.14 ? <group position={[0, 10.2, -10]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[11.2, 0.95]} text="TRIER, GERMANY" bg="#101828" fg="#8ae8ff" size={84} frame="#38b6d9" /></group> : null}
    {bK > 0.02 ? <group position={[0, 6.8, -9.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "A SERIOUS", s: 72, c: "#ff9a8a" }, { t: "THREAT", s: 88, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 12.31 – 18.52  the student: Jordan, Trier University, posted online =================== */
const K3: Key[] = [
  { t: 12.31, pos: [1.2, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 18.52, pos: [0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 13.12, 13.67, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 14.43, 14.98, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 16.73, 17.28, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[15.9, 0.08]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    {/* a student room at night: desk, glowing phone in hand, bookshelf */}
    <Box p={[-6.0, 1.0, -5.4]} s={[2.4, 2.0, 1.2]} color="#5a3a1e" line={2} />
    <Box p={[6.2, 1.4, -6.0]} s={[2.2, 2.8, 1.0]} color="#2c4a6e" line={2} />
    <Box p={[6.2, 2.2, -5.4]} s={[1.8, 0.12, 0.8]} color="#ffd36a" line={1} />
    <Box p={[6.2, 1.5, -5.4]} s={[1.8, 0.12, 0.8]} color="#8ae8ff" line={1} />
    <Person p={[-1.2, 0, -4.8]} h={3.85} look={student} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.7, armR: [0.7, 0.5], lookX: 0.5 }} />
    <Box p={[0.6, 2.6, -4.2]} s={[0.9, 1.5, 0.12]} color="#0b0d1a" line={2} />
    <Glow p={[0.6, 2.6, -3.9]} r={1.6} color="#8ae8ff" o={0.5} />
    <Person p={[4.6, 0, -4.6]} h={3.7} look={official} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.25 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 14.43 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "FROM JORDAN", s: 84, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 && t < 16.73 ? <group position={[0, 10.2, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.4, 0.95]} text="TRIER UNIVERSITY" bg="#101828" fg="#8ae8ff" size={80} frame="#38b6d9" /></group> : null}
    {b2K > 0.02 ? <group position={[0, 6.8, -9.4]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "POSTED ONLINE", s: 80, c: "#8ae8ff" }]} /></group> : null}
  </>);
};

/* =================== S4 18.52 – 25.19  the search: empty apartment, then the arrest =================== */
const K4: Key[] = [
  { t: 18.52, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 25.19, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const sK = seg(t, 19.55, 20.1, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 21.5, 22.05, Easing.out(Easing.back(2.2)));
  const bK = seg(t, 24.6, 25.19, Easing.out(Easing.back(1.7)));
  const found = seg(t, 22.87, 23.4);
  return (<>
    <Cam t={t} keys={K4} impacts={[[22.9, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#2a0f14" b="#1d0a0e" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3d1a22" line={0} />
    {/* an open apartment door, the room empty behind it; then the street arrest */}
    <Box p={[-4.6, 3.4, -8.6]} s={[5.2, 6.8, 0.5]} color="#3a2a1e" line={2} />
    <Box p={[-4.6, 3.4, -8.2]} s={[4.2, 6.0, 0.2]} color="#14141f" line={1} />
    <Person p={[-1.2, 0, -5.4]} h={3.85} look={officer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Person p={[1.4, 0, -5.4]} h={3.85} look={officer2} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.25 }} />
    {found > 0.02 ? <Person p={[5.4, 0, -4.4]} h={3.7} look={student} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.55, nerv: 0.4 }} /> : null}
    {found > 0.02 ? <Person p={[3.4, 0, -4.2]} h={3.85} look={officer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} /> : null}
    <Plant p={[-9.2, 0, -3.6]} />
    {sK > 0.02 && t < 21.5 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.95]} text="APARTMENT SEARCHED" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" /></group> : null}
    {stK > 0.02 && t < 24.6 ? <group position={[0, 8.2, -9.2]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={11.0} text="NOT THERE" /></group> : null}
    {bK > 0.02 ? <group position={[0, 6.8, -9.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#e5233a" lines={[{ t: "BROUGHT TO", s: 68, c: "#ff9a8a" }, { t: "THE GROUND", s: 68, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 25.19 – 32.46  payoff: reported attack vs not confirmed =================== */
const K5: Key[] = [
  { t: 25.19, pos: [-1.0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 32.46, pos: [-0.6, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 26.2, 26.75, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 28.95, 29.5, Easing.out(Easing.back(2.2)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[27.0, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#0d2f47" b="#0a2438" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d3a52" line={0} />
    {/* a press room: official at the podium, the phone video on a big screen */}
    <Box p={[0, 1.3, -5.2]} s={[3.4, 2.6, 1.6]} color="#5a3a1e" line={2} />
    <Box p={[0, 6.4, -9.6]} s={[9.0, 5.0, 0.3]} color="#0b0d1a" line={2} />
    <Box p={[0, 6.4, -9.3]} s={[1.6, 2.6, 0.1]} color="#1d2a44" line={1} />
    <Glow p={[0, 6.4, -9.0]} r={2.4} color="#8ae8ff" o={0.4} />
    <Person p={[-4.6, 0, -4.8]} h={3.85} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -4.8]} h={3.85} look={officer2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.25 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 28.95 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "AN ATTACK", s: 76, c: "#ff9a8a" }, { t: "ANNOUNCED", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 7.0, -9.4]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="NOT CONFIRMED" color="#38b6d9" /></group> : null}
  </>);
};

/* =================== S6 32.46 – 36.44  reopening: 6 p.m., danger passed =================== */
const K6: Key[] = [
  { t: 32.46, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 36.44, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 32.67, 33.22, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 35.31, 35.86, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    <Glow p={[6.5, 8.5, -9.5]} r={4.0} color="#ffd36a" o={0.5} />
    {/* the market lights come back on: stalls lit, people return */}
    <Stall p={[-5.2, 0, -5.6]} awn="#7a1f2b" />
    <Stall p={[5.2, 0, -5.6]} awn="#1d4a3a" flip />
    <Person p={[-3.4, 0, -4.4]} h={3.7} look={resident} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[3.4, 0, -4.4]} h={3.7} look={officer} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Person p={[0, 0, -3.6]} h={3.6} look={student} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.2 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 35.31 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "6 PM — OPEN", s: 76, c: "#8affc1" }, { t: "AGAIN", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 7.0, -9.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.95]} text="DANGER HAS PASSED" bg="#0d2f1a" fg="#8affc1" size={80} frame="#2fd46a" /></group> : null}
  </>);
};

/* =================== S7 36.44 – 44.18  closing: six years after the rampage =================== */
const K7: Key[] = [
  { t: 36.44, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 44.18, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 37.5, 38.05, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 41.0, 41.55, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 42.7, 43.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#dfe8ff" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* a quiet street at night: candles on the pavement, the market behind */}
    <Cyl p={[-2.2, 0.35, -4.2]} rt={0.16} rb={0.2} h={0.7} color="#e9e4d8" line={1} />
    <Glow p={[-2.2, 0.9, -4.2]} r={1.2} color="#ffd36a" o={0.6} />
    <Cyl p={[2.2, 0.35, -4.2]} rt={0.16} rb={0.2} h={0.7} color="#e9e4d8" line={1} />
    <Glow p={[2.2, 0.9, -4.2]} r={1.2} color="#ffd36a" o={0.6} />
    <Person p={[-5.4, 0, -5.4]} h={3.85} look={officer} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[5.4, 0, -5.4]} h={3.85} look={resident} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 41.0 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "SIX YEARS AFTER", s: 68, c: "#ffd36a" }, { t: "THE RAMPAGE", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 8.6, -9.6]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "THE WARNING", s: 68, c: "#8ae8ff" }, { t: "CAME FIRST", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 3.0, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 4.95, 12.31, 18.52, 25.19, 32.46, 36.44, 44.18];
export const FbV18: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1424">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101c30" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#101c30">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d1608" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0c1626" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0c1626">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0c1626">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 4.95 ? "rgba(255,200,110,.06)" : t < 12.31 ? "rgba(120,190,255,.06)" : t < 18.52 ? "rgba(120,190,255,.06)" : t < 25.19 ? "rgba(255,80,80,.06)" : t < 32.46 ? "rgba(255,200,110,.06)" : t < 36.44 ? "rgba(255,200,110,.06)" : "rgba(120,190,255,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
