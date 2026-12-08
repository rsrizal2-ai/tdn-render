// TDN #60 — "Trump vs the Subway Killing"
// SHORT 16:00 slot, premake 9 Dec 2026. YouTube + Instagram, no TikTok/FB.
// Trump demanded retribution 7 Dec 2026 over the killing of Brooklyn chef
// Jacky Liang (attacked 25 Nov, died 4 Dec). 17yo indicted as adult
// (25-to-life); 13yo (12 at the time) in Family Court, max 18 months
// initially, extendable 12 months at a time to age 18. Verified 9 Dec 2026
// (CNN, USA TODAY, Fox News). Minors are NOT named or depicted; allegations
// framed as allegations; no attack reenactment. Generic stand-ins only.
// Hook-first, payoff near end. 720x1280 30fps, 2003 frames (66.75 s).
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Curtain, SpotCone } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const president: Look = { skin: "#e8b98d", body: "#1c2a4a", outfit: "suit", shirt: "#c22a2a", hair: "short", hairColor: "#e8c85a", shoe: "#0c0c12" };
const judge: Look = { skin: "#8a5a32", body: "#14141c", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#c9c9d2", shoe: "#0c0c12" };
const lawyer: Look = { skin: "#d9a06a", body: "#24304a", outfit: "suit", shirt: "#ffd36a", hair: "short", hairColor: "#2a1c10", shoe: "#0c0c12" };
const reporter: Look = { skin: "#e8b98d", body: "#2a4a3a", outfit: "suit", shirt: "#e8f2e8", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const chef: Look = { skin: "#e8c39a", body: "#f5f7fa", outfit: "suit", shirt: "#c22a2a", hair: "short", hairColor: "#14100c", shoe: "#0c0c12" };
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
const Hall = () => (<>
  <Box p={[0, 6.4, -11.5]} s={[24, 12.8, 0.6]} color="#4a2a3a" line={1} />
  {[-8,-4,0,4,8].map((x,i)=>(<Box key={i} p={[x,5.2,-10.6]} s={[1.1,10.4,1.1]} color="#e8d8b8" line={1} />))}
  <Box p={[0, 10.9, -10.6]} s={[21, 1.1, 1.2]} color="#c9a227" line={1} />
  <Box p={[0, 0.35, -8.6]} s={[18, 0.7, 3.2]} color="#6a1a2e" line={1} />
</>);
const Train: React.FC<{ p: V3 }> = ({ p }) => (<group position={p}>
  <Box p={[0, 2.6, 0]} s={[15, 4.6, 2.2]} color="#9aa6b8" line={2} />
  <Box p={[0, 1.15, 1.15]} s={[15, 0.7, 0.15]} color="#1c4a8c" line={1} />
  {[-6,-3.6,-1.2,1.2,3.6,6].map((x,i)=>(<Box key={i} p={[x, 3.4, 1.15]} s={[1.7, 1.5, 0.15]} color="#ffe9a8" line={1} />))}
  {[-4.8,0,4.8].map((x,i)=>(<Box key={i} p={[x, 2.2, 1.15]} s={[1.5, 3.6, 0.15]} color="#7a8698" line={1} />))}
</group>);
const Door: React.FC<{ p: V3; color: string }> = ({ p, color }) => (<group position={p}>
  <Box p={[0, 3.4, 0]} s={[3.6, 6.8, 0.5]} color="#e8d8b8" line={2} />
  <Box p={[0, 3.2, 0.3]} s={[2.7, 6.0, 0.3]} color={color} line={2} />
  <Cyl p={[0.95, 3.1, 0.55]} rt={0.16} h={0.3} color="#c9a227" line={1} />
</group>);
const Candle: React.FC<{ p: V3; t: number }> = ({ p, t }) => (<group position={p}>
  <Cyl p={[0, 0.9, 0]} rt={0.55} h={1.8} color="#f5f0e0" line={2} />
  <Glow p={[0, 2.3, 0.3]} r={1.5 + Math.sin(t * 6) * 0.12} color="#ffb84a" o={0.55} />
  <Box p={[0, 2.25, 0]} s={[0.34, 0.8, 0.34]} color="#ff9a2a" line={1} />
</group>);
const Gavel: React.FC<{ p: V3 }> = ({ p }) => (<group position={p}>
  <Box p={[0, 0.25, 0]} s={[3.2, 0.5, 1.6]} color="#5a3a1a" line={2} />
  <Box p={[0, 1.5, 0]} s={[2.4, 0.9, 0.9]} color="#7a4a22" rot={[0, 0, 0.35]} line={2} />
  <Cyl p={[1.3, 0.9, 0]} rt={0.14} h={2.2} color="#5a3a1a" line={1} />
</group>);
const BTop: React.FC<{ k: number; frame?: string; lines: { t: string; s?: number; c?: string }[] }> = ({ k, frame = "#c9a227", lines }) => (
  k > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame={frame} lines={lines} /></group> : null
);
const bk = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const cam = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: b, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];


const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(0, 7.38)} /><Lights warm="#cfe0ff" />
  <Floor kind="marble" a="#3e4a5e" b="#323c4e" unit={2.6} w={58} d={48} /><Hall />
  <Door p={[-4.4, 0, -5.2]} color="#2a7ae5" /><Door p={[4.4, 0, -5.2]} color="#8c1220" />
  <Gavel p={[0, 0.7, -3.4]} />
  <Person p={[-5.4,0,-2.8]} h={3.8} look={reporter} f={f} pose={{mood:"shock",arms:"chest",lookX:0.6}} />
  <Person p={[5.4,0,-2.8]} h={3.8} look={lawyer} f={f} pose={{mood:"deadpan",arms:"chest",lookX:-0.6}} />
  {t < 3.6 ? <BTop k={bk(t, -0.55)} frame="#e5233a" lines={[{ t: "18 MONTHS", s: 118, c: "#ffd36a" }, { t: "MAXIMUM PLACEMENT", s: 62, c: "#f5f7fa" }]} /> : null}
  {t >= 3.6 ? <BTop k={bk(t, 3.7)} frame="#e5233a" lines={[{ t: "TRUMP DEMANDS", s: 80, c: "#f5f7fa" }, { t: "RETRIBUTION", s: 96, c: "#ff9a8a" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(7.38, 15.49)} /><Lights warm="#ffe2b8" />
  <Floor kind="carpet" a="#6a1a2e" b="#581426" unit={2.6} w={58} d={48} /><Hall />
  <Curtain p={[-8.6, 5.2, -9.8]} s={[3.4, 10.4]} color="#8c1220" />
  <Curtain p={[8.6, 5.2, -9.8]} s={[3.4, 10.4]} color="#1c2a4a" />
  <Person p={[0,0,-3.4]} h={4.6} look={president} f={f} pose={{mood:"shock",arms:"point"}} />
  <Person p={[-5.6,0,-2.6]} h={3.8} look={reporter} f={f} pose={{mood:"deadpan",arms:"point",lookX:0.5}} />
  <Person p={[5.6,0,-2.6]} h={3.8} look={lawyer} f={f} pose={{mood:"deadpan",arms:"chest",lookX:-0.5}} />
  {t < 11.6 ? <BTop k={bk(t, 7.48)} frame="#2a7ae5" lines={[{ t: "DECEMBER 7", s: 92, c: "#ffd36a" }, { t: "TRUMP SPEAKS OUT", s: 66, c: "#f5f7fa" }]} /> : null}
  {t >= 11.6 ? <BTop k={bk(t, 11.7)} frame="#e5233a" lines={[{ t: '"PAY A MUCH', s: 78, c: "#f5f7fa" }, { t: 'BIGGER PRICE"', s: 88, c: "#ff9a8a" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(15.49, 21.92)} /><Lights warm="#cfe0ff" />
  <Floor kind="tile" a="#2e3a4e" b="#243044" unit={2.6} w={58} d={48} /><Hall />
  <Train p={[0, 0.4, -7.4]} />
  <Box p={[0, 0.25, -4.6]} s={[17, 0.5, 1.2]} color="#ffd36a" line={1} />
  <Person p={[-4.6,0,-3.2]} h={3.9} look={chef} f={f} pose={{mood:"deadpan",arms:"chest"}} />
  <Candle p={[3.8, 0, -3.2]} t={t} /><Candle p={[5.4, 0, -3.6]} t={t + 1} />
  {t < 18.6 ? <BTop k={bk(t, 15.59)} frame="#c9a227" lines={[{ t: "CHEF JACKY LIANG, 42", s: 62, c: "#ffd36a" }, { t: "BROOKLYN SUBWAY", s: 72, c: "#f5f7fa" }]} /> : null}
  {t >= 18.6 ? <BTop k={bk(t, 18.7)} lines={[{ t: "NOVEMBER 25", s: 92, c: "#ffd36a" }, { t: "HEADING HOME FROM WORK", s: 56, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(21.92, 25.56)} /><Lights warm="#cfe0ff" />
  <Floor kind="tile" a="#26324a" b="#1e283c" unit={2.6} w={58} d={48} /><Hall />
  <Candle p={[-2.2, 0, -3.6]} t={t} /><Candle p={[0, 0, -3.2]} t={t + 1} /><Candle p={[2.2, 0, -3.6]} t={t + 2} />
  <Person p={[-5.8,0,-2.8]} h={3.8} look={reporter} f={f} pose={{mood:"deadpan",arms:"chest",lookX:0.5}} />
  <Person p={[5.8,0,-2.8]} h={3.8} look={lawyer} f={f} pose={{mood:"deadpan",arms:"chest",lookX:-0.5}} />
  {t < 23.8 ? <BTop k={bk(t, 22.02)} frame="#8a94a8" lines={[{ t: "DIED DECEMBER 4", s: 78, c: "#f5f7fa" }, { t: "AFTER THE ATTACK", s: 66, c: "#c9d4e8" }]} /> : null}
  {t >= 23.8 ? <BTop k={bk(t, 23.9)} frame="#e5233a" lines={[{ t: "RULED A", s: 80, c: "#f5f7fa" }, { t: "HOMICIDE", s: 104, c: "#ff9a8a" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(25.56, 33.88)} /><Lights warm="#ffe2b8" />
  <Floor kind="marble" a="#4a3a2e" b="#3c2e24" unit={2.6} w={58} d={48} /><Hall />
  <Door p={[-5.6, 0, -5.4]} color="#8c1220" /><Door p={[0, 0, -5.8]} color="#5a6a8c" /><Door p={[5.6, 0, -5.4]} color="#2a7ae5" />
  <Person p={[-3.4,0,-2.8]} h={3.9} look={lawyer} f={f} pose={{mood:"deadpan",arms:"point",lookX:-0.4}} />
  <Person p={[3.6,0,-2.8]} h={3.9} look={judge} f={f} pose={{mood:"deadpan",arms:"chest",lookX:0.4}} />
  {t < 29.6 ? <BTop k={bk(t, 25.66)} frame="#c9a227" lines={[{ t: "THREE MINORS", s: 88, c: "#ffd36a" }, { t: "ALLEGEDLY INVOLVED", s: 62, c: "#f5f7fa" }]} /> : null}
  {t >= 29.6 ? <BTop k={bk(t, 29.7)} frame="#e5233a" lines={[{ t: "AGE 17: INDICTED", s: 76, c: "#f5f7fa" }, { t: "AS AN ADULT", s: 88, c: "#ff9a8a" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(33.88, 44.82)} /><Lights warm="#cfe0ff" />
  <Floor kind="marble" a="#36445e" b="#2c3850" unit={2.6} w={58} d={48} /><Hall />
  <Door p={[0, 0, -5.6]} color="#2a7ae5" />
  <Gavel p={[-4.8, 0.7, -3.4]} />
  <Person p={[4.8,0,-2.8]} h={3.9} look={judge} f={f} pose={{mood:"deadpan",arms:"point",lookX:-0.5}} />
  <Person p={[-5.6,0,-2.6]} h={3.8} look={reporter} f={f} pose={{mood:"shock",arms:"chest",lookX:0.5}} />
  {t < 37.4 ? <BTop k={bk(t, 33.98)} frame="#2a7ae5" lines={[{ t: "YOUNGEST: AGE 12", s: 76, c: "#ffd36a" }, { t: "AT THE TIME", s: 80, c: "#f5f7fa" }]} /> : null}
  {t >= 37.4 && t < 42.3 ? <BTop k={bk(t, 37.5)} frame="#2a7ae5" lines={[{ t: "FAMILY COURT", s: 96, c: "#8ac2ff" }, { t: "UNDER NEW YORK LAW", s: 62, c: "#f5f7fa" }]} /> : null}
  {t >= 42.3 ? <BTop k={bk(t, 42.4)} frame="#c9a227" lines={[{ t: "GENERAL DENIAL", s: 84, c: "#ffd36a" }, { t: "NOTHING PROVEN YET", s: 62, c: "#f5f7fa" }]} /> : null}
</>);
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(44.82, 49.56)} /><Lights warm="#ffe2b8" />
  <Floor kind="carpet" a="#2a4a3a" b="#223c2e" unit={2.6} w={58} d={48} /><Hall />
  <Person p={[-4.4,0,-3.2]} h={4.1} look={president} f={f} pose={{mood:"deadpan",arms:"point",lookX:0.5}} />
  <Box p={[3.6, 3.6, -4.4]} s={[4.6, 5.8, 0.4]} color="#f5f0e0" line={2} />
  <Box p={[3.6, 5.6, -4.1]} s={[4.6, 1.1, 0.2]} color="#1c4a8c" line={1} />
  <Box p={[3.6, 3.9, -4.1]} s={[3.4, 0.5, 0.2]} color="#c22a2a" line={1} />
  <Box p={[3.6, 2.9, -4.1]} s={[3.4, 0.5, 0.2]} color="#8a94a8" line={1} />
  <BTop k={bk(t, 44.92)} frame="#2fd46a" lines={[{ t: "EMERGENCY VISAS", s: 80, c: "#8ae8a8" }, { t: "FOR LIANG'S FAMILY", s: 66, c: "#f5f7fa" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(49.56, 61.95)} /><Lights warm="#ffe2b8" />
  <Floor kind="marble" a="#4a2a3a" b="#3c2230" unit={2.6} w={58} d={48} /><Hall />
  <Door p={[-4.6, 0, -5.4]} color="#8c1220" /><Door p={[4.6, 0, -5.4]} color="#2a7ae5" />
  <Gavel p={[0, 0.7, -3.2]} />
  <Person p={[-5.6,0,-2.6]} h={3.8} look={reporter} f={f} pose={{mood:"shock",arms:"head",sweat:0.6,lookX:0.5}} />
  <Person p={[5.6,0,-2.6]} h={3.8} look={lawyer} f={f} pose={{mood:"shock",arms:"chest",lookX:-0.5}} />
  {t < 55.4 ? <BTop k={bk(t, 49.66)} frame="#e5233a" lines={[{ t: "AGE 17 FACES", s: 76, c: "#f5f7fa" }, { t: "25 YEARS TO LIFE", s: 80, c: "#ff9a8a" }]} /> : null}
  {t >= 55.4 && t < 58.5 ? <BTop k={bk(t, 55.5)} frame="#2a7ae5" lines={[{ t: "AGE 13 FACES", s: 76, c: "#f5f7fa" }, { t: "18 MONTHS MAX", s: 92, c: "#8ac2ff" }]} /> : null}
  {t >= 58.5 ? <BTop k={bk(t, 58.6)} frame="#c9a227" lines={[{ t: "EXTENDABLE +12 MO.", s: 68, c: "#ffd36a" }, { t: "UNTIL AGE 18", s: 84, c: "#f5f7fa" }]} /> : null}
</>);
const S9 = ({ t, f }: Ctx) => {
  const brandK = bk(t, 65.35);
  return (<>
  <Cam t={t} keys={cam(61.95, 66.75)} /><Lights warm="#cfe0ff" />
  <Floor kind="marble" a="#36445e" b="#2c3850" unit={2.6} w={58} d={48} /><Hall />
  <Plant p={[-8.6,0,-3.6]} /><Plant p={[8.6,0,-3.6]} />
  <Door p={[-4.4, 0, -5.4]} color="#8c1220" /><Door p={[4.4, 0, -5.4]} color="#2a7ae5" />
  <Candle p={[0, 0, -3.2]} t={t} />
  <Person p={[-5.6,0,-2.6]} h={3.8} look={reporter} f={f} pose={{mood:"deadpan",arms:"chest",lookX:0.5}} />
  <Person p={[5.6,0,-2.6]} h={3.8} look={judge} f={f} pose={{mood:"deadpan",arms:"chest",lookX:-0.5}} />
  {t < 65.2 ? <BTop k={bk(t, 62.05)} frame="#e5233a" lines={[{ t: "SAME KILLING.", s: 84, c: "#f5f7fa" }, { t: "TWO COURTS.", s: 92, c: "#ffd36a" }]} /> : null}
  {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={130} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 7.38, 15.49, 21.92, 25.56, 33.88, 44.82, 49.56, 61.95, 66.75];
export const TdnV60: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}><Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#46536e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#6a2438">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#36445e">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#2e3a56">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#564636" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#42506e">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#36584a">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#5e3446" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#42506e">{(c) => <S9 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,190,110,.05)" /><Captions />
    </AbsoluteFill>);
};
