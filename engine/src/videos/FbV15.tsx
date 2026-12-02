// FB REEL #15 — "One Satellite. One Shot.":
// The Pentagon confirmed on Tue 1 Dec 2026 that China recently tested a
// space-based weapon. Reuters first reported it: the test happened in late
// October, in low Earth orbit a few hundred kilometres up; the weapon had
// been launched into orbit several months earlier. One source described it
// as a kinetic weapon system able to attack another satellite with a missile
// or a physical projectile; it left no debris field. The Pentagon said the
// test proves space is now treated as a warfighting domain and that China is
// building weapons that threaten US national security. President Trump said
// America is watching closely and that the US tests weapons in space too.
// Both said the test shows why the Space Force was created.
// Verified 3 Dec 2026 (AP via Military.com; Reuters via The War Zone /
// BusinessWorld; The Hindu BusinessLine; Korea JoongAng Daily).
// CAUTION: what exactly was tested is unclear — the script says "one source
// described it as" and "left no debris field", never claims a satellite was
// hit; China has not confirmed the test (embassy: unaware). No claim about
// which satellite carried the weapon.
// 9:16 720x1280 30fps, 1378 frames (45.85 s voiceover). Production only — parent releases.
// CUTS = [0, 3.88, 10.02, 14.84, 22.24, 29.58, 35.27, 45.85].
// S1 hook / S2 Pentagon confirms / S3 Reuters: late October / S4 kinetic weapon /
// S5 warfighting domain / S6 Trump: we test too / S7 Space Force + the question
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

