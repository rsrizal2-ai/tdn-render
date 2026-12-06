// FB REEL #52 — "Chelsea 3, Liverpool 0. Biggest in 21 Years."
// FB 16:00 slot, premake 7 Dec 2026. Story: Chelsea beat Liverpool 3-0
// at Stamford Bridge, Sat 5 Dec 2026 — Caicedo header 17' (Neto corner),
// Barcola sent off 60' (second yellow; first for kicking ball away),
// subs Emegha 82' (Palmer shot off post) and Estevao 87' (Caicedo
// tackle). Largest Chelsea league winning margin over Liverpool since
// Oct 2005 (21 years). Elsewhere Hull won 2-0 at Bournemouth, ending
// their 12-game unbeaten run. Verified 7 Dec 2026 (Sky Sports, theScore,
// LiveScore, Sports Mole; Hull: Sky Sports, LiveScore, Flashscore).
// Hook-first, payoff (ten men collapse, Emegha 82') in the middle.
// 9:16 720x1280 30fps, 1342 frames (44.62 s voiceover). Production only.
// CUTS = [0, 6.54, 10.47, 18.62, 24.43, 31.94, 34.71, 39.53, 44.62].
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


const blue1: Look = { skin: "#8a5a32", body: "#1440c8", outfit: "shirt", shirt: "#1440c8", hair: "short", hairColor: "#0c0c12", shoe: "#f5f7fa" };
const blue2: Look = { skin: "#e8b98d", body: "#1440c8", outfit: "shirt", shirt: "#1440c8", hair: "short", hairColor: "#3a2a1a", shoe: "#f5f7fa" };
const red1: Look = { skin: "#d9a06a", body: "#c8102e", outfit: "shirt", shirt: "#c8102e", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const red2: Look = { skin: "#c98f5f", body: "#c8102e", outfit: "shirt", shirt: "#c8102e", hair: "bob", hairColor: "#2c2c38", shoe: "#0c0c12" };
const ref: Look = { skin: "#e8b98d", body: "#14141c", outfit: "shirt", shirt: "#14141c", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const amber: Look = { skin: "#8a5a32", body: "#e8a020", outfit: "shirt", shirt: "#e8a020", hair: "short", hairColor: "#0c0c12", shoe: "#0c0c12" };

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

const Ball = ({ p }: { p: V3 }) => (
  <group position={p}><Box p={[0,0,0]} s={[0.55,0.55,0.55]} color="#f5f7fa" line={1} /></group>
);
const Goal = ({ p }: { p: V3 }) => (
  <group position={p}>
    <Box p={[-2.2,1.5,0]} s={[0.18,3,0.18]} color="#f5f7fa" line={0} />
    <Box p={[2.2,1.5,0]} s={[0.18,3,0.18]} color="#f5f7fa" line={0} />
    <Box p={[0,3,0]} s={[4.6,0.18,0.18]} color="#f5f7fa" line={0} />
  </group>
);
const Stands = () => (<>
  <Building p={[-9.0, 0, -12]} s={[3.8, 8.0, 3]} color="#1a2a5e" seed={3} />
  <Building p={[9.2, 0, -12]} s={[3.6, 9.5, 3]} color="#5e1a24" seed={7} />
  <Building p={[0, 0, -13.5]} s={[4.6, 5.5, 3]} color="#14263e" seed={11} />
</>);

const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 15.4], look: [0, 4.4, -6], fov: 60 },
  { t: 6.54, pos: [0.0, 4.2, 13.4], look: [0, 4.4, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 0.1, 0.65, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 3.59, 4.14, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.20, 0.09], [3.69, 0.09]]} />
    <Lights warm="#fff2d8" />
    <Floor kind="tile" a="#1e7a3a" b="#176030" unit={2.6} w={58} d={48} />
    <Stands />
    <Glow p={[0, 8.6, -9.6]} r={3.4} color="#2a7ae8" o={0.35} />
    <Ball p={[0, 0.3, -1.2]} />
    <Person p={[-4.6, 0, -3]} h={3.7} look={blue1} f={f} pose={{ mood: "grin", arms: "head" }} />
    <Person p={[0, 0, -3]} h={3.7} look={blue2} f={f} pose={{ mood: "laugh", arms: "head" }} />
    <Person p={[4.6, 0, -3]} h={3.7} look={red1} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.6, sweat: 0.9 }} />
    { b0K > 0.02 && t < 3.55 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0,0,0]} w={12.6} bg="#0a1428" frame="#ffd36a" lines={[{ t: "CHELSEA 3 - 0", s: 118, c: "#8ab8ff" }, { t: "LIVERPOOL", s: 104, c: "#ff8a8a" }]} /></group> : null }
    { b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0,0,0]} w={12.6} bg="#0a1428" frame="#ffd36a" lines={[{ t: "BIGGEST BEATING", s: 92, c: "#f5f7fa" }, { t: "IN 21 YEARS", s: 104, c: "#ffd36a" }]} /></group> : null }
  </>);
};

