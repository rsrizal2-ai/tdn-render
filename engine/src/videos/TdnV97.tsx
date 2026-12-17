// TDN #97 — "405-7. Chinese Cars Banned Until 2042?"
// SHORT 22:00 batch 18 Dec 2026, YouTube only. Reuters + USA TODAY, Dec 17 2026.
// Not signed yet: conditional "would be banned ... if Trump signs" throughout.
// Hook-first, payoff near end. 720x1280 30fps, 2131 frames.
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101a2e", frame = "#fcd116" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#ffffff"; c.font = `900 ${s}px Inter, Arial`; const tw = c.measureText(l.t).width; const fs = tw > W - 56 ? Math.floor(s * (W - 56) / tw) : s; c.font = `900 ${fs}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ t, at, until, frame, lines }: { t: number; at: number; until: number; frame: string; lines: { t: string; s?: number; c?: string }[] }) => {
  const k = at <= 0 ? 1 : seg(t, at, at + 0.55, Easing.out(Easing.back(1.7)));
  return k > 0.02 && t < until ? <group position={[0, 12.4, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} frame={frame} lines={lines} /></group> : null;
};
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.9, 11.4], look: [0, 5.0, -6], fov: 60 }, { t: b, pos: [0, 4.7, 10.3], look: [0, 5.0, -6], fov: 58 }];
const lawmaker: Look = { skin: "#f0c8a0", body: "#24365e", outfit: "suit", shirt: "#24365e", hair: "grey", hairColor: "#8a8a8a", shoe: "#111111" };
const lawmaker2: Look = { skin: "#a06a42", body: "#7a1e2e", outfit: "blazer", shirt: "#7a1e2e", hair: "bob", hairColor: "#100a06", shoe: "#222222" };
const buyer: Look = { skin: "#e8b98a", body: "#1e7a46", outfit: "blazer", shirt: "#1e7a46", hair: "short", hairColor: "#14100c", shoe: "#111111" };
const exec: Look = { skin: "#fbe3c8", body: "#333333", outfit: "suit", shirt: "#333333", hair: "short", hairColor: "#1b1b2a", shoe: "#111111" };
const Car = ({ x, z, color, label }: { x: number; z: number; color: string; label: string }) => (
  <group position={[x, 0, z]}>
    <Box p={[0, 0.85, 0]} s={[3.4, 0.9, 1.7]} color={color} line={1} />
    <Box p={[-0.15, 1.6, 0]} s={[1.9, 0.75, 1.55]} color="#bfe8ff" line={1} />
    {[-1.15, 1.15].map((wx) => <Cyl key={wx} p={[wx, 0.42, 0.88]} rt={0.42} h={0.22} color="#111111" line={0} />)}
    <Sign p={[0, 0.9, 0.9]} s={[2.4, 0.62]} text={label} bg="#101a2e" fg="#ffffff" size={120} frame="#fcd116" />
  </group>
);
const Room = ({ t }: { t: number }) => (<>
  <Lights warm="#ffe9c8" />
  <Box p={[0, 7.5, -15]} s={[34, 15, 0.4]} color="#16233d" line={0} />
  {[-8, -4, 0, 4, 8].map((x) => <Box key={x} p={[x, 6.5, -14.6]} s={[1.1, 13, 0.3]} color="#22365c" line={1} />)}
  <Sign p={[0, 10.6, -14.2]} s={[11, 1.1]} text="CONGRESS - CONNECTED CARS" bg="#101a2e" fg="#fcd116" size={92} frame="#ce1126" />
  <group position={[-5.8, 0, -9.5]}>
    <Box p={[0, 1.5, 0]} s={[2.6, 3, 2]} color="#0038a8" line={1} />
    <Sign p={[0, 1.9, 1.05]} s={[2.2, 1.4]} text="405" bg="#0038a8" fg="#ffffff" size={220} frame="#fcd116" />
  </group>
  <group position={[5.8, 0, -9.5]}>
    <Box p={[0, 1.5, 0]} s={[2.6, 3, 2]} color="#ce1126" line={1} />
    <Sign p={[0, 1.9, 1.05]} s={[2.2, 1.4]} text="7" bg="#ce1126" fg="#ffffff" size={260} frame="#ffffff" />
  </group>
  <Car x={-3.6} z={-7.2} color="#ce1126" label="CHINESE EV" />
  <Car x={3.6} z={-7.2} color="#2456a8" label="US CAR" />
  <Floor kind="tile" a="#2a3852" b="#1e2a40" unit={2.4} w={60} d={48} />
  {[-6.4, 6.4].map((x, i) => <group key={x} position={[x, 7.8 + Math.sin(t * 2 + i * 2) * 0.22, -10]}><Sign p={[0, 0, 0]} s={[1.4, 1.4]} text="?" bg="#101a2e" fg="#fcd116" size={220} frame="#ce1126" /></group>)}
</>);
const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 6.99)} /><Room t={t} />
  <Person p={[0, 0, -4.2]} h={5.6} look={lawmaker} f={f} pose={{ mood: "shock", arms: "head" }} />
  <B t={t} at={0} until={3.4} frame="#ce1126" lines={[{ t: "405-7", s: 128, c: "#fcd116" }, { t: "CHINESE CARS BANNED", s: 88, c: "#ffffff" }]} />
  <B t={t} at={3.5} until={6.92} frame="#fcd116" lines={[{ t: "UNTIL 2042?", s: 116, c: "#ffffff" }, { t: "IF TRUMP SIGNS", s: 96, c: "#ff9a9a" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(6.99, 13.43)} /><Room t={t} />
  <Person p={[-2.8, 0, -4.4]} h={5.4} look={lawmaker2} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.6 }} />
  <Person p={[3.2, 0, -4.8]} h={5.0} look={lawmaker} f={f} pose={{ mood: "deadpan", arms: "point", lookX: -0.7 }} />
  <B t={t} at={7.09} until={10.3} frame="#38b6d9" lines={[{ t: "SENATE: UNANIMOUS", s: 88, c: "#8ae8ff" }, { t: "WEDNESDAY", s: 100, c: "#ffffff" }]} />
  <B t={t} at={10.4} until={13.36} frame="#ce1126" lines={[{ t: "HOUSE SENT IT TO", s: 84, c: "#ffffff" }, { t: "TRUMP THURSDAY", s: 96, c: "#fcd116" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(13.43, 18.56)} /><Room t={t} />
  <Person p={[-3.4, 0, -4.6]} h={5.2} look={lawmaker} f={f} pose={{ mood: "angry", arms: "point", lookX: 0.7 }} />
  <Person p={[0.2, 0, -4.4]} h={5.5} look={exec} f={f} pose={{ mood: "gulp", arms: "down", hunch: 0.35 }} />
  <Person p={[3.8, 0, -4.8]} h={5.0} look={lawmaker2} f={f} pose={{ mood: "angry", arms: "point", lookX: -0.7 }} />
  <B t={t} at={13.53} until={16.1} frame="#fcd116" lines={[{ t: "ALSO: RUSSIA, IRAN", s: 84, c: "#ffffff" }, { t: "NORTH KOREA", s: 100, c: "#fcd116" }]} />
  <B t={t} at={16.2} until={18.49} frame="#ce1126" lines={[{ t: "JOINT VENTURES", s: 96, c: "#ffffff" }, { t: "INCLUDED", s: 100, c: "#ff9a9a" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(18.56, 27.55)} /><Room t={t} />
  <Person p={[-3.0, 0, -4.6]} h={5.0} look={lawmaker2} f={f} pose={{ mood: "shock", arms: "point", lookX: 0.7 }} />
  <Person p={[2.8, 0, -4.4]} h={5.4} look={buyer} f={f} pose={{ mood: "worry", arms: "head", nerv: 0.5, lookX: -0.6 }} />
  <B t={t} at={18.66} until={22.3} frame="#fcd116" lines={[{ t: "IF SIGNED: STARTS", s: 84, c: "#fcd116" }, { t: "JAN 1, 2027", s: 112, c: "#ffffff" }]} />
  <B t={t} at={22.4} until={27.48} frame="#38b6d9" lines={[{ t: "TRUCKS + BUSES", s: 96, c: "#8ae8ff" }, { t: "ADDED BY 2032", s: 96, c: "#ffffff" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(27.55, 30.93)} /><Room t={t} />
  <Person p={[0, 0, -4.3]} h={5.6} look={lawmaker} f={f} pose={{ mood: "deadpan", arms: "point" }} />
  <B t={t} at={27.65} until={30.86} frame="#1e7a46" lines={[{ t: "EXEMPTIONS - OR EXTEND", s: 76, c: "#9ae8b8" }, { t: "INDEFINITELY", s: 104, c: "#ffffff" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(30.93, 40.19)} /><Room t={t} />
  <Person p={[-2.8, 0, -4.4]} h={5.4} look={lawmaker2} f={f} pose={{ mood: "angry", arms: "point", lookX: 0.6 }} />
  <Person p={[3.2, 0, -4.8]} h={5.2} look={buyer} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.7 }} />
  <B t={t} at={31.03} until={35.6} frame="#ce1126" lines={[{ t: "DIGITAL EYES AND EARS", s: 78, c: "#ff9a9a" }, { t: "ON WHEELS", s: 108, c: "#ffffff" }]} />
  <B t={t} at={35.7} until={40.12} frame="#fcd116" lines={[{ t: "DATA TO CHINA?", s: 96, c: "#ffffff" }, { t: "PROTECT US AUTO JOBS", s: 76, c: "#fcd116" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(40.19, 47.55)} /><Room t={t} />
  <Person p={[0, 0, -4.3]} h={5.5} look={buyer} f={f} pose={{ mood: "shock", arms: "shrug" }} />
  <B t={t} at={40.29} until={43.9} frame="#1e7a46" lines={[{ t: "CHINESE MODELS", s: 88, c: "#9ae8b8" }, { t: "$20K-$25K", s: 124, c: "#ffffff" }]} />
  <B t={t} at={44.0} until={47.48} frame="#ce1126" lines={[{ t: "AVERAGE NEW US CAR", s: 80, c: "#ffffff" }, { t: "OVER $52,000", s: 104, c: "#ff9a9a" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(47.55, 53.25)} /><Room t={t} />
  <Person p={[-3.2, 0, -4.6]} h={5.2} look={exec} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.7 }} />
  <Person p={[3.2, 0, -4.4]} h={5.4} look={lawmaker} f={f} pose={{ mood: "deadpan", arms: "shrug", lookX: -0.6 }} />
  <B t={t} at={47.65} until={50.5} frame="#38b6d9" lines={[{ t: "OWNERSHIP LINE RAISED", s: 76, c: "#8ae8ff" }, { t: "MERCEDES SPARED", s: 92, c: "#ffffff" }]} />
  <B t={t} at={50.6} until={53.18} frame="#fcd116" lines={[{ t: "CHINESE INVESTORS", s: 84, c: "#ffffff" }, { t: "ABOUT 20%", s: 112, c: "#fcd116" }]} />
</>);
const S9 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(53.25, 57.73)} /><Room t={t} />
  <Person p={[-2.8, 0, -4.4]} h={5.3} look={lawmaker2} f={f} pose={{ mood: "angry", arms: "point", lookX: 0.6 }} />
  <Person p={[3.2, 0, -4.8]} h={5.4} look={exec} f={f} pose={{ mood: "gulp", arms: "down", hunch: 0.3, lookX: -0.7 }} />
  <B t={t} at={53.35} until={57.66} frame="#ce1126" lines={[{ t: "FINE: AT LEAST $1.5M", s: 84, c: "#ff9a9a" }, { t: "PER CAR", s: 116, c: "#ffffff" }]} />
</>);
const S10 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(57.73, 62.64)} /><Room t={t} />
  <Person p={[-3.0, 0, -4.6]} h={5.3} look={lawmaker} f={f} pose={{ mood: "shock", arms: "shrug", lookX: 0.7 }} />
  <Person p={[3.0, 0, -4.4]} h={5.5} look={exec} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.6 }} />
  <B t={t} at={57.83} until={62.57} frame="#fcd116" lines={[{ t: "TWIST: CHINESE PLANTS", s: 80, c: "#fcd116" }, { t: "IN AMERICA = OKAY?", s: 88, c: "#ffffff" }]} />
</>);
const S11 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(62.64, 66.22)} /><Room t={t} />
  <Person p={[0, 0, -4.3]} h={5.6} look={lawmaker2} f={f} pose={{ mood: "worry", arms: "shrug" }} />
  <B t={t} at={62.74} until={66.15} frame="#38b6d9" lines={[{ t: "EXPECTED TO SIGN", s: 88, c: "#8ae8ff" }, { t: "WHITE HOUSE: SILENT", s: 84, c: "#ffffff" }]} />
