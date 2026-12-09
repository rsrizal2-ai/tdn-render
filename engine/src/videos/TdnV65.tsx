// TDN #65 — "20 Points. Memphis Had 19."
// SHORT 22:00 slot, premake 10 Dec 2026. YouTube ONLY.
// Victor Wembanyama scored 20 first-quarter points (4 threes, 9 minutes)
// while Memphis scored 19 as a team; Spurs won the NBA Cup semifinal
// 109-91 in Memphis on 8 Dec 2026, Wembanyama 35/14/3, Castle 20,
// Spurs 20-5, second straight NBA Cup final vs Boston (111-97 vs
// Atlanta) on Friday in Indianapolis. Final not yet played.
// Verified 10 Dec 2026 (NBC Sports; AP via theScore; Commercial Appeal).
// Hook-first, payoff near end. Generic toon stand-ins, no real
// face/logo likeness. 9:16 720x1280 30fps, 1950 frames (64.89 s).
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const host1: Look = { skin: "#c98f5f", body: "#243a6e", outfit: "suit", shirt: "#dbe8ff", hair: "bob", hairColor: "#2a1c12", shoe: "#0c0c12" };
const host2: Look = { skin: "#e8b98d", body: "#7a2a1e", outfit: "suit", shirt: "#f5f7fa", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const tall: Look = { skin: "#8a5a3b", body: "#15151c", outfit: "suit", shirt: "#f5f7fa", hair: "short", hairColor: "#101014", shoe: "#f5f7fa" };
const opp: Look = { skin: "#e8b98d", body: "#0e6e7a", outfit: "suit", shirt: "#bfeef5", hair: "short", hairColor: "#2a1c12", shoe: "#0c0c12" };
const green: Look = { skin: "#8a5a3b", body: "#0a6e3a", outfit: "suit", shirt: "#eafff2", hair: "short", hairColor: "#101014", shoe: "#f5f7fa" };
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#0a1030", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const Crowd = ({ seed = 1 }: { seed?: number }) => (<>
  {Array.from({ length: 70 }, (_, i) => {
    const x = ((i * 41 + seed * 53) % 240) / 10 - 12, y = 6.2 + ((i * 29 + seed * 17) % 55) / 10, s = 0.16 + ((i * 13) % 4) * 0.05;
    return <Box key={i} p={[x, y, -11.2]} s={[s, s * 1.3, 0.05]} color={["#ffd36a", "#7ab8ff", "#ff8aa8", "#eaf2ff"][i % 4]} line={0} />;
  })}
</>);
// Hoop: backboard, rim, net strands, pole. Ball arcs/bounces with t.
const Hoop = ({ t }: { t: number }) => {
  const ph = (t % 2.4) / 2.4, bx = 1.4 + ph * 3.1, by = 4.6 + Math.sin(ph * Math.PI) * 2.6;
  return (<>
    <Box p={[5.3, 3.4, -6.2]} s={[0.28, 6.8, 0.28]} color="#3a3f4a" line={1} />
    <Box p={[4.9, 7.3, -6.0]} s={[2.3, 1.5, 0.14]} color="#f5f7fa" line={1} />
    <Box p={[4.9, 7.05, -5.9]} s={[0.95, 0.7, 0.06]} color="#ff7a2a" line={0} />
    <Cyl p={[4.55, 6.45, -5.55]} rt={0.42} rb={0.42} h={0.09} color="#ff5a1e" line={1} />
    {[-0.3, -0.15, 0, 0.15, 0.3].map((dx, i) => <Box key={i} p={[4.55 + dx, 6.0, -5.55]} s={[0.045, 0.85, 0.045]} color="#eaf2ff" line={0} />)}
    <Ball p={[bx, by, -5.2]} r={0.42} color="#e86a1e" />
    <Box p={[0, 0.03, -5.2]} s={[13, 0.06, 0.18]} color="#f5f7fa" line={0} />
    <Cyl p={[0, 0.04, -5.2]} rt={1.5} rb={1.5} h={0.05} color="#c98a4a" line={1} />
  </>);
};
const Cast = ({ t, f, seed, rival = opp }: { t: number; f: number; seed: number; rival?: Look }) => (<>
  <Lights warm="#ffe8c8" />
  <Floor kind="tile" a="#b87a3e" b="#a56a32" unit={2.6} w={58} d={48} />
  <Crowd seed={seed} />
  <Hoop t={t} />
  <Person p={[1.6, 0, -4.6]} h={6.3} look={tall} f={f} pose={{ mood: "grin", arms: "point", lookX: 0.7 }} />
  <Person p={[-2.2, 0, -3.4]} h={4.6} look={host1} f={f} pose={{ mood: "shock", arms: "point", lookX: 0.6 }} />
  <Person p={[-4.3, 0, -4.2]} h={4.3} look={host2} f={f} pose={{ mood: "grin", arms: "chest", lookX: 0.5 }} />
  <Person p={[-0.6, 0, -6.4]} h={4.4} look={rival} f={f} pose={{ mood: "shock", arms: "chest", lookX: 0.4 }} />
  <Person p={[3.6, 0, -7.0]} h={4.4} look={rival} f={f} pose={{ mood: "shock", arms: "chest", lookX: -0.4 }} />
</>);
const B = ({ t, at, until, frame, lines }: { t: number; at: number; until: number; frame: string; lines: { t: string; s?: number; c?: string }[] }) => {
  const k = at <= 0 ? 1 : seg(t, at, at + 0.55, Easing.out(Easing.back(1.7)));
  return k > 0.02 && t < until ? <group position={[0, 12.8, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} frame={frame} lines={lines} /></group> : null;
};

const K1: Key[] = [{ t: 0, pos: [0, 4.6, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: 5.52, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 58 }];
const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K1} /><Cast t={t} f={f} seed={1} />
  <B t={t} at={0} until={2.05} frame="#ffd36a" lines={[{ t: "20 POINTS", s: 150, c: "#ffd36a" }, { t: "MEMPHIS HAD 19", s: 84, c: "#f5f7fa" }]} />
  <B t={t} at={2.1} until={5.45} frame="#ff5a5a" lines={[{ t: "ONE PLAYER", s: 104, c: "#f5f7fa" }, { t: "OUTSCORED A TEAM", s: 72, c: "#ff9a9a" }]} />
</>);
const K2: Key[] = [{ t: 5.52, pos: [0, 4.6, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: 17.87, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 58 }];
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K2} /><Cast t={t} f={f} seed={2} />
  <B t={t} at={5.6} until={11.55} frame="#7ab8ff" lines={[{ t: "WEMBANYAMA", s: 96, c: "#f5f7fa" }, { t: "NBA CUP SEMIFINAL", s: 64, c: "#8ae8ff" }]} />
  <B t={t} at={11.7} until={13.95} frame="#ffd36a" lines={[{ t: "DOUBLE FIGURES", s: 76, c: "#f5f7fa" }, { t: "UNDER 3 MINUTES", s: 76, c: "#ffd36a" }]} />
  <B t={t} at={14.06} until={17.8} frame="#ff9a5a" lines={[{ t: "4 THREE-POINTERS", s: 72, c: "#ffb27a" }, { t: "20 IN 9 MINUTES", s: 80, c: "#f5f7fa" }]} />
