// FB REEL #20 — "704,000 Fords. The Danger Is Inside.":
// Ford is recalling 704,152 Escape (2020-2022) and Bronco Sport
// (2021-2024) SUVs in the US (NHTSA, announced Wed 2 Dec 2026): a crack
// can form in the catalytic converter inlet cone, letting untreated
// exhaust gas including carbon monoxide leak into the cabin, especially
// while idling — risk of injury or death. Ford says it knows of two
// deaths possibly linked to the defect and about 7,000 reports of cracked
// converters; it first reviewed reports in January 2023. No fix yet:
// remedy under development; interim warning letters mailed 11 Dec 2026;
// repair not expected until August 2027. Warning signs: exhaust smell
// inside, louder exhaust noise, check-engine light. NHTSA campaign
// 26V782000; Ford ref 26S84. Framed carefully: deaths "possibly linked".
// Sources: Reuters 2 Dec 2026; Detroit Free Press 2 Dec 2026; WSJ;
// The Drive; Ford Authority. Verified 3 Dec 2026.
// 9:16 720x1280 30fps, 1416 frames (47.13 s voiceover). Production only — parent releases.
// CUTS = [0, 5.94, 12.75, 20.16, 28.90, 39.19, 45.32, 47.13].
// S1 hook / S2 the recall / S3 the crack / S4 the toll / S5 no fix yet / S6 warning signs / S7 closing
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, Calendar, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const owner: Look = { skin: "#e8b98d", body: "#5e2a2a", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const mechanic: Look = { skin: "#d9a06a", body: "#2f4a2a", outfit: "shirt", hair: "short", hairColor: "#3a2c1c", shoe: "#23231f" };
const official: Look = { skin: "#c98f5f", body: "#1d2f4d", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV14) ---------- */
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

/* ---------- shared props (same as FbV14) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
/* a toon SUV: body, cabin, wheels; optional red fume wisps curling from the cabin */
const Suv: React.FC<{ p: V3; color: string; fumes?: boolean; t: number; flip?: boolean }> = ({ p, color, fumes, t, flip }) => (
  <group position={p} scale={[flip ? -1 : 1, 1, 1]}>
    <Box p={[0, 0.95, 0]} s={[4.6, 1.3, 2.0]} color={color} line={2} />
    <Box p={[-0.4, 1.95, 0]} s={[2.6, 1.1, 1.8]} color="#c9d4e8" line={2} />
    {[[-1.5, 0.95], [1.5, 0.95], [-1.5, -0.95], [1.5, -0.95]].map(([x, z], i) => (
      <Cyl key={i} p={[x, 0.42, z]} rt={0.42} h={0.22} color="#14141f" line={1} rot={[Math.PI / 2, 0, 0]} />
    ))}
    {fumes ? [0, 1, 2].map((i) => {
      const ph = (t * 0.7 + i * 0.33) % 1;
      return <Ball key={i} p={[-0.4 + Math.sin(ph * 6.28) * 0.35, 2.6 + ph * 1.6, 0.4]} r={0.3 + ph * 0.25} color="#e5233a" ink={0.02} />;
    }) : null}
  </group>
);

/* =================== S1 0 – 5.94  hook: 704,000 Fords, danger inside =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 5.94, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.3, 0.85, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 4.6, 5.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2c1218" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={4.0} color="#e5233a" o={0.3} />
    <Suv p={[0, 0, -4.4]} color="#3a4a63" fumes t={t} />
    <Person p={[-5.6, 0, -2.4]} h={3.85} look={owner} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.35, nerv: 0.3 }} />
    <Person p={[5.6, 0, -2.4]} h={3.85} look={mechanic} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 4.6 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "704,000 FORDS", s: 84, c: "#ff9a8a" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 10.0, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "THE DANGER", s: 64, c: "#ffd36a" }, { t: "IS INSIDE", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 5.94 – 12.75  the recall: Escape + Bronco Sport =================== */
const K2: Key[] = [
  { t: 5.94, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 12.75, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 7.2, 7.75, Easing.out(Easing.back(1.7)));
  const eK = seg(t, 10.3, 10.85, Easing.out(Easing.back(1.7)));
  const brK = seg(t, 11.1, 11.65, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#14263e" b="#101e33" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Suv p={[-3.2, 0, -4.6]} color="#3a4a63" t={t} />
    <Suv p={[3.2, 0, -4.6]} color="#5e2a2a" t={t} flip />
    <Person p={[-5.8, 0, -2.4]} h={3.85} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.8, 0, -2.4]} h={3.85} look={owner} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    {bK > 0.02 && t < 10.3 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "704,152", s: 88, c: "#ff9a8a" }, { t: "RECALLED", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {eK > 0.02 && t < 11.1 ? <group position={[0, 10.0, -10]} scale={[eK, eK, 1]}><Sign p={[0, 0, 0]} s={[11.0, 0.95]} text="ESCAPE · 2020–2022" bg="#101828" fg="#ffd36a" size={96} frame="#c9a227" /></group> : null}
    {brK > 0.02 ? <group position={[0, 10.0, -10]} scale={[brK, brK, 1]}><Sign p={[0, 0, 0]} s={[11.0, 0.95]} text="BRONCO SPORT · 2021–2024" bg="#101828" fg="#8ae8ff" size={88} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S3 12.75 – 20.16  the crack: catalytic converter leaks CO =================== */
const K3: Key[] = [
  { t: 12.75, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 20.16, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 13.0, 13.55, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 17.9, 18.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[13.1, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#1d1426" b="#150e1d" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241430" line={0} />
    {/* under the car: the converter, a red crack, CO wisps rising into the cabin */}
    <Box p={[0, 2.6, -5.6]} s={[9.0, 1.0, 2.2]} color="#3a4a63" line={2} />
    <Cyl p={[0, 1.3, -5.0]} rt={0.85} h={2.6} color="#8a8f9c" line={2} rot={[0, 0, Math.PI / 2]} />
    <CanvasPlane p={[0, 1.3, -4.1]} s={[2.6, 1.7]} px={[256, 170]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.strokeStyle = "#e5233a"; c.lineWidth = 10; c.lineJoin = "round";
      c.beginPath(); c.moveTo(30, 20); c.lineTo(90, 70); c.lineTo(50, 110); c.lineTo(120, 150); c.stroke();
      c.fillStyle = "#ff9a8a"; c.textAlign = "center"; c.font = "900 44px Inter, Arial"; c.fillText("CRACK", W / 2, H - 8);
    }} />
    {[0, 1, 2].map((i) => {
      const ph = (t * 0.55 + i * 0.33) % 1;
      return <Ball key={i} p={[-0.8 + i * 0.8, 2.4 + ph * 2.2, -4.6]} r={0.28 + ph * 0.22} color="#8a8f9c" ink={0.02} />;
    })}
    <Person p={[-5.4, 0, -2.6]} h={3.85} look={mechanic} f={f} pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -2.6]} h={3.85} look={owner} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3, nerv: 0.3 }} />
    {bK > 0.02 && t < 17.9 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "CRACKED CATALYST", s: 64, c: "#ff9a8a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 10.0, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="CO LEAKS IN WHILE IDLING" bg="#101828" fg="#ff9a8a" size={76} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S4 20.16 – 28.90  the toll: 2 deaths possibly linked, 7,000 reports =================== */
const K4: Key[] = [
  { t: 20.16, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 28.90, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 21.2, 21.75, Easing.out(Easing.back(1.7)));
  const rK = seg(t, 24.0, 24.55, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 27.0, 27.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#14263e" b="#101e33" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Calendar p={[0, 7.0, -7.0]} month="JANUARY" day="23" s={2.2} mark="X" markK={1} />
    {/* a stack of filed reports */}
    {[0, 1, 2, 3, 4].map((i) => (
      <Box key={i} p={[4.6 + (i % 2) * 0.3, 0.35 + i * 0.7, -5.6]} s={[3.2, 0.65, 2.2]} color={i % 2 ? "#c9d4e8" : "#f5f7fa"} line={1} />
    ))}
    <Person p={[-5.4, 0, -2.6]} h={3.85} look={official} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.3 }} />
    <Person p={[5.4, 0, -2.6]} h={3.85} look={owner} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 24.0 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "2 DEATHS", s: 72, c: "#ff9a8a" }, { t: "POSSIBLY LINKED", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {rK > 0.02 && t < 27.0 ? <group position={[0, 10.0, -10]} scale={[rK, rK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "7,000 REPORTS", s: 72, c: "#ffd36a" }, { t: "OF CRACKED CONVERTERS", s: 52, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 6.6, -9.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.0, 0.95]} text="FIRST SEEN: JANUARY 2023" bg="#101828" fg="#8ae8ff" size={88} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S5 28.90 – 39.19  no fix yet: letters Dec 11, repair Aug 2027 =================== */
const K5: Key[] = [
  { t: 28.90, pos: [-1.0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 39.19, pos: [-0.6, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 29.4, 29.95, Easing.out(Easing.back(1.7)));
  const lK = seg(t, 33.5, 34.05, Easing.out(Easing.back(1.7)));
  const rK = seg(t, 37.5, 38.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    {/* an empty workbench: tools laid out, no part to fit yet */}
    <Box p={[0, 1.0, -5.4]} s={[8.0, 2.0, 2.4]} color="#5a3a1e" line={2} />
    <Box p={[-2.6, 2.3, -5.4]} s={[1.6, 0.5, 0.5]} color="#8a8f9c" line={1} />
    <Box p={[0.4, 2.3, -5.4]} s={[1.6, 0.5, 0.5]} color="#c9a227" line={1} />
    <Box p={[2.8, 2.3, -5.4]} s={[1.2, 0.5, 0.5]} color="#8a8f9c" line={1} />
    <Calendar p={[-5.2, 7.0, -7.0]} month="DEC" day="11" s={1.9} mark="X" markK={1} />
    <Calendar p={[5.2, 7.0, -7.0]} month="AUG" day="27" s={1.9} mark="X" markK={1} />
    <Person p={[-5.4, 0, -2.6]} h={3.85} look={mechanic} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.3 }} />
    <Person p={[5.4, 0, -2.6]} h={3.85} look={owner} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    {bK > 0.02 && t < 33.5 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NO FIX YET", s: 84, c: "#ff9a8a" }]} /></group> : null}
    {lK > 0.02 && t < 37.5 ? <group position={[0, 10.0, -10]} scale={[lK, lK, 1]}><Sign p={[0, 0, 0]} s={[11.0, 0.95]} text="LETTERS: DECEMBER 11" bg="#101828" fg="#ffd36a" size={96} frame="#c9a227" /></group> : null}
    {rK > 0.02 ? <group position={[0, 6.6, -9.4]} scale={[rK, rK, 1]}><Sign p={[0, 0, 0]} s={[11.0, 0.95]} text="REPAIR: AUGUST 2027" bg="#0d2f47" fg="#8ae8ff" size={96} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S6 39.19 – 45.32  warning signs: smell, noise, light =================== */
const K6: Key[] = [
  { t: 39.19, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 45.32, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 39.6, 40.15, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 41.4, 41.95, Easing.out(Easing.back(1.7)));
  const b3K = seg(t, 43.2, 43.75, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 44.7, 45.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#0d2f47" b="#0a2438" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d3a52" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={3.2} color="#ffd36a" o={0.35} />
    <Suv p={[0, 0, -4.6]} color="#3a4a63" t={t} />
    <Person p={[-5.6, 0, -2.4]} h={3.85} look={mechanic} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -2.4]} h={3.85} look={owner} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    {bK > 0.02 && t < 41.4 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "SMELL EXHAUST?", s: 68, c: "#ffd36a" }]} /></group> : null}
    {b2K > 0.02 && t < 43.2 ? <group position={[0, 10.0, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "ENGINE LOUDER?", s: 68, c: "#8ae8ff" }]} /></group> : null}
    {b3K > 0.02 && t < 44.7 ? <group position={[0, 6.6, -9.4]} scale={[b3K, b3K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#e5233a" lines={[{ t: "CHECK-ENGINE LIGHT?", s: 60, c: "#ff9a8a" }]} /></group> : null}
    {cK > 0.02 ? <group position={[0, 10.0, -10]} scale={[cK, cK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "CALL A DEALER", s: 72, c: "#8affc1" }]} /></group> : null}
  </>);
};

/* =================== S7 45.32 – 47.13  closing: brand =================== */
const K7: Key[] = [
  { t: 45.32, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 47.13, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 45.6, 46.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2c1218" line={0} />
    <Suv p={[0, 0, -4.6]} color="#3a4a63" t={t} />
    <Person p={[-5.6, 0, -2.4]} h={3.85} look={owner} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.3 }} />
    <Person p={[5.6, 0, -2.4]} h={3.85} look={mechanic} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {brandK > 0.02 ? <group position={[0, 10.0, -9.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 5.94, 12.75, 20.16, 28.90, 39.19, 45.32, 47.13];
export const FbV20: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1b0d0f">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101e33" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#150e1d" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#101e33" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1b140c">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a2438" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#1b0d0f">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 5.94 ? "rgba(255,80,60,.07)" : t < 12.75 ? "rgba(120,190,255,.06)" : t < 20.16 ? "rgba(255,140,60,.06)" : t < 28.90 ? "rgba(120,190,255,.06)" : t < 39.19 ? "rgba(255,200,110,.06)" : t < 45.32 ? "rgba(120,190,255,.06)" : "rgba(255,80,60,.07)"} />
      <Captions />
    </AbsoluteFill>
  );
};