const general: Look = { skin: "#c98f5f", body: "#1d2f4d", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const reporter: Look = { skin: "#e8b98d", body: "#5e2a2a", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const president: Look = { skin: "#f2c894", body: "#1d2a44", outfit: "suit", tie: "#e5233a", hair: "swept", hairColor: "#e8d27a", shoe: "#0c0c12" };
const officer: Look = { skin: "#d9a06a", body: "#2f4a2a", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#1b1b2a" };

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
/* a small satellite: body + two solar panels + dish */
const Satellite: React.FC<{ p: V3; s?: number; tilt?: number }> = ({ p, s = 1, tilt = 0.12 }) => (
  <group position={p} scale={[s, s, s]} rotation={[0, 0, tilt]}>
    <Box p={[-2.2, 0, 0]} s={[2.6, 0.18, 1.2]} color="#2f6fb2" line={2} />
    <Box p={[2.2, 0, 0]} s={[2.6, 0.18, 1.2]} color="#2f6fb2" line={2} />
    <Box p={[0, 0, 0]} s={[2.0, 1.4, 1.4]} color="#c8ccd4" line={2} />
    <Box p={[0, 0, 0.85]} s={[1.2, 0.8, 0.2]} color="#e5233a" line={1} />
    <Cyl p={[0, 0.95, 0]} rt={0.28} rb={0.28} h={0.5} color="#8a8f9c" line={1} />
    <Glow p={[0, 0, 0]} r={1.6} color="#8ae8ff" o={0.25} />
  </group>
);
/* a crosshair ring drawn on a canvas, for the target satellite */
const Crosshair: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <CanvasPlane p={p} s={[3.4 * s, 3.4 * s]} px={[256, 256]} draw={(c, W, H) => {
    c.clearRect(0, 0, W, H); c.strokeStyle = "#ff5a4c"; c.lineWidth = 10;
    c.beginPath(); c.arc(W / 2, H / 2, 100, 0, 7); c.stroke();
    c.beginPath(); c.moveTo(W / 2 - 120, H / 2); c.lineTo(W / 2 - 70, H / 2); c.moveTo(W / 2 + 70, H / 2); c.lineTo(W / 2 + 120, H / 2);
    c.moveTo(W / 2, H / 2 - 120); c.lineTo(W / 2, H / 2 - 70); c.moveTo(W / 2, H / 2 + 70); c.lineTo(W / 2, H / 2 + 120); c.stroke();
    c.fillStyle = "#ff5a4c"; c.beginPath(); c.arc(W / 2, H / 2, 12, 0, 7); c.fill();
  }} />
);

/* =================== S1 0 – 3.88  hook: one satellite, one shot =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.6, 18.0], look: [0, 4.6, -6], fov: 60 },
  { t: 3.88, pos: [0, 4.4, 16.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.4, 0.95, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 1.3, 1.85, Easing.out(Easing.back(1.7)));
  const b3K = seg(t, 2.6, 3.15, Easing.out(Easing.back(1.7)));
  const drift = Math.sin(t * 0.9) * 0.35;
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.5, 0.09]]} />
    <Lights warm="#dfe8ff" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Ball p={[0, -2.6, -14]} r={9.0} color="#2f6fb2" s={[1.3, 0.5, 0.6]} />
    <Satellite p={[-2.2 + drift, 6.2, -6.0]} s={0.9} />
    <Satellite p={[3.4 - drift, 3.4, -6.4]} s={0.72} tilt={-0.2} />
    <Crosshair p={[3.4 - drift, 3.4, -5.6]} s={0.9} />
    <Ball p={[0.6, 4.8, -6.0]} r={0.16} color="#ffb03a" />
    {bK > 0.02 && t < 1.3 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "ONE SATELLITE", s: 68, c: "#ffd36a" }]} /></group> : null}
    {b2K > 0.02 && t < 2.6 ? <group position={[0, 13.4, -10.4]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "ONE SHOT", s: 96, c: "#ff9a8a" }]} /></group> : null}
    {b3K > 0.02 ? <group position={[0, 10.0, -10]} scale={[b3K, b3K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "A WAR IN SPACE", s: 64, c: "#8ae8ff" }, { t: "JUST GOT REAL", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 3.88 – 10.02  the Pentagon confirms =================== */
const K2: Key[] = [
  { t: 3.88, pos: [-1.2, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 10.02, pos: [-0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const sK = seg(t, 4.1, 4.65, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 5.6, 6.15, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 8.0, 8.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#14263e" b="#101e33" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* the Pentagon: five-sided building silhouette */}
    <CanvasPlane p={[0, 7.4, -9.6]} s={[10.5, 5.4]} px={[768, 395]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#0e1630"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#8a8f9c"; c.beginPath(); c.moveTo(W / 2, 60); c.lineTo(660, 150); c.lineTo(620, 330); c.lineTo(148, 330); c.lineTo(108, 150); c.closePath(); c.fill();
      c.fillStyle = "#ffd36a"; for (let i = 0; i < 5; i++) c.fillRect(240 + i * 56, 200, 30, 60);
      c.fillStyle = "#f5f7fa"; c.font = "900 52px Inter, Arial"; c.textAlign = "center"; c.fillText("THE PENTAGON", W / 2, H - 24);
    }} />
    <Person p={[-4.4, 0, -5.4]} h={3.85} look={general} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.4, 0, -5.4]} h={3.8} look={reporter} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {sK > 0.02 && t < 5.6 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.0, 0.95]} text="THE PENTAGON CONFIRMS" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" /></group> : null}
    {bK > 0.02 && t < 8.0 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "CHINA TESTED", s: 72, c: "#ff9a8a" }, { t: "A SPACE WEAPON", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 10.0, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "BUILT TO HUNT", s: 64, c: "#8ae8ff" }, { t: "OTHER SATELLITES", s: 60, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 10.02 – 14.84  Reuters: late October =================== */
const K3: Key[] = [
  { t: 10.02, pos: [1.2, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 14.84, pos: [0.8, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const sK = seg(t, 10.3, 10.85, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 12.0, 12.55, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 13.6, 14.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Satellite p={[0, 6.0, -6.2]} s={0.85} />
    <Person p={[-4.4, 0, -5.4]} h={3.85} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.4, 0, -5.4]} h={3.8} look={officer} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {sK > 0.02 && t < 12.0 ? <group position={[0, 13.4, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.0, 0.95]} text="REUTERS FIRST REPORTED IT" bg="#101828" fg="#ffd36a" size={72} frame="#c9a227" /></group> : null}
    {bK > 0.02 && t < 13.6 ? <group position={[0, 10.0, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "LATE OCTOBER", s: 76, c: "#8ae8ff" }]} /></group> : null}
    {s2K > 0.02 ? <group position={[0, 6.6, -9.4]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[10.4, 0.95]} text="A FEW HUNDRED KM UP" bg="#101828" fg="#ffd36a" size={88} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S4 14.84 – 22.24  kinetic weapon, no debris =================== */
const K4: Key[] = [
  { t: 14.84, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 22.24, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 15.5, 16.05, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 19.4, 19.95, Easing.out(Easing.back(1.7)));
  const prog = clamp(seg(t, 16.4, 19.2));
  const px = lerp(-2.4, 3.0, prog);
  return (<>
    <Cam t={t} keys={K4} impacts={[[15.6, 0.08]]} />
    <Lights warm="#ffd9c4" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Ball p={[0, -2.6, -14]} r={9.0} color="#2f6fb2" s={[1.3, 0.5, 0.6]} />
    <Satellite p={[-3.2, 6.4, -6.0]} s={0.85} />
    <Satellite p={[3.6, 4.6, -6.4]} s={0.7} tilt={-0.2} />
    <Crosshair p={[3.6, 4.6, -5.6]} s={0.85} />
    {prog > 0.02 && prog < 0.98 ? <Ball p={[px, 5.5, -5.8]} r={0.18} color="#ffb03a" /> : null}
    {prog >= 0.98 ? <Glow p={[3.6, 4.6, -5.8]} r={1.8} color="#ffb03a" o={0.6} /> : null}
    {bK > 0.02 && t < 19.4 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "KINETIC WEAPON", s: 68, c: "#ff9a8a" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 10.0, -10]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "NO DEBRIS FIELD", s: 68, c: "#8affc1" }]} /></group> : null}
  </>);
};

/* =================== S5 22.24 – 29.58  warfighting domain =================== */
const K5: Key[] = [
  { t: 22.24, pos: [-1.0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 29.58, pos: [-0.6, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 23.4, 23.95, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 27.0, 27.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[23.5, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2c1218" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={4.0} color="#e5233a" o={0.3} />
    <CanvasPlane p={[0, 7.0, -9.2]} s={[10.5, 5.0]} px={[768, 365]} frame="#e5233a" draw={(c, W, H) => {
      c.fillStyle = "#0d1524"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#2f6fb2"; c.beginPath(); c.arc(180, 180, 110, 0, 7); c.fill();
      c.fillStyle = "#2fd46a"; c.beginPath(); c.arc(150, 150, 34, 0, 7); c.fill(); c.beginPath(); c.arc(220, 220, 44, 0, 7); c.fill();
      c.strokeStyle = "#ff5a4c"; c.lineWidth = 8; c.beginPath(); c.arc(560, 180, 90, 0, 7); c.stroke();
      c.beginPath(); c.moveTo(560, 60); c.lineTo(560, 300); c.moveTo(440, 180); c.lineTo(680, 180); c.stroke();
      c.fillStyle = "#f5f7fa"; c.font = "900 46px Inter, Arial"; c.textAlign = "center"; c.fillText("EARTH · ORBIT", W / 2, H - 24);
    }} />
    <Person p={[-4.4, 0, -5.4]} h={3.85} look={general} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.4, 0, -5.4]} h={3.8} look={officer} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.3 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 27.0 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "SPACE IS NOW A", s: 60, c: "#ff9a8a" }, { t: "WARFIGHTING DOMAIN", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -10.2]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="THREATENS AMERICAN SECURITY" bg="#101828" fg="#ffd36a" size={62} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S6 29.58 – 35.27  Trump: we test too =================== */
const K6: Key[] = [
  { t: 29.58, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 35.27, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 30.0, 30.55, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 32.6, 33.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={3.2} color="#ffd36a" o={0.35} />
    <Box p={[0, 1.0, -5.6]} s={[4.6, 2.0, 2.0]} color="#3a2c1c" line={2} />
    <Person p={[0, 2.0, -5.6]} h={3.6} look={president} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.3 }} />
    <Person p={[-4.6, 0, -3.2]} h={3.8} look={reporter} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[4.6, 0, -3.2]} h={3.8} look={general} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 32.6 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "AMERICA IS WATCHING", s: 60, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 10.0, -10]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "WE TEST WEAPONS", s: 64, c: "#8ae8ff" }, { t: "IN SPACE TOO", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S7 35.27 – 45.85  Space Force + the question =================== */
const K7: Key[] = [
  { t: 35.27, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 45.85, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 36.0, 36.55, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 39.4, 39.95, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 44.6, 45.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#dfe8ff" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Ball p={[0, -2.6, -14]} r={9.0} color="#2f6fb2" s={[1.3, 0.5, 0.6]} />
    <Satellite p={[0, 5.6, -6.2]} s={0.9} />
    <Person p={[-4.6, 0, -3.2]} h={3.85} look={general} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[4.6, 0, -3.2]} h={3.8} look={officer} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 39.4 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "WHY THE SPACE FORCE", s: 60, c: "#ffd36a" }, { t: "WAS CREATED", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {qK > 0.02 && t < 44.6 ? <group position={[0, 10.0, -10]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "WHO PROTECTS", s: 64, c: "#8ae8ff" }, { t: "THE SKY ABOVE US?", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 6.6, -9.4]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 3.88, 10.02, 14.84, 22.24, 29.58, 35.27, 45.85];
export const FbV15: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1120">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101e33" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#121c30" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1120" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1b0d0f" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#121c30" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a1120">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 3.88 ? "rgba(120,190,255,.06)" : t < 10.02 ? "rgba(120,190,255,.06)" : t < 14.84 ? "rgba(255,200,110,.06)" : t < 22.24 ? "rgba(255,140,60,.06)" : t < 29.58 ? "rgba(255,80,60,.07)" : t < 35.27 ? "rgba(255,200,110,.06)" : "rgba(120,190,255,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
