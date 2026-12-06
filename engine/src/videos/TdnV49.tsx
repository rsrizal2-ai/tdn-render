// TDN v49 — "Four Deputies Down. One Body Vest Saved a Fifth":
// Hostage standoff shooting, Conroe, Texas, Friday 4 Dec 2026. Buck Caples, 45,
// a parolee (aggravated kidnapping, served 10 years, paroled Dec 2025), broke
// into the home of a 34-year-old woman in the Artavia neighborhood and held her
// and three children (ages 9, 11, 18) hostage. Deputies answered a
// family-violence call at 6:45 am, waited ~2 hours, entered after hearing a
// gunshot. Caples fired a 9mm handgun and was killed in the shootout inside
// the house. Four deputies shot: two seriously (back, abdomen) needed surgery;
// two hit in the hand and forearm. A fifth deputy's body armor stopped a round.
// The 18-year-old son suffered a minor shrapnel injury. All four hostages
// rescued; eight people taken to hospital; no danger left to the public.
// Sources: AP (via Acadiana News First) 4 Dec 2026; NY Post 4 Dec 2026;
// Police1 (AP) 5 Dec 2026. Verified 6 Dec 2026.
// 9:16 720x1280 30fps, 1888 frames (62.83 s voiceover). Production only.
// CUTS = [0, 7.49, 17.50, 26.87, 31.21, 42.12, 52.47, 62.83].
// S1 hook / S2 the break-in / S3 the gunman / S4 the wait + entry /
// S5 the shootout / S6 the vest + rescue / S7 gunman killed + close
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const deputy1: Look = { skin: "#e8b98d", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12", badge: "#c9a227" };
const deputy2: Look = { skin: "#d9a06a", body: "#24365e", outfit: "suit", tie: "#8a8f9c", hair: "short", hairColor: "#1c1c24", shoe: "#0c0c12", badge: "#c9a227" };
const sheriff: Look = { skin: "#e8b98d", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "grey", hairColor: "#f0f0f0", shoe: "#0c0c12", badge: "#c9a227" };
const mother: Look = { skin: "#f2c894", body: "#5e2a3a", outfit: "blazer", hair: "bob", hairColor: "#3a2a1c", shoe: "#0c0c12" };
const kid1: Look = { skin: "#e8b98d", body: "#2a5e3a", outfit: "hoodie", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const kid2: Look = { skin: "#d9a06a", body: "#5e4a2a", outfit: "shirt", hair: "bob", hairColor: "#1c1c24", shoe: "#0c0c12" };
const kid3: Look = { skin: "#f2c894", body: "#2a3a5e", outfit: "hoodie", hair: "short", hairColor: "#3a2a1c", shoe: "#0c0c12" };
const caples: Look = { skin: "#c98f5f", body: "#3a1d1d", outfit: "leather", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as TdnV45) ---------- */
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

/* ---------- shared props (same pattern as TdnV45) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const Stamp: React.FC<{ p: V3; w: number; text: string; color?: string }> = ({ p, w, text, color = "#e5233a" }) => (
  <group position={p} rotation={[0, 0, -0.16]}>
    <CanvasPlane p={[0, 0, 0]} s={[w, w * 0.3]} px={[1024, 307]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.strokeStyle = color; c.lineWidth = 16; c.strokeRect(14, 14, W - 28, H - 28);
      c.fillStyle = color; c.textAlign = "center"; c.textBaseline = "middle";
      let fs = 118; c.font = `900 ${fs}px Inter, Arial`;
      while (c.measureText(text).width > W - 110 && fs > 30) { fs -= 6; c.font = `900 ${fs}px Inter, Arial`; }
      c.fillText(text, W / 2, H / 2 + 4);
    }} />
  </group>
);
/* a small suburban house: base + gable roof + door + two windows */
const House: React.FC<{ p: V3; s?: number; lit?: boolean }> = ({ p, s = 1, lit = true }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 1.5, 0]} s={[5.4, 3.0, 3.2]} color="#8a6a4a" line={2} />
    <Box p={[-1.35, 3.55, 0]} s={[3.2, 0.3, 3.9]} color="#5e2a3a" line={2} rot={[0, 0, 0.5]} />
    <Box p={[1.35, 3.55, 0]} s={[3.2, 0.3, 3.9]} color="#5e2a3a" line={2} rot={[0, 0, -0.5]} />
    <Box p={[0, 1.1, 1.65]} s={[1.2, 2.2, 0.15]} color="#2a1a12" line={2} />
    <Box p={[-1.7, 1.9, 1.65]} s={[1.1, 1.1, 0.12]} color={lit ? "#ffd36a" : "#9ab8ff"} line={1} />
    <Box p={[1.7, 1.9, 1.65]} s={[1.1, 1.1, 0.12]} color="#9ab8ff" line={1} />
  </group>
);
/* a small police car: body + cabin + red/blue light bar */
const PoliceCar: React.FC<{ p: V3; t: number }> = ({ p, t }) => {
  const red = 0.35 + 0.3 * Math.sin(t * 5), blue = 0.35 + 0.3 * Math.sin(t * 5 + Math.PI);
  return (
    <group position={p}>
      <Box p={[0, 0.7, 0]} s={[5.2, 1.2, 2.2]} color="#1d2f4d" line={2} />
      <Box p={[-0.3, 1.7, 0]} s={[2.8, 0.9, 2.0]} color="#24365e" line={2} />
      <Box p={[0, 2.3, 0]} s={[1.1, 0.3, 1.2]} color="#e5233a" line={1} />
      <Glow p={[-0.6, 2.6, 0]} r={1.2} color="#e5233a" o={red} />
      <Glow p={[0.6, 2.6, 0]} r={1.2} color="#38b6d9" o={blue} />
      <Cyl p={[-1.8, 0.45, 1.1]} rt={0.45} h={0.3} color="#0c0c12" line={1} rot={[Math.PI / 2, 0, 0]} />
      <Cyl p={[1.8, 0.45, 1.1]} rt={0.45} h={0.3} color="#0c0c12" line={1} rot={[Math.PI / 2, 0, 0]} />
    </group>
  );
};