</>);
const K3: Key[] = [{ t: 17.87, pos: [0, 4.6, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: 28.25, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 58 }];
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K3} /><Cast t={t} f={f} seed={3} />
  <B t={t} at={17.95} until={20.0} frame="#7ab8ff" lines={[{ t: "SPURS 28", s: 110, c: "#f5f7fa" }, { t: "MEMPHIS 19", s: 84, c: "#8ae8ff" }]} />
  <B t={t} at={20.11} until={23.8} frame="#ffd36a" lines={[{ t: "WEMBY: 20", s: 120, c: "#ffd36a" }, { t: "MEMPHIS: 19", s: 96, c: "#f5f7fa" }]} />
  <B t={t} at={23.93} until={28.18} frame="#2fd46a" lines={[{ t: "MOST IN A QUARTER", s: 68, c: "#f5f7fa" }, { t: "NBA CUP SEMIFINAL", s: 64, c: "#8ae8a8" }]} />
</>);
const K4: Key[] = [{ t: 28.25, pos: [0, 4.6, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: 40.55, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 58 }];
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K4} /><Cast t={t} f={f} seed={4} />
  <B t={t} at={28.35} until={32.6} frame="#ff5a5a" lines={[{ t: "NEVER TRAILED", s: 88, c: "#f5f7fa" }, { t: "LEAD HIT 20", s: 88, c: "#ff9a9a" }]} />
  <B t={t} at={32.74} until={34.8} frame="#ffd36a" lines={[{ t: "SPURS WIN", s: 104, c: "#f5f7fa" }, { t: "109 - 91", s: 110, c: "#ffd36a" }]} />
  <B t={t} at={34.91} until={38.7} frame="#7ab8ff" lines={[{ t: "35 PTS - 14 REB", s: 80, c: "#f5f7fa" }, { t: "3 BLOCKS", s: 88, c: "#8ae8ff" }]} />
  <B t={t} at={38.84} until={40.48} frame="#2fd46a" lines={[{ t: "CASTLE ADDS", s: 80, c: "#f5f7fa" }, { t: "20 POINTS", s: 96, c: "#8ae8a8" }]} />
