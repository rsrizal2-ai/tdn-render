// TDN v50 — "239 Souls. 12 Years. The Search Is Back":
// MH370 search resumes 6 Dec 2026 — Ocean Infinity's robotic ship Armada 86 05
// restarts the seabed hunt (phase 4) in the southern Indian Ocean. 239 on board
// (227 passengers + 12 crew), vanished 8 Mar 2014, KL to Beijing. Zone 15,000 sq km;
// 7,428.54 sq km still unsurveyed. $70M paid ONLY if the wreck is found
// (no-find-no-fee). Families told by Malaysia Airlines email 4 Dec 2026.
// Sources: Reuters (via BBC Bermuda) 6 Dec 2026; VOICE370 statement 4 Dec 2026
// (via Asia Daily / Terminair / Changing Times); Wikipedia (239 = 227 + 12,
// 8 Mar 2014, most expensive search in aviation history). Verified 7 Dec 2026.
// 9:16 720x1280 30fps, 1825 frames (60.73 s voiceover). Production only.
// CUTS = [0, 4.77, 15.65, 23.98, 33.26, 41.81, 52.37, 60.73].
// S1 hook / S2 the disappearance / S3 the mystery / S4 the ship /
// S5 the zone / S6 the deal / S7 payoff + close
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

const mother: Look = { skin: "#f2c894", body: "#5e2a3a", outfit: "blazer", hair: "bob", hairColor: "#3a2a1c", shoe: "#0c0c12" };
const father: Look = { skin: "#e8b98d", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const kid: Look = { skin: "#e8b98d", body: "#2a5e3a", outfit: "hoodie", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const crew1: Look = { skin: "#d9a06a", body: "#c25e1e", outfit: "shirt", hair: "short", hairColor: "#1c1c24", shoe: "#0c0c12" };
const crew2: Look = { skin: "#e8b98d", body: "#d97a1e", outfit: "shirt", hair: "short", hairColor: "#1c1c24", shoe: "#0c0c12" };
const official: Look = { skin: "#e8b98d", body: "#1d2f4d", outfit: "suit", tie: "#8a8f9c", hair: "grey", hairColor: "#f0f0f0", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as TdnV49) ---------- */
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

/* ---------- shared props (same pattern as TdnV49) ---------- */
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
/* a robotic survey ship: hull + bridge + mast + radar + funnel */
const Ship: React.FC<{ p: V3; t: number }> = ({ p, t }) => {
  const bob = 0.12 * Math.sin(t * 1.4);
  return (
    <group position={[p[0], p[1] + bob, p[2]]}>
      <Box p={[0, 0.8, 0]} s={[6.4, 1.6, 2.4]} color="#c25e1e" line={2} />
      <Box p={[0, 1.5, 0]} s={[6.45, 0.3, 2.45]} color="#f5f7fa" line={0} />
      <Box p={[0, 1.9, 0]} s={[3.4, 1.6, 2.0]} color="#f5f7fa" line={2} />
      <Box p={[0, 3.1, 0]} s={[2.0, 1.0, 1.6]} color="#1d2f4d" line={2} />
      <Cyl p={[1.6, 3.6, 0]} rt={0.12} h={2.2} color="#8a8f9c" line={1} />
      <Ball p={[1.6, 4.9, 0]} r={0.42} color="#ffd36a" line={1} />
      <Box p={[-1.6, 2.6, 0]} s={[0.9, 1.6, 1.2]} color="#2a2a33" line={2} />
      <Glow p={[1.6, 5.4, 0]} r={1.0} color="#ffd36a" o={0.35 + 0.2 * Math.sin(t * 3)} />
    </group>
  );
};
/* a passenger jet, tilted, flying over the ocean */
const Plane: React.FC<{ p: V3; t: number }> = ({ p, t }) => {
  const drift = 0.35 * Math.sin(t * 0.7);
  return (
    <group position={[p[0] + drift, p[1], p[2]]} rotation={[0, 0.55, -0.12]}>
      <Cyl p={[0, 0, 0]} rt={0.7} h={6.4} color="#dfe6f2" line={2} rot={[0, 0, Math.PI / 2]} />
      <Box p={[0, -0.1, 1.9]} s={[2.6, 0.2, 2.8]} color="#f5f7fa" line={2} />
      <Box p={[0, -0.1, -1.9]} s={[2.6, 0.2, 2.8]} color="#f5f7fa" line={2} />
      <Box p={[-3.3, 0.6, 0]} s={[1.0, 1.6, 0.2]} color="#c9a227" line={2} />
      <Box p={[3.3, 0, 0]} s={[0.5, 1.0, 0.2]} color="#c9a227" line={1} />
    </group>
  );
};
/* an autonomous underwater vehicle: yellow submersible + light + sonar glow */
const Auv: React.FC<{ p: V3; t: number }> = ({ p, t }) => {
  const bob = 0.15 * Math.sin(t * 1.1);
  const pulse = 0.25 + 0.2 * Math.sin(t * 2.4);
  return (
    <group position={[p[0], p[1] + bob, p[2]]}>
      <Cyl p={[0, 0, 0]} rt={0.55} h={3.4} color="#ffd36a" line={2} rot={[0, 0, Math.PI / 2]} />
      <Ball p={[1.8, 0, 0]} r={0.5} color="#ffd36a" line={2} />
      <Box p={[-1.9, 0, 0]} s={[0.5, 1.1, 0.9]} color="#c25e1e" line={2} />
      <Box p={[0, 0.9, 0]} s={[1.0, 0.5, 0.4]} color="#1d2f4d" line={1} />
      <Glow p={[2.3, 0, 0]} r={1.4} color="#8ae8ff" o={pulse} />
    </group>
  );
};
/* ocean-floor rocks */
const Rock: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s * 0.7, s]}>
    <Ball p={[0, 0.3, 0]} r={0.9} color="#3a4a5e" line={2} />
  </group>
);

