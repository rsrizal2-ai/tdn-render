// FB REEL #43 — "Beaten to Death by Her Own Classmates"
// FB 22:00 slot, premake 6 Dec 2026. Story: Silva Nur Intania Putri, 17,
// a Year 12 student at SMAN 7 Malang, East Java, died on the evening of
// Wed 25 Nov 2026 after an alleged group attack by fellow students near
// the Bulan Terang Utama housing complex. On Wed 2 Dec 2026 East Java
// Police charged the four main suspects (girls aged 16, 16, 17, 16) with
// premeditated murder after coordination with prosecutors and a closed
// re-enactment of 50 scenes; as underage offenders they face 10-13 years.
// Four more suspects were named 1 Dec (RY 18, ASF 17, BYP 19, APHS 15);
// eight in total, all could face premeditated murder charges. Protests
// shook Malang 27-28 Nov; the Malang police chief was sanctioned 30 Nov;
// the case moved to East Java Regional Police 1 Dec. Justice/process
// framing only: no depiction of the assault, no graphic detail, no comedy.
// Verified 6 Dec 2026 (jawawa 2 Dec + 3 Dec articles; Wikipedia, citing
// Kompas/detik/Antara — all agree on the core facts above).
// 9:16 720x1280 30fps, 1393 frames (46.34 s voiceover). Production only — parent releases.
// CUTS = [0, 3.53, 7.3, 12.81, 18.04, 24.79, 31.55, 36.81, 46.34].
// S1 hook four teens / premeditated murder / S2 seventeen, Malang East Java
// / S3 Wednesday 25 November, alleged group attack (empty street, police tape)
// / S4 PAYOFF MIDDLE: charged December 2, premeditated murder (press conference)
// / S5 ages 16, 16, 17, 16 — 10-13 years in prison / S6 50 scenes, closed
// re-enactment, prosecutors watching / S7 four more suspects, eight in total
// / S8 protests, police chief sanctioned, eight suspects, one dead schoolgirl —
// will the courts deliver justice?
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane, BrickWall } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Building } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const reporter: Look = { skin: "#d9a06a", body: "#2a5e8f", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const officer: Look = { skin: "#c98f5f", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const lawyer: Look = { skin: "#e8b98d", body: "#3a3a4a", outfit: "blazer", hair: "short", hairColor: "#4a3520", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV42/FbV33) ---------- */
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

/* ---------- shared props (same as FbV42) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);

/* a memorial candle: small cylinder + warm glow */
const Candle: React.FC<{ p: V3; h?: number }> = ({ p, h = 0.7 }) => (
  <group position={p}>
    <Cyl p={[0, h / 2, 0]} rt={0.14} rb={0.14} h={h} color="#f5f7fa" line={1} />
    <Glow p={[0, h + 0.25, 0]} r={0.55} color="#ffb37a" o={0.75} />
  </group>
);

/* =================== S1 0 – 3.53  hook: four teens, premeditated murder =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 3.53, pos: [0, 4.2, 16.6], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const flick = 0.55 + 0.12 * Math.sin(t * 7.3);
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.55, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#141c2e" b="#0f1524" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#101828" line={0} />
    {/* night school gate: dark wall, gate bars, candle vigil glow at the foot */}
    <Box p={[-6.5, 4.0, -9.6]} s={[1.0, 8.0, 0.6]} color="#23233a" line={2} />
    <Box p={[6.5, 4.0, -9.6]} s={[1.0, 8.0, 0.6]} color="#23233a" line={2} />
    <Box p={[0, 7.6, -9.6]} s={[14.0, 1.0, 0.6]} color="#23233a" line={2} />
    <Box p={[-3.5, 5.4, -9.6]} s={[0.28, 3.6, 0.28]} color="#3a3a4a" line={1} />
    <Box p={[-1.2, 5.4, -9.6]} s={[0.28, 3.6, 0.28]} color="#3a3a4a" line={1} />
    <Box p={[1.2, 5.4, -9.6]} s={[0.28, 3.6, 0.28]} color="#3a3a4a" line={1} />
    <Box p={[3.5, 5.4, -9.6]} s={[0.28, 3.6, 0.28]} color="#3a3a4a" line={1} />
    <Glow p={[0, 2.2, -8.6]} r={3.4} color="#ffb37a" o={flick * 0.5} />
    <Candle p={[-2.4, 0, -7.6]} />
    <Candle p={[-0.8, 0, -7.9]} h={0.55} />
    <Candle p={[0.9, 0, -7.6]} />
    <Candle p={[2.5, 0, -7.9]} h={0.6} />
    <Box p={[-1.6, 0.25, -7.2]} s={[1.4, 0.5, 0.9]} color="#f5f7fa" line={1} />
    <Box p={[1.7, 0.25, -7.2]} s={[1.4, 0.5, 0.9]} color="#e8eef7" line={1} />
    <Person p={[-4.8, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.8, 0, -4.2]} h={3.7} look={officer} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.7, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#2a0d05" frame="#e5233a" lines={[{ t: "FOUR TEENS", s: 100, c: "#ff9a8a" }, { t: "PREMEDITATED MURDER", s: 62, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 3.53 – 7.3  Silva, seventeen, Malang East Java =================== */
const K2: Key[] = [
  { t: 3.53, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 7.3, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 3.9, 4.45, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 5.85, 6.4, Easing.out(Easing.back(1.7)));
  const flick = 0.55 + 0.12 * Math.sin(t * 6.1);
  return (<>
    <Cam t={t} keys={K2} impacts={[[3.85, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1a2438" b="#141d2e" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#182636" line={0} />
    {/* the school: pale facade, blue roof, rows of windows, gate below */}
    <Box p={[0, 4.6, -9.0]} s={[15.0, 9.2, 1.2]} color="#d9d4c5" line={2} />
    <Box p={[0, 9.6, -9.0]} s={[16.4, 1.0, 1.6]} color="#2a5e8f" line={2} />
    <Box p={[-5.2, 6.4, -8.3]} s={[2.2, 2.2, 0.3]} color="#8ae8ff" line={1} />
    <Box p={[-1.8, 6.4, -8.3]} s={[2.2, 2.2, 0.3]} color="#8ae8ff" line={1} />
    <Box p={[1.8, 6.4, -8.3]} s={[2.2, 2.2, 0.3]} color="#8ae8ff" line={1} />
    <Box p={[5.2, 6.4, -8.3]} s={[2.2, 2.2, 0.3]} color="#8ae8ff" line={1} />
    <Box p={[0, 1.6, -8.3]} s={[3.4, 3.2, 0.4]} color="#5e2d0e" line={2} />
    {/* memorial candles + flowers at the gate */}
    <Glow p={[0, 1.6, -7.0]} r={3.0} color="#ffb37a" o={flick * 0.45} />
    <Candle p={[-3.2, 0, -6.6]} />
    <Candle p={[-1.6, 0, -6.9]} h={0.55} />
    <Candle p={[1.6, 0, -6.9]} h={0.6} />
    <Candle p={[3.2, 0, -6.6]} />
    <Box p={[-2.4, 0.25, -6.4]} s={[1.4, 0.5, 0.9]} color="#f5f7fa" line={1} />
    <Box p={[2.4, 0.25, -6.4]} s={[1.4, 0.5, 0.9]} color="#e8eef7" line={1} />
    <Person p={[-5.0, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    {bK > 0.02 && t < 5.85 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "SEVENTEEN", s: 96, c: "#ffd36a" }, { t: "YEARS OLD", s: 88, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#38b6d9" lines={[{ t: "MALANG", s: 96, c: "#8ae8ff" }, { t: "EAST JAVA", s: 84, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 7.3 – 12.81  Wednesday 25 November; alleged group attack =================== */
const K3: Key[] = [
  { t: 7.3, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 12.81, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 7.6, 8.15, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 10.7, 11.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[7.75, 0.08]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#23283a" b="#1a1f30" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2436" line={0} />
    <Glow p={[0, 8.6, -10.6]} r={4.6} color="#ff8a3c" o={0.3} />
    {/* dusk street corner: empty road, houses, a street lamp — police tape, no people in the frame */}
    <Box p={[0, 0.25, -5.4]} s={[20.0, 0.5, 9.0]} color="#2a2f42" line={2} />
    <Box p={[-7.0, 2.2, -8.4]} s={[5.0, 4.4, 2.0]} color="#3a3f55" line={2} />
    <Box p={[7.0, 2.2, -8.4]} s={[5.0, 4.4, 2.0]} color="#333848" line={2} />
    <Box p={[-7.0, 3.6, -8.3]} s={[1.6, 1.4, 0.3]} color="#ffd36a" line={1} />
    <Box p={[7.0, 3.6, -8.3]} s={[1.6, 1.4, 0.3]} color="#ffd36a" line={1} />
    <Cyl p={[-8.6, 3.4, -4.6]} rt={0.12} rb={0.12} h={6.8} color="#1d1d30" line={1} />
    <Glow p={[-8.6, 6.9, -4.6]} r={1.2} color="#ffd36a" o={0.6} />
    {/* police tape across the road, behind the presenters so it never slices their bodies */}
    <Box p={[0, 1.9, -5.2]} s={[15.0, 0.5, 0.2]} color="#e8c832" line={1} />
    <Box p={[-5.0, 1.9, -5.2]} s={[0.5, 0.5, 0.24]} color="#1a1a22" line={0} />
    <Box p={[-2.5, 1.9, -5.2]} s={[0.5, 0.5, 0.24]} color="#1a1a22" line={0} />
    <Box p={[0, 1.9, -5.2]} s={[0.5, 0.5, 0.24]} color="#1a1a22" line={0} />
    <Box p={[2.5, 1.9, -5.2]} s={[0.5, 0.5, 0.24]} color="#1a1a22" line={0} />
    <Box p={[5.0, 1.9, -5.2]} s={[0.5, 0.5, 0.24]} color="#1a1a22" line={0} />
    <Person p={[-5.0, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.0, 0, -4.2]} h={3.7} look={officer} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 && t < 10.7 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "WEDNESDAY", s: 92, c: "#ffd36a" }, { t: "25 NOVEMBER", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "ALLEGED GROUP", s: 84, c: "#ff9a8a" }, { t: "ATTACK", s: 96, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 12.81 – 18.04  PAYOFF MIDDLE: charged December 2, premeditated murder =================== */
const K4: Key[] = [
  { t: 12.81, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 18.04, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const sK = seg(t, 13.0, 13.55, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 14.9, 15.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[14.95, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1a2438" b="#141d2e" unit={2.6} w={58} d={48} />
    <BrickWall p={[0, 5.8, -10.4]} s={[27, 11.6]} a="#2a3038" b="#1f242e" />
    {/* police press conference: podium, two microphones, seal glow */}
    <Box p={[0, 1.1, -6.8]} s={[10.0, 2.2, 2.4]} color="#1d2f4d" line={2} />
    <Box p={[0, 2.35, -6.8]} s={[8.0, 0.35, 2.0]} color="#c9a227" line={1} />
    <Cyl p={[-1.2, 2.9, -6.8]} rt={0.28} rb={0.28} h={1.0} color="#101828" line={1} />
    <Cyl p={[1.2, 2.9, -6.8]} rt={0.28} rb={0.28} h={1.0} color="#101828" line={1} />
    <Glow p={[0, 8.6, -10.6]} r={4.0} color="#8ae8ff" o={0.25} />
    <Person p={[0, 0, -5.2]} h={3.9} look={officer} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0 }} />
    <Person p={[-5.2, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.2, 0, -4.2]} h={3.7} look={lawyer} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {sK > 0.02 && t < 14.9 ? <group position={[0, 12.8, -10.2]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5632a" lines={[{ t: "DECEMBER 2", s: 100, c: "#ffb37a" }]} /></group> : null}
    {bK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "CHARGED WITH", s: 80, c: "#ff9a8a" }, { t: "PREMEDITATED MURDER", s: 58, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 18.04 – 24.79  ages 16, 16, 17, 16 — 10 to 13 years =================== */
const K5: Key[] = [
  { t: 18.04, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 24.79, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 18.5, 19.05, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 22.8, 23.35, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[18.65, 0.08], [22.95, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#14202e" b="#0f1824" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#182636" line={0} />
    {/* four case files: one stack per suspect */}
    {[-6.5, -2.2, 2.2, 6.5].map((x, i) => (
      <group key={i} position={[x, 0, -8.2]}>
        <Box p={[0, 0.9, 0]} s={[3.4, 1.8, 1.0]} color="#f5f7fa" line={2} />
        <Box p={[0, 2.1, 0]} s={[3.0, 0.9, 1.0]} color="#c9a227" line={2} />
        <Box p={[0, 2.9, 0]} s={[2.6, 0.6, 1.0]} color="#e5233a" line={2} />
      </group>
    ))}
    <Glow p={[0, 8.6, -10.6]} r={4.0} color="#8ae8ff" o={0.25} />
    <Person p={[-5.2, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.2, 0, -4.2]} h={3.7} look={officer} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 && t < 22.8 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#38b6d9" lines={[{ t: "AGES 16, 16, 17, 16", s: 72, c: "#8ae8ff" }, { t: "ALL UNDERAGE", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "10 TO 13 YEARS", s: 88, c: "#ff9a8a" }, { t: "IN PRISON", s: 84, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 24.79 – 31.55  50 scenes, closed re-enactment, prosecutors watching =================== */
const K6: Key[] = [
  { t: 24.79, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 31.55, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 26.6, 27.15, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 29.6, 30.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[26.75, 0.08]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#1a2438" b="#141d2e" unit={2.6} w={58} d={48} />
    <BrickWall p={[0, 5.8, -10.4]} s={[27, 11.6]} a="#2a3038" b="#1f242e" />
    {/* the re-enactment hall: long table, case papers, numbered scene markers */}
    <Box p={[0, 1.1, -6.8]} s={[13.0, 2.2, 2.6]} color="#5e2d0e" line={2} />
    <Box p={[-4.5, 2.5, -6.8]} s={[2.2, 0.5, 1.6]} color="#f5f7fa" line={1} />
    <Box p={[-1.5, 2.5, -6.8]} s={[2.2, 0.5, 1.6]} color="#e8eef7" line={1} />
    <Box p={[1.5, 2.5, -6.8]} s={[2.2, 0.5, 1.6]} color="#f5f7fa" line={1} />
    <Box p={[4.5, 2.5, -6.8]} s={[2.2, 0.5, 1.6]} color="#e8eef7" line={1} />
    <Glow p={[0, 8.6, -10.6]} r={4.4} color="#ffd36a" o={0.3} />
    <Person p={[-5.2, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.2, 0, -4.2]} h={3.7} look={lawyer} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 && t < 29.6 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "50 SCENES", s: 100, c: "#ffd36a" }, { t: "CLOSED RE-ENACTMENT", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#38b6d9" lines={[{ t: "PROSECUTORS WATCHING", s: 68, c: "#8ae8ff" }]} /></group> : null}
  </>);
};

/* =================== S7 31.55 – 36.81  four more suspects, eight in total =================== */
const K7: Key[] = [
  { t: 31.55, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 36.81, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 31.9, 32.45, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 33.9, 34.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[32.05, 0.08]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#14202e" b="#0f1824" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#182636" line={0} />
    <Glow p={[0, 8.6, -10.6]} r={4.6} color="#8ae8ff" o={0.3} />
    {/* eight case files now: four old stacks + four new ones */}
    {[-6.5, -2.2, 2.2, 6.5].map((x, i) => (
      <group key={i} position={[x, 0, -8.2]}>
        <Box p={[0, 0.9, 0]} s={[3.4, 1.8, 1.0]} color="#f5f7fa" line={2} />
        <Box p={[0, 2.1, 0]} s={[3.0, 0.9, 1.0]} color="#c9a227" line={2} />
        <Box p={[0, 2.9, 0]} s={[2.6, 0.6, 1.0]} color="#e5233a" line={2} />
      </group>
    ))}
    {[-4.4, 0, 4.4].map((x, i) => (
      <group key={i} position={[x, 0, -5.4]}>
        <Box p={[0, 0.7, 0]} s={[2.6, 1.4, 0.9]} color="#e8eef7" line={2} />
        <Box p={[0, 1.7, 0]} s={[2.2, 0.7, 0.9]} color="#38b6d9" line={2} />
      </group>
    ))}
    <Plant p={[-8.8, 0, -4.6]} />
    <Plant p={[8.8, 0, -4.6]} />
    <Person p={[-5.2, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.2, 0, -4.2]} h={3.7} look={officer} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 && t < 33.9 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#38b6d9" lines={[{ t: "FOUR MORE", s: 92, c: "#8ae8ff" }, { t: "SUSPECTS", s: 92, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "EIGHT IN TOTAL", s: 92, c: "#ff9a8a" }, { t: "SAME CHARGE?", s: 84, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S8 36.81 – 46.34  closing: protests, sanction, eight suspects — will the courts deliver justice? =================== */
const K8: Key[] = [
  { t: 36.81, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 46.34, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S8 = ({ t, f }: Ctx) => {
  const bK = seg(t, 37.0, 37.55, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 38.4, 38.95, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 41.5, 42.05, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 43.7, 44.25, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 45.1, 45.65, Easing.out(Easing.back(1.7)));
  const flick = 0.55 + 0.12 * Math.sin(t * 6.7);
  return (<>
    <Cam t={t} keys={K8} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[0, 6.8, -10.6]} r={4.4} color="#ff8a3c" o={0.4} />
    {/* dusk square — buildings, candle vigil in front, brand sign sits high at y=8.2 */}
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Building p={[0, 0, -13]} s={[4.2, 5.0, 3]} color="#1a2440" seed={11} />
    <Glow p={[0, 1.8, -7.0]} r={3.2} color="#ffb37a" o={flick * 0.45} />
    <Candle p={[-2.4, 0, -6.8]} />
    <Candle p={[-0.8, 0, -7.1]} h={0.55} />
    <Candle p={[0.9, 0, -6.8]} />
    <Candle p={[2.5, 0, -7.1]} h={0.6} />
    <Person p={[-5.2, 0, -5.2]} h={3.85} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.2, 0, -5.2]} h={3.85} look={officer} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 38.4 ? <group position={[0, 12.6, -10.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "PROTESTS SHOOK", s: 84, c: "#ffd36a" }, { t: "THE CITY", s: 88, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 41.5 ? <group position={[0, 12.6, -10.0]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#38b6d9" lines={[{ t: "POLICE CHIEF SANCTIONED", s: 64, c: "#8ae8ff" }]} /></group> : null}
    {b2K > 0.02 && t < 43.7 ? <group position={[0, 12.6, -10.0]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "EIGHT SUSPECTS.", s: 88, c: "#ff9a8a" }, { t: "ONE DEAD SCHOOLGIRL.", s: 62, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 && t < 45.1 ? <group position={[0, 12.6, -10.0]} scale={[s2K, s2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "WILL THE COURTS", s: 84, c: "#ffd36a" }, { t: "DELIVER JUSTICE?", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Board p={[0, 0, 0]} w={10.0} bg="#12081f" frame="#7a4a8c" lines={[{ t: "THE DAILY TOON NEWS", s: 76, c: "#ffd36a" }]} /></group> : null}
  </>);
};

const CUTS = [0, 3.53, 7.3, 12.81, 18.04, 24.79, 31.55, 36.81, 46.34];
export const FbV43: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1226">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#141d2e" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1a1f30" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#141d2e" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0f1824" trans="flash">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#141d2e" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0f1824" trans="flash">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0c1626">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 3.53 ? "rgba(40,80,160,.07)" : t < 7.3 ? "rgba(60,140,220,.06)" : t < 12.81 ? "rgba(255,160,80,.06)" : t < 18.04 ? "rgba(120,190,255,.05)" : t < 24.79 ? "rgba(120,190,255,.05)" : t < 31.55 ? "rgba(255,200,100,.05)" : t < 36.81 ? "rgba(120,190,255,.05)" : "rgba(255,160,80,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
