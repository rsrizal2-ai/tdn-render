// TDN v100 — "4 BROKEN BONES — Topuria Fought Blind":
// Ilia Topuria revealed 16 Dec 2026 (America Business Forum, Miami; reported
// 17 Dec) he broke both eye sockets (R1 + R2), his nasal septum (R2) and thinks
// his foot (R2/R3) vs Justin Gaethje at UFC Freedom 250, White House, June;
// could not see or breathe, "throwing punches blind"; outlanded Gaethje 44-12
// in R2, output fell 75% in R3, Gaethje led 39-37 on all cards, brother stopped
// it after R4; first pro loss after 17-0; Topuria called Gaethje the better man.
// Sources: Sherdog 17 Dec 2026; Bloody Elbow 17 Dec 2026. Verified 19 Dec 2026.
// REVELATION framing (fight was June), sober, no gore detail.
// 9:16 720x1280 30fps, 1888 frames (62.93s). Premake only — parent releases.
// CUTS=[0,5.03,15.66,22.52,33.7,44.7,54.74,62.93]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const champ: Look = { skin: "#e8b98d", body: "#b3122e", outfit: "shirt", hair: "short", hairColor: "#1c1410", shoe: "#14141c" };
const rival: Look = { skin: "#f2c894", body: "#1d4e9e", outfit: "shirt", hair: "short", hairColor: "#6e4a1f", shoe: "#14141c" };
const suit: Look = { skin: "#d9a06a", body: "#23232e", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#1c1410", shoe: "#0c0c12" };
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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.32) contrast(1.07) brightness(1.12)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
      <ThreeCanvas width={720} height={1280} camera={{ fov: 60, position: [0, 2, 8], near: 0.1, far: 200 }} gl={{ antialias: true }}>
        <color attach="background" args={[bg]} />{children({ t, f })}
      </ThreeCanvas>
      {!first && trans === "flash" ? <AbsoluteFill style={{ background: "#fff", opacity: 1 - clamp(f / 7) }} /> : null}
    </AbsoluteFill>
  );
};
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#ffd36a" }) => (
  <CanvasPlane p={p} s={[w, w * 0.36]} px={[1024, 369]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const Stamp: React.FC<{ p: V3; w: number; text: string; color?: string }> = ({ p, w, text, color = "#e5233a" }) => (
  <group position={p} rotation={[0, 0, -0.14]}>
    <CanvasPlane p={[0, 0, 0]} s={[w, w * 0.3]} px={[1024, 307]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.strokeStyle = color; c.lineWidth = 16; c.strokeRect(14, 14, W - 28, H - 28);
      c.fillStyle = color; c.textAlign = "center"; c.textBaseline = "middle";
      let fs = 118; c.font = `900 ${fs}px Inter, Arial`;
      while (c.measureText(text).width > W - 110 && fs > 30) { fs -= 6; c.font = `900 ${fs}px Inter, Arial`; }
      c.fillText(text, W / 2, H / 2 + 4);
    }} />
  </group>
);
/* giant phone with endlessly scrolling video tiles (offset from t, deterministic) */
const Phone: React.FC<{ p: V3; t: number; stopped?: boolean }> = ({ p, t, stopped }) => {
  const off = stopped ? 0 : (t * 1.6) % 1.35;
  const cols = ["#25f4ee", "#fe2c55", "#ffd36a", "#7a4a8c", "#2fd46a", "#38b6d9"];
  return (
    <group position={p}>
      <Box p={[0, 3.1, 0]} s={[3.1, 6.4, 0.35]} color="#2a2a44" line={2} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Box key={i} p={[0, 5.6 - i * 1.35 + off, 0.24]} s={[2.6, 1.15, 0.08]} color={cols[i]} line={1} />
      ))}
      <Ball p={[0, 3.1, 0.45]} r={0.42} color="#ffffff" ink={0.03} />
      {stopped ? <group rotation={[0, 0, 0.7]}><Box p={[0, 3.1, 0.55]} s={[0.45, 7.2, 0.1]} color="#e5233a" line={1} /></group> : null}
    </group>
  );
};
const Backdrop: React.FC<{ wall: string; floorA: string; floorB: string; glow: string }> = ({ wall, floorA, floorB, glow }) => (<>
  <Floor kind="tile" a={floorA} b={floorB} unit={2.6} w={60} d={52} />
  <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color={wall} line={0} />
  <Glow p={[0, 8.5, -9.5]} r={4.2} color={glow} o={0.28} />
</>);
const cam = (a: number, b: number): Key[] => [
  { t: a, pos: [0, 4.6, 15.8], look: [0, 3.9, -6], fov: 60 },
  { t: b, pos: [0, 4.3, 13.6], look: [0, 3.9, -6], fov: 57 },
];

