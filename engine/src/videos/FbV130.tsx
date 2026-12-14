// FB REEL #130 - "50 Minutes: Trump Reportedly Shouted at Zelensky"
// FB 06:00 slot, batch 14 Dec 2026 (Monid test). Framing reportedly /
// officials told FT throughout; Reuters could not independently verify.
// Hook frame one: 50 MINUTES + TRUMP vs ZELENSKY. Payoff middle: Patriot
// interceptors reportedly refused. 9:16 720x1280 30fps, 930 frames (30.92 s).
// CUTS=[0,4.59,8.31,12.57,19.33,25.93,30.92]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Ball, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const trump: Look = { skin: "#f0b27a", body: "#1a2340", outfit: "suit", shirt: "#f5f7fa", tie: "#c9242e", hair: "swept", hairColor: "#e8c25a", shoe: "#0c0c12" };
const zel: Look = { skin: "#d9a06a", body: "#2e3a2a", outfit: "shirt", shirt: "#3d4a34", hair: "short", hairColor: "#241a12", shoe: "#0c0c12" };
const official: Look = { skin: "#c98f5f", body: "#2a2e42", outfit: "suit", shirt: "#dfe6f2", tie: "#3a6ea8", hair: "grey", hairColor: "#9aa2b2", shoe: "#0c0c12" };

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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.18) contrast(1.07) brightness(1.02)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
      <ThreeCanvas width={720} height={1280} camera={{ fov: 60, position: [0, 2, 8], near: 0.1, far: 200 }} gl={{ antialias: true }}>
        <color attach="background" args={[bg]} />{children({ t, f })}
      </ThreeCanvas>
      {!first && trans === "flash" ? <AbsoluteFill style={{ background: "#fff", opacity: 1 - clamp(f / 7) }} /> : null}
    </AbsoluteFill>
  );
};

const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ k, frame, lines, y = 10.9 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={13.9} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];


