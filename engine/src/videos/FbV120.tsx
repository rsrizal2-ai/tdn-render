// FB REEL #120 - "99,000 Bitcoin Hit Exchanges"
// FB 12:00 test slot, premake 13 Dec 2026. Long-term holders MOVED
// 99,000 BTC to exchanges Dec 3-5 (biggest 3-day rush since 2011) as
// BTC crashed ~$59k to ~$43k; deposits != sold (trade/collateral/
// hedge); smallest holders buying fastest since FTX 2022; pros
// outside ETFs buying; US spot BTC ETFs -$1.25B in two sessions.
// Framing: moved/deposited, never claim whales sold.
// Hook-first, payoff middle. 9:16 720x1280 30fps, 1254 frames (41.72 s).
// CUTS=[0,5.18,13.03,19.41,28.76,32.06,38.02,41.72]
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

const whale: Look = { skin: "#e8b88a", body: "#1a2340", outfit: "shirt", shirt: "#24304f", hair: "short", hairColor: "#2a2a2a", shoe: "#0c0c12" };
const pro: Look = { skin: "#c98f5f", body: "#26262e", outfit: "shirt", shirt: "#33333d", hair: "short", hairColor: "#3a3a3a", shoe: "#0c0c12" };
const small: Look = { skin: "#d9a06a", body: "#7a4a12", outfit: "shirt", shirt: "#a86a1c", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };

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

