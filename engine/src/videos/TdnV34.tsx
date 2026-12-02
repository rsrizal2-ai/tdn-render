// TDN v34 — "RD-250: The Engine That Could Put America in Range":
// Western officials tell the Wall Street Journal (2 Dec 2026) that
// Russian missile experts are helping Iran build key components of
// intercontinental ballistic missiles. Engineers from Roscosmos, its
// rocket-making units and the arms-export agency work with Iranian
// officials on longer-range rocket engines. At the centre: the RD-250,
// a Soviet-designed engine powering some Russian ICBMs. Iran got the
// design from North Korea in 2011; with help from NPO Energomash, the
// Roscosmos unit that designed it, Iran first tested the engine in
// March 2025. In late June 2026 Iranian officials travelled to Russia
// to work with NPO Technomash on the Simorgh launcher and its successor
// Sarir; officials say RD-250 + Sarir is the fastest path to a missile
// that could threaten the US. Caveats kept in the script: Iran is still
// years away; no evidence of help with guidance technology.
// Sources: WSJ 2 Dec 2026; JFeed / Clash Report / EuropeSays /
// WarfarePress summaries of the WSJ report, 2 Dec 2026. Verified 3 Dec 2026.
// CAUTION: claims rest on unnamed Western officials; neither Moscow nor
// Tehran has confirmed them — the script says "officials tell" / "officials
// say" throughout. No verdict, no claim Iran HAS an ICBM.
// 9:16 720x1280 30fps, 2173 frames (72.35 s voiceover). Production only — parent releases.
// CUTS = [0, 7.16, 14.72, 22.62, 32.87, 40.27, 56.66, 72.35].
// S1 hook / S2 the WSJ report / S3 the engineers / S4 the engine + 2011 /
// S5 Energomash + first test / S6 June trip + fastest path / S7 years away + closing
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

