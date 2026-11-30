// TDN v29 — "Estonia Shuts Its Entire Border With Russia — Today":
// Estonia closes all its road border crossings with Russia from 7 a.m. on
// 1 December 2026 — today — for at least six months. The closure follows
// an attempted arson attack on drone-maker Threod Systems near Tallinn on
// 14 Nov, which Estonia's security service (KAPO) says was ordered by
// Russia's GRU military intelligence; eight people were detained that
// night. Russia denies involvement and on 23 Nov its Foreign Ministry
// accused Estonia of actions "on the verge of triggering open war." The
// closure covers Narva-1, Narva-2, Koidula, Luhamaa and Saatse. About
// 444,000 people and 35,000 vehicles crossed the border in the first half
// of 2026. Payoff: the arsonists were caught before they could burn the
// factory — yet Estonia still shut the whole border, and Moscow answered
// with an "open war" warning.
// Sources: CNN 15 Nov 2026; EUobserver 20 Nov 2026. Verified 1 Dec 2026.
// CAUTION: the GRU attribution is Estonia's allegation — always "Estonia
// says / allegedly ordered by the GRU", with Russia's denial included.
// The closure was announced mid-November; the news peg is that it takes
// effect TODAY (1 Dec).
// 9:16 720x1280 30fps, 1837 frames (61.15 s voiceover). Production only — parent releases.
// CUTS = [0, 3.69, 14.13, 25.28, 36.50, 48.56, 61.15].
// S1 hook / S2 the closure / S3 the arson + GRU allegation /
// S4 detained + denial + open-war warning / S5 the crossings + the numbers /
// S6 the twist + the question
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Building, StreetLamp, Barrier } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const guard: Look = { skin: "#e8b98d", body: "#2f4a2a", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#1b1b2a" };
const official: Look = { skin: "#d9a06a", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const resident: Look = { skin: "#f2c894", body: "#c0643a", outfit: "shirt", hair: "short", hairColor: "#3a2c1c", shoe: "#23231f" };
const worker: Look = { skin: "#d9a87e", body: "#2f8f6e", outfit: "shirt", hair: "short", hairColor: "#4a4a55", shoe: "#1b1b2a" };

/* ---------- scene wrapper (same pattern as TdnV25) ---------- */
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

/* ---------- shared props ---------- */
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
/* Estonia flag: blue-black-white horizontal; Russia flag: white-blue-red */
const EstoniaFlag: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 0.55, 0]} s={[1.95, 0.55, 0.06]} color="#2f6fb2" line={1} />
    <Box p={[0, 0, 0]} s={[1.95, 0.55, 0.06]} color="#14141f" line={1} />
    <Box p={[0, -0.55, 0]} s={[1.95, 0.55, 0.06]} color="#f5f7fa" line={1} />
  </group>
);
const RussiaFlag: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 0.55, 0]} s={[1.95, 0.55, 0.06]} color="#f5f7fa" line={1} />
    <Box p={[0, 0, 0]} s={[1.95, 0.55, 0.06]} color="#2f6fb2" line={1} />
    <Box p={[0, -0.55, 0]} s={[1.95, 0.55, 0.06]} color="#e5233a" line={1} />
  </group>
);
/* a border checkpoint: booth + striped barrier arm + fence posts */
const Checkpoint: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[-4.6, 1.6, 0]} s={[2.6, 3.2, 2.4]} color="#2f6fb2" line={2} />
    <Box p={[-4.6, 3.4, 0]} s={[3.0, 0.5, 2.8]} color="#1d2a44" line={2} />
    <Box p={[-4.6, 1.8, 1.25]} s={[1.4, 1.2, 0.06]} color="#8ae8ff" line={1} />
    <Cyl p={[4.6, 1.8, 0]} rt={0.14} rb={0.18} h={3.6} color="#3a3a48" line={1} />
    <Box p={[0, 3.3, 0]} s={[8.6, 0.42, 0.42]} color="#e5233a" line={2} rot={[0, 0, -0.06]} />
    <Box p={[-2.2, 3.3, 0]} s={[1.4, 0.42, 0.44]} color="#f5f7fa" line={1} rot={[0, 0, -0.06]} />
    <Box p={[2.2, 3.3, 0]} s={[1.4, 0.42, 0.44]} color="#f5f7fa" line={1} rot={[0, 0, -0.06]} />
  </group>
);
/* deterministic smoke wisps: pure function of t and index */
const Smoke: React.FC<{ t: number; p?: V3 }> = ({ t, p = [0, 0, 0] }) => (
  <group position={p}>
    {Array.from({ length: 6 }, (_, i) => {
      const y = 2 + (((i * 1.7) + t * 0.9) % 6);
      const x = Math.sin(t * 0.7 + i * 1.9) * 0.8;
      return <Box key={i} p={[x + (i - 2.5) * 0.9, y, -0.5 - (i % 3) * 0.4]} s={[0.9 - i * 0.06, 0.9 - i * 0.06, 0.3]} color="#8a8f9c" line={0} />;
    })}
  </group>
);

