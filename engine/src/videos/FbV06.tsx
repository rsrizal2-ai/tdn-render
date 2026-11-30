// FB REEL #6 — "The Firing Squad Is Ready — But He Gets One Last Day in Court":
// Nidal Hasan, 56, who killed 13 people at Fort Hood in 2009, is scheduled to
// be executed by firing squad at Fort Hood on Thursday 3 Dec 2026 — which
// would be the first US military execution since 1961, and a firing squad last
// used by the US military in WWII. President Trump approved the death sentence
// on 2 Oct 2026. On Monday 30 Nov, Hasan appeared in person before a federal
// judge in Kansas City, Kansas, in a last-minute bid to halt the execution so
// he can file a habeas corpus petition claiming his constitutional rights were
// violated in his court-martial. The government filed its opposition on
// 27 Nov, calling the claims meritless. The judge's ruling will decide whether
// the 3 Dec date holds. Hearing outcome was NOT yet known at production time
// (re-checked 1 Dec 2026: hearing held 30 Nov, no stay granted, execution
// still scheduled) — framed as scheduled/pending the ruling throughout.
// Justice/legal-process framing only; no graphic detail of the 2009 attack,
// no victims named. He has admitted everything since day one — this is not
// about innocence. No real people are depicted; generic toon stand-ins only.
// Sources: CNN 30 Nov 2026; PEOPLE 30 Nov 2026; USA Today 27 Nov 2026.
// Verified 1 Dec 2026.
// 9:16 720x1280 30fps, 1361 frames (45.29 s voiceover). Production only — parent releases.
// CUTS = [0, 6.29, 18.5, 31.28, 41.41, 45.29].
// S1 hook / S2 the man + the date / S3 the hearing / S4 the twist / S5 the open question
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Building, StreetLamp } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const judge: Look = { skin: "#e8b98d", body: "#1b1b2a", outfit: "suit", tie: "#f5f7fa", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const lawyer: Look = { skin: "#d9a06a", body: "#1d2f4d", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const hasan: Look = { skin: "#c98f5f", body: "#c0643a", outfit: "shirt", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const soldier: Look = { skin: "#f2c894", body: "#4a5d23", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#1b1b2a" };

/* ---------- scene wrapper (same pattern as FbV02–FbV03) ---------- */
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

/* ---------- shared props (same as FbV02–FbV03) ---------- */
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
/* a flag pole with a US-style stars-and-stripes flag drawn in code */
const UsFlag: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Cyl p={[0, 0, 0]} rt={0.09} rb={0.09} h={9.0} color="#8a8f9c" line={1} />
    <CanvasPlane p={[1.15, 3.4, 0]} s={[2.3, 1.5]} px={[512, 334]} draw={(c, W, H) => {
      for (let i = 0; i < 13; i++) { c.fillStyle = i % 2 === 0 ? "#b22234" : "#f5f7fa"; c.fillRect(0, (H / 13) * i, W, H / 13 + 1); }
      c.fillStyle = "#3c3b6e"; c.fillRect(0, 0, W * 0.4, (H / 13) * 7);
      c.fillStyle = "#f5f7fa";
      for (let r = 0; r < 5; r++) for (let col = 0; col < 6; col++) { c.beginPath(); c.arc(18 + col * 32, 16 + r * 24, 5, 0, 7); c.fill(); }
    }} />
  </group>
);
/* a judge's bench: long dark desk with a raised back panel */
const Bench: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 1.1, 0]} s={[11.0, 0.5, 2.6]} color="#3a2415" line={2} />
    <Box p={[-4.6, 0.55, 0]} s={[0.5, 1.1, 2.4]} color="#2a1a0e" line={1} />
    <Box p={[4.6, 0.55, 0]} s={[0.5, 1.1, 2.4]} color="#2a1a0e" line={1} />
    <Box p={[0, 2.6, -1.0]} s={[12.0, 3.2, 0.3]} color="#241a12" line={1} />
  </group>
);