/* =================== S1 0 – 7.49  hook: four deputies shot, one vest saved a fifth =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.6, 17.5], look: [0, 3.8, -6], fov: 60 },
  { t: 7.49, pos: [0, 4.4, 15.5], look: [0, 3.8, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 2.19, 2.74, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#1a1426" b="#130e1d" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241430" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={4.0} color="#c9a227" o={0.3} />
    <House p={[0, 0, -6.6]} s={1.15} />
    <Person p={[-5.8, 0, -2.4]} h={3.85} look={deputy1} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.8, 0, -2.4]} h={3.8} look={deputy2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.3 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    <Sign p={[0, 17.4, -12]} s={[12.4, 0.95]} text="CONROE, TEXAS — FRIDAY DEC 4" bg="#101828" fg="#ffd36a" size={72} frame="#c9a227" />
    {bK > 0.02 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "FOUR DEPUTIES SHOT", s: 68, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.2, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="ONE VEST SAVED A FIFTH" color="#2fd46a" /></group> : null}
  </>);
};

/* =================== S2 7.49 – 17.50  the break-in: mother + three kids held hostage =================== */
const K2: Key[] = [
  { t: 7.49, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 17.50, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 11.48, 12.03, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 15.81, 16.36, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[11.5, 0.08]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    {/* doorway behind the family */}
    <Box p={[5.2, 2.0, -10.0]} s={[2.4, 4.0, 0.2]} color="#2a1a12" line={2} />
    <Person p={[-3.4, 0, -2.6]} h={3.7} look={mother} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.5, nerv: 0.4 }} />
    <Person p={[-0.6, 0, -2.4]} h={2.3} look={kid1} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.3 }} />
    <Person p={[1.6, 0, -2.4]} h={2.1} look={kid2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.3 }} />
    <Person p={[3.6, 0, -2.4]} h={2.5} look={kid3} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5, nerv: 0.3 }} />
    <Person p={[6.4, 0, -3.4]} h={3.9} look={caples} f={f} pose={{ mood: "angry", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 15.81 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "AGES 9, 11 AND 18", s: 68, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="HELD AT GUNPOINT" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S3 17.50 – 26.87  the gunman: Buck Caples, 45, parolee =================== */
const K3: Key[] = [
  { t: 17.50, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 26.87, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 18.05, 18.6, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 20.15, 20.7, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[18.1, 0.08]]} />
    <Lights warm="#ffb8a8" />
    <Floor kind="tile" a="#241214" b="#1b0e0e" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e1414" line={0} />
    {/* record tiles: 2015 kidnapping / Dec 2025 parole */}
    <CanvasPlane p={[-3.6, 6.4, -8.6]} s={[2.9, 2.9]} px={[256, 256]} frame="#e5233a" draw={(c, W, H) => {
      c.fillStyle = "#2e1414"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#ff6a7a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 64px Inter, Arial";
      c.fillText("2015", W / 2, H / 2 - 40); c.font = "900 34px Inter, Arial"; c.fillText("KIDNAPPING", W / 2, H / 2 + 40);
    }} />
    <CanvasPlane p={[3.6, 6.4, -8.6]} s={[2.9, 2.9]} px={[256, 256]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#2e2414"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#ffd36a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 64px Inter, Arial";
      c.fillText("2025", W / 2, H / 2 - 40); c.font = "900 34px Inter, Arial"; c.fillText("PAROLED", W / 2, H / 2 + 40);
    }} />
    <Person p={[0, 0, -2.6]} h={3.95} look={caples} f={f} pose={{ mood: "angry", arms: "down", lookX: 0 }} />
    <Person p={[-5.8, 0, -2.4]} h={3.85} look={deputy1} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.8, 0, -2.4]} h={3.8} look={deputy2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 20.15 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "BUCK CAPLES, 45", s: 68, c: "#ff6a7a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="PAROLED AFTER 10 YEARS" color="#c9a227" /></group> : null}
  </>);
};

