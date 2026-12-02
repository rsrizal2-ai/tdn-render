// TDN v37 — "Europe Bought More Electrics Than Petrol — For a Full Year":
// Battery-electric cars outsold petrol-only cars across the EU for the
// first time over a 12-month period ending October 2026 (Ember EV Sales
// Data Tracker, published 2 Dec 2026): 2.6M BEVs vs 2.5M petrol; BEV
// +49%, petrol -20%; shares 23% vs 22%. ACEA Jan-Oct 2026: BEV
// 2,211,071 (+50.0%) vs petrol 1,962,607 (-20.1%), a gap of 248,464.
// Electrics led every month June-October; from August they outsold
// petrol and diesel combined. October share 29.6%; September record
// 29.7%. Germany and France drove 61% of BEV growth; electrics outsold
// petrol in 12 of 27 member states; Denmark BEV share 81.3%. Hybrids
// still the biggest segment (36% Jan-Oct) but they burn petrol. Twist:
// battery cars are still under 3% of all cars on European roads.
// Sources: Ember (2 Dec 2026) via Softonic/baba-int; ACEA release
// 24 Nov 2026. Verified 3 Dec 2026.
// 9:16 720x1280 30fps, 1990 frames (66.25 s voiceover). Production only — parent releases.
// CUTS = [0, 8.88, 18.63, 33.15, 46.10, 56.54, 66.25].
// S1 hook / S2 the Ember numbers / S3 ACEA + hybrids /
// S4 the momentum / S5 the map / S6 the twist + close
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

