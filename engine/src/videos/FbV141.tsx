// FB REEL #141 - "310 Passengers - 2 Planes Collide at JFK" FB 22:00 premake 16 Dec 2026. CNN+WSJ+USA Today 15 Dec: El Al 787 pushback tail struck Endeavor/Delta Connection CRJ-900, 310 pax, 3 minor injuries refused treatment, both cancelled, FAA investigating, no official cause. Sober. 856 frames 28.46s. CUTS=[0,5.83,14.72,17.71,23.29,28.46]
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



const crew: Look = { skin: "#e8b88a", body: "#24406e", outfit: "shirt", shirt: "#2e5aa8", hair: "short", hairColor: "#2a2a2a", shoe: "#0c0c12" };
const vest: Look = { skin: "#c98f5f", body: "#c96a1e", outfit: "shirt", shirt: "#e08a2a", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const pax: Look = { skin: "#d9a06a", body: "#63304a", outfit: "shirt", shirt: "#7a3a58", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };

// Night airport ramp: terminal with lit windows, floodlights, painted lines. Generic planes, no logos.
const Ramp = () => (<>
  <Box p={[0, 4.6, -12.4]} s={[34, 9.2, 0.6]} color="#1c2438" line={1} />
  {[-13, -9, -5, -1, 3, 7, 11].map((x) => <group key={x}>
    {[2.2, 4.2, 6.2].map((y) => <Box key={y} p={[x, y, -12.05]} s={[2.8, 1.3, 0.08]} color="#ffd98a" line={0} />)}
  </group>)}
  <Box p={[0, 9.5, -12.4]} s={[34, 0.7, 0.9]} color="#2a3550" line={1} />
  {[-8.5, 8.5].map((x) => <group key={x}>
    <Cyl p={[x, 5.2, -9.8]} rt={0.1} h={10.4} color="#8a93a8" line={1} />
    <Glow p={[x, 10.6, -9.4]} r={2.6} color="#fff2c4" o={0.75} />
  </group>)}
  <Box p={[0, 0.03, -1.4]} s={[18, 0.05, 0.22]} color="#ffd36a" line={0} />
  <Box p={[0, 0.03, -6.4]} s={[18, 0.05, 0.18]} color="#f5f7fa" line={0} />
  {[-5.5, -3.5, 3.5, 5.5].map((x) => <Cyl key={x} p={[x, 0.42, -0.6]} rt={0.07} rb={0.34} h={0.85} color="#e06a1e" line={1} />)}
</>);
const Tarmac = () => <Floor kind="tile" a="#2c3140" b="#232834" unit={2.6} w={58} d={48} />;

// Generic toon jet pointing +x (nose right) or flipped; tail fin at rear.
const Plane = ({ p, s = 1, flip = false, body = "#eef1f6", accent = "#2e5aa8" }: { p: V3; s?: number; flip?: boolean; body?: string; accent?: string }) => (
  <group position={p} scale={[flip ? -s : s, s, s]}>
    <Cyl p={[0, 1.9, 0]} rt={0.95} h={7.6} color={body} rot={[0, 0, Math.PI / 2]} line={1} />
    <Ball p={[3.8, 1.9, 0]} r={0.95} color={body} s={[1.15, 1, 1]} />
    <Box p={[3.55, 2.35, 0.72]} s={[0.9, 0.42, 0.3]} color="#16233c" line={0} />
    {[-2.6, -1.7, -0.8, 0.1, 1.0, 1.9, 2.7].map((x) => <Box key={x} p={[x, 2.25, 0.9]} s={[0.42, 0.34, 0.12]} color="#ffd98a" line={0} />)}
    <Box p={[0, 1.35, 0.92]} s={[7.4, 0.3, 0.1]} color={accent} line={0} />
    <Box p={[-3.55, 3.55, 0]} s={[1.5, 2.3, 0.22]} color={accent} rot={[0, 0, -0.32]} line={1} />
    <Box p={[-3.8, 2.5, 0]} s={[1.3, 0.18, 2.6]} color={accent} line={1} />
    <Box p={[-0.2, 1.05, 0]} s={[2.3, 0.18, 4.6]} color={accent} rot={[0, 0.18, 0]} line={1} />
    <Cyl p={[0.4, 0.62, 1.5]} rt={0.42} h={1.15} color="#c8ccd8" rot={[0, 0, Math.PI / 2]} line={1} />
    <Cyl p={[2.9, 0.45, 0]} rt={0.3} h={0.24} color="#14161c" rot={[Math.PI / 2, 0, 0]} line={0} />
    <Cyl p={[-0.4, 0.45, 0.55]} rt={0.36} h={0.24} color="#14161c" rot={[Math.PI / 2, 0, 0]} line={0} />
    <Cyl p={[-0.4, 0.45, -0.55]} rt={0.36} h={0.24} color="#14161c" rot={[Math.PI / 2, 0, 0]} line={0} />
  </group>
);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 5.83)} impacts={[[2.04, 0.07]]} /><Lights warm="#dfe8f7" />
  <Tarmac /><Ramp />
  <Plane p={[-3.1, 0.15, -4.6]} s={0.92} accent="#2e5aa8" />
  <Plane p={[3.4, 0.15, -6.2]} s={0.72} flip accent="#8c2e3e" />
  <Person p={[-1.2, 0, -1.6]} h={3.4} look={vest} f={f} pose={{ mood: "nerv", arms: "point", armK: 0.8, lookX: 0.4 }} />
  <Person p={[1.6, 0, -1.8]} h={3.4} look={crew} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  {t < 4.42 ? <B k={1} frame="#ffd36a" lines={[{ t: "310 PASSENGERS", s: 104, c: "#ffd36a" }, { t: "2 PLANES COLLIDE", s: 84, c: "#f5f7fa" }, { t: "AT JFK", s: 88, c: "#ff8a6a" }]} /> : null}
  {t >= 4.42 ? <B k={pop(t, 4.42)} frame="#7ac98a" lines={[{ t: "NO ONE SERIOUSLY", s: 76, c: "#f5f7fa" }, { t: "HURT", s: 110, c: "#7ac98a" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => {
  const back = lerp(0, -1.15, seg(t, 10.5, 12.22));
  return (<>
  <Cam t={t} keys={K(5.83, 14.72)} impacts={[[12.22, 0.08]]} /><Lights warm="#dfe8f7" />
  <Tarmac /><Ramp />
  <Plane p={[-2.2 + back, 0.15, -4.4]} s={0.95} accent="#2e5aa8" />
  <Plane p={[3.6, 0.15, -6.4]} s={0.7} flip accent="#8c2e3e" />
  <Box p={[-5.6 + back, 0.5, -3.2]} s={[1.7, 1.0, 1.1]} color="#ffd36a" line={1} />
  <Person p={[0.4, 0, -1.7]} h={3.4} look={vest} f={f} pose={{ mood: "nerv", arms: "point", armK: 0.9, lookX: -0.5 }} />
  {t < 7.12 ? <B k={pop(t, 5.91)} frame="#c8ccd8" lines={[{ t: "JUST AFTER", s: 84, c: "#f5f7fa" }, { t: "MIDNIGHT AT JFK", s: 76, c: "#ffd36a" }]} /> : null}
  {t >= 7.12 && t < 10.7 ? <B k={pop(t, 7.12)} frame="#ffd36a" lines={[{ t: "EL AL 787", s: 104, c: "#ffd36a" }, { t: "BOUND FOR TEL AVIV", s: 62, c: "#f5f7fa" }]} /> : null}
  {t >= 10.7 && t < 11.84 ? <B k={pop(t, 10.7)} frame="#c8ccd8" lines={[{ t: "BEING PUSHED", s: 84, c: "#f5f7fa" }, { t: "BACK", s: 110, c: "#ffd36a" }]} /> : null}
  {t >= 11.84 ? <B k={pop(t, 11.84)} frame="#ff8a6a" lines={[{ t: "TAIL STRUCK", s: 96, c: "#ff8a6a" }, { t: "DELTA CONNECTION TO BUFFALO", s: 46, c: "#f5f7fa" }]} /> : null}
  </>);
};
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(14.72, 17.71)} impacts={[[14.72, 0.07]]} /><Lights warm="#ffe9c4" />
  <Tarmac /><Ramp />
  <Plane p={[-3.3, 0.15, -5.2]} s={0.9} accent="#2e5aa8" />
  <Person p={[-1.4, 0, -1.7]} h={3.5} look={pax} f={f} pose={{ mood: "nerv", arms: "down", lookX: 0.3 }} />
  <Person p={[0.6, 0, -1.6]} h={3.5} look={crew} f={f} pose={{ mood: "nerv", arms: "point", armK: 0.7, lookX: -0.4 }} />
  <Person p={[2.4, 0, -1.9]} h={3.5} look={vest} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.3 }} />
  {t < 16.79 ? <B k={pop(t, 14.8)} frame="#7ac98a" lines={[{ t: "ONLY 3", s: 130, c: "#7ac98a" }, { t: "MINOR INJURIES", s: 80, c: "#f5f7fa" }]} /> : null}
  {t >= 16.79 ? <B k={pop(t, 16.79)} frame="#c8ccd8" lines={[{ t: "REFUSED", s: 96, c: "#f5f7fa" }, { t: "TREATMENT", s: 96, c: "#ffd36a" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => {
  const bx = lerp(-7.5, 1.8, seg(t, 18.99, 21.4));
  return (<>
  <Cam t={t} keys={K(17.71, 23.29)} /><Lights warm="#dfe8f7" />
  <Tarmac /><Ramp />
  <Plane p={[3.8, 0.15, -6.6]} s={0.7} flip accent="#8c2e3e" />
  <group position={[bx, 0, -3.4]}>
    <Box p={[0, 1.45, 0]} s={[5.6, 2.2, 1.9]} color="#e8ecf4" line={1} />
    {[-2.1, -1.1, -0.1, 0.9, 1.9].map((x) => <Box key={x} p={[x, 1.85, 0.98]} s={[0.8, 0.7, 0.08]} color="#ffd98a" line={0} />)}
    <Box p={[0, 0.72, 0.98]} s={[5.6, 0.4, 0.08]} color="#2e5aa8" line={0} />
    <Cyl p={[-1.9, 0.42, 0.95]} rt={0.42} h={0.22} color="#14161c" rot={[Math.PI / 2, 0, 0]} line={0} />
    <Cyl p={[1.9, 0.42, 0.95]} rt={0.42} h={0.22} color="#14161c" rot={[Math.PI / 2, 0, 0]} line={0} />
  </group>
  <Person p={[-2.6, 0, -1.7]} h={3.4} look={pax} f={f} pose={{ mood: "nerv", arms: "down", lookX: 0.4 }} />
  {t < 18.99 ? <B k={pop(t, 17.79)} frame="#ff8a6a" lines={[{ t: "BOTH FLIGHTS", s: 88, c: "#f5f7fa" }, { t: "CANCELLED", s: 104, c: "#ff8a6a" }]} /> : null}
  {t >= 18.99 && t < 21.46 ? <B k={pop(t, 18.99)} frame="#ffd36a" lines={[{ t: "BUSED BACK TO", s: 80, c: "#f5f7fa" }, { t: "THE TERMINAL", s: 84, c: "#ffd36a" }]} /> : null}
  {t >= 21.46 ? <B k={pop(t, 21.46)} frame="#7ac98a" lines={[{ t: "JFK OPERATING", s: 80, c: "#f5f7fa" }, { t: "NORMALLY", s: 96, c: "#7ac98a" }]} /> : null}
  </>);
};
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(23.29, 28.46)} /><Lights warm="#dfe8f7" />
  <Tarmac /><Ramp /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Plane p={[-3.2, 0.15, -5.0]} s={0.9} accent="#2e5aa8" />
  <Plane p={[3.6, 0.15, -6.6]} s={0.68} flip accent="#8c2e3e" />
  <Person p={[0.2, 0, -1.7]} h={3.5} look={crew} f={f} pose={{ mood: "nerv", arms: "point", armK: 0.8, lookX: 0.3 }} />
  {t < 25.2 ? <B k={pop(t, 23.37)} frame="#ffd36a" lines={[{ t: "FAA", s: 140, c: "#ffd36a" }, { t: "NOW INVESTIGATING", s: 68, c: "#f5f7fa" }]} /> : null}
  {t >= 25.2 ? <B k={pop(t, 25.2)} frame="#ff8a6a" lines={[{ t: "HOW DO TWO JETS", s: 72, c: "#f5f7fa" }, { t: "COLLIDE ON THE GROUND?", s: 60, c: "#ff8a6a" }]} /> : null}
  {t >= 27.5 ? <group position={[0, 6.2, -5.2]} scale={[pop(t, 27.5), pop(t, 27.5), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 5.83, 14.72, 17.71, 23.29, 28.46];
export const FbV141: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#10162a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0e1424" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#10162a">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0e1424">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#10162a">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(140,170,255,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
