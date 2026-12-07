// FB REEL #64 - "267 Metres Tall. They Warned It Yesterday."
// FB 16:00 slot, batch 8 Dec 2026. Houthi drone exploded against east facade
// of Riyadh's 267m Faisaliah Tower Sun 6 Dec, a day after Houthis named it +
// Aramco HQ as targets; Reuters reporter saw low drone + fireball, smoke;
// Saudi civil defence: limited damage, no injuries; Farasan Island power
// plant also attacked, no injuries; claimed retaliation for Sanaa strikes;
// fifth Riyadh high-rise strike in a month.
// Verified 8 Dec 2026 (Reuters eyewitness; AFP via Dezeen/AP) >=2 sources.
// Hook-first, payoff (limited damage/nobody injured) middle. 1224 frames.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, CanvasPlane, Ball, Cyl } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Building, StreetLamp } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const resident: Look = { skin: "#d9a06a", body: "#2e6a8c", outfit: "shirt", shirt: "#4aa8d8", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const reporter: Look = { skin: "#e8b98d", body: "#c1272d", outfit: "shirt", shirt: "#e5233a", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const official: Look = { skin: "#e8b98d", body: "#2a2a3a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };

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

const Tower = ({ x = 0, z = -9.5, hit = 0 }: { x?: number; z?: number; hit?: number }) => (<group position={[x, 0, z]} scale={[1.15, 0.72, 1]}>
  <Box p={[0, 1.1, 0]} s={[5.6, 2.2, 2.6]} color="#8a6a4a" line={1} />
  <Box p={[0, 3.4, 0]} s={[4.4, 2.6, 2.2]} color="#3a5a7a" line={1} />
  <Box p={[0, 5.9, 0]} s={[3.5, 2.6, 1.9]} color="#46688c" line={1} />
  <Box p={[0, 8.2, 0]} s={[2.6, 2.2, 1.6]} color="#52769c" line={1} />
  <Ball p={[0, 9.6, 0.4]} r={0.95} color="#ffd36a" />
  <Cyl p={[0, 10.9, 0]} rt={0.05} rb={0.4} h={1.9} color="#c9a227" line={1} />
  {[2.6, 4.4, 6.2, 7.8].map((y) => <Box key={y} p={[0, y, 1.16]} s={[3.2 - y * 0.14, 0.32, 0.1]} color="#ffe9a8" line={0} />)}
  {hit > 0 ? <><Glow p={[1.9, 6.4, 1.2]} r={1.7 * hit} color="#ff7a2a" o={0.85} /><Glow p={[1.9, 6.4, 1.4]} r={0.95 * hit} color="#ffd36a" o={0.9} /></> : null}
</group>);
const Drone = ({ p }: { p: V3 }) => (<group position={p}>
  <Box p={[0, 0, 0]} s={[1.15, 0.34, 0.8]} color="#1c1c28" line={1} />
  <Glow p={[0.62, 0, 0.2]} r={0.3} color="#ff5a4a" o={0.9} />
  {[[-0.75, -0.55], [0.75, -0.55], [-0.75, 0.55], [0.75, 0.55]].map(([dx, dz]) => <Cyl key={`${dx}${dz}`} p={[dx, 0.28, dz]} rt={0.42} h={0.07} color="#8a93a8" line={1} />)}
</group>);
const Smoke = ({ t, x = 1.9 }: { t: number; x?: number }) => (<>
  {[0, 1, 2, 3].map((i) => { const k = ((t * 0.35 + i * 0.25) % 1); return <Ball key={i} p={[x + 0.8 + k * 1.4, 5.2 + k * 2.4, -8.2]} r={0.34 + k * 0.5} color="#7a7e8e" />; })}
</>);
const City = () => (<>
  <Building p={[-9.4, 0, -12]} s={[4.2, 7.5, 3]} color="#22304e" seed={3} />
  <Building p={[9.4, 0, -12]} s={[4.2, 8.5, 3]} color="#1d2a42" seed={7} />
</>);
const Plant2 = () => (<group position={[0, 0, -9.5]}>
  <Box p={[0, 1.6, 0]} s={[8.6, 3.2, 2.6]} color="#4a5a6e" line={1} />
  <Cyl p={[-2.6, 5.4, 0]} rt={0.75} rb={1.0} h={4.6} color="#c9c2b4" line={1} />
  <Cyl p={[0.4, 6.2, 0]} rt={0.75} rb={1.0} h={6.2} color="#d8d2c4" line={1} />
  <Cyl p={[3.2, 5.0, 0]} rt={0.65} rb={0.9} h={3.8} color="#c9c2b4" line={1} />
  <Box p={[0, 3.35, 1.36]} s={[7.6, 0.4, 0.1]} color="#ffe9a8" line={0} />
  <Glow p={[0.4, 9.6, 0.6]} r={0.5} color="#ff5a4a" o={0.9} />
</group>);