/* =================== S1 0 – 6.29  hook: firing squad, in three days, first since 1961 =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 6.29, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.35, 0.9, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 2.0, 2.55, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 4.0, 4.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.7, 0.08]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#2a0f14" b="#1d0a0e" unit={2.6} w={56} d={46} />
    {/* dawn at the base gate: flag, two soldiers at attention, low sun */}
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3d1a22" line={0} />
    <Glow p={[6.5, 8.5, -9.5]} r={4.0} color="#ffd36a" o={0.4} />
    <UsFlag p={[-6.8, 4.5, -6.0]} />
    <Person p={[-2.4, 0, -4.6]} h={3.9} look={soldier} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.3 }} />
    <Person p={[2.4, 0, -4.6]} h={3.9} look={soldier} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.3 }} />
    <Building p={[8.8, 0, -8.6]} s={[5.0, 8.0, 4]} color="#31405e" seed={5} />
    <StreetLamp p={[-8.6, 0, -3.6]} />
    {bK > 0.02 && t < 2.0 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "EXECUTION BY", s: 80, c: "#ff9a8a" }, { t: "FIRING SQUAD", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {dK > 0.02 && t < 4.0 ? <group position={[0, 10.0, -10]} scale={[dK, dK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "IN THREE DAYS", s: 88, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 6.6, -9.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="FIRST TIME SINCE 1961" bg="#2a0f14" fg="#ff9a8a" size={76} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S2 6.29 – 18.5  the man and the date =================== */
const K2: Key[] = [
  { t: 6.29, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 18.5, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const nK = seg(t, 6.6, 7.15, Easing.out(Easing.back(1.7)));
  const kK = seg(t, 8.3, 8.85, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 11.4, 11.95, Easing.out(Easing.back(1.7)));
  const tK = seg(t, 15.9, 16.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[11.5, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#14263e" b="#101e33" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* a prison corridor: barred cell door, a lone figure, two guards */}
    <Box p={[-6.2, 3.4, -9.8]} s={[5.0, 6.8, 0.3]} color="#2c2c38" line={2} />
    <Cyl p={[-7.4, 3.4, -9.5]} rt={0.09} rb={0.09} h={6.4} color="#8a8f9c" line={1} />
    <Cyl p={[-6.2, 3.4, -9.5]} rt={0.09} rb={0.09} h={6.4} color="#8a8f9c" line={1} />
    <Cyl p={[-5.0, 3.4, -9.5]} rt={0.09} rb={0.09} h={6.4} color="#8a8f9c" line={1} />
    <Person p={[0.4, 0, -4.4]} h={3.85} look={hasan} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.2, hunch: 0.3 }} />
    <Person p={[-3.4, 0, -5.2]} h={3.9} look={soldier} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.4 }} />
    <Person p={[4.4, 0, -5.2]} h={3.9} look={soldier} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
    <Plant p={[8.8, 0, -3.6]} />
    {nK > 0.02 && t < 8.3 ? <group position={[0, 13.4, -10.4]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "NIDAL HASAN, 56", s: 84, c: "#ffd36a" }]} /></group> : null}
    {kK > 0.02 && t < 11.4 ? <group position={[0, 10.0, -10]} scale={[kK, kK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "13 KILLED AT FORT HOOD", s: 60, c: "#ff9a8a" }, { t: "IN 2009", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {dK > 0.02 && t < 15.9 ? <group position={[0, 6.8, -9.6]} scale={[dK, dK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "SCHEDULED:", s: 64, c: "#8ae8ff" }, { t: "THURSDAY, DECEMBER 3", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {tK > 0.02 ? <group position={[0, 12.6, -11]} scale={[tK, tK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="TRUMP APPROVED: OCTOBER 2" bg="#101828" fg="#ffd36a" size={110} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S3 18.5 – 31.28  the hearing: one last request =================== */
const K3: Key[] = [
  { t: 18.5, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 31.28, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const hK = seg(t, 20.0, 20.55, Easing.out(Easing.back(1.7)));
  const rK = seg(t, 23.0, 23.55, Easing.out(Easing.back(1.7)));
  const gK = seg(t, 29.3, 29.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[20.1, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    {/* the courtroom: judge on the bench, Hasan standing before it, counsel beside him */}
    <Bench p={[0, 0, -7.6]} />
    <Person p={[0, 1.35, -8.2]} h={3.7} look={judge} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Person p={[-1.8, 0, -3.6]} h={3.85} look={hasan} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.3, hunch: 0.25, nerv: 0.3 }} />
    <Person p={[2.6, 0, -3.8]} h={3.85} look={lawyer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.4 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    <Sign p={[0, 16.4, -12]} s={[10.6, 0.95]} text="KANSAS CITY — MONDAY" bg="#101828" fg="#8ae8ff" size={110} frame="#38b6d9" />
    {hK > 0.02 && t < 23.0 ? <group position={[0, 13.4, -11]} scale={[hK, hK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "ONE LAST REQUEST:", s: 64, c: "#8ae8ff" }, { t: "HABEAS CORPUS", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {rK > 0.02 && t < 29.3 ? <group position={[0, 12.2, -9.8]} scale={[rK, rK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#1d1608" frame="#c9a227" lines={[{ t: "HE SAYS HIS RIGHTS", s: 64, c: "#ffd36a" }, { t: "WERE VIOLATED", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {gK > 0.02 ? <group position={[0, 8.5, -9.6]} scale={[gK, gK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="GOVERNMENT: MERITLESS" bg="#2a0f14" fg="#ff9a8a" size={96} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S4 31.28 – 41.41  the twist: not about innocence =================== */
const K4: Key[] = [
  { t: 31.28, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 41.41, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const aK = seg(t, 32.5, 33.05, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 35.0, 35.55, Easing.out(Easing.back(2.2)));
  const lK = seg(t, 37.5, 38.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[35.1, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#2a0f14" b="#1d0a0e" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3d1a22" line={0} />
    {/* Hasan stands alone before the bench; the judge leans in */}
    <Bench p={[0, 0, -7.6]} />
    <Person p={[0, 1.35, -8.2]} h={3.7} look={judge} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.75, armR: [0.9, 0.4], lookX: 0.2 }} />
    <Person p={[-1.2, 0, -3.4]} h={3.85} look={hasan} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.4, hunch: 0.2 }} />
    <Person p={[3.4, 0, -3.8]} h={3.85} look={lawyer} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.25 }} />
    <Glow p={[0, 9, -10]} r={6} color="#ff4a3c" o={0.12} />
    {aK > 0.02 && t < 35.0 ? <group position={[0, 13.4, -11]} scale={[aK, aK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "HE ADMITTED", s: 80, c: "#ff9a8a" }, { t: "EVERYTHING", s: 88, c: "#f5f7fa" }]} /></group> : null}
    {nK > 0.02 && t < 37.5 ? <group position={[0, 9.8, -10.2]} scale={[nK, nK, 1]}><Stamp p={[0, 0, 0]} w={12.4} text="NOT ABOUT INNOCENCE" color="#2fd46a" /></group> : null}
    {lK > 0.02 ? <group position={[0, 8.0, -9.6]} scale={[lK, lK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "HIS LAST ARGUMENT:", s: 62, c: "#ffd36a" }, { t: "THE TALIBAN DEFENCE", s: 60, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 41.41 – 45.29  the open question =================== */
const K5: Key[] = [
  { t: 41.41, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 45.29, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const jK = seg(t, 41.7, 42.25, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 42.8, 43.35, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 44.2, 44.7, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[6.5, 8.5, -9.5]} r={3.2} color="#ffd36a" o={0.4} />
    {/* the gavel waits: judge at the bench, the courtroom holding its breath */}
    <Bench p={[0, 0, -7.6]} />
    <Person p={[0, 1.35, -8.2]} h={3.7} look={judge} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Person p={[-4.6, 0, -3.8]} h={3.85} look={lawyer} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4, nerv: 0.25 }} />
    <Person p={[4.6, 0, -3.8]} h={3.85} look={hasan} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.3 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {jK > 0.02 && t < 42.8 ? <group position={[0, 13.4, -11]} scale={[jK, jK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "ONE JUDGE", s: 80, c: "#8ae8ff" }, { t: "DECIDES", s: 88, c: "#f5f7fa" }]} /></group> : null}
    {qK > 0.02 ? <group position={[0, 9.6, -9.8]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "DOES DECEMBER 3", s: 68, c: "#8ae8ff" }, { t: "HOLD?", s: 88, c: "#ffd36a" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 4.4, -9.4]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 6.29, 18.5, 31.28, 41.41, 45.29];
export const FbV06: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1d0a0e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101e33" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#141d2e" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d0a0e" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0c1626">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 6.29 ? "rgba(255,120,80,.06)" : t < 18.5 ? "rgba(120,170,255,.06)" : t < 31.28 ? "rgba(255,200,110,.06)" : t < 41.41 ? "rgba(255,80,80,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
