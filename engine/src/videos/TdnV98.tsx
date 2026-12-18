// TDN v98 — "$2 BILLION — EU Orders TikTok to Kill Infinite Scroll":
// European Commission fined TikTok a record EUR1.91B (~$2B) on 17 Dec 2026,
// largest under the Digital Services Act; ordered disabling infinite scroll,
// screen-time breaks, autoplay off by default, no minors at night; 189M EU
// users, >500 videos/day possible, 29% of 13-17 spend more time than intended;
// pay in 3 months, action plan by late May 2027; TikTok strongly disagrees,
// calls it political, will appeal. Sources: Le Monde 17 Dec 2026; AFP via
// TechXplore 17 Dec 2026. Verified 19 Dec 2026. EU-only order; scroll NOT yet removed.
// 9:16 720x1280 30fps, 2010 frames (66.99s). Premake only — parent releases.
// CUTS=[0,8.6,16.4,21.73,31.69,41.1,48.89,55.47,66.99]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const judge: Look = { skin: "#f2c894", body: "#1d2f6e", outfit: "suit", tie: "#ffd36a", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const teen: Look = { skin: "#d9a06a", body: "#111118", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#1b1b2a" };
const exec: Look = { skin: "#e8b98d", body: "#0e2a2e", outfit: "suit", tie: "#25f4ee", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#ffd36a" }) => (
  <CanvasPlane p={p} s={[w, w * 0.36]} px={[1024, 369]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const Stamp: React.FC<{ p: V3; w: number; text: string; color?: string }> = ({ p, w, text, color = "#e5233a" }) => (
  <group position={p} rotation={[0, 0, -0.14]}>
    <CanvasPlane p={[0, 0, 0]} s={[w, w * 0.3]} px={[1024, 307]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.strokeStyle = color; c.lineWidth = 16; c.strokeRect(14, 14, W - 28, H - 28);
      c.fillStyle = color; c.textAlign = "center"; c.textBaseline = "middle";
      let fs = 118; c.font = `900 ${fs}px Inter, Arial`;
      while (c.measureText(text).width > W - 110 && fs > 30) { fs -= 6; c.font = `900 ${fs}px Inter, Arial`; }
      c.fillText(text, W / 2, H / 2 + 4);
    }} />
  </group>
);
/* giant phone with endlessly scrolling video tiles (offset from t, deterministic) */
const Phone: React.FC<{ p: V3; t: number; stopped?: boolean }> = ({ p, t, stopped }) => {
  const off = stopped ? 0 : (t * 1.6) % 1.35;
  const cols = ["#25f4ee", "#fe2c55", "#ffd36a", "#7a4a8c", "#2fd46a", "#38b6d9"];
  return (
    <group position={p}>
      <Box p={[0, 3.1, 0]} s={[3.1, 6.4, 0.35]} color="#0b0b12" line={2} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Box key={i} p={[0, 5.6 - i * 1.35 + off, 0.24]} s={[2.6, 1.15, 0.08]} color={cols[i]} line={1} />
      ))}
      <Ball p={[0, 3.1, 0.45]} r={0.42} color="#ffffff" ink={0.03} />
      {stopped ? <group rotation={[0, 0, 0.7]}><Box p={[0, 3.1, 0.55]} s={[0.45, 7.2, 0.1]} color="#e5233a" line={1} /></group> : null}
    </group>
  );
};
const Backdrop: React.FC<{ wall: string; floorA: string; floorB: string; glow: string }> = ({ wall, floorA, floorB, glow }) => (<>
  <Floor kind="tile" a={floorA} b={floorB} unit={2.6} w={60} d={52} />
  <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color={wall} line={0} />
  <Glow p={[0, 8.5, -9.5]} r={4.2} color={glow} o={0.28} />
</>);
const cam = (a: number, b: number): Key[] => [
  { t: a, pos: [0, 4.6, 17.5], look: [0, 3.9, -6], fov: 60 },
  { t: b, pos: [0, 4.3, 14.8], look: [0, 3.9, -6], fov: 57 },
];
/* S1 0-8.6 HOOK: $2 BILLION / TIKTOK giant from frame one */
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0, 0.35, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 6.2, 6.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(0, 8.6)} impacts={[[0.15, 0.1], [6.3, 0.09]]} />
    <Lights warm="#ffe9c9" />
    <Backdrop wall="#141428" floorA="#16162e" floorB="#101024" glow="#fe2c55" />
    <Phone p={[0, 0, -4.6]} t={t} />
    <Person p={[-5.6, 0, -2.4]} h={3.85} look={judge} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -2.4]} h={3.7} look={teen} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.35 }} />
    <group position={[0, 13.6, -11]} scale={[Math.max(bK, 0.01), Math.max(bK, 0.01), 1]}>
      <Board p={[0, 0, 0]} w={13.2} bg="#0b0b18" frame="#fe2c55" lines={[{ t: "$2 BILLION", s: 118, c: "#ffd36a" }, { t: "TIKTOK", s: 118, c: "#ffffff" }]} />
    </group>
    {t > 3.2 && t < 6.2 ? <Sign p={[0, 9.9, -10.2]} s={[12.2, 0.95]} text="RECORD EU FINE — €1.91 BILLION" bg="#101828" fg="#8ae8ff" size={72} frame="#25f4ee" /> : null}
    {sK > 0.02 ? <group position={[0, 9.7, -9.8]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.4} text="KILL INFINITE SCROLL" /></group> : null}
  </>);
};
/* S2 8.6-16.4 Commission / DSA / addictive design */
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 9.2, 9.75, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 13.4, 13.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(8.6, 16.4)} impacts={[[13.5, 0.08]]} />
    <Lights warm="#c9d9ff" />
    <Backdrop wall="#16233a" floorA="#14263e" floorB="#101e33" glow="#ffd36a" />
    {/* EU stars ring */}
    {Array.from({ length: 12 }).map((_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return <Ball key={i} p={[Math.cos(a) * 3.4, 5.6 + Math.sin(a) * 3.4, -8.6]} r={0.34} color="#ffd36a" ink={0.02} />;
    })}
    <Person p={[-5.6, 0, -2.6]} h={3.85} look={judge} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -2.6]} h={3.8} look={exec} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.3 }} />
    <Plant p={[-9.2, 0, -3.6]} /><Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 13.4 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#0d1b3e" frame="#ffd36a" lines={[{ t: "DIGITAL SERVICES ACT", s: 64, c: "#ffd36a" }, { t: "BROKEN — SAYS EU", s: 64, c: "#ffffff" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 12.6, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#2e0d18" frame="#fe2c55" lines={[{ t: "ADDICTIVE DESIGN", s: 76, c: "#ff8aa5" }, { t: "MINORS AT RISK", s: 64, c: "#ffffff" }]} /></group> : null}
  </>);
};
/* S3 16.4-21.73 slot machine quote */
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 18.1, 18.65, Easing.out(Easing.back(1.7)));
  const spin = Math.floor(t * 6) % 3;
  const syms = ["7", "★", "♥"];
  return (<>
    <Cam t={t} keys={cam(16.4, 21.73)} impacts={[[18.3, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Backdrop wall="#2e2114" floorA="#241a12" floorB="#1b140c" glow="#ffd36a" />
    <Box p={[0, 2.9, -5.2]} s={[5.2, 5.8, 1.2]} color="#7a1030" line={2} />
    <CanvasPlane p={[0, 4.3, -4.5]} s={[4.4, 2.2]} px={[768, 384]} frame="#ffd36a" draw={(c, W, H) => {
      c.fillStyle = "#fff8e6"; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
      for (let i = 0; i < 3; i++) { c.fillStyle = i === 1 ? "#e5233a" : "#141428"; c.font = "900 190px Inter, Arial"; c.fillText(syms[(spin + i) % 3], W / 2 + (i - 1) * 240, H / 2); }
    }} />
    <Cyl p={[3.1, 3.4, -5.2]} rt={0.16} h={2.6} color="#c9a227" line={1} />
    <Ball p={[3.1, 4.9, -5.2]} r={0.45} color="#e5233a" ink={0.03} />
    <Person p={[-5.8, 0, -2.6]} h={3.7} look={teen} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5, nerv: 0.4 }} />
    <Person p={[6.0, 0, -2.6]} h={3.85} look={judge} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.8} bg="#2e0d18" frame="#ffd36a" lines={[{ t: "\"LIKE A SLOT MACHINE\"", s: 66, c: "#ffd36a" }, { t: "MINORS — 24/7", s: 76, c: "#ffffff" }]} /></group> : null}
  </>);
};
/* S4 21.73-31.69 features + 189M + 500 videos */
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 25.6, 26.15, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 29.2, 29.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(21.73, 31.69)} impacts={[[25.7, 0.08], [29.3, 0.08]]} />
    <Lights warm="#c9fff6" />
    <Backdrop wall="#0e2a2e" floorA="#10262a" floorB="#0c1d20" glow="#25f4ee" />
    <Phone p={[-3.4, 0, -4.4]} t={t} />
    <Phone p={[3.4, 0, -4.4]} t={t + 2.2} />
    <Person p={[0, 0, -1.8]} h={3.7} look={teen} f={f} pose={{ mood: "worry", arms: "point", armK: 0.7, armR: [0.9, 0.4], lookX: 0.4, nerv: 0.3 }} />
    {t < 25.6 ? <Sign p={[0, 13.4, -11]} s={[12.6, 0.95]} text="SCROLL + AUTOPLAY + FOR YOU" bg="#0b0b18" fg="#25f4ee" size={76} frame="#25f4ee" /> : null}
    {bK > 0.02 && t < 29.2 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#0b0b18" frame="#25f4ee" lines={[{ t: "189 MILLION", s: 92, c: "#25f4ee" }, { t: "EU USERS", s: 76, c: "#ffffff" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="500+ VIDEOS A DAY" color="#fe2c55" /></group> : null}
  </>);
};
/* S5 31.69-41.1 29% teens + tools don't work */
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 32.3, 32.85, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 38.4, 38.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(31.69, 41.1)} impacts={[[38.5, 0.08]]} />
    <Lights warm="#d8c9ff" />
    <Backdrop wall="#1d1426" floorA="#1d1426" floorB="#150e1d" glow="#7a4a8c" />
    {/* night moon + phone glow */}
    <Ball p={[6.8, 8.6, -8.8]} r={1.1} color="#f5f0d8" ink={0.02} />
    <Phone p={[0, 0, -4.6]} t={t} />
    <Person p={[-5.6, 0, -2.6]} h={3.7} look={teen} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.35, nerv: 0.35 }} />
    <Person p={[5.6, 0, -2.6]} h={3.85} look={judge} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    {bK > 0.02 && t < 38.4 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#1a0d2e" frame="#b18cff" lines={[{ t: "29% OF TEENS", s: 92, c: "#d8c9ff" }, { t: "LONGER THAN INTENDED", s: 56, c: "#ffffff" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.4} text="TIME TOOLS DON'T WORK" /></group> : null}
  </>);
};
/* S6 41.1-48.89 the order: disable, breaks, no night */
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 42.1, 42.65, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 46.2, 46.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(41.1, 48.89)} impacts={[[42.2, 0.09], [46.3, 0.08]]} />
    <Lights warm="#d8ffd8" />
    <Backdrop wall="#12261c" floorA="#12261c" floorB="#0d1d15" glow="#2fd46a" />
    <Phone p={[0, 0, -4.6]} t={t} stopped={t > 42.2} />
    <Person p={[-5.6, 0, -2.6]} h={3.85} look={judge} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -2.6]} h={3.8} look={exec} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.3 }} />
    {bK > 0.02 && t < 46.2 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.8} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "DISABLE THE SCROLL", s: 72, c: "#8affc1" }, { t: "ADD SCREEN BREAKS", s: 64, c: "#ffffff" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="NO MINORS AT NIGHT" color="#2fd46a" /></group> : null}
  </>);
};
/* S7 48.89-55.47 deadlines */
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 49.6, 50.15, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 52.4, 52.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(48.89, 55.47)} impacts={[[49.7, 0.08]]} />
    <Lights warm="#ffe9c9" />
    <Backdrop wall="#2e2114" floorA="#241a12" floorB="#1b140c" glow="#c9a227" />
    {/* coin stacks */}
    {[0, 1, 2, 3, 4, 5].map((i) => <Cyl key={i} p={[-3.4, 0.3 + i * 0.55, -5.2]} rt={1.5} h={0.5} color="#ffd36a" line={1} />)}
    {[0, 1, 2].map((i) => <Cyl key={i} p={[3.4, 0.3 + i * 0.55, -5.2]} rt={1.5} h={0.5} color="#c9a227" line={1} />)}
    <Person p={[-6.0, 0, -2.6]} h={3.85} look={judge} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[6.0, 0, -2.6]} h={3.8} look={exec} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.35 }} />
    {bK > 0.02 && t < 52.4 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#ffd36a" lines={[{ t: "PAY IN 3 MONTHS", s: 80, c: "#ffd36a" }, { t: "OR MORE PENALTIES", s: 60, c: "#ffffff" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 12.4, -10.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#25f4ee" lines={[{ t: "REDESIGN PLAN", s: 72, c: "#8ae8ff" }, { t: "BY LATE MAY 2027", s: 72, c: "#ffffff" }]} /></group> : null}
  </>);
};
/* S8 55.47-66.99 appeal + payoff question + brand */
const S8 = ({ t, f }: Ctx) => {
  const bK = seg(t, 58.6, 59.15, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 61.9, 62.45, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 65.2, 65.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(55.47, 66.99)} impacts={[[58.7, 0.08], [62.0, 0.09]]} />
    <Lights warm="#c9d9ff" />
    <Backdrop wall="#141428" floorA="#16162e" floorB="#101024" glow="#fe2c55" />
    <Phone p={[0, 0, -4.6]} t={t} />
    <Person p={[-5.6, 0, -2.6]} h={3.8} look={exec} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -2.6]} h={3.85} look={judge} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {t < 58.6 ? <Sign p={[0, 13.4, -11]} s={[12.4, 0.95]} text="TIKTOK: \"POLITICAL, NOT EVIDENCE\"" bg="#0b0b18" fg="#ff8aa5" size={68} frame="#fe2c55" /> : null}
    {bK > 0.02 && t < 61.9 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Stamp p={[0, 0, 0]} w={12.2} text="TIKTOK WILL APPEAL" color="#25f4ee" /></group> : null}
    {qK > 0.02 && t < 65.2 ? <group position={[0, 13.4, -11]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={13.0} bg="#0b0b18" frame="#ffd36a" lines={[{ t: "PROTECTING CHILDREN,", s: 68, c: "#8affc1" }, { t: "OR KILLING THE SCROLL?", s: 68, c: "#ffd36a" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.2, -9.4]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 8.6, 16.4, 21.73, 31.69, 41.1, 48.89, 55.47, 66.99];
export const TdnV98: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#101024">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101e33" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1b140c" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0c1d20" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#150e1d" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0d1d15" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#1b140c" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#101024" trans="whip">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(254,44,85,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