</>);
const S12 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 69.9, 70.35, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(66.22, 71.02)} /><Room t={t} />
    <Person p={[-3.0, 0, -4.6]} h={5.3} look={lawmaker} f={f} pose={{ mood: "angry", arms: "point", lookX: 0.7 }} />
    <Person p={[3.0, 0, -4.4]} h={5.5} look={buyer} f={f} pose={{ mood: "shock", arms: "shrug", lookX: -0.6 }} />
    <B t={t} at={66.22} until={68.2} frame="#ce1126" lines={[{ t: "ONE SIGNATURE", s: 104, c: "#ffffff" }, { t: "DECIDES A GENERATION", s: 76, c: "#fcd116" }]} />
    <B t={t} at={68.3} until={69.85} frame="#fcd116" lines={[{ t: "SECURITY, OR", s: 104, c: "#ffffff" }, { t: "PROTECTIONISM?", s: 96, c: "#fcd116" }]} />
    {brandK > 0.02 ? <group position={[0, 8.6, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#101a2e" fg="#fcd116" size={130} frame="#ce1126" /></group> : null}
  </>);
};
const CUTS = [0, 6.99, 13.43, 18.56, 27.55, 30.93, 40.19, 47.55, 53.25, 57.73, 62.64, 66.22, 71.02];
export const TdnV97: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#16233d">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#16233d" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#16233d">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#16233d" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#16233d">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#16233d" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#16233d">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#16233d" trans="flash">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#16233d">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#16233d" trans="zoom">{(c) => <S10 {...c} />}</Scene>
      <Scene start={CUTS[10]} end={CUTS[11]} bg="#16233d">{(c) => <S11 {...c} />}</Scene>
      <Scene start={CUTS[11]} end={CUTS[12]} bg="#16233d" trans="zoom">{(c) => <S12 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(252,209,22,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
