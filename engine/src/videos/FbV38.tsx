// FB REEL #38 — "A 12-Year-Old Stomped Him. He Died a Week Later."
// FB 12:00 slot, premake 6 Dec 2026. Story: NYC chef Liang Jie Cai, 42, a
// Chinese immigrant chef, died Fri 4 Dec 2026, a week after being attacked
// on Tue 25 Nov 2026 (Thanksgiving Eve) at Fort Hamilton Parkway station,
// Brooklyn. He was heading home from his restaurant shift on a northbound
// D train (~9:30 pm) when teenagers taunted him; he was chased onto the
// platform and left unconscious with severe head injuries. Emergency brain
// surgery at Maimonides Medical Center; he never regained consciousness.
// Three minors arrested — Christopher Rodriguez, 12, Naizaya Gaddist, 17,
// and Yana Jackson (teenage girl) — first charged with attempted murder.
// Brooklyn DA Eric Gonzalez intends to seek second-degree murder charges
// against the 17-year-old after the medical examiner's findings. The
// 12-year-old's case stays in Family Court (under 13, cannot be prosecuted
// by the DA); a murder conviction there means at most ~18 months in a
// juvenile detention facility, followed by supervision. No hate-crime motive
// had been publicly established as of early Dec 2026. Verified 6 Dec 2026
// (NY Post 4 Dec + Wikipedia, citing ABC News / CBS News — both agree on
// the dates, ages, charges, Family Court rule and the 18-month maximum).
// Justice/process framing only: no graphic depiction of the assault, no
// contact shown, no comedic framing. The girl's exact age is not used
// (sources differ: 15 in the NY Post body, 16 in its headline).
// 9:16 720x1280 30fps, 1357 frames (45.16 s voiceover). Production only — parent releases.
// CUTS = [0, 6.1, 12.76, 18.38, 22.86, 28.39, 32.82, 38.81, 45.16].
// S1 hook 12 / YEARS OLD / HE DIED ONE WEEK LATER · S2 Liang Jie Cai, chef
// heading home · S3 taunted on the train, chased onto the platform (no
// contact shown) · S4 PAYOFF MIDDLE: he never woke up, died December 4 ·
// S5 three teenagers arrested, youngest 12 · S6 murder charge sought for
// the 17 year old · S7 family court, max 18 months · S8 closing: a chef,
// a boy of 12, what is justice? + brand sign high at y=8.2.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane, BrickWall } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Building } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const chef: Look = { skin: "#d9a06a", body: "#f5f7fa", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const teen1: Look = { skin: "#c98f5f", body: "#5a2a4a", outfit: "shirt", shirt: "#e8eef7", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const teen2: Look = { skin: "#e8b98d", body: "#2a5e8f", outfit: "shirt", shirt: "#ffd36a", hair: "short", hairColor: "#4a3520", shoe: "#0c0c12" };
const teen3: Look = { skin: "#f2c894", body: "#5a7a2a", outfit: "shirt", shirt: "#f5f7fa", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const officer: Look = { skin: "#d9a06a", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const da: Look = { skin: "#e8b98d", body: "#1d2f4d", outfit: "suit", tie: "#c0392b", hair: "short", hairColor: "#e8c87a", shoe: "#0c0c12" };
const surgeon: Look = { skin: "#c98f5f", body: "#2a7a5e", outfit: "shirt", shirt: "#bfe8d8", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const reporter: Look = { skin: "#d9a06a", body: "#2a5e8f", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const woman: Look = { skin: "#c98f5f", body: "#7a2a4a", outfit: "shirt", shirt: "#ffd36a", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV33/FbV37) ---------- */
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

/* ---------- shared props (same as FbV33) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);

/* =================== S1 0 – 6.1  hook: 12 YEARS OLD =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 6.1, pos: [0, 4.2, 16.6], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 3.4, 3.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.55, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#1c1430" b="#150e24" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241a3e" line={0} />
    {/* night subway platform: pillars, a glowing strip, a distant train */}
    <Box p={[-9.2, 3.4, -9.0]} s={[1.6, 6.8, 1.6]} color="#2a1e4a" line={2} />
    <Box p={[9.2, 3.4, -9.0]} s={[1.6, 6.8, 1.6]} color="#2a1e4a" line={2} />
    <Box p={[0, 0.9, -8.6]} s={[19.5, 0.3, 0.6]} color="#ffd36a" line={1} />
    <Glow p={[0, 8.2, -10.6]} r={4.6} color="#e5233a" o={0.45} />
    <Person p={[-4.6, 0, -4.2]} h={3.7} look={chef} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0.5, sweat: 0.6 }} />
    <Person p={[4.6, 0, -4.2]} h={3.7} look={teen1} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.7, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#2a0d05" frame="#e5233a" lines={[{ t: "12", s: 150, c: "#ff6a5a" }, { t: "YEARS OLD", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.8, 0.95]} text="HE DIED ONE WEEK LATER" bg="#101828" fg="#8ae8ff" size={56} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S2 6.1 – 12.76  Liang Jie Cai, chef heading home =================== */
const K2: Key[] = [
  { t: 6.1, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 12.76, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 6.35, 6.9, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 9.4, 9.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[6.5, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1a2c44" b="#142238" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#22344e" line={0} />
    {/* inside the subway car: bench, poles, window strips */}
    <Box p={[-5.6, 1.0, -8.2]} s={[6.0, 0.5, 1.6]} color="#5e4020" line={2} />
    <Box p={[5.6, 1.0, -8.2]} s={[6.0, 0.5, 1.6]} color="#5e4020" line={2} />
    <Cyl p={[-3.2, 3.2, -7.6]} rt={0.14} rb={0.14} h={6.4} color="#c9a227" line={1} />
    <Cyl p={[3.2, 3.2, -7.6]} rt={0.14} rb={0.14} h={6.4} color="#c9a227" line={1} />
    <Box p={[-7.0, 6.4, -9.4]} s={[3.4, 1.4, 0.3]} color="#8ae8ff" line={1} />
    <Box p={[7.0, 6.4, -9.4]} s={[3.4, 1.4, 0.3]} color="#8ae8ff" line={1} />
    <Person p={[0, 0, -5.4]} h={3.7} look={chef} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0 }} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={woman} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "LIANG JIE CAI", s: 76, c: "#ffd36a" }, { t: "AGE 42 • CHEF", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.9, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.95]} text="HEADING HOME FROM WORK" bg="#2a0d05" fg="#ffb37a" size={60} frame="#e5632a" /></group> : null}
  </>);
};

