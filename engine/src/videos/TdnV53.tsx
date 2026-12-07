// TDN #53 — "The Fifth Commander in Three Years"
// SHORT 22:00 slot, premake 7 Dec 2026. YouTube-only (no Instagram).
// Story: pre-dawn Israeli airstrike 6 Dec 2026 on a Gaza City apartment
// killed Hamas military chief Nafiz Sobaih (52, ~6 months in post) and
// three senior commanders (Hamas confirmed); six dead in total including
// two children, 12 wounded (Gaza Health Ministry, via NPR/Reuters).
// Sobaih was the fifth Hamas military chief killed since Oct 2023 and
// the third since Yahya Sinwar died Oct 2024. Netanyahu and Katz said
// they ordered the strike; Israel accused Hamas of rebuilding; Hamas
// accused Israel of breaking commitments and said it is prepared to
// disarm in stages. Ceasefire since Oct 2025, near-daily strikes continue.
// Verified 7 Dec 2026 (AP, NPR, Reuters via TBS News). Sober framing:
// dawn city, memorial candles, no graphic depiction, no weapons aimed.
// Hook-first: 5 CHIEFS KILLED IN 3 YEARS in frame one; payoff near end.
// 9:16 720x1280 30fps, 2054 frames (68.39 s voiceover). Production only.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Building } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const official: Look = { skin: "#d9a06a", body: "#24304a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };
const mourner1: Look = { skin: "#c98f5f", body: "#5a2a3a", outfit: "shirt", shirt: "#f0e2e8", hair: "bob", hairColor: "#3a2a1a", shoe: "#0c0c12" };
const mourner2: Look = { skin: "#8a5a32", body: "#2a3a5a", outfit: "shirt", shirt: "#e2e8f0", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const press: Look = { skin: "#e8b98d", body: "#7a4a1a", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#4a3220", shoe: "#0c0c12" };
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
const City = () => (<>
  <Box p={[-8.2, 2.6, -11]} s={[5.4, 5.2, 2.4]} color="#33415e" line={1} />
  <Box p={[8.2, 3.1, -11]} s={[5.4, 6.2, 2.4]} color="#2c3850" line={1} />
  <Box p={[0, 1.8, -12.5]} s={[7, 3.6, 2.4]} color="#28324a" line={1} />
  <Glow p={[0, 9.2, -10]} r={3.6} color="#ffb84a" o={0.25} />
</>);
const Candles = ({ t }: { t: number }) => (<>
  {[-3.0,-1.8,-0.6,0.6,1.8,3.0].map((x, i) => (
    <group key={i}>
      <Cyl p={[x, 0.35, -6.2]} rt={0.13} rb={0.15} h={0.7} color="#e8e2d2" line={1} />
      <Glow p={[x, 0.95, -6.2]} r={0.55} color="#ffb84a" o={0.5 + 0.18 * Math.sin(t * 3 + i * 1.7)} />
    </group>
  ))}
</>);

const K1: Key[] = [{ t: 0, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 8.35, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S1 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 0.0, 0.55, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 5.0, 5.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#46587e" b="#36466a" unit={2.6} w={58} d={48} />
    <City />
    <Person p={[-4.6, 0, -2.8]} h={3.7} look={mourner1} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, sweat: 0.6, lookX: 0.5 }} />
    <Person p={[0, 0, -3.6]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Person p={[4.6, 0, -2.8]} h={3.7} look={mourner2} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, sweat: 0.6, lookX: -0.5 }} />
    {b0K > 0.02 && t < 4.93 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "5 CHIEFS KILLED", s: 88, c: "#ff9a8a" }, { t: "IN 3 YEARS", s: 104, c: "#ffd36a" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "THE FIFTH DIED", s: 80, c: "#f5f7fa" }, { t: "BEFORE DAWN", s: 80, c: "#ffd36a" }]} /></group> : null}
  </>);
};
const K2: Key[] = [{ t: 8.35, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 14.12, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S2 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 8.6, 9.15, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 12.3, 12.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#50648e" b="#3e5078" unit={2.6} w={58} d={48} />
    <City />
    <Person p={[-4.6, 0, -2.8]} h={3.7} look={mourner1} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, sweat: 0.6, lookX: 0.5 }} />
    <Person p={[0, 0, -3.6]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Person p={[4.6, 0, -2.8]} h={3.7} look={mourner2} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, sweat: 0.6, lookX: -0.5 }} />
    {b0K > 0.02 && t < 12.23 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "GAZA CITY", s: 96, c: "#f5f7fa" }, { t: "BEFORE DAWN", s: 72, c: "#ffd36a" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "DECEMBER 6", s: 96, c: "#ffd36a" }, { t: "AN APARTMENT HIT", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};
