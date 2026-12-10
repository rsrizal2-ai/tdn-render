// FB REEL #96 — "Bitcoin Lost $50,000 Again"
// FB 08:00 slot, premake 11 Dec 2026. BTC Wed high $51,100 closed above
// $50k; Thu intraday ~$47,737 at 11:54 ET (-6%), low below $47,500;
// Fear & Greed 5/100, 28 straight days extreme fear. Intraday framed Thu.
// Verified 11 Dec 2026: Finnhub + Cointelegraph + Bitcoin Magazine + AltcoinBuzz.
// Hook-first, payoff middle. 9:16 720x1280 30fps, 1261 frames (41.92 s).
// CUTS=[0,7.32,14.2,21.39,28.6,34.09,41.92]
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


const bull: Look = { skin: "#d9a06a", body: "#f7931a", outfit: "shirt", shirt: "#ffb84d", hair: "short", hairColor: "#2a1a12", shoe: "#0c0c12" };
const trader: Look = { skin: "#c98f5f", body: "#243b6b", outfit: "shirt", shirt: "#3a5a9c", hair: "bob", hairColor: "#14141c", shoe: "#0c0c12" };
const bear: Look = { skin: "#a8764a", body: "#8c2b2b", outfit: "shirt", shirt: "#c0392b", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };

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