/* =================== S4 26.87 – 31.21  the wait: two hours outside, then a gunshot =================== */
const K4: Key[] = [
  { t: 26.87, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 31.21, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 26.87, 27.42, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 28.74, 29.29, Easing.out(Easing.back(1.7)));
  const flash = t > 28.74 ? Math.max(0, 1 - (t - 28.74) * 2) : 0;
  return (<>
    <Cam t={t} keys={K4} impacts={[[28.74, 0.12]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#101c2e" b="#0c1524" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16233a" line={0} />
    <House p={[0, 0, -6.6]} s={1.15} lit={false} />
    <PoliceCar p={[-5.2, 0, -3.2]} t={t} />
    <Person p={[-5.8, 0, -1.2]} h={3.85} look={deputy1} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[5.6, 0, -2.4]} h={3.8} look={deputy2} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    {flash > 0.02 ? <Glow p={[0, 4.5, -6.0]} r={3.5} color="#ff5a3a" o={flash * 0.8} /> : null}
    {bK > 0.02 && t < 28.74 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "TWO HOURS OUTSIDE", s: 68, c: "#8ae8ff" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="THEN — A GUNSHOT" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S5 31.21 – 42.12  the shootout: four deputies hit =================== */
const K5: Key[] = [
  { t: 31.21, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 42.12, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 33.82, 34.37, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 38.92, 39.47, Easing.out(Easing.back(1.7)));
  const muzzle = 0.25 + 0.2 * Math.sin(t * 9);
  return (<>
    <Cam t={t} keys={K5} impacts={[[31.3, 0.1], [33.9, 0.08]]} />
    <Lights warm="#ffb8a8" />
    <Floor kind="tile" a="#241214" b="#1b0e0e" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e1414" line={0} />
    <Glow p={[3.2, 4.5, -4.0]} r={2.6} color="#ff5a3a" o={muzzle} />
    <Person p={[5.8, 0, -3.0]} h={3.9} look={caples} f={f} pose={{ mood: "angry", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Person p={[-4.2, 0, -2.4]} h={3.85} look={deputy1} f={f} pose={{ mood: "worry", arms: "chest", hunch: 0.4, lookX: 0.5, nerv: 0.4 }} />
    <Person p={[0.4, 0, -2.4]} h={3.8} look={deputy2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.4 }} />
    <Person p={[-6.8, 0, -2.4]} h={3.85} look={sheriff} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Plant p={[8.6, 0, -4.4]} />
    {bK > 0.02 && t < 38.92 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "FOUR DEPUTIES HIT", s: 68, c: "#ff6a7a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="TWO NEEDED SURGERY" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S6 42.12 – 52.47  the vest held + all four hostages out alive =================== */
const K6: Key[] = [
  { t: 42.12, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 52.47, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 43.18, 43.73, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 48.83, 49.38, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[43.2, 0.08]]} />
    <Lights warm="#c9e8d8" />
    <Floor kind="tile" a="#14261c" b="#0e1d15" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d3026" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={4.0} color="#2fd46a" o={0.25} />
    {/* deputy centre with a vest plate on his chest */}
    <Person p={[0, 0, -2.6]} h={3.9} look={deputy1} f={f} pose={{ mood: "smile", arms: "chest", lookX: 0 }} />
    <Box p={[0, 2.4, -2.5]} s={[1.3, 0.9, 0.1]} color="#c9a227" line={2} />
    <Person p={[-5.6, 0, -2.4]} h={3.7} look={mother} f={f} pose={{ mood: "smile", arms: "down", lookX: 0.5 }} />
    <Person p={[-3.2, 0, -2.4]} h={2.3} look={kid1} f={f} pose={{ mood: "smile", arms: "up", lookX: 0.5 }} />
    <Person p={[3.4, 0, -2.4]} h={2.1} look={kid2} f={f} pose={{ mood: "smile", arms: "up", lookX: -0.5 }} />
    <Person p={[5.6, 0, -2.4]} h={2.5} look={kid3} f={f} pose={{ mood: "smile", arms: "down", lookX: -0.5 }} />
    <Person p={[7.6, 0, -2.8]} h={3.8} look={deputy2} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 48.83 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "THE VEST HELD", s: 68, c: "#8affc1" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="ALL FOUR OUT ALIVE" color="#2fd46a" /></group> : null}
  </>);
};

/* =================== S7 52.47 – 62.83  gunman killed, public safe + close =================== */
const K7: Key[] = [
  { t: 52.47, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 62.83, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 52.47, 53.02, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 56.2, 56.75, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 61.27, 61.82, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <House p={[0, 0, -6.6]} s={1.15} lit={false} />
    <Person p={[-5.4, 0, -2.4]} h={3.85} look={sheriff} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -2.4]} h={3.8} look={deputy2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 56.2 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "GUNMAN KILLED", s: 68, c: "#ff6a7a" }]} /></group> : null}
    {sK > 0.02 && t < 61.27 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="PUBLIC IS SAFE NOW" color="#2fd46a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.0, -9.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 7.49, 17.50, 26.87, 31.21, 42.12, 52.47, 62.83];
export const TdnV49: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#130e1d">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1b140c" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1b0e0e" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0c1524" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1b0e0e" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0e1d15" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#121c30" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 7.49 ? "rgba(255,200,110,.06)" : t < 17.50 ? "rgba(255,200,110,.06)" : t < 26.87 ? "rgba(255,120,110,.06)" : t < 31.21 ? "rgba(120,190,255,.06)" : t < 42.12 ? "rgba(255,120,110,.06)" : t < 52.47 ? "rgba(120,255,170,.06)" : "rgba(120,170,255,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
