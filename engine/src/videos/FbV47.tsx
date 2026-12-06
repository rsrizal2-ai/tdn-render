// FB REEL #47 — "6,209 Dead. No Vaccine Exists."
// FB 06:00 slot, premake 7 Dec 2026. Story: Ebola (Bundibugyo virus) in
// DR Congo — as of 2 Dec 2026, 12,550 confirmed cases, 6,209 confirmed
// deaths (crude CFR 49.5%), 3,512 recoveries, across 69 health zones in
// eight provinces. Congo's 17th Ebola outbreak, the deadliest in the
// country's history and the second-largest Ebola outbreak ever recorded,
// behind only West Africa 2014-16 (28,600+ cases, 11,000+ deaths).
// No approved vaccine or specific treatment exists for Bundibugyo virus.
// The Oxford ChAdOx1 BDBV candidate entered a Phase 2/3 efficacy trial in
// Bunia, Ituri, with first participants vaccinated 1 Dec 2026. WHO
// Director-General determined 18 Nov 2026 the event continues to
// constitute a Public Health Emergency of International Concern.
// Verified 7 Dec 2026 (WHO Disease Outbreak News 4 Dec 2026 / DON632;
// CDC count via AP reporting; Reuters 17 Nov; This Dawn / AP 29 Nov;
// Oxford trial via CEPI/Reuters, Vozia 1 Dec). Sober tone throughout —
// a deadly outbreak; no jokes, no comedic framing of victims.
// Hook-first, payoff (no vaccine / trial hope) in the middle.
// 9:16 720x1280 30fps, 1428 frames (47.50 s voiceover). Production only — parent releases.
// CUTS = [0, 3.93, 8.6, 17.47, 27.44, 35.07, 41.59, 47.5].
// S1 hook 6,209 dead / no vaccine / S2 nearly one in two / S3 the numbers
// 12,550 cases, 6,209 dead, 49.5% / S4 17th outbreak, deadliest in Congo,
// 2nd largest ever / S5 Bundibugyo, no approved vaccine, no approved
// treatment / S6 hope in a trial, Bunia, Oxford vaccine / S7 global
// emergency, numbers keep climbing + brand.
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

