// FB REEL #68 — "22 Years Old. A 3-Metre White Shark."
// FB 00:00 slot (9 Dec), batch 8 Dec 2026. Phillip Davies, 22, killed
// 6 Dec 2026 morning at unpatrolled Handkerchief Beach near Narooma NSW;
// emergency services ~7:40am; remains + part of surfboard found; NSW shark
// scientists: white shark 2.8-3.2m from bite marks; first recorded serious
// attack in Narooma area; first fatal Far South Coast since 2014.
// Verified 8 Dec 2026 (AAP, People, The Times, Fox News). Respectful:
// no attack depiction, no remains. Hook-first, payoff (bite marks) middle.
// 9:16 720x1280 30fps, 1194 frames (39.71 s voiceover). Production only.
// CUTS = [0, 3.52, 9.74, 14.94, 18.59, 25.65, 34.19, 39.71].
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const surfer: Look = { skin: "#e8b98d", body: "#14666e", outfit: "shirt", shirt: "#1a9aaa", hair: "short", hairColor: "#3a2a1c", shoe: "#0c0c12" };
const local: Look = { skin: "#d9a06a", body: "#2e6a8c", outfit: "shirt", shirt: "#4aa8d8", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const official: Look = { skin: "#e8b98d", body: "#2a2a3a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };
const rescuer: Look = { skin: "#c98f5f", body: "#c1272d", outfit: "shirt", shirt: "#e5233a", hair: "short", hairColor: "#14141e", shoe: "#0c0c12" };
const scientist: Look = { skin: "#e8b98d", body: "#e8ecf2", outfit: "shirt", shirt: "#f5f7fa", hair: "bob", hairColor: "#5a4632", shoe: "#0c0c12" };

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

const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#0a2233", frame = "#ffd36a" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ k, frame, lines, y = 11.15 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#0a2233" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));

const Ocean = ({ t, fin = true }: { t: number; fin?: boolean }) => (<>
  <Box p={[0, 3.4, -11.5]} s={[34, 6.8, 0.5]} color="#146a8c" line={0} />
  <Box p={[0, 1.15, -8.2]} s={[34, 2.3, 5.5]} color="#1a8aaa" line={0} />
  {[0, 1, 2].map((i) => <Box key={i} p={[Math.sin(t * 0.9 + i * 2.1) * 1.6, 2.15 - i * 0.55, -7.4 + i * 1.15]} s={[15 - i * 2.4, 0.22, 0.5]} color="#cfeffb" line={0} />)}
  <Glow p={[-7.6, 8.8, -10.5]} r={2.2} color="#ffd36a" o={0.75} />
  {fin ? <group position={[-4.4 + Math.sin(t * 0.55) * 0.8, 3.25, -8.9]} rotation={[0, 0, -0.42]}><Box p={[0, 0, 0]} s={[0.75, 2.9, 0.3]} color="#42566a" line={1} /></group> : null}
</>);
const Surfboard = ({ p, rot = 0.18, broken = false }: { p: V3; rot?: number; broken?: boolean }) => (
  <group position={p} rotation={[0, 0, rot]}>
    <Box p={[0, broken ? 1.15 : 1.8, 0]} s={[0.95, broken ? 2.3 : 3.6, 0.18]} color="#f2f5f7" line={1} />
    <Box p={[0, broken ? 1.15 : 1.8, 0.13]} s={[0.26, broken ? 2.1 : 3.3, 0.08]} color="#1a9aaa" line={0} />
    {broken ? <Box p={[0.24, 2.18, 0.16]} s={[0.55, 0.42, 0.08]} color="#0a2233" line={0} /> : null}
  </group>
);
const Tower = ({ x = 5.4 }: { x?: number }) => (<group position={[x, 0, -4.6]}>
  <Box p={[-1.05, 1.8, 0]} s={[0.28, 3.6, 0.28]} color="#8a6a4a" line={1} />
  <Box p={[1.05, 1.8, 0]} s={[0.28, 3.6, 0.28]} color="#8a6a4a" line={1} />
  <Box p={[0, 4.15, 0]} s={[3.1, 1.7, 2.2]} color="#f2e2c4" line={1} />
  <Box p={[0, 5.25, 0]} s={[3.6, 0.42, 2.6]} color="#b03a2e" line={1} />
  <Box p={[0, 4.25, 1.14]} s={[1.9, 1.0, 0.12]} color="#20303e" line={1} />
</group>);

/* S1 0-3.52 hook */
const K1: Key[] = [{ t: 0, pos: [0, 4.4, 11.9], look: [0, 4.6, -6], fov: 60 }, { t: 3.52, pos: [0, 4.2, 10.5], look: [0, 4.6, -6], fov: 58 }];
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.3, 0.12]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#e8cf9a" b="#dbc084" unit={5.2} w={56} d={46} />
  <Ocean t={t} />
  <Person p={[-2.55, 0, -1.7]} h={5.0} look={surfer} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.35, lookX: 0.5 }} />
  <Person p={[2.55, 0, -1.7]} h={4.8} look={local} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.55, sweat: 0.7, lookX: -0.5 }} />
  <Surfboard p={[-1.25, 0, -1.45]} />
  <B k={pop(t, 0.1)} frame="#e5233a" lines={[{ t: "22 YEARS OLD.", s: 104, c: "#ffd36a" }, { t: "A 3-METRE", s: 92, c: "#f5f7fa" }, { t: "WHITE SHARK.", s: 92, c: "#ff9a8a" }]} />
