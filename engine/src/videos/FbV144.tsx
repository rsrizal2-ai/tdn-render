// FB REEL #144 - "Bus Smashed, 3 Assists, Red Card - Cancelo's Wild Night" FB 18:00 premake 17 Dec 2026. SI/Yardbarker-Goal/LiveScore, rechecked 17 Dec: Zaragoza 0-3 Barcelona 15 Dec, bus windows smashed before kickoff, nobody hurt, three headers all assisted by Cancelo, straight red 66' (reason reportedly, sources differ), Flick said he apologised. Bus throwers not claimed. Generic toon stand-ins, no logos. 929 frames 30.97s.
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

const cancelo: Look = { skin: "#d9a06a", body: "#7a1230", outfit: "shirt", shirt: "#a31e46", hair: "short", hairColor: "#1c120c", shoe: "#ffd36a" };
const mate: Look = { skin: "#8a5a34", body: "#1c2e6e", outfit: "shirt", shirt: "#24409a", hair: "short", hairColor: "#14100c", shoe: "#f5f7fa" };
const ref: Look = { skin: "#e8b88a", body: "#1c1c22", outfit: "shirt", shirt: "#2a2a34", hair: "short", hairColor: "#2a2a2a", shoe: "#0c0c12" };
const coach: Look = { skin: "#e8b88a", body: "#24304a", outfit: "shirt", shirt: "#33477a", hair: "short", hairColor: "#6a6a72", shoe: "#0c0c12" };

