// TDN #92 — "8 of 10 Shots. Ochoa Charged With Murder"
// SHORT 16:00 batch 17 Dec 2026. YouTube + Instagram. Sober legal-process framing: alleged/charged, presumed innocent, no reenactment.
// USA Today + CNN + AP + WSJ Dec 15-16 2026. 720x1280 30fps, 1931 frames.
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor } from "../style/props";
import { Cam, Key } from "../style/extra";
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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.32) contrast(1.07) brightness(1.02)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
      <ThreeCanvas width={720} height={1280} camera={{ fov: 60, position: [0, 2, 8], near: 0.1, far: 200 }} gl={{ antialias: true }}>
        <color attach="background" args={[bg]} />{children({ t, f })}
      </ThreeCanvas>
      {!first && trans === "flash" ? <AbsoluteFill style={{ background: "#fff", opacity: 1 - clamp(f / 7) }} /> : null}
    </AbsoluteFill>
  );
};
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#120a1a", frame = "#e23b3b" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#eaf7ff"; c.font = `900 ${s}px Inter, Arial`; const tw = c.measureText(l.t).width; const fs = tw > W - 56 ? Math.floor(s * (W - 56) / tw) : s; c.font = `900 ${fs}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ t, at, until, frame, lines }: { t: number; at: number; until: number; frame: string; lines: { t: string; s?: number; c?: string }[] }) => {
  const k = at <= 0 ? 1 : seg(t, at, at + 0.55, Easing.out(Easing.back(1.7)));
  return k > 0.02 && t < until ? <group position={[0, 12.4, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} frame={frame} lines={lines} /></group> : null;
};
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.9, 11.4], look: [0, 5.0, -6], fov: 60 }, { t: b, pos: [0, 4.7, 10.3], look: [0, 5.0, -6], fov: 58 }];


const agent: Look = { skin: "#c98a5a", body: "#2e4a34", outfit: "shirt", shirt: "#2e4a34", hair: "short", hairColor: "#1a1208", shoe: "#222222" };
const prosecutor: Look = { skin: "#e8b88a", body: "#2a2a3e", outfit: "blazer", shirt: "#f2f2f2", hair: "bob", hairColor: "#3a2a18", shoe: "#111111" };
const nurse: Look = { skin: "#f0c8a0", body: "#1e7a7a", outfit: "shirt", shirt: "#1e7a7a", hair: "short", hairColor: "#4a3418", shoe: "#ffffff" };
const resident: Look = { skin: "#d9a878", body: "#5a3a6a", outfit: "shirt", shirt: "#5a3a6a", hair: "bob", hairColor: "#1b1b2a", shoe: "#ffffff" };
const judge: Look = { skin: "#e8b88a", body: "#14141c", outfit: "blazer", shirt: "#ffffff", hair: "grey", hairColor: "#c8c8c8", shoe: "#111111" };