const K3: Key[] = [{ t: 14.12, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 19.34, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S3 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 14.4, 14.95, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 16.9, 17.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#624a78" b="#4e3a62" unit={2.6} w={58} d={48} />
    <City />
    <Person p={[-4.6, 0, -2.8]} h={3.7} look={mourner1} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, sweat: 0.6, lookX: 0.5 }} />
    <Person p={[0, 0, -3.6]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Person p={[4.6, 0, -2.8]} h={3.7} look={mourner2} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, sweat: 0.6, lookX: -0.5 }} />
    {b0K > 0.02 && t < 16.83 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "NAFIZ SOBAIH", s: 92, c: "#ff9a8a" }, { t: "AGE 52", s: 88, c: "#f5f7fa" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "HEAD OF HAMAS", s: 72, c: "#f5f7fa" }, { t: "MILITARY WING", s: 80, c: "#ffd36a" }]} /></group> : null}
  </>);
};
const K4: Key[] = [{ t: 19.34, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 23.03, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S4 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 19.6, 20.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#46587e" b="#36466a" unit={2.6} w={58} d={48} />
    <City />
    <Person p={[-4.6, 0, -2.8]} h={3.7} look={mourner1} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, sweat: 0.6, lookX: 0.5 }} />
    <Person p={[0, 0, -3.6]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Person p={[4.6, 0, -2.8]} h={3.7} look={mourner2} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, sweat: 0.6, lookX: -0.5 }} />
    {b0K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "HAMAS CONFIRMED", s: 72, c: "#f5f7fa" }, { t: "+3 COMMANDERS", s: 84, c: "#ffd36a" }]} /></group> : null}
  </>);
};
const K5: Key[] = [{ t: 23.03, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 29.02, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S5 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 23.3, 23.85, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 27.4, 27.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#50648e" b="#3e5078" unit={2.6} w={58} d={48} />
    <City />
    <Candles t={t} />
    <Person p={[-4.6, 0, -2.8]} h={3.7} look={mourner1} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, sweat: 0.6, lookX: 0.5 }} />
    <Person p={[0, 0, -3.6]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Person p={[4.6, 0, -2.8]} h={3.7} look={mourner2} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, sweat: 0.6, lookX: -0.5 }} />
    {b0K > 0.02 && t < 27.33 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "SIX DEAD", s: 104, c: "#ff9a8a" }, { t: "INCLUDING 2 CHILDREN", s: 58, c: "#f5f7fa" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "12 WOUNDED", s: 96, c: "#ffd36a" }, { t: "HEALTH MINISTRY", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};