/* =================== S1 0 – 3.69  hook: an entire NATO border slams shut =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 16.5], look: [0, 4.0, -6], fov: 60 },
  { t: 3.69, pos: [0, 4.2, 14.5], look: [0, 4.0, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 2.2, 2.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#2a2a33" b="#22222a" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3d2430" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={4.0} color="#ffd36a" o={0.35} />
    <Checkpoint p={[0, 0, -4.2]} />
    <Barrier p={[-7.2, 0, -2.6]} />
    <Barrier p={[7.2, 0, -2.6]} />
    <Cyl p={[-6.4, 3.2, -4.2]} rt={0.09} rb={0.09} h={6.4} color="#8a8f9c" line={1} />
    <EstoniaFlag p={[-6.4, 5.6, -4.2]} />
    <Cyl p={[6.4, 3.2, -4.2]} rt={0.09} rb={0.09} h={6.4} color="#8a8f9c" line={1} />
    <RussiaFlag p={[6.4, 5.6, -4.2]} />
    <Person p={[-2.2, 0, -2.8]} h={3.85} look={guard} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.4 }} />
    <Person p={[2.4, 0, -2.8]} h={3.7} look={resident} f={f} pose={{ mood: "worry", arms: "up", armK: 0.7, armR: [0.5, 1.2], lookX: -0.4, nerv: 0.35 }} />
    <Sign p={[0, 17.4, -12]} s={[10.4, 0.95]} text="ESTONIA — RUSSIA BORDER" bg="#101828" fg="#ffd36a" size={84} frame="#c9a227" />
    {bK > 0.02 ? <group position={[0, 13.2, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "TODAY: AN ENTIRE", s: 66, c: "#ff9a8a" }, { t: "NATO BORDER SLAMS SHUT", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.0, -10.2]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[10.8, 0.95]} text="DECEMBER 1 — 7 AM" bg="#0d2f47" fg="#8ae8ff" size={88} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S2 3.69 – 14.13  all five crossings, at least six months =================== */