/* =================== S3 12.76 – 18.38  taunted on the train, chased onto the platform =================== */
const K3: Key[] = [
  { t: 12.76, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 18.38, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 13.01, 13.56, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 15.9, 16.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[13.2, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#14202e" b="#0f1824" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#182636" line={0} />
    {/* platform edge: yellow line, pillars, a station sign — figures kept apart, no contact */}
    <Box p={[0, 0.9, -8.6]} s={[19.5, 0.3, 0.6]} color="#ffd36a" line={1} />
    <Box p={[-9.2, 3.4, -9.0]} s={[1.6, 6.8, 1.6]} color="#2a1e4a" line={2} />
    <Box p={[9.2, 3.4, -9.0]} s={[1.6, 6.8, 1.6]} color="#2a1e4a" line={2} />
    <Sign p={[0, 8.6, -9.6]} s={[10.4, 0.95]} text="FORT HAMILTON PARKWAY" bg="#101828" fg="#8ae8ff" size={56} frame="#38b6d9" />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={chef} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0.5, sweat: 0.6 }} />
    <Person p={[3.4, 0, -4.2]} h={3.5} look={teen1} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Person p={[5.6, 0, -4.2]} h={3.5} look={teen2} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "TAUNTED ON THE TRAIN", s: 64, c: "#ff9a8a" }, { t: "CHASED ONTO THE PLATFORM", s: 52, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 6.6, -9.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.9]} text="BROOKLYN • NOVEMBER 25" bg="#2a0f14" fg="#ff9a8a" size={60} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S4 18.38 – 22.86  PAYOFF MIDDLE: he never woke up =================== */