const K2: Key[] = [
  { t: 6.54, pos: [0, 4.4, 15.4], look: [0, 4.4, -6], fov: 60 },
  { t: 10.47, pos: [0.0, 4.2, 13.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 6.8, 7.35, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[6.90, 0.09]]} />
    <Lights warm="#fff2d8" />
    <Floor kind="tile" a="#1e7a3a" b="#145c2c" unit={2.6} w={58} d={48} />
    <Stands />
    <Goal p={[0, 0, -7.5]} />
    <Ball p={[0.8, 3.4, -4.5]} />
    <Person p={[-4.6, 0, -3]} h={3.7} look={red2} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.5, sweat: 0.7 }} />
    <Person p={[0, 0, -3]} h={3.7} look={blue1} f={f} pose={{ mood: "grin", arms: "head" }} />
    <Person p={[4.6, 0, -3]} h={3.7} look={blue2} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [0.9, 0.5] }} />
    { b0K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0,0,0]} w={12.6} bg="#0a1428" frame="#2a7ae8" lines={[{ t: "CAICEDO HEADER", s: 92, c: "#8ab8ff" }, { t: "17 MINUTES - 1-0", s: 88, c: "#f5f7fa" }]} /></group> : null }
  </>);
};

const K3: Key[] = [
  { t: 10.47, pos: [0, 4.4, 15.4], look: [0, 4.4, -6], fov: 60 },
  { t: 18.62, pos: [0.0, 4.2, 13.4], look: [0, 4.4, -6], fov: 58 },
];
const S3 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 10.6, 11.15, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 14.2, 14.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[10.70, 0.09], [14.30, 0.09]]} />
    <Lights warm="#fff2d8" />
    <Floor kind="tile" a="#176030" b="#124e26" unit={2.6} w={58} d={48} />
    <Stands />
    <Box p={[4.2, 3.6, -2.2]} s={[0.55, 0.8, 0.06]} color="#e5233a" line={1} />
    <Ball p={[-2, 0.3, -1]} />
    <Person p={[-5, 0, -3]} h={3.7} look={blue2} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.4] }} />
    <Person p={[0, 0, -3]} h={3.7} look={red1} f={f} pose={{ mood: "angry", arms: "down", nerv: 0.6, sweat: 0.9 }} />
    <Person p={[5, 0, -3]} h={3.7} look={ref} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.95, armR: [-0.9, 0.6] }} />
    { b0K > 0.02 && t < 14.1 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0,0,0]} w={12.6} bg="#0a1428" frame="#c8102e" lines={[{ t: "LIVERPOOL CHASING", s: 84, c: "#ff8a8a" }, { t: "SHADOWS", s: 104, c: "#f5f7fa" }]} /></group> : null }
    { b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0,0,0]} w={12.6} bg="#0a1428" frame="#e5233a" lines={[{ t: "BARCOLA SENT OFF", s: 88, c: "#ff8a8a" }, { t: "60 MINUTES - RED CARD", s: 72, c: "#f5f7fa" }]} /></group> : null }
  </>);
};

