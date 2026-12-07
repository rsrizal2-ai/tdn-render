// FB REEL #65 — "The NSA Told AI To Stop."
// FB 18:00 slot, premake 8 Dec 2026. Story: Reuters 6 Dec 2026 — NSA asked
// Google, OpenAI, Anthropic to pause AI-powered cryptography research; all
// complied (Anthropic since Oct, Google since Nov). NSA weighing sweeping
// curbs: security clearances, limits on commercial code-breaking probes,
// first look at major discoveries. Follows 2 Dec ONCD/NSA/CISA warning that
// AI findings affect "some cryptography currently in use", push to
// post-quantum; Bitcoin fell below $45,000 in the scare. No algorithm
// publicly confirmed broken; agencies say no immediate widespread threat.
// Verified 8 Dec 2026 (Reuters; CoinDesk; NSA/CISA statement via Keyfactor,
// JD Supra, Gizmodo) — >=2 independent sources, gate passed.
// Hook-first, payoff (proposed curbs) middle. 9:16 720x1280 30fps,
// 1432 frames (47.65 s voiceover). Production only.
// CUTS = [0, 5.14, 8.89, 17.81, 27.09, 34.96, 38.0, 44.15, 47.65].
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Building, StreetLamp } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const spy: Look = { skin: "#e8b98d", body: "#14141e", outfit: "suit", shirt: "#f5f7fa", hair: "short", hairColor: "#0c0c12", shoe: "#0c0c12" };
const researcher: Look = { skin: "#d9a06a", body: "#2e6a8c", outfit: "shirt", shirt: "#4aa8d8", hair: "short", hairColor: "#4a2c1a", shoe: "#0c0c12" };
const researcher2: Look = { skin: "#c98f5f", body: "#2e8c5a", outfit: "hoodie", shirt: "#3aa86a", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const official: Look = { skin: "#e8b98d", body: "#2a2a3a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };
const trader: Look = { skin: "#e8b98d", body: "#8c5a2e", outfit: "shirt", shirt: "#ffb84a", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };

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
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));

const Servers = () => (<>
  {[-7.5, -2.6, 2.6, 7.5].map((x, i) => (<group key={x}>
    <Box p={[x, 3.6, -8.6]} s={[3.4, 7.2, 1.6]} color="#1d2a42" line={1} />
    {[1.6, 3.2, 4.8, 6.2].map((y) => <Box key={y} p={[x, y, -7.72]} s={[2.7, 0.85, 0.12]} color="#2c425e" line={0} />)}
    <Glow p={[x - 1.0, 6.2, -7.5]} r={0.42} color={i % 2 ? "#ff5a4a" : "#2fd46a"} o={0.75} />
    <Glow p={[x + 0.2, 4.8, -7.5]} r={0.36} color="#8ae8ff" o={0.7} />
  </group>))}
</>);
const City = () => (<>
  <Building p={[-9.4, 0, -12]} s={[4.2, 7.5, 3]} color="#22304e" seed={3} />
  <Building p={[9.4, 0, -12]} s={[4.2, 8.5, 3]} color="#1d2a42" seed={7} />
  <Building p={[0, 0, -14]} s={[6.5, 9.5, 3.5]} color="#26365a" seed={5} />
</>);
const Lock = ({ p }: { p: V3 }) => (<group position={p}>
  <Box p={[0, 1.05, 0]} s={[1.9, 2.1, 1.0]} color="#c9a227" line={1} />
  <Box p={[0, 2.45, 0]} s={[1.25, 0.8, 0.6]} color="#8a8a96" line={1} />
  <Box p={[0, 1.2, 0.56]} s={[0.45, 0.9, 0.12]} color="#14141e" line={0} />
</group>);
const Coin = ({ p }: { p: V3 }) => (<group position={p}>
  <Box p={[0, 1.2, 0]} s={[2.3, 2.4, 0.6]} color="#f7931a" line={1} />
  <Box p={[0, 1.2, 0.36]} s={[1.1, 1.6, 0.12]} color="#ffe9a8" line={0} />
</group>);