/* =================== S1 0 – 4.77  hook: 239 souls, 12 years, search is back =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.6, 17.5], look: [0, 3.8, -6], fov: 60 },
  { t: 4.77, pos: [0, 4.4, 15.5], look: [0, 3.8, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 3.63, 4.18, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#0a1626" b="#081120" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#12233a" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={4.0} color="#38b6d9" o={0.3} />
    <Person p={[-4.6, 0, -2.4]} h={3.7} look={mother} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.5, nerv: 0.3 }} />
    <Person p={[4.6, 0, -2.4]} h={3.85} look={father} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.3 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    <Sign p={[0, 17.4, -12]} s={[12.4, 0.95]} text="MH370 — MISSING SINCE MAR 8, 2014" bg="#101828" fg="#ffd36a" size={62} frame="#c9a227" />
    {bK > 0.02 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "239 SOULS", s: 110, c: "#ffd36a" }, { t: "12 YEARS OF SILENCE", s: 62, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.2, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="THE SEARCH IS BACK" color="#2fd46a" /></group> : null}
  </>);
};

/* =================== S2 4.77 – 15.65  the disappearance: MH370 vanishes =================== */
const K2: Key[] = [
  { t: 4.77, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 15.65, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 7.47, 8.02, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 12.65, 13.2, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[7.5, 0.08]]} />
    <Lights warm="#ffb8a8" />
    <Floor kind="tile" a="#0d2036" b="#0a1828" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16283e" line={0} />
    <Glow p={[0, 9.0, -9.5]} r={3.5} color="#ff9a5a" o={0.3} />
    <Plane p={[0, 7.8, -6.0]} t={t} />
    <Person p={[-3.4, 0, -2.6]} h={3.7} look={mother} f={f} pose={{ mood: "worry", arms: "up", lookX: 0.5, nerv: 0.4 }} />
    <Person p={[0.2, 0, -2.4]} h={3.85} look={father} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.5, nerv: 0.3 }} />
    <Person p={[3.6, 0, -2.4]} h={2.3} look={kid} f={f} pose={{ mood: "worry", arms: "up", lookX: -0.5, nerv: 0.3 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 12.65 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "MH370", s: 110, c: "#ffd36a" }, { t: "KUALA LUMPUR → BEIJING", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="227 + 12 = 239" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S3 15.65 – 23.98  the mystery: greatest, costliest, nothing found =================== */
const K3: Key[] = [
  { t: 15.65, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 23.98, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 16.66, 17.21, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 19.01, 19.56, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[16.7, 0.08]]} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#1a1426" b="#130e1d" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241430" line={0} />
    <CanvasPlane p={[0, 7.6, -8.6]} s={[3.4, 3.4]} px={[256, 256]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#241430"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#ffd36a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 170px Inter, Arial";
      c.fillText("?", W / 2, H / 2 + 8);
    }} />
    <Person p={[-4.6, 0, -2.4]} h={3.85} look={crew1} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.5, nerv: 0.3 }} />
    <Person p={[0, 0, -2.6]} h={3.9} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Person p={[4.6, 0, -2.4]} h={3.8} look={crew2} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5, nerv: 0.3 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 19.01 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "GREATEST MYSTERY", s: 76, c: "#ff6a7a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="MOST EXPENSIVE SEARCH" color="#c9a227" /></group> : null}
  </>);
};

/* =================== S4 23.98 – 33.26  the ship: Armada 86 05 sails back =================== */
const K4: Key[] = [
  { t: 23.98, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 33.26, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 25.78, 26.33, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 30.88, 31.43, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[25.8, 0.08]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#0e2a3a" b="#0a2030" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#14344a" line={0} />
    <Ship p={[0, 0.4, -6.2]} t={t} />
    <Person p={[-4.2, 0, -1.6]} h={3.85} look={crew1} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.2, 0, -1.6]} h={3.8} look={crew2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 30.88 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "ARMADA 86 05", s: 96, c: "#8ae8ff" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="DECEMBER 6" color="#2fd46a" /></group> : null}
  </>);
};

