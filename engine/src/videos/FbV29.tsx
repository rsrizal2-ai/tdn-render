// FB REEL #29 — "Three Life Sentences. Justice for Abby Choi."
// On 4 Dec 2026 a Hong Kong High Court jury convicted Abby Choi's
// ex-husband Alex Kwong (32), his father Kwong Kau (69) and his brother
// Anthony Kwong (35) of her murder; Deputy High Court Judge Brian Keith
// sentenced all three to mandatory life imprisonment, calling the killing
// "not just murder, it is slaughter" and naming Kwong Kau the driving
// force behind the plot. Trial lasted more than 51 days; eight-person
// jury: unanimous for the father and brother, 7-1 for the ex-husband.
// Choi, 28, a model and influencer, was killed in February 2023; the
// killing left four children without a mother. FRAMING: justice/process
// news ONLY — no depiction of the act, no graphic detail, no weapons.
// Verified 5 Dec 2026 (Reuters via BusinessWorld/KRRO; AP via Reflector;
// The Times; Dim Sum Daily court reporting; RTHK cited by Reuters).
// 9:16 720x1280 30fps, 1394 frames (46.375 s voiceover). Production only — parent releases.
// CUTS = [0, 2.79, 8.89, 14.81, 24.52, 32.18, 36.02, 46.375].
// S1 hook / S2 the verdict / S3 who she was / S4 payoff: the trial + verdicts /
// S5 the judge's words / S6 four children / S7 closing: mandatory life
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

