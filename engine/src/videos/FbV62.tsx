// FB REEL #62 — "19 Years. Netanyahu Is Losing Power."
// FB 12:00 slot, batch 8 Dec 2026. Eisenkot told President Herzog 6 Dec he
// formed a government; bloc ~47/120 Knesset seats vs Netanyahu ~53; Arab
// parties 19 seats could support/abstain; confidence vote within 7 days by
// ~14 Dec; Netanyahu caretaker PM, in office since Dec 2022, 19 years total
// since 1996; NOT already ousted. Verified: Reuters, Le Monde, CNN.
// Hook-first, payoff (47 of 120) middle. 1329 frames (44.23 s). Prod only.
// CUTS = [0, 4.36, 10.61, 17.19, 25.71, 31.69, 35.87, 44.23].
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

const netanyahu: Look = { skin: "#e8b98d", body: "#23233a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#c8c9d2", shoe: "#0c0c12" };
const eisenkot: Look = { skin: "#d9a06a", body: "#3a4a2e", outfit: "shirt", shirt: "#5a6e42", hair: "grey", hairColor: "#9a9ba6", shoe: "#0c0c12" };
const president: Look = { skin: "#e8b98d", body: "#1e2c4e", outfit: "suit", shirt: "#eaf0fa", hair: "grey", hairColor: "#d8d9e2", shoe: "#0c0c12" };
const voter: Look = { skin: "#c98f5f", body: "#2e6a8c", outfit: "shirt", shirt: "#4aa8d8", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const rep: Look = { skin: "#b97e4e", body: "#4e2e5a", outfit: "suit", shirt: "#f2e8fa", hair: "short", hairColor: "#14141c", shoe: "#0c0c12" };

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

const Parliament = () => (<>
  <Box p={[0, 6.2, -11.5]} s={[26, 12.4, 0.4]} color="#1c2c50" line={0} />
  {[-9.5, -6.4, -3.2, 3.2, 6.4, 9.5].map((x) => (<group key={x}>
    <Box p={[x, 3.5, -9.6]} s={[1.15, 7.0, 1.15]} color="#e8ddc2" line={1} />
    <Box p={[x, 7.25, -9.6]} s={[1.6, 0.5, 1.6]} color="#c9a227" line={1} />
    <Box p={[x, 0.25, -9.6]} s={[1.6, 0.5, 1.6]} color="#c9a227" line={1} />
  </group>))}
  <Box p={[0, 7.75, -9.6]} s={[22, 0.55, 1.7]} color="#e8ddc2" line={1} />
  <Box p={[0, 1.05, -6.4]} s={[13, 0.5, 2.6]} color="#7a5a34" line={1} />
  <Box p={[0, 0.55, -5.2]} s={[15, 0.45, 2.2]} color="#8a683e" line={1} />
</>);
const Podium = ({ x = 0, z = -3.4 }: { x?: number; z?: number }) => (<group position={[x, 0, z]}>
  <Box p={[0, 1.55, 0]} s={[2.1, 3.1, 1.3]} color="#5a3d22" line={1} />
  <Box p={[0, 2.9, 0]} s={[2.5, 0.28, 1.6]} color="#c9a227" line={1} />
  <Box p={[0, 1.9, 0.7]} s={[1.15, 1.15, 0.1]} color="#2a4a8c" line={0} />
</group>);
const SeatRows = ({ blue = 0, red = 0, gold = 0 }: { blue?: number; red?: number; gold?: number }) => {
  const cells: { x: number; y: number; c: string }[] = [];
  let n = 0;
  for (let r = 0; r < 4; r++) for (let i = 0; i < 15; i++) {
    const c = n < blue ? "#2a7ad8" : n < blue + red ? "#d83a3a" : n < blue + red + gold ? "#e8b93a" : "#3a4a66";
    cells.push({ x: -7 + i, y: 2.1 + r * 1.15, c }); n++;
  }
  return <>{cells.map((s, i) => <Box key={i} p={[s.x, s.y, -8.2]} s={[0.82, 0.92, 0.5]} color={s.c} line={0} />)}</>;
};
const City = () => (<>
  <Building p={[-9.4, 0, -12]} s={[4.2, 7.5, 3]} color="#22304e" seed={3} />
  <Building p={[9.4, 0, -12]} s={[4.2, 8.5, 3]} color="#1d2a42" seed={7} />
  <Building p={[0, 0, -14]} s={[6.5, 9.5, 3.5]} color="#26365a" seed={5} />
</>);

/* S1 0-4.36 hook: 19 years, lose it in 7 days */
const K1: Key[] = [{ t: 0, pos: [0, 4.4, 11.9], look: [0, 4.6, -6], fov: 60 }, { t: 4.36, pos: [0, 4.2, 10.4], look: [0, 4.6, -6], fov: 58 }];
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.2, 0.12], [2.9, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#2c3550" b="#212940" unit={2.6} w={56} d={46} />
  <Parliament /><Podium />
  <Person p={[0, 0, -2.1]} h={4.5} look={netanyahu} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.6, sweat: 0.9, lookX: 0 }} />
  <Person p={[-2.9, 0, -1.7]} h={4.2} look={voter} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.5, lookX: 0.5 }} />
  <Person p={[2.9, 0, -1.7]} h={4.3} look={eisenkot} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: -0.5 }} />
  {t < 3.2 ? <B k={pop(t, 0.1)} frame="#e8b93a" lines={[{ t: "19 YEARS", s: 140, c: "#ffd36a" }, { t: "NETANYAHU", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 3.2 ? <B k={pop(t, 3.3)} frame="#d83a3a" lines={[{ t: "LOSE IT ALL", s: 112, c: "#ff9a8a" }, { t: "IN 7 DAYS?", s: 112, c: "#f5f7fa" }]} /> : null}
</>);

/* S2 4.36-10.61 Eisenkot told president Dec 6, formed government */
const K2: Key[] = [{ t: 4.36, pos: [-1.2, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 10.61, pos: [-0.4, 4.2, 9.9], look: [0, 4.4, -6], fov: 58 }];
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K2} impacts={[[4.6, 0.09], [8.8, 0.1]]} /><Lights warm="#cfe8ff" />
  <Floor kind="tile" a="#243a5e" b="#1a2c48" unit={2.6} w={58} d={48} />
  <Parliament />
  <Person p={[-2.9, 0, -1.8]} h={4.4} look={eisenkot} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.95, armR: [0.95, 0.5], lookX: 0.5 }} />
  <Person p={[2.9, 0, -1.8]} h={4.4} look={president} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5 }} />
  <Podium x={0} z={-3.6} />
  {t < 8.6 ? <B k={pop(t, 4.6)} frame="#8ae8ff" lines={[{ t: "EISENKOT", s: 116, c: "#8ae8ff" }, { t: "TOLD THE PRESIDENT", s: 72, c: "#f5f7fa" }, { t: "DECEMBER 6", s: 80, c: "#ffd36a" }]} /> : null}
  {t >= 8.6 ? <B k={pop(t, 8.8)} frame="#2fd46a" lines={[{ t: "I HAVE FORMED", s: 96, c: "#8ae8a8" }, { t: "A GOVERNMENT", s: 104, c: "#f5f7fa" }]} /> : null}
