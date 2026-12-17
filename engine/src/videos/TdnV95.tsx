// TDN #95 — "15-4. Sara Duterte Out. Barred for Life."
// SHORT 10:00 batch 18 Dec 2026. CNN + PNA + Times/BusinessMirror, Dec 17 2026.
// Alleged charge framing; 14-of-20 vs 16-of-24 threshold dispute + pending motion, no prejudging.
// Hook-first, payoff near end. 720x1280 30fps, 2111 frames.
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
const vp: Look = { skin: "#e8b98a", body: "#1e7a46", outfit: "blazer", shirt: "#1e7a46", hair: "bob", hairColor: "#14100c", shoe: "#111111" };
const judge: Look = { skin: "#f0c8a0", body: "#24365e", outfit: "suit", shirt: "#24365e", hair: "grey", hairColor: "#8a8a8a", shoe: "#111111" };
const judge2: Look = { skin: "#a06a42", body: "#7a1e2e", outfit: "blazer", shirt: "#7a1e2e", hair: "bob", hairColor: "#100a06", shoe: "#222222" };
const lawyer: Look = { skin: "#fbe3c8", body: "#333333", outfit: "suit", shirt: "#333333", hair: "short", hairColor: "#1b1b2a", shoe: "#111111" };
const Room = ({ t }: { t: number }) => (<>
  <Lights warm="#ffe9c8" />
  <Box p={[0, 7.5, -15]} s={[34, 15, 0.4]} color="#16233d" line={0} />
  {[-8, -4, 0, 4, 8].map((x) => <Box key={x} p={[x, 6.5, -14.6]} s={[1.1, 13, 0.3]} color="#22365c" line={1} />)}
  <Sign p={[0, 10.6, -14.2]} s={[11, 1.1]} text="SENATE IMPEACHMENT COURT" bg="#101a2e" fg="#fcd116" size={105} frame="#ce1126" />
  {/* ballot boxes 15 / 4 */}
  <group position={[-5.8, 0, -9.5]}>
    <Box p={[0, 1.5, 0]} s={[2.6, 3, 2]} color="#0038a8" line={1} />
    <Sign p={[0, 1.9, 1.05]} s={[2.2, 1.4]} text="15" bg="#0038a8" fg="#ffffff" size={260} frame="#fcd116" />
  </group>
  <group position={[5.8, 0, -9.5]}>
    <Box p={[0, 1.5, 0]} s={[2.6, 3, 2]} color="#ce1126" line={1} />
    <Sign p={[0, 1.9, 1.05]} s={[2.2, 1.4]} text="4" bg="#ce1126" fg="#ffffff" size={260} frame="#ffffff" />
  </group>
  {/* judges bench */}
  <Box p={[0, 1.55, -7.6]} s={[13, 0.35, 1.6]} color="#4a3220" line={1} />
  <Box p={[0, 0.75, -7.6]} s={[13, 1.3, 1.2]} color="#38260f" line={1} />
  {[-4.5, 0, 4.5].map((x) => <group key={x}><Cyl p={[x, 2.15, -7.4]} rt={0.06} h={0.9} color="#222222" line={0} /><Ball p={[x, 2.65, -7.4]} r={0.17} color="#111111" /></group>)}
  <Floor kind="tile" a="#2a3852" b="#1e2a40" unit={2.4} w={60} d={48} />
  {[-6.4, 6.4].map((x, i) => <group key={x} position={[x, 7.8 + Math.sin(t * 2 + i * 2) * 0.22, -10]}><Sign p={[0, 0, 0]} s={[1.4, 1.4]} text="?" bg="#101a2e" fg="#fcd116" size={220} frame="#ce1126" /></group>)}
</>);
const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 5.53)} /><Room t={t} />
  <Person p={[0, 0, -4.2]} h={5.6} look={vp} f={f} pose={{ mood: "shock", arms: "head" }} />
  <B t={t} at={0} until={2.9} frame="#ce1126" lines={[{ t: "15-4. SARA DUTERTE", s: 104, c: "#fcd116" }, { t: "OUT", s: 120, c: "#ffffff" }]} />
  <B t={t} at={3.0} until={5.46} frame="#fcd116" lines={[{ t: "BARRED FROM OFFICE", s: 88, c: "#ffffff" }, { t: "FOR LIFE", s: 116, c: "#ff9a9a" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(5.53, 9.41)} /><Room t={t} />
  <Person p={[-2.8, 0, -4.4]} h={5.4} look={vp} f={f} pose={{ mood: "worry", arms: "shrug", lookX: 0.6 }} />
  <Person p={[3.2, 0, -4.8]} h={5.0} look={judge} f={f} pose={{ mood: "deadpan", arms: "point", lookX: -0.7 }} />
  <B t={t} at={5.63} until={8.2} frame="#38b6d9" lines={[{ t: "THE NUMBER TO WATCH", s: 80, c: "#8ae8ff" }, { t: "IS NOT 15", s: 110, c: "#ffffff" }]} />
  <B t={t} at={8.3} until={9.34} frame="#ce1126" lines={[{ t: "IT IS 14", s: 140, c: "#fcd116" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(9.41, 17.34)} /><Room t={t} />
  <Person p={[-3.4, 0, -4.6]} h={5.2} look={judge} f={f} pose={{ mood: "angry", arms: "point", lookX: 0.7 }} />
  <Person p={[0.2, 0, -4.4]} h={5.5} look={vp} f={f} pose={{ mood: "gulp", arms: "down", hunch: 0.35 }} />
  <Person p={[3.8, 0, -4.8]} h={5.0} look={judge2} f={f} pose={{ mood: "angry", arms: "point", lookX: -0.7 }} />
  <B t={t} at={9.51} until={13.4} frame="#fcd116" lines={[{ t: "SENATE IMPEACHMENT", s: 84, c: "#ffffff" }, { t: "COURT CONVICTS", s: 96, c: "#fcd116" }]} />
  <B t={t} at={13.5} until={17.27} frame="#ce1126" lines={[{ t: "15 GUILTY - 4 NOT", s: 92, c: "#ffffff" }, { t: "1 ABSTENTION", s: 96, c: "#ff9a9a" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(17.34, 28.02)} /><Room t={t} />
  <Person p={[-3.0, 0, -4.6]} h={5.0} look={judge2} f={f} pose={{ mood: "shock", arms: "point", lookX: 0.7 }} />
  <Person p={[2.8, 0, -4.4]} h={5.4} look={vp} f={f} pose={{ mood: "worry", arms: "head", nerv: 0.5, lookX: -0.6 }} />
  <B t={t} at={17.44} until={22.6} frame="#fcd116" lines={[{ t: "ALLEGED: 817.87M PESOS", s: 76, c: "#fcd116" }, { t: "UNEXPLAINED WEALTH?", s: 80, c: "#ffffff" }]} />
  <B t={t} at={22.7} until={27.95} frame="#38b6d9" lines={[{ t: "INCOMPLETE DISCLOSURES", s: 72, c: "#8ae8ff" }, { t: "BUSINESS INTERESTS", s: 84, c: "#ffffff" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(28.02, 35.53)} /><Room t={t} />
  <Person p={[0, 0, -4.3]} h={5.6} look={vp} f={f} pose={{ mood: "deadpan", arms: "point" }} />
  <B t={t} at={28.12} until={32.4} frame="#1e7a46" lines={[{ t: "SHE DENIES WRONGDOING", s: 78, c: "#9ae8b8" }, { t: "POLITICALLY MOTIVATED", s: 78, c: "#ffffff" }]} />
  <B t={t} at={32.5} until={35.46} frame="#38b6d9" lines={[{ t: "IMPEACHMENT, NOT A", s: 84, c: "#ffffff" }, { t: "CRIMINAL VERDICT", s: 92, c: "#8ae8ff" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(35.53, 44.46)} /><Room t={t} />
  <Person p={[-2.8, 0, -4.4]} h={5.4} look={vp} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.6 }} />
  <Person p={[3.2, 0, -4.8]} h={5.2} look={judge} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.7 }} />
  <B t={t} at={35.63} until={40.0} frame="#ce1126" lines={[{ t: "2028 PRESIDENT RUN", s: 88, c: "#ff9a9a" }, { t: "ENDED", s: 120, c: "#ffffff" }]} />
  <B t={t} at={40.1} until={44.39} frame="#fcd116" lines={[{ t: "MARCOS MUST NOMINATE", s: 80, c: "#ffffff" }, { t: "A REPLACEMENT", s: 96, c: "#fcd116" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(44.46, 50.73)} /><Room t={t} />
  <Person p={[0, 0, -4.3]} h={5.5} look={judge2} f={f} pose={{ mood: "shock", arms: "shrug" }} />
  <B t={t} at={44.56} until={47.8} frame="#fcd116" lines={[{ t: "ONLY THE 2ND OFFICIAL", s: 82, c: "#fcd116" }, { t: "CONVICTED THIS WAY", s: 82, c: "#ffffff" }]} />
  <B t={t} at={47.9} until={50.66} frame="#38b6d9" lines={[{ t: "AFTER CORONA", s: 100, c: "#ffffff" }, { t: "IN 2012", s: 110, c: "#8ae8ff" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(50.73, 60.47)} /><Room t={t} />
  <Person p={[-3.2, 0, -4.6]} h={5.2} look={judge} f={f} pose={{ mood: "angry", arms: "point", lookX: 0.7 }} />
  <Person p={[3.2, 0, -4.4]} h={5.4} look={vp} f={f} pose={{ mood: "worry", arms: "shrug", lookX: -0.6 }} />
  <B t={t} at={50.83} until={55.7} frame="#ce1126" lines={[{ t: "TWIST: NEEDED 14", s: 96, c: "#fcd116" }, { t: "OF 20 ELIGIBLE", s: 96, c: "#ffffff" }]} />
  <B t={t} at={55.8} until={60.4} frame="#fcd116" lines={[{ t: "CRITICS SAY 16", s: 100, c: "#ffffff" }, { t: "OF ALL 24 SENATORS", s: 80, c: "#ff9a9a" }]} />
</>);
const S9 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(60.47, 67.63)} /><Room t={t} />
  <Person p={[-2.8, 0, -4.4]} h={5.3} look={lawyer} f={f} pose={{ mood: "deadpan", arms: "shrug", lookX: 0.6 }} />
  <Person p={[3.2, 0, -4.8]} h={5.4} look={vp} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.7 }} />
  <B t={t} at={60.57} until={62.8} frame="#38b6d9" lines={[{ t: "SUPREME COURT MOTION", s: 80, c: "#8ae8ff" }, { t: "STILL PENDING", s: 104, c: "#ffffff" }]} />
  <B t={t} at={62.9} until={67.56} frame="#1e7a46" lines={[{ t: "DEFENSE DISAGREES,", s: 84, c: "#ffffff" }, { t: "BUT RESPECTS IT", s: 96, c: "#9ae8b8" }]} />
</>);
const S10 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 69.15, 69.6, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(67.63, 70.37)} /><Room t={t} />
    <Person p={[-3.0, 0, -4.6]} h={5.3} look={judge} f={f} pose={{ mood: "angry", arms: "point", lookX: 0.7 }} />
    <Person p={[3.0, 0, -4.4]} h={5.5} look={vp} f={f} pose={{ mood: "shock", arms: "shrug", lookX: -0.6 }} />
    <B t={t} at={67.63} until={69.05} frame="#fcd116" lines={[{ t: "JUSTICE, OR", s: 104, c: "#ffffff" }, { t: "POLITICAL PURGE?", s: 96, c: "#fcd116" }]} />
    {brandK > 0.02 ? <group position={[0, 8.6, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#101a2e" fg="#fcd116" size={130} frame="#ce1126" /></group> : null}
  </>);
};
const CUTS = [0, 5.53, 9.41, 17.34, 28.02, 35.53, 44.46, 50.73, 60.47, 67.63, 70.37];
export const TdnV95: React.FC = () => {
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
      <Grade t={t} shaft={false} tint="rgba(252,209,22,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