const doctor: Look = { skin: "#d9a06a", body: "#2a5e8f", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const worker: Look = { skin: "#8a5a3c", body: "#1d4a3a", outfit: "shirt", shirt: "#2a9a7a", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const community: Look = { skin: "#e8b98d", body: "#5a4a2a", outfit: "shirt", shirt: "#d8a03c", hair: "short", hairColor: "#4a3520", shoe: "#0c0c12" };
const researcher: Look = { skin: "#c98f5f", body: "#3a3a4a", outfit: "shirt", shirt: "#e8ecf2", hair: "short", hairColor: "#2c2418", shoe: "#0c0c12" };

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

/* ---------- shared clinic dressing ---------- */
const ClinicWall = ({ color }: { color: string }) => (
  <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color={color} line={0} />
);
const ClinicLights = () => (<>
  <Glow p={[-9.5, 10.5, -10.6]} r={3.2} color="#e8f2ff" o={0.5} />
  <Glow p={[9.5, 10.5, -10.6]} r={3.2} color="#e8f2ff" o={0.5} />
  <Box p={[-9.5, 9.6, -10.8]} s={[1.6, 0.7, 0.4]} color="#f5f7fa" line={1} />
  <Box p={[9.5, 9.6, -10.8]} s={[1.6, 0.7, 0.4]} color="#f5f7fa" line={1} />
</>);

/* =================== S1 0 – 3.93  hook: 6,209 dead, no vaccine =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 3.93, pos: [0, 4.2, 16.6], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.55, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#0e2233" b="#0a1826" unit={2.6} w={56} d={46} />
    <ClinicWall color="#16233a" />
    <ClinicLights />
    <Box p={[0, 0.07, -5.4]} s={[27, 0.14, 3.2]} color="#1d3a4a" line={0} />
    <Person p={[-4.6, 0, -4.2]} h={3.7} look={doctor} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[4.6, 0, -4.2]} h={3.7} look={worker} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.7, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c0392b" lines={[{ t: "6,209 DEAD", s: 104, c: "#ff6a5a" }, { t: "NO VACCINE", s: 84, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 3.93 – 8.6  nearly one in two =================== */
const K2: Key[] = [
  { t: 3.93, pos: [-1.2, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 8.6, pos: [-0.8, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 4.2, 4.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[4.4, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#0e2233" b="#0a1826" unit={2.6} w={58} d={48} />
    <ClinicWall color="#1d2c49" />
    <ClinicLights />
    <Box p={[0, 0.07, -5.4]} s={[27, 0.14, 3.2]} color="#1d3a4a" line={0} />
    <Person p={[-4.8, 0, -4.2]} h={3.7} look={doctor} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.8, 0, -4.2]} h={3.7} look={community} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c0392b" lines={[{ t: "NEARLY ONE IN TWO", s: 72, c: "#ff9a8a" }, { t: "DOES NOT SURVIVE", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 8.6 – 17.47  the numbers: 12,550 / 6,209 / 49.5% =================== */
const K3: Key[] = [
  { t: 8.6, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 17.47, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 8.9, 9.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[9.1, 0.09]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#0e2233" b="#0a1826" unit={2.6} w={58} d={48} />
    <ClinicWall color="#16233a" />
    <ClinicLights />
    <Box p={[0, 0.07, -5.4]} s={[27, 0.14, 3.2]} color="#1d3a4a" line={0} />
    <Person p={[-4.8, 0, -4.2]} h={3.7} look={worker} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.8, 0, -4.2]} h={3.7} look={doctor} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "12,550 CASES", s: 76, c: "#ffd36a" }, { t: "6,209 DEAD", s: 76, c: "#ff6a5a" }, { t: "49.5% FATALITY", s: 68, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 17.47 – 27.44  17th outbreak, deadliest in Congo, 2nd largest ever =================== */
const K4: Key[] = [
  { t: 17.47, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 27.44, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 17.8, 18.35, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 22.03, 22.58, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[18.0, 0.08], [22.2, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={58} d={48} />
    <ClinicWall color="#1d2c49" />
    <Glow p={[0, 8.6, -9.6]} r={3.0} color="#ffd36a" o={0.3} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={worker} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={doctor} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 && t < 22.03 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "17TH OUTBREAK", s: 80, c: "#ffd36a" }, { t: "DEADLIEST IN CONGO", s: 62, c: "#ff9a8a" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "2ND LARGEST EVER", s: 72, c: "#ffd36a" }, { t: "AFTER WEST AFRICA", s: 62, c: "#f5f7fa" }, { t: "2014-16", s: 62, c: "#8ae8ff" }]} /></group> : null}
  </>);
};

/* =================== S5 27.44 – 35.07  Bundibugyo: no approved vaccine, no approved treatment =================== */
const K5: Key[] = [
  { t: 27.44, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 35.07, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 27.7, 28.25, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 34.47, 35.02, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[27.9, 0.09], [34.6, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#1c1430" b="#150e24" unit={2.6} w={58} d={48} />
    <ClinicWall color="#241a3e" />
    {/* lab bench with a vial */}
    <Box p={[0, 1.1, -5.6]} s={[7.2, 2.2, 2.4]} color="#3a4a5a" line={1} />
    <Cyl p={[-1.6, 2.7, -5.6]} rt={0.35} rb={0.35} h={1.0} color="#8ae8ff" line={1} />
    <Cyl p={[1.6, 2.6, -5.6]} rt={0.28} rb={0.28} h={0.8} color="#ffd36a" line={1} />
    <Glow p={[0, 4.4, -5.6]} r={2.2} color="#8ae8ff" o={0.25} />
    <Person p={[-4.8, 0, -4.2]} h={3.7} look={researcher} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.8, 0, -4.2]} h={3.7} look={doctor} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 && t < 34.47 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c0392b" lines={[{ t: "BUNDIBUGYO", s: 88, c: "#ff9a8a" }, { t: "NO APPROVED VACCINE", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c0392b" lines={[{ t: "NO APPROVED", s: 80, c: "#ff9a8a" }, { t: "TREATMENT", s: 88, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 35.07 – 41.59  hope in a trial: Bunia, Oxford vaccine =================== */
const K6: Key[] = [
  { t: 35.07, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 41.59, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 35.4, 35.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[35.6, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#12351c" b="#0d2816" unit={2.6} w={58} d={48} />
    <ClinicWall color="#1d3a2a" />
    <Glow p={[0, 8.6, -9.6]} r={3.4} color="#ffd36a" o={0.35} />
    {/* vaccine crate + vial, warm light = the hopeful beat */}
    <Box p={[0, 0.7, -5.6]} s={[6.4, 1.4, 2.2]} color="#c9a227" line={1} />
    <Cyl p={[0, 2.0, -5.6]} rt={0.35} rb={0.35} h={1.1} color="#8ae8ff" line={1} />
    <Person p={[-4.6, 0, -4.2]} h={3.7} look={researcher} f={f} pose={{ mood: "smile", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -4.2]} h={3.7} look={worker} f={f} pose={{ mood: "smile", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#2a9a7a" lines={[{ t: "HOPE IN A TRIAL", s: 76, c: "#8ae8a0" }, { t: "OXFORD VACCINE", s: 68, c: "#ffd36a" }, { t: "IN BUNIA", s: 68, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S7 41.59 – 47.5  global emergency, numbers keep climbing + brand =================== */
const K7: Key[] = [
  { t: 41.59, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 47.5, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const sK = seg(t, 41.9, 42.45, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 46.4, 46.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <ClinicWall color="#1d2c49" />
    <Glow p={[0, 6.8, -10.6]} r={4.4} color="#ff8a3c" o={0.4} />
    {/* dusk skyline — brand sign sits high at y=8.2, clear of every roofline (fb26 lesson) */}
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Building p={[0, 0, -13]} s={[4.2, 5.0, 3]} color="#1a2440" seed={11} />
    <Person p={[-5.2, 0, -5.2]} h={3.85} look={doctor} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.2, 0, -5.2]} h={3.85} look={worker} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {sK > 0.02 && t < 46.1 ? <group position={[0, 9.6, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="GLOBAL EMERGENCY" bg="#101828" fg="#ff9a8a" size={130} frame="#c0392b" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 3.93, 8.6, 17.47, 27.44, 35.07, 41.59, 47.5];
export const FbV47: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1826">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1826" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0a1826" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#121c30">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#150e24" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0d2816">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0c1626" trans="flash">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 3.93 ? "rgba(120,190,255,.06)" : t < 8.6 ? "rgba(120,190,255,.06)" : t < 17.47 ? "rgba(255,200,110,.06)" : t < 27.44 ? "rgba(255,200,110,.06)" : t < 35.07 ? "rgba(120,190,255,.05)" : t < 41.59 ? "rgba(255,200,110,.05)" : "rgba(255,160,80,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