const russian: Look = { skin: "#e8b98d", body: "#2f3a4a", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#8a8f9c", shoe: "#0c0c12" };
const iranian: Look = { skin: "#d9a06a", body: "#1d2f4d", outfit: "suit", tie: "#2fd46a", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const reporter: Look = { skin: "#f2c894", body: "#5e2a2a", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#3a2c1c", shoe: "#1b1b2a" };
const engineer: Look = { skin: "#c98f5f", body: "#3a4a2a", outfit: "shirt", hair: "short", hairColor: "#4a4a55", shoe: "#23231f" };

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

/* ---------- shared props ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
/* a rocket-engine nozzle: bell + glow, standing on a test stand */
const EngineNozzle: React.FC<{ p: V3; s?: number; flame?: number }> = ({ p, s = 1, flame = 0 }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 3.4, 0]} rt={0.55} rb={0.55} h={1.6} color="#8a8f9c" line={2} />
    <Cyl p={[0, 2.2, 0]} rt={0.55} rb={1.35} h={2.4} color="#5a6a7a" line={2} />
    <Cyl p={[0, 0.9, 0]} rt={1.35} rb={1.7} h={0.9} color="#3a4a5a" line={2} />
    {flame > 0.02 ? <group scale={[1, flame, 1]}>
      <Cyl p={[0, -0.6, 0]} rt={1.1} rb={0.15} h={2.6} color="#ffb03a" line={0} />
      <Cyl p={[0, -0.9, 0]} rt={0.7} rb={0.1} h={2.0} color="#fff3c4" line={0} />
      <Glow p={[0, -0.4, 0]} r={2.6} color="#ffb03a" o={0.5} />
    </group> : null}
    <Box p={[-1.9, 0.4, 0]} s={[0.5, 0.9, 1.4]} color="#2c2c38" line={2} />
    <Box p={[1.9, 0.4, 0]} s={[0.5, 0.9, 1.4]} color="#2c2c38" line={2} />
  </group>
);

/* =================== S1 0 – 7.16  hook: RD-250 =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 3.2, 15.0], look: [0, 4.2, -6], fov: 62 },
  { t: 7.16, pos: [0, 3.6, 13.2], look: [0, 4.2, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const rK = seg(t, 4.3, 4.85, Easing.out(Easing.back(1.7)));
  const mK = seg(t, 5.5, 6.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2c1218" line={0} />
    <Glow p={[0, 6.5, -9.5]} r={5.0} color="#e5233a" o={0.28} />
    <EngineNozzle p={[0, 0, -5.4]} s={1.05} flame={seg(t, 0.6, 1.4)} />
    <Person p={[-5.2, 0, -3.4]} h={3.8} look={russian} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.2, 0, -3.4]} h={3.8} look={iranian} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.25 }} />
    <Sign p={[0, 17.4, -12]} s={[11.2, 0.95]} text="DECEMBER 2, 2026" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" />
    {bK > 0.02 && t < 4.3 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "RD-250", s: 150, c: "#ff9a8a" }]} /></group> : null}
    {rK > 0.02 && t < 5.5 ? <group position={[0, 13.4, -11]} scale={[rK, rK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "COULD PUT AMERICA", s: 64, c: "#ff9a8a" }, { t: "IN RANGE", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {mK > 0.02 ? <group position={[0, 9.6, -10.2]} scale={[mK, mK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="THE STORY STARTS IN MOSCOW" bg="#101828" fg="#ffd36a" size={64} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S2 7.16 – 14.72  the WSJ report =================== */
const K2: Key[] = [
  { t: 7.16, pos: [1.2, 5.2, 16.0], look: [0, 4.0, -6], fov: 60 },
  { t: 14.72, pos: [-1.2, 4.4, 14.0], look: [0, 4.0, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const sK = seg(t, 7.4, 7.95, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 9.5, 10.05, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 12.1, 12.65, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[9.6, 0.08]]} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* a giant front page as the backdrop */}
    <CanvasPlane p={[0, 7.2, -9.6]} s={[10.5, 6.4]} px={[768, 470]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#f5f2e8"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#14141f"; c.textAlign = "center"; c.font = "900 72px Inter, Arial";
      c.fillText("THE WALL STREET", W / 2, 84); c.fillText("JOURNAL", W / 2, 164);
      c.strokeStyle = "#14141f"; c.lineWidth = 6; c.beginPath(); c.moveTo(60, 200); c.lineTo(W - 60, 200); c.stroke();
      c.fillStyle = "#5a5a6a"; for (let i = 0; i < 5; i++) c.fillRect(60, 230 + i * 42, W - 120 - (i % 2) * 140, 16);
    }} />
    <Person p={[-4.6, 0, -3.2]} h={3.85} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -3.2]} h={3.8} look={russian} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.25 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {sK > 0.02 && t < 9.5 ? <group position={[0, 13.6, -11]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="WESTERN OFFICIALS SAY" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" /></group> : null}
    {bK > 0.02 && t < 12.1 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "RUSSIAN EXPERTS", s: 68, c: "#ff9a8a" }, { t: "HELPING IRAN", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 10.0, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "KEY COMPONENTS OF", s: 60, c: "#ffd36a" }, { t: "INTERCONTINENTAL MISSILES", s: 48, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 14.72 – 22.62  the engineers: Roscosmos + arms-export =================== */
const K3: Key[] = [
  { t: 14.72, pos: [-1.4, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 22.62, pos: [1.4, 4.2, 13.6], look: [0, 4.0, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 15.1, 15.65, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 19.6, 20.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[15.2, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    {/* factory floor: a crane lifts a second engine */}
    <Box p={[0, 9.6, -8.8]} s={[14, 0.8, 1.0]} color="#c9a227" line={2} />
    <Box p={[4.2, 7.6, -8.8]} s={[0.5, 4.4, 0.5]} color="#8a8f9c" line={1} />
    <EngineNozzle p={[0, 2.6, -7.6]} s={0.72} flame={0} />
    <Box p={[-4.4, 0.9, -5.4]} s={[3.2, 1.8, 1.6]} color="#3a2c1c" line={2} />
    <CanvasPlane p={[-4.4, 2.6, -4.5]} s={[2.8, 1.5]} px={[256, 138]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.strokeStyle = "#38b6d9"; c.lineWidth = 5; c.beginPath(); c.moveTo(20, 120); c.lineTo(128, 20); c.lineTo(236, 120); c.stroke(); c.fillStyle = "#8ae8ff"; c.font = "900 34px Inter, Arial"; c.textAlign = "center"; c.fillText("BLUEPRINT", W / 2, H - 12); }} />
    <Person p={[-3.2, 0, -2.6]} h={3.85} look={engineer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[3.2, 0, -2.6]} h={3.8} look={iranian} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Person p={[5.6, 0, -3.4]} h={3.8} look={russian} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 19.6 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "ROSCOSMOS", s: 76, c: "#8ae8ff" }, { t: "+ ARMS-EXPORT AGENCY", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -10.2]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="ENGINES FOR LONGER-RANGE ROCKETS" bg="#101828" fg="#ffd36a" size={56} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S4 22.62 – 32.87  the engine + North Korea 2011 =================== */
const K4: Key[] = [
  { t: 22.62, pos: [0, 3.4, 14.6], look: [0, 4.4, -6], fov: 62 },
  { t: 32.87, pos: [0, 3.8, 13.0], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 23.6, 24.15, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 30.6, 31.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[23.7, 0.09]]} />
    <Lights warm="#ffb03a" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2c1218" line={0} />
    <Glow p={[0, 7.0, -9.5]} r={4.5} color="#ffb03a" o={0.3} />
    <EngineNozzle p={[0, 0, -5.2]} s={1.15} flame={seg(t, 24.0, 24.9)} />
    <Person p={[-5.4, 0, -3.2]} h={3.85} look={engineer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -3.2]} h={3.8} look={iranian} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.25 }} />
    {bK > 0.02 && t < 30.6 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "SOVIET-DESIGNED ENGINE", s: 60, c: "#ffd36a" }, { t: "POWERS RUSSIA'S ICBMS", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -10.2]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="THE DESIGN CAME FROM NORTH KOREA · 2011" bg="#0d2f47" fg="#8ae8ff" size={52} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S5 32.87 – 40.27  Energomash + first test March 2025 =================== */
const K5: Key[] = [
  { t: 32.87, pos: [1.2, 4.4, 15.4], look: [0, 4.0, -6], fov: 60 },
  { t: 40.27, pos: [-1.2, 4.2, 13.8], look: [0, 4.0, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const sK = seg(t, 33.6, 34.15, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 37.6, 38.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[37.7, 0.09]]} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#0d2f47" b="#0a2438" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d3a52" line={0} />
    <Calendar p={[0, 7.2, -7.2]} month="MARCH" day="2025" s={2.0} mark="X" markK={1} />
    <Box p={[-5.6, 1.0, -5.4]} s={[2.6, 2.0, 1.4]} color="#2a1846" line={2} />
    <CanvasPlane p={[-5.6, 2.9, -4.6]} s={[2.2, 1.2]} px={[256, 140]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#8ae8ff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 56px Inter, Arial"; c.fillText("TEST 1", W / 2, H / 2); }} />
    <Person p={[-3.0, 0, -2.6]} h={3.85} look={russian} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[3.0, 0, -2.6]} h={3.8} look={engineer} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Person p={[5.8, 0, -3.4]} h={3.8} look={iranian} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {sK > 0.02 && t < 37.6 ? <group position={[0, 13.6, -11]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="NPO ENERGOMASH" bg="#101828" fg="#ffd36a" size={96} frame="#c9a227" /></group> : null}
    {bK > 0.02 ? <group position={[0, 10.0, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "FIRST TEST", s: 76, c: "#ff9a8a" }, { t: "MARCH 2025", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 40.27 – 56.66  June trip + Simorgh/Sarir + fastest path =================== */
const K6: Key[] = [
  { t: 40.27, pos: [0, 4.6, 16.4], look: [0, 4.0, -6], fov: 60 },
  { t: 56.66, pos: [0, 4.2, 14.4], look: [0, 4.0, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 41.0, 41.55, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 44.6, 45.15, Easing.out(Easing.back(1.7)));
  const pK = seg(t, 50.5, 51.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[50.6, 0.09]]} />
    <Lights warm="#d9c9ff" />
    <Floor kind="tile" a="#1d1426" b="#150e1d" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241430" line={0} />
    {/* two rockets side by side: Simorgh (built) and Sarir (blueprint) */}
    <CanvasPlane p={[-3.4, 6.4, -8.6]} s={[4.6, 6.2]} px={[360, 484]} frame="#38b6d9" draw={(c, W, H) => {
      c.fillStyle = "#0d2f47"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#f5f7fa"; c.beginPath(); c.moveTo(W / 2, 30); c.lineTo(W / 2 + 52, 130); c.lineTo(W / 2 + 52, 380); c.lineTo(W / 2 - 52, 380); c.lineTo(W / 2 - 52, 130); c.closePath(); c.fill();
      c.fillStyle = "#e5233a"; c.fillRect(W / 2 - 52, 300, 104, 40);
      c.fillStyle = "#ffb03a"; c.beginPath(); c.moveTo(W / 2 - 40, 380); c.lineTo(W / 2, 460); c.lineTo(W / 2 + 40, 380); c.closePath(); c.fill();
      c.fillStyle = "#8ae8ff"; c.font = "900 44px Inter, Arial"; c.textAlign = "center"; c.fillText("SIMORGH", W / 2, H - 18);
    }} />
    <CanvasPlane p={[3.4, 6.4, -8.6]} s={[4.6, 6.2]} px={[360, 484]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#101828"; c.fillRect(0, 0, W, H);
      c.strokeStyle = "#ffd36a"; c.lineWidth = 5; c.setLineDash([14, 10]);
      c.beginPath(); c.moveTo(W / 2, 30); c.lineTo(W / 2 + 52, 130); c.lineTo(W / 2 + 52, 380); c.lineTo(W / 2 - 52, 380); c.lineTo(W / 2 - 52, 130); c.closePath(); c.stroke();
      c.setLineDash([]);
      c.fillStyle = "#ffd36a"; c.font = "900 44px Inter, Arial"; c.textAlign = "center"; c.fillText("SARIR", W / 2, H - 18);
      c.fillStyle = "#f5f7fa"; c.font = "900 34px Inter, Arial"; c.fillText("PLANNED", W / 2, 250);
    }} />
    <Person p={[-5.6, 0, -3.2]} h={3.85} look={iranian} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -3.2]} h={3.8} look={russian} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 44.6 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "JUNE: IRANIAN OFFICIALS", s: 56, c: "#ffd36a" }, { t: "IN RUSSIA", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 50.5 ? <group position={[0, 9.6, -10.2]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="NPO TECHNOMASH · SIMORGH → SARIR" bg="#0d2f47" fg="#8ae8ff" size={52} frame="#38b6d9" /></group> : null}
    {pK > 0.02 ? <group position={[0, 13.6, -11]} scale={[pK, pK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "FASTEST PATH", s: 76, c: "#ff9a8a" }, { t: "TO A MISSILE", s: 68, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S7 56.66 – 72.35  years away + Hormuz + closing =================== */
const K7: Key[] = [
  { t: 56.66, pos: [0, 4.4, 15.6], look: [0, 4.0, -6], fov: 60 },
  { t: 72.35, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 57.1, 57.65, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 60.6, 61.15, Easing.out(Easing.back(1.7)));
  const hK = seg(t, 65.0, 65.55, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 71.0, 71.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* the Strait of Hormuz: a narrow sea lane with ships */}
    <CanvasPlane p={[0, 6.8, -8.8]} s={[11.0, 4.6]} px={[1024, 428]} frame="#38b6d9" draw={(c, W, H) => {
      c.fillStyle = "#0d2f47"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#8a6a4a"; c.fillRect(0, 0, W, 110); c.fillRect(0, H - 110, W, 110);
      c.fillStyle = "#38b6d9"; c.fillRect(0, 110, W, H - 220);
      c.fillStyle = "#f5f7fa"; for (let i = 0; i < 3; i++) { const x = 180 + i * 320; c.fillRect(x, 210, 150, 46); c.fillRect(x + 40, 170, 70, 40); }
      c.fillStyle = "#ffd36a"; c.font = "900 52px Inter, Arial"; c.textAlign = "center"; c.fillText("STRAIT OF HORMUZ", W / 2, 62);
      c.fillStyle = "#8ae8ff"; c.font = "900 40px Inter, Arial"; c.fillText("A FIFTH OF THE WORLD'S OIL PASSED HERE", W / 2, H - 40);
    }} />
    <Person p={[-4.2, 0, -3.0]} h={3.85} look={reporter} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, nerv: 0.25 }} />
    <Person p={[4.2, 0, -3.0]} h={3.8} look={russian} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Ball p={[0, 9.8, -6.0]} r={0.5} color="#ffd36a" />
    <Glow p={[0, 9.8, -6.0]} r={2.2} color="#ffd36a" o={0.4} />
    {bK > 0.02 && t < 60.6 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "STILL YEARS AWAY", s: 72, c: "#8affc1" }]} /></group> : null}
    {sK > 0.02 && t < 65.0 ? <group position={[0, 10.0, -10]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "NO GUIDANCE", s: 72, c: "#ffd36a" }, { t: "TECHNOLOGY", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {hK > 0.02 && t < 71.0 ? <group position={[0, 13.6, -11]} scale={[hK, hK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "A NEW LEVEL", s: 72, c: "#ff9a8a" }, { t: "OF RUSSIAN SUPPORT", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.0, -9.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 7.16, 14.72, 22.62, 32.87, 40.27, 56.66, 72.35];
export const TdnV34: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1b0d0f">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#121c30" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#182338" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1b0d0f" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a2438" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#150e1d" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#121c30" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 7.16 ? "rgba(255,80,60,.07)" : t < 14.72 ? "rgba(120,190,255,.06)" : t < 22.62 ? "rgba(255,200,110,.06)" : t < 32.87 ? "rgba(255,140,60,.07)" : t < 40.27 ? "rgba(120,190,255,.06)" : t < 56.66 ? "rgba(150,90,255,.06)" : "rgba(255,200,110,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
