// TDN #79 — "Life vs 25 Years: Prosecutors Call Mangione Killing Terrorism"
// SHORT 10:00, premake 14 Dec 2026. Reuters/AP/CNN/NY Post 12 Dec 2026.
// Legal-process framing only: no shooting depiction, no graphic detail,
// no glorification; "terrorism" is prosecutors' attributed argument.
// Hook-first, payoff near end. 720x1280 30fps, 2032 frames.
import React from "react";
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#1a1208", frame = "#d9a838" }) => (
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


const judgeL: Look = { skin: "#f0c8a8", body: "#14141c", outfit: "blazer", shirt: "#eef2f5", hair: "grey", hairColor: "#c8c8d0", glasses: true, shoe: "#111111" };
const prosL: Look = { skin: "#c98a5e", body: "#1d2a4a", outfit: "suit", tie: "#c22a2a", shirt: "#eef2f5", hair: "bob", hairColor: "#100a06", shoe: "#111111" };
const defL: Look = { skin: "#f0c8a8", body: "#2a3a2e", outfit: "suit", tie: "#2a7ad8", shirt: "#eef2f5", hair: "short", hairColor: "#2a1a0e", shoe: "#111111" };
const manL: Look = { skin: "#e8b890", body: "#3a3f4a", outfit: "blazer", shirt: "#cfd6e2", hair: "short", hairColor: "#1b1208", shoe: "#111111" };