const judge: Look = { skin: "#e8b98d", body: "#14141c", outfit: "suit", tie: "#c9a227", hair: "grey", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const defendant1: Look = { skin: "#d9a06a", body: "#3a3a4a", outfit: "shirt", shirt: "#e8e8f0", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const defendant2: Look = { skin: "#c98f5f", body: "#2a2a34", outfit: "shirt", shirt: "#d8d8e0", hair: "grey", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const defendant3: Look = { skin: "#e8b98d", body: "#2a5e8f", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const reporter: Look = { skin: "#f2c894", body: "#1d2f4d", outfit: "blazer", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const family: Look = { skin: "#d9a06a", body: "#5a2a3a", outfit: "shirt", shirt: "#3a3a4a", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const model: Look = { skin: "#f2c894", body: "#7a2a4a", outfit: "shirt", shirt: "#d43a6a", hair: "bob", hairColor: "#2c1c22", shoe: "#0c0c12" };
const jurorA: Look = { skin: "#d9a06a", body: "#2a4a3a", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const jurorB: Look = { skin: "#c98f5f", body: "#4a2a2a", outfit: "shirt", shirt: "#e8e8f0", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV26) ---------- */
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

/* ---------- shared props (same as FbV26) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
/* a small toon scales of justice: pole + crossbar + two pans */
const Scales: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 1.1, 0]} rt={0.07} rb={0.09} h={2.2} color="#c9a227" line={1} />
    <Box p={[0, 2.25, 0]} s={[1.9, 0.12, 0.12]} color="#c9a227" line={1} />
    <Cyl p={[-0.85, 1.75, 0]} rt={0.38} rb={0.3} h={0.1} color="#ffd36a" line={1} />
    <Cyl p={[0.85, 1.75, 0]} rt={0.38} rb={0.3} h={0.1} color="#ffd36a" line={1} />
    <Box p={[0, 0.15, 0]} s={[1.0, 0.3, 0.7]} color="#8a6d2a" line={1} />
  </group>
);

/* =================== S1 0 – 2.79  hook: three life sentences =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 2.79, pos: [0, 4.2, 16.8], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 1.9, 2.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#241a2e" b="#1b1424" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2138" line={0} />
    {/* the courthouse at dusk: skyline behind, steps, the scales of justice */}
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Building p={[-4.6, 0, -12]} s={[3.0, 5.5, 3]} color="#282840" seed={5} />
    <Building p={[4.8, 0, -12]} s={[3.0, 6.2, 3]} color="#202038" seed={9} />
    <Box p={[-3.4, 0.35, -5.0]} s={[7.0, 0.7, 2.2]} color="#4a3a4a" line={2} />
    <Box p={[-3.4, 1.05, -5.0]} s={[5.6, 0.7, 2.0]} color="#5a4a5a" line={2} />
    <Scales p={[4.6, 0, -5.2]} s={1.35} />
    <Glow p={[4.6, 2.6, -5.2]} r={2.2} color="#ffd36a" o={0.3} />
    <Person p={[-7.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0.5 }} />
    <Person p={[0.9, 0, -4.2]} h={3.7} look={family} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5, hunch: 0.3 }} />
    {bK > 0.02 ? <group position={[0, 12.6, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "THREE LIFE SENTENCES", s: 80, c: "#ff9a8a" }, { t: "JUSTICE FOR ABBY CHOI", s: 62, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 8.6, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[7.6, 0.95]} text="HONG KONG" bg="#101828" fg="#ffd36a" size={96} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S2 2.79 – 8.89  the verdict: December 4, life in prison =================== */
const K2: Key[] = [
  { t: 2.79, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 8.89, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const sK = seg(t, 3.09, 3.64, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 4.88, 5.43, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 8.1, 8.65, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[3.2, 0.08], [8.2, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1a1428" b="#140f20" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1c1830" line={0} />
    {/* the courtroom: the judge on the bench, three men in the dock */}
    <Box p={[0, 1.0, -7.0]} s={[9.2, 0.35, 2.2]} color="#3a2a3a" line={2} />
    <Box p={[0, 0.4, -7.0]} s={[9.2, 0.8, 2.2]} color="#2a2a34" line={2} />
    <Person p={[0, 0, -8.2]} h={3.9} look={judge} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Box p={[-4.6, 0.9, -4.6]} s={[5.4, 0.3, 1.4]} color="#4a3421" line={2} />
    <Box p={[-4.6, 0.35, -4.6]} s={[5.4, 0.7, 1.4]} color="#38260f" line={2} />
    <Person p={[-6.4, 0, -4.6]} h={3.5} look={defendant2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.4 }} />
    <Person p={[-4.6, 0, -4.6]} h={3.5} look={defendant1} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.2, nerv: 0.35 }} />
    <Person p={[-2.8, 0, -4.6]} h={3.5} look={defendant3} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.3 }} />
    <Person p={[5.8, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5 }} />
    <Scales p={[7.6, 0, -6.4]} s={0.9} />
    {sK > 0.02 && t < 4.88 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[9.6, 0.95]} text="DECEMBER 4" bg="#2a0f14" fg="#ff9a8a" size={96} frame="#e5233a" /></group> : null}
    {bK > 0.02 && t < 8.1 ? <group position={[0, 10.6, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "HONG KONG", s: 84, c: "#ffd36a" }, { t: "HIGH COURT", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 ? <group position={[0, 7.0, -9.4]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="LIFE IN PRISON" bg="#2a0f14" fg="#ff9a8a" size={76} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S3 8.89 – 14.81  who she was: 28, model and influencer =================== */
const K3: Key[] = [
  { t: 8.89, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 14.81, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S3 = ({ t, f }: Ctx) => {
  const sK = seg(t, 9.19, 9.74, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 11.4, 11.95, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 13.5, 14.05, Easing.out(Easing.back(1.7)));
  const candleK = seg(t, 12.77, 13.32, Easing.out(Easing.cubic));
  return (<>
    <Cam t={t} keys={K3} impacts={[[11.5, 0.08]]} />
    <Lights warm="#ffd9e8" />
    <Floor kind="tile" a="#2e1424" b="#24101c" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#381828" line={0} />
    {/* the runway: a pink carpet, camera flashes, one figure walking it —
        a generic portrait of her public life, never the act itself */}
    <Box p={[0, 0.12, -5.2]} s={[4.4, 0.24, 11.0]} color="#d43a6a" line={2} />
    <Box p={[0, 0.12, -5.2]} s={[3.2, 0.26, 11.0]} color="#f5f7fa" line={0} />
    <Glow p={[-5.4, 3.4, -5.4]} r={2.4} color="#ffd36a" o={0.35} />
    <Glow p={[5.4, 3.4, -5.4]} r={2.4} color="#8ae8ff" o={0.35} />
    <Box p={[-6.4, 1.2, -4.4]} s={[0.9, 1.4, 0.9]} color="#1d1d30" line={2} />
    <Box p={[6.4, 1.2, -4.4]} s={[0.9, 1.4, 0.9]} color="#1d1d30" line={2} />
    <Person p={[0, 0.25, -5.2]} h={3.9} look={model} f={f} pose={{ mood: "smile", arms: "down", lookX: 0 }} />
    <Person p={[-5.8, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.8, 0, -4.2]} h={3.7} look={family} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {candleK > 0.02 ? <group>
      <Cyl p={[3.4, 0.35, -3.4]} rt={0.22} rb={0.22} h={0.7} color="#f5f7fa" line={1} />
      <Glow p={[3.4, 0.95, -3.4]} r={0.9} color="#ffd36a" o={0.55} />
    </group> : null}
    {sK > 0.02 && t < 11.4 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.2, 0.95]} text="ABBY CHOI, 28" bg="#101828" fg="#ffd36a" size={84} frame="#c9a227" /></group> : null}
    {bK > 0.02 && t < 13.5 ? <group position={[0, 10.4, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "MODEL &", s: 84, c: "#ff9a8a" }, { t: "INFLUENCER", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 ? <group position={[0, 7.0, -9.4]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="FEBRUARY 2023" bg="#101828" fg="#8ae8ff" size={76} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S4 14.81 – 24.52  payoff: the trial — 51+ days, guilty =================== */
const K4: Key[] = [
  { t: 14.81, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 24.52, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 15.1, 15.65, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 17.9, 18.45, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 19.9, 20.45, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 21.3, 21.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[15.2, 0.09], [20.0, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#14202e" b="#0f1824" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#182636" line={0} />
    {/* the long trial: the jury box on one side, the dock on the other */}
    <Box p={[-6.2, 0.9, -5.6]} s={[5.6, 0.3, 1.6]} color="#4a3421" line={2} />
    <Box p={[-6.2, 0.35, -5.6]} s={[5.6, 0.7, 1.6]} color="#38260f" line={2} />
    <Person p={[-7.8, 0, -6.2]} h={3.0} look={jurorA} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.4 }} />
    <Person p={[-6.2, 0, -6.2]} h={3.0} look={jurorB} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.3 }} />
    <Person p={[-4.6, 0, -6.2]} h={3.0} look={jurorA} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.2 }} />
    <Person p={[-3.0, 0, -6.2]} h={3.0} look={jurorB} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.2 }} />
    <Box p={[4.6, 0.9, -4.6]} s={[5.4, 0.3, 1.4]} color="#4a3421" line={2} />
    <Box p={[4.6, 0.35, -4.6]} s={[5.4, 0.7, 1.4]} color="#38260f" line={2} />
    <Person p={[2.8, 0, -4.6]} h={3.5} look={defendant2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.3 }} />
    <Person p={[4.6, 0, -4.6]} h={3.5} look={defendant1} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.2, nerv: 0.35 }} />
    <Person p={[6.4, 0, -4.6]} h={3.5} look={defendant3} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
    <Person p={[0, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0 }} />
    {bK > 0.02 && t < 17.9 ? <group position={[0, 13.2, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "51+ DAYS", s: 84, c: "#ff9a8a" }, { t: "THE TRIAL", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 19.9 ? <group position={[0, 9.9, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="8-PERSON JURY" bg="#101828" fg="#8ae8ff" size={76} frame="#38b6d9" /></group> : null}
    {b2K > 0.02 && t < 21.3 ? <group position={[0, 10.4, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "GUILTY", s: 88, c: "#ff9a8a" }, { t: "OF MURDER", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 ? <group position={[0, 7.0, -9.4]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="UNANIMOUS · 7 TO 1" bg="#101828" fg="#ffd36a" size={68} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S5 24.52 – 32.18  the judge's words: "not just murder, it is slaughter" =================== */
const K5: Key[] = [
  { t: 24.52, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 32.18, pos: [0, 4.3, 14.6], look: [0, 4.5, -6], fov: 56 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 25.3, 25.85, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 28.6, 29.15, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 30.5, 31.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[25.4, 0.1]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#241708" b="#1a1005" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#4a3421" line={0} />
    {/* the judge, close: bench, gavel, the sentence in his own words */}
    <Box p={[0, 1.0, -6.4]} s={[10.5, 0.35, 2.4]} color="#3a2a3a" line={2} />
    <Box p={[0, 0.4, -6.4]} s={[10.5, 0.8, 2.4]} color="#2a2a34" line={2} />
    <Cyl p={[-3.4, 1.35, -6.2]} rt={0.28} rb={0.28} h={0.5} color="#8a6d2a" line={1} />
    <Box p={[-2.6, 1.3, -6.2]} s={[1.1, 0.14, 0.14]} color="#8a6d2a" line={1} rot={[0, 0, 0.5]} />
    <Person p={[0, 0, -7.8]} h={4.3} look={judge} f={f} pose={{ mood: "angry", arms: "point", armK: 0.7, armR: [0.9, 0.3], lookX: 0 }} />
    <Person p={[-5.6, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.5, nerv: 0.4 }} />
    <Person p={[5.6, 0, -4.2]} h={3.7} look={family} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5, hunch: 0.35 }} />
    {bK > 0.02 && t < 28.6 ? <group position={[0, 13.0, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT JUST MURDER", s: 76, c: "#ff9a8a" }, { t: "IT IS SLAUGHTER", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 30.5 ? <group position={[0, 9.6, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.4, 0.95]} text="KWONG KAU" bg="#101828" fg="#ffd36a" size={84} frame="#c9a227" /></group> : null}
    {s2K > 0.02 ? <group position={[0, 6.8, -9.4]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="DRIVING FORCE" bg="#2a0f14" fg="#ff9a8a" size={76} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S6 32.18 – 36.02  four children without a mother =================== */
const K6: Key[] = [
  { t: 32.18, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 36.02, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 32.5, 33.05, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 34.8, 35.35, Easing.out(Easing.back(1.7)));
  const candles = [-3.6, -1.2, 1.2, 3.6];
  return (<>
    <Cam t={t} keys={K6} impacts={[[32.6, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#14202e" b="#0f1824" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#182636" line={0} />
    {/* a quiet memorial: four candles, bowed family */}
    {candles.map((x, i) => (
      <group key={i}>
        <Cyl p={[x, 0.35, -5.0]} rt={0.22} rb={0.22} h={0.7} color="#f5f7fa" line={1} />
        <Glow p={[x, 0.95, -5.0]} r={0.9} color="#ffd36a" o={0.55} />
      </group>
    ))}
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={family} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5, hunch: 0.4 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5, hunch: 0.4 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "FOUR CHILDREN", s: 80, c: "#ffd36a" }, { t: "WITHOUT A MOTHER", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.2, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="A CITY IN SHOCK" bg="#2a0f14" fg="#ff9a8a" size={72} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S7 36.02 – 46.375  closing: mandatory life =================== */
const K7: Key[] = [
  { t: 36.02, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 46.375, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 36.3, 36.85, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 38.0, 38.55, Easing.out(Easing.back(1.7)));
  const b3K = seg(t, 40.6, 41.15, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 44.9, 45.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[6.5, 8.5, -9.5]} r={3.2} color="#ffd36a" o={0.4} />
    {/* dawn over the skyline: cranes and towers, the verdict stands — kept
        clear of the brand sign, which sits high at y=8.2 (FbV26 lesson) */}
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Building p={[-4.6, 0, -12]} s={[3.0, 5.5, 3]} color="#282840" seed={5} />
    <Building p={[4.8, 0, -12]} s={[3.0, 6.2, 3]} color="#202038" seed={9} />
    <Box p={[-1.2, 2.6, -5.2]} s={[0.5, 5.2, 0.5]} color="#c9a227" line={2} />
    <Box p={[-1.2, 5.0, -5.2]} s={[3.4, 0.45, 0.45]} color="#c9a227" line={2} />
    <Box p={[1.6, 1.4, -5.2]} s={[2.6, 2.8, 0.4]} color="#8a7a5a" line={2} />
    <Person p={[-5.4, 0, -5.2]} h={3.85} look={reporter} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5, hunch: 0.35 }} />
    <Person p={[5.4, 0, -5.2]} h={3.85} look={family} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5, hunch: 0.35 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 38.0 ? <group position={[0, 12.4, -10.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "MANDATORY LIFE", s: 84, c: "#ffd36a" }]} /></group> : null}
    {b2K > 0.02 && t < 40.6 ? <group position={[0, 12.4, -10.0]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "THE LONGEST", s: 76, c: "#ff9a8a" }, { t: "PUNISHMENT", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {b3K > 0.02 && t < 44.9 ? <group position={[0, 12.4, -10.0]} scale={[b3K, b3K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "THREE MEN", s: 84, c: "#ffd36a" }, { t: "THREE LIFE SENTENCES", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 2.79, 8.89, 14.81, 24.52, 32.18, 36.02, 46.375];
export const FbV29: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a0a18">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#120e20" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0e1622" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d1608" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0e1622">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#180a10" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0c1626">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 2.79 ? "rgba(255,90,90,.05)" : t < 8.89 ? "rgba(255,90,90,.05)" : t < 14.81 ? "rgba(255,120,180,.05)" : t < 24.52 ? "rgba(120,190,255,.06)" : t < 32.18 ? "rgba(255,200,110,.06)" : t < 36.02 ? "rgba(120,190,255,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
