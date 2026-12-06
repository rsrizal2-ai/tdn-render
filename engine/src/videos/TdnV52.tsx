// TDN #52 — "First Firing Squad Since 1945"
// SHORT 16:00 slot, premake 7 Dec 2026. Story: US Army executed former
// Maj. Nidal Hasan by firing squad at Fort Hood, Texas, Sat 5 Dec 2026,
// pronounced dead 1:17 p.m. CT — first US military execution since 1961,
// first firing squad since 1945. Hasan killed 13 and wounded 32 at Fort
// Hood in 2009; death sentence 2013. Squad: 14 volunteers (4 live, 9
// blanks, 1 officer). 55 victims/family witnesses; Reuters + Fox News
// journalists present. Supreme Court refused a pause Fri 4 Dec and
// rejected a second emergency appeal minutes before. Trump approved the
// firing squad in October, called it an act of justice; survivor
// Kimberly Munley: "Justice finally came today."
// Verified 7 Dec 2026 (CNN 5-6 Dec; AP via WVLT; WSJ; USA Today).
// Justice/process framing only — no graphic depiction, no rifles aimed.
// Hook-first: FIRST FIRING SQUAD SINCE 1945 in frame one.
// 9:16 720x1280 30fps, 1962 frames (65.33 s voiceover). Production only.
// CUTS = [0, 6.9, 14.61, 21.72, 26.78, 36.18, 41.2, 49.54, 57.47, 65.33].
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Building } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const soldier: Look = { skin: "#d9a06a", body: "#3a5a2a", outfit: "shirt", shirt: "#dfe8d2", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const soldier2: Look = { skin: "#8a5a32", body: "#2f4a24", outfit: "shirt", shirt: "#dfe8d2", hair: "short", hairColor: "#0c0c12", shoe: "#0c0c12" };
const officer: Look = { skin: "#e8b98d", body: "#24304a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };
const family1: Look = { skin: "#e8b98d", body: "#5a2a3a", outfit: "shirt", shirt: "#f0e2e8", hair: "bob", hairColor: "#3a2a1a", shoe: "#0c0c12" };
const family2: Look = { skin: "#c98f5f", body: "#2a3a5a", outfit: "shirt", shirt: "#e2e8f0", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const press: Look = { skin: "#d9a06a", body: "#7a4a1a", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#4a3220", shoe: "#0c0c12" };
const lawyer: Look = { skin: "#c98f5f", body: "#1c1c22", outfit: "suit", shirt: "#f5f7fa", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const judge: Look = { skin: "#e8b98d", body: "#101018", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#d8d8e0", shoe: "#0c0c12" };
const official: Look = { skin: "#e8b98d", body: "#2a2a3a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#c9c9a0", shoe: "#0c0c12" };
const survivor: Look = { skin: "#d9a06a", body: "#2a5a4a", outfit: "shirt", shirt: "#e2f0e8", hair: "bob", hairColor: "#5a3a1a", shoe: "#0c0c12" };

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

/* base dressing: low barracks blocks + flagpole, kept clear of boards */
const Base = () => (<>
  <Box p={[-8.2, 1.6, -11]} s={[5.4, 3.2, 2.4]} color="#33415e" line={1} />
  <Box p={[8.2, 1.6, -11]} s={[5.4, 3.2, 2.4]} color="#2c3850" line={1} />
  <Box p={[0, 1.1, -12.5]} s={[7, 2.2, 2.4]} color="#28324a" line={1} />
  <Cyl p={[0, 4.6, -9.8]} rt={0.07} rb={0.07} h={9.2} color="#c9ccd4" line={0} />
  <Box p={[0.85, 8.55, -9.8]} s={[1.7, 0.95, 0.08]} color="#2a3a6e" line={1} />
  <Box p={[0.85, 8.85, -9.74]} s={[1.7, 0.32, 0.08]} color="#b03a3a" line={0} />
</>);
/* memorial candles for the thirteen */
const Candles = ({ t }: { t: number }) => (<>
  {[-4.8,-4.0,-3.2,-2.4,-1.6,-0.8,0,0.8,1.6,2.4,3.2,4.0,4.8].map((x, i) => (
    <group key={i}>
      <Cyl p={[x, 0.35, -6.2]} rt={0.13} rb={0.15} h={0.7} color="#e8e2d2" line={1} />
      <Glow p={[x, 0.95, -6.2]} r={0.55} color="#ffb84a" o={0.5 + 0.18 * Math.sin(t * 3 + i * 1.7)} />
    </group>
  ))}
</>);

const K1: Key[] = [{ t: 0, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 6.9, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S1 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 4.8, 5.35, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.35, 0.09], [4.8999999999999995, 0.09]]} />
    <Lights warm="#ffe2b8" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#2a3448" b="#1e2638" unit={2.6} w={58} d={48} />
    <Base />
    <Glow p={[0, 8.8, -9.6]} r={3.4} color="#ffb84a" o={0.22} />
    <Person p={[-4.6, 0, -2.8]} h={3.7} look={soldier} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[4.6, 0, -2.8]} h={3.7} look={soldier2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Person p={[0, 0, -3.6]} h={3.7} look={officer} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: 0 }} />
    {b0K > 0.02 && t < 4.74 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "FIRST FIRING SQUAD", s: 78, c: "#ff9a8a" }, { t: "SINCE 1945", s: 96, c: "#ffd36a" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "ONE OF ITS OWN", s: 88, c: "#ffd36a" }, { t: "A US SOLDIER", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};
const K2: Key[] = [{ t: 6.9, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 14.61, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S2 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 7.2, 7.75, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 10.5, 11.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[7.3, 0.09], [10.6, 0.09]]} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#2e3a52" b="#222c40" unit={2.6} w={58} d={48} />
    <Base />
    <Glow p={[0, 8.8, -9.6]} r={3.4} color="#ffb84a" o={0.22} />
    <Person p={[-4.6, 0, -2.8]} h={3.7} look={officer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[0, 0, -3.6]} h={3.7} look={soldier} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Person p={[4.6, 0, -2.8]} h={3.7} look={family1} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, sweat: 0.6, lookX: -0.5 }} />
    {b0K > 0.02 && t < 10.43 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "FORT HOOD, TEXAS", s: 80, c: "#f5f7fa" }, { t: "SATURDAY", s: 80, c: "#ffd36a" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "NIDAL HASAN", s: 92, c: "#ff9a8a" }, { t: "DEAD 1:17 PM", s: 80, c: "#f5f7fa" }]} /></group> : null}
  </>);
};
const K3: Key[] = [{ t: 14.61, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 21.72, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S3 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 14.9, 15.45, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 20.1, 20.65, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[15.0, 0.09], [20.200000000000003, 0.09]]} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#3a2c48" b="#2c2138" unit={2.6} w={58} d={48} />
    <Base />
    <Glow p={[0, 8.8, -9.6]} r={3.4} color="#ffb84a" o={0.22} />
    <Person p={[-4.6, 0, -2.8]} h={3.7} look={soldier} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, sweat: 0.6, lookX: 0.5 }} />
    <Person p={[0, 0, -3.6]} h={3.7} look={soldier2} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.4, sweat: 0.6, lookX: 0 }} />
    <Person p={[4.6, 0, -2.8]} h={3.7} look={family2} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, sweat: 0.6, lookX: -0.5 }} />
    {b0K > 0.02 && t < 20.05 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "17 YEARS AGO", s: 92, c: "#ffd36a" }, { t: "THE SAME BASE", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "HE OPENED FIRE", s: 88, c: "#ff9a8a" }, { t: "ON FELLOW SOLDIERS", s: 60, c: "#f5f7fa" }]} /></group> : null}
  </>);
};
const K4: Key[] = [{ t: 21.72, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 26.78, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S4 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 22.0, 22.55, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 25.3, 25.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[22.1, 0.09], [25.400000000000002, 0.09]]} />
    <Lights warm="#ffe2b8" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#2a3448" b="#1e2638" unit={2.6} w={58} d={48} />
    <Base />
    <Candles t={t} />
    <Glow p={[0, 8.8, -9.6]} r={3.4} color="#ffb84a" o={0.22} />
    <Person p={[-4.6, 0, -2.8]} h={3.7} look={family1} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, sweat: 0.6, lookX: 0.5 }} />
    <Person p={[0, 0, -3.6]} h={3.7} look={officer} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Person p={[4.6, 0, -2.8]} h={3.7} look={family2} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, sweat: 0.6, lookX: -0.5 }} />
    {b0K > 0.02 && t < 25.2 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "13 KILLED", s: 100, c: "#ff9a8a" }, { t: "32 WOUNDED", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "DEATH SENTENCE", s: 84, c: "#ffd36a" }, { t: "2013", s: 96, c: "#f5f7fa" }]} /></group> : null}
  </>);
};
const K5: Key[] = [{ t: 26.78, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 36.18, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S5 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 27.1, 27.65, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 32.7, 33.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[27.200000000000003, 0.09], [32.800000000000004, 0.09]]} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#2e3a52" b="#222c40" unit={2.6} w={58} d={48} />
    <Base />
    <Glow p={[0, 8.8, -9.6]} r={3.4} color="#ffb84a" o={0.22} />
    <Person p={[-4.8, 0, -2.8]} h={3.7} look={soldier} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[-1.6, 0, -3.6]} h={3.7} look={soldier2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.2 }} />
    <Person p={[1.6, 0, -3.6]} h={3.7} look={soldier} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.2 }} />
    <Person p={[4.8, 0, -2.8]} h={3.7} look={officer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: -0.5 }} />
    {b0K > 0.02 && t < 32.63 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "FIRST MILITARY", s: 72, c: "#f5f7fa" }, { t: "EXECUTION SINCE 1961", s: 62, c: "#ffd36a" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "4 LIVE ROUNDS", s: 84, c: "#ff9a8a" }, { t: "9 BLANKS", s: 84, c: "#f5f7fa" }]} /></group> : null}
  </>);
};
const K6: Key[] = [{ t: 36.18, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 41.2, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S6 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 36.5, 37.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[36.6, 0.09]]} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#3a2c48" b="#2c2138" unit={2.6} w={58} d={48} />
    <Base />
    <Glow p={[0, 8.8, -9.6]} r={3.4} color="#ffb84a" o={0.22} />
    <Person p={[-4.6, 0, -2.8]} h={3.7} look={family1} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, sweat: 0.6, lookX: 0.5 }} />
    <Person p={[0, 0, -3.6]} h={3.7} look={family2} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, sweat: 0.6, lookX: 0 }} />
    <Person p={[4.6, 0, -2.8]} h={3.7} look={press} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {b0K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "55 WITNESSES", s: 96, c: "#ffd36a" }, { t: "VICTIMS + FAMILIES", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};
