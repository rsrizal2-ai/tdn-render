
// FB REEL #112 - "Execution No. 22. Age 80."
// FB 16:00 slot, premake 12 Dec 2026. Florida Thu 10 Dec 18:12 ET:
// Willie Seth Crain Jr., 80, lethal injection, Florida State Prison;
// condemned for 1998 kidnapping/murder of 7-year-old girl, body never
// found; 22nd Florida execution in one year (state record), 50th under
// Gov. Ron DeSantis; Florida >half of 42 US executions this year;
// maintained innocence; only 3rd octogenarian executed in US since 1976.
// Verified 12 Dec 2026: USA Today + WVLT/AP (>=2 sources). Somber, no comedy.
// Hook-first, payoff middle (22nd/50th). 720x1280 30fps, 1296 frames (43.12 s).
// CUTS=[0,6.32,13.75,19.99,28.03,33.35,43.12]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const mourner: Look = { skin: "#e8b88a", body: "#1a1d26", outfit: "shirt", shirt: "#232733", hair: "short", hairColor: "#2a1a12", shoe: "#0c0c12" };
const woman: Look = { skin: "#d9a06a", body: "#26304a", outfit: "shirt", shirt: "#2e3a5c", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const elder: Look = { skin: "#a8764a", body: "#33302a", outfit: "shirt", shirt: "#4a4438", hair: "bob", hairColor: "#8a8a8a", shoe: "#0c0c12" };
const official: Look = { skin: "#c98f5f", body: "#20242e", outfit: "shirt", shirt: "#2c3342", hair: "short", hairColor: "#14141c", shoe: "#0c0c12" };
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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.15) contrast(1.07) brightness(1.0)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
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
    for (const l of lines) { let s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; while (c.measureText(l.t).width > W - 48 && s > 28) { s -= 4; c.font = `900 ${s}px Inter, Arial`; } c.fillText(l.t, W / 2, y + (l.s ?? 92) / 2); y += l.s ?? 92; }
  }} />
);
const B = ({ k, frame, lines, y = 11.15 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const Wall = () => (<>
  <Box p={[0, 3.4, -9.8]} s={[30, 6.8, 0.6]} color="#1a202c" line={1} />
  <Box p={[0, 6.95, -9.8]} s={[30, 0.3, 0.7]} color="#4a5468" line={0} />
  {[-9,-6,-3,0,3,6,9].map((x)=><Box key={x} p={[x, 4.6, -9.4]} s={[0.18, 3.4, 0.18]} color="#6a768c" line={0} />)}
  <Box p={[0, 6.3, -9.4]} s={[20, 0.18, 0.18]} color="#6a768c" line={0} />
  <Box p={[0, 2.9, -9.4]} s={[20, 0.18, 0.18]} color="#6a768c" line={0} />
</>);
const Candles = ({ t }: { t: number }) => (<>
  {[-3.6,-2.4,-1.2,0,1.2,2.4,3.6].map((x,i)=>(<group key={x} position={[x, 0, -2.6]}>
    <Box p={[0, 0.3, 0]} s={[0.34, 0.6, 0.34]} color="#e8e2d4" line={1} />
    <Glow p={[0, 0.85 + Math.sin(t*3+i)*0.05, 0]} r={0.32} color="#ffb84a" o={0.85} />
  </group>))}
</>);
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 6.32)} impacts={[[0.1, 0.08], [2.7, 0.07]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Wall /><Candles t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={mourner} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={woman} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.4 }} />
  {t < 2.65 ? <B k={pop(t, 0.05)} frame="#e0483e" lines={[{ t: "EXECUTION No. 22", s: 128, c: "#ff9a8a" }, { t: "AGE 80", s: 160, c: "#f5f7fa" }]} /> : null}
  {t >= 2.65 ? <B k={pop(t, 2.7)} frame="#c9a227" lines={[{ t: "FLORIDA RECORD", s: 124, c: "#ffd36a" }, { t: "NO STATE CAME CLOSE", s: 88, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(6.32, 13.75)} impacts={[[6.4, 0.07], [9.65, 0.08]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Wall /><Candles t={t} />
  <Person p={[0, 0, -1.4]} h={4.5} look={official} f={f} pose={{ mood: "worry", arms: "down", lookX: 0 }} />
  <Person p={[3.1, 0, -0.9]} h={4.2} look={woman} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.5 }} />
  {t < 9.6 ? <B k={pop(t, 6.4)} frame="#3a6ea8" lines={[{ t: "THURSDAY EVENING", s: 104, c: "#a8c4e8" }, { t: "WILLIE SETH CRAIN JR.", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 9.6 && t < 11.4 ? <B k={pop(t, 9.7)} frame="#e0483e" lines={[{ t: "PRONOUNCED DEAD", s: 108, c: "#ff9a8a" }, { t: "6:12 P.M. EASTERN", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 11.4 ? <B k={pop(t, 11.5)} frame="#8a93a8" lines={[{ t: "LETHAL INJECTION", s: 108, c: "#c8cfd8" }, { t: "FLORIDA STATE PRISON", s: 88, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(13.75, 19.99)} impacts={[[13.85, 0.07], [17.9, 0.08]]} /><Lights warm="#e8eef7" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Wall /><Candles t={t} />
  <Person p={[-2.9, 0, -0.9]} h={4.4} look={mourner} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4 }} />
  <Person p={[2.9, 0, -0.9]} h={4.3} look={elder} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.4 }} />
  {t < 17.85 ? <B k={pop(t, 13.85)} frame="#3a6ea8" lines={[{ t: "CONDEMNED FOR 1998", s: 100, c: "#a8c4e8" }, { t: "KIDNAPPING + MURDER", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 17.85 ? <B k={pop(t, 17.95)} frame="#e0483e" lines={[{ t: "GIRL, AGE 7", s: 140, c: "#ff9a8a" }, { t: "BODY NEVER FOUND", s: 104, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(19.99, 28.03)} impacts={[[20.05, 0.08], [21.8, 0.1], [25.6, 0.09]]} /><Lights warm="#fff0d8" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Wall /><Candles t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={woman} f={f} pose={{ mood: "shock", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={mourner} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4 }} />
  {t < 21.7 ? <B k={pop(t, 20.05)} frame="#c9a227" lines={[{ t: "HERE IS THE PAYOFF", s: 96, c: "#ffd36a" }, { t: "22 IN ONE YEAR", s: 124, c: "#f5f7fa" }]} /> : null}
  {t >= 21.7 && t < 25.55 ? <B k={pop(t, 21.8)} frame="#e0483e" lines={[{ t: "22ND EXECUTION", s: 124, c: "#ff9a8a" }, { t: "STATE RECORD", s: 124, c: "#f5f7fa" }]} /> : null}
  {t >= 25.55 ? <B k={pop(t, 25.65)} frame="#c9a227" lines={[{ t: "50TH UNDER", s: 124, c: "#ffd36a" }, { t: "GOV. RON DESANTIS", s: 100, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(28.03, 33.35)} impacts={[[28.1, 0.08], [30.85, 0.1]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={58} d={48} /><Wall /><Candles t={t} />
  <Person p={[0, 0, -1.4]} h={4.5} look={official} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0 }} />
  <Person p={[-3.1, 0, -0.9]} h={4.2} look={woman} f={f} pose={{ mood: "gulp", arms: "down", lookX: 0.5 }} />
  {t < 30.8 ? <B k={pop(t, 28.1)} frame="#3a6ea8" lines={[{ t: "FLORIDA ALONE:", s: 124, c: "#a8c4e8" }, { t: "MORE THAN HALF", s: 124, c: "#f5f7fa" }]} /> : null}
  {t >= 30.8 ? <B k={pop(t, 30.9)} frame="#e0483e" lines={[{ t: "42 IN THE U.S.", s: 140, c: "#ff9a8a" }, { t: "THIS YEAR", s: 124, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(33.35, 43.12)} impacts={[[33.45, 0.07], [36.5, 0.08], [41.55, 0.07]]} /><Lights warm="#e8eef7" />
  <Floor kind="tile" a="#1c222e" b="#161c26" unit={2.6} w={60} d={52} /><Wall /><Candles t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={elder} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={woman} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.4 }} />
  {t < 36.45 ? <B k={pop(t, 33.45)} frame="#8a93a8" lines={[{ t: "LAST WORDS:", s: 124, c: "#c8cfd8" }, { t: "MAINTAINED INNOCENCE", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 36.45 && t < 41.5 ? <B k={pop(t, 36.55)} frame="#3a6ea8" lines={[{ t: "ONLY THE 3RD", s: 140, c: "#a8c4e8" }, { t: "IN HIS 80s SINCE 1976", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 41.5 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 41.6), pop(t, 41.6), 1]}><Sign p={[0, 0, 0]} s={[9.0, 1.8]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={130} frame="#7a4a8c" /></group> : null}
</>);
const CUTS = [0, 6.32, 13.75, 19.99, 28.03, 33.35, 43.12];
export const FbV112: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0d1626">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0d1626" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#101a2c">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#140f1c" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0d1626">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#111426" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(160,200,240,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