const Street = () => <Floor kind="tile" a="#2c3140" b="#232834" unit={2.6} w={58} d={48} />;
const Pitch = () => <Floor kind="tile" a="#1e7a3a" b="#196632" unit={2.6} w={58} d={48} />;
const Stands = () => (<>
  <Box p={[0, 3.2, -11.6]} s={[32, 6.4, 0.6]} color="#20243a" line={1} />
  {[-12, -8, -4, 0, 4, 8, 12].map((x, i) => <group key={x}>
    {[1.6, 3.0, 4.4, 5.8].map((y, j) => <Box key={y} p={[x + (j % 2 ? 0.7 : -0.7), y, -11.2]} s={[2.6, 0.55, 0.08]} color={(i + j) % 3 ? "#3a4266" : "#c8ccd8"} line={0} />)}
  </group>)}
  {[-7.5, 7.5].map((x) => <group key={x}>
    <Cyl p={[x, 4.5, -9.5]} rt={0.09} h={9} color="#8a93a8" line={1} />
    <Glow p={[x, 9.2, -9.2]} r={2.2} color="#fff2c4" o={0.8} />
  </group>)}
  <Box p={[0, 0.03, -2.2]} s={[16, 0.05, 0.18]} color="#f5f7fa" line={0} />
  <Box p={[0, 0.04, -6.2]} s={[9, 0.05, 0.16]} color="#f5f7fa" line={0} />
  {[-4.2, 4.2].map((x) => <Cyl key={x} p={[x, 1.9, -7.4]} rt={0.09} h={3.8} color="#f5f7fa" line={1} />)}
  <Box p={[0, 3.85, -7.4]} s={[8.6, 0.18, 0.18]} color="#f5f7fa" line={1} />
</>);
// Team bus with two smashed windows (generic, no badge or lettering).
const Bus = ({ p }: { p: V3 }) => (<group position={p}>
  <Box p={[0, 2.5, 0]} s={[10.5, 3.6, 2.2]} color="#24409a" line={1} />
  <Box p={[0, 1.35, 1.12]} s={[10.5, 0.7, 0.08]} color="#a31e46" line={0} />
  {[-4.1, -2.5, -0.9, 0.7, 2.3, 3.9].map((x, i) => <group key={x}>
    <Box p={[x, 3.25, 1.12]} s={[1.3, 1.15, 0.08]} color={i === 1 || i === 4 ? "#10141e" : "#9fd8ef"} line={1} />
    {i === 1 || i === 4 ? <><Box p={[x - 0.3, 3.5, 1.2]} s={[0.5, 0.09, 0.05]} color="#d8f2fa" line={0} /><Box p={[x + 0.25, 3.0, 1.2]} s={[0.09, 0.55, 0.05]} color="#d8f2fa" line={0} /><Box p={[x + 0.35, 3.55, 1.2]} s={[0.4, 0.09, 0.05]} color="#d8f2fa" line={0} /></> : null}
  </group>)}
  {[-3.4, 3.4].map((x) => <group key={x}><Ball p={[x, 0.65, 1.0]} r={0.68} color="#14161c" /><Ball p={[x, 0.65, 1.55]} r={0.3} color="#c8ccd8" /></group>)}
  <Box p={[5.0, 1.5, 1.12]} s={[0.45, 0.35, 0.08]} color="#ffd36a" line={0} />
  {[-2.9, -2.1, 1.9, 2.7].map((x) => <Box key={x} p={[x, 0.12, 1.9]} s={[0.42, 0.08, 0.3]} color="#9fd8ef" line={0} />)}
</group>);
const Soccer = ({ p }: { p: V3 }) => (<group position={p}>
  <Ball p={[0, 0, 0]} r={0.5} color="#f5f7fa" />
  <Box p={[0, 0, 0.47]} s={[0.34, 0.34, 0.06]} color="#1c1c22" line={0} />
  <Box p={[-0.35, 0.28, 0.36]} s={[0.2, 0.2, 0.06]} color="#1c1c22" line={0} />
  <Box p={[0.36, -0.26, 0.36]} s={[0.2, 0.2, 0.06]} color="#1c1c22" line={0} />
</group>);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 5.37)} impacts={[[1.05, 0.1]]} /><Lights warm="#ffe9c4" />
  <Street /><Stands />
  <Bus p={[0.6, 0, -5.4]} />
  <Person p={[-2.4, 0, -0.9]} h={5.0} look={cancelo} f={f} pose={{ mood: "nerv", arms: "point", armK: 0.8, lookX: 0.4 }} />
  <Soccer p={[-0.9, 0.5, -0.3]} />
  {t < 3.96 ? <B k={1} frame="#e0483e" lines={[{ t: "BUS SMASHED", s: 100, c: "#ffd36a" }, { t: "3 ASSISTS", s: 100, c: "#f5f7fa" }, { t: "RED CARD", s: 100, c: "#ff6a4a" }]} /> : null}
  {t >= 3.96 ? <B k={pop(t, 3.96)} frame="#e0483e" lines={[{ t: "CANCELO MADE ALL 3", s: 68, c: "#f5f7fa" }, { t: "THEN SENT OFF", s: 92, c: "#ff6a4a" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => {
  const k = seg(t, 7.16, 8.23);
  return (<>
  <Cam t={t} keys={K(5.37, 11.75)} impacts={[[8.23, 0.11]]} /><Lights warm="#dfe8f7" />
  <Street /><Stands />
  <Bus p={[0.4, 0, -5.2]} />
  <Ball p={[lerp(-5.5, -2.1, k), lerp(1.2, 3.25, k) + Math.sin(k * Math.PI) * 1.4, lerp(-0.5, -3.8, k)]} r={0.28} color="#6a6a72" />
  <Person p={[-3.2, 0, -1.0]} h={4.6} look={ref} f={f} pose={{ mood: "nerv", arms: "down", lookX: 0.4 }} />
  <Person p={[3.1, 0, -1.1]} h={4.8} look={cancelo} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  {t < 7.16 ? <B k={pop(t, 5.45)} frame="#c8ccd8" lines={[{ t: "BEFORE KICKOFF", s: 80, c: "#f5f7fa" }, { t: "IN ZARAGOZA", s: 88, c: "#ffd36a" }]} /> : null}
  {t >= 7.16 && t < 10.77 ? <B k={pop(t, 7.16)} frame="#e0483e" lines={[{ t: "BOTTLES + STONES", s: 76, c: "#f5f7fa" }, { t: "WINDOWS SHATTERED", s: 68, c: "#ff6a4a" }]} /> : null}
  {t >= 10.77 ? <B k={pop(t, 10.77)} frame="#7ac98a" lines={[{ t: "POLICE ESCORT", s: 76, c: "#f5f7fa" }, { t: "NOBODY HURT", s: 96, c: "#7ac98a" }]} /> : null}
  </>);
};
const S3 = ({ t, f }: Ctx) => {
  const k = seg(t, 12.75, 14.39);
  const k2 = seg(t, 14.39, 15.97);
  const bx = t < 14.39 ? lerp(-2.6, 1.8, k) : lerp(-2.6, 2.4, k2);
  const by = t < 14.39 ? lerp(0.6, 4.6, k) + Math.sin(k * Math.PI) * 1.3 : lerp(0.6, 4.6, k2) + Math.sin(k2 * Math.PI) * 1.3;
  return (<>
  <Cam t={t} keys={K(11.75, 16.54)} impacts={[[14.39, 0.08]]} /><Lights warm="#ffe9c4" />
  <Pitch /><Stands />
  <Person p={[-2.8, 0, -0.9]} h={5.0} look={cancelo} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.5 }} />
  <Person p={[2.0, 0, -1.6]} h={4.9} look={mate} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.4 }} />
  <Soccer p={[bx, by, -1.2]} />
  {t < 13.31 ? <B k={pop(t, 11.83)} frame="#ffd36a" lines={[{ t: "THEN CANCELO", s: 84, c: "#f5f7fa" }, { t: "CROSSED...", s: 96, c: "#ffd36a" }]} /> : null}
  {t >= 13.31 ? <B k={pop(t, 13.31)} frame="#ffd36a" lines={[{ t: "JESUS, ADEYEMI", s: 80, c: "#f5f7fa" }, { t: "JESUS AGAIN", s: 92, c: "#ffd36a" }]} /> : null}
  </>);
};
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(16.54, 19.93)} impacts={[[18.39, 0.1]]} /><Lights warm="#ffe9c4" />
  <Pitch /><Stands /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[-1.6, 0, -0.9]} h={5.2} look={cancelo} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0.3 }} />
  <Person p={[2.0, 0, -1.3]} h={4.9} look={mate} f={f} pose={{ mood: "laugh", arms: "up", lookX: -0.3 }} />
  <Soccer p={[0.2, 0.5, -0.3]} />
  {t < 18.39 ? <B k={pop(t, 16.62)} frame="#ffd36a" lines={[{ t: "3 HEADERS", s: 104, c: "#f5f7fa" }, { t: "3 ASSISTS", s: 104, c: "#ffd36a" }]} /> : null}
  {t >= 18.39 ? <B k={pop(t, 18.39)} frame="#7ac98a" lines={[{ t: "3-0", s: 150, c: "#7ac98a" }, { t: "BY HALFTIME", s: 80, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(19.93, 26.27)} impacts={[[22.36, 0.11]]} /><Lights warm="#f7dfe0" />
  <Pitch /><Stands />
  <Person p={[-2.2, 0, -0.9]} h={5.0} look={cancelo} f={f} pose={{ mood: "nerv", arms: "point", armK: 0.9, lookX: 0.5 }} />
  <Person p={[1.9, 0, -1.1]} h={4.9} look={ref} f={f} pose={{ mood: "nerv", arms: "up", lookX: -0.5 }} />
  {t >= 21.8 ? <Box p={[2.65, 5.15, -1.0]} s={[0.95, 1.35, 0.1]} color="#e02020" line={1} /> : null}
  {t >= 23.67 ? <group position={[-0.2, 5.6, -2.2]}>
    <Box p={[-0.75, 0, 0]} s={[1.25, 0.85, 0.09]} color="#1c1c22" line={1} />
    <Box p={[0.75, 0, 0]} s={[1.25, 0.85, 0.09]} color="#1c1c22" line={1} />
    <Box p={[-0.75, 0, 0.07]} s={[0.95, 0.58, 0.05]} color="#9fd8ef" line={0} />
    <Box p={[0.75, 0, 0.07]} s={[0.95, 0.58, 0.05]} color="#9fd8ef" line={0} />
    <Box p={[0, 0.18, 0]} s={[0.4, 0.12, 0.09]} color="#1c1c22" line={0} />
  </group> : null}
  <Soccer p={[0.0, 0.5, -0.3]} />
  {t < 21.8 ? <B k={pop(t, 20.01)} frame="#c8ccd8" lines={[{ t: "66TH MINUTE", s: 96, c: "#ffd36a" }, { t: "IT ALL FLIPPED", s: 76, c: "#f5f7fa" }]} /> : null}
  {t >= 21.8 && t < 22.93 ? <B k={pop(t, 21.8)} frame="#e0483e" lines={[{ t: "STRAIGHT", s: 96, c: "#f5f7fa" }, { t: "RED CARD", s: 116, c: "#ff6a4a" }]} /> : null}
  {t >= 22.93 ? <B k={pop(t, 22.93)} frame="#e0483e" lines={[{ t: "REPORTEDLY:", s: 72, c: "#f5f7fa" }, { t: "\"PUT GLASSES ON\"", s: 72, c: "#ff6a4a" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(26.27, 30.97)} impacts={[[28.71, 0.09]]} /><Lights warm="#dfe8f7" />
  <Pitch /><Stands /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[-2.0, 0, -0.9]} h={5.0} look={cancelo} f={f} pose={{ mood: "nerv", arms: "down", lookX: 0.3 }} />
  <Person p={[1.9, 0, -1.2]} h={4.8} look={coach} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.3 }} />
  <Box p={[2.9, 0.75, -0.6]} s={[0.7, 1.0, 0.08]} color="#e02020" line={1} />
  <Soccer p={[0.0, 0.5, -0.3]} />
  {t < 28.71 ? <B k={pop(t, 26.35)} frame="#c8ccd8" lines={[{ t: "FLICK: CANCELO", s: 76, c: "#f5f7fa" }, { t: "APOLOGISED", s: 92, c: "#ffd36a" }]} /> : null}
  {t >= 28.71 ? <B k={pop(t, 28.71)} frame="#e0483e" lines={[{ t: "GENIUS...", s: 96, c: "#f5f7fa" }, { t: "OR CHAOS?", s: 104, c: "#ff6a4a" }]} /> : null}
  {t >= 30.1 ? <group position={[0, 6.4, -5.2]} scale={[pop(t, 30.1), pop(t, 30.1), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 5.37, 11.75, 16.54, 19.93, 26.27, 30.97];
export const FbV144: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#181c30">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#141826" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#10241a">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#10241a">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1e1218" trans="flash">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#181c30">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,110,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
