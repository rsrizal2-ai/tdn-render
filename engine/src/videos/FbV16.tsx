// FB REEL #16 — "Forty-Four Years. One Train.":
// Kim Jong Un arrived in Beijing on 1 Dec 2026 on his first state visit
// to China — the first by a North Korean leader in 44 years, since Kim Il
// Sung in 1982. He travelled by armoured train and was welcomed with a
// 21-gun salute at the Great Hall of the People. It is his seventh visit
// to China since taking power in late 2011. At the summit, Kim and Xi
// Jinping agreed to jointly defend their countries' sovereignty and
// security; Kim called closer ties with China his first strategic task and
// called 2026 the most significant year in the history of the relationship.
// Xi promised China's support will not change, no matter how the world
// changes, and called for closer unity. No new military treaty was
// announced.
// Verified 3 Dec 2026 (Yonhap via K-VIBE/KCNA; Korea JoongAng Daily;
// Clash Report; The Indus Pulse/NPR; The AZB). First state visit in 44
// years, 21-gun salute, armoured train, seventh visit — confirmed across
// sources.
// CAUTION: readouts are state media (KCNA/Xinhua) — the script attributes
// the pledges to the summit ("Kim and Xi agreed", "Xi promised") and notes
// no treaty was announced; no claim about nuclear programmes or US dialogue
// (readouts mention neither). Generic toon stand-ins, no real faces.
// 9:16 720x1280 30fps, 1378 frames (45.86 s voiceover). Production only — parent releases.
// CUTS = [0, 3.86, 11.93, 19.45, 32.13, 38.02, 45.86].
// S1 hook / S2 first state visit / S3 the train + salute / S4 the summit pledge /
// S5 Xi's promise / S6 no treaty + the message
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const kim: Look = { skin: "#f2c894", body: "#1d1d26", outfit: "suit", tie: "#1d1d26", hair: "short", hairColor: "#0c0c12", shoe: "#0c0c12" };
const xi: Look = { skin: "#e8b98d", body: "#2f3a4a", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#8a8f9c", shoe: "#0c0c12" };
const reporter: Look = { skin: "#d9a06a", body: "#5e2a2a", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const guard: Look = { skin: "#c98f5f", body: "#2f4a2a", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#1b1b2a" };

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

/* ---------- shared props ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
/* an armoured train: dark green engine + two carriages, gold windows */
const Train: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.25, 0]} s={[13.0, 0.5, 1.2]} color="#3a3a48" line={2} />
    <Box p={[-4.4, 1.9, 0]} s={[3.6, 3.2, 2.2]} color="#1d3a24" line={2} />
    <Box p={[-4.4, 2.3, 1.12]} s={[2.6, 1.0, 0.1]} color="#ffd36a" line={1} />
    <Box p={[0, 1.9, 0]} s={[4.4, 3.2, 2.2]} color="#243024" line={2} />
    <Box p={[0, 2.3, 1.12]} s={[3.4, 1.0, 0.1]} color="#ffd36a" line={1} />
    <Box p={[4.4, 1.9, 0]} s={[3.6, 3.2, 2.2]} color="#1d3a24" line={2} />
    <Box p={[4.4, 2.3, 1.12]} s={[2.6, 1.0, 0.1]} color="#ffd36a" line={1} />
    <Cyl p={[-5.6, 3.9, 0]} rt={0.28} h={1.0} color="#8a8f9c" line={1} />
    <Glow p={[0, 3.6, 1.2]} r={2.4} color="#ffd36a" o={0.25} />
  </group>
);

/* =================== S1 0 – 3.86  hook: forty-four years, one train =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.6, 18.0], look: [0, 4.6, -6], fov: 60 },
  { t: 3.86, pos: [0, 4.4, 16.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.5, 1.05, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 2.0, 2.55, Easing.out(Easing.back(1.7)));
  const drift = Math.sin(t * 0.8) * 0.2;
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.6, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2c1218" line={0} />
    <Train p={[drift, 0.6, -5.6]} s={0.95} />
    <Person p={[-4.6, 0, -3.2]} h={3.8} look={guard} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[4.6, 0, -3.2]} h={3.8} look={guard} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 2.0 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "44 YEARS", s: 130, c: "#ff9a8a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 10.0, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="THE WORLD WAITED FOR THIS TRAIN" bg="#101828" fg="#ffd36a" size={56} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S2 3.86 – 11.93  first state visit =================== */