// Sober courthouse set: columns, bench, seal disc, muted blue-grey. No reenactment, no weapons.
const Set = ({ t, sign = "MINNEAPOLIS", signFg = "#cfe0f2" }: { t: number; sign?: string; signFg?: string }) => (<>
  <Lights warm="#e8ecf4" />
  <Box p={[0, 7.5, -15]} s={[34, 15, 0.4]} color="#141c2c" line={0} />
  {[-9.5, -6.2, 6.2, 9.5].map((x) => <group key={x}>
    <Cyl p={[x, 6.2, -13.8]} rt={0.85} h={12.4} color="#8a97ad" line={1} />
    <Box p={[x, 12.6, -13.8]} s={[2.1, 0.5, 2.1]} color="#aab6c8" line={1} />
    <Box p={[x, 0.25, -13.8]} s={[2.1, 0.5, 2.1]} color="#aab6c8" line={1} />
  </group>)}
  <Box p={[0, 2.0, -12.6]} s={[24, 4.0, 1.2]} color="#1c2740" line={1} />
  <Cyl p={[0, 10.9, -14.4]} rt={1.15} h={0.18} color="#c8a83a" line={1} />
  {Array.from({ length: 24 }, (_, i) => {
    const x = -10.5 + (i % 12) * 1.9, y = 1.3 + Math.floor(i / 12) * 1.5 + Math.abs(Math.sin(t * 1.6 + i * 1.7)) * 0.07;
    return <Ball key={i} p={[x, y, -11.8]} r={0.3} color={["#2a3a5a", "#3a4a6a", "#c8d2e2", "#5a6a84"][i % 4]} />;
  })}
  <Sign p={[0, 9.1, -13.6]} s={[7.6, 1.0]} text={sign} bg="#141c2c" fg={signFg} size={130} frame="#5a6a84" />
  <Floor kind="tile" a="#26324e" b="#1c2740" unit={2.4} w={60} d={48} />
  <Box p={[0, 0.06, -3.2]} s={[15, 0.1, 0.22]} color="#c8a83a" line={0} />
</>);
const Bench = ({ x = 0 }: { x?: number }) => (<group position={[x, 0, -6.2]}>
  <Box p={[0, 1.7, 0]} s={[6.4, 3.4, 1.4]} color="#4a3418" line={1} />
  <Box p={[0, 3.5, 0]} s={[7.0, 0.24, 1.7]} color="#6a4a22" line={1} />
</group>);
const Paper = ({ t, x = 3.9, label = "CHARGES" }: { t: number; x?: number; label?: string }) => (
  <group position={[x, 3.6 + Math.sin(t * 1.8) * 0.1, -5.2]} rotation={[0, -0.18, Math.sin(t * 1.5) * 0.04]}>
    <Box p={[0, 0, 0]} s={[2.9, 3.9, 0.14]} color="#f4f0e2" line={1} />
    <Box p={[0, 1.5, 0.1]} s={[2.9, 0.75, 0.05]} color="#8a1a1a" line={0} />
    {Array.from({ length: 6 }, (_, i) => <Box key={i} p={[0, 0.85 - i * 0.42, 0.1]} s={[2.2 - (i % 3) * 0.4, 0.16, 0.05]} color="#8a94a6" line={0} />)}
  </group>
);
const Candle = ({ x }: { x: number }) => (<group position={[x, 0, -4.4]}>
  <Cyl p={[0, 0.55, 0]} rt={0.22} h={1.1} color="#f2ead8" line={1} />
  <Ball p={[0, 1.3, 0]} r={0.16} color="#ffb84a" />
  <Ball p={[-0.55, 0.22, 0.3]} r={0.3} color="#c85a7a" />
  <Ball p={[0.55, 0.22, 0.3]} r={0.3} color="#e8e2f2" />
</group>);
const Scales = ({ t }: { t: number }) => {
  const tilt = Math.sin(t * 0.9) * 0.06;
  return (<group position={[0, 0, -6.0]}>
    <Cyl p={[0, 3.1, 0]} rt={0.14} h={6.2} color="#c8a83a" line={1} />
    <group position={[0, 6.1, 0]} rotation={[0, 0, tilt]}>
      <Box p={[0, 0, 0]} s={[6.4, 0.18, 0.18]} color="#c8a83a" line={1} />
      {[-3.0, 3.0].map((x) => <group key={x}>
        <Cyl p={[x, -0.8, 0]} rt={0.05} h={1.6} color="#c8a83a" line={0} />
        <Cyl p={[x, -1.75, 0]} rt={1.05} h={0.22} color="#a8882e" line={1} />
      </group>)}
    </group>
    <Box p={[0, 0.25, 0]} s={[2.2, 0.5, 1.2]} color="#8a6a22" line={1} />
  </group>);
};

