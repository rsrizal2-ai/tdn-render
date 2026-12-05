// TDN v47 — "One Man Just Rewrote a Country's Constitution":
// Ethiopia's parliament approved constitutional amendments on Thursday 3 Dec
// 2026. PM Abiy Ahmed, in office since 2018, is sworn in as President on
// 9 Apr 2027 for a six-year term, eligible for one re-election — so he could
// stay in power until 2039. The 1995 constitution split the top jobs: a
// largely ceremonial president as head of state, a prime minister running the
// government. The amendment merges both jobs in one office. The package also
// deletes the explicit right for regions to secede (Article 39), loosens land
// ownership rules, and expands federal working languages from 1 to 5. Eleven
// of twelve regional councils approved it; Tigray, with no functioning
// council, did not vote. Critics say it weakens regional self-rule; supporters
// call the update overdue. Parliament still elects the president and can
// remove him with a vote of no confidence.
// Sources: CNBC Africa (Reuters) 3 Dec 2026; AP via Reflector 4 Dec 2026;
// Addis Standard 3 Dec 2026. Verified 6 Dec 2026.
// 9:16 720x1280 30fps, 2017 frames (67.16 s voiceover). Production only — parent releases.
// CUTS = [0, 9.83, 20.34, 32.01, 42.24, 53.38, 63.83, 67.16].
// S1 hook / S2 the vote / S3 two top jobs / S4 the term maths /
// S5 the package / S6 the regions / S7 close
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, Calendar, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const abiy: Look = { skin: "#6a4a2a", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#14141c", shoe: "#0c0c12" };
const mp1: Look = { skin: "#8a5a32", body: "#3a3a44", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#1c1c24", shoe: "#0c0c12" };
const mp2: Look = { skin: "#a06a3a", body: "#4d3a2c", outfit: "suit", tie: "#2fd46a", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const speaker: Look = { skin: "#d9a06a", body: "#c65a1a", outfit: "suit", tie: "#1d2f4d", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as TdnV45/TdnV46) ---------- */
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

/* ---------- shared props (same pattern as TdnV45/TdnV46) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const Stamp: React.FC<{ p: V3; w: number; text: string; color?: string }> = ({ p, w, text, color = "#e5233a" }) => (
  <group position={p} rotation={[0, 0, -0.16]}>
    <CanvasPlane p={[0, 0, 0]} s={[w, w * 0.3]} px={[1024, 307]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.strokeStyle = color; c.lineWidth = 16; c.strokeRect(14, 14, W - 28, H - 28);
      c.fillStyle = color; c.textAlign = "center"; c.textBaseline = "middle";
      let fs = 118; c.font = `900 ${fs}px Inter, Arial`;
      while (c.measureText(text).width > W - 110 && fs > 30) { fs -= 6; c.font = `900 ${fs}px Inter, Arial`; }
      c.fillText(text, W / 2, H / 2 + 4);
    }} />
  </group>
);
/* parliament hall backdrop: warm wall + Ethiopian tricolour banner */
const Hall: React.FC<{ banner?: boolean }> = ({ banner = true }) => (<>
  <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2a1f14" line={0} />
  {banner ? (<>
    <Box p={[-7.6, 9.4, -10.1]} s={[1.1, 3.4, 0.1]} color="#078930" line={0} />
    <Box p={[-6.4, 9.4, -10.1]} s={[1.1, 3.4, 0.1]} color="#fcdd09" line={0} />
    <Box p={[-5.2, 9.4, -10.1]} s={[1.1, 3.4, 0.1]} color="#da121a" line={0} />
    <Box p={[7.6, 9.4, -10.1]} s={[1.1, 3.4, 0.1]} color="#078930" line={0} />
    <Box p={[6.4, 9.4, -10.1]} s={[1.1, 3.4, 0.1]} color="#fcdd09" line={0} />
    <Box p={[5.2, 9.4, -10.1]} s={[1.1, 3.4, 0.1]} color="#da121a" line={0} />
  </>) : null}
  {/* parliament seal on the wall — fills the mid-wall void (round-1 fix);
      sits proud of the wall face (-10.2) and clear of stamps (y >= 7.3) */}
  <Ball p={[0, 5.6, -10.1]} r={1.5} color="#c9a227" ink={0.02} />
  <Ball p={[0, 5.6, -10.0]} r={0.9} color="#101828" ink={0.02} />
  <Glow p={[0, 5.6, -9.9]} r={2.6} color="#ffd36a" o={0.2} />
</>);
/* a wooden podium in front of a speaker — kept LOW so the speaker's head
   and raised arm stay visible above it (round-1 fix: tall podium hid him) */
const Podium: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 0.75, 0]} s={[2.6, 1.5, 0.9]} color="#4a3220" line={2} />
    <Box p={[0, 1.58, 0]} s={[2.9, 0.16, 1.1]} color="#6a4a2a" line={2} />
    <Box p={[0, 0.9, 0.48]} s={[1.4, 0.7, 0.06]} color="#c9a227" line={1} />
  </group>
);

