// FB REEL #42 — "One Jet Down. Two Stories. Nobody Agrees."
// FB 20:00 slot, premake 6 Dec 2026. Story: a US Air Force F-16 went down
// near the Strait of Hormuz on Friday 4 Dec 2026; the pilot ejected near
// the coast of Oman and was first picked up by an unmanned Saronic Corsair
// drone boat (24-foot, US Navy Task Force 59), then recovered by a USAF
// combat search and rescue task force; pilot in good condition (CENTCOM;
// Trump: "great shape"). Cause under investigation. TWO CLAIMS, both
// presented as claims only: (US) a US official told CBS the jet is
// believed to have been hit by a surface-to-air missile; WaPo: the
// Pentagon is treating it as a likely shoot-down by Iranian forces; three
// US officials told CNN on Saturday the military is investigating it as a
// potential friendly-fire incident. (Iran) Mehr news agency first claimed
// Iranian air defenses downed the jet — report promptly scrubbed; then
// Khatam al-Anbiya Central Headquarters (spokesman Ebrahim Zolfaghari, on
// state TV) said the jet was hit by a missile fired by ANOTHER US F-16 —
// friendly fire from "gross operational error and misidentification" by
// CENTCOM; no evidence provided. IRGC separately claimed it captured a US
// unmanned vessel overnight. Verified 6 Dec 2026 (CNN 5 Dec updated;
// The War Zone 5 Dec; NY Post 5 Dec — all agree on the core facts above).
// 9:16 720x1280 30fps, 1433 frames (47.67 s voiceover). Production only — parent releases.
// CUTS = [0, 3.1, 9.25, 15.57, 24.09, 31.66, 40.57, 43.95, 47.67].
// S1 hook one jet down / two stories / S2 F-16 down Friday, pilot ejected
// near Oman / S3 robot boat rescue (Corsair) / S4 PAYOFF MIDDLE: Washington
// says missile hit, likely shoot-down by Iranian forces / S5 three US
// officials investigating friendly fire; Tehran changed its story / S6
// Iran's two claims: we shot it down (deleted) -> friendly fire, no
// evidence / S7 cause under investigation, pilot in great shape / S8
// closing: one jet, two stories — which do you believe?
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane, BrickWall } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Building } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const reporter: Look = { skin: "#d9a06a", body: "#2a5e8f", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const officer: Look = { skin: "#c98f5f", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const pilot: Look = { skin: "#e8b98d", body: "#3a5a2a", outfit: "shirt", shirt: "#5a7a3a", hair: "short", hairColor: "#4a3520", shoe: "#0c0c12" };
const spokesman: Look = { skin: "#f2c894", body: "#3a3a4a", outfit: "blazer", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV33/FbV32) ---------- */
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

/* ---------- shared props (same as FbV33) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);

/* the falling jet silhouette: fuselage + swept wings + tail, tilted nose-down */
const Jet: React.FC<{ p: V3; rot?: V3; s?: number; color?: string }> = ({ p, rot = [0, 0, -0.45], s = 1, color = "#1a1a22" }) => (
  <group position={p} rotation={rot} scale={[s, s, s]}>
    <Box p={[0, 0, 0]} s={[3.4, 0.5, 0.5]} color={color} line={2} />
    <Box p={[-0.2, 0, 0]} s={[1.4, 0.16, 2.6]} color={color} line={2} />
    <Box p={[-1.5, 0.35, 0]} s={[0.9, 0.5, 0.16]} color={color} line={2} />
    <Box p={[1.6, 0, 0]} s={[0.7, 0.28, 0.28]} color="#3a3a4a" line={2} />
  </group>
);

/* =================== S1 0 – 3.1  hook: one jet down, two stories =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 3.1, pos: [0, 4.2, 16.6], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.55, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#0e1a30" b="#0a1424" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#101c36" line={0} />
    {/* night strait: moon glow + a jet silhouette trailing fire */}
    <Glow p={[6.5, 9.2, -10.6]} r={2.6} color="#e8eef7" o={0.5} />
    <Glow p={[-3.2, 8.2, -10.5]} r={2.8} color="#ff7a2a" o={0.7} />
    <Jet p={[-3.2, 8.0, -9.0]} rot={[0, 0, -0.5]} s={1.1} color="#4a4a5e" />
    <Box p={[-6.4, 0.35, -6.6]} s={[10.5, 0.7, 7.5]} color="#12365e" line={2} />
    <Box p={[6.4, 0.35, -6.6]} s={[10.5, 0.7, 7.5]} color="#12365e" line={2} />
    <Person p={[-4.6, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -4.2]} h={3.7} look={officer} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5, sweat: 0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.7, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#2a0d05" frame="#ff7a2a" lines={[{ t: "ONE JET DOWN", s: 100, c: "#ffb37a" }, { t: "TWO STORIES", s: 88, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 3.1 – 9.25  F-16 down Friday; pilot ejected near Oman =================== */
const K2: Key[] = [
  { t: 3.1, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 9.25, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 3.4, 3.95, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 6.9, 7.45, Easing.out(Easing.back(1.7)));
  const fall = seg(t, 3.4, 8.6, Easing.out(Easing.cubic));
  const jx = 3.0 - 4.0 * fall, jy = 9.0 - 4.6 * fall;
  const chK = seg(t, 6.9, 7.4, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[3.55, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16324a" b="#0f2438" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#14273e" line={0} />
    {/* the Oman coast: dark ridge on the left; open sea right */}
    <Box p={[-7.5, 1.4, -8.6]} s={[9.0, 2.8, 2.4]} color="#1d2c3a" line={2} />
    <Box p={[-7.5, 3.2, -8.6]} s={[5.5, 1.2, 2.2]} color="#24384a" line={2} />
    <Box p={[4.5, 0.3, -6.6]} s={[13.5, 0.6, 8.0]} color="#1e5e8f" line={2} />
    {/* the falling jet + smoke trail */}
    <Jet p={[jx, jy, -8.6]} rot={[0, 0, -0.5 - 0.35 * fall]} s={1.0} />
    <Glow p={[jx + 1.6, jy + 0.9, -8.5]} r={1.1} color="#8a8a9a" o={0.4} />
    <Glow p={[jx + 2.6, jy + 1.4, -8.5]} r={0.8} color="#8a8a9a" o={0.3} />
    <Glow p={[jx + 0.9, jy + 0.4, -8.5]} r={1.4} color="#ff7a2a" o={0.35} />
    {/* the pilot under his parachute, down on the water — canopy low, strings to his shoulders */}
    {chK > 0.02 ? <group position={[2.6, 0, -4.6]} scale={[chK, chK, 1]}>
      <Box p={[0, 4.35, 0]} s={[4.6, 0.35, 0.4]} color="#e8eef7" line={2} />
      <Box p={[0, 4.65, 0]} s={[3.4, 0.3, 0.4]} color="#e5233a" line={2} />
      <Box p={[-1.6, 3.5, 0]} s={[0.08, 1.7, 0.08]} color="#f5f7fa" line={0} />
      <Box p={[1.6, 3.5, 0]} s={[0.08, 1.7, 0.08]} color="#f5f7fa" line={0} />
    </group> : null}
    {chK > 0.02 ? <Person p={[2.6, -0.35, -4.6]} h={3.0} look={pilot} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5 }} /> : null}
    <Person p={[-4.8, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    {bK > 0.02 && t < 6.9 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0a2436" frame="#38b6d9" lines={[{ t: "STRAIT OF HORMUZ", s: 82, c: "#8ae8ff" }, { t: "FRIDAY", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0a2436" frame="#38b6d9" lines={[{ t: "PILOT EJECTED", s: 88, c: "#8ae8ff" }, { t: "NEAR OMAN", s: 80, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 9.25 – 15.57  the robot boat rescue =================== */
const K3: Key[] = [
  { t: 9.25, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 15.57, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 9.55, 10.1, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 11.3, 11.85, Easing.out(Easing.back(1.7)));
  const bob = Math.sin(t * 2.2) * 0.12;
  return (<>
    <Cam t={t} keys={K3} impacts={[[9.7, 0.08]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#12365e" b="#0d2a4a" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16324a" line={0} />
    <Glow p={[0, 8.6, -10.6]} r={4.6} color="#ffd36a" o={0.3} />
    {/* open sea: wave slabs + the unmanned boat closing in on the pilot */}
    <Box p={[0, 0.3, -5.4]} s={[20.0, 0.6, 9.0]} color="#1e5e8f" line={2} />
    <Box p={[-6.5, 0.55, -4.2]} s={[5.0, 0.3, 1.2]} color="#8ae8ff" line={0} />
    <Box p={[5.8, 0.55, -6.8]} s={[5.0, 0.3, 1.2]} color="#8ae8ff" line={0} />
    {/* the Saronic Corsair: low grey hull, cabin, mast — no crew aboard */}
    <group position={[-2.2, 0.6 + bob, -5.2]}>
      <Box p={[0, 0, 0]} s={[4.6, 0.85, 1.7]} color="#5a6a7a" line={2} />
      <Box p={[-0.6, 0.65, 0]} s={[1.7, 0.7, 1.2]} color="#3a4a5a" line={2} />
      <Cyl p={[0.9, 0.9, 0]} rt={0.09} rb={0.09} h={1.4} color="#2a2a34" line={1} />
      <Box p={[2.1, 0.35, 0]} s={[0.5, 0.35, 0.5]} color="#e5233a" line={1} />
    </group>
    <Person p={[-2.2, 1.05, -5.2]} h={2.4} look={officer} f={f} pose={{ mood: "smile", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.6 }} />
    <Person p={[3.8, -0.35, -4.4]} h={2.8} look={pilot} f={f} pose={{ mood: "smile", arms: "hold", lookX: -0.5 }} />
    <Box p={[3.8, 0.45, -4.4]} s={[3.4, 0.45, 2.2]} color="#e5632a" line={2} />
    <Person p={[-5.2, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0a2436" frame="#38b6d9" lines={[{ t: "A ROBOT BOAT", s: 92, c: "#8ae8ff" }, { t: "SAVED HIM", s: 88, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.7, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="THE SARONIC CORSAIR" bg="#101828" fg="#ffd36a" size={68} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S4 15.57 – 24.09  PAYOFF MIDDLE: Washington says missile hit =================== */
const K4: Key[] = [
  { t: 15.57, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 24.09, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const sK = seg(t, 16.2, 16.75, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 18.3, 18.85, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 20.9, 21.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[18.45, 0.09], [21.05, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#2a1214" b="#1f0d0f" unit={2.6} w={58} d={48} />
    <BrickWall p={[0, 5.8, -10.4]} s={[27, 11.6]} a="#4a1a1e" b="#381216" />
    {/* the war-room map: coastline slab, red missile arc dots, blue ship markers */}
    <Box p={[0, 4.2, -8.6]} s={[16.0, 7.0, 0.5]} color="#101828" line={2} />
    <Box p={[-5.5, 3.0, -8.3]} s={[5.0, 4.5, 0.4]} color="#2a3a4a" line={1} />
    <Glow p={[2.5, 6.0, -8.3]} r={1.0} color="#e5233a" o={0.6} />
    <Glow p={[0.5, 4.6, -8.3]} r={0.7} color="#e5233a" o={0.5} />
    <Glow p={[-1.5, 3.4, -8.3]} r={0.7} color="#e5233a" o={0.5} />
    <Box p={[4.5, 2.6, -8.3]} s={[1.1, 0.7, 0.4]} color="#38b6d9" line={1} />
    <Box p={[-2.5, 6.8, -8.3]} s={[1.1, 0.7, 0.4]} color="#38b6d9" line={1} />
    <Person p={[-5.2, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.2, 0, -4.2]} h={3.7} look={officer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    {sK > 0.02 && t < 18.3 ? <group position={[0, 9.7, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.0, 0.95]} text="WASHINGTON SAYS" bg="#2a0d05" fg="#ffb37a" size={72} frame="#e5632a" /></group> : null}
    {bK > 0.02 && t < 20.9 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "HIT BY A MISSILE?", s: 84, c: "#ff9a8a" }, { t: "US OFFICIAL BELIEVES SO", s: 54, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "LIKELY SHOOT-DOWN", s: 80, c: "#ff9a8a" }, { t: "BY IRANIAN FORCES", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 24.09 – 31.66  three officials investigating friendly fire; Tehran changed its story =================== */
const K5: Key[] = [
  { t: 24.09, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 31.66, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 24.4, 24.95, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 27.9, 28.45, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 29.6, 30.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[24.55, 0.08], [28.05, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#14202e" b="#0f1824" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#182636" line={0} />
    {/* the question wall: three file stacks for three officials */}
    {[-6.5, 0, 6.5].map((x, i) => (
      <group key={i} position={[x, 0, -8.2]}>
        <Box p={[0, 0.9, 0]} s={[3.4, 1.8, 1.0]} color="#f5f7fa" line={2} />
        <Box p={[0, 2.1, 0]} s={[3.0, 0.9, 1.0]} color="#c9a227" line={2} />
        <Box p={[0, 2.9, 0]} s={[2.6, 0.6, 1.0]} color="#e5233a" line={2} />
      </group>
    ))}
    <Glow p={[0, 8.6, -10.6]} r={4.0} color="#8ae8ff" o={0.25} />
    <Person p={[-5.2, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.2, 0, -4.2]} h={3.7} look={officer} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5, sweat: 0.5 }} />
    {bK > 0.02 && t < 27.9 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#38b6d9" lines={[{ t: "THREE US OFFICIALS", s: 80, c: "#8ae8ff" }, { t: "INVESTIGATING", s: 88, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 && t < 29.6 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "FRIENDLY FIRE?", s: 100, c: "#ff9a8a" }, { t: "THE US IS CHECKING", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.7, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="TEHRAN CHANGED ITS STORY" bg="#2a0d05" fg="#ffb37a" size={62} frame="#e5632a" /></group> : null}
  </>);
};

/* =================== S6 31.66 – 40.57  Iran's two claims: shot it down (deleted) -> friendly fire =================== */
const K6: Key[] = [
  { t: 31.66, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 40.57, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 31.95, 32.5, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 34.5, 35.05, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 35.7, 36.25, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 39.9, 40.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[32.1, 0.08], [35.85, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#2a1214" b="#1f0d0f" unit={2.6} w={58} d={48} />
    <BrickWall p={[0, 5.8, -10.4]} s={[27, 11.6]} a="#4a1a1e" b="#381216" />
    {/* the news desk: two microphones, a paper stack, a red backdrop glow */}
    <Box p={[0, 1.1, -6.8]} s={[10.0, 2.2, 2.4]} color="#5e2d0e" line={2} />
    <Cyl p={[-1.2, 2.6, -6.8]} rt={0.28} rb={0.28} h={1.0} color="#1d2f4d" line={1} />
    <Cyl p={[1.2, 2.6, -6.8]} rt={0.28} rb={0.28} h={1.0} color="#1d2f4d" line={1} />
    <Glow p={[0, 8.6, -10.6]} r={4.4} color="#e5233a" o={0.3} />
    <Person p={[-5.2, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.2, 0, -4.2]} h={3.7} look={spokesman} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 && t < 35.7 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "IRAN: WE SHOT", s: 88, c: "#ff9a8a" }, { t: "IT DOWN", s: 88, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 35.7 ? <group position={[0, 9.7, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.0, 0.95]} text="REPORT DELETED" bg="#2a0f14" fg="#ff9a8a" size={76} frame="#e5233a" /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "IRAN NOW SAYS:", s: 76, c: "#ff9a8a" }, { t: "FRIENDLY FIRE", s: 88, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 ? <group position={[0, 9.7, -9.8]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="NO EVIDENCE SHOWN" bg="#101828" fg="#ffd36a" size={68} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S7 40.57 – 43.95  cause under investigation; pilot in great shape =================== */
const K7: Key[] = [
  { t: 40.57, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 43.95, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 40.85, 41.4, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 42.5, 43.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[41.0, 0.08]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#12365e" b="#0d2a4a" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16324a" line={0} />
    <Glow p={[0, 8.6, -10.6]} r={4.6} color="#ffd36a" o={0.35} />
    <Box p={[0, 0.3, -5.4]} s={[20.0, 0.6, 9.0]} color="#1e5e8f" line={2} />
    <Plant p={[-8.8, 0, -4.6]} />
    <Plant p={[8.8, 0, -4.6]} />
    <Person p={[-4.8, 0, -4.2]} h={3.7} look={pilot} f={f} pose={{ mood: "smile", arms: "down", lookX: 0.5 }} />
    <Person p={[4.8, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "smile", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#38b6d9" lines={[{ t: "CAUSE UNDER", s: 88, c: "#8ae8ff" }, { t: "INVESTIGATION", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.7, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="PILOT IN GREAT SHAPE" bg="#101828" fg="#ffd36a" size={68} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S8 43.95 – 47.67  closing: one jet, two stories — which do you believe? =================== */
const K8: Key[] = [
  { t: 43.95, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 47.67, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S8 = ({ t, f }: Ctx) => {
  const bK = seg(t, 44.25, 44.8, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 45.9, 46.45, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 46.7, 47.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[0, 6.8, -10.6]} r={4.4} color="#ff8a3c" o={0.4} />
    {/* dusk skyline — brand sign sits high at y=8.2, clear of every roofline (fb26 lesson) */}
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Building p={[0, 0, -13]} s={[4.2, 5.0, 3]} color="#1a2440" seed={11} />
    <Person p={[-5.2, 0, -5.2]} h={3.85} look={reporter} f={f} pose={{ mood: "smile", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.2, 0, -5.2]} h={3.85} look={pilot} f={f} pose={{ mood: "smile", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 45.9 ? <group position={[0, 12.6, -10.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#ff7a2a" lines={[{ t: "ONE JET.", s: 88, c: "#f5f7fa" }, { t: "TWO STORIES.", s: 88, c: "#ffb37a" }]} /></group> : null}
    {sK > 0.02 && t < 46.7 ? <group position={[0, 9.6, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="WHICH DO YOU BELIEVE?" bg="#101828" fg="#8ae8ff" size={64} frame="#38b6d9" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 3.1, 9.25, 15.57, 24.09, 31.66, 40.57, 43.95, 47.67];
export const FbV42: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1226">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0e1a30" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#12365e" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1f0d0f" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0e1424" trans="flash">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#1d0d10" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0d2a4a" trans="flash">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0c1626">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 3.1 ? "rgba(40,80,160,.07)" : t < 9.25 ? "rgba(60,140,220,.06)" : t < 15.57 ? "rgba(80,180,255,.06)" : t < 24.09 ? "rgba(255,80,60,.06)" : t < 31.66 ? "rgba(120,190,255,.05)" : t < 40.57 ? "rgba(255,80,60,.06)" : t < 43.95 ? "rgba(80,180,255,.05)" : "rgba(255,160,80,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