</>);
const K5: Key[] = [{ t: 40.55, pos: [0, 4.6, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: 46.97, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 58 }];
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K5} /><Cast t={t} f={f} seed={5} />
  <B t={t} at={40.65} until={44.35} frame="#ffd36a" lines={[{ t: "10 STRAIGHT GAMES", s: 68, c: "#f5f7fa" }, { t: "25+ POINTS", s: 110, c: "#ffd36a" }]} />
  <B t={t} at={44.46} until={46.9} frame="#7ab8ff" lines={[{ t: "SAN ANTONIO", s: 88, c: "#f5f7fa" }, { t: "20 - 5", s: 120, c: "#8ae8ff" }]} />
</>);
const K6: Key[] = [{ t: 46.97, pos: [0, 4.6, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: 57.62, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 58 }];
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K6} /><Cast t={t} f={f} seed={6} rival={green} />
  <B t={t} at={47.05} until={51.9} frame="#ffd36a" lines={[{ t: "2ND STRAIGHT YEAR", s: 68, c: "#f5f7fa" }, { t: "NBA CUP FINAL", s: 96, c: "#ffd36a" }]} />
  <B t={t} at={51.99} until={53.3} frame="#7ab8ff" lines={[{ t: "FRIDAY", s: 120, c: "#f5f7fa" }, { t: "INDIANAPOLIS", s: 80, c: "#8ae8ff" }]} />
  <B t={t} at={53.4} until={57.55} frame="#2fd46a" lines={[{ t: "BOSTON IS WAITING", s: 68, c: "#8ae8a8" }, { t: "111 - 97 VS ATLANTA", s: 60, c: "#f5f7fa" }]} />
</>);
const K7: Key[] = [{ t: 57.62, pos: [0, 4.6, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: 63.62, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 58 }];
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K7} /><Cast t={t} f={f} seed={7} rival={green} />
  <B t={t} at={57.7} until={59.4} frame="#ffd36a" lines={[{ t: "WEMBANYAMA", s: 88, c: "#f5f7fa" }, { t: "VS JAYSON TATUM", s: 72, c: "#ffd36a" }]} />
  <B t={t} at={59.49} until={60.28} frame="#c9a227" lines={[{ t: "ONE", s: 110, c: "#f5f7fa" }, { t: "TROPHY", s: 120, c: "#ffd36a" }]} />
  <B t={t} at={60.35} until={63.55} frame="#ff5a5a" lines={[{ t: "BOSTON,", s: 104, c: "#f5f7fa" }, { t: "BE READY", s: 104, c: "#ff9a9a" }]} />
</>);
const K8: Key[] = [{ t: 63.62, pos: [0, 4.6, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: 64.89, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 58 }];
const S8 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 63.67, 64.22, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K8} /><Cast t={t} f={f} seed={8} />
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={130} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 5.52, 17.87, 28.25, 40.55, 46.97, 57.62, 63.62, 64.89];
export const TdnV65: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1030">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c2a3a">{(c) => <S2 {...c} />}</Scene>
      <Scene trans="zoom" start={CUTS[2]} end={CUTS[3]} bg="#1c1038">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#2a1030">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0c1e3a">{(c) => <S5 {...c} />}</Scene>
      <Scene trans="zoom" start={CUTS[5]} end={CUTS[6]} bg="#10243a">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a2a1a">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0a1030" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,120,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