</>);

/* S2 3.52-9.74 Phillip, Sunday, Handkerchief, unpatrolled, Narooma NSW */
const K2: Key[] = [{ t: 3.52, pos: [-1.2, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 9.74, pos: [-0.4, 4.2, 9.9], look: [0, 4.4, -6], fov: 58 }];
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K2} impacts={[[3.7, 0.09], [5.9, 0.09], [8.3, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#e8cf9a" b="#dbc084" unit={5.2} w={58} d={48} />
  <Ocean t={t} fin={false} /><Tower />
  <Plant p={[-6.8, 0, -2.6]} />
  <Person p={[-2.55, 0, -1.7]} h={5.0} look={surfer} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5 }} />
  <Person p={[2.55, 0, -1.7]} h={4.8} look={local} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, lookX: -0.5 }} />
  <Surfboard p={[-1.25, 0, -1.45]} />
  {t < 5.65 ? <B k={pop(t, 3.7)} frame="#ffd36a" lines={[{ t: "PHILLIP DAVIES", s: 92, c: "#ffd36a" }, { t: "SUNDAY MORNING", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 5.65 && t < 8.05 ? <B k={pop(t, 5.65)} frame="#8ae8ff" lines={[{ t: "HANDKERCHIEF BEACH", s: 70, c: "#8ae8ff" }, { t: "UNPATROLLED", s: 100, c: "#f5f7fa" }]} /> : null}
  {t >= 8.05 ? <B k={pop(t, 8.05)} frame="#ffd36a" lines={[{ t: "NEAR NAROOMA", s: 92, c: "#ffd36a" }, { t: "NEW SOUTH WALES", s: 80, c: "#f5f7fa" }]} /> : null}
</>);

/* S3 9.74-14.94 7:40 emergency, did not resurface */
const K3: Key[] = [{ t: 9.74, pos: [0, 4.4, 11.1], look: [0, 4.4, -6], fov: 60 }, { t: 14.94, pos: [0, 4.2, 10.0], look: [0, 4.4, -6], fov: 58 }];
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[9.9, 0.1], [12.7, 0.09], [14.0, 0.1]]} /><Lights warm="#ffd8c4" />
  <Floor kind="tile" a="#dcc090" b="#cbb078" unit={5.2} w={58} d={48} />
  <Ocean t={t} />
  <Person p={[-2.55, 0, -1.7]} h={5.0} look={rescuer} f={f} pose={{ mood: "shock", arms: "point", armK: 0.92, armR: [0.92, 0.5], nerv: 0.45, lookX: 0.5 }} />
  <Person p={[2.55, 0, -1.7]} h={4.8} look={local} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.6, sweat: 0.85, lookX: -0.5 }} />
  {t < 12.45 ? <B k={pop(t, 9.9)} frame="#e5233a" lines={[{ t: "7:40 AM", s: 124, c: "#ff9a8a" }, { t: "EMERGENCY CALL", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 12.45 ? <B k={pop(t, 12.45)} frame="#ffd36a" lines={[{ t: "HE DID NOT", s: 100, c: "#ffd36a" }, { t: "RESURFACE", s: 112, c: "#f5f7fa" }]} /> : null}
</>);

/* S4 14.94-18.59 search, board found */
const K4: Key[] = [{ t: 14.94, pos: [0, 4.4, 11.1], look: [0, 4.4, -6], fov: 60 }, { t: 18.59, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[15.1, 0.09], [17.0, 0.1]]} /><Lights warm="#cfe8ff" />
  <Floor kind="tile" a="#d8c498" b="#c8b284" unit={5.2} w={58} d={48} />
  <Ocean t={t} fin={false} />
  <Person p={[-2.55, 0, -1.7]} h={5.0} look={rescuer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.45], nerv: 0.4, lookX: 0.5 }} />
  <Person p={[2.55, 0, -1.7]} h={4.8} look={official} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: -0.5 }} />
  <Surfboard p={[0.2, 0, -2.0]} rot={-0.32} broken />
  {t < 16.75 ? <B k={pop(t, 15.1)} frame="#8ae8ff" lines={[{ t: "A SEARCH", s: 104, c: "#8ae8ff" }, { t: "FOLLOWED", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 16.75 ? <B k={pop(t, 16.75)} frame="#ffd36a" lines={[{ t: "HIS SURFBOARD", s: 92, c: "#ffd36a" }, { t: "WAS FOUND", s: 104, c: "#f5f7fa" }]} /> : null}
</>);

/* S5 18.59-25.65 payoff: bite marks 2.8-3.2m white shark */
const K5: Key[] = [{ t: 18.59, pos: [0, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 25.65, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K5} impacts={[[18.8, 0.1], [21.1, 0.11], [23.1, 0.11]]} /><Lights warm="#e8f4ff" />
  <Floor kind="tile" a="#c8d4dc" b="#b4c2cc" unit={5.2} w={58} d={48} />
  <Box p={[0, 5.2, -11]} s={[30, 10.4, 0.5]} color="#20384c" line={0} />
  <Glow p={[0, 7.4, -9.5]} r={3.6} color="#8ae8ff" o={0.35} />
  <Person p={[-2.55, 0, -1.7]} h={5.0} look={scientist} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.94, armR: [0.94, 0.5], lookX: 0.5 }} />
  <Person p={[2.55, 0, -1.7]} h={4.8} look={official} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.35, lookX: -0.5 }} />
  <Surfboard p={[0.1, 0, -2.1]} rot={-0.22} broken />
  {t < 20.85 ? <B k={pop(t, 18.8)} frame="#8ae8ff" lines={[{ t: "SCIENTISTS READ", s: 84, c: "#8ae8ff" }, { t: "THE BOARD", s: 108, c: "#f5f7fa" }]} /> : null}
  {t >= 20.85 && t < 22.85 ? <B k={pop(t, 20.85)} frame="#e5233a" lines={[{ t: "BITE MARKS", s: 116, c: "#ff9a8a" }, { t: "TOLD THE STORY", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 22.85 ? <B k={pop(t, 22.85)} frame="#ffd36a" lines={[{ t: "WHITE SHARK", s: 104, c: "#ffd36a" }, { t: "2.8 - 3.2 METRES", s: 84, c: "#f5f7fa" }]} /> : null}
</>);

/* S6 25.65-34.19 first serious Narooma, first fatal since 2014 */
const K6: Key[] = [{ t: 25.65, pos: [0, 4.4, 11.3], look: [0, 4.4, -6], fov: 60 }, { t: 34.19, pos: [0, 4.2, 9.8], look: [0, 4.4, -6], fov: 58 }];
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K6} impacts={[[25.9, 0.1], [29.7, 0.1], [32.1, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#e0c898" b="#d0b480" unit={5.2} w={58} d={48} />
  <Ocean t={t} />
  <Person p={[0, 0, -2.3]} h={5.0} look={official} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: 0 }} />
  <Person p={[-2.55, 0, -1.7]} h={4.8} look={local} f={f} pose={{ mood: "shock", arms: "chest", nerv: 0.5, sweat: 0.7, lookX: 0.5 }} />
  <Person p={[2.55, 0, -1.7]} h={4.8} look={rescuer} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, lookX: -0.5 }} />
  {t < 29.45 ? <B k={pop(t, 25.9)} frame="#ffd36a" lines={[{ t: "FIRST SERIOUS", s: 96, c: "#ffd36a" }, { t: "ATTACK RECORDED", s: 80, c: "#f5f7fa" }]} /> : null}
  {t >= 29.45 && t < 31.85 ? <B k={pop(t, 29.45)} frame="#8ae8ff" lines={[{ t: "IN THE NAROOMA", s: 84, c: "#8ae8ff" }, { t: "AREA", s: 120, c: "#f5f7fa" }]} /> : null}
  {t >= 31.85 ? <B k={pop(t, 31.85)} frame="#e5233a" lines={[{ t: "FIRST FATAL HERE", s: 84, c: "#ff9a8a" }, { t: "SINCE 2014", s: 112, c: "#f5f7fa" }]} /> : null}
