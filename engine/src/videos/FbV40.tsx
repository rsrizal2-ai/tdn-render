// FB REEL #40 — "Six Months in Prison. $2.25 Million. One Diary."
// FB 16:00 slot, premake 6 Dec 2026. Story: former national security
// adviser John Bolton, 78, was sentenced Friday 4 Dec 2026 in Greenbelt,
// Maryland, by Judge Theodore D. Chuang to six months in federal prison
// for mishandling classified information. He pleaded guilty in June 2026
// to one count of unlawfully retaining national defense information after
// an 18-count indictment in Oct 2025. He sent 1,000+ pages of diary-like
// notes from his time as Trump's national security adviser (Apr 2018–
// Sep 2019) to his wife and daughter via personal email and messaging
// apps; the notes held top-secret national defense information and fed
// his memoir "The Room Where It Happened". His personal email was later
// hacked by someone linked to Iran. Prosecutors asked for five years;
// Bolton asked for probation. The judge said the exposure could cause
// "grave damage" to national security. Sentence also: $2.25 million fine
// (equal to his book proceeds) payable within 90 days, forfeiture of his
// government pension and health care, 100 hours of community service,
// self-surrender 8 Feb 2027. Trump celebrated on Truth Social, calling
// Bolton "a total sleazebag".
// Verified 6 Dec 2026: CNN (4 Dec), WSJ (4 Dec), USA Today (4 Dec),
// NY Post (4 Dec — self-surrender, 90 days, community service),
// FactCheck.org + Britannica (18-count indictment, Oct 2025).
// Claims NOT used: none dropped — every assigned claim verified in
// >=2 independent trusted sources. "Grave damage" is the judge's words
// (WSJ). The Trump quote is verbatim (CNN/WSJ). No victim is named
// beyond public figures; no allegation is stated as fact beyond the
// guilty plea and the court's findings.
// 9:16 720x1280 30fps, 1388 frames (46.17 s voiceover). Production only — parent releases.
// CUTS = [0, 7.18, 11.82, 16.96, 22.76, 29.06, 32.52, 39.72, 46.17].
// S1 hook prison + $2.25M + one diary / S2 adviser, 17 months writing /
// S3 1,000+ pages to family / S4 PAYOFF MIDDLE: top secret, hacked by Iran link /
// S5 five years vs probation, judge gives six months / S6 grave damage, sorry /
// S7 the fine, pension gone, 100 hours service / S8 closing question.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Building } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const bolton: Look = { skin: "#e8b98d", body: "#1d2f4d", outfit: "suit", tie: "#c0392b", hair: "short", hairColor: "#c9c9cf", shoe: "#0c0c12" };
const judge: Look = { skin: "#d9a06a", body: "#1a1a22", outfit: "suit", tie: "#f5f7fa", hair: "short", hairColor: "#8a8a92", shoe: "#0c0c12" };
const wife: Look = { skin: "#d9a06a", body: "#7a2a4a", outfit: "shirt", shirt: "#ffd36a", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const daughter: Look = { skin: "#e8b98d", body: "#2a5e8f", outfit: "shirt", shirt: "#8ae8ff", hair: "bob", hairColor: "#4a3220", shoe: "#0c0c12" };
const reporter: Look = { skin: "#d9a06a", body: "#2a5e8f", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const hacker: Look = { skin: "#c98f5f", body: "#6a2a2a", outfit: "shirt", shirt: "#8a3535", hair: "short", hairColor: "#0c0c12", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV39) ---------- */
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

/* ---------- shared props (same as FbV39) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);

/* =================== S1 0 – 7.18  hook: six months, $2.25M, one diary =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 7.18, pos: [0, 4.2, 16.6], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.31, 0.86, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 1.57, 2.12, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.12], [1.7, 0.1]]} />
    <Lights warm="#ffd9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* courthouse steps at dusk: columns, a giant diary on a pedestal, iron gate */}
    <Box p={[-8.6, 3.4, -9.4]} s={[1.4, 6.8, 1.4]} color="#3a2a18" line={2} />
    <Box p={[8.6, 3.4, -9.4]} s={[1.4, 6.8, 1.4]} color="#3a2a18" line={2} />
    <Box p={[0, 0.9, -7.8]} s={[4.6, 1.8, 2.6]} color="#5e4020" line={2} />
    <Box p={[0, 2.2, -7.8]} s={[3.4, 2.2, 0.3]} color="#8a6a2a" line={2} />
    <Box p={[0, 2.2, -7.6]} s={[2.8, 1.6, 0.1]} color="#f5f7fa" line={1} />
    <Box p={[-5.6, 1.6, -8.6]} s={[0.3, 3.2, 0.3]} color="#2c2c38" line={1} />
    <Box p={[5.6, 1.6, -8.6]} s={[0.3, 3.2, 0.3]} color="#2c2c38" line={1} />
    <Box p={[0, 3.1, -8.6]} s={[11.5, 0.3, 0.3]} color="#2c2c38" line={1} />
    <Person p={[-4.6, 0, -4.2]} h={3.7} look={bolton} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, sweat: 0.5 }} />
    <Person p={[4.6, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 && t < 1.5 ? <group position={[0, 12.7, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#2a0d05" frame="#e5233a" lines={[{ t: "SIX MONTHS", s: 128, c: "#ff6a5a" }, { t: "IN PRISON", s: 128, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.7, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "$2.25 MILLION", s: 108, c: "#ffd36a" }, { t: "ONE DIARY", s: 104, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 7.18 – 11.82  adviser: seventeen months writing =================== */
const K2: Key[] = [
  { t: 7.18, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 11.82, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const sK = seg(t, 7.43, 7.98, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 9.1, 9.65, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[7.6, 0.08], [9.3, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1a2c44" b="#142238" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#22344e" line={0} />
    {/* the White House office: desk, flags, shelves of books, a lamp glow */}
    <Box p={[-7.6, 2.6, -9.2]} s={[0.35, 5.2, 0.35]} color="#c9a227" line={1} />
    <Box p={[-7.6, 4.6, -9.2]} s={[2.6, 1.6, 0.2]} color="#c0392b" line={1} />
    <Box p={[7.6, 2.6, -9.2]} s={[0.35, 5.2, 0.35]} color="#c9a227" line={1} />
    <Box p={[7.6, 4.6, -9.2]} s={[2.6, 1.6, 0.2]} color="#2a5e8f" line={1} />
    <Box p={[0, 1.5, -7.6]} s={[10.0, 0.5, 3.0]} color="#5e4020" line={2} />
    <Box p={[-4.2, 0.75, -7.6]} s={[0.5, 1.5, 0.5]} color="#3a2a18" line={1} />
    <Box p={[4.2, 0.75, -7.6]} s={[0.5, 1.5, 0.5]} color="#3a2a18" line={1} />
    <Box p={[0, 1.85, -7.6]} s={[2.6, 0.14, 1.8]} color="#f5f7fa" line={1} />
    <Glow p={[0, 3.2, -7.6]} r={2.2} color="#ffd36a" o={0.4} />
    <Person p={[0, 0, -6.4]} h={3.7} look={bolton} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0 }} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={wife} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5 }} />
    {sK > 0.02 && t < 8.85 ? <group position={[0, 9.9, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.0, 0.95]} text="TRUMP'S NATIONAL SECURITY ADVISER" bg="#101828" fg="#8ae8ff" size={44} frame="#38b6d9" /></group> : null}
    {bK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "17 MONTHS", s: 116, c: "#ffd36a" }, { t: "EVERYTHING WRITTEN DOWN", s: 52, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 11.82 – 16.96  1,000+ pages sent to his family =================== */
const K3: Key[] = [
  { t: 11.82, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 16.96, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 12.07, 12.62, Easing.out(Easing.back(1.7)));
  const drift = seg(t, 12.0, 16.5, Easing.out(Easing.cubic));
  return (<>
    <Cam t={t} keys={K3} impacts={[[12.2, 0.08]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#2c2a1a" b="#222014" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3a341e" line={0} />
    {/* a desk stacked with paper: pages drift from Bolton to his wife and daughter */}
    <Box p={[0, 1.5, -7.6]} s={[10.0, 0.5, 3.0]} color="#5e4020" line={2} />
    <Box p={[-3.4, 1.9, -7.6]} s={[2.4, 0.3, 1.6]} color="#f5f7fa" line={1} />
    <Box p={[-3.4, 2.2, -7.6]} s={[2.4, 0.3, 1.6]} color="#e8eef7" line={1} />
    <Box p={[3.4, 1.9, -7.6]} s={[2.4, 0.3, 1.6]} color="#f5f7fa" line={1} />
    <Box p={[-2.2 + 4.4 * drift, 3.4 + 0.6 * Math.sin(drift * 6), -6.6]} s={[1.1, 1.5, 0.08]} color="#f5f7fa" line={1} />
    <Box p={[1.8 - 3.6 * drift, 3.0 + 0.6 * Math.sin(drift * 6 + 2), -6.2]} s={[1.1, 1.5, 0.08]} color="#e8eef7" line={1} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={bolton} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[1.8, 0, -5.0]} h={3.5} look={wife} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.5} look={daughter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "1,000+ PAGES", s: 108, c: "#ffd36a" }, { t: "SENT TO HIS FAMILY", s: 60, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 16.96 – 22.76  PAYOFF MIDDLE: top secret, hacked =================== */
const K4: Key[] = [
  { t: 16.96, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 22.76, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 17.9, 18.45, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 21.0, 21.55, Easing.out(Easing.back(1.7)));
  const hack = seg(t, 21.0, 21.3, Easing.out(Easing.cubic)) * (1 - seg(t, 21.9, 22.6, Easing.out(Easing.cubic)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[18.1, 0.09], [21.2, 0.16]]} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#1a1214" b="#120d0f" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241619" line={0} />
    {/* the hack: a laptop glowing red, a hooded figure, diary pages turning red */}
    <Glow p={[0, 3.4, -7.0]} r={2.4 + 3.0 * hack} color="#ff3b30" o={0.45 + 0.5 * hack} />
    <Glow p={[0, 2.2, -6.0]} r={2.0} color="#ff8a7a" o={0.3} />
    <Box p={[0, 1.5, -7.6]} s={[6.0, 0.5, 3.0]} color="#1c1c22" line={2} />
    <Box p={[0, 2.9, -8.2]} s={[5.2, 3.2, 0.25]} color="#101828" line={2} />
    <Box p={[0, 2.9, -8.0]} s={[4.6, 2.6, 0.1]} color={hack > 0.4 ? "#e5233a" : "#3a7ac9"} line={0} />
    <Box p={[-4.6, 2.0, -7.2]} s={[1.1, 1.5, 0.08]} color="#f5f7fa" line={1} />
    <Box p={[4.6, 2.0, -7.2]} s={[1.1, 1.5, 0.08]} color={hack > 0.4 ? "#e5233a" : "#f5f7fa"} line={1} />
    <Person p={[0, 0, -6.4]} h={3.7} look={hacker} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0 }} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={bolton} f={f} pose={{ mood: "worry", arms: "head", lookX: 0.5, sweat: 0.7 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 && t < 20.75 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "TOP SECRET", s: 128, c: "#ff6a5a" }, { t: "NATIONAL DEFENSE INFORMATION", s: 40, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "HACKED", s: 132, c: "#ff6a5a" }, { t: "LINKED TO IRAN", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 22.76 – 29.06  five years vs probation, judge gives six months =================== */
const K5: Key[] = [
  { t: 22.76, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 29.06, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 23.01, 23.56, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 26.75, 27.3, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[23.2, 0.09], [26.9, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1a2c44" b="#142238" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#22344e" line={0} />
    {/* the courtroom: the judge's bench, scales of justice, flags */}
    <Box p={[-7.6, 2.6, -9.2]} s={[0.35, 5.2, 0.35]} color="#c9a227" line={1} />
    <Box p={[-7.6, 4.6, -9.2]} s={[2.6, 1.6, 0.2]} color="#c0392b" line={1} />
    <Box p={[7.6, 2.6, -9.2]} s={[0.35, 5.2, 0.35]} color="#c9a227" line={1} />
    <Box p={[7.6, 4.6, -9.2]} s={[2.6, 1.6, 0.2]} color="#2a5e8f" line={1} />
    <Box p={[0, 1.6, -7.8]} s={[9.0, 0.5, 3.0]} color="#3a2a18" line={2} />
    <Box p={[0, 3.4, -8.4]} s={[0.3, 2.6, 0.3]} color="#c9a227" line={1} />
    <Box p={[-1.6, 2.4, -8.4]} s={[1.6, 0.2, 0.2]} color="#c9a227" line={1} />
    <Box p={[1.6, 2.4, -8.4]} s={[1.6, 0.2, 0.2]} color="#c9a227" line={1} />
    <Person p={[0, 0, -6.4]} h={3.7} look={judge} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: 0 }} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={bolton} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, sweat: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 && t < 26.5 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "5 YEARS vs PROBATION", s: 76, c: "#ffd36a" }, { t: "PROSECUTORS vs BOLTON", s: 48, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "JUDGE CHUANG", s: 96, c: "#ff6a5a" }, { t: "SIX MONTHS", s: 96, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 29.06 – 32.52  grave damage, he said he was sorry =================== */
const K6: Key[] = [
  { t: 29.06, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 32.52, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 30.04, 30.59, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 31.35, 31.9, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[30.2, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* the gavel falls: judge at the bench, a gavel on the desk */}
    <Box p={[0, 1.6, -7.8]} s={[9.0, 0.5, 3.0]} color="#3a2a18" line={2} />
    <Box p={[1.8, 1.95, -7.6]} s={[1.2, 0.18, 1.2]} color="#5e4020" line={1} />
    <Box p={[1.8, 2.2, -7.6]} s={[0.9, 0.3, 0.3]} color="#8a6a2a" line={1} />
    <Person p={[0, 0, -6.4]} h={3.7} look={judge} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: 0 }} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={bolton} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, sweat: 0.6 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={wife} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "GRAVE DAMAGE", s: 116, c: "#ff6a5a" }, { t: "THE JUDGE WARNED", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.9, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="HE SAID HE WAS SORRY" bg="#101828" fg="#8ae8ff" size={56} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S7 32.52 – 39.72  the fine, pension gone, 100 hours =================== */
const K7: Key[] = [
  { t: 32.52, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 39.72, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 33.4, 33.95, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 36.69, 37.24, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[33.6, 0.09]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#1c2c14" b="#14210e" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#24361a" line={0} />
    {/* the bill: a giant cheque, pension papers stamped GONE, a service vest */}
    <Box p={[0, 2.2, -7.8]} s={[7.6, 3.4, 0.3]} color="#f5f7fa" line={2} />
    <Box p={[0, 2.2, -7.6]} s={[6.8, 0.5, 0.1]} color="#2a5e8f" line={0} />
    <Box p={[-4.8, 0.9, -6.6]} s={[1.8, 2.4, 0.2]} color="#e8eef7" line={1} />
    <Box p={[-4.8, 1.6, -6.4]} s={[1.4, 0.5, 0.1]} color="#e5233a" line={0} />
    <Box p={[4.8, 0.9, -6.6]} s={[1.8, 2.4, 0.2]} color="#ffd36a" line={1} />
    <Person p={[0, 0, -6.4]} h={3.7} look={bolton} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0, sweat: 0.5 }} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={daughter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "$2.25 MILLION", s: 112, c: "#ffd36a" }, { t: "HIS BOOK MONEY", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.9, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="PENSION GONE • 100 HOURS SERVICE" bg="#2a0d05" fg="#ffb37a" size={44} frame="#e5632a" /></group> : null}
  </>);
};

/* =================== S8 39.72 – 46.17  closing: was the price fair? =================== */
const K8: Key[] = [
  { t: 39.72, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 46.17, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S8 = ({ t, f }: Ctx) => {
  const bK = seg(t, 41.98, 42.53, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 43.78, 44.33, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 44.79, 45.34, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[0, 6.8, -10.6]} r={4.4} color="#ff8a3c" o={0.4} />
    {/* dawn at the prison gate — brand sign sits high at y=8.2, clear of every roofline (fb26 lesson) */}
    <Box p={[-5.6, 1.6, -8.6]} s={[0.5, 3.2, 0.5]} color="#565664" line={1} />
    <Box p={[5.6, 1.6, -8.6]} s={[0.5, 3.2, 0.5]} color="#565664" line={1} />
    <Box p={[0, 3.1, -8.6]} s={[11.5, 0.4, 0.4]} color="#565664" line={1} />
    <Box p={[0, 1.5, -8.6]} s={[11.5, 0.35, 0.35]} color="#565664" line={1} />
    <Box p={[0, 2.3, -8.4]} s={[3.2, 1.1, 0.15]} color="#101828" line={1} />
    <Box p={[0, 2.3, -8.3]} s={[2.8, 0.7, 0.1]} color="#c9a227" line={0} />
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Building p={[0, 0, -13]} s={[4.2, 5.0, 3]} color="#1a2440" seed={11} />
    <Person p={[-5.2, 0, -5.2]} h={3.85} look={reporter} f={f} pose={{ mood: "smile", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.2, 0, -5.2]} h={3.85} look={wife} f={f} pose={{ mood: "smile", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 43.78 ? <group position={[0, 12.6, -10.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#ff7a2a" lines={[{ t: "ONE DIARY.", s: 96, c: "#f5f7fa" }, { t: "SIX MONTHS.", s: 96, c: "#ffb37a" }]} /></group> : null}
    {sK > 0.02 && t < 44.54 ? <group position={[0, 9.6, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="WAS THE PRICE FAIR?" bg="#101828" fg="#8ae8ff" size={54} frame="#38b6d9" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 7.18, 11.82, 16.96, 22.76, 29.06, 32.52, 39.72, 46.17];
export const FbV40: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#200b06">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1a2c44" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#2c2a1a" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1f0d0f">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0e1424" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0d1526" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#14210e" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0c1626">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 7.18 ? "rgba(255,110,60,.07)" : t < 11.82 ? "rgba(120,190,255,.05)" : t < 16.96 ? "rgba(255,200,110,.05)" : t < 22.76 ? "rgba(255,60,60,.07)" : t < 29.06 ? "rgba(120,190,255,.05)" : t < 32.52 ? "rgba(255,110,60,.07)" : t < 39.72 ? "rgba(255,200,110,.05)" : "rgba(255,160,80,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