const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 7.61)} /><Set t={t} /><Paper t={t} x={4.1} />
  <Person p={[-2.2, 0, -4.6]} h={5.6} look={agent} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4 }} />
  <Person p={[2.6, 0, -6.2]} h={5.2} look={prosecutor} f={f} pose={{ mood: "deadpan", arms: "point", lookX: -0.6 }} />
  <B t={t} at={0} until={3.4} frame="#c8a83a" lines={[{ t: "8 OF 10 SHOTS.", s: 118, c: "#ffd36a" }, { t: "OCHOA CHARGED WITH MURDER", s: 62, c: "#ffffff" }]} />
  <B t={t} at={3.5} until={7.54} frame="#5a7aa8" lines={[{ t: "FIRST SUCH CHARGE", s: 80, c: "#ffffff" }, { t: "11 MONTHS LATER", s: 92, c: "#8ac8ff" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(7.61, 18.55)} /><Set t={t} sign="DECEMBER 15" /><Paper t={t} x={-4.2} />
  <Person p={[2.4, 0, -4.6]} h={5.6} look={agent} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
  <Person p={[-2.4, 0, -5.4]} h={5.3} look={nurse} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
  <Candle x={-2.4} />
  <B t={t} at={7.71} until={12.0} frame="#c8a83a" lines={[{ t: "JESUS OCHOA, 44", s: 88, c: "#ffffff" }, { t: "TWO COUNTS OF MURDER", s: 68, c: "#ffd36a" }]} />
  <B t={t} at={12.1} until={18.48} frame="#1e9a9a" lines={[{ t: "ALEX PRETTI, 37", s: 92, c: "#ffffff" }, { t: "ICU NURSE FOR VETERANS", s: 62, c: "#7ae0d8" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(18.55, 26.76)} /><Set t={t} sign="JANUARY 24" />
  <Person p={[-2.6, 0, -4.8]} h={5.3} look={nurse} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.6 }} />
  <Person p={[2.7, 0, -5.2]} h={5.2} look={resident} f={f} pose={{ mood: "worry", arms: "point", lookX: -0.6 }} />
  <Box p={[2.05, 3.6, -4.6]} s={[0.5, 0.85, 0.1]} color="#14141c" line={1} />
  <Candle x={-4.3} /><Candle x={4.4} />
  <B t={t} at={18.65} until={22.5} frame="#5a7aa8" lines={[{ t: "MINNEAPOLIS", s: 104, c: "#ffffff" }, { t: "OPERATION METRO SURGE", s: 64, c: "#8ac8ff" }]} />
  <B t={t} at={22.6} until={26.69} frame="#c8a83a" lines={[{ t: "RESIDENTS WERE", s: 78, c: "#ffffff" }, { t: "RECORDING AGENTS", s: 80, c: "#ffd36a" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(26.76, 35.13)} /><Set t={t} sign="THE ALLEGATION" /><Paper t={t} x={4.2} />
  <Person p={[-2.5, 0, -4.8]} h={5.3} look={prosecutor} f={f} pose={{ mood: "deadpan", arms: "point", lookX: 0.6 }} />
  <Person p={[2.4, 0, -5.6]} h={5.6} look={agent} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.6 }} />
  <B t={t} at={26.86} until={31.0} frame="#8a1a1a" lines={[{ t: "PROSECUTORS ALLEGE:", s: 70, c: "#ffffff" }, { t: "8 OF THE 10 SHOTS", s: 84, c: "#ff9a9a" }]} />
  <B t={t} at={31.1} until={35.06} frame="#c8a83a" lines={[{ t: "MAXIMUM 40 YEARS", s: 84, c: "#ffd36a" }, { t: "ON EACH COUNT", s: 80, c: "#ffffff" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(35.13, 43.27)} /><Set t={t} sign="NATIONWIDE WARRANT" /><Bench />
  <Person p={[0, 3.6, -6.6]} h={4.6} look={judge} f={f} pose={{ mood: "deadpan", arms: "point" }} />
  <Person p={[-3.4, 0, -4.4]} h={5.3} look={prosecutor} f={f} pose={{ mood: "deadpan", arms: "up", lookX: 0.6 }} />
  <Paper t={t} x={4.2} />
  <B t={t} at={35.23} until={39.0} frame="#c8a83a" lines={[{ t: "A JUDGE ISSUED A", s: 74, c: "#ffffff" }, { t: "NATIONWIDE WARRANT", s: 80, c: "#ffd36a" }]} />
  <B t={t} at={39.1} until={43.2} frame="#5a7aa8" lines={[{ t: "BELIEVED IN TEXAS", s: 82, c: "#ffffff" }, { t: "NO UPDATE ON DEC 16", s: 70, c: "#8ac8ff" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(43.27, 49.2)} /><Set t={t} sign="THE DEFENSE" />
  <Person p={[-2.5, 0, -4.8]} h={5.6} look={agent} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.6 }} />
  <Person p={[2.7, 0, -5.2]} h={5.3} look={prosecutor} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.6 }} />
  <B t={t} at={43.37} until={46.1} frame="#2e7a4a" lines={[{ t: "THE UNION SAYS IT WILL", s: 64, c: "#ffffff" }, { t: "DEFEND HIM", s: 104, c: "#7ae0a8" }]} />
  <B t={t} at={46.2} until={49.13} frame="#5a7aa8" lines={[{ t: "DOJ INVESTIGATION", s: 80, c: "#ffffff" }, { t: "CONTINUES", s: 96, c: "#8ac8ff" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(49.2, 54.38)} /><Set t={t} sign="STATE COURT" /><Scales t={t} />
  <Person p={[-3.6, 0, -4.4]} h={5.3} look={prosecutor} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.6 }} />
  <Person p={[3.6, 0, -4.4]} h={5.6} look={agent} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.6 }} />
  <B t={t} at={49.3} until={51.6} frame="#c8a83a" lines={[{ t: "CHARGES,", s: 110, c: "#ffffff" }, { t: "NOT A CONVICTION", s: 80, c: "#ffd36a" }]} />
  <B t={t} at={51.7} until={54.31} frame="#5a7aa8" lines={[{ t: "PRESUMED INNOCENT", s: 82, c: "#ffffff" }, { t: "UNTIL PROVEN OTHERWISE", s: 62, c: "#8ac8ff" }]} />
</>);
const S8 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 62.9, 63.35, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(54.38, 64.36)} /><Set t={t} /><Scales t={t} />
    <Person p={[-3.6, 0, -4.4]} h={5.3} look={nurse} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.6 }} />
    <Person p={[3.6, 0, -4.4]} h={5.6} look={agent} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.6 }} />
    <Candle x={-3.6} />
    <B t={t} at={54.48} until={58.4} frame="#5a7aa8" lines={[{ t: "11 MONTHS LATER,", s: 82, c: "#ffffff" }, { t: "A COURT WILL DECIDE", s: 72, c: "#8ac8ff" }]} />
    <B t={t} at={58.5} until={62.8} frame="#c8a83a" lines={[{ t: "ACCOUNTABILITY AT LAST?", s: 64, c: "#ffd36a" }, { t: "OR PUNISHED FOR SECONDS?", s: 60, c: "#ffffff" }]} />
    {brandK > 0.02 ? <group position={[0, 8.6, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#141c2c" fg="#ffd36a" size={130} frame="#c8a83a" /></group> : null}
  </>);
};
const CUTS = [0, 7.61, 18.55, 26.76, 35.13, 43.27, 49.2, 54.38, 64.36];
export const TdnV92: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#141c2c">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#141c2c" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#141c2c">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#141c2c" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#141c2c">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#141c2c" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#141c2c">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#141c2c" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(120,150,200,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
