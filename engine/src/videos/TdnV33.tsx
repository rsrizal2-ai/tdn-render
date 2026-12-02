// TDN v33 — "El Salvador: 564 Defendants, One Courtroom":
// On Tue 1 Dec 2026, El Salvador opened its second mass trial of the
// year — against 564 alleged leaders of the Barrio 18 gang (Reuters;
// Al Jazeera reports 563 — 565 were originally charged, two died).
// The defendants face more than 14,000 alleged crimes dating back to
// 2012, including homicide, extortion, rebellion and terrorism, in a
// 2,660-page indictment. Most appeared by video link from the CECOT
// mega-prison in Tecoluca. About 474 defendants are in custody; around
// 90 are being tried in absentia. The trial runs under the state of
// emergency in force since March 2022, under which more than 80,000
// people have been arrested; rights groups warn mass trials deny
// defendants a fair hearing. The first mass trial — 485 alleged leaders
// of the rival MS-13 gang — began in April 2026 and is still awaiting
// a verdict.
// Sources: Reuters 1 Dec 2026; BBC 1 Dec 2026; Al Jazeera 1 Dec 2026;
// Archynewsy 2 Dec 2026; CPJ/HRW/Wikipedia (crackdown totals). Verified
// 2 Dec 2026.
// CAUTION: defendants are ALLEGED leaders/members throughout; the
// 564 figure is Reuters' (Al Jazeera: 563 — noted in story.md). No
// claim about the evidence or the defence case; no verdict prediction.
// 9:16 720x1280 30fps, 2272 frames (75.64 s voiceover). Production only — parent releases.
// CUTS = [0, 5.88, 13.95, 35.47, 41.78, 56.99, 75.64].
// S1 hook / S2 the trial opens / S3 the charges /
// S4 the split / S5 the crackdown / S6 the precedent + the question
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, Calendar, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const judge: Look = { skin: "#d9a06a", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const defendant: Look = { skin: "#e8b98d", body: "#c0643a", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#1b1b2a" };
const guard: Look = { skin: "#f2c894", body: "#2f4a2a", outfit: "shirt", hair: "short", hairColor: "#3a2c1c", shoe: "#23231f" };
const lawyer: Look = { skin: "#d9a87e", body: "#7a2a3a", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#4a4a55", shoe: "#1b1b2a" };

/* ---------- scene wrapper (same pattern as TdnV25/TdnV29) ---------- */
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

/* ---------- shared props ---------- */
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
/* rows of defendants in orange, seated in the dock */
const DockRows: React.FC<{ p?: V3; rows?: number }> = ({ p = [0, 0, 0], rows = 2 }) => (
  <group position={p}>
    {Array.from({ length: rows }, (_, r) => (
      <group key={r} position={[0, 0, -r * 1.8]}>
        {[-4.6, -2.3, 0, 2.3, 4.6].map((x, i) => (
          <Box key={i} p={[x, 0.55, 0]} s={[1.9, 1.1, 0.9]} color={r === 0 ? "#c0643a" : "#a8542f"} line={2} />
        ))}
      </group>
    ))}
  </group>
);

/* =================== S1 0 – 5.88  hook: 564 defendants, one courtroom =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.6, 17.5], look: [0, 3.6, -6], fov: 60 },
  { t: 5.88, pos: [0, 4.4, 15.5], look: [0, 3.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 3.5, 4.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={4.0} color="#ffd36a" o={0.3} />
    <DockRows p={[0, 0, -6.0]} rows={2} />
    <Box p={[0, 1.1, -8.2]} s={[7.0, 2.2, 1.6]} color="#3a2c1c" line={2} />
    <Person p={[0, 0, -9.0]} h={3.6} look={judge} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Person p={[-2.6, 0, -2.6]} h={3.8} look={defendant} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4, nerv: 0.3 }} />
    <Person p={[2.6, 0, -2.6]} h={3.8} look={guard} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
    <Sign p={[0, 17.4, -12]} s={[11.2, 0.95]} text="SAN SALVADOR — DECEMBER 1" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" />
    {bK > 0.02 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "564 DEFENDANTS", s: 76, c: "#ff9a8a" }, { t: "ONE COURTROOM", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.2, -10.2]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="14 YEARS OF CHARGES" color="#c9a227" /></group> : null}
  </>);
};

/* =================== S2 5.88 – 13.95  the trial opens: second mass trial =================== */
const K2: Key[] = [
  { t: 5.88, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 13.95, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 6.0, 6.55, Easing.out(Easing.back(1.7)));
  const gK = seg(t, 11.9, 12.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[6.1, 0.08]]} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    {/* a video-link screen: defendants in prison whites/orange on screen */}
    <CanvasPlane p={[0, 7.0, -8.6]} s={[10.0, 5.6]} px={[768, 430]} frame="#38b6d9" draw={(c, W, H) => {
      c.fillStyle = "#0d2f47"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#f5f7fa"; c.textAlign = "center"; c.font = "900 44px Inter, Arial";
      c.fillText("LIVE FROM CECOT", W / 2, 60);
      for (let i = 0; i < 6; i++) {
        const x = 90 + i * 118; c.fillStyle = "#c0643a"; c.beginPath(); c.arc(x, 220, 42, 0, 7); c.fill();
        c.fillRect(x - 52, 270, 104, 90);
      }
    }} />
    <Person p={[-3.4, 0, -2.6]} h={3.85} look={judge} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.4 }} />
    <Person p={[3.4, 0, -2.6]} h={3.8} look={lawyer} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.3 }} />
    {bK > 0.02 && t < 11.9 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "SECOND MASS TRIAL", s: 64, c: "#ffd36a" }, { t: "THIS YEAR", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {gK > 0.02 ? <group position={[0, 9.6, -10.2]} scale={[gK, gK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="BARRIO 18" bg="#2a0f14" fg="#ff9a8a" size={96} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S3 13.95 – 35.47  the charges: 14,000 crimes, 2,660 pages =================== */
const K3: Key[] = [
  { t: 13.95, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 35.47, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const cK = seg(t, 14.1, 14.65, Easing.out(Easing.back(1.7)));
  const iK = seg(t, 22.1, 22.65, Easing.out(Easing.back(1.7)));
  const yK = seg(t, 27.0, 27.55, Easing.out(Easing.back(1.7)));
  const vK = seg(t, 30.6, 31.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[14.2, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#1d1426" b="#150e1d" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241430" line={0} />
    {/* the indictment: a towering stack of paper */}
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <Box key={i} p={[-3.4 + (i % 2) * 0.3, 0.35 + i * 0.7, -5.6]} s={[3.4, 0.65, 2.4]} color={i % 2 ? "#e8eef8" : "#f5f7fa"} line={1} />
    ))}
    <Box p={[3.6, 1.4, -5.6]} s={[3.0, 2.8, 1.2]} color="#2a1846" line={2} />
    <CanvasPlane p={[3.6, 3.2, -4.9]} s={[2.6, 1.4]} px={[256, 138]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#ffd36a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 64px Inter, Arial"; c.fillText("2,660", W / 2, H / 2); }} />
    <Person p={[-2.6, 0, -2.6]} h={3.85} look={lawyer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[2.6, 0, -2.6]} h={3.8} look={defendant} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.3 }} />
    <Plant p={[8.6, 0, -4.4]} />
    {cK > 0.02 && t < 22.1 ? <group position={[0, 13.6, -11]} scale={[cK, cK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "14,000+ ALLEGED", s: 68, c: "#ff9a8a" }, { t: "CRIMES", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {iK > 0.02 && t < 27.0 ? <group position={[0, 13.6, -11]} scale={[iK, iK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "2,660-PAGE", s: 72, c: "#ffd36a" }, { t: "INDICTMENT", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {yK > 0.02 && t < 30.6 ? <group position={[0, 13.6, -11]} scale={[yK, yK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "2012 — 2026", s: 76, c: "#8ae8ff" }, { t: "FOURTEEN YEARS", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {vK > 0.02 ? <group position={[0, 9.6, -10.2]} scale={[vK, vK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="VIDEO LINK FROM CECOT" bg="#101828" fg="#ffd36a" size={68} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S4 35.47 – 41.78  the split: 474 in custody, ~90 in absentia =================== */
const K4: Key[] = [
  { t: 35.47, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 41.78, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const cK = seg(t, 35.6, 36.15, Easing.out(Easing.back(1.7)));
  const aK = seg(t, 38.8, 39.35, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[38.9, 0.08]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    {/* left: defendants in custody behind bars; right: empty chairs */}
    {[-5.4, -4.2, -3.0].map((x, i) => (
      <Box key={i} p={[x, 2.4, -5.6]} s={[0.24, 4.6, 0.24]} color="#8a8f9c" line={1} />
    ))}
    <Person p={[-4.2, 0, -4.6]} h={3.8} look={defendant} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4, nerv: 0.3 }} />
    <Person p={[-5.4, 0, -4.6]} h={3.8} look={defendant} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.3, nerv: 0.3 }} />
    <Box p={[4.6, 0.8, -5.6]} s={[2.2, 1.0, 1.4]} color="#3a3a48" line={2} />
    <Box p={[4.6, 1.8, -5.6]} s={[2.2, 1.2, 0.3]} color="#3a3a48" line={2} />
    <CanvasPlane p={[4.6, 5.0, -5.6]} s={[2.4, 1.6]} px={[256, 170]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#8a8f9c"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 120px Inter, Arial"; c.fillText("?", W / 2, H / 2); }} />
    <Person p={[-1.6, 0, -2.6]} h={3.8} look={guard} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.4 }} />
    <Person p={[1.8, 0, -2.6]} h={3.8} look={lawyer} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.3 }} />
    {cK > 0.02 && t < 38.8 ? <group position={[0, 13.6, -11]} scale={[cK, cK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "474 IN CUSTODY", s: 68, c: "#8affc1" }, { t: "BEHIND BARS", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {aK > 0.02 ? <group position={[0, 13.6, -11]} scale={[aK, aK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "~90 TRIED", s: 68, c: "#ffd36a" }, { t: "IN ABSENTIA", s: 68, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 41.78 – 56.99  the crackdown: 80,000+ arrested =================== */
const K5: Key[] = [
  { t: 41.78, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 56.99, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 41.9, 42.45, Easing.out(Easing.back(1.7)));
  const aK = seg(t, 48.5, 49.05, Easing.out(Easing.back(1.7)));
  const rK = seg(t, 53.0, 53.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[48.6, 0.08]]} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#1d1426" b="#150e1d" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241430" line={0} />
    <Calendar p={[0, 7.0, -7.0]} month="MARCH" day="27" s={2.2} mark="X" markK={1} />
    <DockRows p={[0, 0, -5.2]} rows={2} />
    <Person p={[-3.4, 0, -2.6]} h={3.85} look={guard} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.4 }} />
    <Person p={[3.4, 0, -2.6]} h={3.8} look={lawyer} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.3 }} />
    {bK > 0.02 && t < 48.5 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "BUKELE'S CRACKDOWN", s: 60, c: "#ff9a8a" }, { t: "IN ITS MOST EXTREME FORM", s: 44, c: "#f5f7fa" }]} /></group> : null}
    {aK > 0.02 && t < 53.0 ? <group position={[0, 13.6, -11]} scale={[aK, aK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "80,000+ ARRESTED", s: 64, c: "#ffd36a" }, { t: "SINCE MARCH 2022", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {rK > 0.02 ? <group position={[0, 9.6, -10.2]} scale={[rK, rK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="RIGHTS GROUPS: NO FAIR HEARING" bg="#0d2f47" fg="#8ae8ff" size={60} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S6 56.99 – 75.64  the precedent + the question =================== */
const K6: Key[] = [
  { t: 56.99, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 75.64, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const mK = seg(t, 57.1, 57.65, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 70.7, 71.25, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 74.3, 74.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Box p={[0, 1.1, -8.2]} s={[7.0, 2.2, 1.6]} color="#3a2c1c" line={2} />
    <Person p={[0, 0, -9.0]} h={3.6} look={judge} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <DockRows p={[0, 0, -5.6]} rows={1} />
    <Person p={[-3.4, 0, -2.6]} h={3.85} look={defendant} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4, nerv: 0.3 }} />
    <Person p={[3.4, 0, -2.6]} h={3.8} look={lawyer} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.3 }} />
    {mK > 0.02 && t < 65.2 ? <group position={[0, 13.6, -11]} scale={[mK, mK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "FIRST TRIAL (APRIL)", s: 60, c: "#ffd36a" }, { t: "STILL NO VERDICT", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {qK > 0.02 && t < 74.3 ? <group position={[0, 13.6, -11]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "JUSTICE AT SCALE —", s: 60, c: "#8ae8ff" }, { t: "OR JUSTICE DENIED?", s: 56, c: "#ffd36a" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.0, -9.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 5.88, 13.95, 35.47, 41.78, 56.99, 75.64];
export const TdnV33: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1d2a44">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#241a12" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1d1426" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d2a44" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1d1426" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#16233a" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 5.88 ? "rgba(255,200,110,.06)" : t < 13.95 ? "rgba(255,180,90,.06)" : t < 35.47 ? "rgba(150,90,255,.06)" : t < 41.78 ? "rgba(120,170,255,.06)" : t < 56.99 ? "rgba(150,90,255,.06)" : "rgba(255,200,110,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
