// TDN v22 — "Myanmar Airstrikes Kill 70+":
// Myanmar military airstrikes Thu 26 – Sat 28 Nov 2026 killed more than 70
// people, per opposition groups, rescuers and media reports (AP/Reuters).
// Sat 28 Nov: a wedding in Moe Bye bombed — at least 21 killed, including
// five children (BBC/AP/AFP/Reuters); Mrauk-U market + residential wards —
// at least nine reported killed, rescuers on the scene say at least 24
// (AFP/BBC/AP). Thu 26 Nov: a school + monastery in In Yon, Sinbaungwe,
// Magway, hit during a religious ceremony — at least 30 killed, including
// students, young monks and teachers, per the exiled NUG (Reuters/BBC/AP).
// The military has not commented on the wedding or market strikes; state TV
// acknowledged the school strike, claiming a rebel gathering. The strikes
// came just over a week after the ICJ ruled (19 Nov 2026, 9-6) that Myanmar
// committed genocide against the Rohingya. ALL casualty figures are
// attributed in the script; Reuters/AP note they could not verify them.
// Sources: AP, Reuters, BBC, AFP, UN News, Le Monde. Verified 30 Nov 2026.
// 9:16 720x1280 30fps, 1888 frames (62.86 s voiceover). Production only — parent releases.
// CUTS = [0, 6.22, 17.54, 26.94, 41.77, 53.35, 62.86].
// S1 hook / S2 the wedding, Moe Bye / S3 the market, Mrauk-U /
// S4 the school, Magway / S5 the toll + the silence / S6 the court
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Lectern, PressCam } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const villagerA: Look = { skin: "#c98d5f", body: "#7a3b2e", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#1c1c22", shoe: "#23231f" };
const villagerB: Look = { skin: "#e8b98d", body: "#2e5e4a", outfit: "suit", tie: "#2f8f6e", hair: "short", hairColor: "#3a2c1c", shoe: "#23231f" };
const bride: Look = { skin: "#f2c894", body: "#e8e4da", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#1c1c22", shoe: "#14141f" };
const groom: Look = { skin: "#d9a06a", body: "#26334d", outfit: "suit", tie: "#ffd36a", hair: "short", hairColor: "#1c1c22", shoe: "#14141f" };
const vendor: Look = { skin: "#c98d5f", body: "#b3541e", outfit: "suit", tie: "#ffd36a", hair: "short", hairColor: "#3a2c1c", shoe: "#23231f" };
const teacher: Look = { skin: "#e8b98d", body: "#37455e", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#6d727e", shoe: "#14141f" };
const judge: Look = { skin: "#eec39a", body: "#1a1a22", outfit: "suit", tie: "#f5f7fa", hair: "short", hairColor: "#c9c9d2", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as TdnV6–TdnV21) ---------- */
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
/* a small fighter jet, built from primitives, flying left to right */
const Jet: React.FC<{ p: V3; s?: number; rot?: number }> = ({ p, s = 1, rot = 0 }) => (
  <group position={p} scale={[s, s, s]} rotation={[0, 0, rot]}>
    <Box p={[0, 0, 0]} s={[2.2, 0.34, 0.5]} color="#5a6472" line={2} />
    <Box p={[0.9, 0, 0]} s={[0.7, 0.5, 0.42]} color="#3a4452" line={2} />
    <Box p={[-0.2, 0, 0.55]} s={[1.1, 0.1, 1.5]} color="#6d727e" line={2} />
    <Box p={[-0.2, 0, -0.55]} s={[1.1, 0.1, 1.5]} color="#6d727e" line={2} />
    <Box p={[-1.05, 0.3, 0]} s={[0.5, 0.6, 0.12]} color="#3a4452" line={2} />
    <Glow p={[-1.3, 0, 0]} r={0.8} color="#ff9a3a" o={0.5} />
  </group>
);

/* =================== S1 0 – 6.22  hook: three targets in three days =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.6, 19.5], look: [0, 5.2, -8], fov: 60 },
  { t: 6.22, pos: [0, 4.4, 16.8], look: [0, 5.2, -8], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const wK = seg(t, 0.35, 0.9, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 1.1, 1.65, Easing.out(Easing.back(1.7)));
  const mK = seg(t, 1.85, 2.4, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 5.45, 5.95, Easing.out(Easing.back(2.2)));
  const jetX = lerp(-14, 14, clamp(seg(t, 2.6, 5.2)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[5.5, 0.08]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#2b2118" b="#211a14" unit={2.6} w={60} d={52} />
    <Box p={[0, 6.2, -12.5]} s={[30, 12.4, 0.4]} color="#3d2c1e" line={0} />
    <Jet p={[jetX, 13.5, -9]} s={0.9} rot={-0.12} />
    <Person p={[-4.2, 0, -5.8]} h={3.8} look={villagerA} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4, nerv: 0.3 }} />
    <Person p={[4.2, 0, -5.8]} h={3.8} look={villagerB} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.3 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {wK > 0.02 ? <group position={[-3.4, 13.2, -11]} scale={[wK, wK, 1]}><Board p={[0, 0, 0]} w={9.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "A WEDDING", s: 92, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[3.4, 13.2, -11]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={9.4} bg="#101828" frame="#38b6d9" lines={[{ t: "A SCHOOL", s: 92, c: "#f5f7fa" }]} /></group> : null}
    {mK > 0.02 ? <group position={[0, 9.6, -10.6]} scale={[mK, mK, 1]}><Board p={[0, 0, 0]} w={10.6} bg="#1d1608" frame="#c9a227" lines={[{ t: "A MARKET", s: 92, c: "#ffd36a" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 5.6, -9.8]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={11.4} text="THREE DAYS — THREE TARGETS" /></group> : null}
  </>);
};

/* =================== S2 6.22 – 17.54  the wedding, Moe Bye =================== */
const K2: Key[] = [
  { t: 6.22, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 17.54, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const hit = t >= 8.47;
  const bK = seg(t, 11.9, 12.45, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 14.6, 15.1, Easing.out(Easing.back(1.7)));
  const jetX = lerp(-13, 13, clamp(seg(t, 6.6, 8.4)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[8.5, 0.12], [12.7, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="carpet" a="#3d2c3e" b="#2f2330" unit={2} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#4a3550" line={0} />
    {/* wedding tables with garlands */}
    <Box p={[-5.4, 0.85, -6.4]} s={[3.6, 1.7, 1.6]} color="#e8e4da" line={2} />
    <Box p={[5.4, 0.85, -6.4]} s={[3.6, 1.7, 1.6]} color="#e8e4da" line={2} />
    <Ball p={[-5.4, 2.1, -6.4]} r={0.42} color="#e5233a" />
    <Ball p={[5.4, 2.1, -6.4]} r={0.42} color="#ffd36a" />
    <Ball p={[0, 2.1, -6.4]} r={0.42} color="#2f8f6e" />
    {hit ? <Glow p={[0, 2.2, -8]} r={4.2} color="#8a8f9c" o={0.4} /> : null}
    {hit ? <Glow p={[-3, 1.2, -5]} r={2.4} color="#ff9a3a" o={0.3} /> : null}
    <Jet p={[jetX, 13.8, -9]} s={0.9} rot={-0.12} />
    {/* the couple, then sheltering after the strike */}
    <Person p={[-1.6, 0, -5.6]} h={3.8} look={bride} f={f} pose={{ mood: hit ? "worry" : "deadpan", arms: hit ? "down" : "down", lookX: hit ? 0 : 0.4, nerv: hit ? 0.4 : 0 }} />
    <Person p={[1.6, 0, -5.6]} h={3.8} look={groom} f={f} pose={{ mood: hit ? "worry" : "deadpan", arms: hit ? "down" : "down", lookX: hit ? 0 : -0.4, nerv: hit ? 0.4 : 0 }} />
    <Person p={[-6.8, 0, -4.6]} h={3.7} look={villagerA} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, nerv: hit ? 0.35 : 0.15 }} />
    {bK > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "MOE BYE — SATURDAY", s: 62, c: "#ff9a8a" }, { t: "AT LEAST 21 KILLED", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {cK > 0.02 ? <group position={[0, 9.4, -10]} scale={[cK, cK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.95]} text="INCLUDING FIVE CHILDREN" bg="#101828" fg="#ffd36a" size={84} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S3 17.54 – 26.94  the market, Mrauk-U =================== */
const K3: Key[] = [
  { t: 17.54, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 26.94, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const hit = t >= 18.8;
  const bK = seg(t, 22.3, 22.85, Easing.out(Easing.back(1.7)));
  const rK = seg(t, 25.9, 26.4, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[18.85, 0.1], [22.3, 0.08]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#3a2c1e" b="#2d2216" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#4a3a24" line={0} />
    {/* market stalls */}
    <Box p={[-5.6, 1.1, -6.2]} s={[3.8, 2.2, 1.8]} color="#7a3b2e" line={2} />
    <Box p={[-5.6, 2.5, -6.2]} s={[4.2, 0.3, 2.2]} color="#c9a227" line={2} />
    <Box p={[5.6, 1.1, -6.2]} s={[3.8, 2.2, 1.8]} color="#2e5e4a" line={2} />
    <Box p={[5.6, 2.5, -6.2]} s={[4.2, 0.3, 2.2]} color="#e5233a" line={2} />
    <Ball p={[-6.4, 2.5, -6.2]} r={0.4} color="#ffd36a" />
    <Ball p={[-4.8, 2.5, -6.2]} r={0.4} color="#2f8f6e" />
    <Ball p={[4.8, 2.5, -6.2]} r={0.4} color="#ff9a3a" />
    <Ball p={[6.4, 2.5, -6.2]} r={0.4} color="#8ae8ff" />
    {hit ? <Glow p={[0, 2.2, -8]} r={4.0} color="#8a8f9c" o={0.38} /> : null}
    <Person p={[-5.6, 0, -4.4]} h={3.8} look={vendor} f={f} pose={{ mood: hit ? "worry" : "deadpan", arms: hit ? "down" : "point", armK: 0.7, armR: [0.7, 0.9], lookX: 0.4, nerv: hit ? 0.4 : 0 }} />
    <Person p={[5.6, 0, -4.4]} h={3.7} look={villagerB} f={f} pose={{ mood: hit ? "worry" : "deadpan", arms: "down", lookX: -0.4, nerv: hit ? 0.4 : 0 }} />
    <Person p={[0, 0, -5.2]} h={3.75} look={villagerA} f={f} pose={{ mood: "worry", arms: "down", lookX: hit ? 0 : 0.3, nerv: hit ? 0.35 : 0.15 }} />
    <Plant p={[-9.4, 0, -3.4]} />
    {bK > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "MRAUK-U — SATURDAY", s: 62, c: "#ff9a8a" }, { t: "AT LEAST 9 REPORTED KILLED", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {rK > 0.02 ? <group position={[0, 9.4, -10]} scale={[rK, rK, 1]}><Sign p={[0, 0, 0]} s={[11.8, 0.95]} text="RESCUERS SAY: AT LEAST 24" bg="#101828" fg="#ffd36a" size={84} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S4 26.94 – 41.77  the school, Magway =================== */
const K4: Key[] = [
  { t: 26.94, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 41.77, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const hit = t >= 31.0;
  const bK = seg(t, 37.8, 38.35, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 39.6, 40.1, Easing.out(Easing.back(1.7)));
  const jetX = lerp(-13, 13, clamp(seg(t, 28.6, 30.9)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[31.05, 0.12], [37.85, 0.08]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    {/* school + monastery building */}
    <Box p={[0, 3.4, -9.2]} s={[12, 6.8, 1.2]} color="#e8e4da" line={2} />
    <Box p={[0, 7.2, -9.2]} s={[13.2, 0.7, 1.8]} color="#7a3b2e" line={2} />
    <Box p={[-4.2, 3.4, -8.4]} s={[1.6, 2.6, 0.3]} color="#2e5e4a" line={2} />
    <Box p={[4.2, 3.4, -8.4]} s={[1.6, 2.6, 0.3]} color="#2e5e4a" line={2} />
    <Sign p={[0, 9.0, -8.6]} s={[7.2, 0.9]} text="SCHOOL + MONASTERY" bg="#101828" fg="#f5f7fa" size={84} frame="#c9a227" />
    {hit ? <Glow p={[0, 3.0, -8]} r={4.6} color="#8a8f9c" o={0.4} /> : null}
    {hit ? <Glow p={[-4, 1.4, -5]} r={2.2} color="#ff9a3a" o={0.28} /> : null}
    <Jet p={[jetX, 13.8, -9]} s={0.9} rot={-0.12} />
    {/* ceremony, then sheltering */}
    <Person p={[-3.4, 0, -5.4]} h={3.8} look={teacher} f={f} pose={{ mood: hit ? "worry" : "deadpan", arms: hit ? "down" : "point", armK: 0.7, armR: [0.7, 0.9], lookX: 0.4, nerv: hit ? 0.4 : 0 }} />
    <Person p={[0, 0, -5.6]} h={3.7} look={villagerB} f={f} pose={{ mood: hit ? "worry" : "deadpan", arms: "down", lookX: -0.3, nerv: hit ? 0.35 : 0.1 }} />
    <Person p={[3.4, 0, -5.4]} h={3.7} look={villagerA} f={f} pose={{ mood: hit ? "worry" : "deadpan", arms: "down", lookX: -0.4, nerv: hit ? 0.35 : 0.1 }} />
    {bK > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "MAGWAY — THURSDAY", s: 62, c: "#ff9a8a" }, { t: "AT LEAST 30 KILLED", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.4, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="STUDENTS, MONKS, TEACHERS" bg="#101828" fg="#ffd36a" size={78} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S5 41.77 – 53.35  the toll + the silence =================== */
const K5: Key[] = [
  { t: 41.77, pos: [0, 4.4, 16.6], look: [0, 4.6, -6], fov: 60 },
  { t: 53.35, pos: [0, 4.3, 14.6], look: [0, 4.6, -6], fov: 56 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 43.9, 44.45, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 46.6, 47.1, Easing.out(Easing.back(1.7)));
  const tvK = seg(t, 50.4, 50.9, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[43.95, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="carpet" a="#27334d" b="#202b42" unit={2} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#31405e" line={0} />
    {/* an empty podium: the military has not commented */}
    <Lectern p={[0, 0, -5.8]} h={1.7} color="#23232e" label="?" />
    <PressCam p={[-4.4, 1.1, -1.6]} s={1.15} />
    <PressCam p={[4.4, 1.1, -1.6]} s={1.15} />
    <PressCam p={[0, 0.9, -0.6]} s={1.0} />
    {bK > 0.02 ? <group position={[0, 13.2, -10.5]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "MORE THAN 70 KILLED", s: 72, c: "#ff9a8a" }, { t: "IN TWO DAYS", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {nK > 0.02 && t < 50.3 ? <group position={[0, 9.8, -10.2]} scale={[nK, nK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="NO COMMENT FROM THE MILITARY" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" /></group> : null}
    {tvK > 0.02 ? <group position={[0, 10.4, -10.3]} scale={[tvK, tvK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "STATE TV CLAIMS:", s: 58, c: "#8ae8ff" }, { t: "“A REBEL GATHERING”", s: 66, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 53.35 – 62.86  the court =================== */
const K6: Key[] = [
  { t: 53.35, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 62.86, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const gK = seg(t, 57.4, 57.95, Easing.out(Easing.back(1.7)));
  const vK = seg(t, 59.2, 59.7, Easing.out(Easing.back(1.7)));
  const fK = seg(t, 60.6, 61.1, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 61.6, 62.1, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* court columns */}
    <Cyl p={[-7.6, 4.6, -10.2]} rt={0.55} rb={0.7} h={9.2} color="#8a8f9c" line={2} />
    <Cyl p={[7.6, 4.6, -10.2]} rt={0.55} rb={0.7} h={9.2} color="#8a8f9c" line={2} />
    <Box p={[-7.6, 9.5, -10.2]} s={[2.2, 0.6, 1.2]} color="#6d727e" line={2} />
    <Box p={[7.6, 9.5, -10.2]} s={[2.2, 0.6, 1.2]} color="#6d727e" line={2} />
    <Person p={[-3.6, 0, -5.8]} h={3.9} look={judge} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.3 }} />
    <Person p={[3.6, 0, -5.8]} h={3.9} look={villagerB} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.3, nerv: 0.25 }} />
    {gK > 0.02 ? <group position={[0, 13.3, -10.5]} scale={[gK, gK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#101828" frame="#c9a227" lines={[{ t: "THE WORLD COURT RULED:", s: 60, c: "#ffd36a" }, { t: "GENOCIDE", s: 92, c: "#f5f7fa" }]} /></group> : null}
    {vK > 0.02 ? <group position={[0, 9.7, -10.1]} scale={[vK, vK, 1]}><Sign p={[0, 0, 0]} s={[10.6, 1.0]} text="A VERDICT — ONE WEEK AGO" bg="#2a0f14" fg="#ff9a8a" size={84} frame="#e5233a" /></group> : null}
    {fK > 0.02 ? <group position={[0, 6.9, -9.9]} scale={[fK, fK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="AND STILL, THE BOMBS KEEP FALLING" bg="#101828" fg="#ffd36a" size={72} frame="#c9a227" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 4.4, -9.6]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 6.22, 17.54, 26.94, 41.77, 53.35, 62.86];
export const TdnV22: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#2b2118">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#3d2c3e" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#3a2c1e">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d2a44" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#27334d">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#16233a" trans="whip">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 6.22 ? "rgba(255,200,110,.06)" : t < 17.54 ? "rgba(255,90,80,.06)" : t < 26.94 ? "rgba(255,180,90,.06)" : t < 41.77 ? "rgba(120,190,255,.06)" : t < 53.35 ? "rgba(255,200,110,.05)" : "rgba(120,190,255,.06)"} />
      {/* S1 chip: what this is */}
      {t > 0.4 && t < 2.6 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center" }}>
          <span style={{ display: "inline-block", background: "rgba(10,16,30,.88)", color: "#ffd36a", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 46, padding: "16px 30px", borderRadius: 18 }}>
            MYANMAR — THREE DAYS OF AIRSTRIKES
          </span>
        </div>
      ) : null}
      <Captions />
    </AbsoluteFill>
  );
};
