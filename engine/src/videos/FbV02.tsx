// FB REEL #2 — "Thirty Thousand Dead, Eighty Names":
// On Monday 30 Nov 2026 Rodrigo Duterte's trial opened at the ICC in The
// Hague; the 81-year-old former Philippine president pleaded not guilty to
// three counts of crimes against humanity (murder and attempted murder) over
// his drug war, 2011-2019. The charge sheet names 80+ alleged murders as a
// sample; prosecutors say death squads killed as many as 30,000 people,
// while police admit 6,252 deaths. 500+ families of alleged victims are
// represented; about 100 prosecution witnesses; verdict unlikely before 2028.
// His defense admits people were killed but says they were not crimes
// against humanity and Duterte bears no responsibility. He is only the
// second former head of state ever tried at the ICC (after Gbagbo, acquitted
// 2019). Verified 30 Nov 2026 (ICC press release; Reuters; AP; CNN;
// BusinessMirror). All charges framed as ALLEGED — no verdict yet.
// 9:16 720x1280 30fps, 1416 frames (47.11 s voiceover). Production only — parent releases.
// CUTS = [0, 9.27, 13.77, 23.56, 31.19, 41.48, 47.11].
// S1 hook / S2 the plea / S3 the numbers / S4 the gallery / S5 the defense / S6 closing question
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, ChartScreen, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const duterte: Look = { skin: "#e8b98d", body: "#3a3a48", outfit: "suit", tie: "#8a8f9c", hair: "short", hairColor: "#e8e8e8", shoe: "#0c0c12" };
const judge: Look = { skin: "#d9a06a", body: "#1a1a22", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const prosecutor: Look = { skin: "#f2c894", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const defense: Look = { skin: "#e8b98d", body: "#2c3a24", outfit: "suit", tie: "#5a5a6e", hair: "short", hairColor: "#4a4a52", shoe: "#0c0c12" };
const family1: Look = { skin: "#c98f5f", body: "#5e2a2a", outfit: "suit", tie: "#2f8f6e", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const family2: Look = { skin: "#f2c894", body: "#2a3a5e", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const family3: Look = { skin: "#d9a06a", body: "#3a2a4e", outfit: "suit", tie: "#8a8f9c", hair: "short", hairColor: "#3c3c44", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV01) ---------- */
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

/* ---------- shared props ---------- */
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
/* scales of justice on the bench: stem, crossbar, two hanging pans */
const Scales: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 1.1, 0]} rt={0.09} rb={0.12} h={2.2} color="#c9a227" line={1} />
    <Box p={[0, 2.25, 0]} s={[2.4, 0.12, 0.12]} color="#c9a227" line={1} />
    <Ball p={[0, 2.45, 0]} r={0.18} color="#c9a227" />
    <Cyl p={[-1.1, 1.85, 0]} rt={0.03} rb={0.03} h={0.7} color="#8a8f9c" line={1} />
    <Cyl p={[1.1, 1.85, 0]} rt={0.03} rb={0.03} h={0.7} color="#8a8f9c" line={1} />
    <Cyl p={[-1.1, 1.45, 0]} rt={0.45} rb={0.32} h={0.12} color="#8a8f9c" line={1} />
    <Cyl p={[1.1, 1.45, 0]} rt={0.45} rb={0.32} h={0.12} color="#8a8f9c" line={1} />
    <Box p={[0, 0.08, 0]} s={[0.9, 0.16, 0.9]} color="#8a6a3a" line={1} />
  </group>
);
/* courtroom set: back wall, wood panel band, two columns */
const CourtSet: React.FC<{ wall?: string; panel?: string }> = ({ wall = "#1d2c49", panel = "#5a3a1e" }) => (<>
  <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color={wall} line={0} />
  <Box p={[0, 1.4, -10.2]} s={[27, 2.8, 0.3]} color={panel} line={0} />
  <Box p={[-9.6, 5.5, -9.0]} s={[1.6, 11, 1.6]} color="#2c2c38" line={2} />
  <Box p={[9.6, 5.5, -9.0]} s={[1.6, 11, 1.6]} color="#2c2c38" line={2} />
</>);

/* =================== S1 0 – 9.27  hook: 30,000 dead, only 80 named =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 9.27, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 3.38, 3.93, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 8.5, 9.05, Easing.out(Easing.back(2.2)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[8.6, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#0d1a2e" b="#0a1424" unit={2.6} w={56} d={46} />
    <CourtSet wall="#101d33" />
    {/* the judge behind the bench, scales in the middle */}
    <Box p={[0, 1.1, -7.6]} s={[10, 2.2, 1.6]} color="#5a3a1e" line={2} />
    <Scales p={[-3.6, 2.2, -7.4]} s={0.9} />
    <Person p={[2.6, 0.9, -8.6]} h={3.9} look={judge} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.3 }} />
    {/* the defendant stands in the dock on the right, the prosecutor on the left */}
    <Person p={[5.6, 0, -5.4]} h={3.85} look={duterte} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3, nerv: 0.25 }} />
    <Box p={[5.6, 0.5, -4.4]} s={[3.0, 1.0, 0.25]} color="#5a3a1e" line={2} />
    <Person p={[-5.6, 0, -5.4]} h={3.85} look={prosecutor} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "30,000 DEAD", s: 72, c: "#ffd36a" }, { t: "PROSECUTORS SAY", s: 54, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 10.2, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="RODRIGO DUTERTE" bg="#101828" fg="#ffd36a" size={84} frame="#c9a227" /></group> : null}
    {stK > 0.02 ? <group position={[0, 6.8, -9.6]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={11.2} text="ONLY 80 MURDERS" /></group> : null}
  </>);
};