const K4: Key[] = [
  { t: 18.38, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 22.86, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 18.63, 19.18, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 20.6, 21.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[18.8, 0.09]]} />
    <Lights warm="#e8f4ff" />
    <Floor kind="tile" a="#dfe8ee" b="#c8d4dc" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#b8c8d4" line={0} />
    {/* hospital room: bed, monitor with a flat line glow, surgeon at the bedside */}
    <Box p={[-2.2, 1.1, -6.4]} s={[6.4, 0.6, 2.6]} color="#f5f7fa" line={2} />
    <Box p={[-4.6, 0.55, -6.4]} s={[0.5, 1.1, 0.5]} color="#5e4020" line={1} />
    <Box p={[0.2, 0.55, -6.4]} s={[0.5, 1.1, 0.5]} color="#5e4020" line={1} />
    <Box p={[-4.4, 1.6, -6.4]} s={[1.8, 0.7, 0.6]} color="#f5f7fa" line={1} />
    <Box p={[3.4, 3.6, -8.4]} s={[3.0, 2.2, 0.4]} color="#101828" line={2} />
    <Glow p={[3.4, 3.6, -8.1]} r={1.4} color="#38b6d9" o={0.5} />
    <Box p={[3.4, 3.6, -8.1]} s={[2.4, 0.25, 0.2]} color="#8ae8ff" line={0} />
    <Person p={[1.6, 0, -4.6]} h={3.7} look={surgeon} f={f} pose={{ mood: "worry", arms: "head", lookX: -0.5, sweat: 0.5 }} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={woman} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "HE NEVER WOKE UP", s: 76, c: "#ff9a8a" }, { t: "DIED DECEMBER 4", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.9, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="BRAIN SURGERY COULD NOT SAVE HIM" bg="#101828" fg="#8ae8ff" size={50} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S5 22.86 – 28.39  three teenagers arrested =================== */
const K5: Key[] = [
  { t: 22.86, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 28.39, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 23.11, 23.66, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 25.6, 26.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[23.3, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1a2c44" b="#142238" unit={2.6} w={58} d={48} />
    <BrickWall p={[0, 5.8, -10.4]} s={[27, 11.6]} a="#2c3a55" b="#22304a" />
    {/* police station wall: three young figures with an officer, ages above them */}
    <Sign p={[-4.4, 7.4, -9.6]} s={[3.4, 0.9]} text="12" bg="#2a0d05" fg="#ff9a8a" size={84} frame="#e5233a" />
    <Sign p={[0, 7.4, -9.6]} s={[3.4, 0.9]} text="17" bg="#101828" fg="#8ae8ff" size={84} frame="#38b6d9" />
    <Sign p={[4.4, 7.4, -9.6]} s={[3.4, 0.9]} text="TEEN" bg="#101828" fg="#ffd36a" size={72} frame="#c9a227" />
    <Person p={[-4.4, 0, -4.2]} h={3.4} look={teen1} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0 }} />
    <Person p={[0, 0, -4.2]} h={3.6} look={teen2} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0 }} />
    <Person p={[4.4, 0, -4.2]} h={3.4} look={teen3} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0 }} />
    <Person p={[-5.6, 0, -3.2]} h={3.7} look={officer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "3 TEENAGERS ARRESTED", s: 68, c: "#ffd36a" }, { t: "THE YOUNGEST: 12", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.9, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.8, 0.95]} text="FIRST CHARGED: ATTEMPTED MURDER" bg="#2a0d05" fg="#ffb37a" size={50} frame="#e5632a" /></group> : null}
  </>);
};