const K4: Key[] = [
  { t: 18.62, pos: [0, 4.4, 15.4], look: [0, 4.4, -6], fov: 60 },
  { t: 24.43, pos: [0.0, 4.2, 13.4], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 18.7, 19.25, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 21.09, 21.64, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[18.80, 0.09], [21.19, 0.09]]} />
    <Lights warm="#fff2d8" />
    <Floor kind="tile" a="#1e7a3a" b="#176030" unit={2.6} w={58} d={48} />
    <Stands />
    <Goal p={[0, 0, -7.5]} />
    <Ball p={[1.6, 0.3, -5.5]} />
    <Person p={[-4.6, 0, -3]} h={3.7} look={red2} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.6, sweat: 0.9 }} />
    <Person p={[0, 0, -3]} h={3.7} look={blue2} f={f} pose={{ mood: "grin", arms: "head" }} />
    <Person p={[4.6, 0, -3]} h={3.7} look={blue1} f={f} pose={{ mood: "laugh", arms: "head" }} />
    { b0K > 0.02 && t < 21.0 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0,0,0]} w={12.6} bg="#0a1428" frame="#e5233a" lines={[{ t: "TEN MEN", s: 118, c: "#ff8a8a" }, { t: "THEY COLLAPSED", s: 88, c: "#f5f7fa" }]} /></group> : null }
    { b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0,0,0]} w={12.6} bg="#0a1428" frame="#2a7ae8" lines={[{ t: "EMEGHA 82'", s: 118, c: "#8ab8ff" }, { t: "2-0 - GAME OVER", s: 84, c: "#f5f7fa" }]} /></group> : null }
  </>);
};

const K5: Key[] = [
  { t: 24.43, pos: [0, 4.4, 15.4], look: [0, 4.4, -6], fov: 60 },
  { t: 31.94, pos: [0.0, 4.2, 13.4], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 25.3, 25.85, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 28.41, 28.96, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[25.40, 0.09], [28.51, 0.09]]} />
    <Lights warm="#fff2d8" />
    <Floor kind="tile" a="#228a42" b="#1a6e34" unit={2.6} w={58} d={48} />
    <Stands />
    <Goal p={[0, 0, -7.5]} />
    <Ball p={[-1.2, 1.6, -5]} />
    <Person p={[-4.6, 0, -3]} h={3.7} look={blue1} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.4] }} />
    <Person p={[0, 0, -3]} h={3.7} look={blue2} f={f} pose={{ mood: "grin", arms: "head" }} />
    <Person p={[4.6, 0, -3]} h={3.7} look={red1} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.6, sweat: 0.9 }} />
    { b0K > 0.02 && t < 28.3 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0,0,0]} w={12.6} bg="#0a1428" frame="#2a7ae8" lines={[{ t: "ESTEVAO 87'", s: 118, c: "#8ab8ff" }, { t: "3-0 - BURIED IT", s: 84, c: "#f5f7fa" }]} /></group> : null }
    { b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0,0,0]} w={12.6} bg="#0a1428" frame="#ffd36a" lines={[{ t: "CAICEDO TACKLE", s: 92, c: "#ffd36a" }, { t: "STARTED THE MOVE", s: 80, c: "#f5f7fa" }]} /></group> : null }
  </>);
};