/* S1 0-2.96 hook */
const K1: Key[] = [{ t: 0, pos: [0, 4.4, 11.9], look: [0, 4.6, -6], fov: 60 }, { t: 2.96, pos: [0, 4.2, 10.5], look: [0, 4.6, -6], fov: 58 }];
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.2, 0.12]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#3a2e3e" b="#2c2230" unit={2.6} w={56} d={46} />
  <City /><Tower />
  <Drone p={[lerp(7.5, 4.6, seg(t, 0, 2.96)), 6.6, -6.5]} />
  <Person p={[-2.85, 0, -1.7]} h={4.4} look={resident} f={f} pose={{ mood: "shock", arms: "point", armK: 0.95, armR: [0.95, 0.6], lookX: 0.5 }} />
  <Person p={[2.85, 0, -1.7]} h={4.2} look={reporter} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
  <B k={pop(t, 0.05)} frame="#e5233a" lines={[{ t: "267 METRES TALL", s: 104, c: "#ffd36a" }, { t: "WARNED YESTERDAY", s: 92, c: "#f5f7fa" }]} />
</>);

/* S2 2.96-7.88 drone explodes on east face */
const K2: Key[] = [{ t: 2.96, pos: [-1.2, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 7.88, pos: [-0.4, 4.2, 9.9], look: [0, 4.4, -6], fov: 58 }];
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K2} impacts={[[3.1, 0.09], [6.3, 0.14]]} /><Lights warm="#ffd8c4" />
  <Floor kind="tile" a="#38283a" b="#2a1e2c" unit={2.6} w={58} d={48} />
  <City /><Tower hit={seg(t, 6.25, 6.7)} />
  {t < 6.3 ? <Drone p={[lerp(6.8, 2.1, seg(t, 2.96, 6.3)), lerp(7.4, 6.4, seg(t, 2.96, 6.3)), -7.2]} /> : <Smoke t={t} />}
  <Person p={[-2.85, 0, -1.7]} h={4.4} look={resident} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.7, sweat: 0.9, lookX: 0.5 }} />
  <Person p={[2.85, 0, -1.7]} h={4.2} look={reporter} f={f} pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [0.9, 0.6], lookX: -0.5 }} />
  {t < 5.6 ? <B k={pop(t, 3.1)} frame="#ffb84a" lines={[{ t: "SUNDAY EVENING", s: 96, c: "#ffb84a" }, { t: "DRONE OVER RIYADH", s: 80, c: "#f5f7fa" }]} /> : null}
  {t >= 5.6 ? <B k={pop(t, 5.7)} frame="#e5233a" lines={[{ t: "EXPLODED ON ITS", s: 88, c: "#ff9a8a" }, { t: "EAST FACE", s: 118, c: "#f5f7fa" }]} /> : null}
</>);