/* =================== S2 9.27 – 13.77  the plea =================== */
const K2: Key[] = [
  { t: 9.27, pos: [-1.2, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 13.77, pos: [-0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const stK = seg(t, 11.41, 11.96, Easing.out(Easing.back(2.2)));
  const sK = seg(t, 11.88, 12.43, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 12.6, 13.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[11.5, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={58} d={48} />
    <CourtSet wall="#26334d" />
    <Box p={[0, 1.1, -7.6]} s={[10, 2.2, 1.6]} color="#5a3a1e" line={2} />
    <Scales p={[-3.6, 2.2, -7.4]} s={0.9} />
    <Person p={[2.6, 0.9, -8.6]} h={3.9} look={judge} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.3 }} />
    {/* the defendant stands, hand raised as he enters his plea */}
    <Person p={[0, 0, -5.4]} h={3.9} look={duterte} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.4, 1.2], lookX: 0.3 }} />
    <Person p={[-5.6, 0, -5.4]} h={3.85} look={prosecutor} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[5.6, 0, -5.4]} h={3.85} look={defense} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {stK > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={10.5} text="NOT GUILTY" color="#2fd46a" /></group> : null}
    {sK > 0.02 ? <group position={[0, 10.0, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="3 COUNTS" bg="#0d2f47" fg="#8ae8ff" size={92} frame="#38b6d9" /></group> : null}
    {bK > 0.02 ? <group position={[0, 6.6, -9.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "CRIMES AGAINST HUMANITY", s: 60, c: "#8ae8ff" }]} /></group> : null}
  </>);
};

/* =================== S3 13.77 – 23.56  the numbers =================== */
const K3: Key[] = [
  { t: 13.77, pos: [1.2, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 23.56, pos: [0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const sK = seg(t, 16.86, 17.41, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 22.36, 22.91, Easing.out(Easing.back(1.7)));
  const chartProg = clamp(seg(t, 18.23, 21.5));
  return (<>
    <Cam t={t} keys={K3} impacts={[[22.5, 0.09]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#14263e" b="#101e33" unit={2.6} w={58} d={48} />
    <CourtSet wall="#1d2c49" />
    {/* the prosecutor stands beside the podium, pointing at the numbers screen */}
    <Box p={[-6.8, 1.0, -5.4]} s={[2.4, 2.0, 1.2]} color="#5a3a1e" line={2} />
    <Person p={[-4.4, 0, -5.6]} h={3.85} look={prosecutor} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.8, 0, -5.4]} h={3.85} look={duterte} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3, nerv: 0.25 }} />
    {/* the admitted toll on the wall screen; the alleged toll arrives on the board */}
    <ChartScreen p={[1.2, 5.0, -7.6]} s={[10, 5.0]} prog={chartProg} up={true} label="DEATHS POLICE ADMIT" big="6,252" bigK={0.62} />
    <Plant p={[-9.2, 0, -3.6]} />
    {sK > 0.02 ? <group position={[0, 10.5, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[10.4, 0.95]} text="DEATH SQUADS" bg="#2a0f14" fg="#ff9a8a" size={84} frame="#e5233a" /></group> : null}
    {bK > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "PROSECUTORS SAY", s: 56, c: "#ff9a8a" }, { t: "30,000", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 23.56 – 31.19  the gallery =================== */
const K4: Key[] = [
  { t: 23.56, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 31.19, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 24.06, 24.61, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 27.24, 27.79, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 28.78, 29.33, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[29.0, 0.08]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#2b2417" b="#211b10" unit={2.6} w={58} d={48} />
    <CourtSet wall="#3d2f1c" />
    {/* five family members in the gallery, standing shoulder to shoulder */}
    <Person p={[-6.4, 0, -4.8]} h={3.7} look={family1} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.3, hunch: 0.2 }} />
    <Person p={[-3.2, 0, -5.0]} h={3.6} look={family2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.2 }} />
    <Person p={[0, 0, -4.8]} h={3.75} look={family3} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.2, hunch: 0.25, nerv: 0.2 }} />
    <Person p={[3.2, 0, -5.0]} h={3.6} look={family1} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.3 }} />
    <Person p={[6.4, 0, -4.8]} h={3.7} look={family2} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.3, hunch: 0.2 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "MORE THAN 500 FAMILIES", s: 60, c: "#ffd36a" }, { t: "OF ALLEGED VICTIMS", s: 54, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 10.0, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[10.4, 0.95]} text="100 WITNESSES" bg="#0d2f47" fg="#8ae8ff" size={84} frame="#38b6d9" /></group> : null}
    {b2K > 0.02 ? <group position={[0, 6.6, -9.4]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "VERDICT UNLIKELY", s: 64, c: "#f5f7fa" }, { t: "BEFORE 2028", s: 64, c: "#ffd36a" }]} /></group> : null}
  </>);
};

