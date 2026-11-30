// TDN v28 — "Foreign Troops Are Finally Entering Gaza — But Only for One Job":
// Israel's security cabinet on Sunday 30 Nov 2026 approved an "initial pilot"
// deployment of the US-backed International Stabilization Force (ISF) into
// Gaza, with one defined mission: disarming Hamas. The force, led by US Maj.
// Gen. Jasper Jeffers, is expected to eventually include 20,000 foreign
// soldiers plus 12,000 Palestinian police; US troops are not expected to enter
// Gaza. Reuters sources say foreign peacekeepers could enter as soon as
// January, with Morocco, Uganda, Burundi, Kosovo and Albania expected to
// contribute. Hamas said the move must not distract from Israel's other
// ceasefire obligations — a genuine ceasefire, aid, lifting the blockade, and
// a technocratic committee to run Gaza. The ceasefire has been in effect since
// October 2025, but attacks have continued. Reconstruction will not start
// until Hamas is fully disarmed. Deployment is APPROVED, not yet happened —
// framed as "approved / coming in January" throughout. Contributing countries
// are per unnamed sources ("sources say"). No real people are depicted; the
// general is a generic toon officer, never named on screen as a likeness.
// Sources: Reuters 30 Nov 2026; CBS News 30 Nov 2026. Verified 1 Dec 2026.
// 9:16 720x1280 30fps, 2024 frames (67.39 s voiceover). Production only — parent releases.
// CUTS = [0, 9.53, 19.88, 32.93, 42.26, 55.77, 67.39].
// S1 hook / S2 the approval / S3 the force / S4 January + contributors /
// S5 Hamas's answer / S6 the condition
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Building, StreetLamp, Barrier } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const peacekeeper: Look = { skin: "#e8b98d", body: "#2f6fb2", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#1b1b2a" };
const soldierA: Look = { skin: "#d9a87e", body: "#4a5d23", outfit: "shirt", hair: "short", hairColor: "#3a2c1c", shoe: "#23231f" };
const soldierB: Look = { skin: "#f2c894", body: "#5d6b2f", outfit: "shirt", hair: "short", hairColor: "#1b1b2a", shoe: "#14141f" };
const official: Look = { skin: "#eec39a", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#4a4a55", shoe: "#0c0c12" };
const resident: Look = { skin: "#c98f5f", body: "#8a5a32", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#1b1b2a" };

/* ---------- scene wrapper (same pattern as TdnV6–TdnV25) ---------- */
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
/* a blue-helmet peacekeeper marker: helmet disc + brim, worn by the lead figure */
const Helmet: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Ball p={[0, 0.35, 0]} r={0.62} color="#2f6fb2" s={[1, 0.62, 1]} ink={0.04} />
    <Cyl p={[0, 0.08, 0]} rt={0.78} rb={0.78} h={0.1} color="#245a94" line={1} />
  </group>
);
/* a map board for the force: coastline, Gaza zone, ISF arrow, police posts */
const MapBoard: React.FC<{ p: V3 }> = ({ p }) => (
  <CanvasPlane p={p} s={[13.0, 6.4]} px={[1024, 503]} frame="#38b6d9" draw={(c, W, H) => {
    c.fillStyle = "#0e1630"; c.fillRect(0, 0, W, H);
    /* sea on the left, land on the right, wavy coastline */
    c.fillStyle = "#1d3a52"; c.beginPath(); c.moveTo(0, 0); c.lineTo(300, 0);
    c.quadraticCurveTo(360, 150, 300, 260); c.quadraticCurveTo(250, 380, 320, H);
    c.lineTo(0, H); c.closePath(); c.fill();
    c.fillStyle = "#2a2f45"; c.beginPath(); c.moveTo(300, 0);
    c.quadraticCurveTo(360, 150, 300, 260); c.quadraticCurveTo(250, 380, 320, H);
    c.lineTo(W, H); c.lineTo(W, 0); c.closePath(); c.fill();
    c.strokeStyle = "#8ae8ff"; c.lineWidth = 4; c.beginPath(); c.moveTo(300, 0);
    c.quadraticCurveTo(360, 150, 300, 260); c.quadraticCurveTo(250, 380, 320, H); c.stroke();
    /* the Gaza zone: red dashed rectangle on the coast */
    c.strokeStyle = "#e5233a"; c.lineWidth = 5; c.setLineDash([16, 12]);
    c.strokeRect(330, 120, 300, 220); c.setLineDash([]);
    c.fillStyle = "#ff9a8a"; c.font = "900 64px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText("GAZA", 480, 230);
    /* ISF arrow pointing into the zone from the right */
    c.strokeStyle = "#38b6d9"; c.lineWidth = 10; c.beginPath(); c.moveTo(920, 230); c.lineTo(660, 230); c.stroke();
    c.fillStyle = "#38b6d9"; c.beginPath(); c.moveTo(640, 230); c.lineTo(700, 196); c.lineTo(700, 264); c.closePath(); c.fill();
    c.fillStyle = "#8ae8ff"; c.font = "900 56px Inter, Arial"; c.fillText("ISF", 880, 150);
    /* gold police posts */
    c.fillStyle = "#c9a227";
    for (const [x, y] of [[700, 380], [800, 400], [900, 380]]) { c.beginPath(); c.arc(x, y, 14, 0, 7); c.fill(); }
    c.fillStyle = "#ffd36a"; c.font = "900 44px Inter, Arial"; c.fillText("POLICE POSTS", 800, 450);
    c.fillStyle = "#8ae8ff"; c.textAlign = "left"; c.font = "900 44px Inter, Arial"; c.fillText("MEDITERRANEAN", 30, 460);
  }} />
);
const Street: React.FC<{ a?: string; b?: string }> = ({ a = "#2b3852", b = "#31405e" }) => (
  <>
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color={a} line={0} />
    <Building p={[-8.6, 0, -9.6]} s={[5.4, 9.5, 4]} color={b} seed={3} />
    <Building p={[8.6, 0, -9.6]} s={[5.4, 8.2, 4]} color={b} seed={7} />
    <StreetLamp p={[-6.8, 0, -4.2]} />
    <StreetLamp p={[6.8, 0, -4.2]} flip />
  </>
);

/* =================== S1 0 – 9.53  hook: twenty thousand troops, one mission =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 16.5], look: [0, 4.0, -6], fov: 60 },
  { t: 9.53, pos: [0, 4.2, 14.5], look: [0, 4.0, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.35, 0.9, Easing.out(Easing.back(1.7)));
  const mK = seg(t, 2.2, 2.75, Easing.out(Easing.back(1.7)));
  const yK = seg(t, 4.3, 4.85, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 7.0, 7.55, Easing.out(Easing.back(2.2)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[1.3, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#2a2118" b="#211a12" unit={2.6} w={60} d={52} />
    <Street a="#3d2c1e" b="#46331f" />
    {/* a checkpoint: barrier + two peacekeepers, a resident watching */}
    <Barrier p={[-5.8, 0, -3.4]} />
    <Person p={[-2.2, 0, -3.0]} h={3.9} look={peacekeeper} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.4 }} />
    <Person p={[2.6, 0, -3.4]} h={3.85} look={soldierA} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
    <Person p={[5.6, 0, -4.2]} h={3.7} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.3 }} />
    <Glow p={[0, 9, -10]} r={6} color="#ffd36a" o={0.18} />
    <Sign p={[0, 17.4, -12]} s={[8.4, 0.95]} text="GAZA" bg="#101828" fg="#ffd36a" size={96} frame="#c9a227" />
    {bK > 0.02 && t < 2.2 ? <group position={[0, 11.8, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "20,000 FOREIGN", s: 84, c: "#8ae8ff" }, { t: "TROOPS", s: 96, c: "#f5f7fa" }]} /></group> : null}
    {mK > 0.02 && t < 4.3 ? <group position={[0, 11.8, -11]} scale={[mK, mK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "ONE MISSION:", s: 72, c: "#ff9a8a" }, { t: "TAKE HAMAS'S GUNS", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {yK > 0.02 && t < 7.0 ? <group position={[0, 10.0, -10]} scale={[yK, yK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="AFTER A YEAR OF BLOCKING" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" /></group> : null}
    {sK > 0.02 ? <group position={[0, 6.6, -9.6]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={10.8} text="ISRAEL SAID YES" color="#2fd46a" /></group> : null}
  </>);
};

/* =================== S2 9.53 – 19.88  the approval: an initial pilot, one job =================== */
const K2: Key[] = [
  { t: 9.53, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 19.88, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const aK = seg(t, 10.2, 10.75, Easing.out(Easing.back(1.7)));
  const iK = seg(t, 14.3, 14.85, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 19.0, 19.5, Easing.out(Easing.back(2.2)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[10.3, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    {/* the cabinet table: a long table, officials seated behind it */}
    <Box p={[0, 1.1, -4.6]} s={[11.0, 0.5, 2.6]} color="#5a3a1e" line={2} />
    <Box p={[-4.6, 0.55, -4.6]} s={[0.5, 1.1, 2.4]} color="#3a2415" line={1} />
    <Box p={[4.6, 0.55, -4.6]} s={[0.5, 1.1, 2.4]} color="#3a2415" line={1} />
    <Person p={[-3.6, 1.35, -5.4]} h={3.6} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.3 }} />
    <Person p={[0, 1.35, -5.6]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0 }} />
    <Person p={[3.6, 1.35, -5.4]} h={3.6} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.3 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    <Sign p={[0, 17.4, -12]} s={[10.4, 0.95]} text="SUNDAY — SECURITY CABINET" bg="#101828" fg="#8ae8ff" size={76} frame="#38b6d9" />
    {aK > 0.02 && t < 14.3 ? <group position={[0, 13.4, -11]} scale={[aK, aK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "APPROVED:", s: 76, c: "#8affc1" }, { t: "INITIAL PILOT", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {iK > 0.02 && t < 19.0 ? <group position={[0, 9.8, -10.2]} scale={[iK, iK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "THE INTERNATIONAL", s: 60, c: "#8ae8ff" }, { t: "STABILIZATION FORCE", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {dK > 0.02 ? <group position={[0, 6.4, -9.6]} scale={[dK, dK, 1]}><Stamp p={[0, 0, 0]} w={11.4} text="DISARM HAMAS" /></group> : null}
  </>);
};

/* =================== S3 19.88 – 32.93  the force: Jeffers, 20,000 + 12,000, no US troops =================== */
const K3: Key[] = [
  { t: 19.88, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 32.93, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const jK = seg(t, 21.2, 21.75, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 25.6, 26.15, Easing.out(Easing.back(1.7)));
  const pK = seg(t, 28.0, 28.55, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 30.0, 30.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[25.6, 0.09]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* the general at the map board, flanked by two soldiers */}
    <MapBoard p={[0, 8.6, -10.2]} />
    <Person p={[0, 0, -4.2]} h={4.1} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: 0.4 }} />
    <Person p={[-5.2, 0, -4.6]} h={3.85} look={soldierA} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[5.2, 0, -4.6]} h={3.85} look={soldierB} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Helmet p={[0, 4.3, -4.2]} />
    <Plant p={[-9.2, 0, -3.6]} />
    {jK > 0.02 && t < 25.6 ? <group position={[0, 13.4, -11]} scale={[jK, jK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "LED BY MAJ. GEN.", s: 64, c: "#ffd36a" }, { t: "JASPER JEFFERS", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 28.0 ? <group position={[0, 13.4, -11]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "20,000 FOREIGN", s: 80, c: "#8ae8ff" }, { t: "SOLDIERS", s: 88, c: "#f5f7fa" }]} /></group> : null}
    {pK > 0.02 && t < 30.0 ? <group position={[0, 9.8, -10.2]} scale={[pK, pK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#1d1608" frame="#c9a227" lines={[{ t: "PLUS 12,000", s: 72, c: "#ffd36a" }, { t: "PALESTINIAN POLICE", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {nK > 0.02 ? <group position={[0, 6.4, -9.6]} scale={[nK, nK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="NO US TROOPS IN GAZA" bg="#2a0f14" fg="#ff9a8a" size={80} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S4 32.93 – 42.26  January + the contributing countries =================== */
const K4: Key[] = [
  { t: 32.93, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 42.26, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const jK = seg(t, 34.0, 34.55, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 34.5, 35.05, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 37.5, 38.05, Easing.out(Easing.back(1.7)));
  const eK = seg(t, 40.8, 41.35, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[34.1, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={60} d={52} />
    <Street a="#26334d" b="#2b3852" />
    {/* peacekeepers marching in: three in a column, the lead one waving them on */}
    <Person p={[-3.4, 0, -2.6]} h={3.9} look={peacekeeper} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.4 }} />
    <Person p={[0.2, 0, -3.6]} h={3.85} look={soldierA} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.2 }} />
    <Person p={[3.8, 0, -4.6]} h={3.85} look={soldierB} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.3 }} />
    <Barrier p={[-6.6, 0, -2.6]} />
    <Sign p={[0, 16.2, -12]} s={[9.6, 0.95]} text="SOURCES SAY" bg="#101828" fg="#8ae8ff" size={92} frame="#38b6d9" />
    {jK > 0.02 && t < 37.5 ? <group position={[0, 13.4, -11]} scale={[jK, jK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "FIRST ENTRY:", s: 72, c: "#8ae8ff" }, { t: "JANUARY", s: 96, c: "#f5f7fa" }]} /></group> : null}
    {cK > 0.02 ? <group position={[0, 9.6, -10.2]} scale={[cK, cK, 1]}><Board p={[0, 0, 0]} w={10.0} bg="#101828" frame="#c9a227" lines={[{ t: "MOROCCO · UGANDA", s: 64, c: "#ffd36a" }, { t: "BURUNDI · KOSOVO · ALBANIA", s: 52, c: "#f5f7fa" }]} /></group> : null}
    {eK > 0.02 ? <group position={[0, 6.2, -9.6]} scale={[eK, eK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="EXPECTED TO CONTRIBUTE" bg="#0d2f1a" fg="#8affc1" size={76} frame="#2fd46a" /></group> : null}
  </>);
};

/* =================== S5 42.26 – 55.77  Hamas's answer: the other obligations =================== */
const K5: Key[] = [
  { t: 42.26, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 55.77, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const hK = seg(t, 43.0, 43.55, Easing.out(Easing.back(1.7)));
  const oK = seg(t, 47.5, 48.05, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 50.8, 51.35, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 53.0, 53.55, Easing.out(Easing.back(1.7)));
  const aK = seg(t, 55.0, 55.5, Easing.out(Easing.back(2.2)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[43.1, 0.08]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#2b1d24" b="#21161c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3d2430" line={0} />
    {/* a resident family at a doorway, an aid crate beside them */}
    <Box p={[-6.4, 1.0, -4.8]} s={[3.2, 2.0, 2.0]} color="#c9a227" line={2} />
    <Box p={[-6.4, 2.2, -4.8]} s={[3.5, 0.4, 2.3]} color="#8a6d1f" line={2} />
    <Sign p={[-6.4, 3.6, -4.4]} s={[3.4, 0.7]} text="AID" bg="#101828" fg="#ffd36a" size={96} frame="#c9a227" />
    <Person p={[1.6, 0, -3.0]} h={3.85} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.3 }} />
    <Person p={[4.6, 0, -3.6]} h={3.7} look={resident} f={f} pose={{ mood: "worry", arms: "head", armK: 0.7, lookX: -0.4, nerv: 0.35 }} />
    <Plant p={[8.6, 0, -3.2]} />
    {hK > 0.02 && t < 47.5 ? <group position={[0, 13.4, -11]} scale={[hK, hK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "HAMAS: DON'T FORGET", s: 64, c: "#ffd36a" }, { t: "THE REST", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {oK > 0.02 && t < 50.8 ? <group position={[0, 10.2, -10.2]} scale={[oK, oK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "CEASEFIRE · AID", s: 68, c: "#8ae8ff" }, { t: "LIFT THE BLOCKADE", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {cK > 0.02 && t < 53.0 ? <group position={[0, 7.0, -9.8]} scale={[cK, cK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#1d1608" frame="#c9a227" lines={[{ t: "TECHNOCRATIC COMMITTEE", s: 60, c: "#ffd36a" }, { t: "TO RUN GAZA", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 55.0 ? <group position={[0, 13.4, -11]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="CEASEFIRE SINCE OCTOBER" bg="#0d2f1a" fg="#8affc1" size={76} frame="#2fd46a" /></group> : null}
    {aK > 0.02 ? <group position={[0, 9.8, -10.2]} scale={[aK, aK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="ATTACKS CONTINUE" /></group> : null}
  </>);
};

/* =================== S6 55.77 – 67.39  the condition: no rebuild until disarmed =================== */
const K6: Key[] = [
  { t: 55.77, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 67.39, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const cK = seg(t, 56.4, 56.95, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 59.0, 59.55, Easing.out(Easing.back(1.7)));
  const wK = seg(t, 62.2, 62.75, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 65.6, 66.15, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 66.6, 67.1, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#2a2118" b="#211a12" unit={2.6} w={60} d={52} />
    <Street a="#3d2c1e" b="#46331f" />
    {/* a ruined wall and a idle crane: nothing is being rebuilt yet */}
    <Box p={[-6.8, 1.4, -4.6]} s={[4.2, 2.8, 1.6]} color="#6b4a2a" line={2} rot={[0, 0, 0.1]} />
    <Box p={[-5.2, 0.7, -3.8]} s={[3.0, 1.4, 1.4]} color="#5a3a20" line={2} rot={[0, 0, 0.28]} />
    <Cyl p={[6.4, 4.4, -5.2]} rt={0.14} rb={0.14} h={8.8} color="#c9a227" line={1} />
    <Box p={[6.4, 8.6, -5.2]} s={[4.6, 0.4, 0.4]} color="#c9a227" line={1} />
    <Person p={[-1.8, 0, -2.8]} h={3.85} look={peacekeeper} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.4 }} />
    <Person p={[2.2, 0, -3.2]} h={3.8} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.3 }} />
    {cK > 0.02 && t < 59.0 ? <group position={[0, 13.4, -11]} scale={[cK, cK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "THE CONDITION", s: 80, c: "#ffd36a" }, { t: "THAT CHANGES EVERYTHING", s: 52, c: "#f5f7fa" }]} /></group> : null}
    {nK > 0.02 && t < 62.2 ? <group position={[0, 10.0, -10.2]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NO REBUILD", s: 84, c: "#ff9a8a" }, { t: "UNTIL DISARMED", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {wK > 0.02 && t < 65.6 ? <group position={[0, 6.8, -9.8]} scale={[wK, wK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="APPROVED BECAUSE: ONE JOB" bg="#0d2f47" fg="#8ae8ff" size={74} frame="#38b6d9" /></group> : null}
    {dK > 0.02 ? <group position={[0, 10.2, -10.2]} scale={[dK, dK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "DISARM FIRST.", s: 80, c: "#8affc1" }, { t: "REBUILD LATER.", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 4.4, -9.4]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 9.53, 19.88, 32.93, 42.26, 55.77, 67.39];
export const TdnV28: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#241a12">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#141d2e" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0c1626" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#141d2e" trans="ghost">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1d1016" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#241a12" trans="whip">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 9.53 ? "rgba(255,200,110,.06)" : t < 19.88 ? "rgba(255,200,110,.05)" : t < 32.93 ? "rgba(120,170,255,.06)" : t < 42.26 ? "rgba(255,200,110,.06)" : t < 55.77 ? "rgba(255,120,100,.06)" : "rgba(255,200,110,.06)"} />
      {/* S1 chip: what this is */}
      {t > 0.4 && t < 2.6 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center" }}>
          <span style={{ display: "inline-block", background: "rgba(10,16,30,.88)", color: "#ffd36a", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 38, padding: "14px 26px", borderRadius: 18 }}>
            ISRAEL APPROVES FOREIGN FORCE FOR GAZA
          </span>
        </div>
      ) : null}
      <Captions />
    </AbsoluteFill>
  );
};