const K6: Key[] = [{ t: 29.02, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 38.21, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S6 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 29.3, 29.85, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 34.6, 35.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#624a78" b="#4e3a62" unit={2.6} w={58} d={48} />
    <City />
    <Person p={[-4.6, 0, -2.8]} h={3.7} look={mourner1} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, sweat: 0.6, lookX: 0.5 }} />
    <Person p={[0, 0, -3.6]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Person p={[4.6, 0, -2.8]} h={3.7} look={mourner2} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, sweat: 0.6, lookX: -0.5 }} />
    {b0K > 0.02 && t < 34.53 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "ONLY 6 MONTHS", s: 92, c: "#ffd36a" }, { t: "IN THE JOB", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "TWO PREDECESSORS", s: 68, c: "#f5f7fa" }, { t: "KILLED THIS YEAR", s: 72, c: "#ff9a8a" }]} /></group> : null}
  </>);
};
const K7: Key[] = [{ t: 38.21, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 43.92, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S7 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 38.5, 39.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#46587e" b="#36466a" unit={2.6} w={58} d={48} />
    <City />
    <Person p={[-4.6, 0, -2.8]} h={3.7} look={mourner1} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, sweat: 0.6, lookX: 0.5 }} />
    <Person p={[0, 0, -3.6]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Person p={[4.6, 0, -2.8]} h={3.7} look={mourner2} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, sweat: 0.6, lookX: -0.5 }} />
    {b0K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "THIRD SINCE SINWAR", s: 64, c: "#ffd36a" }, { t: "OCTOBER 2024", s: 84, c: "#f5f7fa" }]} /></group> : null}
  </>);
};
const K8: Key[] = [{ t: 43.92, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 52.25, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S8 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 44.2, 44.75, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 49.3, 49.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#50648e" b="#3e5078" unit={2.6} w={58} d={48} />
    <City />
    <Person p={[-4.6, 0, -2.8]} h={3.7} look={mourner1} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, sweat: 0.6, lookX: 0.5 }} />
    <Person p={[0, 0, -3.6]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Person p={[4.6, 0, -2.8]} h={3.7} look={mourner2} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, sweat: 0.6, lookX: -0.5 }} />
    {b0K > 0.02 && t < 49.23 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "NETANYAHU + KATZ", s: 72, c: "#f5f7fa" }, { t: "ORDERED THE STRIKE", s: 64, c: "#ffd36a" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "ISRAEL SAYS:", s: 72, c: "#f5f7fa" }, { t: "REBUILDING STRENGTH", s: 60, c: "#ff9a8a" }]} /></group> : null}
  </>);
};
const K9: Key[] = [{ t: 52.25, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 58.61, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S9 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 52.5, 53.05, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 56.4, 56.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K9} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#624a78" b="#4e3a62" unit={2.6} w={58} d={48} />
    <City />
    <Person p={[-4.6, 0, -2.8]} h={3.7} look={mourner1} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, sweat: 0.6, lookX: 0.5 }} />
    <Person p={[0, 0, -3.6]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Person p={[4.6, 0, -2.8]} h={3.7} look={mourner2} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, sweat: 0.6, lookX: -0.5 }} />
    {b0K > 0.02 && t < 56.33 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "HAMAS SAYS:", s: 80, c: "#f5f7fa" }, { t: "COMMITMENTS BROKEN", s: 60, c: "#ff9a8a" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#2fd46a" lines={[{ t: "PREPARED TO DISARM", s: 64, c: "#8ae8a8" }, { t: "IN STAGES", s: 84, c: "#f5f7fa" }]} /></group> : null}
  </>);
};
const K10: Key[] = [{ t: 58.61, pos: [0, 4.5, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 68.39, pos: [0, 4.3, 16.2], look: [0, 4.6, -6], fov: 58 }];
const S10 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 58.9, 59.45, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 63.6, 64.15, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 66.85, 67.4, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K10} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#46587e" b="#36466a" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26355a" line={0} />
    <Glow p={[0, 6.8, -10.6]} r={4.4} color="#ffb84a" o={0.35} />
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Candles t={t} />
    <Person p={[-4.6, 0, -4.6]} h={3.85} look={mourner1} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: 0.5 }} />
    <Person p={[4.6, 0, -4.6]} h={3.85} look={mourner2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-8.6, 0, -3.6]} />
    <Plant p={[8.6, 0, -3.6]} />
    {b0K > 0.02 && t < 63.53 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "CEASEFIRE SINCE", s: 68, c: "#f5f7fa" }, { t: "OCTOBER 2025", s: 84, c: "#ffd36a" }]} /></group> : null}
    {b1K > 0.02 && t < 66.78 ? <group position={[0, 9.6, -9.6]} scale={[b1K, b1K, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="STILL NO SETTLED END" bg="#101828" fg="#ffd36a" size={170} frame="#e5233a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={130} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 8.35, 14.12, 19.34, 23.03, 29.02, 38.21, 43.92, 52.25, 58.61, 68.39];
export const TdnV53: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#26355a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#2e4066">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#453058">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#26355a">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#2e4066" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#453058">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#26355a">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#2e4066">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#453058">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#1c2a4a" trans="zoom">{(c) => <S10 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,190,110,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