const dealer: Look = { skin: "#e8b98d", body: "#1d2f4d", outfit: "suit", tie: "#2fd46a", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const driver: Look = { skin: "#d9a06a", body: "#c0643a", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#1b1b2a" };
const analyst: Look = { skin: "#f2c894", body: "#2a3a5e", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const traveller: Look = { skin: "#c98f5f", body: "#5e2a2a", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#3a2c1c", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as TdnV33) ---------- */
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

/* ---------- shared props (same pattern as TdnV33) ---------- */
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
/* a simple toon car: body, cabin, four wheels; EV glows green, petrol puffs grey */
const ToonCar: React.FC<{ p: V3; color: string; ev?: boolean; flip?: boolean; t: number }> = ({ p, color, ev, flip, t }) => {
  const puff = ev ? 0 : 0.5 + 0.5 * Math.sin(t * 3.1);
  return (
    <group position={p} scale={[flip ? -1 : 1, 1, 1]}>
      <Box p={[0, 0.75, 0]} s={[2.7, 0.85, 1.25]} color={color} line={2} />
      <Box p={[-0.2, 1.45, 0]} s={[1.5, 0.65, 1.1]} color={ev ? "#8affc1" : "#c9d4e8"} line={2} />
      {[[-0.9, 0.62], [0.9, 0.62], [-0.9, -0.62], [0.9, -0.62]].map(([x, z], i) => (
        <Cyl key={i} p={[x, 0.32, z]} rt={0.32} h={0.18} color="#14141f" line={1} rot={[Math.PI / 2, 0, 0]} />
      ))}
      {ev ? <Glow p={[1.45, 0.75, 0]} r={0.5} color="#2fd46a" o={0.6} /> : null}
      {ev ? null : <Ball p={[-1.6, 1.35, 0]} r={0.28 + puff * 0.14} color="#8a8f9c" ink={0.02} />}
    </group>
  );
};

/* =================== S1 0 – 8.88  hook: 2.6M electric vs 2.5M petrol =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.6, 17.5], look: [0, 3.8, -6], fov: 60 },
  { t: 8.88, pos: [0, 4.4, 15.5], look: [0, 3.8, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 4.6, 5.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.09]]} />
    <Lights warm="#d8ffd8" />
    <Floor kind="tile" a="#12261c" b="#0d1d15" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1a2e22" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={4.0} color="#2fd46a" o={0.3} />
    <ToonCar p={[-3.4, 0, -4.2]} color="#2fd46a" ev t={t} />
    <ToonCar p={[3.4, 0, -4.2]} color="#5a6a7a" t={t} />
    <Person p={[-5.8, 0, -2.4]} h={3.85} look={dealer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.8, 0, -2.4]} h={3.8} look={driver} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.3 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    <Sign p={[0, 17.4, -12]} s={[11.2, 0.95]} text="EMBER — DECEMBER 2" bg="#101828" fg="#8affc1" size={76} frame="#2fd46a" />
    {bK > 0.02 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "2.6M ELECTRIC", s: 72, c: "#8affc1" }, { t: "2.5M PETROL", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.2, -10.2]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="FIRST TIME EVER" color="#2fd46a" /></group> : null}
  </>);
};

/* =================== S2 8.88 – 18.63  the Ember numbers: 23% vs 22% =================== */
const K2: Key[] = [
  { t: 8.88, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 18.63, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const prog = clamp(seg(t, 12.3, 17.5));
  const bK = seg(t, 14.85, 15.4, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 12.2, 12.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[14.9, 0.08]]} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#14263e" b="#101e33" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* two bars grow: electric 23% vs petrol 22% */}
    <CanvasPlane p={[0, 5.6, -8.4]} s={[10.5, 6.2]} px={[900, 531]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#0d1524"; c.fillRect(0, 0, W, H);
      c.strokeStyle = "#22314e"; c.lineWidth = 2;
      for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(0, (H / 4) * i); c.lineTo(W, (H / 4) * i); c.stroke(); }
      const base = H - 90, maxH = 330;
      const evH = maxH * 0.92 * prog, ptH = maxH * 0.88 * prog;
      c.fillStyle = "#2fd46a"; c.fillRect(180, base - evH, 190, evH);
      c.fillStyle = "#8a8f9c"; c.fillRect(530, base - ptH, 190, ptH);
      c.fillStyle = "#8affc1"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 72px Inter, Arial";
      c.fillText("23%", 275, base - evH - 52);
      c.fillStyle = "#f5f7fa"; c.fillText("22%", 625, base - ptH - 52);
      c.fillStyle = "#8affc1"; c.font = "900 44px Inter, Arial"; c.fillText("ELECTRIC", 275, H - 44);
      c.fillStyle = "#c9d4e8"; c.fillText("PETROL", 625, H - 44);
    }} />
    <Person p={[-5.6, 0, -2.6]} h={3.85} look={analyst} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -2.6]} h={3.8} look={driver} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {sK > 0.02 && t < 14.85 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="12 MONTHS TO OCTOBER" bg="#101828" fg="#8ae8ff" size={84} frame="#38b6d9" /></group> : null}
    {bK > 0.02 ? <group position={[0, 10.2, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "ELECTRIC 23%", s: 68, c: "#8affc1" }, { t: "PETROL 22%", s: 68, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 18.63 – 33.15  ACEA: beat by ~250,000; hybrids burn petrol =================== */
const K3: Key[] = [
  { t: 18.63, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 33.15, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 23.8, 24.35, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 19.0, 19.55, Easing.out(Easing.back(1.7)));
  const hK = seg(t, 31.4, 31.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[23.9, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    {/* two registration stacks: the electric pile towers over petrol */}
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <Box key={i} p={[-3.6 + (i % 2) * 0.3, 0.35 + i * 0.7, -5.6]} s={[3.4, 0.65, 2.4]} color={i % 2 ? "#cfe8d4" : "#f5f7fa"} line={1} />
    ))}
    {[0, 1, 2, 3, 4].map((i) => (
      <Box key={i} p={[3.6 + (i % 2) * 0.3, 0.35 + i * 0.7, -5.6]} s={[3.4, 0.65, 2.4]} color={i % 2 ? "#9aa2b0" : "#c9d4e8"} line={1} />
    ))}
    <CanvasPlane p={[-3.6, 5.6, -4.9]} s={[2.6, 1.4]} px={[256, 138]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#2fd46a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 56px Inter, Arial"; c.fillText("2.21M", W / 2, H / 2); }} />
    <CanvasPlane p={[3.6, 4.2, -4.9]} s={[2.6, 1.4]} px={[256, 138]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#8a8f9c"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 56px Inter, Arial"; c.fillText("1.96M", W / 2, H / 2); }} />
    <Person p={[-2.6, 0, -2.6]} h={3.85} look={analyst} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[2.6, 0, -2.6]} h={3.8} look={dealer} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[8.6, 0, -4.4]} />
    {sK > 0.02 && t < 23.8 ? <group position={[0, 13.6, -11]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="A C E A — JAN TO OCT" bg="#101828" fg="#ffd36a" size={96} frame="#c9a227" /></group> : null}
    {bK > 0.02 && t < 31.4 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "ELECTRICS BEAT PETROL", s: 60, c: "#8affc1" }, { t: "BY ~250,000 CARS", s: 60, c: "#ffd36a" }]} /></group> : null}
    {hK > 0.02 ? <group position={[0, 9.6, -10.2]} scale={[hK, hK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="HYBRIDS BURN PETROL TOO" color="#c9a227" /></group> : null}
  </>);
};

/* =================== S4 33.15 – 46.10  momentum: led every month, record September =================== */
const K4: Key[] = [
  { t: 33.15, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 46.10, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 34.9, 35.45, Easing.out(Easing.back(1.7)));
  const rK = seg(t, 43.0, 43.55, Easing.out(Easing.back(1.7)));
  const months = ["JUN", "JUL", "AUG", "SEP", "OCT"];
  return (<>
    <Cam t={t} keys={K4} impacts={[[35.0, 0.08]]} />
    <Lights warm="#d8c9ff" />
    <Floor kind="tile" a="#1d1426" b="#150e1d" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241430" line={0} />
    {/* five month tiles light up green one by one, June to October */}
    {months.map((m, i) => {
      const on = clamp(seg(t, 34.9 + i * 1.1, 35.5 + i * 1.1));
      return (
        <CanvasPlane key={m} p={[-8.4 + i * 4.2, 6.4, -8.6]} s={[3.6, 3.6]} px={[256, 256]} frame={on > 0.5 ? "#2fd46a" : "#3a4a63"} draw={(c, W, H) => {
          c.fillStyle = on > 0.5 ? "#0d2f1a" : "#101828"; c.fillRect(0, 0, W, H);
          c.fillStyle = on > 0.5 ? "#8affc1" : "#5a7292"; c.textAlign = "center"; c.textBaseline = "middle";
          c.font = "900 64px Inter, Arial"; c.fillText(m, W / 2, H / 2 - 20);
          if (on > 0.5) { c.fillStyle = "#ffd36a"; c.font = "900 88px Inter, Arial"; c.fillText("✓", W / 2, H / 2 + 62); }
        }} />
      );
    })}
    <ToonCar p={[0, 0, -3.6]} color="#2fd46a" ev t={t} />
    <Person p={[-5.6, 0, -2.6]} h={3.85} look={driver} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -2.6]} h={3.8} look={dealer} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 43.0 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "LED EVERY MONTH", s: 64, c: "#8affc1" }, { t: "JUNE TO OCTOBER", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {rK > 0.02 ? <group position={[0, 10.0, -10]} scale={[rK, rK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "29.7% — RECORD", s: 68, c: "#ffd36a" }, { t: "SEPTEMBER", s: 68, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 46.10 – 56.54  the map: 12 of 27 countries, Denmark 8 in 10 =================== */
const K5: Key[] = [
  { t: 46.10, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 56.54, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 48.6, 49.15, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 52.4, 52.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[48.7, 0.08]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16233a" line={0} />
    {/* stylised Europe panel: 12 gold dots mark the countries where electrics lead */}
    <CanvasPlane p={[0, 6.2, -8.6]} s={[11.5, 7.0]} px={[1024, 623]} frame="#38b6d9" draw={(c, W, H) => {
      c.fillStyle = "#0d2f47"; c.fillRect(0, 0, W, H);
      c.strokeStyle = "rgba(138,232,255,.5)"; c.lineWidth = 4;
      c.beginPath(); c.moveTo(150, 480); c.quadraticCurveTo(280, 180, 520, 130); c.quadraticCurveTo(760, 90, 880, 240); c.quadraticCurveTo(940, 380, 820, 500); c.quadraticCurveTo(600, 570, 380, 540); c.quadraticCurveTo(220, 520, 150, 480); c.stroke();
      c.fillStyle = "#ffd36a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 44px Inter, Arial";
      c.fillText("E U R O P E", W / 2, 60);
      const dots: [number, number, string][] = [[330, 210, "DK"], [420, 300, "DE"], [330, 360, "FR"], [520, 230, ""], [620, 300, ""], [700, 380, ""], [450, 420, ""], [560, 450, ""], [680, 250, ""], [380, 470, ""], [780, 300, ""], [250, 300, ""]];
      for (const [x, y, lab] of dots) {
        c.fillStyle = "#ffd36a"; c.beginPath(); c.arc(x, y, 20, 0, 7); c.fill();
        c.strokeStyle = "#fff"; c.lineWidth = 4; c.beginPath(); c.arc(x, y, 20, 0, 7); c.stroke();
        if (lab) { c.fillStyle = "#f5f7fa"; c.font = "900 34px Inter, Arial"; c.fillText(lab, x, y - 44); }
      }
    }} />
    <Person p={[-5.6, 0, -2.6]} h={3.85} look={traveller} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -2.6]} h={3.8} look={analyst} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 52.4 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "12 OF 27", s: 76, c: "#8ae8ff" }, { t: "COUNTRIES", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {dK > 0.02 ? <group position={[0, 10.0, -10]} scale={[dK, dK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="DENMARK: 8 IN 10 ELECTRIC" bg="#0d2f1a" fg="#8affc1" size={72} frame="#2fd46a" /></group> : null}
  </>);
};

/* =================== S6 56.54 – 66.25  the twist: under 3% of cars on the road =================== */
const K6: Key[] = [
  { t: 56.54, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 66.25, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 57.9, 58.45, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 61.3, 61.85, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 64.8, 65.35, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* a night street: grey petrol cars everywhere, one glowing green EV */}
    <ToonCar p={[-4.6, 0, -4.6]} color="#5a6a7a" t={t} />
    <ToonCar p={[-1.2, 0, -5.2]} color="#6a5a4a" t={t} />
    <ToonCar p={[2.4, 0, -4.6]} color="#2fd46a" ev t={t} />
    <ToonCar p={[5.4, 0, -5.2]} color="#4a4a58" t={t} />
    <Person p={[-5.8, 0, -2.4]} h={3.85} look={driver} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.3 }} />
    <Person p={[5.8, 0, -2.4]} h={3.8} look={dealer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    {bK > 0.02 && t < 61.3 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "LESS THAN 3%", s: 76, c: "#ffd36a" }, { t: "OF CARS ON THE ROAD", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {qK > 0.02 && t < 64.8 ? <group position={[0, 13.6, -11]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "SHOWROOMS FLIPPED —", s: 60, c: "#8affc1" }, { t: "STREETS NEXT?", s: 60, c: "#ffd36a" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.0, -9.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 8.88, 18.63, 33.15, 46.10, 56.54, 66.25];
export const TdnV37: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0d1d15">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101e33" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1b140c" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#150e1d" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0f1624" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#121c30" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 8.88 ? "rgba(60,255,140,.06)" : t < 18.63 ? "rgba(120,190,255,.06)" : t < 33.15 ? "rgba(255,200,110,.06)" : t < 46.10 ? "rgba(150,90,255,.06)" : t < 56.54 ? "rgba(120,190,255,.06)" : "rgba(120,170,255,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