const Chart = ({ up }: { up?: boolean }) => (<>
  <Box p={[0, 1.5, -9.5]} s={[30, 3, 0.6]} color="#101c30" line={1} />
  <Box p={[0, 3.15, -9.5]} s={[30, 0.3, 0.7]} color="#f7931a" line={0} />
  {[-7.5,-5,-2.5,0,2.5,5,7.5].map((x,i)=>{ const h = up ? 1.2+i*0.55 : 4.5-i*0.55; return <Box key={x} p={[x, h/2, -8.6]} s={[1.7,h,0.5]} color={up?"#2ecc71":"#e74c3c"} line={1} />; })}
  {[-6,-3,0,3,6].map((x,i)=><Box key={'c'+x} p={[x, 6.2+(i%2)*0.9, -11.5]} s={[1.1,1.1,0.4]} color={i%2?"#f7931a":"#f5f7fa"} line={0} />)}
</>);
const Coin = ({ t }: { t: number }) => <Box p={[Math.sin(t*1.4)*3.4, 5.6+Math.abs(Math.sin(t*2.2))*0.9, -4.6]} s={[1.15,1.15,0.28]} color="#f7931a" line={1} />;
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 7.32)} impacts={[[0.2, 0.12], [2.6, 0.09], [5.5, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#1b2a44" b="#142136" unit={2.6} w={58} d={48} /><Chart /><Coin t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.5} look={bull} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={bear} f={f} pose={{ mood: "laugh", arms: "up", lookX: -0.5 }} />
  {t < 2.5 ? <B k={pop(t, 0.1)} frame="#f7931a" lines={[{ t: "$50,000", s: 165, c: "#ffd36a" }, { t: "LOST AGAIN", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 2.5 && t < 4.4 ? <B k={pop(t, 2.6)} frame="#f7931a" lines={[{ t: "ONE DAY AFTER", s: 100, c: "#ffb84d" }, { t: "RECLAIMING IT", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 4.4 ? <B k={pop(t, 4.5)} frame="#e74c3c" lines={[{ t: "FEAR CRASHED TO", s: 92, c: "#ff9a8a" }, { t: "5 OUT OF 100", s: 128, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(7.32, 14.2)} impacts={[[7.5, 0.09], [9.0, 0.1], [12.7, 0.09]]} /><Lights warm="#eaf4ff" />
  <Floor kind="tile" a="#1e3a2e" b="#173026" unit={2.6} w={58} d={48} /><Chart up /><Coin t={t} />
  <Glow p={[0, 6.4, -5]} r={1.1} color="#2ecc71" o={0.6} />
  <Person p={[-2.7, 0, -0.9]} h={4.5} look={bull} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={trader} f={f} pose={{ mood: "laugh", arms: "up", lookX: -0.5 }} />
  {t < 10.8 ? <B k={pop(t, 7.5)} frame="#2ecc71" lines={[{ t: "WEDNESDAY", s: 112, c: "#8affc1" }, { t: "$51,100", s: 160, c: "#f5f7fa" }]} /> : null}
  {t >= 10.8 ? <B k={pop(t, 10.9)} frame="#2ecc71" lines={[{ t: "CLOSED ABOVE", s: 104, c: "#8affc1" }, { t: "$50,000", s: 150, c: "#ffd36a" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(14.2, 21.39)} impacts={[[14.4, 0.11], [15.5, 0.09], [18.3, 0.1]]} /><Lights warm="#ffe2d8" />
  <Floor kind="tile" a="#3a1e24" b="#2c171c" unit={2.6} w={58} d={48} /><Chart /><Coin t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.5} look={bull} f={f} pose={{ mood: "gulp", arms: "head", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={bear} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: -0.5 }} />
  {t < 16.1 ? <B k={pop(t, 14.4)} frame="#e74c3c" lines={[{ t: "THURSDAY", s: 128, c: "#ff9a8a" }, { t: "BOUNCE DIED", s: 118, c: "#f5f7fa" }]} /> : null}
  {t >= 16.1 && t < 19.2 ? <B k={pop(t, 16.2)} frame="#e74c3c" lines={[{ t: "DOWN ABOUT", s: 100, c: "#ff9a8a" }, { t: "-6%", s: 180, c: "#f5f7fa" }]} /> : null}
  {t >= 19.2 ? <B k={pop(t, 19.3)} frame="#f7931a" lines={[{ t: "NEAR", s: 104, c: "#ffb84d" }, { t: "$47,700", s: 150, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(21.39, 28.6)} impacts={[[21.6, 0.09], [24.8, 0.12], [26.9, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#1b2a44" b="#142136" unit={2.6} w={58} d={48} /><Chart /><Coin t={t} />
  <Glow p={[0, 6.4, -5]} r={1.2} color="#ffd36a" o={0.7} />
  <Person p={[0, 0, -1.6]} h={4.6} look={bull} f={f} pose={{ mood: "shock", arms: "head", lookX: 0 }} />
  <Person p={[-3.0, 0, -0.9]} h={4.2} look={trader} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.5 }} />
  <Person p={[3.0, 0, -0.9]} h={4.2} look={bear} f={f} pose={{ mood: "laugh", arms: "up", lookX: -0.5 }} />
  {t < 24.2 ? <B k={pop(t, 21.6)} frame="#e74c3c" lines={[{ t: "DIPPED BELOW", s: 100, c: "#ff9a8a" }, { t: "$47,500", s: 150, c: "#f5f7fa" }]} /> : null}
  {t >= 24.2 ? <B k={pop(t, 24.4)} frame="#ffd36a" lines={[{ t: "RECLAIM FAILED", s: 104, c: "#ffd36a" }, { t: "UNDER A DAY", s: 118, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(28.6, 34.09)} impacts={[[28.8, 0.1], [31.1, 0.1]]} /><Lights warm="#e8e2ff" />
  <Floor kind="tile" a="#262040" b="#1c1832" unit={2.6} w={58} d={48} /><Chart /><Coin t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.4} look={trader} f={f} pose={{ mood: "gulp", arms: "chest", lookX: 0.5 }} />
  <Person p={[2.7, 0, -0.9]} h={4.4} look={bull} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
  {t < 31.0 ? <B k={pop(t, 28.8)} frame="#9b7ede" lines={[{ t: "FEAR & GREED", s: 104, c: "#c9b8ff" }, { t: "STUCK AT 5", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 31.0 ? <B k={pop(t, 31.1)} frame="#e74c3c" lines={[{ t: "EXTREME FEAR", s: 104, c: "#ff9a8a" }, { t: "28 STRAIGHT DAYS", s: 92, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(34.09, 41.92)} impacts={[[34.3, 0.09], [36.1, 0.1], [39.5, 0.09]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#1b2a44" b="#142136" unit={2.6} w={60} d={52} /><Chart up /><Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} /><Coin t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={trader} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.4 }} />
  <Person p={[0, 0, -1.8]} h={4.5} look={bull} f={f} pose={{ mood: "grin", arms: "up", lookX: 0 }} />
  <Person p={[2.7, 0, -0.9]} h={4.3} look={bear} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.4 }} />
  {t < 36.3 ? <B k={pop(t, 34.3)} frame="#f7931a" lines={[{ t: "HAWKISH FED", s: 112, c: "#ffb84d" }, { t: "ANOTHER HIKE", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 36.3 && t < 39.3 ? <B k={pop(t, 36.4)} frame="#e74c3c" lines={[{ t: "AI DEBT FEARS", s: 104, c: "#ff9a8a" }, { t: "HIT RISK MARKETS", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 39.3 && t < 40.55 ? <B k={pop(t, 39.45)} frame="#ffd36a" lines={[{ t: "BITCOIN IS", s: 104, c: "#ffd36a" }, { t: "STILL FIGHTING", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 40.55 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 40.65), pop(t, 40.65), 1]}><Sign p={[0, 0, 0]} s={[12.6, 2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 7.32, 14.2, 21.39, 28.6, 34.09, 41.92];
export const FbV96: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#141c2e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#12241c" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#241418">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1c1420" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#191430">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#141426" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,200,140,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