</>);

/* S7 34.19-39.71 no lifeguards, young local, brand */
const K7: Key[] = [{ t: 34.19, pos: [0, 4.5, 11.5], look: [0, 4.5, -6], fov: 60 }, { t: 39.71, pos: [0, 4.3, 10.1], look: [0, 4.5, -6], fov: 58 }];
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K7} impacts={[[34.4, 0.1], [36.0, 0.09]]} /><Lights warm="#ffe0c4" />
  <Floor kind="tile" a="#e8cf9a" b="#dbc084" unit={5.2} w={60} d={52} />
  <Ocean t={t} fin={false} /><Tower x={-5.4} />
  <Plant p={[6.8, 0, -2.6]} />
  <Person p={[-2.55, 0, -1.9]} h={4.8} look={local} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.35, lookX: 0.5 }} />
  <Person p={[2.55, 0, -1.9]} h={4.8} look={surfer} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
  <Surfboard p={[1.35, 0, -1.6]} rot={-0.16} />
  {t < 35.75 ? <B k={pop(t, 34.4)} frame="#e5233a" lines={[{ t: "NO LIFEGUARDS", s: 100, c: "#ff9a8a" }, { t: "ON THAT BEACH", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 35.75 && t < 37.95 ? <B k={pop(t, 35.75)} frame="#ffd36a" lines={[{ t: "A YOUNG LOCAL,", s: 88, c: "#ffd36a" }, { t: "DOING WHAT HE LOVED", s: 68, c: "#f5f7fa" }]} /> : null}
  {t >= 38.05 ? <group position={[0, 7.35, -5.2]} scale={[pop(t, 38.2), pop(t, 38.2), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.0]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 3.52, 9.74, 14.94, 18.59, 25.65, 34.19, 39.71];
export const FbV68: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#8fd0e8">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#a8dcf0" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#f0c8a8">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#b8d8e8">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#162c3e" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#f0d8a8">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#f8dcc0" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 3.52 ? "rgba(255,90,90,.06)" : t < 9.74 ? "rgba(255,210,140,.06)" : t < 14.94 ? "rgba(255,150,110,.06)" : t < 18.59 ? "rgba(120,190,255,.05)" : t < 25.65 ? "rgba(140,220,255,.05)" : t < 34.19 ? "rgba(255,200,120,.05)" : "rgba(255,180,140,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
