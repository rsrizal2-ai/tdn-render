// TDN #80 - "50-50: Gaza Baby Delivered Alive After Strike Kills Both Parents"
// SHORT 16:00 slot, batch 14 Dec 2026. YouTube + Instagram.
// Reuters + AP 12 Dec 2026. Sensitive: sober hospital visuals only, no graphic detail, no comedy.
// Hook-first, payoff near end. 720x1280 30fps, 2190 frames.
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#0a2436", frame = "#38b6d9" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#eaf7ff"; c.font = `900 ${s}px Inter, Arial`; const tw = c.measureText(l.t).width; const fs = tw > W - 56 ? Math.floor(s * (W - 56) / tw) : s; c.font = `900 ${fs}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);


// Sober hospital / tent / statement sets. No explosion, bodies or graphic detail.
const doctor: Look = { skin: "#c98a5e", body: "#eef4f6", outfit: "shirt", shirt: "#2a7a8a", hair: "short", hairColor: "#181008", shoe: "#222222" };
const nurse: Look = { skin: "#a86a42", body: "#2a7a8a", outfit: "shirt", shirt: "#eef4f6", hair: "bob", hairColor: "#181008", shoe: "#222222" };
const sister: Look = { skin: "#c98a5e", body: "#5a6a8a", outfit: "hoodie", shirt: "#d8e2ea", hair: "bob", hairColor: "#181008", shoe: "#222222" };
const official: Look = { skin: "#e8b890", body: "#26324a", outfit: "suit", shirt: "#eef2f5", tie: "#5a6a8a", hair: "short", hairColor: "#2a1a0c", shoe: "#111111" };
const childCols = ["#5a6a8a","#7a6a5a","#3f6a6a","#6a5a7a","#546a4a","#7a5a4a"];
const Monitor = ({ t, x = 4.7 }: { t: number; x?: number }) => (<>
  <Box p={[x, 4.2, -6.4]} s={[2.3, 1.7, 0.25]} color="#14202c" line={1} />
  <Box p={[x, 4.2, -6.22]} s={[2.0, 1.4, 0.06]} color="#0a2a2e" line={0} />
  {Array.from({ length: 9 }, (_, i) => <Ball key={i} p={[x - 0.85 + i * 0.21, 4.2 + (i === 4 ? 0.42 + Math.sin(t * 3) * 0.06 : i === 5 ? -0.25 : 0), -6.05]} r={0.07} color="#6ae8c8" ink={0} />)}
  <Cyl p={[x, 2.2, -6.4]} rt={0.09} h={2.4} color="#8a9aaa" />
  <Box p={[x, 0.95, -6.4]} s={[1.3, 0.18, 0.7]} color="#6a7a8a" />
</>);
const Incubator = ({ t }: { t: number }) => {
  const breathe = Math.sin(t * 2.2) * 0.035;
  return (<>
    <Box p={[0, 1.15, -4.9]} s={[4.8, 0.75, 1.9]} color="#d8e6ec" line={1} />
    <Box p={[0, 1.62, -4.9]} s={[4.4, 0.28, 1.6]} color="#9fc2d4" line={1} />
    <Box p={[0, 2.85, -5.75]} s={[4.5, 2.3, 0.12]} color="#cfe8f2" line={0} />
    {[-2.25, 2.25].map((x) => <Box key={"p"+x} p={[x, 2.85, -4.15]} s={[0.14, 2.4, 0.14]} color="#6a9ab2" line={0} />)}
    {[-2.25, 2.25].map((x) => <Box key={"q"+x} p={[x, 2.85, -5.7]} s={[0.14, 2.4, 0.14]} color="#6a9ab2" line={0} />)}
    <Box p={[0, 4.08, -4.15]} s={[4.65, 0.16, 0.16]} color="#6a9ab2" line={0} />
    <Box p={[0, 4.08, -5.7]} s={[4.65, 0.16, 0.16]} color="#6a9ab2" line={0} />
    <Box p={[-2.25, 4.08, -4.92]} s={[0.16, 0.16, 1.7]} color="#6a9ab2" line={0} />
    <Box p={[2.25, 4.08, -4.92]} s={[0.16, 0.16, 1.7]} color="#6a9ab2" line={0} />
    <Box p={[0, 1.9, -4.85]} s={[3.2, 0.28, 1.15]} color="#f2f6f8" line={1} />
    <Ball p={[0.25, 2.28 + breathe, -4.65]} r={0.62} color="#eaf2f6" s={[1.75, 0.62, 0.8]} />
    <Ball p={[-0.95, 2.42 + breathe, -4.45]} r={0.38} color="#d8a078" />
    <Box p={[0.35, 2.52 + breathe, -4.18]} s={[1.5, 0.14, 0.1]} color="#9fc2d4" line={0} />
    <Cyl p={[1.75, 3.15, -4.7]} rt={0.055} h={1.5} color="#8a9aaa" rot={[0, 0, 0.7]} />
    {[-1.8, 1.8].map((x) => <Ball key={"w"+x} p={[x, 0.55, -4.5]} r={0.32} color="#33424e" />)}
    <Ball p={[-1.65, 1.18, -3.88]} r={0.13} color="#6ae8c8" ink={0} />
    <Ball p={[-1.25, 1.18, -3.88]} r={0.13} color="#ffd36a" ink={0} />
  </>);
};
const Hospital = ({ t }: { t: number }) => (<>
  <Floor kind="tile" a="#b8ccd6" b="#a8bfcc" unit={2.6} w={58} d={48} />
  <Box p={[0, 6.6, -10.5]} s={[30, 13.2, 0.4]} color="#d6e4ea" line={0} />
  <Box p={[0, 2.0, -10.2]} s={[30, 0.35, 0.2]} color="#7aa2b4" line={0} />
  {[-7.5, 7.5].map((x) => <Box key={"win"+x} p={[x, 6.7, -10.15]} s={[4.2, 4.6, 0.18]} color="#1c2c42" line={1} />)}
  {[-7.5, 7.5].map((x) => <Box key={"mull"+x} p={[x, 6.7, -10.0]} s={[0.16, 4.6, 0.1]} color="#e8f2f6" line={0} />)}
  <Box p={[0, 8.15, -10.1]} s={[1.7, 1.7, 0.18]} color="#f4f8fa" line={1} />
  <Box p={[0, 8.15, -9.95]} s={[0.42, 1.25, 0.1]} color="#c84a4a" line={0} />
  <Box p={[0, 8.15, -9.93]} s={[1.25, 0.42, 0.1]} color="#c84a4a" line={0} />
  {[-4.6, 4.6].map((x) => <Box key={"lamp"+x} p={[x, 9.3, -7]} s={[3.0, 0.22, 0.7]} color="#f6fbff" line={1} />)}
  <Monitor t={t} />
  <Box p={[-5.2, 1.5, -6.6]} s={[2.2, 2.2, 1.0]} color="#c8d8e0" line={1} />
  <Box p={[-5.2, 2.75, -6.6]} s={[2.4, 0.22, 1.15]} color="#8aa8b8" line={1} />
</>);
type Mode = "hospital" | "tent" | "parents" | "statement" | "children" | "ceasefire" | "sister";
const Cast = ({ t, f, mode = "hospital" }: { t: number; f: number; mode?: Mode }) => {
  if (mode === "tent") return (<>
    <Lights warm="#c8d8ff" />
    <Floor kind="tile" a="#4a4034" b="#3d342a" unit={2.8} w={58} d={48} />
    <Box p={[0, 7, -14]} s={[34, 14, 0.4]} color="#101a30" line={0} />
    <Ball p={[6.8, 9.6, -12]} r={0.85} color="#e8eef6" ink={0} />
    {Array.from({ length: 28 }, (_, i) => <Ball key={i} p={[-11 + (i % 14) * 1.7, 8.2 + Math.floor(i / 14) * 1.8 + (i % 3) * 0.3, -12.5]} r={0.07} color="#d8e6ff" ink={0} />)}
    {[-5.4, 0, 5.4].map((x, j) => <group key={x} position={[x, 0, j === 1 ? -4.6 : -6.8]} scale={[j === 1 ? 1.55 : 1.1, j === 1 ? 1.55 : 1.1, 1]}>
      <Box p={[-1.35, 1.65, 0]} s={[3.1, 0.18, 2.6]} color="#cbbfa4" rot={[0, 0, 0.72]} />
      <Box p={[1.35, 1.65, 0]} s={[3.1, 0.18, 2.6]} color="#b8a888" rot={[0, 0, -0.72]} />
      <Box p={[0, 1.15, 1.25]} s={[1.25, 2.3, 0.14]} color="#2c261e" />
      <Cyl p={[0, 3.35, 0]} rt={0.07} h={2.9} color="#6a5a44" rot={[Math.PI / 2, 0, 0]} />
    </group>)}
    <Person p={[-3.5, 0.15, -3.7]} h={4.0} look={nurse} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.5 }} />
    <Person p={[3.6, 0.15, -3.7]} h={4.1} look={doctor} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
  </>);
  if (mode === "statement") return (<>
    <Lights warm="#e8ecf4" />
    <Floor kind="tile" a="#39445a" b="#2e384c" unit={2.6} w={58} d={48} />
    <Box p={[0, 6.6, -10.5]} s={[30, 13.2, 0.4]} color="#26324a" line={0} />
    {[-6, -3, 3, 6].map((x) => <Box key={x} p={[x, 6.5, -10.15]} s={[0.18, 9, 0.12]} color="#46566e" line={0} />)}
    <Person p={[0, 1.7, -6.0]} h={5.4} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Box p={[0, 1.55, -4.7]} s={[6.4, 2.3, 1.4]} color="#46566e" />
    <Box p={[0, 2.82, -4.7]} s={[6.8, 0.25, 1.7]} color="#d8e0ea" />
    {[-1.3, 0, 1.3].map((x) => <group key={x}><Cyl p={[x, 3.45, -4.5]} rt={0.05} h={1.1} color="#141a24" rot={[0, 0, x * 0.12]} /><Ball p={[x * 1.08, 4.05, -4.5]} r={0.19} color="#141a24" /></group>)}
    <Box p={[0, 1.55, -3.92]} s={[2.6, 0.7, 0.1]} color="#d8e0ea" line={0} />
  </>);
  return (<>
    <Lights warm="#eef6ff" />
    <Hospital t={t} />
    {mode === "parents" ? <>
      {[-2.5, 2.5].map((x, j) => <group key={x}>
        <Box p={[x, 3.5, -6.3]} s={[3.3, 4.3, 0.25]} color="#5a4a3a" />
        <Box p={[x, 3.5, -6.08]} s={[2.8, 3.8, 0.1]} color={j ? "#c8d4dc" : "#d4cabc"} line={0} />
        <Ball p={[x, 4.55, -5.9]} r={0.72} color="#c98a5e" />
        <Ball p={[x, 2.85, -5.9]} r={0.95} color={j ? "#5a6a8a" : "#3f4a3a"} s={[1.15, 1.05, 0.45]} />
        <Box p={[x, 1.05, -5.2]} s={[2.0, 0.5, 0.8]} color="#8a7a66" />
      </group>)}
      <Person p={[0, 0.1, -3.6]} h={3.2} look={doctor} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0 }} />
    </> : <>
      <Incubator t={t} />
      {mode === "children" ? <>
        {childCols.map((c, i) => <Person key={i} p={[[-6.2,-4.2,-2.4,2.4,4.2,6.2][i], 0.1, -6.9]} h={4.0 + (i % 3) * 0.22} look={{ skin: "#c98a5e", body: c, outfit: "hoodie", hair: i % 2 ? "bob" : "short", hairColor: "#181008" }} f={f} pose={{ mood: "worry", arms: i % 2 ? "chest" : "down", lookX: i < 3 ? 0.5 : -0.5 }} />)}
      </> : mode === "sister" ? <>
        <Person p={[3.35, 0.1, -4.2]} h={4.3} look={sister} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.8, hunch: 0.35 }} />
        <Person p={[-4.1, 0.1, -5.4]} h={4.6} look={nurse} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.6 }} />
      </> : <>
        <Person p={[-3.7, 0.1, -4.6]} h={4.9} look={doctor} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0.7 }} />
        <Person p={[3.8, 0.1, -5.2]} h={4.7} look={nurse} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.7 }} />
      </>}
      {mode === "ceasefire" ? <group position={[4.6, 6.9, -8.6]}><Box p={[0, 0, 0]} s={[3.2, 3.6, 0.2]} color="#f2f5f7" /><Box p={[0, 1.35, 0.14]} s={[3.2, 0.85, 0.08]} color="#5a7a8a" line={0} />{Array.from({ length: 12 }, (_, i) => <Box key={i} p={[-1.1 + (i % 4) * 0.72, 0.55 - Math.floor(i / 4) * 0.72, 0.16]} s={[0.5, 0.5, 0.05]} color={i === 5 ? "#c84a4a" : "#c8d6de"} line={0} />)}</group> : null}
    </>}
  </>);
};
const B = ({ t, at, until, frame, lines }: { t: number; at: number; until: number; frame: string; lines: { t: string; s?: number; c?: string }[] }) => {
  const k = at <= 0 ? 1 : seg(t, at, at + 0.55, Easing.out(Easing.cubic));
  return k > 0.02 && t < until ? <group position={[0, 10.9, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={10.6} frame={frame} lines={lines} /></group> : null;
};
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.3, 8.4], look: [0, 4.7, -6], fov: 60 }, { t: b, pos: [0, 4.1, 7.6], look: [0, 4.7, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 10.39)} /><Cast t={t} f={f} />
  <B t={t} at={0} until={4.45} frame="#9fc2d4" lines={[{ t: "50-50", s: 150, c: "#eaf7ff" }, { t: "BABY DELIVERED ALIVE", s: 76, c: "#9fd8e8" }]} />
  <B t={t} at={4.55} until={8.3} frame="#8aa8b8" lines={[{ t: "PARENTS KILLED", s: 100, c: "#eaf7ff" }, { t: "IN A STRIKE", s: 88, c: "#b8cdd8" }]} />
  <B t={t} at={8.45} until={10.32} frame="#9fc2d4" lines={[{ t: "WHAT HIS FAMILY", s: 88, c: "#eaf7ff" }, { t: "HAD HOPED", s: 100, c: "#9fd8e8" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(10.39, 18.19)} /><Cast t={t} f={f} mode="tent" />
  <B t={t} at={10.49} until={14.6} frame="#8aa8c8" lines={[{ t: "EARLY SATURDAY", s: 92, c: "#eaf7ff" }, { t: "A TENT IN MUWASI", s: 82, c: "#a8c4e0" }]} />
  <B t={t} at={14.75} until={18.12} frame="#8aa8b8" lines={[{ t: "NEAR KHAN YOUNIS", s: 86, c: "#eaf7ff" }, { t: "MEDICS SAID", s: 92, c: "#b8cdd8" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(18.19, 26.52)} /><Cast t={t} f={f} mode="parents" />
  <B t={t} at={18.29} until={22.35} frame="#a8b8c4" lines={[{ t: "TAWFIQ, 38", s: 104, c: "#eaf7ff" }, { t: "RAWIA, 35", s: 104, c: "#b8cdd8" }]} />
  <B t={t} at={22.5} until={26.45} frame="#8aa8b8" lines={[{ t: "FINAL MONTH OF", s: 88, c: "#eaf7ff" }, { t: "PREGNANCY", s: 104, c: "#9fd8e8" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(26.52, 31.89)} /><Cast t={t} f={f} />
  <B t={t} at={26.62} until={29.5} frame="#9fc2d4" lines={[{ t: "NASSER HOSPITAL", s: 88, c: "#eaf7ff" }, { t: "SIGNS OF LIFE", s: 100, c: "#9fe8d4" }]} />
  <B t={t} at={29.65} until={31.82} frame="#8ad8c0" lines={[{ t: "EMERGENCY", s: 108, c: "#eaf7ff" }, { t: "DELIVERY", s: 108, c: "#9fe8d4" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(31.89, 37.02)} /><Cast t={t} f={f} />
  <B t={t} at={31.99} until={34.3} frame="#9fc2d4" lines={[{ t: "A BABY BOY", s: 112, c: "#eaf7ff" }, { t: "NOT YET NAMED", s: 88, c: "#b8cdd8" }]} />
  <B t={t} at={34.45} until={36.95} frame="#8aa8b8" lines={[{ t: "ON A VENTILATOR", s: 86, c: "#eaf7ff" }, { t: "IN AN INCUBATOR", s: 82, c: "#9fd8e8" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(37.02, 44.12)} /><Cast t={t} f={f} />
  <B t={t} at={37.12} until={40.9} frame="#8aa8b8" lines={[{ t: "MOHAMMAD SAAR", s: 92, c: "#eaf7ff" }, { t: "TOLD THE AP", s: 92, c: "#b8cdd8" }]} />
  <B t={t} at={41.05} until={44.05} frame="#9fc2d4" lines={[{ t: "\"VERY CRITICAL\"", s: 88, c: "#eaf7ff" }, { t: "50-50 ODDS", s: 116, c: "#9fd8e8" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(44.12, 51.0)} /><Cast t={t} f={f} mode="statement" />
  <B t={t} at={44.22} until={47.8} frame="#8a9ab8" lines={[{ t: "ISRAELI MILITARY", s: 88, c: "#eaf7ff" }, { t: "CONFIRMED THE STRIKE", s: 72, c: "#a8b8d0" }]} />
  <B t={t} at={47.95} until={50.93} frame="#8a9ab8" lines={[{ t: "SAID IT TARGETED", s: 84, c: "#eaf7ff" }, { t: "A MILITANT", s: 104, c: "#a8b8d0" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(51.0, 55.68)} /><Cast t={t} f={f} mode="children" />
  <B t={t} at={51.1} until={53.4} frame="#9fc2d4" lines={[{ t: "SIX OTHER", s: 112, c: "#eaf7ff" }, { t: "CHILDREN", s: 112, c: "#9fd8e8" }]} />
  <B t={t} at={53.55} until={55.61} frame="#8aa8b8" lines={[{ t: "ONE SON ALSO", s: 92, c: "#eaf7ff" }, { t: "WOUNDED", s: 108, c: "#b8cdd8" }]} />
</>);
const S9 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(55.68, 62.97)} /><Cast t={t} f={f} mode="ceasefire" />
  <B t={t} at={55.78} until={59.3} frame="#8aa8b8" lines={[{ t: "DURING A CEASEFIRE", s: 80, c: "#eaf7ff" }, { t: "SINCE OCTOBER 2025", s: 76, c: "#9fd8e8" }]} />
  <B t={t} at={59.45} until={62.9} frame="#8aa8b8" lines={[{ t: "MAJOR FIGHTING SUBSIDED", s: 66, c: "#eaf7ff" }, { t: "STRIKES CONTINUING", s: 78, c: "#b8cdd8" }]} />
</>);
const S10 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(62.97, 66.15)} /><Cast t={t} f={f} mode="sister" />
  <B t={t} at={63.07} until={66.08} frame="#9fc2d4" lines={[{ t: "THE FAMILY HAD HOPED", s: 74, c: "#eaf7ff" }, { t: "IT WOULD STOP", s: 100, c: "#9fd8e8" }]} />
</>);
const S11 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 72.15, 72.6, Easing.out(Easing.cubic));
  return (<><Cam t={t} keys={K(66.15, 73.0)} /><Cast t={t} f={f} mode="sister" />
    <B t={t} at={66.25} until={69.4} frame="#9fc2d4" lines={[{ t: "A SISTER BESIDE", s: 88, c: "#eaf7ff" }, { t: "THE INCUBATOR", s: 92, c: "#9fd8e8" }]} />
    <B t={t} at={69.55} until={72.1} frame="#8ad8c0" lines={[{ t: "WOULD HE OPEN", s: 96, c: "#eaf7ff" }, { t: "HIS EYES?", s: 116, c: "#9fe8d4" }]} />
    {brandK > 0.02 ? <group position={[0, 7.8, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#0a2a42" fg="#ffd36a" size={130} frame="#2a9ad8" /></group> : null}
  </>);
};
const CUTS = [0, 10.39, 18.19, 26.52, 31.89, 37.02, 44.12, 51.0, 55.68, 62.97, 66.15, 73.0];
export const TdnV80: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#d6e4ea">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101a30">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#d6e4ea">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#d6e4ea">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#d6e4ea">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#d6e4ea">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#26324a">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#d6e4ea">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#d6e4ea">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#d6e4ea">{(c) => <S10 {...c} />}</Scene>
      <Scene start={CUTS[10]} end={CUTS[11]} bg="#d6e4ea">{(c) => <S11 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(180,205,225,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
