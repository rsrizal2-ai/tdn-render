// FB REEL #50 — "1.5 Million Teens. Banned Overnight."
// FB 12:00 slot, premake 7 Dec 2026. Story: Meta removed 1,536,000
// Facebook + Instagram accounts belonging to under-16s in Australia in
// the first year of the world-first under-16 social media ban (law in
// force 10 Dec 2025, over children's physical/mental health fears);
// >1,000,000 on Instagram, 477,000 on Facebook; total doubled since
// 30 June (750,000 -> 1,536,000) via proactive AI enforcement + parent
// reports. Twist: eSafety survey (Jul 2026, Mar 2026 data) — 81% of
// under-16s still used at least one restricted platform ~3 months in.
// Verified 7 Dec 2026 (Reuters 6 Dec via SRN News; Guardian/ABC;
// TradingView/Benzinga; The Times for the 81%). ACCURACY: the figure is
// ACCOUNTS, not unique kids — script says "accounts"; "banned overnight"
// is the title hook only, script corrects to "in one year".
// Hook-first, payoff (the Instagram/Facebook split) in the middle.
// 9:16 720x1280 30fps, 1324 frames (44.04 s voiceover). Production only — parent releases.
// CUTS = [0, 2.98, 9.37, 12.69, 17.10, 23.77, 30.93, 37.94, 44.04].
// S1 hook 1.5 MILLION TEEN ACCOUNTS GONE / S2 world-first ban, 1,536,000
// wiped / S3 Facebook + Instagram, kids under 16 / S4 payoff split
// >1M Instagram, 477,000 Facebook / S5 first country on Earth, last
// December, health fears / S6 doubled since June, AI hunts + parents
// report / S7 twist: 81% still using / S8 gone vs still scrolling + brand.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Building, StreetLamp } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const teen1: Look = { skin: "#e8b98d", body: "#7a3ae8", outfit: "hoodie", shirt: "#7a3ae8", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const teen2: Look = { skin: "#c98f5f", body: "#0e9e8e", outfit: "hoodie", shirt: "#0e9e8e", hair: "bob", hairColor: "#3a2a1a", shoe: "#0c0c12" };
const teen3: Look = { skin: "#8a5a32", body: "#e83a7a", outfit: "hoodie", shirt: "#e83a7a", hair: "short", hairColor: "#0c0c12", shoe: "#0c0c12" };
const parent: Look = { skin: "#d9a06a", body: "#2a5e8f", outfit: "shirt", shirt: "#f5f7fa", hair: "bob", hairColor: "#2c2c38", shoe: "#0c0c12" };
const official: Look = { skin: "#e8b98d", body: "#2a2a3a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV48/FbV46) ---------- */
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
const Phone = ({ p, screen = "#8ae8ff" }: { p: V3; screen?: string }) => (
  <group position={p} rotation={[-0.35, 0, 0]}>
    <Box p={[0, 0, 0]} s={[0.62, 1.15, 0.09]} color="#14141c" line={1} />
    <Box p={[0, 0, 0.06]} s={[0.5, 1.0, 0.03]} color={screen} line={0} />
  </group>
);
const Skyline = () => (<>
  <Building p={[-9.0, 0, -12]} s={[3.8, 8.0, 3]} color="#23233a" seed={3} />
  <Building p={[9.2, 0, -12]} s={[3.6, 9.5, 3]} color="#1d1d30" seed={7} />
  <Building p={[0, 0, -13.5]} s={[4.6, 5.5, 3]} color="#1a2440" seed={11} />
</>);

/* =================== S1 0 – 2.98  hook: 1.5 million gone =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 16.3], look: [0, 4.6, -6], fov: 60 },
  { t: 2.98, pos: [0, 4.2, 14.6], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.15, 0.7, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.1]]} />
    <Lights warm="#ffdf9e" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#3a2a5e" b="#2c2048" unit={2.6} w={56} d={46} />
    <Skyline />
    <Glow p={[0, 8.6, -9.6]} r={3.2} color="#e83a7a" o={0.3} />
    <Person p={[-4.6, 0, -2.8]} h={3.5} look={teen1} f={f} pose={{ mood: "shock", arms: "hold", nerv: 0.5, sweat: 0.8, lookX: 0.5 }} />
    <Phone p={[-4.0, 2.2, -2.2]} screen="#3a3a4a" />
    <Person p={[0, 0, -3.4]} h={3.5} look={teen2} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.6, sweat: 0.9, lookX: 0 }} />
    <Person p={[4.6, 0, -2.8]} h={3.5} look={teen3} f={f} pose={{ mood: "worry", arms: "hold", nerv: 0.5, sweat: 0.7, lookX: -0.5 }} />
    <Phone p={[5.2, 2.2, -2.2]} screen="#3a3a4a" />
    {bK > 0.02 ? <group position={[0, 12.7, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "1.5 MILLION", s: 118, c: "#ff9a8a" }, { t: "TEEN ACCOUNTS GONE", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 2.98 – 9.37  world-first ban, 1,536,000 wiped =================== */
const K2: Key[] = [
  { t: 2.98, pos: [-1.2, 4.4, 15.4], look: [0, 4.4, -6], fov: 60 },
  { t: 9.37, pos: [-0.6, 4.2, 13.2], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 3.9, 4.45, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 6.7, 7.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[4.0, 0.09], [6.8, 0.11]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#2a4a6e" b="#203a58" unit={2.6} w={58} d={48} />
    <Skyline />
    <StreetLamp p={[-8.2, 0, -4]} />
    <StreetLamp p={[8.2, 0, -4]} />
    <Person p={[0, 0, -3.4]} h={3.9} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: 0 }} />
    <Person p={[-5.2, 0, -2.8]} h={3.5} look={teen1} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.5, sweat: 0.7, lookX: 0.5 }} />
    <Person p={[5.2, 0, -2.8]} h={3.5} look={teen2} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.5, sweat: 0.8, lookX: -0.5 }} />
    {bK > 0.02 && t < 6.7 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "WORLD-FIRST BAN", s: 88, c: "#ffd36a" }, { t: "AUSTRALIA", s: 88, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "1,536,000", s: 118, c: "#ff9a8a" }, { t: "ACCOUNTS WIPED OUT", s: 68, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 9.37 – 12.69  Facebook + Instagram, under 16 =================== */
const K3: Key[] = [
  { t: 9.37, pos: [0, 4.4, 15.2], look: [0, 4.4, -6], fov: 60 },
  { t: 12.69, pos: [0, 4.2, 13.6], look: [0, 4.4, -6], fov: 58 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 9.5, 10.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[9.6, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#4a2a5e" b="#3a2048" unit={2.6} w={58} d={48} />
    <Skyline />
    <Glow p={[-4.5, 6.5, -9]} r={2.6} color="#2a7ae8" o={0.35} />
    <Glow p={[4.5, 6.5, -9]} r={2.6} color="#e83a7a" o={0.35} />
    <Person p={[-4.6, 0, -2.8]} h={3.5} look={teen3} f={f} pose={{ mood: "worry", arms: "hold", nerv: 0.4, sweat: 0.6, lookX: 0.5 }} />
    <Phone p={[-4.0, 2.2, -2.2]} screen="#2a7ae8" />
    <Person p={[4.6, 0, -2.8]} h={3.5} look={teen1} f={f} pose={{ mood: "worry", arms: "hold", nerv: 0.4, sweat: 0.6, lookX: -0.5 }} />
    <Phone p={[5.2, 2.2, -2.2]} screen="#e83a7a" />
    {bK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#7a3ae8" lines={[{ t: "FACEBOOK + INSTAGRAM", s: 72, c: "#8ae8ff" }, { t: "KIDS UNDER 16", s: 92, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 12.69 – 17.10  payoff: the split =================== */
const K4: Key[] = [
  { t: 12.69, pos: [0, 4.4, 15.2], look: [0, 4.4, -6], fov: 60 },
  { t: 17.10, pos: [0, 4.2, 13.4], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 12.8, 13.35, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 14.6, 15.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[12.9, 0.09], [14.7, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#5e2a4a" b="#48203a" unit={2.6} w={58} d={48} />
    <Skyline />
    <Person p={[-5.2, 0, -2.8]} h={3.5} look={teen2} f={f} pose={{ mood: "shock", arms: "down", nerv: 0.5, sweat: 0.8, lookX: 0.5 }} />
    <Person p={[0, 0, -3.4]} h={3.9} look={official} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0 }} />
    <Person p={[5.2, 0, -2.8]} h={3.5} look={teen3} f={f} pose={{ mood: "shock", arms: "down", nerv: 0.5, sweat: 0.8, lookX: -0.5 }} />
    {bK > 0.02 && t < 14.6 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e83a7a" lines={[{ t: ">1,000,000", s: 108, c: "#ff9ac4" }, { t: "ON INSTAGRAM", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#2a7ae8" lines={[{ t: "477,000", s: 118, c: "#8ae8ff" }, { t: "ON FACEBOOK", s: 84, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 17.10 – 23.77  first country, last December =================== */
const K5: Key[] = [
  { t: 17.10, pos: [0, 4.4, 15.4], look: [0, 4.4, -6], fov: 60 },
  { t: 23.77, pos: [0, 4.2, 13.2], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 17.8, 18.35, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 21.5, 22.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[17.9, 0.09], [21.6, 0.09]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#2a5e4a" b="#204838" unit={2.6} w={58} d={48} />
    <Skyline />
    <Plant p={[-8.6, 0, -3.6]} />
    <Plant p={[8.6, 0, -3.6]} />
    <Glow p={[0, 8.8, -9.6]} r={3.4} color="#ffd36a" o={0.35} />
    <Person p={[0, 0, -3.4]} h={3.9} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0 }} />
    <Person p={[-5.2, 0, -2.8]} h={3.7} look={parent} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, sweat: 0.5, lookX: 0.5 }} />
    <Person p={[5.2, 0, -2.8]} h={3.5} look={teen1} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, sweat: 0.6, lookX: -0.5 }} />
    {bK > 0.02 && t < 21.5 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "FIRST COUNTRY", s: 92, c: "#ffd36a" }, { t: "ON EARTH", s: 92, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#2fd46a" lines={[{ t: "LAST DECEMBER", s: 92, c: "#8ae8a8" }, { t: "KIDS' HEALTH FEARS", s: 68, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 23.77 – 30.93  doubled, AI hunts, parents report =================== */
const K6: Key[] = [
  { t: 23.77, pos: [0, 4.5, 15.6], look: [0, 4.5, -6], fov: 60 },
  { t: 30.93, pos: [0, 4.3, 13.4], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 24.5, 25.05, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 28.3, 28.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[24.6, 0.09], [26.2, 0.09], [28.4, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#3a3a6e" b="#2c2c54" unit={2.6} w={58} d={48} />
    <Skyline />
    <Glow p={[0, 7.5, -9]} r={3.0} color="#8ae8ff" o={0.3} />
    <Person p={[-5.2, 0, -2.8]} h={3.5} look={teen2} f={f} pose={{ mood: "gulp", arms: "down", nerv: 0.6, sweat: 0.9, lookX: 0.5 }} />
    <Person p={[0, 0, -3.4]} h={3.9} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.95, armR: [0.95, 0.5], lookX: 0 }} />
    <Person p={[5.2, 0, -2.8]} h={3.7} look={parent} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [-0.9, 0.4], lookX: -0.5 }} />
    {bK > 0.02 && t < 28.3 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "DOUBLED SINCE JUNE", s: 80, c: "#ff9a8a" }, { t: "750,000 TO 1,536,000", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#8ae8ff" lines={[{ t: "META'S AI HUNTS", s: 80, c: "#8ae8ff" }, { t: "PARENTS REPORT THEM", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S7 30.93 – 37.94  twist: 81% still using =================== */
const K7: Key[] = [
  { t: 30.93, pos: [0, 4.4, 15.2], look: [0, 4.4, -6], fov: 60 },
  { t: 37.94, pos: [0, 4.2, 13.2], look: [0, 4.4, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 31.7, 32.25, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 33.3, 33.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[31.8, 0.09], [33.4, 0.11]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#5e4a2a" b="#483820" unit={2.6} w={60} d={52} />
    <Skyline />
    <Glow p={[0, 8.6, -9.6]} r={3.6} color="#ffd36a" o={0.4} />
    <Person p={[-4.6, 0, -2.8]} h={3.5} look={teen1} f={f} pose={{ mood: "grin", arms: "hold", lookX: 0.5 }} />
    <Phone p={[-4.0, 2.2, -2.2]} screen="#8ae8ff" />
    <Person p={[0, 0, -3.4]} h={3.5} look={teen3} f={f} pose={{ mood: "grin", arms: "hold", lookX: 0 }} />
    <Phone p={[0.6, 2.2, -2.8]} screen="#ff9ac4" />
    <Person p={[4.6, 0, -2.8]} h={3.5} look={teen2} f={f} pose={{ mood: "grin", arms: "hold", lookX: -0.5 }} />
    <Phone p={[5.2, 2.2, -2.2]} screen="#8ae8a8" />
    {bK > 0.02 && t < 33.3 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "BUT HERE'S", s: 88, c: "#ffd36a" }, { t: "THE TWIST...", s: 96, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#2fd46a" lines={[{ t: "81% STILL USING", s: 88, c: "#8ae8a8" }, { t: "SOCIAL MEDIA", s: 84, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S8 37.94 – 44.04  gone vs still scrolling + brand =================== */
const K8: Key[] = [
  { t: 37.94, pos: [0, 4.5, 15.6], look: [0, 4.5, -6], fov: 60 },
  { t: 44.04, pos: [0, 4.3, 13.6], look: [0, 4.5, -6], fov: 58 },
];
const S8 = ({ t, f }: Ctx) => {
  const sK = seg(t, 38.1, 38.65, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 40.8, 41.35, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 42.55, 43.1, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#3a2a5e" b="#2c2048" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1e1438" line={0} />
    <Glow p={[0, 6.8, -10.6]} r={4.4} color="#7a3ae8" o={0.4} />
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Building p={[0, 0, -13]} s={[4.2, 5.0, 3]} color="#1a2440" seed={11} />
    <Person p={[-5.2, 0, -5.2]} h={3.6} look={teen1} f={f} pose={{ mood: "grin", arms: "hold", lookX: 0.5 }} />
    <Phone p={[-4.6, 2.3, -4.6]} screen="#8ae8ff" />
    <Person p={[5.2, 0, -5.2]} h={3.6} look={teen2} f={f} pose={{ mood: "grin", arms: "hold", lookX: -0.5 }} />
    <Phone p={[5.8, 2.3, -4.6]} screen="#ff9ac4" />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {sK > 0.02 && t < 40.55 ? <group position={[0, 11.4, -9.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "1.5 MILLION", s: 104, c: "#ff9a8a" }, { t: "ACCOUNTS GONE", s: 88, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 && t < 42.4 ? <group position={[0, 11.4, -9.6]} scale={[s2K, s2K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#2fd46a" lines={[{ t: "MOST TEENS", s: 104, c: "#8ae8a8" }, { t: "STILL SCROLLING", s: 88, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 9.4, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[10.6, 1.15]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 2.98, 9.37, 12.69, 17.10, 23.77, 30.93, 37.94, 44.04];
export const FbV50: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1e1438">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#14263e" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#2a183e">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#38142c" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#12302a">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#1c1c42" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#382a14">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#160e2e" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 2.98 ? "rgba(232,58,122,.06)" : t < 9.37 ? "rgba(120,190,255,.05)" : t < 12.69 ? "rgba(180,120,255,.06)" : t < 17.10 ? "rgba(255,120,180,.05)" : t < 23.77 ? "rgba(140,255,180,.05)" : t < 30.93 ? "rgba(120,190,255,.05)" : t < 37.94 ? "rgba(255,200,110,.06)" : "rgba(180,120,255,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