const Exchange = ({ glow = 0 }: { glow?: number }) => (<>
  <Box p={[0, 1.2, -10.4]} s={[30, 2.4, 0.6]} color="#101623" line={1} />
  {[-11, -7.5, 7.5, 11].map((x, i) => <group key={x}>
    <Box p={[x, 2.6 + (i % 2) * 0.7, -11.6]} s={[2.6, 5.2 + (i % 2) * 1.4, 0.5]} color={i % 2 ? "#1a2438" : "#222f47"} line={1} />
    {[-1.4, -0.2, 1.0].map((dy) => <Box key={dy} p={[x, 3.4 + dy + (i % 2) * 0.7, -11.3]} s={[1.6, 0.42, 0.1]} color="#ffd36a" line={0} />)}
  </group>)}
  <Box p={[0, 2.4, -9.8]} s={[8.6, 4.8, 1.2]} color="#2c3550" line={2} />
  <Box p={[0, 5.15, -9.8]} s={[9.6, 0.7, 1.5]} color="#c9a227" line={1} />
  {[-3.4, -1.7, 0, 1.7, 3.4].map((x) => <Box key={x} p={[x, 2.4, -9.05]} s={[0.62, 4.4, 0.35]} color="#e8e2d2" line={1} />)}
  <Box p={[0, 0.35, -9.0]} s={[9.8, 0.7, 1.8]} color="#3d4666" line={1} />
  {glow > 0 ? <Glow p={[0, 4.4, -8.4]} r={4.8 * glow} color="#ff9a2a" o={0.5} /> : null}
</>);
const Coin = ({ p, s = 3.2, t = 0 }: { p: V3; s?: number; t?: number }) => (
  <group position={[p[0], p[1] + Math.sin(t * 2.1) * 0.14, p[2]]}>
    <CanvasPlane p={[0, 0, 0]} s={[s, s]} px={[512, 512]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H);
      c.beginPath(); c.arc(W / 2, H / 2, W * 0.47, 0, Math.PI * 2); c.fillStyle = "#f7931a"; c.fill();
      c.lineWidth = 16; c.strokeStyle = "#8a4d08"; c.stroke();
      c.beginPath(); c.arc(W / 2, H / 2, W * 0.39, 0, Math.PI * 2); c.lineWidth = 7; c.strokeStyle = "#ffd9a0"; c.stroke();
      c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${W * 0.52}px Inter, Arial`;
      c.fillText("B", W / 2, H / 2 + W * 0.02);
      c.fillRect(W * 0.43, H * 0.16, W * 0.045, H * 0.68); c.fillRect(W * 0.525, H * 0.16, W * 0.045, H * 0.68);
    }} />
  </group>
);
const Stacks = ({ n = 3 }: { n?: number }) => (<>
  {[-4.6, 4.6].map((x) => <group key={x}>
    {Array.from({ length: n }).map((_, i) => <Box key={i} p={[x, 0.28 + i * 0.52, -3.4]} s={[1.7, 0.5, 1.1]} color={i % 2 ? "#f7931a" : "#ffb03a"} line={1} />)}
  </group>)}
</>);
const Steps = ({ up }: { up: boolean }) => (<group position={[0, 1.4, -5.0]}>
  {[0, 1, 2, 3, 4].map((i) => {
    const h = up ? 0.7 + i * 0.62 : 3.2 - i * 0.62;
    return <Box key={i} p={[-3.2 + i * 1.6, h / 2, 0]} s={[1.35, h, 0.5]} color={up ? "#2ea86a" : "#c22e2e"} line={1} />;
  })}
</group>);
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 5.18)} impacts={[[0.1, 0.12], [2.8, 0.1]]} /><Lights warm="#ffd9b0" />
  <Floor kind="tile" a="#161a26" b="#11141f" unit={2.6} w={58} d={48} /><Exchange glow={0.8} /><Stacks n={4} />
  <Coin p={[0, 3.4, -4.6]} s={3.6} t={t} />
  <Person p={[-2.75, 0, -0.9]} h={4.4} look={whale} f={f} pose={{ mood: "shock", arms: "point", armK: 0.9, lookX: 0.5 }} />
  <Person p={[2.75, 0, -0.9]} h={4.2} look={small} f={f} pose={{ mood: "shock", arms: "chest", lookX: -0.5 }} />
  {t < 2.71 ? <B k={pop(t, 0.02)} frame="#f7931a" lines={[{ t: "99,000 BITCOIN", s: 108, c: "#ffb03a" }, { t: "JUST HIT EXCHANGES", s: 66, c: "#f5f7fa" }]} /> : null}
  {t >= 2.71 ? <B k={pop(t, 2.78)} frame="#e0483e" lines={[{ t: "BIGGEST 3-DAY RUSH", s: 72, c: "#ff6a4a" }, { t: "SINCE 2011", s: 104, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(5.18, 13.03)} impacts={[[5.28, 0.09], [9.0, 0.12]]} /><Lights warm="#e8dcc8" />
  <Floor kind="tile" a="#161a26" b="#11141f" unit={2.6} w={58} d={48} /><Exchange glow={0.45} />
  {t >= 8.55 ? <Steps up={false} /> : <><Coin p={[-1.9, 3.1, -4.6]} s={2.7} t={t} /><Coin p={[1.9, 3.5, -4.9]} s={2.2} t={t + 1.3} /></>}
  <Person p={[-2.75, 0, -0.9]} h={4.4} look={whale} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, lookX: 0.5 }} />
  <Person p={[2.75, 0, -0.9]} h={4.2} look={pro} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.4 }} />
  {t < 7.01 ? <B k={pop(t, 5.25)} frame="#f7931a" lines={[{ t: "LONG-TERM HOLDERS", s: 72, c: "#ffb03a" }, { t: "MOVED THEM", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 7.01 && t < 8.55 ? <B k={pop(t, 7.08)} frame="#3a6ea8" lines={[{ t: "MOVED BETWEEN", s: 72, c: "#a8c4e8" }, { t: "DECEMBER 3 TO 5", s: 82, c: "#f5f7fa" }]} /> : null}
  {t >= 8.55 ? <B k={pop(t, 8.62)} frame="#e0483e" lines={[{ t: "BTC CRASHED: $59,000", s: 66, c: "#ff6a4a" }, { t: "DOWN TO $43,000", s: 76, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(13.03, 19.41)} impacts={[[13.13, 0.1], [15.35, 0.08]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#141a2a" b="#10141f" unit={2.6} w={58} d={48} /><Exchange glow={0.3} /><Stacks n={3} />
  <Coin p={[0, 3.3, -4.6]} s={3.1} t={t} />
  <Person p={[-2.75, 0, -0.9]} h={4.4} look={pro} f={f} pose={{ mood: "worry", arms: "point", armK: 0.85, lookX: 0.5 }} />
  <Person p={[2.75, 0, -0.9]} h={4.2} look={small} f={f} pose={{ mood: "gulp", arms: "chest", lookX: -0.4 }} />
  {t < 15.24 ? <B k={pop(t, 13.1)} frame="#ffd36a" lines={[{ t: "NOT PROOF", s: 106, c: "#ffd36a" }, { t: "EVERY COIN WAS SOLD", s: 62, c: "#f5f7fa" }]} /> : null}
  {t >= 15.24 && t < 17.51 ? <B k={pop(t, 15.31)} frame="#2ea86a" lines={[{ t: "DEPOSITS = READY", s: 76, c: "#7ce8b0" }, { t: "TO TRADE", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 17.51 ? <B k={pop(t, 17.58)} frame="#3a6ea8" lines={[{ t: "OR COLLATERAL", s: 84, c: "#a8c4e8" }, { t: "OR HEDGE", s: 104, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(19.41, 28.76)} impacts={[[19.51, 0.1], [22.75, 0.1], [25.1, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#161a26" b="#11141f" unit={2.6} w={58} d={48} /><Exchange glow={0.55} />
  {t >= 22.65 ? <Steps up /> : <Coin p={[0, 3.4, -4.6]} s={3.3} t={t} />}
  <Person p={[-2.75, 0, -0.9]} h={4.4} look={whale} f={f} pose={{ mood: t < 22.65 ? "worry" : "shock", arms: "down", lookX: 0.4 }} />
  <Person p={[0.2, 0, -1.5]} h={3.9} look={small} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.3 }} />
  <Person p={[2.75, 0, -0.9]} h={3.9} look={small} f={f} pose={{ mood: "grin", arms: "chest", lookX: -0.4 }} />
  {t < 20.24 ? <B k={pop(t, 19.48)} frame="#ffd36a" lines={[{ t: "HERE IS", s: 92, c: "#f5f7fa" }, { t: "THE TWIST", s: 104, c: "#ffd36a" }]} /> : null}
  {t >= 20.24 && t < 22.65 ? <B k={pop(t, 20.31)} frame="#e0483e" lines={[{ t: "OLDER HOLDERS", s: 86, c: "#ff9a8a" }, { t: "RUSHED TO EXITS", s: 76, c: "#f5f7fa" }]} /> : null}
  {t >= 22.65 && t < 25.01 ? <B k={pop(t, 22.72)} frame="#2ea86a" lines={[{ t: "SMALLEST HOLDERS", s: 76, c: "#7ce8b0" }, { t: "WERE BUYING", s: 100, c: "#f5f7fa" }]} /> : null}
  {t >= 25.01 ? <B k={pop(t, 25.08)} frame="#f7931a" lines={[{ t: "FASTEST PACE", s: 96, c: "#ffb03a" }, { t: "SINCE FTX 2022", s: 84, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(28.76, 32.06)} impacts={[[28.86, 0.09]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#141a2a" b="#10141f" unit={2.6} w={58} d={48} /><Exchange glow={0.4} /><Stacks n={3} />
  <Coin p={[0, 3.3, -4.6]} s={3.0} t={t} />
  <Person p={[-2.75, 0, -0.9]} h={4.4} look={pro} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.5 }} />
  <Person p={[2.75, 0, -0.9]} h={4.2} look={small} f={f} pose={{ mood: "grin", arms: "chest", lookX: -0.4 }} />
  {t < 30.26 ? <B k={pop(t, 28.83)} frame="#2ea86a" lines={[{ t: "PRO INVESTORS", s: 92, c: "#7ce8b0" }, { t: "ALSO BUYING", s: 100, c: "#f5f7fa" }]} /> : null}
  {t >= 30.26 ? <B k={pop(t, 30.33)} frame="#3a6ea8" lines={[{ t: "OUTSIDE", s: 100, c: "#f5f7fa" }, { t: "THE ETFs", s: 100, c: "#a8c4e8" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(32.06, 38.02)} impacts={[[32.16, 0.09], [34.53, 0.11]]} /><Lights warm="#e8dcc8" />
  <Floor kind="tile" a="#161a26" b="#11141f" unit={2.6} w={58} d={48} /><Exchange glow={0.25} />
  <Steps up={false} />
  <Person p={[-2.75, 0, -0.9]} h={4.4} look={pro} f={f} pose={{ mood: "shock", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.75, 0, -0.9]} h={4.2} look={small} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.4 }} />
  {t < 34.43 ? <B k={pop(t, 32.13)} frame="#3a6ea8" lines={[{ t: "US SPOT", s: 100, c: "#a8c4e8" }, { t: "BTC ETFs", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 34.43 ? <B k={pop(t, 34.5)} frame="#e0483e" lines={[{ t: "LOST $1.25 BILLION", s: 72, c: "#ff6a4a" }, { t: "IN TWO SESSIONS", s: 80, c: "#f5f7fa" }]} /> : null}
</>);
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(38.02, 41.72)} impacts={[[38.12, 0.09], [39.08, 0.09], [40.47, 0.08]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#141824" b="#0f121c" unit={2.6} w={60} d={52} /><Exchange glow={0.6} /><Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
  <Coin p={[0, 3.4, -4.6]} s={3.4} t={t} />
  <Person p={[-2.75, 0, -0.9]} h={4.4} look={whale} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4 }} />
  <Person p={[2.75, 0, -0.9]} h={4.0} look={small} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: -0.4 }} />
  {t < 38.98 ? <B k={pop(t, 38.09)} frame="#f7931a" lines={[{ t: "OLD MONEY", s: 100, c: "#ffb03a" }, { t: "MOVED.", s: 110, c: "#f5f7fa" }]} /> : null}
  {t >= 38.98 && t < 40.37 ? <B k={pop(t, 39.05)} frame="#2ea86a" lines={[{ t: "SMALL WALLETS", s: 92, c: "#7ce8b0" }, { t: "ANSWERED.", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 40.37 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 40.47), pop(t, 40.47), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 5.18, 13.03, 19.41, 28.76, 32.06, 38.02, 41.72];
export const FbV120: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#120f18">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#120f18" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0d1424" trans="zoom">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#16101a" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0d1424">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#120f18" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0d1018">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,110,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