/* S1 0-5.14 hook */
const K1: Key[] = [{ t: 0, pos: [0, 4.4, 11.9], look: [0, 4.6, -6], fov: 60 }, { t: 5.14, pos: [0, 4.2, 10.5], look: [0, 4.6, -6], fov: 58 }];
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.3, 0.12], [3.2, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#2a2a3e" b="#1e1e2e" unit={2.6} w={56} d={46} />
  <Servers />
  <Person p={[-2.7, 0, -1.7]} h={4.4} look={spy} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.95, armR: [0.95, 0.5], lookX: 0.5 }} />
  <Person p={[2.7, 0, -1.7]} h={4.2} look={researcher} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
  <Lock p={[0, 0, -3.4]} />
  {t < 3.05 ? <B k={pop(t, 0.1)} frame="#e5233a" lines={[{ t: "THE NSA TOLD AI", s: 104, c: "#ff9a8a" }, { t: "TO STOP", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 3.05 ? <B k={pop(t, 3.15)} frame="#e5233a" lines={[{ t: "STOP HUNTING", s: 104, c: "#ff9a8a" }, { t: "ENCRYPTION FLAWS", s: 88, c: "#f5f7fa" }]} /> : null}
</>);

/* S2 5.14-8.89 all obeyed, two months lost */
const K2: Key[] = [{ t: 5.14, pos: [-1.2, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 8.89, pos: [-0.4, 4.2, 9.9], look: [0, 4.4, -6], fov: 58 }];
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K2} impacts={[[5.3, 0.09], [7.5, 0.1]]} /><Lights warm="#cfe8ff" />
  <Floor kind="tile" a="#1e2c42" b="#162234" unit={2.6} w={58} d={48} />
  <Servers />
  <Person p={[-2.7, 0, -1.7]} h={4.2} look={researcher} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5, sweat: 0.7, lookX: 0.5 }} />
  <Person p={[0, 0, -2.3]} h={4.4} look={spy} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: 0 }} />
  <Person p={[2.7, 0, -1.7]} h={4.2} look={researcher2} f={f} pose={{ mood: "gulp", arms: "down", nerv: 0.5, sweat: 0.7, lookX: -0.5 }} />
  {t < 7.4 ? <B k={pop(t, 5.3)} frame="#8ae8ff" lines={[{ t: "ALL THREE", s: 112, c: "#8ae8ff" }, { t: "OBEYED", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 7.4 ? <B k={pop(t, 7.5)} frame="#ffb84a" lines={[{ t: "NEARLY TWO MONTHS", s: 84, c: "#ffb84a" }, { t: "LOST", s: 128, c: "#f5f7fa" }]} /> : null}
</>);

/* S3 8.89-17.81 Reuters, paused Oct/Nov, freeze */
const K3: Key[] = [{ t: 8.89, pos: [0, 4.4, 11.1], look: [0, 4.4, -6], fov: 60 }, { t: 17.81, pos: [0, 4.2, 10.0], look: [0, 4.4, -6], fov: 58 }];
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[9.0, 0.09], [10.9, 0.09], [13.5, 0.09], [15.4, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#243a5e" b="#1a2c48" unit={2.6} w={58} d={48} />
  <City /><Glow p={[0, 7.0, -9]} r={3.6} color="#8ae8ff" o={0.3} />
  <Person p={[-2.7, 0, -1.7]} h={4.2} look={researcher} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5, lookX: 0.5 }} />
  <Person p={[2.7, 0, -1.7]} h={4.4} look={spy} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: -0.5 }} />
  <Lock p={[0, 0, -3.4]} />
  {t < 10.8 ? <B k={pop(t, 9.0)} frame="#ffd36a" lines={[{ t: "REUTERS REPORTS", s: 88, c: "#ffd36a" }, { t: "THE FREEZE", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 10.8 && t < 13.4 ? <B k={pop(t, 10.9)} frame="#8ae8ff" lines={[{ t: "ANTHROPIC: OCTOBER", s: 80, c: "#8ae8ff" }, { t: "GOOGLE: NOVEMBER", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 13.4 && t < 15.3 ? <B k={pop(t, 13.5)} frame="#ffb84a" lines={[{ t: "AMERICA'S TOP", s: 96, c: "#ffb84a" }, { t: "CODE-BREAKERS", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 15.3 ? <B k={pop(t, 15.4)} frame="#e5233a" lines={[{ t: "FREEZE AI", s: 120, c: "#ff9a8a" }, { t: "CRYPTO RESEARCH", s: 88, c: "#f5f7fa" }]} /> : null}
</>);

/* S4 17.81-27.09 payoff: proposed curbs */
const K4: Key[] = [{ t: 17.81, pos: [0, 4.4, 11.1], look: [0, 4.4, -6], fov: 60 }, { t: 27.09, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[18.0, 0.1], [20.2, 0.1], [22.6, 0.09], [25.0, 0.12]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#2a3a6e" b="#202c54" unit={2.6} w={58} d={48} />
  <Servers />
  <Person p={[0, 0, -2.3]} h={4.4} look={spy} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.95, armR: [0.95, 0.5], lookX: 0 }} />
  <Person p={[-2.7, 0, -1.7]} h={4.2} look={researcher} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.6, sweat: 0.8, lookX: 0.5 }} />
  <Person p={[2.7, 0, -1.7]} h={4.2} look={researcher2} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
  {t < 20.1 ? <B k={pop(t, 18.0)} frame="#ffd36a" lines={[{ t: "THE PAYOFF:", s: 96, c: "#ffd36a" }, { t: "SWEEPING CURBS", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 20.1 && t < 22.5 ? <B k={pop(t, 20.2)} frame="#e5233a" lines={[{ t: "SECURITY CLEARANCES", s: 76, c: "#ff9a8a" }, { t: "FOR AI RESEARCHERS", s: 80, c: "#f5f7fa" }]} /> : null}
  {t >= 22.5 && t < 24.9 ? <B k={pop(t, 22.6)} frame="#ffb84a" lines={[{ t: "LIMIT COMMERCIAL", s: 84, c: "#ffb84a" }, { t: "CODE-BREAKING", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 24.9 ? <B k={pop(t, 25.0)} frame="#e5233a" lines={[{ t: "NSA GETS FIRST LOOK", s: 80, c: "#ff9a8a" }, { t: "AT EVERY DISCOVERY", s: 84, c: "#f5f7fa" }]} /> : null}
</>);

/* S5 27.09-34.96 Dec 2 warning, post-quantum */
const K5: Key[] = [{ t: 27.09, pos: [0, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 34.96, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K5} impacts={[[27.3, 0.09], [30.7, 0.09], [33.7, 0.1]]} /><Lights warm="#ffd8e8" />
  <Floor kind="tile" a="#46284a" b="#341e38" unit={2.6} w={58} d={48} />
  <City /><Glow p={[0, 6.5, -9]} r={4.0} color="#ff5a9a" o={0.3} />
  <Person p={[0, 0, -2.3]} h={4.4} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0 }} />
  <Person p={[-2.7, 0, -1.7]} h={4.2} look={researcher} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5, sweat: 0.7, lookX: 0.5 }} />
  <Person p={[2.7, 0, -1.7]} h={4.2} look={researcher2} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.5, sweat: 0.7, lookX: -0.5 }} />
  {t < 30.6 ? <B k={pop(t, 27.3)} frame="#ff5a9a" lines={[{ t: "DECEMBER 2", s: 112, c: "#ff9ac4" }, { t: "WARNING", s: 120, c: "#f5f7fa" }]} /> : null}
  {t >= 30.6 && t < 33.6 ? <B k={pop(t, 30.7)} frame="#ffb84a" lines={[{ t: "SOME CRYPTOGRAPHY", s: 80, c: "#ffb84a" }, { t: "CURRENTLY IN USE", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 33.6 ? <B k={pop(t, 33.7)} frame="#2fd46a" lines={[{ t: "GO POST-QUANTUM", s: 80, c: "#8ae8a8" }, { t: "NOW", s: 128, c: "#f5f7fa" }]} /> : null}
</>);

/* S6 34.96-38.0 Bitcoin below $45,000 */
const K6: Key[] = [{ t: 34.96, pos: [0, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 38.0, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K6} impacts={[[35.2, 0.12]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#4a3428" b="#38281e" unit={2.6} w={58} d={48} />
  <City />
  <Coin p={[0, 0, -3.6]} />
  <Person p={[-2.7, 0, -1.7]} h={4.2} look={trader} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.7, sweat: 0.9, lookX: 0.5 }} />
  <Person p={[2.7, 0, -1.7]} h={4.2} look={researcher2} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
  <B k={pop(t, 35.1)} frame="#f7931a" lines={[{ t: "BITCOIN CRASHED", s: 96, c: "#ffb84a" }, { t: "BELOW $45,000", s: 104, c: "#f5f7fa" }]} />
</>);

/* S7 38.0-44.15 not broken, no immediate threat */
const K7: Key[] = [{ t: 38.0, pos: [0, 4.4, 11.1], look: [0, 4.4, -6], fov: 60 }, { t: 44.15, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K7} impacts={[[38.2, 0.09], [42.3, 0.1]]} /><Lights warm="#d8ffd8" />
  <Floor kind="tile" a="#1e4a38" b="#16382a" unit={2.6} w={58} d={48} />
  <Servers /><Glow p={[0, 7.5, -8]} r={3.4} color="#2fd46a" o={0.32} />
  <Person p={[0, 0, -2.3]} h={4.4} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0 }} />
  <Person p={[-2.7, 0, -1.7]} h={4.2} look={researcher} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: 0.5 }} />
  <Person p={[2.7, 0, -1.7]} h={4.2} look={trader} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, lookX: -0.5 }} />
  {t < 42.2 ? <B k={pop(t, 38.2)} frame="#2fd46a" lines={[{ t: "NO ALGORITHM", s: 96, c: "#8ae8a8" }, { t: "CONFIRMED BROKEN", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 42.2 ? <B k={pop(t, 42.3)} frame="#2fd46a" lines={[{ t: "NO IMMEDIATE", s: 104, c: "#8ae8a8" }, { t: "WIDESPREAD THREAT", s: 84, c: "#f5f7fa" }]} /> : null}
</>);

/* S8 44.15-47.65 closing + brand */
const K8: Key[] = [{ t: 44.15, pos: [0, 4.5, 11.5], look: [0, 4.5, -6], fov: 60 }, { t: 47.65, pos: [0, 4.3, 10.1], look: [0, 4.5, -6], fov: 58 }];
const S8 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K8} impacts={[[45.7, 0.12]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#2a2a3e" b="#1e1e2e" unit={2.6} w={60} d={52} />
  <Box p={[0, 5.8, -11]} s={[27, 11.6, 0.4]} color="#14141e" line={0} />
  <City />
  <StreetLamp p={[-8.6, 0, -3.6]} /><StreetLamp p={[8.6, 0, -3.6]} />
  <Plant p={[-6.8, 0, -2.6]} /><Plant p={[6.8, 0, -2.6]} />
  <Person p={[-2.7, 0, -1.9]} h={4.4} look={spy} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.95, armR: [0.95, 0.5], lookX: 0.5 }} />
  <Person p={[2.7, 0, -1.9]} h={4.2} look={researcher} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: -0.5 }} />
  <Lock p={[0, 0, -3.6]} />
  {t < 46.25 ? <B k={pop(t, 44.3)} frame="#e5233a" lines={[{ t: "THE SPIES TOLD AI", s: 92, c: "#ff9a8a" }, { t: "STOP", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 46.25 ? <group position={[0, 7.7, -5.2]} scale={[pop(t, 46.4), pop(t, 46.4), 1]}><Sign p={[0, 0, 0]} s={[10.8, 2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 5.14, 8.89, 17.81, 27.09, 34.96, 38.0, 44.15, 47.65];
export const FbV65: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#16162a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101c2e" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#14263e">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#16224a" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#2e1830">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#2c1e16" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0e2e22">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#16162a" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 5.14 ? "rgba(255,90,90,.06)" : t < 8.89 ? "rgba(120,190,255,.05)" : t < 17.81 ? "rgba(255,210,110,.06)" : t < 27.09 ? "rgba(255,150,130,.06)" : t < 34.96 ? "rgba(255,150,200,.05)" : t < 38.0 ? "rgba(255,180,110,.06)" : t < 44.15 ? "rgba(140,255,180,.05)" : "rgba(255,90,90,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