const K2: Key[] = [
  { t: 3.69, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 14.13, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 3.9, 4.45, Easing.out(Easing.back(1.7)));
  const mK = seg(t, 7.8, 8.35, Easing.out(Easing.back(1.7)));
  const aK = seg(t, 10.57, 11.12, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[4.0, 0.08]]} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    {/* five crossing signposts in a row, each with its name */}
    {[["NARVA-1", -8.4], ["NARVA-2", -4.2], ["KOIDULA", 0], ["LUHAMAA", 4.2], ["SAATSE", 8.4]].map(([name, x], i) => (
      <group key={i} position={[x as number, 0, -5.0]}>
        <Cyl p={[0, 1.4, 0]} rt={0.09} rb={0.11} h={2.8} color="#8a8f9c" line={1} />
        <Sign p={[0, 3.1, 0]} s={[3.6, 0.8]} text={name as string} bg="#101828" fg="#f5f7fa" size={92} frame="#c9a227" />
      </group>
    ))}
    <Person p={[-2.6, 0, -2.6]} h={3.85} look={guard} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.4 }} />
    <Person p={[2.6, 0, -2.6]} h={3.7} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.3 }} />
    <StreetLamp p={[-9.0, 0, -3.6]} />
    <StreetLamp p={[9.0, 0, -3.6]} flip />
    {bK > 0.02 && t < 7.8 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "ALL 5 CROSSINGS", s: 76, c: "#8ae8ff" }, { t: "CLOSED", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {mK > 0.02 && t < 10.57 ? <group position={[0, 9.6, -10.2]} scale={[mK, mK, 1]}><Board p={[0, 0, 0]} w={11.8} bg="#1d1608" frame="#c9a227" lines={[{ t: "AT LEAST", s: 72, c: "#ffd36a" }, { t: "SIX MONTHS", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {aK > 0.02 ? <group position={[0, 6.2, -9.8]} scale={[aK, aK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="ANNOUNCED MID-NOVEMBER" bg="#101828" fg="#ffd36a" size={74} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S3 14.13 – 25.28  the arson attack on the drone maker =================== */
const K3: Key[] = [
  { t: 14.13, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 25.28, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 14.22, 14.77, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 17.5, 18.05, Easing.out(Easing.back(1.7)));
  const gK = seg(t, 22.36, 22.91, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[14.3, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    {/* the drone factory at night: a small drone on the roof, smoke rising, fire glow */}
    <Building p={[-6.4, 0, -7.6]} s={[6.4, 6.4, 4]} color="#3a2c1c" seed={5} />
    <Building p={[6.4, 0, -7.6]} s={[5.4, 5.2, 4]} color="#2c2c38" seed={9} />
    <Box p={[0, 1.6, -4.6]} s={[3.2, 3.2, 0.3]} color="#5a3a1e" line={2} />
    <CanvasPlane p={[0, 1.6, -4.4]} s={[2.8, 2.8]} px={[256, 256]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H);
      c.strokeStyle = "#f5f7fa"; c.lineWidth = 10;
      c.beginPath(); c.moveTo(W / 2 - 70, H / 2); c.lineTo(W / 2 + 70, H / 2); c.stroke();
      c.beginPath(); c.moveTo(W / 2, H / 2 - 50); c.lineTo(W / 2, H / 2 + 50); c.stroke();
      c.fillStyle = "#ffd36a"; c.beginPath(); c.arc(W / 2, H / 2, 26, 0, 7); c.fill();
    }} />
    <Smoke t={t} p={[-6.4, 4.5, -7.0]} />
    <Glow p={[-6.4, 5.0, -6.6]} r={4.0} color="#ff5a3c" o={0.4} />
    <Person p={[-3.2, 0, -2.8]} h={3.85} look={worker} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[3.6, 0, -2.8]} h={3.8} look={guard} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3, nerv: 0.3 }} />
    <Sign p={[0, 17.4, -12]} s={[10.8, 0.95]} text="THREOD SYSTEMS — NEAR TALLINN" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" />
    {bK > 0.02 && t < 17.5 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "ARSON ATTACK", s: 76, c: "#ff9a8a" }, { t: "NOVEMBER 14", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {dK > 0.02 && t < 22.36 ? <group position={[0, 9.8, -10.2]} scale={[dK, dK, 1]}><Sign p={[0, 0, 0]} s={[11.8, 0.95]} text="A DRONE MAKER" bg="#0d2f47" fg="#8ae8ff" size={88} frame="#38b6d9" /></group> : null}
    {gK > 0.02 ? <group position={[0, 6.4, -9.8]} scale={[gK, gK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#160d18" frame="#e5233a" lines={[{ t: "ESTONIA SAYS: ORDERED", s: 52, c: "#ff9a8a" }, { t: "BY RUSSIA'S GRU", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 25.28 – 36.50  detained, denied, open-war warning =================== */
const K4: Key[] = [
  { t: 25.28, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 36.50, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const dK = seg(t, 25.87, 26.42, Easing.out(Easing.back(2.2)));
  const rK = seg(t, 28.74, 29.29, Easing.out(Easing.back(1.7)));
  const wK = seg(t, 32.21, 32.76, Easing.out(Easing.back(2.2)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[28.8, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#1d1426" b="#150e1d" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241430" line={0} />
    {/* two officials face off across the room; a podium between them */}
    <Box p={[0, 1.1, -5.2]} s={[3.0, 2.2, 1.6]} color="#3a2c1c" line={2} />
    <Box p={[0, 2.4, -5.2]} s={[3.4, 0.3, 2.0]} color="#2c2c38" line={2} />
    <Person p={[-4.6, 0, -4.4]} h={3.85} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -4.4]} h={3.85} look={guard} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3, nerv: 0.3 }} />
    <Person p={[-1.8, 0, -2.6]} h={3.7} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4, nerv: 0.3 }} />
    <Person p={[2.4, 0, -2.6]} h={3.7} look={worker} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.3 }} />
    <Glow p={[0, 6.0, -8.0]} r={5.0} color="#ff5a3c" o={0.12} />
    {dK > 0.02 && t < 28.74 ? <group position={[0, 13.4, -11]} scale={[dK, dK, 1]}><Stamp p={[0, 0, 0]} w={10.8} text="8 DETAINED" color="#2fd46a" /></group> : null}
    {rK > 0.02 && t < 32.21 ? <group position={[0, 10.0, -10]} scale={[rK, rK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#38b6d9" lines={[{ t: "RUSSIA DENIES", s: 72, c: "#8ae8ff" }, { t: "ANY INVOLVEMENT", s: 62, c: "#f5f7fa" }]} /></group> : null}
    {wK > 0.02 ? <group position={[0, 6.6, -9.8]} scale={[wK, wK, 1]}><Stamp p={[0, 0, 0]} w={12.4} text="OPEN WAR WARNING" /></group> : null}
  </>);
};

/* =================== S5 36.50 – 48.56  the crossings + the numbers =================== */
const K5: Key[] = [
  { t: 36.50, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 48.56, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const pK = seg(t, 41.81, 42.36, Easing.out(Easing.back(1.7)));
  const vK = seg(t, 45.6, 46.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[41.9, 0.08]]} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    {/* a road queue: cars waiting at the closed gate, people standing by */}
    <Box p={[-4.6, 0.9, -3.4]} s={[3.4, 1.0, 1.6]} color="#b03a3a" line={2} />
    <Box p={[-4.8, 1.8, -3.4]} s={[1.8, 0.8, 1.4]} color="#8a2a2a" line={2} />
    <Box p={[0.6, 0.9, -3.8]} s={[3.4, 1.0, 1.6]} color="#2f6fb2" line={2} />
    <Box p={[0.4, 1.8, -3.8]} s={[1.8, 0.8, 1.4]} color="#1d4a7a" line={2} />
    <Box p={[5.6, 0.9, -3.4]} s={[3.4, 1.0, 1.6]} color="#c9a227" line={2} />
    <Box p={[5.4, 1.8, -3.4]} s={[1.8, 0.8, 1.4]} color="#8a6d1a" line={2} />
    <Person p={[-7.6, 0, -2.6]} h={3.8} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, nerv: 0.3 }} />
    <Person p={[7.8, 0, -2.6]} h={3.8} look={worker} f={f} pose={{ mood: "worry", arms: "up", armK: 0.6, armR: [0.5, 1.1], lookX: -0.5, nerv: 0.3 }} />
    <Barrier p={[-0.4, 0, -6.2]} />
    <Sign p={[0, 17.4, -12]} s={[11.6, 0.95]} text="FIRST HALF OF 2026" bg="#101828" fg="#ffd36a" size={84} frame="#c9a227" />
    {pK > 0.02 && t < 45.6 ? <group position={[0, 13.4, -11]} scale={[pK, pK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "444,000 PEOPLE", s: 76, c: "#8ae8ff" }, { t: "CROSSED THE BORDER", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {vK > 0.02 ? <group position={[0, 9.2, -10.2]} scale={[vK, vK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#1d1608" frame="#c9a227" lines={[{ t: "35,000 VEHICLES", s: 72, c: "#ffd36a" }, { t: "IN SIX MONTHS", s: 62, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 48.56 – 61.15  the twist + the question =================== */
const K6: Key[] = [
  { t: 48.56, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 61.15, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const cK = seg(t, 50.18, 50.73, Easing.out(Easing.back(1.7)));
  const yK = seg(t, 52.99, 53.54, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 57.32, 57.87, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 60.03, 60.58, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Checkpoint p={[0, 0, -4.2]} />
    <Cyl p={[-6.4, 3.2, -4.2]} rt={0.09} rb={0.09} h={6.4} color="#8a8f9c" line={1} />
    <EstoniaFlag p={[-6.4, 5.6, -4.2]} />
    <Cyl p={[6.4, 3.2, -4.2]} rt={0.09} rb={0.09} h={6.4} color="#8a8f9c" line={1} />
    <RussiaFlag p={[6.4, 5.6, -4.2]} />
    <Person p={[-2.6, 0, -2.8]} h={3.85} look={guard} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.4 }} />
    <Person p={[2.6, 0, -2.8]} h={3.8} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.3 }} />
    {cK > 0.02 && t < 52.99 ? <group position={[0, 13.4, -11]} scale={[cK, cK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "CAUGHT BEFORE", s: 68, c: "#8affc1" }, { t: "THEY COULD BURN IT", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {yK > 0.02 && t < 57.32 ? <group position={[0, 10.0, -10]} scale={[yK, yK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "YET THE BORDER", s: 68, c: "#ff9a8a" }, { t: "STILL SHUT", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {qK > 0.02 && t < 60.03 ? <group position={[0, 6.6, -9.6]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "BORDER CLOSURE —", s: 60, c: "#8ae8ff" }, { t: "OR SOMETHING BIGGER?", s: 56, c: "#ffd36a" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 3.4, -9.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 3.69, 14.13, 25.28, 36.50, 48.56, 61.15];
export const TdnV29: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#141d2e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#141f36" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#241a12" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d1426" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#141d2e" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0c1626" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 3.69 ? "rgba(255,200,110,.06)" : t < 14.13 ? "rgba(120,170,255,.06)" : t < 25.28 ? "rgba(255,120,60,.06)" : t < 36.50 ? "rgba(150,90,255,.06)" : t < 48.56 ? "rgba(120,170,255,.06)" : "rgba(255,200,110,.05)"} />
      {/* S1 chip: what this is */}
      {t > 0.4 && t < 2.6 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center" }}>
          <span style={{ display: "inline-block", background: "rgba(10,16,30,.88)", color: "#ffd36a", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 38, padding: "14px 26px", borderRadius: 18 }}>
            ESTONIA SHUTS BORDER WITH RUSSIA
          </span>
        </div>
      ) : null}
      <Captions />
    </AbsoluteFill>
  );
};