/* octagon fence: posts + back rails, sober toon ring, no gore */
const Octagon: React.FC = () => (<>
  <Cyl p={[0, 0.12, -5.4]} rt={6.4} h={0.24} color="#3a4258" line={1} />
  {Array.from({ length: 9 }).map((_, i) => {
    const x = -6.4 + i * 1.6;
    return <Box key={i} p={[x, 2.2, -9.6]} s={[0.22, 4.4, 0.22]} color="#8a94a8" line={1} />;
  })}
  {[1.1, 2.2, 3.3, 4.35].map((y, i) => <Box key={i} p={[0, y, -9.6]} s={[13.2, 0.14, 0.14]} color="#c8d2e2" line={0} />)}
  <Box p={[-6.6, 2.2, -7.4]} s={[0.22, 4.4, 4.6]} color="#8a94a8" line={1} />
  <Box p={[6.6, 2.2, -7.4]} s={[0.22, 4.4, 4.6]} color="#8a94a8" line={1} />
</>);
/* S1 0-5.03 HOOK: 4 BROKEN BONES / TOPURIA giant from frame one */
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0, 0.35, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 3.15, 3.7, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(0, 5.03)} impacts={[[0.15, 0.1], [3.25, 0.09]]} />
    <Lights warm="#ffe9c9" />
    <Backdrop wall="#2c3554" floorA="#39436a" floorB="#2c3554" glow="#e5233a" />
    <Octagon />
    <Person p={[-2.9, 0, -3.4]} h={4.4} look={champ} f={f} pose={{ mood: "gulp", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5, hunch: 0.25 }} />
    <Person p={[2.9, 0, -3.4]} h={4.4} look={rival} f={f} pose={{ mood: "angry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5, flip: true }} />
    <group position={[0, 13.6, -11]} scale={[Math.max(bK, 0.01), Math.max(bK, 0.01), 1]}>
      <Board p={[0, 0, 0]} w={13.6} bg="#0b0b18" frame="#e5233a" lines={[{ t: "4 BROKEN BONES", s: 104, c: "#ffd36a" }, { t: "TOPURIA", s: 118, c: "#ffffff" }]} />
    </group>
    {sK > 0.02 ? <group position={[0, 9.7, -9.8]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="HE FOUGHT BLIND" /></group> : null}
  </>);
};
/* S2 5.03-15.66 Miami revelation, White House June, 17-0 */
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 5.6, 6.15, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 12.5, 13.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(5.03, 15.66)} impacts={[[12.6, 0.08]]} />
    <Lights warm="#ffe9c9" />
    <Backdrop wall="#3d5a8f" floorA="#40608f" floorB="#35507c" glow="#ffd36a" />
    {/* podium + mic, press reveal */}
    <Box p={[0, 1.5, -5.2]} s={[3.2, 3.0, 1.0]} color="#1d2f6e" line={2} />
    <Cyl p={[0.9, 3.6, -5.2]} rt={0.09} h={1.4} color="#23232e" line={1} />
    <Ball p={[0.9, 4.45, -5.2]} r={0.34} color="#e5233a" ink={0.03} />
    <Person p={[-2.6, 0, -4.2]} h={3.9} look={suit} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.8, 0, -4.2]} h={3.8} look={rival} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} /><Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 12.5 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={13.0} bg="#0d1b3e" frame="#ffd36a" lines={[{ t: "MIAMI REVELATION", s: 76, c: "#ffd36a" }, { t: "FIRST DEFEAT — GAETHJE", s: 62, c: "#ffffff" }]} /></group> : null}
    {t > 8.6 && t < 12.5 ? <Sign p={[0, 9.9, -10.2]} s={[12.2, 0.95]} text="WHITE HOUSE — JUNE" bg="#101828" fg="#8ae8ff" size={80} frame="#38b6d9" /> : null}
    {sK > 0.02 ? <group position={[0, 12.8, -10.8]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "17 WINS — 0 DEFEATS", s: 72, c: "#8affc1" }, { t: "BEFORE THAT NIGHT", s: 62, c: "#ffffff" }]} /></group> : null}
  </>);
};
/* S3 15.66-22.52 best camp ever, round 1 */
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 16.2, 16.75, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 20.35, 20.9, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(15.66, 22.52)} impacts={[[20.45, 0.09]]} />
    <Lights warm="#d8ffd8" />
    <Backdrop wall="#33704f" floorA="#33704f" floorB="#2a5c42" glow="#2fd46a" />
    <Octagon />
    <Person p={[-2.9, 0, -3.4]} h={4.4} look={champ} f={f} pose={{ mood: "grin", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[2.9, 0, -3.4]} h={4.4} look={rival} f={f} pose={{ mood: "angry", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 20.35 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.8} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "\"BEST CAMP EVER\"", s: 76, c: "#8affc1" }, { t: "ENDED WORSE THAN EVER", s: 58, c: "#ffffff" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 12.6, -10.6]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={11.4} text="ROUND 1 — EYE SOCKET" /></group> : null}
  </>);
};
/* S4 22.52-33.7 round 2 more breaks, cannot see or breathe */
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 23.0, 23.55, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 28.7, 29.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(22.52, 33.7)} impacts={[[28.8, 0.09]]} />
    <Lights warm="#ffd9d9" />
    <Backdrop wall="#6e2f3f" floorA="#63303f" floorB="#532833" glow="#e5233a" />
    <Octagon />
    <Person p={[-2.9, 0, -3.4]} h={4.4} look={champ} f={f} pose={{ mood: "gulp", arms: "down", lookX: 0.4, hunch: 0.45, nerv: 0.3 }} />
    <Person p={[2.9, 0, -3.4]} h={4.4} look={rival} f={f} pose={{ mood: "angry", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: -0.5, flip: true }} />
    {bK > 0.02 && t < 28.7 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={13.2} bg="#2e0d18" frame="#e5233a" lines={[{ t: "ROUND 2 — MORE BREAKS", s: 68, c: "#ff8aa5" }, { t: "OTHER SOCKET + SEPTUM + FOOT?", s: 54, c: "#ffffff" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 12.8, -10.8]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#0b0b18" frame="#ffd36a" lines={[{ t: "CAN'T SEE", s: 92, c: "#ffd36a" }, { t: "CAN'T BREATHE", s: 92, c: "#ffffff" }]} /></group> : null}
  </>);
};
/* S5 33.7-44.7 laughing inside, still 44-12 in round 2 */
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 34.4, 34.95, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 41.6, 42.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(33.7, 44.7)} impacts={[[41.7, 0.09]]} />
    <Lights warm="#ffe9c9" />
    <Backdrop wall="#7d5833" floorA="#6b4a2b" floorB="#573d22" glow="#ffd36a" />
    <Octagon />
    <Person p={[-2.9, 0, -3.4]} h={4.4} look={champ} f={f} pose={{ mood: t < 39.9 ? "laugh" : "angry", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5, hunch: 0.2 }} />
    <Person p={[2.9, 0, -3.4]} h={4.4} look={rival} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    {bK > 0.02 && t < 39.9 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={13.2} bg="#101828" frame="#ffd36a" lines={[{ t: "\"THIS CAN'T BE", s: 76, c: "#ffd36a" }, { t: "HAPPENING TO ME\"", s: 76, c: "#ffffff" }]} /></group> : null}
    {t >= 39.9 && t < 41.6 ? <Sign p={[0, 13.4, -11]} s={[12.4, 0.95]} text="STILL HUNTED THE FINISH" bg="#101828" fg="#8affc1" size={72} frame="#2fd46a" /> : null}
    {sK > 0.02 ? <group position={[0, 12.8, -10.8]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "44 — 12", s: 118, c: "#8affc1" }, { t: "ROUND 2 STRIKES", s: 64, c: "#ffffff" }]} /></group> : null}
  </>);
};
/* S6 44.7-54.74 output collapse, 39-37, brother stops it */
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 45.6, 46.15, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 49.4, 49.95, Easing.out(Easing.back(1.7)));
  const stopK = seg(t, 52.85, 53.4, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(44.7, 54.74)} impacts={[[45.7, 0.08], [52.95, 0.1]]} />
    <Lights warm="#d8c9ff" />
    <Backdrop wall="#523a73" floorA="#523a73" floorB="#43305f" glow="#7a4a8c" />
    <Octagon />
    <Person p={[-2.9, 0, -3.4]} h={4.4} look={champ} f={f} pose={{ mood: "gulp", arms: "down", lookX: 0.4, hunch: 0.55, nerv: 0.3 }} />
    <Person p={[2.9, 0, -3.4]} h={4.4} look={rival} f={f} pose={{ mood: "angry", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: -0.5, flip: true }} />
    {t > 52.6 ? <Person p={[-5.6, 0, -3.4]} h={3.85} look={suit} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: 0.6 }} /> : null}
    {bK > 0.02 && t < 49.4 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#1a0d2e" frame="#b18cff" lines={[{ t: "OUTPUT −75%", s: 96, c: "#d8c9ff" }, { t: "ROUND 3 COLLAPSE", s: 64, c: "#ffffff" }]} /></group> : null}
    {sK > 0.02 && t < 52.85 ? <group position={[0, 12.8, -10.8]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#38b6d9" lines={[{ t: "39 — 37 GAETHJE", s: 80, c: "#8ae8ff" }, { t: "EVERY SCORECARD", s: 64, c: "#ffffff" }]} /></group> : null}
    {stopK > 0.02 ? <group position={[0, 12.6, -10.6]} scale={[stopK, stopK, 1]}><Stamp p={[0, 0, 0]} w={11.4} text="BROTHER STOPPED IT — R4" /></group> : null}
  </>);
};
/* S7 54.74-62.93 better man + payoff question + brand */
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 55.4, 55.95, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 58.4, 58.95, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 61.6, 62.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(54.74, 62.93)} impacts={[[58.5, 0.09]]} />
    <Lights warm="#c9d9ff" />
    <Backdrop wall="#2c3554" floorA="#39436a" floorB="#2c3554" glow="#ffd36a" />
    <Octagon />
    <Person p={[-2.9, 0, -3.4]} h={4.4} look={champ} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5, hunch: 0.2 }} />
    <Person p={[2.9, 0, -3.4]} h={4.4} look={rival} f={f} pose={{ mood: "grin", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 58.4 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.8} bg="#101828" frame="#ffd36a" lines={[{ t: "\"THE BETTER MAN", s: 76, c: "#ffd36a" }, { t: "THAT NIGHT\"", s: 76, c: "#ffffff" }]} /></group> : null}
    {qK > 0.02 ? <group position={[0, 13.4, -11]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={13.2} bg="#0b0b18" frame="#e5233a" lines={[{ t: "WARRIOR COURAGE,", s: 76, c: "#8affc1" }, { t: "OR CORNER TOO LATE?", s: 76, c: "#ffd36a" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 9.9, -9.6]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 5.03, 15.66, 22.52, 33.7, 44.7, 54.74, 62.93];
export const TdnV100: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#2c3554">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#35507c" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#2a5c42" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#532833" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#573d22" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#43305f" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#2c3554" trans="whip">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(229,35,58,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