/* =================== S5 33.26 – 41.81  the zone: phase four, 15,000 sq km =================== */
const K5: Key[] = [
  { t: 33.26, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 41.81, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 33.53, 34.08, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 35.63, 36.18, Easing.out(Easing.back(1.7)));
  const sonar = 0.2 + 0.18 * Math.sin(t * 2.4);
  return (<>
    <Cam t={t} keys={K5} impacts={[[33.6, 0.1], [35.7, 0.08]]} />
    <Lights warm="#8ab8ff" />
    <Floor kind="tile" a="#06121f" b="#040d18" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#0a1c30" line={0} />
    <Glow p={[0, 3.0, -6.0]} r={4.5} color="#38b6d9" o={sonar} />
    <Rock p={[-4.2, 0, -4.2]} s={1.2} />
    <Rock p={[4.4, 0, -4.6]} s={1.0} />
    <Rock p={[2.6, 0, -6.4]} s={0.8} />
    <Auv p={[0, 3.4, -3.4]} t={t} />
    <Person p={[-4.6, 0, -2.4]} h={3.85} look={crew1} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -2.4]} h={3.8} look={crew2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 35.63 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#38b6d9" lines={[{ t: "PHASE FOUR", s: 96, c: "#8ae8ff" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="15,000 SQ KM" color="#38b6d9" /></group> : null}
  </>);
};

/* =================== S6 41.81 – 52.37  the deal: $70M, no find no fee + the email =================== */
const K6: Key[] = [
  { t: 41.81, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 52.37, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 43.36, 43.91, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 46.73, 47.28, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[43.4, 0.08]]} />
    <Lights warm="#c9e8d8" />
    <Floor kind="tile" a="#14261c" b="#0e1d15" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d3026" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={4.0} color="#2fd46a" o={0.25} />
    {/* deal tiles: $70M if found / nothing if not */}
    <CanvasPlane p={[-3.6, 6.4, -8.6]} s={[2.9, 2.9]} px={[256, 256]} frame="#2fd46a" draw={(c, W, H) => {
      c.fillStyle = "#0d2f1a"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#8affc1"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 64px Inter, Arial";
      c.fillText("$70M", W / 2, H / 2 - 40); c.font = "900 34px Inter, Arial"; c.fillText("IF FOUND", W / 2, H / 2 + 40);
    }} />
    <CanvasPlane p={[3.6, 6.4, -8.6]} s={[2.9, 2.9]} px={[256, 256]} frame="#e5233a" draw={(c, W, H) => {
      c.fillStyle = "#2e1414"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#ff6a7a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 64px Inter, Arial";
      c.fillText("$0", W / 2, H / 2 - 40); c.font = "900 34px Inter, Arial"; c.fillText("IF NOT", W / 2, H / 2 + 40);
    }} />
    <Person p={[-4.6, 0, -2.4]} h={3.9} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -2.4]} h={3.85} look={crew1} f={f} pose={{ mood: "smile", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 46.73 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "$70 MILLION", s: 96, c: "#8affc1" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="NO FIND, NO FEE" color="#2fd46a" /></group> : null}
  </>);
};

/* =================== S7 52.37 – 60.73  payoff: robots diving, ocean may answer + close =================== */
const K7: Key[] = [
  { t: 52.37, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 60.73, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 55.17, 55.72, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 57.38, 57.93, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 59.29, 59.84, Easing.out(Easing.back(1.7)));
  const rise = Math.max(0, Math.min(1, (t - 54.81) / 4.0));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#0a1c30" b="#081426" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#122c44" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={4.0} color="#8ae8ff" o={0.3} />
    <Auv p={[0, 2.6 + rise * 1.6, -3.4]} t={t} />
    <Person p={[-4.6, 0, -2.4]} h={3.7} look={mother} f={f} pose={{ mood: "smile", arms: "down", lookX: 0.5 }} />
    <Person p={[-2.4, 0, -2.4]} h={2.3} look={kid} f={f} pose={{ mood: "smile", arms: "up", lookX: 0.5 }} />
    <Person p={[4.6, 0, -2.4]} h={3.85} look={father} f={f} pose={{ mood: "smile", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 57.38 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#38b6d9" lines={[{ t: "ROBOTS DIVING AGAIN", s: 68, c: "#8ae8ff" }]} /></group> : null}
    {sK > 0.02 && t < 59.29 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="MAY FINALLY GIVE THEM UP" color="#2fd46a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.0, -9.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 4.77, 15.65, 23.98, 33.26, 41.81, 52.37, 60.73];
export const TdnV50: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#081120">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1828" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#130e1d" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a2030" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#040d18" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0e1d15" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#081426" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 4.77 ? "rgba(120,190,255,.06)" : t < 15.65 ? "rgba(255,150,110,.06)" : t < 23.98 ? "rgba(160,170,255,.06)" : t < 33.26 ? "rgba(120,190,255,.06)" : t < 41.81 ? "rgba(80,150,255,.06)" : t < 52.37 ? "rgba(120,255,170,.06)" : "rgba(120,190,255,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
