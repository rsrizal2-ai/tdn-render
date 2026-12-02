// FB REEL #9 — "Ninety-Six Years. One Point Two Trillion Dollars. Warren Buffett Is Gone":
// Berkshire Hathaway announced Tue 1 Dec 2026 that Warren Buffett died peacefully at 96.
// In 1965 he took over a struggling textile mill and turned it into a ~$1.2 trillion empire.
// He stepped down as CEO at the end of 2025 (Greg Abel took over 1 Jan 2026) and gave up the
// chairman's seat to his son Howard in September 2026 — so the company was already in new hands.
// Tributes: Tim Cook ("one of a kind"), Bill Gates ("friend, mentor, and father figure"),
// Jamie Dimon ("the best of American capitalism"). His rule: "Rule No. 1: Never lose money.
// Rule No. 2: Never forget Rule No. 1."
// Sources: Reuters 1 Dec 2026; Barron's 1 Dec 2026; CNN 1 Dec 2026; USA Today 1 Dec 2026.
// CAUTION: no real likeness — generic elderly-investor stand-in; figures are $1.2T market
// value (Barron's), "died peacefully" per Berkshire statement. Market impact minimal:
// succession was complete before his death.
// 9:16 720x1280 30fps, 1312 frames (43.64 s voiceover). Production only — parent releases.
// CUTS = [0, 4.64, 16.00, 24.78, 34.04, 39.70, 43.64].
// S1 hook / S2 the announcement + 1965 / S3 the handover / S4 tributes / S5 the rule / S6 closing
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