/* =================== S1 0 – 9.83  hook: until 2039 =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.6, 17.5], look: [0, 3.8, -6], fov: 60 },
  { t: 9.83, pos: [0, 4.4, 15.5], look: [0, 3.8, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 2.26, 2.81, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#241a10" b="#1c140c" unit={2.6} w={60} d={52} />
    <Hall />
    <Glow p={[0, 6.5, -9.5]} r={4.0} color="#ffd36a" o={0.18} />
    <Person p={[0, 0, -3.4]} h={3.85} look={abiy} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.3 }} />
    <Podium p={[0, 0, -2.9]} />
    <Person p={[-4.2, 0, -2.6]} h={3.8} look={mp1} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[4.2, 0, -2.6]} h={3.8} look={mp2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Sign p={[0, 17.4, -12]} s={[12.4, 0.95]} text="ETHIOPIA — DEC 3" bg="#101828" fg="#ffd36a" size={72} frame="#c9a227" />
    {bK > 0.02 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "UNTIL 2039", s: 110, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.2, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.2} text="REWROTE THE CONSTITUTION" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S2 9.83 – 20.34  the vote: parliament approves =================== */
const K2: Key[] = [
  { t: 9.83, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 20.34, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 10.08, 10.63, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 13.55, 14.1, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 18.6, 19.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[10.08, 0.08]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#1a2233" b="#141a28" unit={2.6} w={60} d={52} />
    <Hall banner={false} />
    <Person p={[0, 0, -3.4]} h={3.85} look={abiy} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Podium p={[0, 0, -2.9]} />
    <Person p={[-4.2, 0, -2.6]} h={3.8} look={mp1} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.2, 0, -2.6]} h={3.8} look={mp2} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    {bK > 0.02 && t < 13.55 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#2fd46a" lines={[{ t: "PARLIAMENT VOTES YES", s: 64, c: "#8affc1" }]} /></group> : null}
    {cK > 0.02 && t < 18.6 ? <group position={[0, 13.6, -11]} scale={[cK, cK, 1]}><Calendar p={[0, 0, 0]} s={6.4} month="DEC" day="3" mark="2026" markK={1} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="PRESIDENT FROM APRIL 9" color="#c9a227" /></group> : null}
  </>);
};

/* =================== S3 20.34 – 32.01  the old system: two top jobs =================== */
const K3: Key[] = [
  { t: 20.34, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 32.01, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 20.59, 21.14, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 28.36, 28.91, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[20.59, 0.08]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#241a10" b="#1c140c" unit={2.6} w={60} d={52} />
    <Hall banner={false} />
    {/* two job tiles: ceremonial president vs prime minister */}
    <CanvasPlane p={[-3.6, 6.6, -8.6]} s={[3.1, 3.1]} px={[256, 256]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#101828"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#ffd36a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 40px Inter, Arial";
      c.fillText("PRESIDENT", W / 2, H / 2 - 34); c.font = "900 30px Inter, Arial"; c.fillStyle = "#f5f7fa";
      c.fillText("CEREMONIAL", W / 2, H / 2 + 26);
    }} />
    <CanvasPlane p={[3.6, 6.6, -8.6]} s={[3.1, 3.1]} px={[256, 256]} frame="#38b6d9" draw={(c, W, H) => {
      c.fillStyle = "#0d2f47"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#8ae8ff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 32px Inter, Arial";
      c.fillText("PRIME MINISTER", W / 2, H / 2 - 34); c.font = "900 30px Inter, Arial"; c.fillStyle = "#f5f7fa";
      c.fillText("RUNS GOVT", W / 2, H / 2 + 26);
    }} />
    <Person p={[-3.6, 0, -2.6]} h={3.7} look={speaker} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.3 }} />
    <Person p={[3.6, 0, -2.6]} h={3.7} look={abiy} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.3 }} />
    {bK > 0.02 && t < 28.36 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "TWO TOP JOBS", s: 72, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="NOW ONE OFFICE" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S4 32.01 – 42.24  the term maths: six years, twice =================== */
const K4: Key[] = [
  { t: 32.01, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 42.24, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 32.26, 32.81, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 36.19, 36.74, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 37.36, 37.91, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[32.26, 0.08]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#1a2233" b="#141a28" unit={2.6} w={60} d={52} />
    <Hall />
    <Person p={[0, 0, -3.4]} h={3.85} look={abiy} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Podium p={[0, 0, -2.9]} />
    <Person p={[-4.2, 0, -2.6]} h={3.8} look={mp1} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[4.2, 0, -2.6]} h={3.8} look={mp2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 36.19 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "SIX YEARS, TWO TERMS", s: 56, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 && t < 37.36 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="UNTIL 2039" color="#c9a227" /></group> : null}
    {b2K > 0.02 ? <group position={[0, 13.6, -11]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "PARLIAMENT CAN REMOVE HIM", s: 52, c: "#8ae8ff" }]} /></group> : null}
  </>);
};