const K7: Key[] = [{ t: 41.2, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 49.54, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S7 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 43.5, 44.05, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 46.5, 47.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[43.6, 0.09], [46.6, 0.09]]} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#2a3448" b="#1e2638" unit={2.6} w={58} d={48} />
    <Base />
    <Glow p={[0, 8.8, -9.6]} r={3.4} color="#ffb84a" o={0.22} />
    <Person p={[-4.6, 0, -2.8]} h={3.7} look={lawyer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.4], nerv: 0.4, sweat: 0.6, lookX: 0.5 }} />
    <Person p={[0, 0, -3.6]} h={3.7} look={judge} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: 0 }} />
    <Person p={[4.6, 0, -2.8]} h={3.7} look={officer} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {b0K > 0.02 && t < 46.38 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "SUPREME COURT", s: 88, c: "#f5f7fa" }, { t: "REFUSED TO PAUSE", s: 72, c: "#ff9a8a" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "REJECTED AGAIN", s: 84, c: "#ffd36a" }, { t: "MINUTES BEFORE", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};
const K8: Key[] = [{ t: 49.54, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 57.47, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S8 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 53.3, 53.85, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 55.8, 56.35, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} impacts={[[53.4, 0.09], [55.9, 0.09]]} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#2e3a52" b="#222c40" unit={2.6} w={58} d={48} />
    <Base />
    <Glow p={[0, 8.8, -9.6]} r={3.4} color="#ffb84a" o={0.22} />
    <Person p={[-4.6, 0, -2.8]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[0, 0, -3.6]} h={3.7} look={officer} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Person p={[4.6, 0, -2.8]} h={3.7} look={survivor} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: -0.5 }} />
    {b0K > 0.02 && t < 55.68 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: ""AN ACT OF JUSTICE"", s: 68, c: "#ffd36a" }, { t: "PRESIDENT TRUMP", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#2fd46a" lines={[{ t: ""JUSTICE FINALLY", s: 72, c: "#8ae8a8" }, { t: "CAME TODAY"", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};
const K9: Key[] = [{ t: 57.47, pos: [0, 4.5, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 65.33, pos: [0, 4.3, 16.2], look: [0, 4.6, -6], fov: 58 }];
const S9 = ({ t, f }: Ctx) => {
  const sK = seg(t, 61.2, 61.75, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 64.05, 64.6, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K9} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#2a3448" b="#1e2638" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#141c2e" line={0} />
    <Glow p={[0, 6.8, -10.6]} r={4.4} color="#ffb84a" o={0.35} />
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Candles t={t} />
    <Person p={[-4.6, 0, -4.6]} h={3.85} look={family1} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: 0.5 }} />
    <Person p={[4.6, 0, -4.6]} h={3.85} look={survivor} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-8.6, 0, -3.6]} />
    <Plant p={[8.6, 0, -3.6]} />
    {sK > 0.02 && t < 63.98 ? <group position={[0, 9.6, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="THE LONG WAIT IS OVER" bg="#101828" fg="#ffd36a" size={170} frame="#c9a227" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={130} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 6.9, 14.61, 21.72, 26.78, 36.18, 41.2, 49.54, 57.47, 65.33];
export const TdnV52: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#141c2e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1a2438">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#241a2e">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#141c2e" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1a2438">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#241a2e">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#141c2e" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#1a2438">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#0c1626" trans="zoom">{(c) => <S9 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,190,110,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};