// Courtroom: wood panels, columns, judge bench, counsel desks, seal.
const Court = ({ t, f, tint = "#3a2412", judge = true }: { t: number; f: number; tint?: string; judge?: boolean }) => (<>
  <Lights warm="#ffe0b8" />
  <Floor kind="plank" a="#6b4420" b="#593716" unit={2.6} w={58} d={48} />
  <Box p={[0, 6.6, -14.5]} s={[34, 13.2, 0.4]} color={tint} line={0} />
  {[-9.5,-6.3,-3.2,3.2,6.3,9.5].map((x) => <Box key={x} p={[x, 6.2, -14.15]} s={[2.3, 10.5, 0.18]} color="#4a2f16" line={0} />)}
  {[-7.9, 7.9].map((x) => <group key={x}><Cyl p={[x, 6.0, -10.5]} rt={0.55} h={12} color="#d8c8a8" line={1} /><Box p={[x, 12.2, -10.5]} s={[1.7, 0.5, 1.7]} color="#c2ac7e" line={1} /><Box p={[x, 0.25, -10.5]} s={[1.7, 0.5, 1.7]} color="#c2ac7e" line={1} /></group>)}
  <Cyl p={[0, 9.6, -13.9]} rt={1.15} h={0.22} color="#d9a838" line={1} rot={[Math.PI/2, 0, 0]} />
  <Cyl p={[0, 9.6, -13.75]} rt={0.82} h={0.22} color="#1d2a4a" line={0} rot={[Math.PI/2, 0, 0]} />
  <Ball p={[0, 9.6, -13.55]} r={0.34} color="#ffd36a" />
  <Box p={[0, 2.9, -8.6]} s={[8.6, 2.4, 1.8]} color="#5a3a1a" line={1} />
  <Box p={[0, 4.25, -8.6]} s={[9.2, 0.35, 2.2]} color="#7a5024" line={1} />
  {[-2.8, 0, 2.8].map((x) => <Box key={x} p={[x, 2.9, -7.62]} s={[1.9, 1.6, 0.14]} color="#3f2810" line={0} />)}
  {judge ? <Person p={[0, 3.35, -9.6]} h={4.0} look={judgeL} f={f} pose={{ mood: "deadpan", arms: "down", lookX: Math.sin(t*0.6)*0.4 }} /> : null}
  {[-3.4, 3.4].map((x) => <group key={x}>
    <Box p={[x, 1.55, -4.2]} s={[4.2, 0.3, 1.7]} color="#7a5024" line={1} />
    <Box p={[x-1.85, 0.75, -4.2]} s={[0.35, 1.5, 1.4]} color="#4a2f16" line={0} />
    <Box p={[x+1.85, 0.75, -4.2]} s={[0.35, 1.5, 1.4]} color="#4a2f16" line={0} />
    <Box p={[x-0.8, 1.82, -4.1]} s={[1.1, 0.14, 0.8]} color="#f2ead8" line={1} rot={[0, 0.18, 0]} />
    <Box p={[x+0.9, 1.86, -4.3]} s={[0.9, 0.22, 0.65]} color="#1d2a4a" line={1} rot={[0, -0.12, 0]} />
  </group>)}
  <Box p={[0, 0.08, -2.2]} s={[7.5, 0.14, 3.4]} color="#5e1f22" line={0} />
</>);
// Balanced scales with LIFE / 25 pans, tilt driven by `lean` (-1..1).
const Scales = ({ t, p, lean = 0, s = 1 }: { t: number; p: V3; lean?: number; s?: number }) => {
  const a = lean * 0.16 + Math.sin(t * 1.4) * 0.02;
  const pan = (side: number, label: string, col: string) => {
    const x = side * 2.5 * Math.cos(a), y = 3.1 - side * 2.5 * Math.sin(a);
    return (<group key={label}>
      {[-0.75, 0.75].map((o) => <Cyl key={o} p={[x + o/2, y - 0.55, 0]} rt={0.045} h={1.35} color="#e8dcc0" line={0} rot={[0, 0, Math.atan2(o, 1.1)]} />)}
      <Cyl p={[x, y - 1.18, 0]} rt={1.0} rb={0.55} h={0.35} color="#d9a838" line={1} />
      <Sign p={[x, y - 0.45, 0.35]} s={[1.9, 0.8]} text={label} bg="#14100a" fg={col} size={130} frame="#d9a838" />
    </group>);
  };
  return (<group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 0.18, 0]} rt={0.95} rb={1.25} h={0.36} color="#7a5024" line={1} />
    <Cyl p={[0, 1.7, 0]} rt={0.14} h={3.1} color="#d9a838" line={1} />
    <Ball p={[0, 3.45, 0]} r={0.3} color="#ffd36a" />
    <group rotation={[0, 0, -a]}><Cyl p={[0, 3.1, 0]} rt={0.1} h={5.6} color="#d9a838" line={1} rot={[0, 0, Math.PI/2]} /></group>
    {pan(-1, "LIFE", "#ff9a9a")}{pan(1, "25 YRS", "#8ae8ff")}
  </group>);
};
const Calendar = ({ p, top, big, col = "#c22a2a" }: { p: V3; top: string; big: string; col?: string }) => (<group position={p}>
  <Box p={[0, 0, -0.12]} s={[2.7, 3.2, 0.2]} color="#f2ead8" line={1} />
  <Sign p={[0, 1.12, 0.05]} s={[2.7, 0.85]} text={top} bg={col} fg="#ffffff" size={88} frame="#14100a" />
  <Sign p={[0, -0.35, 0.05]} s={[2.3, 1.7]} text={big} bg="#f2ead8" fg="#14100a" size={190} frame="#f2ead8" />
  {[-0.85, 0.85].map((x) => <Cyl key={x} p={[x, 1.75, 0]} rt={0.09} h={0.5} color="#8a8a96" line={1} />)}
</group>);
const Paper = ({ p, lines, col = "#c22a2a", rotY = 0 }: { p: V3; lines: string[]; col?: string; rotY?: number }) => (<group position={p} rotation={[0, rotY, 0]}>
  <Box p={[0, 0, -0.1]} s={[2.9, 3.8, 0.16]} color="#f6f0e0" line={1} />
  {lines.map((l, i) => <Sign key={l} p={[0, 1.35 - i * 0.78, 0.05]} s={[2.6, 0.66]} text={l} bg={i === 0 ? col : "#f6f0e0"} fg={i === 0 ? "#ffffff" : "#2a2118"} size={76} frame={i === 0 ? "#14100a" : "#f6f0e0"} />)}
</group>);
const City = ({ t }: { t: number }) => (<>
  <Lights warm="#ffe0b8" />
  <Floor kind="tile" a="#3c4250" b="#323845" unit={2.6} w={58} d={48} />
  <Box p={[0, 6.6, -15]} s={[36, 13.2, 0.4]} color="#2a3348" line={0} />
  {[[-9,9.5,3.2],[-5.8,12,2.6],[-2.6,8,2.8],[0.6,13,2.6],[3.8,9,3.0],[7,11.5,2.6],[10,8.5,3.0]].map(([x,h,w],i) => (<group key={x}>
    <Box p={[x, h/2, -11.5]} s={[w, h, 1.6]} color={i%2 ? "#46526e" : "#39445e"} line={1} />
    {Array.from({length: 12}, (_,j) => <Box key={j} p={[x - w/2 + 0.55 + (j%3)*(w-1.1)/2, 1.4 + Math.floor(j/3)*(h-2.4)/3, -10.62]} s={[0.42,0.55,0.1]} color={(i+j)%3 ? "#ffd98a" : "#8ae8ff"} line={0} />)}
  </group>))}
  <Box p={[0, 0.12, -5.2]} s={[20, 0.24, 2.6]} color="#565e70" line={0} />
  {[-6.5, 6.5].map((x) => <group key={x}><Cyl p={[x, 2.6, -6.4]} rt={0.09} h={5.2} color="#22262f" line={0} /><Ball p={[x, 5.45, -6.4]} r={0.34} color="#ffd98a" /></group>)}
</>);