/* S3 7.88-15.61 Reuters reporter saw it */
const K3: Key[] = [{ t: 7.88, pos: [0, 4.4, 11.1], look: [0, 4.4, -6], fov: 60 }, { t: 15.61, pos: [0, 4.2, 10.0], look: [0, 4.4, -6], fov: 58 }];
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[8.0, 0.09], [10.8, 0.09], [13.2, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#34283e" b="#281e30" unit={2.6} w={58} d={48} />
  <City /><Tower hit={0.55} /><Smoke t={t} />
  <Person p={[0, 0, -2.3]} h={4.4} look={reporter} f={f} pose={{ mood: "shock", arms: "point", armK: 0.95, armR: [0.95, 0.65], lookX: 0.3 }} />
  <Person p={[-2.85, 0, -1.7]} h={4.2} look={resident} f={f} pose={{ mood: "shock", arms: "chest", nerv: 0.6, sweat: 0.8, lookX: 0.5 }} />
  <Person p={[2.85, 0, -1.7]} h={4.2} look={official} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.5, sweat: 0.7, lookX: -0.5 }} />
  {t < 10.7 ? <B k={pop(t, 8.0)} frame="#8ae8ff" lines={[{ t: "REUTERS SAW IT", s: 100, c: "#8ae8ff" }, { t: "FLY LOW", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 10.7 && t < 13.1 ? <B k={pop(t, 10.8)} frame="#e5233a" lines={[{ t: "SLAMMED INTO", s: 100, c: "#ff9a8a" }, { t: "THE LANDMARK", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 13.1 ? <B k={pop(t, 13.2)} frame="#ffb84a" lines={[{ t: "FIREBALL + SMOKE", s: 96, c: "#ffb84a" }, { t: "OVER THE DISTRICT", s: 80, c: "#f5f7fa" }]} /> : null}
</>);

/* S4 15.61-21.8 named as target a day earlier */
const K4: Key[] = [{ t: 15.61, pos: [0, 4.4, 11.1], look: [0, 4.4, -6], fov: 60 }, { t: 21.8, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[15.8, 0.1], [18.4, 0.1], [20.4, 0.1]]} /><Lights warm="#cfe8ff" />
  <Floor kind="tile" a="#24304e" b="#1a243c" unit={2.6} w={58} d={48} />
  <City /><Tower />
  <Drone p={[-6.2, 8.2, -7.0]} />
  <Person p={[0, 0, -2.3]} h={4.4} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.55], lookX: 0 }} />
  <Person p={[-2.85, 0, -1.7]} h={4.2} look={resident} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.6, sweat: 0.8, lookX: 0.5 }} />
  <Person p={[2.85, 0, -1.7]} h={4.2} look={reporter} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
  {t < 18.3 ? <B k={pop(t, 15.8)} frame="#ffd36a" lines={[{ t: "ONE DAY EARLIER", s: 96, c: "#ffd36a" }, { t: "THEY NAMED IT", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 18.3 && t < 20.3 ? <B k={pop(t, 18.4)} frame="#e5233a" lines={[{ t: "THIS TOWER +", s: 104, c: "#ff9a8a" }, { t: "ARAMCO HQ", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 20.3 ? <B k={pop(t, 20.4)} frame="#ffb84a" lines={[{ t: "IF STRIKES HIT", s: 96, c: "#ffb84a" }, { t: "SANAA", s: 122, c: "#f5f7fa" }]} /> : null}
</>);

/* S5 21.8-26.48 payoff: limited damage, nobody injured */
const K5: Key[] = [{ t: 21.8, pos: [0, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 26.48, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K5} impacts={[[21.9, 0.1], [24.5, 0.1]]} /><Lights warm="#d8ffd8" />
  <Floor kind="tile" a="#1e4a38" b="#16382a" unit={2.6} w={58} d={48} />
  <City /><Tower hit={0.35} /><Glow p={[0, 6.5, -9]} r={4.0} color="#2fd46a" o={0.3} />
  <Person p={[0, 0, -2.3]} h={4.4} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0 }} />
  <Person p={[-2.85, 0, -1.7]} h={4.2} look={resident} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: 0.5 }} />
  <Person p={[2.85, 0, -1.7]} h={4.2} look={reporter} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, lookX: -0.5 }} />
  {t < 24.4 ? <B k={pop(t, 21.9)} frame="#ffd36a" lines={[{ t: "HERE'S THE SHOCK", s: 92, c: "#ffd36a" }, { t: "LIMITED DAMAGE", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 24.4 ? <B k={pop(t, 24.5)} frame="#2fd46a" lines={[{ t: "NOBODY", s: 122, c: "#8ae8a8" }, { t: "WAS INJURED", s: 104, c: "#f5f7fa" }]} /> : null}
</>);

/* S6 26.48-31.97 Farasan power plant */
const K6: Key[] = [{ t: 26.48, pos: [0, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 31.97, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K6} impacts={[[26.7, 0.1], [29.4, 0.12]]} /><Lights warm="#ffd8e8" />
  <Floor kind="tile" a="#2a3a4e" b="#1e2c3c" unit={2.6} w={58} d={48} />
  <Plant2 />
  {t >= 29.4 ? <><Glow p={[0.4, 7.6, -8.2]} r={1.6} color="#ff7a2a" o={0.85} /><Smoke t={t} x={0.4} /></> : <Drone p={[lerp(7.0, 1.2, seg(t, 26.48, 29.4)), 8.0, -7.0]} />}
  <Person p={[-2.85, 0, -1.7]} h={4.4} look={resident} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.6, sweat: 0.9, lookX: 0.5 }} />
  <Person p={[2.85, 0, -1.7]} h={4.2} look={official} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5, sweat: 0.7, lookX: -0.5 }} />
  {t < 29.3 ? <B k={pop(t, 26.7)} frame="#8ae8ff" lines={[{ t: "THAT NIGHT:", s: 104, c: "#8ae8ff" }, { t: "FARASAN ISLAND", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 29.3 ? <B k={pop(t, 29.4)} frame="#e5233a" lines={[{ t: "POWER PLANT HIT", s: 92, c: "#ff9a8a" }, { t: "NO INJURIES AGAIN", s: 80, c: "#f5f7fa" }]} /> : null}
</>);

/* S7 31.97-36.71 retaliation + fifth high-rise */
const K7: Key[] = [{ t: 31.97, pos: [0, 4.4, 11.1], look: [0, 4.4, -6], fov: 60 }, { t: 36.71, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K7} impacts={[[32.2, 0.09], [34.2, 0.12]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#3e2c28" b="#2e201c" unit={2.6} w={58} d={48} />
  {[-8.8, -4.4, 0, 4.4, 8.8].map((x, i) => <Building key={x} p={[x, 0, -11.5]} s={[3.6, 6.5 + (i % 3) * 1.6, 3]} color={i === 2 ? "#52769c" : "#2c3a56"} seed={i + 2} />)}
  <Person p={[0, 0, -2.3]} h={4.4} look={reporter} f={f} pose={{ mood: "worry", arms: "point", armK: 0.95, armR: [0.95, 0.55], lookX: 0 }} />
  <Person p={[-2.85, 0, -1.7]} h={4.2} look={resident} f={f} pose={{ mood: "shock", arms: "chest", nerv: 0.6, sweat: 0.8, lookX: 0.5 }} />
  <Person p={[2.85, 0, -1.7]} h={4.2} look={official} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
  {t < 34.1 ? <B k={pop(t, 32.2)} frame="#ffb84a" lines={[{ t: "HOUTHIS CALL IT", s: 92, c: "#ffb84a" }, { t: "RETALIATION", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 34.1 ? <B k={pop(t, 34.2)} frame="#e5233a" lines={[{ t: "5TH HIGH-RISE HIT", s: 92, c: "#ff9a8a" }, { t: "IN ONE MONTH", s: 104, c: "#f5f7fa" }]} /> : null}
</>);

/* S8 36.71-40.72 warning first, drone next + brand */
const K8: Key[] = [{ t: 36.71, pos: [0, 4.5, 11.5], look: [0, 4.5, -6], fov: 60 }, { t: 40.72, pos: [0, 4.3, 10.1], look: [0, 4.5, -6], fov: 58 }];
const S8 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K8} impacts={[[36.9, 0.1], [38.6, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#3a2e3e" b="#2c2230" unit={2.6} w={60} d={52} />
  <Box p={[0, 5.8, -11]} s={[27, 11.6, 0.4]} color="#1a1226" line={0} />
  <City /><Tower hit={0.3} />
  <StreetLamp p={[-8.6, 0, -3.6]} /><StreetLamp p={[8.6, 0, -3.6]} />
  <Plant p={[-6.8, 0, -2.6]} /><Plant p={[6.8, 0, -2.6]} />
  <Person p={[-2.85, 0, -1.9]} h={4.2} look={resident} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: 0.5 }} />
  <Person p={[2.85, 0, -1.9]} h={4.2} look={reporter} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: -0.5 }} />
  {t < 38.5 ? <B k={pop(t, 36.9)} frame="#ffd36a" lines={[{ t: "THE WARNING", s: 112, c: "#ffd36a" }, { t: "CAME FIRST", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 38.5 && t < 39.4 ? <B k={pop(t, 38.6)} frame="#e5233a" lines={[{ t: "THE DRONE", s: 112, c: "#ff9a8a" }, { t: "CAME NEXT", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 39.4 ? <group position={[0, 7.7, -5.2]} scale={[pop(t, 39.5), pop(t, 39.5), 1]}><Sign p={[0, 0, 0]} s={[12.6, 2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 2.96, 7.88, 15.61, 21.8, 26.48, 31.97, 36.71, 40.72];
export const FbV64: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#241826">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#2c1a20" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#241a2e">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#14203a" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0e2e22">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#16283c" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#2e1e18">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#1e1426" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 2.96 ? "rgba(255,90,90,.06)" : t < 7.88 ? "rgba(255,140,90,.06)" : t < 15.61 ? "rgba(255,180,110,.06)" : t < 21.8 ? "rgba(120,190,255,.05)" : t < 26.48 ? "rgba(140,255,180,.05)" : t < 31.97 ? "rgba(255,150,200,.05)" : t < 36.71 ? "rgba(255,180,110,.06)" : "rgba(255,150,130,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
