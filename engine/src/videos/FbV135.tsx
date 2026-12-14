// FB REEL #135 - "Putin IN. Zelensky OUT. Trump's G20" FB 12:00 premake 15 Dec 2026. CNN + The Times + USA Today: Putin by video, Lavrov in room, Zelensky not invited, South Africa blocked. Hook-first, payoff middle. 865 frames 28.75s. CUTS=[0,4.14,8.86,12.4,16.3,20.8,28.75]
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

const host: Look = { skin: "#e8a878", body: "#1a2340", outfit: "shirt", shirt: "#24365e", hair: "short", hairColor: "#e8c46a", shoe: "#0c0c12" };
const guest: Look = { skin: "#e8b88a", body: "#26262e", outfit: "shirt", shirt: "#3a3a46", hair: "short", hairColor: "#9a9aa2", shoe: "#0c0c12" };
const outside: Look = { skin: "#d9a06a", body: "#33402a", outfit: "shirt", shirt: "#46543a", hair: "short", hairColor: "#2a1c12", shoe: "#14181f" };
const leader: Look = { skin: "#8a5a34", body: "#1e3a2e", outfit: "shirt", shirt: "#2e5a44", hair: "short", hairColor: "#14100c", shoe: "#0c0c12" };

// Summit hall: paneled wall, columns, video screen, long table, flag poles. Generic toon stand-ins, no logos.
const Hall = () => (<>
  <Box p={[0, 4.2, -11.6]} s={[32, 8.4, 0.6]} color="#24365e" line={1} />
  {[-12, -8, -4, 4, 8, 12].map((x) => <group key={x}>
    <Cyl p={[x, 4.2, -10.9]} rt={0.42} h={8.4} color="#d8c9a0" line={1} />
    <Box p={[x, 8.5, -10.9]} s={[1.2, 0.4, 0.7]} color="#c9a227" line={1} />
  </group>)}
  <Box p={[0, 5.9, -10.8]} s={[6.6, 3.7, 0.25]} color="#0c1424" line={1} />
  <Box p={[0, 5.9, -10.6]} s={[6.0, 3.1, 0.08]} color="#2e6ea8" line={0} />
  <Ball p={[0, 6.4, -10.4]} r={0.75} color="#e8b88a" />
  <Box p={[0, 5.0, -10.4]} s={[1.9, 1.2, 0.1]} color="#26262e" line={0} />
  {[-6.8, 6.8].map((x) => <group key={x}>
    <Cyl p={[x, 4.4, -9.6]} rt={0.07} h={8.8} color="#c9a227" line={1} />
    <Box p={[x + (x < 0 ? 1.0 : -1.0), 7.7, -9.6]} s={[2.0, 1.15, 0.08]} color={x < 0 ? "#b03030" : "#2e5aa8"} line={1} />
    <Glow p={[x, 9.0, -9.3]} r={1.4} color="#fff2c4" o={0.65} />
  </group>)}
  <Box p={[0, 1.05, -5.2]} s={[13.5, 0.35, 2.2]} color="#6e4a26" line={1} />
  <Box p={[0, 0.5, -5.2]} s={[12.5, 0.8, 1.6]} color="#54371c" line={1} />
  {[-4.5, -1.5, 1.5, 4.5].map((x) => <group key={x}>
    <Box p={[x, 1.35, -5.0]} s={[0.9, 0.08, 0.65]} color="#f5f7fa" line={0} />
    <Cyl p={[x + 0.65, 1.6, -5.3]} rt={0.05} h={0.75} color="#14181f" line={0} />
  </group>)}
</>);
const Carpet = () => <Floor kind="tile" a="#5e2430" b="#4c1c26" unit={2.6} w={58} d={48} />;
const EmptyChair = ({ p }: { p: V3 }) => (<group position={p}>
  <Box p={[0, 2.4, -0.35]} s={[1.5, 2.6, 0.22]} color="#24365e" line={1} />
  <Box p={[0, 1.15, 0.15]} s={[1.6, 0.25, 1.2]} color="#33477a" line={1} />
  {[-0.65, 0.65].map((x) => <Cyl key={x} p={[x, 0.5, 0.55]} rt={0.07} h={1.0} color="#8a93a8" line={1} />)}
</group>);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 4.14)} impacts={[[1.01, 0.1]]} /><Lights warm="#ffe9c4" />
  <Carpet /><Hall />
  <Person p={[-2.2, 0, -0.9]} h={4.8} look={host} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.4 }} />
  <Person p={[2.2, 0, -1.2]} h={4.5} look={outside} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  {t < 2.18 ? <B k={1} frame="#e0483e" lines={[{ t: "PUTIN IN", s: 112, c: "#ffd36a" }, { t: "ZELENSKY OUT", s: 92, c: "#ff6a4a" }, { t: "TRUMP'S G20", s: 78, c: "#f5f7fa" }]} /> : null}
  {t >= 2.18 ? <B k={pop(t, 2.18)} frame="#ffd36a" lines={[{ t: "TRUMP'S G20", s: 96, c: "#ffd36a" }, { t: "MIAMI", s: 96, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(4.14, 8.86)} impacts={[[5.44, 0.09]]} /><Lights warm="#e8eef7" />
  <Carpet /><Hall />
  <Person p={[-2.3, 0, -1.0]} h={4.6} look={host} f={f} pose={{ mood: "smile", arms: "point", armK: 0.9, lookX: 0.4 }} />
  <Person p={[2.2, 0, -1.0]} h={4.6} look={guest} f={f} pose={{ mood: "smile", arms: "chest", lookX: -0.3 }} />
  {t < 6.43 ? <B k={pop(t, 4.22)} frame="#6ab8e8" lines={[{ t: "PUTIN", s: 110, c: "#f5f7fa" }, { t: "BY VIDEO", s: 92, c: "#a8d8f5" }]} /> : null}
  {t >= 6.43 ? <B k={pop(t, 6.43)} frame="#ffd36a" lines={[{ t: "LAVROV", s: 104, c: "#ffd36a" }, { t: "IN THE ROOM", s: 80, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(8.86, 12.4)} impacts={[[11.06, 0.1]]} /><Lights warm="#e8eef7" />
  <Carpet /><Hall />
  <EmptyChair p={[1.8, 0, -2.2]} />
  <Person p={[-2.2, 0, -0.9]} h={4.7} look={outside} f={f} pose={{ mood: "nerv", arms: "down", lookX: 0.4 }} />
  {t < 10.76 ? <B k={pop(t, 8.94)} frame="#6ab8e8" lines={[{ t: "UKRAINE'S", s: 82, c: "#f5f7fa" }, { t: "ZELENSKY", s: 104, c: "#a8d8f5" }]} /> : null}
  {t >= 10.76 ? <B k={pop(t, 10.76)} frame="#e0483e" lines={[{ t: "NO INVITATION", s: 82, c: "#ff6a4a" }, { t: "AT ALL", s: 104, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(12.4, 16.3)} impacts={[[15.75, 0.1]]} /><Lights warm="#ffe9c4" />
  <Carpet /><Hall />
  <Person p={[0, 0, -1.0]} h={4.9} look={host} f={f} pose={{ mood: "grin", arms: "point", armK: 0.95, lookX: 0 }} />
  <Person p={[-3.0, 0, -1.5]} h={4.4} look={guest} f={f} pose={{ mood: "smile", arms: "chest", lookX: 0.4 }} />
  <Person p={[3.0, 0, -1.5]} h={4.4} look={outside} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  {t < 14.88 ? <B k={pop(t, 12.48)} frame="#ffd36a" lines={[{ t: "RUSSIA:", s: 92, c: "#f5f7fa" }, { t: "G20 MEMBER", s: 92, c: "#ffd36a" }]} /> : null}
  {t >= 14.88 ? <B k={pop(t, 14.88)} frame="#e0483e" lines={[{ t: "ZELENSKY:", s: 88, c: "#f5f7fa" }, { t: "NOT A MEMBER", s: 80, c: "#ff6a4a" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(16.3, 20.8)} impacts={[[19.8, 0.1]]} /><Lights warm="#ffe9c4" />
  <Carpet /><Hall />
  <EmptyChair p={[2.4, 0, -2.4]} />
  <Person p={[-2.2, 0, -0.9]} h={4.7} look={leader} f={f} pose={{ mood: "nerv", arms: "point", armK: 0.85, lookX: 0.4 }} />
  {t < 19.2 ? <B k={pop(t, 16.38)} frame="#2e9a5a" lines={[{ t: "SOUTH AFRICA", s: 82, c: "#f5f7fa" }, { t: "FOUNDING MEMBER", s: 66, c: "#8ae0b0" }, { t: "LAST YEAR'S HOST", s: 62, c: "#ffd36a" }]} /> : null}
  {t >= 19.2 ? <B k={pop(t, 19.2)} frame="#e0483e" lines={[{ t: "ALSO", s: 84, c: "#f5f7fa" }, { t: "BLOCKED", s: 118, c: "#ff6a4a" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(20.8, 28.75)} impacts={[[24.89, 0.09]]} /><Lights warm="#e8eef7" />
  <Carpet /><Hall />
  <Stars p={[0, 13.5, -12]} s={[26, 6]} t={t} />
  <Person p={[-2.8, 0, -1.1]} h={4.6} look={host} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
  <Person p={[0, 0, -1.4]} h={4.6} look={woman} f={f} pose={{ mood: "nerv", arms: "point", armK: 0.85, lookX: 0 }} />
  <Person p={[2.8, 0, -1.1]} h={4.6} look={outside} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.3 }} />
  {t < 23.17 ? <B k={pop(t, 20.88)} frame="#6ab8e8" lines={[{ t: "PUTIN ON SCREEN", s: 72, c: "#a8d8f5" }, { t: "SUMMIT OPEN", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 23.17 && t < 24.89 ? <B k={pop(t, 23.17)} frame="#e0483e" lines={[{ t: "ZELENSKY", s: 100, c: "#f5f7fa" }, { t: "OUTSIDE", s: 100, c: "#ff6a4a" }]} /> : null}
  {t >= 24.89 && t < 26.33 ? <B k={pop(t, 24.89)} frame="#ffd36a" lines={[{ t: "LEADERS ARGUING", s: 70, c: "#f5f7fa" }, { t: "THE GUEST LIST", s: 76, c: "#ffd36a" }]} /> : null}
  {t >= 26.33 ? <B k={pop(t, 26.33)} frame="#e0483e" lines={[{ t: "FAIR RULES?", s: 92, c: "#f5f7fa" }, { t: "OR A SNUB?", s: 92, c: "#ff6a4a" }]} /> : null}
  {t >= 27.9 ? <group position={[0, 6.4, -5.2]} scale={[pop(t, 27.9), pop(t, 27.9), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 4.14, 8.86, 12.4, 16.3, 20.8, 28.75];
export const FbV135: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1a2444">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#16203c" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1a2444">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1a2444">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#16203c">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#121a34">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,110,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
