// FB REEL #137 - "46 Points - Wembanyama Erases 24" FB 22:00 premake 15 Dec 2026. TSN/AP + Sky Sports 14 Dec: 46/15/8/3/3, 24-point comeback, OT 111-106 Clippers, 20th-fastest to 5,000, layup 1:25 first lead 96-95. Hook-first, payoff middle. 898 frames 29.86s. CUTS=[0,6.24,9.04,14.25,18.21,23.51,29.86]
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

const suit: Look = { skin: "#e8b88a", body: "#1a2340", outfit: "shirt", shirt: "#33477a", hair: "short", hairColor: "#2a2a2a", shoe: "#0c0c12" };
const man: Look = { skin: "#c98f5f", body: "#3a3a46", outfit: "shirt", shirt: "#4c4c5c", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const woman: Look = { skin: "#d9a06a", body: "#63304a", outfit: "shirt", shirt: "#7a3a58", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const player: Look = { skin: "#b97f4e", body: "#7a2a1e", outfit: "shirt", shirt: "#93392a", hair: "short", hairColor: "#14100c", shoe: "#e8e2d2" };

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

const star: Look = { skin: "#8a5a34", body: "#e8e2d2", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#14100c", shoe: "#c9a227" };
const legend: Look = { skin: "#e8b88a", body: "#6ab8e8", outfit: "shirt", shirt: "#a8d8f5", hair: "short", hairColor: "#2a1c12", shoe: "#0c0c12" };
const mate: Look = { skin: "#e8b88a", body: "#24406e", outfit: "shirt", shirt: "#2e5aa8", hair: "short", hairColor: "#2a2a2a", shoe: "#f5f7fa" };



// FB REEL #140 - "Iran Says 8, US Says Zero" FB 18:00 premake 16 Dec 2026. Sober claim-vs-denial.
// Verified: Nakilat/Reuters+Al Jazeera 14-15 Dec Al Kharsaah hit by unidentified object, crew unhurt;
// Iran IRGC claim 8 tankers mine strikes (unverified); CENTCOM denies mine hits in official lanes.
// Hook-first, payoff middle (claim vs denial). 839 frames 27.98s. CUTS=[0,5.61,13.39,17.19,21.62,27.98]
const reporter: Look = { skin: "#d9a06a", body: "#1a2340", outfit: "shirt", shirt: "#33477a", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const captain: Look = { skin: "#c98f5f", body: "#e8e2d2", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#2a2a2a", shoe: "#0c0c12" };
const official: Look = { skin: "#e8b88a", body: "#3a3a46", outfit: "shirt", shirt: "#4c4c5c", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };

// Open sea at dusk: water plane, distant headlands, channel buoys. Generic, no logos/flags.
const Sea = () => (<>
  <Box p={[0, -0.25, -4]} s={[60, 0.5, 44]} color="#14506e" line={0} />
  {[-9, -5, -1, 3, 7].map((x, i) => <Box key={x} p={[x, 0.06, -3.4 - i * 1.5]} s={[3.2, 0.07, 0.22]} color="#7fc4de" line={0} />)}
  <Box p={[-13, 2.2, -13]} s={[12, 4.4, 2]} color="#4a3b2c" line={1} />
  <Box p={[13.5, 1.7, -13]} s={[11, 3.4, 2]} color="#5a4632" line={1} />
  {[-6.5, 6.5].map((x) => <group key={x}>
    <Cyl p={[x, 0.7, -6.5]} rt={0.42} h={1.4} color="#c8402e" line={1} />
    <Glow p={[x, 1.7, -6.5]} r={0.9} color="#ffd36a" o={0.7} />
  </group>)}
</>);
// LNG carrier: hull, white spherical tanks, bridge tower. Bobbing gently.
const Tanker = ({ t, x = 0, z = -7.6, s = 1 }: { t: number; x?: number; z?: number; s?: number }) => (
  <group position={[x, Math.sin(t * 1.1) * 0.09, z]} scale={[s, s, s]}>
    <Box p={[0, 0.85, 0]} s={[11.5, 1.7, 2.6]} color="#7a2a1e" line={1} />
    <Box p={[0, 1.78, 0]} s={[11.5, 0.22, 2.7]} color="#2c3542" line={1} />
    {[-3.6, -1.2, 1.2, 3.6].map((tx) => <Ball key={tx} p={[tx, 3.0, 0]} r={1.25} color="#eef2f5" />)}
    <Box p={[5.1, 3.1, 0]} s={[1.5, 3.2, 2.2]} color="#dfe6ec" line={1} />
    <Box p={[5.1, 4.35, 1.12]} s={[1.3, 0.55, 0.06]} color="#1a2c3e" line={0} />
    <Cyl p={[-5.4, 2.6, 0]} rt={0.09} h={3.4} color="#8a93a8" line={1} />
  </group>
);
const Mine = ({ p }: { p: V3 }) => (<group position={p}>
  <Ball p={[0, 0, 0]} r={0.62} color="#23262e" />
  {[0, 1, 2, 3, 4, 5].map((i) => { const a = i * Math.PI / 3; return <Cyl key={i} p={[Math.cos(a) * 0.72, Math.sin(a) * 0.72, 0]} rt={0.09} h={0.5} color="#3a3f4a" line={1} />; })}
</group>);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 5.61)} impacts={[[3.26, 0.09]]} /><Lights warm="#ffd9a8" />
  <Sea /><Tanker t={t} />
  <Person p={[-2.6, 0, -0.9]} h={4.5} look={reporter} f={f} pose={{ mood: "nerv", arms: "point", armK: 0.8, lookX: 0.4 }} />
  <Person p={[2.6, 0, -0.9]} h={4.5} look={official} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  {t < 3.78 ? <B k={1} frame="#ffd36a" lines={[{ t: "IRAN SAYS 8", s: 104, c: "#ff6a4a" }, { t: "US SAYS ZERO", s: 104, c: "#7fc4de" }, { t: "HORMUZ", s: 76, c: "#f5f7fa" }]} /> : null}
  {t >= 3.78 ? <B k={pop(t, 3.78)} frame="#c8ccd8" lines={[{ t: "WHAT HIT QATAR'S", s: 72, c: "#f5f7fa" }, { t: "GAS SHIP?", s: 104, c: "#ffd36a" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(5.61, 13.39)} impacts={[[8.09, 0.08]]} /><Lights warm="#ffd9a8" />
  <Sea /><Tanker t={t} x={-0.6} s={1.08} />
  <Person p={[2.4, 0, -0.9]} h={4.5} look={captain} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  {t >= 8.09 ? <Glow p={[-4.4, 2.2, -6.2]} r={1.6} color="#ffb36a" o={0.75} /> : null}
  {t < 10.08 ? <B k={pop(t, 5.69)} frame="#ffd36a" lines={[{ t: "AL KHARSAAH HIT", s: 80, c: "#ffd36a" }, { t: "UNIDENTIFIED OBJECT", s: 60, c: "#f5f7fa" }]} /> : null}
  {t >= 10.08 ? <B k={pop(t, 10.08)} frame="#7fc4de" lines={[{ t: "NO CREW INJURED", s: 80, c: "#f5f7fa" }, { t: "NO ONE BLAMED", s: 80, c: "#7fc4de" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(13.39, 17.19)} impacts={[[15.22, 0.09]]} /><Lights warm="#e8eef7" />
  <Sea /><Tanker t={t} x={1.8} z={-8.6} s={0.85} />
  <Mine p={[-3.4, 0.75, -4.6]} /><Mine p={[-1.4, 0.6, -5.6]} /><Mine p={[3.9, 0.7, -4.9]} />
  <Person p={[-2.4, 0, -0.9]} h={4.5} look={reporter} f={f} pose={{ mood: "nerv", arms: "point", armK: 0.8, lookX: 0.4 }} />
  <B k={pop(t, 13.47)} frame="#ff6a4a" lines={[{ t: "IRAN CLAIMS", s: 84, c: "#f5f7fa" }, { t: "8 TANKERS ON MINES", s: 68, c: "#ff6a4a" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(17.19, 21.62)} impacts={[[18.07, 0.09]]} /><Lights warm="#e8eef7" />
  <Sea /><Tanker t={t} x={-1.6} z={-8.4} s={0.9} />
  <Person p={[2.4, 0, -0.9]} h={4.5} look={official} f={f} pose={{ mood: "nerv", arms: "point", armK: 0.8, lookX: -0.4 }} />
  {t < 18.73 ? <B k={pop(t, 17.27)} frame="#7fc4de" lines={[{ t: "US CENTRAL COMMAND", s: 64, c: "#f5f7fa" }, { t: "REJECTS THAT", s: 88, c: "#7fc4de" }]} /> : null}
  {t >= 18.73 ? <B k={pop(t, 18.73)} frame="#7fc4de" lines={[{ t: "NO MINE HITS", s: 92, c: "#7fc4de" }, { t: "IN OFFICIAL LANES", s: 66, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(21.62, 27.98)} impacts={[[24.81, 0.09]]} /><Lights warm="#ffd9a8" />
  <Sea /><Tanker t={t} />
  <Person p={[-2.2, 0, -0.9]} h={4.5} look={reporter} f={f} pose={{ mood: "nerv", arms: "down", lookX: 0.3 }} />
  <Person p={[2.2, 0, -0.9]} h={4.5} look={captain} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.3 }} />
  {t < 24.81 ? <B k={pop(t, 21.7)} frame="#ffd36a" lines={[{ t: "2ND QATARI TANKER", s: 72, c: "#f5f7fa" }, { t: "HIT IN A WEEK", s: 88, c: "#ffd36a" }]} /> : null}
  {t >= 24.81 ? <B k={pop(t, 24.81)} frame="#c8ccd8" lines={[{ t: "EIGHT, OR ZERO?", s: 92, c: "#ffd36a" }, { t: "EVIDENCE STILL MISSING", s: 58, c: "#f5f7fa" }]} /> : null}
  {t >= 26.9 ? <group position={[0, 6.4, -5.2]} scale={[pop(t, 26.9), pop(t, 26.9), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 5.61, 13.39, 17.19, 21.62, 27.98];
export const FbV140: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#2a3448">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#2a3448" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#232c40">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#232c40">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#2a3448">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,110,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