/* =================== S5 42.24 – 53.38  the package goes further =================== */
const K5: Key[] = [
  { t: 42.24, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 53.38, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 42.49, 43.04, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 46.81, 47.36, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 49.89, 50.44, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[42.49, 0.08]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#241a10" b="#1c140c" unit={2.6} w={60} d={52} />
    <Hall />
    <Person p={[-4.2, 0, -2.6]} h={3.85} look={mp1} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5 }} />
    <Person p={[4.2, 0, -2.6]} h={3.8} look={mp2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Person p={[0, 0, -3.4]} h={3.85} look={abiy} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.3 }} />
    <Podium p={[0, 0, -2.9]} />
    {bK > 0.02 && t < 46.81 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "THE PACKAGE GOES FURTHER", s: 52, c: "#ff6a7a" }]} /></group> : null}
    {sK > 0.02 && t < 49.89 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="NO SECESSION" color="#e5233a" /></group> : null}
    {b2K > 0.02 ? <group position={[0, 13.6, -11]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#2fd46a" lines={[{ t: "1 TO 5 LANGUAGES", s: 68, c: "#8affc1" }]} /></group> : null}
  </>);
};

/* =================== S6 53.38 – 63.83  the regions: 11 of 12, Tigray out =================== */
const K6: Key[] = [
  { t: 53.38, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 63.83, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 53.63, 54.18, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 55.86, 56.41, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 58.93, 59.48, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[53.63, 0.08]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#1a2233" b="#141a28" unit={2.6} w={60} d={52} />
    <Hall banner={false} />
    <Person p={[-4.2, 0, -2.6]} h={3.85} look={mp1} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.2, 0, -2.6]} h={3.8} look={mp2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
    <Person p={[0, 0, -3.4]} h={3.85} look={abiy} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.3 }} />
    <Podium p={[0, 0, -2.9]} />
    {bK > 0.02 && t < 55.86 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#2fd46a" lines={[{ t: "11 OF 12 SAID YES", s: 64, c: "#8affc1" }]} /></group> : null}
    {sK > 0.02 && t < 58.93 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="TIGRAY DID NOT VOTE" color="#e5233a" /></group> : null}
    {b2K > 0.02 ? <group position={[0, 13.6, -11]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "CRITICS: WEAKENS SELF-RULE", s: 48, c: "#ff6a7a" }]} /></group> : null}
  </>);
};

/* =================== S7 63.83 – 67.16  close: supporters call it overdue =================== */
const K7: Key[] = [
  { t: 63.83, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 67.16, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 64.08, 64.63, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 66.3, 66.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#241a10" b="#1c140c" unit={2.6} w={60} d={52} />
    <Hall />
    <Person p={[0, 0, -3.4]} h={3.85} look={abiy} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.3 }} />
    <Podium p={[0, 0, -2.9]} />
    <Person p={[-4.2, 0, -2.6]} h={3.8} look={mp1} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[4.2, 0, -2.6]} h={3.8} look={mp2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 66.3 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#2fd46a" lines={[{ t: "SUPPORTERS: OVERDUE", s: 64, c: "#8affc1" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.0, -9.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 9.83, 20.34, 32.01, 42.24, 53.38, 63.83, 67.16];
export const TdnV47: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1c140c">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#141a28" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1c140c" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#141a28" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1c140c" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#141a28" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#1c140c" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 9.83 ? "rgba(255,200,110,.06)" : t < 20.34 ? "rgba(120,190,255,.06)" : t < 32.01 ? "rgba(255,200,110,.06)" : t < 42.24 ? "rgba(120,190,255,.06)" : t < 53.38 ? "rgba(255,200,110,.06)" : t < 63.83 ? "rgba(120,190,255,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