const elder: Look = { skin: "#e8b98d", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const exec1: Look = { skin: "#f2c894", body: "#2c4a6e", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const exec2: Look = { skin: "#d9a06a", body: "#5e2a2a", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const exec3: Look = { skin: "#c98f5f", body: "#2a3a5e", outfit: "suit", tie: "#2fd46a", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };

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
/* a rising chart on the wall: axes + a gold line climbing up */
const Chart: React.FC<{ p: V3; w?: number }> = ({ p, w = 9.0 }) => (
  <CanvasPlane p={p} s={[w, w * 0.55]} px={[768, 422]} frame="#c9a227" draw={(c, W, H) => {
    c.fillStyle = "#0d1526"; c.fillRect(0, 0, W, H);
    c.strokeStyle = "#3a4a68"; c.lineWidth = 4;
    for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(0, (H / 4) * i); c.lineTo(W, (H / 4) * i); c.stroke(); }
    c.strokeStyle = "#ffd36a"; c.lineWidth = 10; c.lineJoin = "round"; c.lineCap = "round";
    c.beginPath(); c.moveTo(40, H - 60);
    c.lineTo(200, H - 120); c.lineTo(340, H - 90); c.lineTo(500, H - 210); c.lineTo(640, H - 280); c.lineTo(W - 40, 50);
    c.stroke();
    c.fillStyle = "#2fd46a"; c.beginPath(); c.moveTo(W - 40, 50); c.lineTo(W - 70, 50); c.lineTo(W - 40, 90); c.closePath(); c.fill();
    c.fillStyle = "#f5f7fa"; c.font = "900 44px Inter, Arial"; c.textAlign = "left"; c.textBaseline = "middle";
    c.fillText("1965", 30, 44); c.fillText("2026", W - 150, 44);
  }} />
);
/* a stack of gold coins */
const Coins: React.FC<{ p: V3; n?: number }> = ({ p, n = 5 }) => (
  <group position={p}>
    {Array.from({ length: n }).map((_, i) => (
      <Cyl key={i} p={[0, 0.14 + i * 0.28, 0]} rt={0.85} h={0.26} color="#c9a227" line={3} />
    ))}
  </group>
);

/* =================== S1 0 – 4.64  hook: 96 years, $1.2 trillion =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 4.64, pos: [0, 4.2, 16.0], look: [0, 4.4, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 3.32, 3.87, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    {/* an Omaha office: elderly investor at his desk, chart climbing behind him */}
    <Box p={[0, 1.0, -5.2]} s={[9.0, 2.0, 2.4]} color="#5a3a1e" line={2} />
    <Chart p={[0, 8.6, -9.8]} w={10.0} />
    <Coins p={[-3.6, 2.0, -5.0]} n={4} />
    <Coins p={[3.6, 2.0, -5.0]} n={6} />
    <Person p={[0, 0, -4.2]} h={3.85} look={elder} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[-5.8, 0, -4.4]} h={3.7} look={exec2} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.3 }} />
    <Person p={[5.8, 0, -4.4]} h={3.7} look={exec1} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3 }} />
    {bK > 0.02 && t < 3.32 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "96 YEARS", s: 88, c: "#ffd36a" }, { t: "$1.2 TRILLION", s: 88, c: "#f5f7fa" }]} /></group> : null}
    {nK > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "WARREN BUFFETT", s: 72, c: "#ff9a8a" }, { t: "IS GONE", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 4.64 – 16.00  the announcement, then 1965 =================== */
const K2: Key[] = [
  { t: 4.64, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 16.00, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 4.8, 5.35, Easing.out(Easing.back(1.7)));
  const mK = seg(t, 9.8, 10.35, Easing.out(Easing.back(1.7)));
  const eK = seg(t, 13.6, 14.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[9.8, 0.08]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#0f2a1e" b="#0b2016" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#14301f" line={0} />
    {/* a news desk: the announcement, then a small textile mill beside a tower */}
    <Box p={[0, 0.6, -6.0]} s={[10.0, 1.2, 3.0]} color="#2c2c38" line={2} />
    <Box p={[-5.4, 1.6, -6.4]} s={[3.4, 3.2, 2.4]} color="#8a6a4a" line={2} />
    <Cyl p={[-6.2, 4.4, -6.4]} rt={0.4} h={2.4} color="#5a3a1e" line={2} />
    <Box p={[5.4, 3.4, -6.4]} s={[3.4, 6.8, 2.4]} color="#2f6fb2" line={2} />
    <CanvasPlane p={[5.4, 7.6, -5.0]} s={[2.8, 0.8]} px={[512, 146]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.fillStyle = "#f5f7fa"; c.font = "900 84px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("$1.2T", W / 2, H / 2);
    }} />
    <Person p={[-2.2, 1.2, -5.6]} h={3.85} look={exec1} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[2.6, 0, -4.4]} h={3.7} look={exec2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Glow p={[0, 7.0, -9.0]} r={5.0} color="#ffd36a" o={0.18} />
    {bK > 0.02 && t < 9.63 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "BERKSHIRE HATHAWAY", s: 60, c: "#ffd36a" }, { t: "ANNOUNCED TUESDAY", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {mK > 0.02 && t < 13.58 ? <group position={[0, 7.2, -9.6]} scale={[mK, mK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#160d18" frame="#8a7bff" lines={[{ t: "1965: A TEXTILE MILL", s: 64, c: "#c9b8ff" }]} /></group> : null}
    {eK > 0.02 ? <group position={[0, 7.2, -9.6]} scale={[eK, eK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#1d1608" frame="#c9a227" lines={[{ t: "$1.2 TRILLION", s: 84, c: "#ffd36a" }, { t: "EMPIRE", s: 84, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 16.00 – 24.78  the handover: Abel, then Howard =================== */
const K3: Key[] = [
  { t: 16.00, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 24.78, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const aK = seg(t, 16.2, 16.75, Easing.out(Easing.back(1.7)));
  const hK = seg(t, 20.0, 20.55, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 23.1, 23.65, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[20.0, 0.09]]} />
    <Lights warm="#cfd8ff" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    {/* a boardroom handover: the elder passes a briefcase to the successor */}
    <Box p={[0, 1.0, -5.2]} s={[9.0, 2.0, 2.4]} color="#5a3a1e" line={2} />
    <Box p={[0, 2.5, -5.0]} s={[3.2, 1.0, 1.6]} color="#1d2f4d" line={2} />
    <Box p={[-3.4, 3.4, -5.0]} s={[1.6, 2.2, 0.3]} color="#2c2c38" line={2} />
    <Person p={[-3.4, 0, -4.2]} h={3.85} look={elder} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[3.4, 0, -4.2]} h={3.85} look={exec1} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Person p={[6.4, 0, -4.6]} h={3.7} look={exec3} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {aK > 0.02 && t < 19.9 ? <group position={[0, 13.4, -10.4]} scale={[aK, aK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#38b6d9" lines={[{ t: "GREG ABEL", s: 76, c: "#8ae8ff" }, { t: "TAKES OVER", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {hK > 0.02 && t < 22.98 ? <group position={[0, 13.4, -10.4]} scale={[hK, hK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "HOWARD BUFFETT", s: 72, c: "#ffd36a" }, { t: "CHAIRMAN", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {nK > 0.02 ? <group position={[0, 7.2, -9.6]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "ALREADY IN", s: 72, c: "#8affc1" }, { t: "NEW HANDS", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 24.78 – 34.04  tributes: Cook, Gates, Dimon =================== */
const K4: Key[] = [
  { t: 24.78, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 34.04, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 24.9, 25.45, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 25.9, 26.45, Easing.out(Easing.back(1.7)));
  const gK = seg(t, 27.9, 28.45, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 31.3, 31.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[25.9, 0.08]]} />
    <Lights warm="#e8d9ff" />
    <Floor kind="tile" a="#241430" b="#1a0e22" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#33194a" line={0} />
    {/* a tribute wall: three leaders stand in a row, nameplates appear as they speak */}
    <Person p={[-5.2, 0, -4.6]} h={3.85} look={exec1} f={f} pose={{ mood: "sad", arms: "down", lookX: 0.3 }} />
    <Person p={[0, 0, -4.6]} h={3.85} look={exec2} f={f} pose={{ mood: "sad", arms: "down", lookX: 0 }} />
    <Person p={[5.2, 0, -4.6]} h={3.85} look={exec3} f={f} pose={{ mood: "sad", arms: "down", lookX: -0.3 }} />
    <Glow p={[0, 7.0, -9.0]} r={5.0} color="#8a7bff" o={0.18} />
    {bK > 0.02 && t < 25.84 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#160d18" frame="#8a7bff" lines={[{ t: "TRIBUTES", s: 84, c: "#c9b8ff" }, { t: "POURED IN", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {cK > 0.02 && t < 27.75 ? <group position={[-5.2, 9.6, -9.0]} scale={[cK, cK, 1]}><Sign p={[0, 0, 0]} s={[4.4, 0.95]} text="TIM COOK" bg="#0d2f47" fg="#8ae8ff" size={96} frame="#38b6d9" /></group> : null}
    {gK > 0.02 && t < 31.15 ? <group position={[0, 9.6, -9.0]} scale={[gK, gK, 1]}><Sign p={[0, 0, 0]} s={[4.8, 0.95]} text="BILL GATES" bg="#0d2f1a" fg="#8affc1" size={92} frame="#2fd46a" /></group> : null}
    {dK > 0.02 ? <group position={[5.2, 9.6, -9.0]} scale={[dK, dK, 1]}><Sign p={[0, 0, 0]} s={[5.2, 0.95]} text="JAMIE DIMON" bg="#2a0f14" fg="#ff9a8a" size={84} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S5 34.04 – 39.70  the rule =================== */
const K5: Key[] = [
  { t: 34.04, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 39.70, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const r1K = seg(t, 35.2, 35.75, Easing.out(Easing.back(1.7)));
  const r2K = seg(t, 37.2, 37.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[35.2, 0.1]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#2a0f14" b="#1d0a0e" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3d1a22" line={0} />
    {/* a vault of gold: coin stacks and a safe door behind the rule board */}
    <Box p={[0, 3.2, -6.4]} s={[5.0, 6.4, 1.2]} color="#3a3a48" line={2} />
    <Cyl p={[0, 3.2, -5.6]} rt={0.9} h={0.3} color="#c9a227" line={3} rot={[Math.PI / 2, 0, 0]} />
    <Coins p={[-5.6, 0, -4.6]} n={6} />
    <Coins p={[-3.4, 0, -4.6]} n={4} />
    <Coins p={[5.6, 0, -4.6]} n={7} />
    <Coins p={[3.4, 0, -4.6]} n={5} />
    <Person p={[-1.8, 0, -3.4]} h={3.85} look={elder} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[1.8, 0, -3.4]} h={3.7} look={exec1} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Glow p={[0, 8.0, -8.0]} r={5.0} color="#ffd36a" o={0.2} />
    {r1K > 0.02 && t < 37.1 ? <group position={[0, 13.4, -10.4]} scale={[r1K, r1K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "RULE NO. 1", s: 84, c: "#ffd36a" }, { t: "NEVER LOSE MONEY", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {r2K > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[r2K, r2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "RULE NO. 2", s: 72, c: "#ff9a8a" }, { t: "NEVER FORGET RULE NO. 1", s: 56, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 39.70 – 43.64  closing: the Oracle is gone =================== */
const K6: Key[] = [
  { t: 39.70, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 43.64, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const oK = seg(t, 39.8, 40.35, Easing.out(Easing.back(1.7)));
  const eK = seg(t, 41.0, 41.55, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 42.3, 42.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* a dusk skyline: the tower stands on, one figure looks up at it */}
    <Box p={[-4.8, 3.4, -6.4]} s={[4.2, 6.8, 3.0]} color="#2f6fb2" line={2} />
    <Box p={[4.8, 2.4, -6.4]} s={[3.4, 4.8, 2.6]} color="#1d2f4d" line={2} />
    <CanvasPlane p={[-4.8, 7.6, -4.8]} s={[3.4, 0.9]} px={[512, 135]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.fillStyle = "#ffd36a"; c.font = "900 84px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("$1.2T", W / 2, H / 2);
    }} />
    <Person p={[0, 0, -3.4]} h={3.85} look={elder} f={f} pose={{ mood: "sad", arms: "down", lookX: 0 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {oK > 0.02 && t < 40.86 ? <group position={[0, 13.4, -10.4]} scale={[oK, oK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "THE ORACLE IS GONE", s: 64, c: "#ffd36a" }]} /></group> : null}
    {eK > 0.02 && t < 42.25 ? <group position={[0, 7.2, -9.6]} scale={[eK, eK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "THE EMPIRE", s: 76, c: "#8affc1" }, { t: "KEEPS GOING", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 13.4, -9.4]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 4.64, 16.00, 24.78, 34.04, 39.70, 43.64];
export const FbV09: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1424">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0b2016" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#141d2e" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1a0e22" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1d0a0e" trans="flash">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0c1626" trans="whip">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 4.64 ? "rgba(255,200,110,.06)" : t < 16.00 ? "rgba(90,220,140,.06)" : t < 24.78 ? "rgba(120,190,255,.06)" : t < 34.04 ? "rgba(150,90,255,.06)" : t < 39.70 ? "rgba(255,200,110,.06)" : "rgba(120,190,255,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