const K2: Key[] = [
  { t: 3.86, pos: [-1.2, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 11.93, pos: [-0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const sK = seg(t, 4.2, 4.75, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 6.0, 6.55, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 8.4, 8.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#14263e" b="#101e33" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* the Great Hall of the People: columns + red banner */}
    <CanvasPlane p={[0, 7.4, -9.6]} s={[11.0, 5.6]} px={[768, 390]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#2a0f14"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#e8e4d8"; for (let i = 0; i < 6; i++) c.fillRect(70 + i * 118, 40, 34, 260);
      c.fillStyle = "#e5233a"; c.fillRect(0, 300, W, 90);
      c.fillStyle = "#ffd36a"; c.font = "900 52px Inter, Arial"; c.textAlign = "center"; c.fillText("GREAT HALL OF THE PEOPLE", W / 2, 358);
    }} />
    <Person p={[-4.4, 0, -5.4]} h={3.85} look={kim} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[4.4, 0, -5.4]} h={3.8} look={xi} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {sK > 0.02 && t < 6.0 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.0, 0.95]} text="KIM JONG UN · BEIJING" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" /></group> : null}
    {bK > 0.02 && t < 8.4 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "FIRST STATE VISIT", s: 64, c: "#ff9a8a" }]} /></group> : null}
    {s2K > 0.02 ? <group position={[0, 10.0, -10]} scale={[s2K, s2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "SINCE HIS GRANDFATHER", s: 56, c: "#ffd36a" }, { t: "· 1982 ·", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 11.93 – 19.45  the train + 21-gun salute =================== */
const K3: Key[] = [
  { t: 11.93, pos: [1.2, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 19.45, pos: [0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 12.4, 12.95, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 14.2, 14.75, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 17.2, 17.75, Easing.out(Easing.back(1.7)));
  const flash = seg(t, 14.2, 14.35) * (1 - seg(t, 14.35, 14.7));
  return (<>
    <Cam t={t} keys={K3} impacts={[[14.3, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Train p={[0, 0.6, -5.6]} s={0.95} />
    <Person p={[-4.6, 0, -3.2]} h={3.85} look={kim} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -3.2]} h={3.8} look={guard} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {flash > 0.02 ? <AbsoluteFill style={{ background: "#fff", opacity: flash * 0.5 }} /> : null}
    {bK > 0.02 && t < 14.2 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "ARMOURED TRAIN", s: 68, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 && t < 17.2 ? <group position={[0, 10.0, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="21-GUN SALUTE" bg="#2a0f14" fg="#ff9a8a" size={96} frame="#e5233a" /></group> : null}
    {s2K > 0.02 ? <group position={[0, 6.6, -9.4]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[10.4, 0.95]} text="SEVENTH VISIT SINCE TAKING POWER" bg="#101828" fg="#ffd36a" size={64} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S4 19.45 – 32.13  the summit pledge (payoff) =================== */
const K4: Key[] = [
  { t: 19.45, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 32.13, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 20.5, 21.05, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 24.0, 24.55, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 28.0, 28.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[20.6, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2c1218" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={4.0} color="#e5233a" o={0.3} />
    {/* two flags: red + gold, behind the leaders */}
    <Box p={[-3.2, 5.4, -8.6]} s={[0.28, 5.6, 0.28]} color="#8a8f9c" line={1} />
    <CanvasPlane p={[-2.2, 7.2, -8.6]} s={[2.0, 1.3]} px={[200, 130]} frame="#e5233a" draw={(c, W, H) => { c.fillStyle = "#e5233a"; c.fillRect(0, 0, W, H); c.fillStyle = "#ffd36a"; c.font = "900 64px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("★", W / 2, H / 2); }} />
    <Box p={[3.2, 5.4, -8.6]} s={[0.28, 5.6, 0.28]} color="#8a8f9c" line={1} />
    <CanvasPlane p={[2.2, 7.2, -8.6]} s={[2.0, 1.3]} px={[200, 130]} frame="#c9a227" draw={(c, W, H) => { c.fillStyle = "#c9a227"; c.fillRect(0, 0, W, H); c.fillStyle = "#e5233a"; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(40 + i * 30, 65, 12, 0, 7); c.fill(); } }} />
    <Person p={[-2.2, 0, -4.2]} h={3.85} look={kim} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.7, armR: [0.9, 0.2], lookX: 0.5 }} />
    <Person p={[2.2, 0, -4.2]} h={3.85} look={xi} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.7, armR: [-0.9, 0.2], lookX: -0.5 }} />
    <Person p={[-4.6, 0, -3.0]} h={3.8} look={reporter} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[4.6, 0, -3.0]} h={3.8} look={guard} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 24.0 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "JOINTLY DEFEND", s: 64, c: "#ff9a8a" }, { t: "SOVEREIGNTY", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 28.0 ? <group position={[0, 10.0, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="KIM: FIRST STRATEGIC TASK" bg="#101828" fg="#ffd36a" size={72} frame="#c9a227" /></group> : null}
    {b2K > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "2026: THE MOST", s: 64, c: "#8ae8ff" }, { t: "SIGNIFICANT YEAR", s: 60, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 32.13 – 38.02  Xi's promise =================== */
const K5: Key[] = [
  { t: 32.13, pos: [-1.0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 38.02, pos: [-0.6, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 32.6, 33.15, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 35.6, 36.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[32.7, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={3.2} color="#ffd36a" o={0.35} />
    <Person p={[-2.2, 0, -4.2]} h={3.85} look={xi} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[2.2, 0, -4.2]} h={3.8} look={kim} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Person p={[-4.6, 0, -3.0]} h={3.8} look={reporter} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[4.6, 0, -3.0]} h={3.8} look={guard} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 35.6 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "SUPPORT WILL", s: 68, c: "#ffd36a" }, { t: "NOT CHANGE", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 10.0, -10]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="CLOSER UNITY" bg="#2a0f14" fg="#ff9a8a" size={96} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S6 38.02 – 45.86  no treaty + the message =================== */
const K6: Key[] = [
  { t: 38.02, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 45.86, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 38.5, 39.05, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 41.0, 41.55, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 44.6, 45.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#dfe8ff" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Person p={[-3.4, 0, -4.2]} h={3.85} look={kim} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[3.4, 0, -4.2]} h={3.85} look={xi} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Person p={[-5.6, 0, -3.0]} h={3.8} look={reporter} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.4 }} />
    <Person p={[5.6, 0, -3.0]} h={3.8} look={guard} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
    {bK > 0.02 && t < 41.0 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "NO NEW MILITARY", s: 60, c: "#ffd36a" }, { t: "TREATY", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 && t < 44.6 ? <group position={[0, 10.0, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "TWO NEIGHBOURS,", s: 60, c: "#ff9a8a" }, { t: "STANDING TOGETHER", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.0, -10]} scale={[brandK, brandK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#12081f" frame="#7a4a8c" lines={[{ t: "THE DAILY TOON NEWS", s: 64, c: "#ffd36a" }]} /></group> : null}
  </>);
};

const CUTS = [0, 3.86, 11.93, 19.45, 32.13, 38.02, 45.86];
export const FbV16: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1b0d0f">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101e33" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#121c30" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1b0d0f" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#121c30" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#121c30" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 3.86 ? "rgba(255,80,60,.07)" : t < 11.93 ? "rgba(120,190,255,.06)" : t < 19.45 ? "rgba(255,200,110,.06)" : t < 32.13 ? "rgba(255,80,60,.07)" : t < 38.02 ? "rgba(255,200,110,.06)" : "rgba(120,190,255,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
