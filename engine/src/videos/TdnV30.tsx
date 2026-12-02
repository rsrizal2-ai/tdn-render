// TDN v30 — "Three Tankers Hit Mines in the Strait of Hormuz":
// Iran's Revolutionary Guards navy says three oil tankers struck naval
// mines on Tue 1 Dec 2026 while leaving the Strait of Hormuz through a
// route Iran calls unauthorised — two exploded, a third caught fire north
// of Oman's Musandam peninsula. Iran named none of the ships and said
// nothing about their crews; no outside authority (UKMTO/JMIC/CENTCOM)
// has confirmed the mine strikes. Brent jumped nearly 5% to about $95,
// WTI to about $86.50. About 20 million barrels of oil and fuel pass
// through Hormuz every day (IEA, 2025) — the only sea exit from the
// Persian Gulf. Iran's top negotiator Ghalibaf warned: if Iran can't
// sell its oil, no one in the Gulf will. The US military says the main
// shipping lanes are still clear; on 29 Nov it destroyed an Iranian sea
// drone it says was about to lay mines.
// Sources: Reuters 1–2 Dec 2026; AP via StockAnalysis; StockCircle;
// HELIOS Global Watch; CENTCOM via Fox News. Verified 2 Dec 2026.
// CAUTION: the mine strikes are Iran's claim — always "Iran says", with
// the lack of independent confirmation stated explicitly. No ship names,
// flags, crews or casualties were reported.
// 9:16 720x1280 30fps, 2318 frames (77.18 s voiceover). Production only — parent releases.
// CUTS = [0, 6.76, 21.73, 29.19, 39.68, 51.48, 77.18].
// S1 hook / S2 Iran's claim / S3 no confirmation /
// S4 the market jump / S5 why Hormuz matters /
// S6 the warning + the US answer + close
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, ChartScreen, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Lectern, Arrow3D } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const guard: Look = { skin: "#e8b98d", body: "#2f4a2a", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#1b1b2a" };
const official: Look = { skin: "#d9a06a", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const sailor: Look = { skin: "#f2c894", body: "#1d4a7a", outfit: "shirt", hair: "short", hairColor: "#3a2c1c", shoe: "#23231f" };
const analyst: Look = { skin: "#d9a87e", body: "#7a2a3a", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#4a4a55", shoe: "#1b1b2a" };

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
/* an oil tanker: long hull, deck tanks, bridge, funnel */
const Tanker: React.FC<{ p: V3; hull?: string; fire?: number; t: number }> = ({ p, hull = "#5a2a2a", fire = 0, t }) => (
  <group position={p}>
    <Box p={[0, 0.7, 0]} s={[7.6, 1.4, 2.2]} color={hull} line={2} />
    <Box p={[-3.2, 1.7, 0]} s={[1.4, 1.0, 1.8]} color="#e8eef8" line={2} />
    <Box p={[2.6, 1.7, 0]} s={[1.2, 1.4, 1.8]} color="#f5f7fa" line={2} />
    <Cyl p={[3.4, 2.2, 0]} rt={0.32} rb={0.32} h={1.2} color="#c9a227" line={2} />
    {[-1.2, 0.4, 1.6].map((x, i) => <Cyl key={i} p={[x, 1.7, 0]} rt={0.55} rb={0.55} h={1.0} color="#8a8f9c" line={1} />)}
    {fire > 0 ? <><Glow p={[0, 3.4, 0.6]} r={3.2 * fire} color="#ff5a3c" o={0.55 * fire} /><Ball p={[Math.sin(t * 3) * 0.4, 3.2, 0.6]} r={0.7 * fire} color="#ffb13a" /></> : null}
  </group>
);
/* a naval mine: dark spiked ball, half-submerged */
const Mine: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Ball p={[0, 0.4, 0]} r={0.55} color="#1b1b2a" />
    {[[0.7, 0, 0], [-0.7, 0, 0], [0, 0.7, 0], [0.5, 0.5, 0], [-0.5, 0.5, 0]].map(([x, y, z], i) => (
      <Cyl key={i} p={[x, 0.4 + y, z]} rt={0.05} rb={0.09} h={0.5} color="#3a3a48" line={0} rot={[0, 0, x === 0 ? 0 : (x > 0 ? -0.9 : 0.9)]} />
    ))}
  </group>
);
/* deterministic smoke wisps: pure function of t and index */
const Smoke: React.FC<{ t: number; p?: V3 }> = ({ t, p = [0, 0, 0] }) => (
  <group position={p}>
    {Array.from({ length: 6 }, (_, i) => {
      const y = 2 + (((i * 1.7) + t * 0.9) % 6);
      const x = Math.sin(t * 0.7 + i * 1.9) * 0.8;
      return <Box key={i} p={[x + (i - 2.5) * 0.9, y, -0.5 - (i % 3) * 0.4]} s={[0.9 - i * 0.06, 0.9 - i * 0.06, 0.3]} color="#8a8f9c" line={0} />;
    })}
  </group>
);

/* =================== S1 0 – 6.76  hook: three tankers hit mines =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.6, 17.5], look: [0, 3.6, -6], fov: 60 },
  { t: 6.76, pos: [0, 4.4, 15.5], look: [0, 3.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 3.98, 4.53, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.9, 0.12], [4.0, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#0e2a44" b="#0a2036" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1a2f47" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={4.0} color="#ff8a3c" o={0.3} />
    <Tanker p={[-4.4, 0, -5.6]} hull="#5a2a2a" fire={0.9} t={t} />
    <Smoke t={t} p={[-4.4, 2.6, -5.2]} />
    <Tanker p={[4.6, 0, -6.4]} hull="#2a3a5a" fire={0} t={t} />
    <Tanker p={[0.4, 0, -8.6]} hull="#3a3a48" fire={0.5} t={t} />
    <Mine p={[-1.6, 0, -3.4]} />
    <Mine p={[2.8, 0, -4.2]} />
    <Mine p={[-6.8, 0, -4.0]} />
    <Person p={[-2.2, 0, -2.4]} h={3.8} look={sailor} f={f} pose={{ mood: "worry", arms: "up", armK: 0.7, armR: [0.5, 1.2], lookX: 0.4, nerv: 0.35 }} />
    <Person p={[2.4, 0, -2.4]} h={3.8} look={guard} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.4, nerv: 0.3 }} />
    <Sign p={[0, 17.4, -12]} s={[10.8, 0.95]} text="STRAIT OF HORMUZ — DECEMBER 1" bg="#101828" fg="#ffd36a" size={80} frame="#c9a227" />
    {bK > 0.02 ? <group position={[0, 13.2, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "THREE TANKERS", s: 76, c: "#ff9a8a" }, { t: "HIT MINES", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.0, -10.2]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="OIL +5% IN ONE DAY" color="#c9a227" /></group> : null}
  </>);
};

/* =================== S2 6.76 – 21.73  Iran's claim: two exploded, one on fire =================== */
const K2: Key[] = [
  { t: 6.76, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 21.73, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 6.9, 7.45, Easing.out(Easing.back(1.7)));
  const eK = seg(t, 16.8, 17.35, Easing.out(Easing.back(2.2)));
  const mK = seg(t, 18.2, 18.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[17.0, 0.1]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    <Lectern p={[0, 0, -5.4]} h={2.2} color="#2a1846" label="IRGC" />
    <Person p={[0, 0, -6.4]} h={3.85} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.7, armR: [0.8, 0.5], lookX: 0.2 }} />
    <Tanker p={[-5.6, 0, -7.6]} hull="#5a2a2a" fire={0.85} t={t} />
    <Smoke t={t} p={[-5.6, 2.6, -7.2]} />
    <Tanker p={[5.8, 0, -7.8]} hull="#2a3a5a" fire={0.4} t={t} />
    <Mine p={[5.8, 0, -4.6]} />
    <Person p={[-3.4, 0, -2.6]} h={3.7} look={sailor} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, nerv: 0.3 }} />
    <Person p={[3.6, 0, -2.6]} h={3.7} look={analyst} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, hunch: 0.3, nerv: 0.3 }} />
    <Sign p={[0, 17.4, -12]} s={[11.2, 0.95]} text="IRAN'S REVOLUTIONARY GUARDS NAVY" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" />
    {bK > 0.02 && t < 16.8 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "IRAN SAYS: THREE TANKERS", s: 56, c: "#ff9a8a" }, { t: "STRUCK NAVAL MINES", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {eK > 0.02 && t < 18.2 ? <group position={[0, 10.2, -10]} scale={[eK, eK, 1]}><Stamp p={[0, 0, 0]} w={11.2} text="TWO EXPLODED" /></group> : null}
    {mK > 0.02 ? <group position={[0, 6.6, -9.8]} scale={[mK, mK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="THIRD ON FIRE — MUSANDAM" bg="#0d2f47" fg="#8ae8ff" size={76} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S3 21.73 – 29.19  no names, no confirmation =================== */
const K3: Key[] = [
  { t: 21.73, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 29.19, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const nK = seg(t, 21.9, 22.45, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 26.3, 26.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#0e2a44" b="#0a2036" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16233a" line={0} />
    {/* an empty sea: one distant tanker silhouette, question marks over the water */}
    <Tanker p={[0, 0, -7.8]} hull="#2c2c38" fire={0} t={t} />
    <Mine p={[-3.4, 0, -4.4]} />
    <Mine p={[3.6, 0, -4.8]} />
    <CanvasPlane p={[-5.4, 5.4, -6.0]} s={[2.4, 2.4]} px={[256, 256]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#8ae8ff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 200px Inter, Arial"; c.fillText("?", W / 2, H / 2); }} />
    <CanvasPlane p={[5.4, 5.4, -6.0]} s={[2.4, 2.4]} px={[256, 256]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#8ae8ff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 200px Inter, Arial"; c.fillText("?", W / 2, H / 2); }} />
    <Person p={[-2.6, 0, -2.6]} h={3.8} look={analyst} f={f} pose={{ mood: "worry", arms: "up", armK: 0.6, armR: [0.5, 1.1], lookX: 0.4, nerv: 0.3 }} />
    <Person p={[2.6, 0, -2.6]} h={3.8} look={sailor} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.3 }} />
    {nK > 0.02 && t < 26.3 ? <group position={[0, 13.4, -11]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "NO NAMES", s: 76, c: "#ffd36a" }, { t: "NO CREWS NAMED", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {cK > 0.02 ? <group position={[0, 9.4, -10.2]} scale={[cK, cK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "NOT CONFIRMED", s: 68, c: "#8ae8ff" }, { t: "BY ANY OUTSIDE AUTHORITY", s: 48, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 29.19 – 39.68  the market jump =================== */
const K4: Key[] = [
  { t: 29.19, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 39.68, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const prog = seg(t, 29.5, 38.5);
  const bK = seg(t, 31.0, 31.55, Easing.out(Easing.back(1.7)));
  const wK = seg(t, 36.0, 36.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[31.0, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1d1608" b="#150f05" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    <ChartScreen p={[0, 8.6, -8.6]} s={[13.5, 7.6]} prog={prog} up label="BRENT CRUDE" big="$95" bigK={seg(t, 33.9, 34.4)} />
    <Arrow3D p={[6.8, 5.2, -6.0]} rot={[0, 0, 0.5]} L={3.2} color="#2fd46a" />
    <Person p={[-3.4, 0, -2.6]} h={3.85} look={analyst} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[3.4, 0, -2.6]} h={3.8} look={guard} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.3 }} />
    <Plant p={[-8.6, 0, -4.4]} />
    <Plant p={[8.6, 0, -4.4]} />
    {bK > 0.02 && t < 36.0 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "BRENT +5%", s: 76, c: "#8affc1" }, { t: "ABOUT $95 A BARREL", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {wK > 0.02 ? <group position={[0, 9.6, -10.2]} scale={[wK, wK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#1d1608" frame="#c9a227" lines={[{ t: "AMERICAN OIL", s: 68, c: "#ffd36a" }, { t: "ABOUT $86.50", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 39.68 – 51.48  why Hormuz matters: the map =================== */
const K5: Key[] = [
  { t: 39.68, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 51.48, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const wK = seg(t, 40.0, 40.55, Easing.out(Easing.back(1.7)));
  const mK = seg(t, 43.4, 43.95, Easing.out(Easing.back(1.7)));
  const eK = seg(t, 48.7, 49.25, Easing.out(Easing.back(1.7)));
  const flow = (t * 1.6) % 1;
  return (<>
    <Cam t={t} keys={K5} impacts={[[43.5, 0.08]]} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#0e2a44" b="#0a2036" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16233a" line={0} />
    {/* stylised strait map: two land masses, a narrow gap, tanker dots flowing through */}
    <CanvasPlane p={[0, 8.8, -8.8]} s={[13.6, 8.2]} px={[1024, 616]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#0e2a44"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#c9a227"; c.fillRect(0, 0, W, 190); c.fillRect(0, H - 190, W, 190);
      c.fillStyle = "#8a6d1a"; c.font = "900 44px Inter, Arial"; c.textAlign = "left";
      c.fillText("IRAN", 30, 110); c.fillText("OMAN", 30, H - 60);
      c.fillStyle = "#38b6d9"; c.fillRect(W / 2 - 46, 190, 92, H - 380);
      c.fillStyle = "#f5f7fa"; c.font = "900 40px Inter, Arial"; c.textAlign = "center";
      c.save(); c.translate(W / 2, H / 2); c.rotate(-Math.PI / 2); c.fillText("STRAIT OF HORMUZ", 0, 14); c.restore();
      c.fillStyle = "#2fd46a";
      for (let i = 0; i < 5; i++) { const y = 210 + ((((i * 0.2) + flow) % 1) * (H - 420)); c.beginPath(); c.arc(W / 2, y, 16, 0, 7); c.fill(); }
    }} />
    <Person p={[-3.6, 0, -2.6]} h={3.8} look={analyst} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[3.6, 0, -2.6]} h={3.8} look={sailor} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.3 }} />
    {wK > 0.02 && t < 43.4 ? <group position={[0, 15.6, -11.4]} scale={[wK, wK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "WHY THIS STRAIT", s: 68, c: "#8ae8ff" }, { t: "MATTERS", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {mK > 0.02 && t < 48.7 ? <group position={[0, 13.6, -11]} scale={[mK, mK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "20 MILLION BARRELS", s: 64, c: "#ffd36a" }, { t: "EVERY DAY", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {eK > 0.02 ? <group position={[0, 6.4, -9.6]} scale={[eK, eK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="THE ONLY SEA EXIT" bg="#2a0f14" fg="#ff9a8a" size={84} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S6 51.48 – 77.18  the warning + the US answer + close =================== */
const K6: Key[] = [
  { t: 51.48, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 77.18, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const wK = seg(t, 51.6, 52.15, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 54.1, 54.65, Easing.out(Easing.back(1.7)));
  const uK = seg(t, 58.7, 59.25, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 62.5, 63.05, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 68.0, 68.55, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 75.7, 76.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[54.2, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Lectern p={[-4.2, 0, -5.4]} h={2.2} color="#2a1846" label="IRAN" />
    <Person p={[-4.2, 0, -6.4]} h={3.85} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.7, armR: [0.8, 0.5], lookX: 0.4 }} />
    {/* a small sea drone on a stand, US side */}
    <Box p={[4.6, 1.2, -5.2]} s={[2.6, 0.5, 1.6]} color="#3a2c1c" line={2} />
    <CanvasPlane p={[4.6, 2.6, -5.0]} s={[2.8, 2.0]} px={[256, 192]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H);
      c.strokeStyle = "#f5f7fa"; c.lineWidth = 8;
      c.beginPath(); c.moveTo(W / 2 - 70, H / 2); c.lineTo(W / 2 + 70, H / 2); c.stroke();
      c.beginPath(); c.moveTo(W / 2, H / 2 - 40); c.lineTo(W / 2, H / 2 + 40); c.stroke();
      c.fillStyle = "#8a8f9c"; c.beginPath(); c.arc(W / 2, H / 2, 26, 0, 7); c.fill();
    }} />
    <Person p={[4.6, 0, -2.8]} h={3.85} look={guard} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
    <Person p={[0.4, 0, -2.6]} h={3.7} look={analyst} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.2, nerv: 0.3 }} />
    {wK > 0.02 && t < 54.1 ? <group position={[0, 15.6, -11.4]} scale={[wK, wK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="IRAN'S TOP NEGOTIATOR WARNS" bg="#101828" fg="#ffd36a" size={72} frame="#c9a227" /></group> : null}
    {qK > 0.02 && t < 58.7 ? <group position={[0, 13.4, -11]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "IF IRAN CAN'T SELL ITS OIL", s: 48, c: "#ff9a8a" }, { t: "NO ONE IN THE GULF WILL", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {uK > 0.02 && t < 62.5 ? <group position={[0, 10.0, -10]} scale={[uK, uK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "US: LANES STILL CLEAR", s: 64, c: "#8affc1" }, { t: "MAIN SHIPPING LANES", s: 52, c: "#f5f7fa" }]} /></group> : null}
    {dK > 0.02 && t < 68.0 ? <group position={[0, 6.6, -9.8]} scale={[dK, dK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="SEA DRONE DESTROYED — NOV 29" bg="#0d2f47" fg="#8ae8ff" size={72} frame="#38b6d9" /></group> : null}
    {cK > 0.02 && t < 75.7 ? <group position={[0, 13.4, -11]} scale={[cK, cK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "THREE EXPLOSIONS.", s: 64, c: "#ffd36a" }, { t: "NO NAMES. NO CONFIRMATION.", s: 48, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 5.6, -9.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 6.76, 21.73, 29.19, 39.68, 51.48, 77.18];
export const TdnV30: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0e2a44">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1d2a44" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0e2a44" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d1608" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0e2a44" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#16233a" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 6.76 ? "rgba(255,140,60,.06)" : t < 21.73 ? "rgba(120,170,255,.06)" : t < 29.19 ? "rgba(120,170,255,.06)" : t < 39.68 ? "rgba(255,200,110,.06)" : t < 51.48 ? "rgba(120,170,255,.06)" : "rgba(255,200,110,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
