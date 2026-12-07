// FB REEL #57 — "Hackers Used AI to Rob DoorDash"
// FB 02:00 slot, premake 7 Dec 2026. Story: DoorDash disclosed 3 Dec that
// attackers used "automated AI tools" to exploit a vulnerability and access
// user data (names, emails, phone numbers, delivery addresses) probing
// 22 Oct - 25 Nov 2026; users in US, Canada, Australia, New Zealand; victim
// count NOT disclosed; no passwords/payment cards/full bank info; patched,
// law enforcement informed; 2019 breach hit ~4.9 million.
// Verified 7 Dec 2026 (WSJ; BleepingComputer; Cybersecurity Dive; The
// Register; SecurityWeek; Reuters via Straits Times) — >=2 independent
// sources, gate passed. Hook-first, payoff (count undisclosed) middle.
// 9:16 720x1280 30fps, 1323 frames (44.03 s voiceover). Production only.
// CUTS = [0, 3.01, 9.68, 17.15, 21.13, 27.70, 32.13, 36.92, 44.03].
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

const hacker: Look = { skin: "#c98f5f", body: "#1c1c28", outfit: "hoodie", shirt: "#2a2a3e", hair: "short", hairColor: "#0c0c12", shoe: "#0c0c12" };
const courier: Look = { skin: "#e8b98d", body: "#c1272d", outfit: "shirt", shirt: "#e5233a", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const customer: Look = { skin: "#d9a06a", body: "#2e6a8c", outfit: "shirt", shirt: "#4aa8d8", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const official: Look = { skin: "#e8b98d", body: "#2a2a3a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };
const scammer: Look = { skin: "#c98f5f", body: "#3a2a4e", outfit: "leather", shirt: "#5e3a7a", hair: "short", hairColor: "#0c0c12", shoe: "#0c0c12" };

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
const B = ({ k, frame, lines, y = 11.9 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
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
const House = ({ x = 0, z = -8.8 }: { x?: number; z?: number }) => (<group position={[x, 0, z]}>
  <Box p={[0, 2.4, 0]} s={[7.6, 4.8, 2.2]} color="#f2e2c4" line={1} />
  <group position={[0, 5.6, 0]} rotation={[0, 0, 0.62]}><Box p={[-2.15, 0, 0]} s={[5.4, 0.5, 2.9]} color="#b03a2e" line={1} /></group>
  <group position={[0, 5.6, 0]} rotation={[0, 0, -0.62]}><Box p={[2.15, 0, 0]} s={[5.4, 0.5, 2.9]} color="#b03a2e" line={1} /></group>
  <Box p={[0, 1.7, 1.16]} s={[1.7, 3.4, 0.14]} color="#6e4a2e" line={1} />
  <Box p={[-2.6, 3.0, 1.16]} s={[1.6, 1.6, 0.14]} color="#ffe9a8" line={1} />
  <Box p={[2.6, 3.0, 1.16]} s={[1.6, 1.6, 0.14]} color="#ffe9a8" line={1} />
</group>);
const Bag = ({ p }: { p: V3 }) => (<group position={p}>
  <Box p={[0, 0.95, 0]} s={[1.9, 1.9, 1.5]} color="#e5233a" line={1} />
  <Box p={[0, 2.15, 0]} s={[1.5, 0.5, 1.2]} color="#b01a2c" line={1} />
  <Box p={[0, 1.0, 0.82]} s={[1.1, 0.9, 0.1]} color="#f5f7fa" line={0} />
</group>);
const City = () => (<>
  <Building p={[-9.4, 0, -12]} s={[4.2, 7.5, 3]} color="#22304e" seed={3} />
  <Building p={[9.4, 0, -12]} s={[4.2, 8.5, 3]} color="#1d2a42" seed={7} />
  <Building p={[0, 0, -14]} s={[6.5, 9.5, 3.5]} color="#26365a" seed={5} />
</>);

/* S1 0-3.01 hook */
const K1: Key[] = [{ t: 0, pos: [0, 4.4, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: 3.01, pos: [0, 4.2, 12.4], look: [0, 4.6, -6], fov: 58 }];
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.3, 0.12]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#3a2a3e" b="#2c2030" unit={2.6} w={56} d={46} />
  <City /><House />
  <Person p={[-4.2, 0, -3.0]} h={4.1} look={hacker} f={f} pose={{ mood: "grin", arms: "point", armK: 0.95, armR: [0.95, 0.5], lookX: 0.5 }} />
  <Person p={[4.2, 0, -3.0]} h={3.9} look={courier} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
  <Bag p={[0, 0, -2.4]} />
  <B k={pop(t, 0.1)} frame="#e5233a" lines={[{ t: "AI HACKED", s: 128, c: "#ff9a8a" }, { t: "DOORDASH", s: 128, c: "#f5f7fa" }]} />
</>);

/* S2 3.01-9.68 automated AI tools, Oct22-Nov25 */
const K2: Key[] = [{ t: 3.01, pos: [-1.2, 4.4, 13.2], look: [0, 4.4, -6], fov: 60 }, { t: 9.68, pos: [-0.4, 4.2, 11.8], look: [0, 4.4, -6], fov: 58 }];
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K2} impacts={[[3.2, 0.09], [6.6, 0.1]]} /><Lights warm="#cfe8ff" />
  <Floor kind="tile" a="#1e2c42" b="#162234" unit={2.6} w={58} d={48} />
  <Servers />
  <Person p={[-4.2, 0, -2.8]} h={4.1} look={hacker} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [0.9, 0.6], lookX: 0.5 }} />
  <Person p={[4.2, 0, -2.8]} h={3.9} look={courier} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
  <Bag p={[0, 0, -2.2]} />
  {t < 6.5 ? <B k={pop(t, 3.2)} frame="#8ae8ff" lines={[{ t: "AUTOMATED AI", s: 104, c: "#8ae8ff" }, { t: "TOOLS BROKE IN", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 6.5 ? <B k={pop(t, 6.6)} frame="#e5233a" lines={[{ t: "OCT 22 - NOV 25", s: 96, c: "#ff9a8a" }, { t: "PROBING FOR WEAKNESSES", s: 60, c: "#f5f7fa" }]} /> : null}
</>);

/* S3 9.68-17.15 data + 4 countries */
const K3: Key[] = [{ t: 9.68, pos: [0, 4.4, 13.0], look: [0, 4.4, -6], fov: 60 }, { t: 17.15, pos: [0, 4.2, 11.9], look: [0, 4.4, -6], fov: 58 }];
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[9.9, 0.09], [12.6, 0.09], [15.0, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#4a3428" b="#38281e" unit={2.6} w={58} d={48} />
  <City /><House />
  <Person p={[-4.2, 0, -2.8]} h={3.9} look={customer} f={f} pose={{ mood: "shock", arms: "chest", nerv: 0.6, sweat: 0.8, lookX: 0.5 }} />
  <Person p={[4.2, 0, -2.8]} h={3.9} look={courier} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.5, sweat: 0.7, lookX: -0.5 }} />
  <Bag p={[0, 0, -2.2]} />
  {t < 12.5 ? <B k={pop(t, 9.9)} frame="#ffb84a" lines={[{ t: "NAMES + EMAILS", s: 92, c: "#ffb84a" }, { t: "STOLEN", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 12.5 && t < 14.9 ? <B k={pop(t, 12.6)} frame="#ffb84a" lines={[{ t: "PHONES + HOME", s: 92, c: "#ffb84a" }, { t: "ADDRESSES", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 14.9 ? <B k={pop(t, 15.0)} frame="#e5233a" lines={[{ t: "4 COUNTRIES", s: 112, c: "#ff9a8a" }, { t: "US - CANADA - AU - NZ", s: 72, c: "#f5f7fa" }]} /> : null}
</>);

/* S4 17.15-21.13 payoff: how many? won't say */
const K4: Key[] = [{ t: 17.15, pos: [0, 4.4, 13.0], look: [0, 4.4, -6], fov: 60 }, { t: 21.13, pos: [0, 4.2, 11.7], look: [0, 4.4, -6], fov: 58 }];
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[17.3, 0.1], [19.2, 0.12]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#2a3a6e" b="#202c54" unit={2.6} w={58} d={48} />
  <City /><Servers />
  <Person p={[0, 0, -3.4]} h={4.1} look={official} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: 0 }} />
  <Person p={[-4.2, 0, -2.8]} h={3.9} look={customer} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.6, sweat: 0.8, lookX: 0.5 }} />
  <Person p={[4.2, 0, -2.8]} h={3.9} look={courier} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.6, sweat: 0.8, lookX: -0.5 }} />
  {t < 19.1 ? <B k={pop(t, 17.3)} frame="#ffd36a" lines={[{ t: "HOW MANY", s: 112, c: "#ffd36a" }, { t: "PEOPLE HIT?", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 19.1 ? <B k={pop(t, 19.2)} frame="#e5233a" lines={[{ t: "DOORDASH", s: 104, c: "#ff9a8a" }, { t: "WON'T SAY", s: 118, c: "#f5f7fa" }]} /> : null}
</>);

/* S5 21.13-27.70 no passwords/cards/bank */
const K5: Key[] = [{ t: 21.13, pos: [0, 4.4, 13.2], look: [0, 4.4, -6], fov: 60 }, { t: 27.7, pos: [0, 4.2, 11.7], look: [0, 4.4, -6], fov: 58 }];
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K5} impacts={[[21.3, 0.09], [24.4, 0.09]]} /><Lights warm="#d8ffd8" />
  <Floor kind="tile" a="#1e4a38" b="#16382a" unit={2.6} w={58} d={48} />
  <City /><Glow p={[0, 6.5, -9]} r={4.0} color="#2fd46a" o={0.32} />
  <Person p={[0, 0, -3.4]} h={4.1} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0 }} />
  <Person p={[-4.2, 0, -2.8]} h={3.9} look={customer} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: 0.5 }} />
  <Person p={[4.2, 0, -2.8]} h={3.9} look={courier} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, lookX: -0.5 }} />
  {t < 24.3 ? <B k={pop(t, 21.3)} frame="#2fd46a" lines={[{ t: "NO PASSWORDS", s: 96, c: "#8ae8a8" }, { t: "NO CARDS TAKEN", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 24.3 ? <B k={pop(t, 24.4)} frame="#2fd46a" lines={[{ t: "NO BANK DATA", s: 96, c: "#8ae8a8" }, { t: "NO HARM SEEN YET", s: 80, c: "#f5f7fa" }]} /> : null}
</>);

/* S6 27.70-32.13 phishing */
const K6: Key[] = [{ t: 27.7, pos: [0, 4.4, 13.2], look: [0, 4.4, -6], fov: 60 }, { t: 32.13, pos: [0, 4.2, 11.7], look: [0, 4.4, -6], fov: 58 }];
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K6} impacts={[[27.9, 0.1], [30.2, 0.1]]} /><Lights warm="#ffd8e8" />
  <Floor kind="tile" a="#46284a" b="#341e38" unit={2.6} w={58} d={48} />
  <City /><House />
  <Box p={[0, 2.6, -5.4]} s={[1.7, 3.4, 0.35]} color="#14141e" line={1} />
  <Box p={[0, 2.6, -5.18]} s={[1.35, 2.9, 0.1]} color="#ffe9a8" line={0} />
  <Glow p={[0, 2.6, -4.9]} r={1.5} color="#ffb84a" o={0.45} />
  <Person p={[-4.2, 0, -2.8]} h={4.1} look={scammer} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[4.2, 0, -2.8]} h={3.9} look={customer} f={f} pose={{ mood: "shock", arms: "chest", nerv: 0.6, sweat: 0.9, lookX: -0.5 }} />
  {t < 30.1 ? <B k={pop(t, 27.9)} frame="#ff5a9a" lines={[{ t: "PHISHING TRAP", s: 104, c: "#ff9ac4" }, { t: "NOW LOOKS REAL", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 30.1 ? <B k={pop(t, 30.2)} frame="#e5233a" lines={[{ t: "THEY KNOW YOUR", s: 84, c: "#ff9a8a" }, { t: "REAL ADDRESS", s: 104, c: "#f5f7fa" }]} /> : null}
</>);

/* S7 32.13-36.92 patched, police, AI hunts flaws */
const K7: Key[] = [{ t: 32.13, pos: [0, 4.4, 13.0], look: [0, 4.4, -6], fov: 60 }, { t: 36.92, pos: [0, 4.2, 11.7], look: [0, 4.4, -6], fov: 58 }];
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K7} impacts={[[32.3, 0.09], [34.8, 0.1]]} /><Lights warm="#cfe8ff" />
  <Floor kind="tile" a="#243a5e" b="#1a2c48" unit={2.6} w={58} d={48} />
  <Servers /><Glow p={[0, 7.5, -8]} r={3.4} color="#8ae8ff" o={0.35} />
  <Person p={[0, 0, -3.4]} h={4.1} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.95, armR: [0.95, 0.5], lookX: 0 }} />
  <Person p={[-4.2, 0, -2.8]} h={3.9} look={courier} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, lookX: 0.5 }} />
  <Person p={[4.2, 0, -2.8]} h={3.9} look={customer} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: -0.5 }} />
  {t < 34.7 ? <B k={pop(t, 32.3)} frame="#8ae8ff" lines={[{ t: "HOLE PATCHED", s: 104, c: "#8ae8ff" }, { t: "POLICE CALLED IN", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 34.7 ? <B k={pop(t, 34.8)} frame="#2fd46a" lines={[{ t: "NOW AI HUNTS", s: 96, c: "#8ae8a8" }, { t: "THE FLAWS FIRST", s: 92, c: "#f5f7fa" }]} /> : null}
</>);

/* S8 36.92-44.03 2019 4.9M + closing + brand */
const K8: Key[] = [{ t: 36.92, pos: [0, 4.5, 13.4], look: [0, 4.5, -6], fov: 60 }, { t: 44.03, pos: [0, 4.3, 12.0], look: [0, 4.5, -6], fov: 58 }];
const S8 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K8} impacts={[[37.1, 0.1], [40.9, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#3a2a3e" b="#2c2030" unit={2.6} w={60} d={52} />
  <Box p={[0, 5.8, -11]} s={[27, 11.6, 0.4]} color="#1a1226" line={0} />
  <City /><House />
  <StreetLamp p={[-8.6, 0, -3.6]} /><StreetLamp p={[8.6, 0, -3.6]} />
  <Plant p={[-6.8, 0, -2.6]} /><Plant p={[6.8, 0, -2.6]} />
  <Person p={[-4.2, 0, -3.2]} h={3.9} look={customer} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: 0.5 }} />
  <Person p={[4.2, 0, -3.2]} h={3.9} look={courier} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: -0.5 }} />
  <Bag p={[0, 0, -2.6]} />
  {t < 40.8 ? <B k={pop(t, 37.1)} frame="#ffb84a" lines={[{ t: "2019: 4.9 MILLION", s: 88, c: "#ffb84a" }, { t: "HIT BEFORE", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 40.8 && t < 42.7 ? <B k={pop(t, 40.9)} frame="#e5233a" lines={[{ t: "YOUR DINNER APP", s: 88, c: "#ff9a8a" }, { t: "KNOWS WHERE YOU LIVE", s: 68, c: "#f5f7fa" }]} /> : null}
  {t >= 42.7 ? <group position={[0, 8.4, -5.2]} scale={[pop(t, 42.85), pop(t, 42.85), 1]}><Sign p={[0, 0, 0]} s={[12.2, 1.6]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 3.01, 9.68, 17.15, 21.13, 27.7, 32.13, 36.92, 44.03];
export const FbV57: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#241826">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101c2e" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#2c1e16">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#16224a" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0e2e22">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#2e1830" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#14263e">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#1e1426" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 3.01 ? "rgba(255,90,90,.06)" : t < 9.68 ? "rgba(120,190,255,.05)" : t < 17.15 ? "rgba(255,180,110,.06)" : t < 21.13 ? "rgba(255,210,110,.06)" : t < 27.7 ? "rgba(140,255,180,.05)" : t < 32.13 ? "rgba(255,150,200,.05)" : t < 36.92 ? "rgba(120,190,255,.05)" : "rgba(255,150,130,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
