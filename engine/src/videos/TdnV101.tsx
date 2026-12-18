// TDN v101 — "TAKING RUSSIA'S SIDE — Zelensky vs Trump": Trump at G20 Miami
// said Putin wants a peace deal, doubted Zelensky ("gut feeling"); Putin by
// video, Lavrov hosted at Mar-a-Lago, Zelensky not invited. Zelensky: "that
// is nonsense... It shows that he is taking Russia's side", dangerous
// signals, not mediation. EU Brussels: defense-industry deal, final accession
// areas opened (Hungary/Slovakia dropped objections), possible EUR45B (~$48B)
// extra funding DISCUSSED for next year (not approved), more sanctions.
// Zelensky asked NATO for urgent Patriots; Macron: if any country wants
// peace, it is Ukraine; Zelensky's 2027 wish: "peace".
// Sources: AP 18 Dec 2026; France 24/AFP 18 Dec 2026. Verified 19 Dec 2026.
// 9:16 720x1280 30fps, 1904 frames (63.47s). Premake only — parent releases.
// CUTS=[0,10.49,16.39,29.03,41.42,48.33,54.7,63.47]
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
const judge: Look = { skin: "#f2c894", body: "#1d2f6e", outfit: "suit", tie: "#ffd36a", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const teen: Look = { skin: "#d9a06a", body: "#111118", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#1b1b2a" };
const exec: Look = { skin: "#e8b98d", body: "#1c4e54", outfit: "suit", tie: "#25f4ee", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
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
const Backdrop: React.FC<{ wall: string; floorA: string; floorB: string; glow: string }> = ({ wall, floorA, floorB, glow }) => (<>
  <Floor kind="tile" a={floorA} b={floorB} unit={2.6} w={60} d={52} />
  <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color={wall} line={0} />
  <Glow p={[0, 8.5, -9.5]} r={4.2} color={glow} o={0.28} />
</>);
const cam = (a: number, b: number): Key[] => [
  { t: a, pos: [0, 4.6, 15.8], look: [0, 3.9, -6], fov: 60 },
  { t: b, pos: [0, 4.3, 13.6], look: [0, 3.9, -6], fov: 57 },
];

const trump: Look = { skin: "#f2c894", body: "#1d2f6e", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#f7d774", shoe: "#0c0c12" };
const zel: Look = { skin: "#e8b98d", body: "#4a5d23", outfit: "shirt", hair: "short", hairColor: "#2c2c38", shoe: "#1b1b2a" };
const eu: Look = { skin: "#f2c894", body: "#0d2a6e", outfit: "suit", tie: "#ffd36a", hair: "short", hairColor: "#e8e0d0", shoe: "#0c0c12" };
const putin: Look = { skin: "#e8cfae", body: "#23232e", outfit: "suit", tie: "#5a1030", hair: "short", hairColor: "#b8b8b8", shoe: "#0c0c12" };
const flags = (t:number) => (<>
  <Box p={[-6.4,4.6,-8.6]} s={[3.4,2.0,0.12]} color="#0057b8" line={1} />
  <Box p={[-6.4,3.6,-8.55]} s={[3.4,1.0,0.12]} color="#ffd700" line={0} />
  <Box p={[6.4,4.6,-8.6]} s={[3.4,2.0,0.12]} color="#b22234" line={1} />
  <Box p={[5.6,5.1,-8.5]} s={[1.6,1.0,0.12]} color="#3c3b6e" line={0} />
</>);

/* S1 0-10.49 HOOK giant quote + G20 gut feeling */
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0, 0.35, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 6.2, 6.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(0, 10.49)} impacts={[[0.15, 0.1], [6.3, 0.09]]} />
    <Lights warm="#ffe9c9" />
    <Backdrop wall="#2a2a52" floorA="#2e2e58" floorB="#242448" glow="#e5233a" />
    {flags(t)}
    <Person p={[-4.7, 0, -2.4]} h={3.85} look={zel} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.7, 0, -2.4]} h={3.9} look={trump} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <group position={[0, 13.6, -11]} scale={[Math.max(bK, 0.01), Math.max(bK, 0.01), 1]}>
      <Board p={[0, 0, 0]} w={13.4} bg="#0b0b18" frame="#e5233a" lines={[{ t: "ZELENSKY vs TRUMP", s: 86, c: "#ffd36a" }, { t: "\"TAKING RUSSIA'S SIDE\"", s: 76, c: "#ffffff" }]} />
    </group>
    {t > 4.2 && t < 6.2 ? <Sign p={[0, 9.9, -10.2]} s={[12.2, 0.95]} text="G20 MIAMI — TRUMP CHIDES ZELENSKY" bg="#101828" fg="#8ae8ff" size={66} frame="#25f4ee" /> : null}
    {sK > 0.02 ? <group position={[0, 9.7, -9.8]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.4} text={'"A GUT FEELING"'} /></group> : null}
  </>);
};
/* S2 10.49-16.39 Putin video, Lavrov hosted, Zelensky not invited */
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 11.0, 11.55, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 14.8, 15.35, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(10.49, 16.39)} impacts={[[14.9, 0.09]]} />
    <Lights warm="#c9d9ff" />
    <Backdrop wall="#3a2852" floorA="#3a2852" floorB="#2e2044" glow="#b18cff" />
    <Box p={[0, 4.4, -6.4]} s={[6.4, 5.6, 0.35]} color="#14142a" line={2} />
    <Person p={[0, 1.9, -5.9]} h={3.4} look={putin} f={f} pose={{ mood: "deadpan", arms: "down" }} />
    <Person p={[-5.2, 0, -2.6]} h={3.9} look={trump} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.2, 0, -2.6]} h={3.85} look={zel} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.35 }} />
    {bK > 0.02 && t < 14.8 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.8} bg="#1a0d2e" frame="#b18cff" lines={[{ t: "PUTIN BY VIDEO LINK", s: 72, c: "#d8c9ff" }, { t: "LAVROV AT MAR-A-LAGO", s: 66, c: "#ffffff" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 12.6, -10.6]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="ZELENSKY NOT INVITED" /></group> : null}
  </>);
};
/* S3 16.39-29.03 nonsense / dangerous signals */
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 19.4, 19.95, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 26.6, 27.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(16.39, 29.03)} impacts={[[19.5, 0.1], [26.7, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Backdrop wall="#5a2a26" floorA="#4a2420" floorB="#3a1a18" glow="#e5233a" />
    {flags(t)}
    <Person p={[-4.7, 0, -2.4]} h={3.95} look={zel} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.95, armR: [0.9, 0.5], lookX: 0.5 }} />
    <Person p={[4.7, 0, -2.4]} h={3.9} look={trump} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.25 }} />
    {t < 19.4 ? <Sign p={[0, 13.4, -11]} s={[12.4, 0.95]} text="ZELENSKY FIRES BACK" bg="#0b0b18" fg="#ffd36a" size={84} frame="#e5233a" /> : null}
    {bK > 0.02 && t < 26.6 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.8} bg="#2e0d18" frame="#ffd36a" lines={[{ t: "\"THAT IS NONSENSE\"", s: 78, c: "#ffd36a" }, { t: "— ZELENSKY", s: 66, c: "#ffffff" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.8} text="DANGEROUS SIGNALS" /></group> : null}
  </>);
};
/* S4 29.03-41.42 Europe moves: Brussels, defense deal, final accession areas */
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 32.1, 32.65, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 37.5, 38.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(29.03, 41.42)} impacts={[[32.2, 0.08], [37.6, 0.08]]} />
    <Lights warm="#c9d9ff" />
    <Backdrop wall="#1c3a6e" floorA="#1e3a72" floorB="#162c56" glow="#ffd36a" />
    {Array.from({ length: 12 }).map((_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return <Ball key={i} p={[Math.cos(a) * 3.4, 5.6 + Math.sin(a) * 3.4, -8.6]} r={0.34} color="#ffd36a" ink={0.02} />;
    })}
    <Person p={[-4.7, 0, -2.6]} h={3.9} look={eu} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[0, 0, -2.2]} h={3.9} look={zel} f={f} pose={{ mood: "deadpan", arms: "down" }} />
    <Person p={[4.7, 0, -2.6]} h={3.85} look={eu} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} /><Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 37.5 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.8} bg="#0d1b3e" frame="#ffd36a" lines={[{ t: "EUROPE MOVES", s: 88, c: "#ffd36a" }, { t: "BRUSSELS BACKS ZELENSKY", s: 58, c: "#ffffff" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 12.6, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={13.0} bg="#0d1b3e" frame="#25f4ee" lines={[{ t: "FINAL EU TALKS OPENED", s: 64, c: "#8ae8ff" }, { t: "DEFENSE INDUSTRIES LINKED", s: 54, c: "#ffffff" }]} /></group> : null}
  </>);
};
/* S5 41.42-48.33 EUR45B discussed + sanctions */
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 41.6, 42.15, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 46.0, 46.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(41.42, 48.33)} impacts={[[41.7, 0.1], [46.1, 0.08]]} />
    <Lights warm="#ffe9c9" />
    <Backdrop wall="#24503a" floorA="#24503a" floorB="#1c4030" glow="#2fd46a" />
    {[0, 1, 2, 3, 4, 5].map((i) => <Cyl key={i} p={[-3.4, 0.3 + i * 0.55, -5.2]} rt={1.5} h={0.5} color="#ffd36a" line={1} />)}
    {[0, 1, 2].map((i) => <Cyl key={i} p={[3.4, 0.3 + i * 0.55, -5.2]} rt={1.5} h={0.5} color="#c9a227" line={1} />)}
    <Person p={[-5.0, 0, -2.6]} h={3.9} look={eu} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.0, 0, -2.6]} h={3.9} look={zel} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 46.0 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={13.0} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "€45 BILLION", s: 104, c: "#8affc1" }, { t: "DISCUSSED — NOT APPROVED", s: 54, c: "#ffffff" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 12.6, -10.6]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="MORE SANCTIONS ON RUSSIA" color="#2fd46a" /></group> : null}
  </>);
};
/* S6 48.33-54.7 Patriot ask + Macron */
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 48.9, 49.45, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 51.7, 52.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(48.33, 54.7)} impacts={[[49.0, 0.09]]} />
    <Lights warm="#c9fff6" />
    <Backdrop wall="#1c4e54" floorA="#1e484e" floorB="#183c42" glow="#25f4ee" />
    <Box p={[0, 1.2, -5.6]} s={[4.6, 1.4, 1.6]} color="#3a4a3a" line={2} />
    <group position={[0, 2.6, -5.6]} rotation={[0, 0, -0.7]}><Cyl p={[0, 0, 0]} rt={0.42} h={3.6} color="#8a9a8a" line={1} /></group>
    <Person p={[-5.0, 0, -2.6]} h={3.9} look={zel} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5, nerv: 0.3 }} />
    <Person p={[5.0, 0, -2.6]} h={3.85} look={eu} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 51.7 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="URGENT: PATRIOT MISSILES" color="#25f4ee" /></group> : null}
    {sK > 0.02 ? <group position={[0, 12.6, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={13.0} bg="#0b2a30" frame="#ffd36a" lines={[{ t: "MACRON: UKRAINE", s: 76, c: "#ffd36a" }, { t: "WANTS PEACE", s: 76, c: "#ffffff" }]} /></group> : null}
  </>);
};
/* S7 54.7-63.47 payoff: 2027 wish peace + A/B + brand */
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 57.0, 57.55, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 59.1, 59.65, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 62.3, 62.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(54.7, 63.47)} impacts={[[57.1, 0.08], [59.2, 0.1]]} />
    <Lights warm="#ffe9c9" />
    <Backdrop wall="#2a2a52" floorA="#2e2e58" floorB="#242448" glow="#ffd36a" />
    {flags(t)}
    <Person p={[-4.7, 0, -2.4]} h={3.95} look={zel} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[4.7, 0, -2.4]} h={3.9} look={trump} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [-0.9, 0.4], lookX: -0.5 }} />
    {t < 57.0 ? <Sign p={[0, 13.4, -11]} s={[12.4, 0.95]} text="HIS WISH FOR 2027?" bg="#0b0b18" fg="#8ae8ff" size={88} frame="#25f4ee" /> : null}
    {bK > 0.02 && t < 59.1 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0b0b18" frame="#ffd36a" lines={[{ t: "ONE WORD:", s: 72, c: "#8ae8ff" }, { t: "\"PEACE\"", s: 104, c: "#ffd36a" }]} /></group> : null}
    {qK > 0.02 && t < 62.3 ? <group position={[0, 13.4, -11]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={13.2} bg="#0b0b18" frame="#e5233a" lines={[{ t: "FORCING A DEAL,", s: 76, c: "#8affc1" }, { t: "OR RUSSIA'S SIDE?", s: 76, c: "#ffd36a" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.2, -9.4]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 10.49, 16.39, 29.03, 41.42, 48.33, 54.7, 63.47];
export const TdnV101: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#242448">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#2e2044" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#3a1a18" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#162c56" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1c4030" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#183c42" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#242448" trans="whip">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(229,35,58,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
