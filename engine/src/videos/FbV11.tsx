// FB REEL #11 — "Four Hundred Nineteen to Four. The House Voted to Force Out the Epstein Files":
// On Tue 1 Dec 2026 the House passed the Epstein Files Transparency Act II, 419-4.
// Only four Republicans voted no: Clay Higgins, Tom McClintock, John Rutherford, Pete Sessions.
// The bill, led by Rep. Thomas Massie (R-KY), lets survivors, state attorneys general and
// members of Congress sue the Justice Department over files it withheld or redacted.
// Survivors could get their own unredacted FBI reports. The first law forced out ~3.5M pages;
// ~2.5M pages are still hidden and many released pages are heavily redacted. The Justice
// Department says it complied and calls the new bill deeply flawed. The bill now heads to
// the Senate and needs President Trump's signature before Congress adjourns.
// Sources: CNN 1 Dec 2026; USA Today 1 Dec 2026; WSJ 1 Dec 2026; The Times 1 Dec 2026.
// CAUTION: Epstein is framed only as "the late convicted sex offender" — no uncharged person
// is named, no victim is identified, no graphic detail. "Deeply flawed" is the DOJ's own
// characterisation, attributed on screen. 419-4 and the four no-votes per CNN/USA Today.
// 9:16 720x1280 30fps, 1328 frames (44.17 s voiceover). Production only — parent releases.
// CUTS = [0, 4.04, 10.69, 22.67, 30.61, 39.47, 44.17].
// S1 hook / S2 the vote / S3 the bill / S4 the numbers / S5 DOJ + Senate / S6 closing
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const rep1: Look = { skin: "#e8b98d", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const rep2: Look = { skin: "#d9a06a", body: "#5e2a2a", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const rep3: Look = { skin: "#f2c894", body: "#2a3a5e", outfit: "suit", tie: "#2fd46a", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const lawyer: Look = { skin: "#c98f5f", body: "#1d2f4d", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV08) ---------- */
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

/* ---------- shared props (same as FbV08) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
/* a Capitol dome: drum + dome + flag pole */
const Dome: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Cyl p={[0, 0.8, 0]} rt={2.6} rb={2.6} h={1.6} color="#f5f7fa" line={2} />
    <Cyl p={[0, 2.4, 0]} rt={0.6} rb={2.6} h={1.6} color="#f5f7fa" line={2} />
    <Cyl p={[0, 3.6, 0]} rt={0.08} h={1.2} color="#2c2c38" line={2} />
    <Box p={[0, 4.2, 0]} s={[0.7, 0.45, 0.05]} color="#e5233a" line={2} />
  </group>
);
/* a stack of paper files, some with black redaction bars */
const FileStack: React.FC<{ p: V3; n?: number; redacted?: boolean }> = ({ p, n = 5, redacted = false }) => (
  <group position={p}>
    {Array.from({ length: n }).map((_, i) => (
      <Box key={i} p={[0, 0.35 + i * 0.7, 0]} s={[3.4, 0.6, 2.4]} color={i % 2 ? "#e8e4da" : "#f5f7fa"} line={2} />
    ))}
    {redacted ? <CanvasPlane p={[0, 0.35 + (n - 1) * 0.7 + 0.35, 0]} s={[3.0, 0.5]} px={[512, 85]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.fillStyle = "#14141f"; c.fillRect(20, 20, W - 40, H - 40);
    }} /> : null}
  </group>
);

/* =================== S1 0 – 4.04  hook: 419 to 4 =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 4.04, pos: [0, 4.2, 16.0], look: [0, 4.4, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 1.6, 2.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    {/* the Capitol: dome behind, columns, representatives at their desks */}
    <Dome p={[0, 4.6, -7.6]} />
    <Box p={[-8.2, 2.2, -6.4]} s={[1.0, 4.4, 1.0]} color="#f5f7fa" line={2} />
    <Box p={[8.2, 2.2, -6.4]} s={[1.0, 4.4, 1.0]} color="#f5f7fa" line={2} />
    <Box p={[-4.2, 1.0, -5.2]} s={[4.4, 2.0, 2.2]} color="#5a3a1e" line={2} />
    <Box p={[4.2, 1.0, -5.2]} s={[4.4, 2.0, 2.2]} color="#5a3a1e" line={2} />
    <Person p={[-4.2, 0, -3.4]} h={3.85} look={rep1} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.2, 0, -3.4]} h={3.7} look={rep2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Person p={[0, 0, -4.4]} h={3.85} look={rep3} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    {bK > 0.02 && t < 1.53 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "419 TO 4", s: 120, c: "#ff9a8a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 13.4, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="LATE CONVICTED SEX OFFENDER" bg="#101828" fg="#8ae8ff" size={62} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S2 4.04 – 10.69  the vote: Act II, 419-4, four no votes =================== */
const K2: Key[] = [
  { t: 4.04, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 10.69, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 4.2, 4.75, Easing.out(Easing.back(1.7)));
  const vK = seg(t, 7.9, 8.45, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 9.3, 9.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[7.9, 0.09]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#0f2a1e" b="#0b2016" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#14301f" line={0} />
    {/* the House chamber: a vote tally board, green for yes, red for no */}
    <CanvasPlane p={[0, 8.6, -9.8]} s={[10.0, 3.0]} px={[1024, 307]} frame="#2fd46a" draw={(c, W, H) => {
      c.fillStyle = "#101828"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#2fd46a"; c.fillRect(40, 60, 580, 90);
      c.fillStyle = "#e5233a"; c.fillRect(40, 180, 60, 90);
      c.fillStyle = "#f5f7fa"; c.font = "900 64px Inter, Arial"; c.textAlign = "left"; c.textBaseline = "middle";
      c.fillText("YES 419", 660, 105); c.fillText("NO 4", 150, 225);
    }} />
    <Box p={[0, 0.6, -6.0]} s={[10.0, 1.2, 3.0]} color="#2c2c38" line={2} />
    <Person p={[-3.4, 1.2, -5.6]} h={3.85} look={rep1} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[3.4, 1.2, -5.6]} h={3.7} look={rep2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Person p={[0, 0, -4.0]} h={3.7} look={rep3} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Glow p={[0, 7.0, -9.0]} r={5.0} color="#2fd46a" o={0.18} />
    {bK > 0.02 && t < 7.74 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#2fd46a" lines={[{ t: "EPSTEIN FILES", s: 72, c: "#8affc1" }, { t: "TRANSPARENCY ACT II", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {vK > 0.02 && t < 9.15 ? <group position={[0, 13.4, -10.4]} scale={[vK, vK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "419 TO 4", s: 110, c: "#ff9a8a" }]} /></group> : null}
    {nK > 0.02 ? <group position={[0, 7.2, -9.6]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "FOUR REPUBLICANS", s: 68, c: "#ff9a8a" }, { t: "VOTED NO", s: 68, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 10.69 – 22.67  the bill: sue the DOJ, survivors' FBI reports =================== */
const K3: Key[] = [
  { t: 10.69, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 22.67, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 10.9, 11.45, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 17.0, 17.55, Easing.out(Easing.back(1.7)));
  const fK = seg(t, 20.0, 20.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[17.0, 0.08]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="marble" a="#3a3a48" b="#2c2c38" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2c2c38" line={0} />
    {/* a courthouse: columns, a gavel on the bench, files on the desk */}
    <Box p={[-8.2, 2.2, -6.4]} s={[1.0, 4.4, 1.0]} color="#f5f7fa" line={2} />
    <Box p={[8.2, 2.2, -6.4]} s={[1.0, 4.4, 1.0]} color="#f5f7fa" line={2} />
    <Box p={[0, 1.0, -5.2]} s={[9.0, 2.0, 2.4]} color="#5a3a1e" line={2} />
    <Box p={[-3.2, 2.5, -5.0]} s={[2.6, 1.0, 1.6]} color="#2c2c38" line={2} />
    <FileStack p={[3.4, 2.0, -5.0]} n={4} />
    <Person p={[-2.2, 0, -3.4]} h={3.85} look={lawyer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[1.2, 0, -3.4]} h={3.7} look={rep1} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Person p={[5.8, 0, -4.4]} h={3.7} look={rep3} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 16.66 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "SUE THE", s: 84, c: "#ffd36a" }, { t: "JUSTICE DEPARTMENT", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 19.85 ? <group position={[0, 7.2, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.4, 0.95]} text="SURVIVORS CAN SUE" bg="#0d2f1a" fg="#8affc1" size={76} frame="#2fd46a" /></group> : null}
    {fK > 0.02 ? <group position={[0, 7.2, -9.6]} scale={[fK, fK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "UNREDACTED", s: 76, c: "#8ae8ff" }, { t: "FBI REPORTS", s: 76, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 22.67 – 30.61  the numbers: 3.5M out, 2.5M hidden =================== */
const K4: Key[] = [
  { t: 22.67, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 30.61, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const rK = seg(t, 22.8, 23.35, Easing.out(Easing.back(1.7)));
  const hK = seg(t, 26.0, 26.55, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 29.0, 29.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[26.0, 0.1]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#2c2c38" b="#1d1d28" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3a3a48" line={0} />
    {/* an archive room: tall paper stacks, the hidden pile blacked out */}
    <FileStack p={[-5.2, 0, -5.0]} n={6} />
    <FileStack p={[5.2, 0, -5.0]} n={4} redacted />
    <FileStack p={[0, 0, -6.2]} n={5} />
    <Person p={[-2.4, 0, -3.4]} h={3.85} look={rep2} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4, hunch: 0.3 }} />
    <Person p={[2.4, 0, -3.4]} h={3.7} look={lawyer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    {rK > 0.02 && t < 25.81 ? <group position={[0, 13.4, -10.4]} scale={[rK, rK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "3.5 MILLION PAGES", s: 64, c: "#8affc1" }, { t: "RELEASED", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {hK > 0.02 && t < 28.48 ? <group position={[0, 13.4, -10.4]} scale={[hK, hK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "2.5 MILLION", s: 76, c: "#ff9a8a" }, { t: "STILL HIDDEN", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {bK > 0.02 ? <group position={[0, 7.2, -9.6]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="MANY PAGES BLACKED OUT" bg="#101828" fg="#ffd36a" size={66} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S5 30.61 – 39.47  DOJ replies, then the Senate =================== */
const K5: Key[] = [
  { t: 30.61, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 39.47, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const cK = seg(t, 30.8, 31.35, Easing.out(Easing.back(1.7)));
  const fK = seg(t, 33.0, 33.55, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 35.1, 35.65, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[33.0, 0.08]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* the Justice Department facade: columns and a JUSTICE sign */}
    <Box p={[-8.2, 2.2, -6.4]} s={[1.0, 4.4, 1.0]} color="#f5f7fa" line={2} />
    <Box p={[8.2, 2.2, -6.4]} s={[1.0, 4.4, 1.0]} color="#f5f7fa" line={2} />
    <Box p={[-4.2, 2.2, -6.4]} s={[1.0, 4.4, 1.0]} color="#f5f7fa" line={2} />
    <Box p={[4.2, 2.2, -6.4]} s={[1.0, 4.4, 1.0]} color="#f5f7fa" line={2} />
    <CanvasPlane p={[0, 6.8, -6.2]} s={[8.0, 1.4]} px={[1024, 179]} draw={(c, W, H) => {
      c.fillStyle = "#101828"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#f5f7fa"; c.font = "900 92px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("JUSTICE", W / 2, H / 2);
    }} />
    <Box p={[0, 1.0, -5.2]} s={[9.0, 2.0, 2.4]} color="#5a3a1e" line={2} />
    <Person p={[-2.6, 0, -3.4]} h={3.85} look={lawyer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[2.6, 0, -3.4]} h={3.7} look={rep1} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {cK > 0.02 && t < 32.7 ? <group position={[0, 13.4, -10.4]} scale={[cK, cK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#38b6d9" lines={[{ t: "DOJ: WE COMPLIED", s: 68, c: "#8ae8ff" }]} /></group> : null}
    {fK > 0.02 && t < 34.96 ? <group position={[0, 13.4, -10.4]} scale={[fK, fK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "CALLS IT", s: 76, c: "#ff9a8a" }, { t: "DEEPLY FLAWED", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 10.5, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[10.4, 0.95]} text="NOW TO THE SENATE" bg="#0d2f1a" fg="#8affc1" size={80} frame="#2fd46a" /></group> : null}
  </>);
};

/* =================== S6 39.47 – 44.17  closing: will the files come out? =================== */
const K6: Key[] = [
  { t: 39.47, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 44.17, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const vK = seg(t, 39.6, 40.15, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 41.2, 41.75, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 43.0, 43.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#0c1626" b="#0a1220" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16233a" line={0} />
    {/* the Capitol at dusk: dome glowing, files stacked at its base */}
    <Dome p={[0, 4.6, -7.6]} />
    <FileStack p={[-5.6, 0, -5.0]} n={4} />
    <FileStack p={[5.6, 0, -5.0]} n={4} redacted />
    <Person p={[0, 0, -3.4]} h={3.85} look={rep1} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Glow p={[0, 7.0, -8.0]} r={5.0} color="#ffd36a" o={0.2} />
    {vK > 0.02 && t < 41.07 ? <group position={[0, 13.4, -10.4]} scale={[vK, vK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "419 TO 4", s: 110, c: "#ff9a8a" }]} /></group> : null}
    {qK > 0.02 && t < 42.85 ? <group position={[0, 13.4, -10.4]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "WILL THE FILES", s: 68, c: "#ffd36a" }, { t: "FINALLY COME OUT?", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 13.4, -9.4]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 4.04, 10.69, 22.67, 30.61, 39.47, 44.17];
export const FbV11: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1424">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0b2016" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1d1d28" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d1d28" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#121c30" trans="flash">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1220" trans="whip">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 4.04 ? "rgba(255,200,110,.06)" : t < 10.69 ? "rgba(90,220,140,.06)" : t < 22.67 ? "rgba(120,190,255,.06)" : t < 30.61 ? "rgba(255,200,110,.06)" : t < 39.47 ? "rgba(120,190,255,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
