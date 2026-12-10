// TDN #64 — "Dani Alves: Finally Free"
// SHORT 16:00 slot, premake 10 Dec 2026. YouTube + Instagram.
// Spain's Supreme Court unanimously upheld Dani Alves' acquittal on
// 9 Dec 2026, rejecting appeals by prosecutors and the complainant.
// Legal process only: no complainant identification, no description of
// the alleged acts. Court stressed insufficient evidence does not mean
// the complainant lied. Verified 10 Dec 2026 (Reuters 9 Dec; AP 9 Dec).
// 9:16 720x1280 30fps, 2025 frames (67.39 s voiceover). Production only.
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
const host: Look = { skin: "#c98f5f", body: "#243a6e", outfit: "suit", shirt: "#dbe8ff", hair: "bob", hairColor: "#2a1c12", shoe: "#0c0c12" };
const player: Look = { skin: "#8a5a34", body: "#f2c230", outfit: "suit", shirt: "#1e7a3c", hair: "short", hairColor: "#14100c", shoe: "#0c0c12" };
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#10142e", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ t, a, until, frame, lines }: { t: number; a: number; until: number; frame: string; lines: { t: string; s?: number; c?: string }[] }) => {
  const k = seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
  return k > 0.02 && t < until ? <group position={[0, 12.8, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} frame={frame} lines={lines} /></group> : null;
};
const Hosts = ({ f, mood = "shock" }: { f: number; mood?: "shock" | "grin" | "smile" | "worry" }) => (<>
  <Person p={[-2.1, 0, -3.2]} h={4.6} look={host} f={f} pose={{ mood, arms: "point", lookX: 0.6 }} />
  <Person p={[-4.3, 0, -4.2]} h={4.3} look={player} f={f} pose={{ mood: mood === "worry" ? "worry" : "grin", arms: "chest", lookX: 0.5 }} />
</>);
const Football = ({ p, r = 1.05 }: { p: V3; r?: number }) => (<group position={p}>
  <Ball p={[0, 0, 0]} r={r} color="#f5f7fa" />
  <Ball p={[0, 0.1, r * 0.92]} r={r * 0.34} color="#14141c" s={[1, 1, 0.35]} />
  <Ball p={[-r * 0.72, r * 0.55, r * 0.62]} r={r * 0.26} color="#14141c" s={[1, 1, 0.35]} />
  <Ball p={[r * 0.72, r * 0.55, r * 0.62]} r={r * 0.26} color="#14141c" s={[1, 1, 0.35]} />
  <Ball p={[-r * 0.6, -r * 0.62, r * 0.66]} r={r * 0.26} color="#14141c" s={[1, 1, 0.35]} />
  <Ball p={[r * 0.6, -r * 0.62, r * 0.66]} r={r * 0.26} color="#14141c" s={[1, 1, 0.35]} />
</group>);
// Prison bars that slide open with k (0 closed, 1 open).
const Bars = ({ k = 0 }: { k?: number }) => (<group position={[2.9, 0, -5.4]}>
  <Box p={[0, 7.6, 0]} s={[4.6, 0.45, 0.45]} color="#3a3f52" />
  <Box p={[0, 0.25, 0]} s={[4.6, 0.5, 0.5]} color="#3a3f52" />
  {[-1.8, -1.08, -0.36, 0.36, 1.08, 1.8].map((x, i) => (
    <Cyl key={i} p={[x + (x < 0 ? -1 : 1) * k * 1.15, 3.95, 0]} rt={0.13} h={7.1} color="#59617d" line={2} />
  ))}
  <Box p={[0, 3.95, 0.32]} s={[0.85, 1.05, 0.3]} color="#c9a227" />
</group>);
const Columns = () => (<group position={[2.9, 0, -6.2]}>
  <Box p={[0, 8.3, 0]} s={[5.4, 0.7, 1.1]} color="#e8dfc8" />
  <Box p={[0, 0.35, 0]} s={[5.4, 0.7, 1.4]} color="#d8cdb0" />
  {[-2.1, -0.7, 0.7, 2.1].map((x, i) => <Cyl key={i} p={[x, 4.35, 0]} rt={0.42} h={7.3} color="#f2ead2" line={2.5} />)}
</group>);
const Gavel = ({ p }: { p: V3 }) => (<group position={p} rotation={[0, 0, -0.5]}>
  <Cyl p={[0, -1.1, 0]} rt={0.16} h={2.6} color="#8a5a2a" line={2} />
  <Box p={[0, 0.45, 0]} s={[1.9, 0.85, 0.85]} color="#6e441e" />
  <Box p={[-1.05, 0.45, 0]} s={[0.3, 1.0, 1.0]} color="#c9a227" />
  <Box p={[1.05, 0.45, 0]} s={[0.3, 1.0, 1.0]} color="#c9a227" />
</group>);
const Trophy = ({ p }: { p: V3 }) => (<group position={p}>
  <Cyl p={[0, 1.55, 0]} rt={1.15} rb={0.5} h={1.9} color="#f2c230" line={2.5} />
  <Cyl p={[0, 0.35, 0]} rt={0.28} h={0.7} color="#c9a227" line={2} />
  <Box p={[0, -0.1, 0]} s={[1.7, 0.4, 1.0]} color="#6e441e" />
  <Cyl p={[-1.35, 1.7, 0]} rt={0.14} h={1.1} color="#f2c230" line={2} rot={[0, 0, 0.7]} />
  <Cyl p={[1.35, 1.7, 0]} rt={0.14} h={1.1} color="#f2c230" line={2} rot={[0, 0, -0.7]} />
  <Ball p={[0, 2.85, 0]} r={0.34} color="#fff2b0" />
</group>);
const Scales = ({ p }: { p: V3 }) => (<group position={p}>
  <Cyl p={[0, 1.9, 0]} rt={0.16} h={3.8} color="#c9a227" line={2} />
  <Box p={[0, 3.85, 0]} s={[4.4, 0.28, 0.28]} color="#c9a227" />
  <Ball p={[0, 4.25, 0]} r={0.34} color="#f2c230" />
  <Box p={[0, -0.05, 0]} s={[1.8, 0.4, 0.9]} color="#6e441e" />
  {[-1.95, 1.95].map((x, i) => (<group key={i} position={[x, 0, 0]}>
    <Cyl p={[-0.55, 3.0, 0]} rt={0.05} h={1.8} color="#e8dfc8" line={0} rot={[0, 0, 0.32]} />
    <Cyl p={[0.55, 3.0, 0]} rt={0.05} h={1.8} color="#e8dfc8" line={0} rot={[0, 0, -0.32]} />
    <Cyl p={[0, 2.05, 0]} rt={0.95} rb={0.35} h={0.42} color="#f2c230" line={2} />
  </group>))}
</group>);
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.6, 13.8], look: [0, 4.6, -6], fov: 60 }, { t: b, pos: [0, 4.4, 12.4], look: [0, 4.6, -6], fov: 58 }];
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 7.18)} /><Lights warm="#ffe2b0" />
  <Floor kind="tile" a="#2a2f4a" b="#20243c" unit={2.6} w={58} d={48} />
  <Bars k={seg(t, 0.9, 2.2, Easing.out(Easing.cubic))} />
  <Football p={[2.9, 1.05, -3.4]} />
  <Hosts f={f} />
  <B t={t} a={0} until={3.55} frame="#ffd36a" lines={[{ t: "DANI ALVES", s: 110, c: "#ffd36a" }, { t: "FINALLY FREE", s: 96, c: "#f5f7fa" }]} />
  <B t={t} a={3.65} until={7.1} frame="#ff9a5a" lines={[{ t: "14 MONTHS", s: 104, c: "#f5f7fa" }, { t: "BEHIND BARS", s: 92, c: "#ffb27a" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(7.18, 16.77)} /><Lights warm="#fff0d0" />
  <Floor kind="tile" a="#3a3450" b="#2c2840" unit={2.6} w={58} d={48} />
  <Columns /><Gavel p={[2.9, 3.4, -3.6]} />
  <Hosts f={f} mood="smile" />
  <B t={t} a={7.35} until={11.6} frame="#ffd36a" lines={[{ t: "SUPREME COURT", s: 84, c: "#f5f7fa" }, { t: "UPHELD IT", s: 96, c: "#ffd36a" }]} />
  <B t={t} a={11.7} until={13.7} frame="#7ab8ff" lines={[{ t: "ACQUITTAL", s: 100, c: "#8ae8ff" }, { t: "STANDS", s: 100, c: "#f5f7fa" }]} />
  <B t={t} a={13.85} until={16.7} frame="#ff5a5a" lines={[{ t: "APPEALS", s: 104, c: "#f5f7fa" }, { t: "REJECTED", s: 104, c: "#ff9a9a" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(16.77, 25.48)} /><Lights warm="#ffe9b8" />
  <Floor kind="tile" a="#1e4a2e" b="#173a24" unit={2.6} w={58} d={48} />
  <Trophy p={[2.9, 2.6, -5.2]} /><Football p={[2.9, 1.0, -3.3]} r={0.95} />
  <Hosts f={f} mood="grin" />
  <B t={t} a={16.95} until={20.6} frame="#ffd36a" lines={[{ t: "DOZENS OF", s: 92, c: "#f5f7fa" }, { t: "TITLES", s: 116, c: "#ffd36a" }]} />
  <B t={t} a={20.75} until={23.4} frame="#2fd46a" lines={[{ t: "TWO COPA", s: 96, c: "#f5f7fa" }, { t: "AMERICAS", s: 96, c: "#8ae8a8" }]} />
  <B t={t} a={23.55} until={25.4} frame="#ffd36a" lines={[{ t: "OLYMPIC GOLD", s: 84, c: "#ffd36a" }, { t: "AT 38", s: 104, c: "#f5f7fa" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(25.48, 40.24)} /><Lights warm="#d8dcf0" />
  <Floor kind="tile" a="#33384e" b="#272c3e" unit={2.6} w={58} d={48} />
  <Bars k={seg(t, 35.2, 36.6, Easing.out(Easing.cubic))} />
  <Hosts f={f} mood="worry" />
  <B t={t} a={25.65} until={29.2} frame="#ff5a5a" lines={[{ t: "2024:", s: 96, c: "#f5f7fa" }, { t: "CONVICTED", s: 100, c: "#ff9a9a" }]} />
  <B t={t} a={29.35} until={32.4} frame="#ff9a5a" lines={[{ t: "4 YEARS", s: 104, c: "#f5f7fa" }, { t: "6 MONTHS", s: 104, c: "#ffb27a" }]} />
  <B t={t} a={32.55} until={36.3} frame="#7ab8ff" lines={[{ t: "IN JAIL SINCE", s: 76, c: "#f5f7fa" }, { t: "JAN 2023", s: 104, c: "#8ae8ff" }]} />
  <B t={t} a={36.45} until={40.15} frame="#2fd46a" lines={[{ t: "1M EUROS BAIL", s: 76, c: "#8ae8a8" }, { t: "MARCH 2024: OUT", s: 68, c: "#f5f7fa" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(40.24, 49.33)} /><Lights warm="#ffe2b0" />
  <Floor kind="tile" a="#3a3450" b="#2c2840" unit={2.6} w={58} d={48} />
  <Scales p={[2.9, 1.6, -5.0]} />
  <Hosts f={f} mood="smile" />
  <B t={t} a={40.4} until={44.4} frame="#ffd36a" lines={[{ t: "2025: CONVICTION", s: 66, c: "#f5f7fa" }, { t: "OVERTURNED", s: 92, c: "#ffd36a" }]} />
  <B t={t} a={44.55} until={46.75} frame="#7ab8ff" lines={[{ t: "EVIDENCE NOT", s: 80, c: "#f5f7fa" }, { t: "STRONG ENOUGH", s: 80, c: "#8ae8ff" }]} />
  <B t={t} a={46.9} until={49.25} frame="#ff9a5a" lines={[{ t: "APPEALS", s: 104, c: "#f5f7fa" }, { t: "FILED AGAIN", s: 84, c: "#ffb27a" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(49.33, 61.39)} /><Lights warm="#fff0d0" />
  <Floor kind="tile" a="#2e3a5e" b="#232e4a" unit={2.6} w={58} d={48} />
  <Columns /><Scales p={[2.9, 1.4, -3.8]} />
  <Hosts f={f} mood="smile" />
  <B t={t} a={49.5} until={53.0} frame="#ffd36a" lines={[{ t: "JUDGES ACTED", s: 80, c: "#f5f7fa" }, { t: "REASONABLY", s: 92, c: "#ffd36a" }]} />
  <B t={t} a={53.15} until={55.75} frame="#7ab8ff" lines={[{ t: "PRESUMPTION OF", s: 72, c: "#f5f7fa" }, { t: "INNOCENCE", s: 96, c: "#8ae8ff" }]} />
  <B t={t} a={55.9} until={57.9} frame="#ff9a5a" lines={[{ t: "ONE CRUCIAL", s: 88, c: "#f5f7fa" }, { t: "POINT", s: 116, c: "#ffb27a" }]} />
  <B t={t} a={58.05} until={61.3} frame="#2fd46a" lines={[{ t: "INSUFFICIENT EVIDENCE", s: 56, c: "#f5f7fa" }, { t: "IS NOT A LIE", s: 96, c: "#8ae8a8" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(61.39, 65.82)} /><Lights warm="#ffe9b8" />
  <Floor kind="tile" a="#1e4a2e" b="#173a24" unit={2.6} w={58} d={48} />
  <Bars k={1} /><Football p={[2.9, 1.05, -3.4]} />
  <Hosts f={f} mood="grin" />
  <B t={t} a={61.55} until={63.8} frame="#ffd36a" lines={[{ t: "14 MONTHS IN", s: 80, c: "#f5f7fa" }, { t: "PRISON", s: 116, c: "#ffd36a" }]} />
  <B t={t} a={63.95} until={65.75} frame="#2fd46a" lines={[{ t: "FINAL DOOR", s: 96, c: "#f5f7fa" }, { t: "CLOSED", s: 116, c: "#8ae8a8" }]} />
</>);
const S8 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 65.87, 66.42, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K(65.82, 67.39)} /><Lights warm="#ffe9b8" />
    <Floor kind="tile" a="#2a2f4a" b="#20243c" unit={2.6} w={58} d={48} />
    <Bars k={1} /><Football p={[2.9, 1.05, -3.4]} />
    <Hosts f={f} mood="grin" />
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={130} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 7.18, 16.77, 25.48, 40.24, 49.33, 61.39, 65.82, 67.39];
export const TdnV64: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#141830">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1c1830">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0e2a18" trans="zoom">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#181c2c">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1c1830">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#16203c" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0e2a18">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#141830" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,210,120,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