const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 8.52)} /><Court t={t} f={f} />
  <Scales t={t} p={[0, 1.5, -3.2]} lean={Math.sin(t*0.8)*0.6} s={1.08} />
  <Person p={[-3.5, 0, -2.4]} h={4.3} look={prosL} f={f} pose={{ mood: "angry", arms: "point", lookX: 0.7 }} />
  <Person p={[3.5, 0, -2.4]} h={4.3} look={defL} f={f} pose={{ mood: "worry", arms: "shrug", lookX: -0.7 }} />
  <B t={t} at={0} until={6.9} frame="#ffd36a" lines={[{ t: "LIFE vs 25 YEARS", s: 104, c: "#ffd36a" }, { t: "PROSECUTORS: TERRORISM", s: 68, c: "#ff9a9a" }]} />
  <B t={t} at={7.0} until={8.45} frame="#ff9a3d" lines={[{ t: "WAIT FOR THE DATE", s: 84, c: "#f2ead8" }, { t: "THAT DECIDES IT", s: 88, c: "#ffb27a" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(8.52, 23.96)} />
  {t < 16.9 ? <><Court t={t} f={f} tint="#2e1e10" />
    <Person p={[-1.4, 0, -2.6]} h={4.4} look={manL} f={f} pose={{ mood: "deadpan", arms: "down", hunch: 0.5 }} />
    <Person p={[2.6, 0, -2.8]} h={4.3} look={defL} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5 }} />
    <Paper p={[0.4, 3.4, -5.6]} lines={["GUILTY PLEA", "FEDERAL", "STALKING", "AUGUST"]} col="#1d2a4a" rotY={-0.1} /></>
  : <><City t={t} />
    <Calendar p={[-2.7, 3.6, -4.6]} top="DEC 2024" big="4" />
    <Sign p={[2.2, 5.2, -6.2]} s={[4.6, 1.0]} text="MANHATTAN" bg="#141a2a" fg="#8ae8ff" size={110} frame="#38b6d9" />
    <Person p={[2.4, 0, -3.0]} h={4.3} look={prosL} f={f} pose={{ mood: "deadpan", arms: "point", lookX: -0.6 }} /></>}
  <B t={t} at={8.62} until={13.2} frame="#38b6d9" lines={[{ t: "MANGIONE, 28", s: 96, c: "#8ae8ff" }, { t: "PLEADED GUILTY IN AUGUST", s: 64, c: "#f2ead8" }]} />
  <B t={t} at={13.3} until={19.9} frame="#ff5a5a" lines={[{ t: "ADMITTED SHOOTING CEO", s: 70, c: "#f2ead8" }, { t: "BRIAN THOMPSON, DEC 4 2024", s: 60, c: "#ff9a9a" }]} />
  <B t={t} at={20.0} until={23.89} frame="#8a9ab2" lines={[{ t: "THOMPSON, 50", s: 96, c: "#f2ead8" }, { t: "WALKING INTO A CONFERENCE", s: 62, c: "#b8c6dc" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(23.96, 38.58)} /><Court t={t} f={f} tint="#38160f" />
  <Person p={[-2.6, 0, -2.5]} h={4.5} look={prosL} f={f} pose={{ mood: "angry", arms: "point", lookX: 0.6 }} />
  <Paper p={[1.7, 3.6, -4.8]} lines={["PROSECUTORS", "LIFE BEHIND", "BARS", "SATURDAY"]} col="#c22a2a" rotY={0.1} />
  <Scales t={t} p={[3.6, 0.7, -2.2]} lean={-1} s={0.62} />
  <B t={t} at={24.06} until={29.7} frame="#ff5a5a" lines={[{ t: "PROSECUTORS' DEMAND", s: 76, c: "#f2ead8" }, { t: "LIFE BEHIND BARS", s: 96, c: "#ff9a9a" }]} />
  <B t={t} at={29.8} until={33.3} frame="#ffd36a" lines={[{ t: "\"A HEINOUS ACT OF VIOLENCE\"", s: 60, c: "#ffd36a" }, { t: "TO MAKE A POLITICAL POINT", s: 62, c: "#f2ead8" }]} />
  <B t={t} at={33.4} until={38.51} frame="#ff5a5a" lines={[{ t: "\"MORE AKIN TO A CRIME", s: 72, c: "#f2ead8" }, { t: "OF TERRORISM\"", s: 92, c: "#ff9a9a" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(38.58, 47.53)} /><Court t={t} f={f} tint="#14241a" />
  <Person p={[2.6, 0, -2.5]} h={4.5} look={defL} f={f} pose={{ mood: "worry", arms: "shrug", lookX: -0.5 }} />
  <Person p={[4.4, 0, -3.6]} h={4.3} look={manL} f={f} pose={{ mood: "deadpan", arms: "down", hunch: 0.6 }} />
  <Paper p={[-1.9, 3.6, -4.8]} lines={["DEFENSE", "NO MORE", "THAN", "25 YEARS"]} col="#1f5a38" rotY={-0.1} />
  <Scales t={t} p={[-3.8, 0.7, -2.2]} lean={1} s={0.62} />
  <B t={t} at={38.68} until={42.6} frame="#2fd46a" lines={[{ t: "HIS LAWYERS ANSWERED", s: 72, c: "#f2ead8" }, { t: "NO MORE THAN 25 YEARS", s: 76, c: "#8ae8a8" }]} />
  <B t={t} at={42.7} until={47.46} frame="#38b6d9" lines={[{ t: "\"REHABILITATION NEED NOT BE", s: 58, c: "#8ae8ff" }, { t: "EXTINGUISHED FOREVER\"", s: 74, c: "#f2ead8" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(47.53, 60.91)} /><Court t={t} f={f} tint="#1a1430" />
  <Calendar p={[-2.9, 3.7, -4.4]} top="FEBRUARY" big="9" col="#4a2a8a" />
  <Paper p={[2.2, 3.6, -5.0]} lines={["STATE CASE", "MURDER", "TRIAL", "2ND LIFE?"]} col="#4a2a8a" rotY={0.12} />
  <Person p={[0, 0, -2.4]} h={4.3} look={prosL} f={f} pose={{ mood: "shock", arms: "point", lookX: -0.6 }} />
  <B t={t} at={47.63} until={52.3} frame="#b88aff" lines={[{ t: "HERE'S THE TWIST", s: 92, c: "#cdb0ff" }, { t: "THIS SENTENCE IS NOT THE END", s: 60, c: "#f2ead8" }]} />
  <B t={t} at={52.4} until={56.6} frame="#ffd36a" lines={[{ t: "STATE MURDER TRIAL", s: 82, c: "#f2ead8" }, { t: "SET FOR FEBRUARY 9", s: 80, c: "#ffd36a" }]} />
  <B t={t} at={56.7} until={60.84} frame="#ff5a5a" lines={[{ t: "COULD BRING A SECOND LIFE", s: 68, c: "#ff9a9a" }, { t: "TERRORISM CHARGE THROWN OUT", s: 58, c: "#f2ead8" }]} />
</>);
const S6 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 65.5, 66.05, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(60.91, 67.73)} /><Court t={t} f={f} />
    <Calendar p={[-3.3, 3.8, -4.2]} top="DECEMBER" big="18" />
    <Scales t={t} p={[1.4, 1.3, -3.0]} lean={Math.sin(t*0.9)*0.7} s={1.0} />
    <Person p={[4.2, 0, -2.4]} h={4.3} look={defL} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.6 }} />
    <B t={t} at={61.01} until={65.3} frame="#ffd36a" lines={[{ t: "DECEMBER 18: ONE JUDGE", s: 72, c: "#f2ead8" }, { t: "LIFE, OR 25 YEARS", s: 96, c: "#ffd36a" }]} />
    <B t={t} at={65.4} until={67.66} frame="#b88aff" lines={[{ t: "AND A SECOND COURTROOM", s: 70, c: "#cdb0ff" }, { t: "IS WAITING", s: 100, c: "#f2ead8" }]} />
    {brandK > 0.02 ? <group position={[0, 8.35, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#1a1208" fg="#ffd36a" size={100} frame="#d9a838" /></group> : null}
  </>);
};
const CUTS = [0, 8.52, 23.96, 38.58, 47.53, 60.91, 67.73];
export const TdnV79: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#241608">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1c1208" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#240d08" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0d1a12">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#120d24" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#241608" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,210,140,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