/* =================== S5 31.19 – 41.48  the defense =================== */
const K5: Key[] = [
  { t: 31.19, pos: [-1.0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 41.48, pos: [-0.6, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 31.73, 32.28, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 34.6, 35.15, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 36.39, 36.94, Easing.out(Easing.back(2.2)));
  const b3K = seg(t, 37.76, 38.31, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[36.5, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={58} d={48} />
    <CourtSet wall="#26334d" />
    {/* the defense lawyer stands beside the podium, the defendant beside him */}
    <Box p={[6.8, 1.0, -5.4]} s={[2.4, 2.0, 1.2]} color="#5a3a1e" line={2} />
    <Person p={[4.4, 0, -5.6]} h={3.85} look={defense} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Person p={[-4.8, 0, -5.4]} h={3.85} look={duterte} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[0, 0.9, -8.6]} h={3.9} look={judge} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.3 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {/* earlier boards leave as the next arrives, so nothing ever stacks */}
    {bK > 0.02 && t < 34.6 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "DEFENSE ADMITS", s: 68, c: "#ffd36a" }, { t: "PEOPLE WERE KILLED", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 && t < 37.76 ? <group position={[0, 10.0, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT CRIMES", s: 72, c: "#ff9a8a" }, { t: "AGAINST HUMANITY", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 2.8, -8.6]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={12.4} text="NO RESPONSIBILITY" /></group> : null}
    {b3K > 0.02 ? <group position={[0, 8.0, -9.6]} scale={[b3K, b3K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "2ND HEAD OF STATE EVER TRIED", s: 54, c: "#ffd36a" }, { t: "THE FIRST WAS ACQUITTED", s: 54, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 41.48 – 47.11  closing: the question =================== */
const K6: Key[] = [
  { t: 41.48, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 47.11, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 41.75, 42.3, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 43.06, 43.61, Easing.out(Easing.back(1.7)));
  const b3K = seg(t, 44.8, 45.35, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 45.95, 46.5, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <CourtSet wall="#1d2c49" />
    {/* dawn over the court: the judge, the defendant and the scales remain */}
    <Glow p={[6.5, 8.5, -9.5]} r={3.2} color="#ffd36a" o={0.4} />
    <Box p={[0, 1.1, -7.6]} s={[10, 2.2, 1.6]} color="#5a3a1e" line={2} />
    <Scales p={[-3.6, 2.2, -7.4]} s={0.9} />
    <Person p={[2.6, 0.9, -8.6]} h={3.9} look={judge} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.3 }} />
    <Person p={[-5.4, 0, -5.4]} h={3.85} look={duterte} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[5.4, 0, -5.4]} h={3.85} look={prosecutor} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 44.8 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "30,000 DEATHS", s: 72, c: "#8affc1" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 10.2, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "80 NAMES", s: 72, c: "#f5f7fa" }, { t: "ONE COURTROOM", s: 64, c: "#ffd36a" }]} /></group> : null}
    {b3K > 0.02 ? <group position={[0, 5.9, -9.6]} scale={[b3K, b3K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "WILL JUSTICE CATCH UP?", s: 64, c: "#ffd36a" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 3.0, -8.4]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 9.27, 13.77, 23.56, 31.19, 41.48, 47.11];
export const FbV02: React.FC = () => {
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
      <Grade t={t} shaft={false} tint={t < 9.27 ? "rgba(120,190,255,.06)" : t < 13.77 ? "rgba(255,200,110,.06)" : t < 23.56 ? "rgba(120,190,255,.06)" : t < 31.19 ? "rgba(255,200,110,.06)" : t < 41.48 ? "rgba(120,190,255,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