const K6: Key[] = [
  { t: 31.94, pos: [0, 4.4, 15.4], look: [0, 4.4, -6], fov: 60 },
  { t: 34.71, pos: [0.0, 4.2, 13.4], look: [0, 4.4, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 32.0, 32.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[32.10, 0.09]]} />
    <Lights warm="#fff2d8" />
    <Floor kind="tile" a="#145c2c" b="#0f4a22" unit={2.6} w={58} d={48} />
    <Stands />
    <Person p={[-4.6, 0, -3]} h={3.7} look={blue1} f={f} pose={{ mood: "laugh", arms: "head" }} />
    <Person p={[0, 0, -3]} h={3.7} look={red1} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.6, sweat: 0.9 }} />
    <Person p={[4.6, 0, -3]} h={3.7} look={blue2} f={f} pose={{ mood: "grin", arms: "head" }} />
    { b0K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0,0,0]} w={12.6} bg="#0a1428" frame="#ffd36a" lines={[{ t: "3-0. TEN MEN.", s: 118, c: "#ffd36a" }, { t: "TOTAL HUMILIATION", s: 80, c: "#f5f7fa" }]} /></group> : null }
  </>);
};

const K7: Key[] = [
  { t: 34.71, pos: [0, 4.4, 15.4], look: [0, 4.4, -6], fov: 60 },
  { t: 39.53, pos: [0.0, 4.2, 13.4], look: [0, 4.4, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 35.35, 35.90, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[35.45, 0.09]]} />
    <Lights warm="#fff2d8" />
    <Floor kind="tile" a="#1e7a3a" b="#176030" unit={2.6} w={58} d={48} />
    <Stands />
    <Ball p={[0, 0.3, -1.2]} />
    <Person p={[-4.6, 0, -3]} h={3.7} look={amber} f={f} pose={{ mood: "grin", arms: "head" }} />
    <Person p={[0, 0, -3]} h={3.7} look={amber} f={f} pose={{ mood: "laugh", arms: "head" }} />
    <Person p={[4.6, 0, -3]} h={3.7} look={red2} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.5, sweat: 0.8 }} />
    { b0K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0,0,0]} w={12.6} bg="#0a1428" frame="#e8a020" lines={[{ t: "HULL 2-0 AWAY", s: 104, c: "#ffd36a" }, { t: "12 UNBEATEN - ENDED", s: 76, c: "#f5f7fa" }]} /></group> : null }
  </>);
};

const K8: Key[] = [
  { t: 39.53, pos: [0, 4.5, 15.6], look: [0, 4.5, -6], fov: 60 },
  { t: 44.62, pos: [0, 4.3, 13.6], look: [0, 4.5, -6], fov: 58 },
];
const S8 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 39.6, 40.15, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 41.3, 41.85, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 43.2, 43.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} />
    <Lights warm="#fff2d8" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#176030" b="#124e26" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#0a1a3a" line={0} />
    <Glow p={[0, 6.8, -10.6]} r={4.4} color="#2a7ae8" o={0.4} />
    <Stands />
    <Person p={[-5.2, 0, -5.2]} h={3.6} look={blue1} f={f} pose={{ mood: "grin", arms: "head" }} />
    <Person p={[5.2, 0, -5.2]} h={3.6} look={red1} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5, sweat: 0.8 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {b0K > 0.02 && t < 41.2 ? <group position={[0, 11.4, -9.6]} scale={[b0K, b0K, 1]}><Board p={[0,0,0]} w={12.6} bg="#0a1428" frame="#2a7ae8" lines={[{ t: "CHELSEA ARE BACK", s: 92, c: "#8ab8ff" }, { t: "3-0 WINNERS", s: 92, c: "#f5f7fa" }]} /></group> : null}
    {b1K > 0.02 && t < 43.1 ? <group position={[0, 11.4, -9.6]} scale={[b1K, b1K, 1]}><Board p={[0,0,0]} w={12.6} bg="#0a1428" frame="#c8102e" lines={[{ t: "TITLE RACE?", s: 104, c: "#ff8a8a" }, { t: "MUCH HARDER NOW", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 9.4, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[10.6, 1.15]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 6.54, 10.47, 18.62, 24.43, 31.94, 34.71, 39.53, 44.62];
export const FbV52: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a2a16">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c3018" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#08240f">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a2a16" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0e381c">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#06200e" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a2a16">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#081c30" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 18.62 ? "rgba(80,160,255,.05)" : t < 31.94 ? "rgba(120,255,160,.05)" : "rgba(255,210,110,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
