// FB REEL #95 — "10 Crocodiles. Alleged Body Disposal."
// FB 06:00 slot, premake 11 Dec 2026 (catch-up render). Ecuador defence
// ministry says officers raiding properties in Milagro (242 km south of
// Quito) targeting Las Aguilas found 10 large crocodiles, firearms,
// ammunition and surveillance cameras; officials suspect the animals were
// used to make victims disappear at a site the ministry called a torture
// centre. Reuters notes the statement provided NO evidence; no victim
// count confirmed. 4 suspected gang members arrested, crocodiles handed
// to environmental authorities. Las Aguilas designated a terrorist
// organisation in 2024. Verified 11 Dec 2026: Reuters + BBC via The
// Ghana Report. Allegation framing kept on screen; no gore, no comedy
// framing of victims. Hook-first, payoff middle (chilling claim S4).
// 9:16 720x1280 30fps, 1378 frames (45.93 s).
// CUTS=[0,8.99,16.48,22.11,28.8,35.83,45.93]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const officer: Look = { skin: "#c98f5f", body: "#1d3a6e", outfit: "shirt", shirt: "#2a5298", hair: "short", hairColor: "#14141c", shoe: "#0c0c12" };
const officer2: Look = { skin: "#a8764a", body: "#24304a", outfit: "shirt", shirt: "#31456b", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const suspect: Look = { skin: "#d9a06a", body: "#2b2b33", outfit: "shirt", shirt: "#3a3a44", hair: "short", hairColor: "#0e0e12", shoe: "#0c0c12" };
const ranger: Look = { skin: "#c98f5f", body: "#2e6b34", outfit: "shirt", shirt: "#3f9142", hair: "bob", hairColor: "#2a1a12", shoe: "#0c0c12" };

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

const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ k, frame, lines, y = 11.15 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

// Stylised crocodile: long body, snout with teeth, tail, eye bumps, legs.
// Faces +x; flip with s=-1. Gentle bob/swim sway from t, no gore.
const Croc = ({ p, s = 1, t, c = "#3f7a3a", c2 = "#2e5c2b" }: { p: V3; s?: number; t: number; c?: string; c2?: string }) => {
  const bob = Math.sin(t * 1.6 + p[0]) * 0.06, sway = Math.sin(t * 1.1 + p[0] * 2) * 0.05;
  return (<group position={[p[0], p[1] + bob, p[2]]} rotation={[0, sway, 0]} scale={[s, Math.abs(s), 1]}>
    <Box p={[0, 0.42, 0]} s={[3.4, 0.62, 1.05]} color={c} line={1} />
    <Box p={[0.2, 0.78, 0]} s={[2.6, 0.22, 0.8]} color={c2} line={0} />
    {[-1.1, -0.4, 0.3, 1.0].map((x) => <Box key={x} p={[x, 0.95, 0]} s={[0.34, 0.24, 0.5]} color={c2} line={0} />)}
    <Box p={[2.15, 0.4, 0]} s={[1.15, 0.42, 0.78]} color={c} line={1} />
    <Box p={[2.15, 0.16, 0]} s={[1.05, 0.14, 0.66]} color="#7fae6a" line={0} />
    {[-0.24, 0, 0.24].map((z) => <Box key={z} p={[2.62, 0.24, z]} s={[0.12, 0.18, 0.1]} color="#f5f7fa" line={0} />)}
    <Box p={[1.55, 0.82, 0.3]} s={[0.3, 0.3, 0.3]} color={c2} line={1} />
    <Box p={[1.55, 0.82, -0.3]} s={[0.3, 0.3, 0.3]} color={c2} line={1} />
    <Box p={[1.62, 0.92, 0.3]} s={[0.14, 0.14, 0.14]} color="#101014" line={0} />
    <Box p={[1.62, 0.92, -0.3]} s={[0.14, 0.14, 0.14]} color="#101014" line={0} />
    <Box p={[-2.2, 0.38, 0]} s={[1.3, 0.44, 0.66]} color={c} line={1} rot={[0, 0.18, 0]} />
    <Box p={[-3.15, 0.34, 0.28]} s={[0.95, 0.3, 0.42]} color={c2} line={1} rot={[0, 0.4, 0]} />
    {[[1.1, 0.62], [1.1, -0.62], [-1.2, 0.62], [-1.2, -0.62]].map(([x, z], i) =>
      <Box key={i} p={[x, 0.14, z]} s={[0.62, 0.26, 0.4]} color={c2} line={1} />)}
  </group>);
};
const Pond = ({ t }: { t: number }) => (<>
  <Box p={[0, 0.1, -3.4]} s={[17, 0.2, 6.4]} color="#1d5f7a" line={1} />
  <Box p={[0, 0.22, -3.4]} s={[16.2, 0.08, 5.7]} color="#2a7fa3" line={0} />
  {[-6, -3, 0.5, 3.5, 6.5].map((x, i) =>
    <Box key={x} p={[x + Math.sin(t * 0.9 + i * 2) * 0.3, 0.3, -2.2 - (i % 3) * 1.3]} s={[1.5, 0.06, 0.22]} color="#bfe6f5" line={0} />)}
  {[-7.6, -5.2, 5.4, 7.8].map((x) => <Box key={x} p={[x, 0.85, -6.1]} s={[0.22, 1.7, 0.22]} color="#2e6b34" line={0} />)}
  {[-7.6, -5.2, 5.4, 7.8].map((x) => <Box key={`l${x}`} p={[x, 1.85, -6.1]} s={[1.15, 0.5, 0.5]} color="#3f9142" line={0} />)}
</>);
const Backdrop = ({ wall = "#24344d", trim = "#e8b84a" }: { wall?: string; trim?: string }) => (<>
  <Box p={[0, 1.6, -9.5]} s={[30, 3.2, 0.6]} color={wall} line={1} />
  <Box p={[0, 3.32, -9.5]} s={[30, 0.3, 0.7]} color={trim} line={0} />
  {[-9, -6, -3, 0, 3, 6, 9].map((x, i) => <Box key={x} p={[x, 5.9 + (i % 2) * 1.0, -11.5]} s={[1.15, 1.15, 0.4]} color={i % 3 === 0 ? "#f7c948" : i % 3 === 1 ? "#3f9142" : "#2a7fa3"} line={0} />)}
  {[-8.2, 8.2].map((x) => <group key={x} position={[x, 0, -7.6]}>
    <Box p={[0, 2.1, 0]} s={[0.4, 4.2, 0.4]} color="#5a4230" line={1} />
    <Box p={[0, 4.6, 0]} s={[2.5, 0.45, 0.8]} color="#2e6b34" line={0} rot={[0, 0, 0.35]} />
    <Box p={[0, 4.6, 0]} s={[2.5, 0.45, 0.8]} color="#3f9142" line={0} rot={[0, 0, -0.35]} />
  </group>)}
</>);
const Fence = () => (<>
  {[-7.5, -5, -2.5, 0, 2.5, 5, 7.5].map((x) => <Box key={x} p={[x, 0.95, -6.9]} s={[0.18, 1.9, 0.18]} color="#8a94a6" line={0} />)}
  <Box p={[0, 1.78, -6.9]} s={[16.4, 0.14, 0.14]} color="#aeb8c8" line={0} />
  <Box p={[0, 0.95, -6.9]} s={[16.4, 0.1, 0.1]} color="#8a94a6" line={0} />
</>);
const Crates = ({ x = 5.6 }: { x?: number }) => (<group position={[x, 0, -5.4]}>
  <Box p={[0, 0.55, 0]} s={[1.7, 1.1, 1.1]} color="#7a5c38" line={1} />
  <Box p={[0.25, 1.55, 0]} s={[1.35, 0.9, 0.95]} color="#8f6f45" line={1} rot={[0, 0.25, 0]} />
  <Box p={[-1.55, 0.45, 0.4]} s={[1.1, 0.9, 0.9]} color="#5f4630" line={1} />
</group>);
const SecCam = ({ x = -5.8, t }: { x?: number; t: number }) => (<group position={[x, 0, -5.6]}>
  <Box p={[0, 2.2, 0]} s={[0.22, 4.4, 0.22]} color="#3a4252" line={1} />
  <group rotation={[0, Math.sin(t * 0.8) * 0.45, 0]}>
    <Box p={[0.35, 4.55, 0]} s={[1.05, 0.42, 0.42]} color="#e8ecf2" line={1} />
    <Box p={[0.95, 4.55, 0]} s={[0.22, 0.3, 0.3]} color="#14141c" line={0} />
    <Box p={[0.2, 4.85, 0]} s={[0.16, 0.16, 0.16]} color="#e23b3b" line={0} />
  </group>
</group>);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 8.99)} impacts={[[0.2, 0.12], [1.35, 0.1], [5.2, 0.08], [7.6, 0.09]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#3d5a3a" b="#334e31" unit={2.6} w={58} d={48} /><Backdrop /><group position={[0, 1.2, 0]}><Pond t={t} /><Fence />
  <Croc p={[-1.2, 0.3, -2.9]} s={1.25} t={t} />
  <Croc p={[2.4, 0.3, -4.8]} s={-1.05} t={t + 2} c="#4a8a42" />
  <Croc p={[0.4, 0.18, -5.9]} s={0.7} t={t + 4} c="#356b31" /></group>
  <Person p={[-2.55, 0, -0.7]} h={4.0} look={officer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: 0.6 }} />
  <Person p={[2.55, 0, -0.7]} h={3.9} look={suspect} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.5 }} />
  {t < 2.6 ? <B k={pop(t, 0.1)} frame="#e23b3b" lines={[{ t: "10 CROCODILES", s: 112, c: "#ffd36a" }, { t: "ALLEGED", s: 150, c: "#ff7a7a" }]} /> : null}
  {t >= 2.6 && t < 5.1 ? <B k={pop(t, 2.7)} frame="#f7c948" lines={[{ t: "ECUADOR SAYS", s: 110, c: "#f5f7fa" }, { t: "A GANG ALLEGEDLY", s: 96, c: "#ffd36a" }]} /> : null}
  {t >= 5.1 && t < 7.45 ? <B k={pop(t, 5.2)} frame="#e23b3b" lines={[{ t: "FED REMAINS TO", s: 98, c: "#ff9a9a" }, { t: "CROCODILES", s: 138, c: "#f5f7fa" }]} /> : null}
  {t >= 7.45 ? <B k={pop(t, 7.55)} frame="#2a7fa3" lines={[{ t: "PROOF MAY", s: 128, c: "#8fd0f5" }, { t: "NEVER SURFACE", s: 104, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(8.99, 16.48)} impacts={[[9.1, 0.1], [11.0, 0.08], [13.3, 0.1], [15.0, 0.08]]} /><Lights warm="#eaf4ff" />
  <Floor kind="tile" a="#46506a" b="#3a435c" unit={2.6} w={58} d={48} /><Backdrop wall="#2b3550" /><Crates x={-5.8} /><SecCam x={6.0} t={t} />
  <Box p={[0, 0.35, -4.6]} s={[13, 0.7, 2.6]} color="#39445e" line={1} />
  {[-4.5, -1.5, 1.5, 4.5].map((x) => <Box key={x} p={[x, 0.78, -4.6]} s={[1.6, 0.14, 0.5]} color="#f7c948" line={0} />)}
  <Person p={[-2.5, 0, -0.9]} h={4.0} look={officer} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[0.2, 0, -1.7]} h={4.2} look={officer2} f={f} pose={{ mood: "worry", arms: "up", lookX: 0.2 }} />
  <Person p={[2.5, 0, -0.9]} h={3.9} look={suspect} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.5 }} />
  {t < 10.95 ? <B k={pop(t, 9.1)} frame="#2a5298" lines={[{ t: "OFFICERS RAIDED", s: 96, c: "#8fd0f5" }, { t: "MILAGRO", s: 150, c: "#f5f7fa" }]} /> : null}
  {t >= 10.95 && t < 13.25 ? <B k={pop(t, 11.05)} frame="#f7c948" lines={[{ t: "242 KM SOUTH", s: 110, c: "#ffd36a" }, { t: "OF QUITO", s: 138, c: "#f5f7fa" }]} /> : null}
  {t >= 13.25 && t < 14.95 ? <B k={pop(t, 13.35)} frame="#e23b3b" lines={[{ t: "TARGET: LAS", s: 122, c: "#ff9a9a" }, { t: "AGUILAS", s: 150, c: "#f5f7fa" }]} /> : null}
  {t >= 14.95 ? <B k={pop(t, 15.05)} frame="#e23b3b" lines={[{ t: "LOS CHONEROS", s: 110, c: "#f5f7fa" }, { t: "SPLINTER GANG", s: 110, c: "#ff9a9a" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(16.48, 22.11)} impacts={[[16.6, 0.09], [17.85, 0.11], [19.7, 0.08], [21.55, 0.08]]} /><Lights warm="#fff2d8" />
  <Floor kind="tile" a="#3d5a3a" b="#334e31" unit={2.6} w={58} d={48} /><Backdrop /><group position={[0, 1.2, 0]}><Pond t={t} />
  <Croc p={[-1.8, 0.3, -3.0]} s={1.25} t={t} />
  <Croc p={[2.4, 0.3, -5.2]} s={-1.0} t={t + 3} c="#4a8a42" /></group><Crates /><SecCam t={t} />
  <Person p={[-2.55, 0, -0.7]} h={4.0} look={officer2} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.5 }} />
  <Person p={[2.55, 0, -0.7]} h={4.0} look={officer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [-0.9, 0.4], lookX: -0.5 }} />
  {t < 19.55 ? <B k={pop(t, 16.6)} frame="#3f9142" lines={[{ t: "INSIDE: 10 LARGE", s: 90, c: "#9fe8a8" }, { t: "REPTILES", s: 150, c: "#f5f7fa" }]} /> : null}
  {t >= 19.55 && t < 21.0 ? <B k={pop(t, 19.65)} frame="#f7c948" lines={[{ t: "FIREARMS +", s: 128, c: "#ffd36a" }, { t: "AMMUNITION", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 21.0 ? <B k={pop(t, 21.1)} frame="#8fd0f5" lines={[{ t: "SURVEILLANCE", s: 110, c: "#8fd0f5" }, { t: "CAMERAS", s: 150, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(22.11, 28.8)} impacts={[[22.25, 0.12], [25.35, 0.11], [27.85, 0.09]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#334e31" b="#2a4229" unit={2.6} w={58} d={48} /><Backdrop wall="#1e2a3d" trim="#e23b3b" /><group position={[0, 1.2, 0]}><Pond t={t} /><Fence />
  <Croc p={[-0.7, 0.32, -3.2]} s={1.45} t={t} />
  <Croc p={[-4.6, 0.18, -5.6]} s={0.75} t={t + 2} c="#356b31" />
  <Croc p={[4.8, 0.18, -5.8]} s={-0.75} t={t + 5} c="#4a8a42" /></group>
  <Glow p={[0, 6.2, -5]} r={1.15} color="#e23b3b" o={0.55} />
  <Person p={[-2.6, 0, -0.6]} h={4.0} look={officer} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.5 }} />
  <Person p={[2.6, 0, -0.6]} h={3.9} look={officer2} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.5 }} />
  {t < 24.9 ? <B k={pop(t, 22.25)} frame="#e23b3b" lines={[{ t: "THE CHILLING", s: 110, c: "#ff9a9a" }, { t: "CLAIM", s: 160, c: "#f5f7fa" }]} /> : null}
  {t >= 24.9 && t < 26.9 ? <B k={pop(t, 25.0)} frame="#e23b3b" lines={[{ t: "SUSPECTED: USED TO", s: 80, c: "#ffd36a" }, { t: "MAKE VICTIMS VANISH", s: 76, c: "#f5f7fa" }]} /> : null}
  {t >= 26.9 ? <B k={pop(t, 27.0)} frame="#f7c948" lines={[{ t: "MINISTRY CALLED IT A", s: 72, c: "#ffd36a" }, { t: "'TORTURE CENTRE'", s: 90, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(28.8, 35.83)} impacts={[[29.0, 0.09], [30.75, 0.11], [32.9, 0.09], [34.0, 0.1]]} /><Lights warm="#eaf4ff" />
  <Floor kind="tile" a="#46506a" b="#3a435c" unit={2.6} w={58} d={48} /><Backdrop wall="#2b3550" trim="#8fd0f5" /><Crates x={6.0} />
  <Box p={[0, 1.85, -6.6]} s={[5.2, 3.3, 0.35]} color="#e8ecf2" line={1} />
  <Box p={[0, 3.15, -6.35]} s={[4.5, 0.5, 0.1]} color="#2a5298" line={0} />
  {[-2.2, -0.75, 0.75, 2.2].map((x, i) => <Box key={x} p={[x * 0.8, 2.1 - (i % 2) * 0.8, -6.35]} s={[0.95, 0.3, 0.1]} color={i === 2 ? "#e23b3b" : "#8a94a6"} line={0} />)}
  <Person p={[-2.55, 0, -0.8]} h={4.0} look={officer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.45], lookX: 0.5 }} />
  <Person p={[2.55, 0, -0.8]} h={3.9} look={suspect} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.5 }} />
  {t < 30.55 ? <B k={pop(t, 28.95)} frame="#8fd0f5" lines={[{ t: "BUT REUTERS", s: 122, c: "#8fd0f5" }, { t: "NOTES:", s: 150, c: "#f5f7fa" }]} /> : null}
  {t >= 30.55 && t < 32.7 ? <B k={pop(t, 30.65)} frame="#f7c948" lines={[{ t: "NO EVIDENCE", s: 120, c: "#ffd36a" }, { t: "PROVIDED", s: 138, c: "#f5f7fa" }]} /> : null}
  {t >= 32.7 && t < 33.9 ? <B k={pop(t, 32.8)} frame="#f7c948" lines={[{ t: "NO VICTIM COUNT", s: 96, c: "#ffd36a" }, { t: "CONFIRMED", s: 138, c: "#f5f7fa" }]} /> : null}
  {t >= 33.9 ? <B k={pop(t, 34.0)} frame="#2a5298" lines={[{ t: "4 SUSPECTS", s: 138, c: "#8fd0f5" }, { t: "ARRESTED", s: 150, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(35.83, 45.93)} impacts={[[36.1, 0.09], [38.6, 0.1], [41.3, 0.08], [44.5, 0.08]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#3d5a3a" b="#334e31" unit={2.6} w={60} d={52} /><Backdrop /><group position={[0, 1.2, 0]}><Pond t={t} />
  <Croc p={[-1.8, 0.3, -3.0]} s={1.25} t={t} />
  <Croc p={[2.4, 0.3, -5.0]} s={-1.05} t={t + 3} c="#4a8a42" /></group>
  <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
  <Person p={[-2.55, 0, -0.7]} h={4.0} look={ranger} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: 0.5 }} />
  <Person p={[0.1, 0, -1.6]} h={4.2} look={officer} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.2 }} />
  <Person p={[2.55, 0, -0.7]} h={3.9} look={suspect} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.5 }} />
  {t < 38.4 ? <B k={pop(t, 36.0)} frame="#3f9142" lines={[{ t: "CROCS HANDED TO", s: 96, c: "#9fe8a8" }, { t: "ENVIRONMENT TEAM", s: 86, c: "#f5f7fa" }]} /> : null}
  {t >= 38.4 && t < 41.15 ? <B k={pop(t, 38.55)} frame="#e23b3b" lines={[{ t: "LAS AGUILAS:", s: 110, c: "#ff9a9a" }, { t: "TERRORIST ORG", s: 110, c: "#f5f7fa" }]} /> : null}
  {t >= 41.15 && t < 44.3 ? <B k={pop(t, 41.25)} frame="#e23b3b" lines={[{ t: "DESIGNATED", s: 128, c: "#f5f7fa" }, { t: "IN 2024", s: 150, c: "#ffd36a" }]} /> : null}
  {t >= 44.3 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 44.45), pop(t, 44.45), 1]}><Sign p={[0, 0, 0]} s={[12.6, 2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 8.99, 16.48, 22.11, 28.8, 35.83, 45.93];
export const FbV95: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#16283a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#141e33" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#16283a">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1c1420" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#141e33">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#14261e" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(160,220,190,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