// City skyline backdrop, muted blue dusk.
const Skyline = () => (<>
  <Box p={[0, 1.0, -11.2]} s={[32, 2.0, 0.6]} color="#232636" line={1} />
  {[-12, -8.6, -5.4, 5.4, 8.6, 12].map((x, i) => <group key={x}>
    <Box p={[x, 2.4 + (i % 3) * 0.7, -11.8]} s={[2.6, 4.8 + (i % 3) * 1.4, 0.5]} color={i % 2 ? "#2e3448" : "#3a415c"} line={1} />
    {[-0.6, 0.6].map((dx) => [2.2, 3.6, 5.0].map((y) => <Box key={`${dx}-${y}`} p={[x + dx, y + (i % 3) * 0.7, -11.5]} s={[0.42, 0.55, 0.06]} color={(i + Math.round(y)) % 3 ? "#3a3f52" : "#ffd36a"} line={0} />))}
  </group>)}
  <Glow p={[0, 7.6, -11.4]} r={5.2} color="#3a6ea8" o={0.25} />
</>);
const Desk = ({ p }: { p: V3 }) => (<group position={p}>
  <Box p={[0, 1.35, 0]} s={[3.4, 0.22, 1.3]} color="#6a4a2a" line={2} />
  <Box p={[-1.45, 0.65, 0]} s={[0.28, 1.3, 1.1]} color="#4e351d" line={1} />
  <Box p={[1.45, 0.65, 0]} s={[0.28, 1.3, 1.1]} color="#4e351d" line={1} />
  <Box p={[0.7, 1.62, 0.2]} s={[0.95, 0.16, 0.6]} color="#14161f" line={1} />
  <Box p={[-0.8, 1.52, 0.25]} s={[0.8, 0.06, 0.55]} color="#f0ead8" line={1} />
</group>);
// Giant phone handset on a stand between the two leaders.
const Phone = ({ t }: { t: number }) => (<group position={[0, 0, -4.6]}>
  <Cyl p={[0, 1.4, 0]} rt={0.12} h={2.8} color="#8a93a8" line={1} />
  <group position={[0, 3.3 + Math.sin(t * 9) * 0.07, 0]} rotation={[0, 0, Math.sin(t * 9) * 0.08]}>
    <Box p={[0, 0, 0]} s={[2.2, 0.55, 0.55]} color="#c9242e" line={2} />
    <Box p={[-1.05, -0.25, 0]} s={[0.55, 1.0, 0.7]} color="#a81d26" line={2} />
    <Box p={[1.05, -0.25, 0]} s={[0.55, 1.0, 0.7]} color="#a81d26" line={2} />
  </group>
  <Glow p={[0, 3.4, 0.4]} r={1.5 + Math.sin(t * 9) * 0.25} color="#ff6a4a" o={0.35} />
</group>);
const Flags = () => (<>
  <group position={[-5.6, 0, -6.4]}>
    <Cyl p={[0, 2.8, 0]} rt={0.07} h={5.6} color="#c9ccd8" line={1} />
    {[0,1,2,3,4,5].map((i) => <Box key={i} p={[1.05, 5.25 - i * 0.26, 0]} s={[2.1, 0.26, 0.06]} color={i % 2 ? "#f5f7fa" : "#c9242e"} line={0} />)}
    <Box p={[0.5, 4.99, 0.05]} s={[1.0, 0.78, 0.06]} color="#1d2c5c" line={0} />
  </group>
  <group position={[5.6, 0, -6.4]}>
    <Cyl p={[0, 2.8, 0]} rt={0.07} h={5.6} color="#c9ccd8" line={1} />
    <Box p={[-1.05, 5.0, 0]} s={[2.1, 0.78, 0.06]} color="#2a6fd6" line={0} />
    <Box p={[-1.05, 4.22, 0]} s={[2.1, 0.78, 0.06]} color="#ffd21f" line={0} />
  </group>
</>);
// Patriot-style launcher, stylised, tubes angled up.
const Launcher = () => (<group position={[0, 0, -5.6]}>
  <Box p={[0, 0.75, 0]} s={[4.6, 0.7, 1.6]} color="#4a5468" line={2} />
  {[-1.7, 1.7].map((x) => <Cyl key={x} p={[x, 0.42, 0.85]} rt={0.42} h={0.3} color="#14161f" line={1} rot={[Math.PI/2, 0, 0]} />)}
  <group position={[-0.4, 1.5, 0]} rotation={[0, 0, 0.62]}>
    {[-0.85, 0, 0.85].map((dy) => <Box key={dy} p={[1.6, dy, 0]} s={[3.6, 0.72, 0.9]} color="#6b7a5c" line={2} />)}
    {[-0.85, 0, 0.85].map((dy) => <Box key={`c${dy}`} p={[3.45, dy, 0]} s={[0.14, 0.6, 0.78]} color="#2c3324" line={1} />)}
  </group>
</group>);
// Red X stamp over the launcher (none were coming).
const RedX = ({ k }: { k: number }) => k > 0.02 ? (<group position={[0.6, 3.1, -3.4]} scale={[k, k, 1]}>
  <Box p={[0, 0, 0]} s={[4.4, 0.62, 0.12]} color="#e0483e" rot={[0, 0, 0.72]} line={2} />
  <Box p={[0, 0, 0]} s={[4.4, 0.62, 0.12]} color="#e0483e" rot={[0, 0, -0.72]} line={2} />
</group>) : null;
// Map pins Kyiv -> Moscow with a dashed arrow of dots.
const Route = ({ t }: { t: number }) => (<>
  <Box p={[0, 3.2, -7.4]} s={[9.6, 5.4, 0.3]} color="#1d2c47" line={2} />
  <Box p={[-2.6, 2.4, -7.15]} s={[2.6, 1.7, 0.08]} color="#2a6fd6" line={1} />
  <Box p={[2.4, 4.2, -7.15]} s={[3.4, 2.2, 0.08]} color="#5a6478" line={1} />
  <Ball p={[-2.6, 2.7, -6.9]} r={0.28} color="#ffd21f" />
  <Ball p={[2.4, 4.3, -6.9]} r={0.28} color="#e0483e" />
  {[0,1,2,3,4,5,6].map((i) => { const u = i / 6; return <Ball key={i} p={[-2.6 + 5.0 * u, 2.7 + 1.6 * u + Math.sin(u * Math.PI) * 0.9, -6.9]} r={0.11 + (Math.sin(t * 6 - i) > 0.4 ? 0.07 : 0)} color="#ffd36a" />; })}
</>);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 4.59)} impacts={[[0.05, 0.1], [3.37, 0.1]]} /><Lights warm="#ffe0c0" />
  <Floor kind="tile" a="#26304a" b="#1a2238" unit={2.6} w={58} d={48} /><Skyline /><Flags /><Phone t={t} />
  <Person p={[-2.35, 0, -1.2]} h={4.6} look={trump} f={f} pose={{ mood: "angry", arms: "point", armK: 1, lookX: 0.6 }} />
  <Person p={[2.35, 0, -1.2]} h={4.4} look={zel} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  {t < 3.37 ? <B k={1} frame="#e0483e" lines={[{ t: "50 MINUTES", s: 126, c: "#ffd36a" }, { t: "TRUMP vs ZELENSKY", s: 66, c: "#f5f7fa" }, { t: "REPORTEDLY SHOUTED", s: 48, c: "#ff9a8a" }]} /> : null}
  {t >= 3.37 ? <B k={pop(t, 3.37)} frame="#e0483e" lines={[{ t: "\"GO TO MOSCOW.\"", s: 88, c: "#ff6a4a" }, { t: "REPORTEDLY", s: 56, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(4.59, 8.31)} /><Lights warm="#e8eef7" />
  <Floor kind="tile" a="#2a2e42" b="#1e2234" unit={2.6} w={58} d={48} /><Skyline /><Flags />
  <Desk p={[-3.0, 0, -2.2]} /><Desk p={[3.0, 0, -2.2]} /><Phone t={t} />
  <Person p={[-3.2, 0, -3.4]} h={4.6} look={trump} f={f} pose={{ mood: "angry", arms: "up", armK: 0.9, lookX: 0.5 }} />
  <Person p={[3.2, 0, -3.4]} h={4.4} look={zel} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.5 }} />
  <Person p={[0, 0, -0.6]} h={4.2} look={official} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0 }} />
  {t < 6.17 ? <B k={pop(t, 4.67)} frame="#3a6ea8" lines={[{ t: "OFFICIALS TOLD", s: 76, c: "#a8c4e8" }, { t: "THE FINANCIAL TIMES", s: 62, c: "#f5f7fa" }]} /> : null}
  {t >= 6.17 ? <B k={pop(t, 6.25)} frame="#e0483e" lines={[{ t: "TRUMP RAISED", s: 88, c: "#ff6a4a" }, { t: "HIS VOICE FRIDAY", s: 72, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(8.31, 12.57)} impacts={[[10.56, 0.08]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#26304a" b="#1a2238" unit={2.6} w={58} d={48} /><Skyline />
  {t < 10.18 ? <><Flags /><Phone t={t} /></> : <Route t={t} />}
  <Person p={[-2.45, 0, -1.1]} h={4.6} look={trump} f={f} pose={{ mood: "angry", arms: "point", armK: 1, lookX: 0.6 }} />
  <Person p={[2.45, 0, -1.1]} h={4.4} look={zel} f={f} pose={{ mood: "worry", arms: "shrug", lookX: -0.5 }} />
  {t < 10.18 ? <B k={pop(t, 8.39)} frame="#e0483e" lines={[{ t: "\"BLOCKING PEACE\"", s: 80, c: "#ff9a8a" }, { t: "OFFICIALS SAY", s: 60, c: "#f5f7fa" }]} /> : null}
  {t >= 10.18 ? <B k={pop(t, 10.26)} frame="#ffd36a" lines={[{ t: "DEAL DIRECTLY", s: 84, c: "#f5f7fa" }, { t: "WITH PUTIN?", s: 96, c: "#ffd36a" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(12.57, 19.33)} impacts={[[15.6, 0.09], [18.43, 0.12]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#232c3a" b="#171f2c" unit={2.6} w={58} d={48} /><Skyline /><Launcher />
  <RedX k={pop(t, 18.43)} />
  <Person p={[-2.55, 0, -1.0]} h={4.4} look={zel} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, lookX: 0.5 }} />
  <Person p={[2.55, 0, -1.0]} h={4.6} look={trump} f={f} pose={{ mood: t < 18.43 ? "deadpan" : "angry", arms: "chest", lookX: -0.5 }} />
  {t < 13.41 ? <B k={pop(t, 12.65)} frame="#ffd36a" lines={[{ t: "HERE IS", s: 84, c: "#f5f7fa" }, { t: "THE PAYOFF", s: 96, c: "#ffd36a" }]} /> : null}
  {t >= 13.41 && t < 16.87 ? <B k={pop(t, 13.49)} frame="#3a6ea8" lines={[{ t: "ZELENSKY REPORTEDLY", s: 60, c: "#a8c4e8" }, { t: "ASKED: MORE PATRIOTS", s: 64, c: "#f5f7fa" }]} /> : null}
  {t >= 16.87 && t < 18.43 ? <B k={pop(t, 16.95)} frame="#ffd36a" lines={[{ t: "OFFICIALS SAY TRUMP", s: 64, c: "#f5f7fa" }, { t: "MADE IT CLEAR...", s: 76, c: "#ffd36a" }]} /> : null}
  {t >= 18.43 ? <B k={pop(t, 18.43)} frame="#e0483e" lines={[{ t: "NONE WERE", s: 104, c: "#ff6a4a" }, { t: "COMING", s: 104, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(19.33, 25.93)} /><Lights warm="#e8eef7" />
  <Floor kind="tile" a="#2a2e42" b="#1e2234" unit={2.6} w={58} d={48} /><Skyline /><Flags />
  <Person p={[-2.35, 0, -1.2]} h={4.3} look={official} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.4 }} />
  <Person p={[2.35, 0, -1.2]} h={4.4} look={zel} f={f} pose={{ mood: "worry", arms: "point", armK: 0.85, lookX: -0.4 }} />
  {t < 22.03 ? <B k={pop(t, 19.41)} frame="#3a6ea8" lines={[{ t: "REUTERS: NOT", s: 88, c: "#a8c4e8" }, { t: "INDEPENDENTLY VERIFIED", s: 54, c: "#f5f7fa" }]} /> : null}
  {t >= 22.03 ? <B k={pop(t, 22.11)} frame="#ffd36a" lines={[{ t: "ZELENSKY: CEASEFIRE", s: 64, c: "#ffd36a" }, { t: "+ PRISONER EXCHANGE", s: 62, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(25.93, 30.92)} /><Lights warm="#ffe0c0" />
  <Floor kind="tile" a="#262a3e" b="#1a1e2e" unit={2.6} w={60} d={52} /><Skyline /><Flags /><Phone t={t} />
  <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
  <Person p={[-2.35, 0, -1.2]} h={4.6} look={trump} f={f} pose={{ mood: "angry", arms: "chest", lookX: 0.5 }} />
  <Person p={[2.35, 0, -1.2]} h={4.4} look={zel} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
  {t < 27.61 ? <B k={pop(t, 26.01)} frame="#3a6ea8" lines={[{ t: "PRESSURE", s: 100, c: "#f5f7fa" }, { t: "FOR PEACE?", s: 92, c: "#a8c4e8" }]} /> : null}
  {t >= 27.61 && t < 29.6 ? <B k={pop(t, 27.69)} frame="#e0483e" lines={[{ t: "OR PRESSURE ON", s: 72, c: "#f5f7fa" }, { t: "UKRAINE ALONE?", s: 82, c: "#ff6a4a" }]} /> : null}
  {t >= 29.6 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 29.7), pop(t, 29.7), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 4.59, 8.31, 12.57, 19.33, 25.93, 30.92];
export const FbV130: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#16203a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1a2034">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#16203a">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#141c2c" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1a2034">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#181c2c">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,110,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