</>);

/* S3 10.61-17.19 caretaker PM since Dec 2022 */
const K3: Key[] = [{ t: 10.61, pos: [0, 4.4, 11.1], look: [0, 4.4, -6], fov: 60 }, { t: 17.19, pos: [0, 4.2, 10.0], look: [0, 4.4, -6], fov: 58 }];
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[10.9, 0.09], [15.5, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#4a3a28" b="#382c1e" unit={2.6} w={58} d={48} />
  <Parliament /><Podium />
  <Person p={[0, 0, -2.1]} h={4.5} look={netanyahu} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.55, sweat: 0.8, lookX: 0 }} />
  <Person p={[-2.9, 0, -1.7]} h={4.2} look={voter} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: 0.5 }} />
  <Person p={[2.9, 0, -1.7]} h={4.3} look={eisenkot} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: -0.5 }} />
  {t < 15.3 ? <B k={pop(t, 10.9)} frame="#ffb84a" lines={[{ t: "CARETAKER PM", s: 108, c: "#ffb84a" }, { t: "STILL IN OFFICE", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 15.3 ? <B k={pop(t, 15.5)} frame="#e8b93a" lines={[{ t: "SINCE DEC 2022", s: 104, c: "#ffd36a" }, { t: "THIS TIME", s: 88, c: "#f5f7fa" }]} /> : null}
</>);

/* S4 17.19-25.71 PAYOFF: 47 of 120 vs ~53 */
const K4: Key[] = [{ t: 17.19, pos: [0, 4.5, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: 25.71, pos: [0, 4.3, 10.0], look: [0, 4.5, -6], fov: 58 }];
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[17.4, 0.1], [20.1, 0.13], [22.9, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#2a3a6e" b="#202c54" unit={2.6} w={58} d={48} />
  <Box p={[0, 6.2, -11.5]} s={[26, 12.4, 0.4]} color="#16224a" line={0} />
  <SeatRows blue={24} red={26} gold={10} />
  <Person p={[-2.9, 0, -1.7]} h={4.3} look={eisenkot} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.95, armR: [0.95, 0.6], lookX: 0.5 }} />
  <Person p={[2.9, 0, -1.7]} h={4.4} look={netanyahu} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.6, sweat: 0.9, lookX: -0.5 }} />
  {t < 19.9 ? <B k={pop(t, 17.4)} frame="#ffd36a" lines={[{ t: "HERE IS", s: 104, c: "#ffd36a" }, { t: "THE TWIST", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 19.9 && t < 23.2 ? <B k={pop(t, 20.1)} frame="#2a7ad8" lines={[{ t: "47 OF 120", s: 148, c: "#8ac8ff" }, { t: "KNESSET SEATS", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 23.2 ? <B k={pop(t, 23.4)} frame="#d83a3a" lines={[{ t: "NETANYAHU BLOC", s: 88, c: "#ff9a8a" }, { t: "ABOUT 53", s: 124, c: "#f5f7fa" }]} /> : null}
</>);

/* S5 25.71-31.69 Arab parties 19 seats, support or abstain */
const K5: Key[] = [{ t: 25.71, pos: [0, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 31.69, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K5} impacts={[[26.0, 0.1], [28.6, 0.1]]} /><Lights warm="#ffe0f0" />
  <Floor kind="tile" a="#3e2a4e" b="#2e1e3a" unit={2.6} w={58} d={48} />
  <Box p={[0, 6.2, -11.5]} s={[26, 12.4, 0.4]} color="#241636" line={0} />
  <SeatRows blue={14} red={16} gold={19} />
  <Person p={[0, 0, -2.2]} h={4.4} look={rep} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0 }} />
  <Person p={[-2.9, 0, -1.7]} h={4.3} look={eisenkot} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: 0.5 }} />
  <Person p={[2.9, 0, -1.7]} h={4.4} look={netanyahu} f={f} pose={{ mood: "gulp", arms: "head", nerv: 0.6, sweat: 0.9, lookX: -0.5 }} />
  {t < 28.4 ? <B k={pop(t, 26.0)} frame="#e8b93a" lines={[{ t: "ARAB PARTIES", s: 96, c: "#ffd36a" }, { t: "19 SEATS", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 28.4 ? <B k={pop(t, 28.6)} frame="#ff5a9a" lines={[{ t: "SUPPORT OR ABSTAIN", s: 80, c: "#ff9ac4" }, { t: "COULD TIP IT", s: 104, c: "#f5f7fa" }]} /> : null}
</>);

/* S6 31.69-35.87 confidence vote within 7 days, by ~Dec 14 */
const K6: Key[] = [{ t: 31.69, pos: [0, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 35.87, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K6} impacts={[[32.0, 0.1], [34.4, 0.11]]} /><Lights warm="#cfe8ff" />
  <Floor kind="tile" a="#1e3a4a" b="#162c38" unit={2.6} w={58} d={48} />
  <Parliament />
  <Box p={[0, 2.7, -4.6]} s={[2.2, 2.9, 0.35]} color="#f5f7fa" line={1} />
  <Box p={[0, 3.9, -4.4]} s={[2.2, 0.8, 0.12]} color="#d83a3a" line={0} />
  <Glow p={[0, 2.7, -4.1]} r={1.6} color="#ffb84a" o={0.4} />
  <Person p={[-2.9, 0, -1.7]} h={4.3} look={eisenkot} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.9, 0, -1.7]} h={4.4} look={netanyahu} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.6, sweat: 0.9, lookX: -0.5 }} />
  {t < 34.2 ? <B k={pop(t, 32.0)} frame="#8ae8ff" lines={[{ t: "CONFIDENCE VOTE", s: 88, c: "#8ae8ff" }, { t: "WITHIN 7 DAYS", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 34.2 ? <B k={pop(t, 34.4)} frame="#d83a3a" lines={[{ t: "BY ABOUT", s: 88, c: "#ff9a8a" }, { t: "DECEMBER 14", s: 112, c: "#f5f7fa" }]} /> : null}
</>);

/* S7 35.87-44.23 19 years since 1996, single vote, not out yet, brand */
const K7: Key[] = [{ t: 35.87, pos: [0, 4.5, 11.5], look: [0, 4.5, -6], fov: 60 }, { t: 44.23, pos: [0, 4.3, 10.1], look: [0, 4.5, -6], fov: 58 }];
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K7} impacts={[[36.1, 0.1], [39.6, 0.1], [41.4, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#2c3550" b="#212940" unit={2.6} w={60} d={52} />
  <Box p={[0, 5.8, -11]} s={[27, 11.6, 0.4]} color="#141c34" line={0} />
  <Parliament /><Podium />
  <StreetLamp p={[-8.6, 0, -3.6]} /><StreetLamp p={[8.6, 0, -3.6]} />
  <Plant p={[-6.8, 0, -2.6]} /><Plant p={[6.8, 0, -2.6]} />
  <Person p={[0, 0, -2.1]} h={4.5} look={netanyahu} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5, sweat: 0.8, lookX: 0 }} />
  <Person p={[-2.9, 0, -1.8]} h={4.3} look={eisenkot} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: 0.5 }} />
  <Person p={[2.9, 0, -1.8]} h={4.2} look={voter} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.5, lookX: -0.5 }} />
  {t < 39.4 ? <B k={pop(t, 36.1)} frame="#e8b93a" lines={[{ t: "19 YEARS AT THE TOP", s: 76, c: "#ffd36a" }, { t: "SINCE 1996", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 39.4 && t < 41.2 ? <B k={pop(t, 39.6)} frame="#d83a3a" lines={[{ t: "ONE SINGLE", s: 104, c: "#ff9a8a" }, { t: "VOTE DECIDES", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 41.2 && t < 42.75 ? <B k={pop(t, 41.4)} frame="#ffb84a" lines={[{ t: "HE IS NOT", s: 104, c: "#ffb84a" }, { t: "OUT YET", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 42.75 ? <group position={[0, 8.3, -5.2]} scale={[pop(t, 42.9), pop(t, 42.9), 1]}><Sign p={[0, 0, 0]} s={[11.2, 2.3]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 4.36, 10.61, 17.19, 25.71, 31.69, 35.87, 44.23];
export const FbV62: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1c2440">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#14263e" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#2c2216">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#16224a" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#241636">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#12262e" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#1a2138" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 4.36 ? "rgba(255,210,110,.06)" : t < 10.61 ? "rgba(120,190,255,.05)" : t < 17.19 ? "rgba(255,180,110,.06)" : t < 25.71 ? "rgba(120,180,255,.06)" : t < 31.69 ? "rgba(255,150,200,.05)" : t < 35.87 ? "rgba(120,190,255,.05)" : "rgba(255,210,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