/* =================== S6 28.39 – 32.82  murder charge sought for the 17 year old =================== */
const K6: Key[] = [
  { t: 28.39, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 32.82, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 28.64, 29.19, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 30.9, 31.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[28.8, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#2a1214" b="#1f0d0f" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3a1e22" line={0} />
    {/* the DA's podium: seal, flags, papers */}
    <Box p={[0, 1.15, -7.6]} s={[4.4, 2.3, 1.6]} color="#3a2a18" line={2} />
    <Box p={[0, 2.45, -7.6]} s={[4.8, 0.35, 1.9]} color="#5e4020" line={2} />
    <Box p={[-7.6, 2.6, -9.2]} s={[0.35, 5.2, 0.35]} color="#c9a227" line={1} />
    <Box p={[-7.6, 4.6, -9.2]} s={[2.6, 1.6, 0.2]} color="#2a5e8f" line={1} />
    <Box p={[7.6, 2.6, -9.2]} s={[0.35, 5.2, 0.35]} color="#c9a227" line={1} />
    <Box p={[7.6, 4.6, -9.2]} s={[2.6, 1.6, 0.2]} color="#8a1f2a" line={1} />
    <Person p={[0, 0, -6.4]} h={3.7} look={da} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: 0 }} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={officer} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "MURDER CHARGE SOUGHT", s: 68, c: "#ff9a8a" }, { t: "FOR THE 17 YEAR OLD", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.9, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="BROOKLYN DISTRICT ATTORNEY" bg="#101828" fg="#8ae8ff" size={56} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S7 32.82 – 38.81  family court: max 18 months =================== */
const K7: Key[] = [
  { t: 32.82, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 38.81, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 33.07, 33.62, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 35.8, 36.35, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[33.2, 0.09]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#1c2c14" b="#14210e" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#24361a" line={0} />
    <Glow p={[0, 8.6, -10.6]} r={4.4} color="#ffd36a" o={0.4} />
    {/* the scales of justice: pole, beam, two pans */}
    <Cyl p={[0, 3.4, -8.6]} rt={0.16} rb={0.16} h={6.8} color="#c9a227" line={1} />
    <Box p={[0, 6.6, -8.6]} s={[7.6, 0.3, 0.3]} color="#c9a227" line={1} />
    <Cyl p={[-3.6, 5.6, -8.6]} rt={1.1} rb={0.2} h={0.5} color="#c9a227" line={1} />
    <Cyl p={[3.6, 5.6, -8.6]} rt={1.1} rb={0.2} h={0.5} color="#c9a227" line={1} />
    <Box p={[0, 0.2, -8.6]} s={[3.4, 0.4, 2.0]} color="#5e4020" line={1} />
    <Person p={[-5.4, 0, -4.2]} h={3.5} look={teen1} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={officer} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "FAMILY COURT", s: 88, c: "#ffd36a" }, { t: "MAX 18 MONTHS", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.9, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.8, 0.95]} text="UNDER 13 • A DIFFERENT COURT" bg="#2a0d05" fg="#ffb37a" size={54} frame="#e5632a" /></group> : null}
  </>);
};

/* =================== S8 38.81 – 45.16  closing: a chef, a boy of 12, what is justice? =================== */
const K8: Key[] = [
  { t: 38.81, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 45.16, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S8 = ({ t, f }: Ctx) => {
  const bK = seg(t, 39.06, 39.61, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 40.9, 41.45, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 43.5, 44.05, Easing.out(Easing.back(1.7)));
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
    <Person p={[-5.2, 0, -5.2]} h={3.85} look={reporter} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.2, 0, -5.2]} h={3.85} look={woman} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 40.9 ? <group position={[0, 12.6, -10.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#ff7a2a" lines={[{ t: "A CHEF. A BOY OF 12.", s: 64, c: "#f5f7fa" }, { t: "WHAT IS JUSTICE?", s: 76, c: "#ffb37a" }]} /></group> : null}
    {sK > 0.02 && t < 43.5 ? <group position={[0, 9.6, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="HE CAME TO FEED HIS FAMILY" bg="#101828" fg="#8ae8ff" size={54} frame="#38b6d9" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 6.1, 12.76, 18.38, 22.86, 28.39, 32.82, 38.81, 45.16];
export const FbV38: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#200b06">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1a2c44" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0e1622" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#dfe8ee" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1f0d0f" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0d1526" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#14210e" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0c1626">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 6.1 ? "rgba(255,110,60,.07)" : t < 12.76 ? "rgba(120,190,255,.05)" : t < 18.38 ? "rgba(120,190,255,.05)" : t < 22.86 ? "rgba(200,230,255,.06)" : t < 28.39 ? "rgba(255,110,80,.06)" : t < 32.82 ? "rgba(120,190,255,.05)" : t < 38.81 ? "rgba(255,200,110,.05)" : "rgba(255,160,80,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
