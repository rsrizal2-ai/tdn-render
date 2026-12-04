// TDN v44 — "One Painted Flag in GTA VI: 46 Million Views of Backlash":
// A painted Taiwan flag on the wall of Emilio's Auto Center, a fictional
// auto shop in GTA VI's Leonida, has sparked a backlash in China: Weibo
// hashtag 46M views, Global Times + Beijing Radio & Television demanding
// Rockstar correct the "error", boycott calls, Douyin/Bilibili livestream
// checks reportedly tightened. Game not officially sold in mainland China;
// Rockstar + Take-Two have not commented. $3.79B day-one sales, biggest
// entertainment launch in history. Sources: Bloomberg (3-4 Dec 2026, via
// Business Standard / aihustlehq), The Straits Times (4 Dec 2026), Global
// Times, Lianhe Zaobao, New York Post. Verified 5 Dec 2026.
// 9:16 720x1280 30fps, 2001 frames (66.62 s voiceover). Production only — parent releases.
// CUTS = [0, 3.77, 15.14, 27.22, 36.81, 47.33, 56.35, 66.62].
// S1 hook / S2 the money + the storm / S3 the wall / S4 the backlash / S5 state media / S6 silence + gray market / S7 the twist + close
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

const gamer: Look = { skin: "#e8b98d", body: "#1d5e38", outfit: "shirt", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const analyst: Look = { skin: "#f2c894", body: "#2a3a5e", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const official: Look = { skin: "#d9a06a", body: "#5e1f24", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#23232e", shoe: "#1b1b2a" };

/* ---------- scene wrapper (same pattern as TdnV41) ---------- */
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

/* ---------- shared props (same pattern as TdnV41) ---------- */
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
/* the garage wall: a row of painted national flags + one empty dashed slot */
const FlagWall: React.FC<{ p: V3; w: number; h: number; ring?: boolean }> = ({ p, w, h, ring }) => (
  <CanvasPlane p={p} s={[w, h]} px={[1024, 426]} frame="#c9a227" draw={(c, W, H) => {
    c.fillStyle = "#3a2c1c"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#2c2114"; c.fillRect(0, H - 90, W, 90);
    c.strokeStyle = "#241a10"; c.lineWidth = 4;
    for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo((W / 5) * i, H - 90); c.lineTo((W / 5) * i, H); c.stroke(); }
    const fw = 120, fh = 84, gap = 14, y0 = 130, x0 = 50;
    const flag = (i: number, drawFn: () => void) => { c.save(); c.beginPath(); c.rect(x0 + i * (fw + gap), y0, fw, fh); c.clip(); drawFn(); c.restore(); c.strokeStyle = "#101828"; c.lineWidth = 3; c.strokeRect(x0 + i * (fw + gap), y0, fw, fh); };
    flag(0, () => { c.fillStyle = "#f5f7fa"; c.fillRect(x0, y0, fw, fh); c.fillStyle = "#d21034"; c.fillRect(x0, y0, 30, fh); c.fillRect(x0 + fw - 30, y0, 30, fh); c.beginPath(); c.arc(x0 + fw / 2, y0 + fh / 2, 14, 0, 7); c.fill(); });
    flag(1, () => { c.fillStyle = "#169b4b"; c.fillRect(x0 + (fw + gap), y0, fw, fh); c.fillStyle = "#ffd600"; c.beginPath(); c.moveTo(x0 + (fw + gap) + fw / 2, y0 + 8); c.lineTo(x0 + (fw + gap) + fw - 8, y0 + fh / 2); c.lineTo(x0 + (fw + gap) + fw / 2, y0 + fh - 8); c.lineTo(x0 + (fw + gap) + 8, y0 + fh / 2); c.closePath(); c.fill(); });
    flag(2, () => { c.fillStyle = "#0a3d9c"; c.fillRect(x0 + 2 * (fw + gap), y0, 40, fh); c.fillStyle = "#f5f7fa"; c.fillRect(x0 + 2 * (fw + gap) + 40, y0, 40, fh); c.fillStyle = "#d21034"; c.fillRect(x0 + 2 * (fw + gap) + 80, y0, 40, fh); });
    flag(3, () => { c.fillStyle = "#ffd600"; c.fillRect(x0 + 3 * (fw + gap), y0, fw, 42); c.fillStyle = "#0a3d9c"; c.fillRect(x0 + 3 * (fw + gap), y0 + 42, fw, 21); c.fillStyle = "#d21034"; c.fillRect(x0 + 3 * (fw + gap), y0 + 63, fw, 21); });
    flag(4, () => { c.fillStyle = "#d21034"; c.fillRect(x0 + 4 * (fw + gap), y0, fw, 28); c.fillStyle = "#f5f7fa"; c.fillRect(x0 + 4 * (fw + gap), y0 + 28, fw, 28); c.fillRect(x0 + 4 * (fw + gap), y0 + 56, fw, 28); c.fillStyle = "#d21034"; c.fillRect(x0 + 4 * (fw + gap), y0 + 56, fw, 28); });
    flag(5, () => { c.fillStyle = "#e5233a"; c.fillRect(x0 + 5 * (fw + gap), y0, fw, fh); c.fillStyle = "#0a3d9c"; c.fillRect(x0 + 5 * (fw + gap), y0, 60, 42); c.fillStyle = "#f5f7fa"; c.beginPath(); c.arc(x0 + 5 * (fw + gap) + 30, y0 + 21, 12, 0, 7); c.fill(); });
    const ex = x0 + 6 * (fw + gap);
    c.strokeStyle = "#8a8f9c"; c.lineWidth = 5; c.setLineDash([12, 10]); c.strokeRect(ex, y0, fw, fh); c.setLineDash([]);
    c.fillStyle = "#8a8f9c"; c.font = "900 64px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("?", ex + fw / 2, y0 + fh / 2);
    if (ring) { const rx = x0 + 5 * (fw + gap) + fw / 2, ry = y0 + fh / 2; c.strokeStyle = "#ffd36a"; c.lineWidth = 10; c.beginPath(); c.arc(rx, ry, 78, 0, 7); c.stroke(); }
    c.fillStyle = "#ffd36a"; c.font = "900 34px Inter, Arial"; c.textAlign = "center"; c.fillText("LEONIDA  •  EMILIO'S AUTO CENTER", W / 2, 52);
  }} />
);
/* a phone held up, screen with a rising chart */
const Phone: React.FC<{ p: V3; label: string; bars?: number[] }> = ({ p, label, bars = [0.4, 0.7, 0.55, 1.0] }) => (
  <group position={p}>
    <Box p={[0, 0, 0]} s={[1.5, 2.7, 0.14]} color="#101828" line={2} />
    <CanvasPlane p={[0, 0, 0.09]} s={[1.3, 2.5]} px={[192, 368]} draw={(c, W, H) => {
      c.fillStyle = "#0d2f47"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#e5233a"; bars.forEach((h, i) => { const bw = 26; c.fillRect(16 + i * 44, H - 50 - h * 190, bw, h * 190); });
      c.fillStyle = "#f5f7fa"; c.font = "900 30px Inter, Arial"; c.textAlign = "center"; c.fillText(label, W / 2, 40);
    }} />
  </group>
);

/* =================== S1 0 – 3.77  hook: 46 million views, one painted flag =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.6, 17.5], look: [0, 3.8, -6], fov: 60 },
  { t: 3.77, pos: [0, 4.4, 15.5], look: [0, 3.8, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const sK = seg(t, 0.15, 0.7, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 2.18, 2.73, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.09]]} />
    <Lights warm="#cfe4ff" />
    <Floor kind="tile" a="#16233a" b="#101a2e" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <FlagWall p={[0, 7.6, -9.6]} w={13.5} h={5.6} />
    <Glow p={[0, 8.5, -9.0]} r={4.0} color="#38b6d9" o={0.3} />
    <Person p={[-4.6, 0, -2.4]} h={3.85} look={gamer} f={f} pose={{ mood: "shock", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -2.4]} h={3.8} look={analyst} f={f} pose={{ mood: "grin", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {sK > 0.02 ? <group position={[0, 17.4, -12]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.2, 0.95]} text="GTA VI — LEONIDA" bg="#101828" fg="#8ae8ff" size={76} frame="#38b6d9" /></group> : null}
    {bK > 0.02 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "46 MILLION", s: 100, c: "#8ae8ff" }, { t: "VIEWS", s: 54, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 9.2, -10.2]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="ONE PAINTED FLAG" color="#38b6d9" /></group> : null}
  </>);
};

/* =================== S2 3.77 – 15.14  the money, then the storm =================== */
const K2: Key[] = [
  { t: 3.77, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 15.14, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const stK = seg(t, 5.17, 5.72, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 6.94, 7.49, Easing.out(Easing.back(1.7)));
  const sgK = seg(t, 12.11, 12.66, Easing.out(Easing.back(1.7)));
  const bob = 0.12 * Math.sin(t * 2.2);
  return (<>
    <Cam t={t} keys={K2} impacts={[[7.0, 0.08]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    {/* gold coin stacks */}
    <Cyl p={[-5.0, 0.5 + bob, -3.8]} rt={0.9} h={1.0} color="#ffd36a" line={2} />
    <Cyl p={[-5.0, 1.35 + bob, -3.8]} rt={0.75} h={0.7} color="#ffd36a" line={2} />
    <Cyl p={[5.0, 0.5 - bob, -3.8]} rt={0.9} h={1.0} color="#ffd36a" line={2} />
    <Cyl p={[5.0, 1.35 - bob, -3.8]} rt={0.75} h={0.7} color="#ffd36a" line={2} />
    <Glow p={[-5.0, 2.2, -3.8]} r={1.6} color="#ffd36a" o={0.35} />
    <Glow p={[5.0, 2.2, -3.8]} r={1.6} color="#ffd36a" o={0.35} />
    <Person p={[-4.6, 0, -2.6]} h={3.85} look={gamer} f={f} pose={{ mood: "grin", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -2.6]} h={3.8} look={analyst} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
    <Plant p={[8.6, 0, -4.4]} />
    {stK > 0.02 && t < 12.11 ? <group position={[0, 9.6, -10.2]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={12.2} text="BIGGEST LAUNCH EVER" color="#2fd46a" /></group> : null}
    {bK > 0.02 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "$3.79 BILLION", s: 92, c: "#ffd36a" }, { t: "ON DAY ONE", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {sgK > 0.02 ? <group position={[0, 9.6, -10.2]} scale={[sgK, sgK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="A POLITICAL STORM" bg="#2a1214" fg="#ff8a8a" size={76} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S3 15.14 – 27.22  the wall: Taiwan in, China out =================== */
const K3: Key[] = [
  { t: 15.14, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 27.22, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const sK = seg(t, 17.98, 18.53, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 24.40, 24.95, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 25.95, 26.5, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[24.5, 0.08]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#0f1e24" b="#0b161b" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16262e" line={0} />
    <FlagWall p={[0, 5.4, -8.4]} w={13.5} h={5.6} ring={t >= 24.40} />
    <Person p={[-4.6, 0, -2.6]} h={3.85} look={gamer} f={f} pose={{ mood: "shock", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -2.6]} h={3.8} look={analyst} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
    <Plant p={[8.6, 0, -4.4]} />
    {sK > 0.02 && t < 24.40 ? <group position={[0, 13.6, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="EMILIO'S AUTO CENTER" bg="#101828" fg="#ffd36a" size={72} frame="#c9a227" /></group> : null}
    {bK > 0.02 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "TAIWAN: IN", s: 76, c: "#8affc1" }, { t: "CHINA: NOT THERE", s: 60, c: "#ff8a8a" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 9.6, -10.2]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="NO CHINA FLAG" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S4 27.22 – 36.81  the backlash spreads =================== */
const K4: Key[] = [
  { t: 27.22, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 36.81, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const sK = seg(t, 27.5, 28.05, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 32.74, 33.29, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 36.01, 36.56, Easing.out(Easing.back(1.7)));
  const shake = 0.06 * Math.sin(t * 9);
  return (<>
    <Cam t={t} keys={K4} impacts={[[32.8, 0.08]]} />
    <Lights warm="#ffc9c9" />
    <Floor kind="tile" a="#2a1214" b="#1e0c0e" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#331619" line={0} />
    <Phone p={[-4.3, 4.6 + shake, -5.0]} label="WEIBO" />
    <Phone p={[0, 5.2 - shake, -5.6]} label="DOUYIN" bars={[0.6, 0.5, 0.9, 0.8]} />
    <Phone p={[4.3, 4.6 + shake, -5.0]} label="BILIBILI" bars={[0.3, 0.8, 0.6, 0.9]} />
    <Person p={[-4.6, 0, -2.6]} h={3.85} look={gamer} f={f} pose={{ mood: "shock", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -2.6]} h={3.8} look={analyst} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
    <Plant p={[8.6, 0, -4.4]} />
    {sK > 0.02 && t < 32.74 ? <group position={[0, 13.6, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="SCREENSHOTS SPREAD FAST" bg="#101828" fg="#ff8a8a" size={72} frame="#e5233a" /></group> : null}
    {bK > 0.02 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a1214" frame="#e5233a" lines={[{ t: "46,000,000 VIEWS", s: 84, c: "#ff8a8a" }, { t: "ON WEIBO", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 9.6, -10.2]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="BOYCOTT" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S5 36.81 – 47.33  state media piles in =================== */
const K5: Key[] = [
  { t: 36.81, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 47.33, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const nK = seg(t, 38.32, 38.87, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 42.07, 42.62, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 44.37, 44.92, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[42.1, 0.08]]} />
    <Lights warm="#d8c9ff" />
    <Floor kind="tile" a="#1d1426" b="#150e1d" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241430" line={0} />
    {/* newspaper: Global Times */}
    <Box p={[-3.8, 4.6, -5.2]} s={[4.2, 3.4, 0.14]} color="#f5f7fa" line={2} />
    <CanvasPlane p={[-3.8, 4.6, -5.1]} s={[4.0, 3.2]} px={[440, 320]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H);
      c.fillStyle = "#101828"; c.font = "900 44px Inter, Arial"; c.textAlign = "center"; c.fillText("GLOBAL TIMES", W / 2, 52);
      c.fillRect(30, 74, W - 60, 6);
      c.font = "900 40px Inter, Arial"; c.fillText("FLAG TOUCHES", W / 2, 140);
      c.fillText("SOVEREIGNTY", W / 2, 190);
      c.fillStyle = "#5a5a6a"; c.fillRect(30, 220, W - 60, 10); c.fillRect(30, 248, W - 60, 10); c.fillRect(30, 276, W - 120, 10);
    }} />
    {/* TV: Beijing Radio & Television */}
    <Box p={[3.8, 4.6, -5.2]} s={[4.2, 3.4, 0.14]} color="#101828" line={2} />
    <CanvasPlane p={[3.8, 4.6, -5.1]} s={[4.0, 3.2]} px={[440, 320]} draw={(c, W, H) => {
      c.fillStyle = "#0d2f47"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#8ae8ff"; c.font = "900 36px Inter, Arial"; c.textAlign = "center"; c.fillText("BEIJING TV", W / 2, 52);
      c.fillStyle = "#e5233a"; c.beginPath(); c.arc(W / 2, 160, 34, 0, 7); c.fill();
      c.fillStyle = "#f5f7fa"; c.beginPath(); c.moveTo(W / 2 - 12, 142); c.lineTo(W / 2 - 12, 178); c.lineTo(W / 2 + 18, 160); c.closePath(); c.fill();
      c.fillStyle = "#ffd36a"; c.font = "900 40px Inter, Arial"; c.fillText("FIX IT", W / 2, 262);
    }} />
    <Person p={[-4.6, 0, -2.6]} h={3.85} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -2.6]} h={3.8} look={analyst} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
    <Plant p={[8.6, 0, -4.4]} />
    {nK > 0.02 && t < 42.07 ? <group position={[0, 13.6, -10.4]} scale={[nK, nK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="STATE MEDIA PILES IN" bg="#101828" fg="#d8c9ff" size={76} frame="#7a4a8c" /></group> : null}
    {bK > 0.02 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#241430" frame="#7a4a8c" lines={[{ t: "NATIONAL", s: 76, c: "#d8c9ff" }, { t: "SOVEREIGNTY", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 9.6, -10.2]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={12.2} text="ADMIT IT — FIX IT" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S6 47.33 – 56.35  silence, and the gray market =================== */
const K6: Key[] = [
  { t: 47.33, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 56.35, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const sK = seg(t, 47.6, 48.15, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 51.11, 51.66, Easing.out(Easing.back(1.7)));
  const gK = seg(t, 53.81, 54.36, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[51.2, 0.08]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16233a" line={0} />
    {/* the empty chair: nobody from Rockstar showed up */}
    <Box p={[0, 1.0, -5.2]} s={[3.2, 0.35, 2.6]} color="#5a3a22" line={2} />
    <Box p={[0, 2.6, -6.4]} s={[3.2, 3.4, 0.3]} color="#5a3a22" line={2} />
    <Box p={[-1.4, 0.5, -5.2]} s={[0.3, 1.0, 2.6]} color="#3a2415" line={2} />
    <Box p={[1.4, 0.5, -5.2]} s={[0.3, 1.0, 2.6]} color="#3a2415" line={2} />
    {/* gray-market consoles */}
    <Box p={[-5.0, 0.7, -3.8]} s={[2.2, 1.4, 1.4]} color="#101828" line={2} />
    <Box p={[5.0, 0.7, -3.8]} s={[2.2, 1.4, 1.4]} color="#101828" line={2} />
    <Glow p={[-5.0, 1.6, -3.8]} r={1.2} color="#38b6d9" o={0.3} />
    <Glow p={[5.0, 1.6, -3.8]} r={1.2} color="#38b6d9" o={0.3} />
    <Person p={[-4.6, 0, -2.6]} h={3.85} look={gamer} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5 }} />
    <Person p={[4.6, 0, -2.6]} h={3.8} look={analyst} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[8.6, 0, -4.4]} />
    {sK > 0.02 && t < 51.11 ? <group position={[0, 13.6, -10.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="ROCKSTAR: NO COMMENT" bg="#101828" fg="#8a8f9c" size={72} frame="#8a8f9c" /></group> : null}
    {bK > 0.02 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#38b6d9" lines={[{ t: "NOT OFFICIALLY SOLD", s: 68, c: "#8ae8ff" }, { t: "IN MAINLAND CHINA", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {gK > 0.02 ? <group position={[0, 9.6, -10.2]} scale={[gK, gK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="GRAY MARKET" color="#38b6d9" /></group> : null}
  </>);
};

/* =================== S7 56.35 – 66.62  the twist: it is only paint =================== */
const K7: Key[] = [
  { t: 56.35, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 66.62, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 57.57, 58.12, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 58.85, 59.4, Easing.out(Easing.back(1.7)));
  const pK = seg(t, 61.28, 61.83, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 65.52, 66.07, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 64.5, 65.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <FlagWall p={[0, 5.6, -8.4]} w={13.5} h={5.6} ring />
    <Glow p={[0, 6.5, -8.0]} r={3.5} color="#ffd36a" o={0.22} />
    <Person p={[-4.6, 0, -2.4]} h={3.85} look={gamer} f={f} pose={{ mood: "smile", arms: "down", lookX: 0.5 }} />
    <Person p={[4.6, 0, -2.4]} h={3.8} look={analyst} f={f} pose={{ mood: "grin", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 61.28 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "JUST BACKGROUND ART", s: 68, c: "#ffd36a" }, { t: "NOT A MISSION", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 && t < 61.28 ? <group position={[0, 9.6, -10.2]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={12.2} text="NOT A MISSION" color="#2fd46a" /></group> : null}
    {pK > 0.02 && t < 65.52 ? <group position={[0, 13.6, -11]} scale={[pK, pK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "JUST PAINT", s: 76, c: "#8affc1" }, { t: "ON A GARAGE WALL", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {qK > 0.02 ? <group position={[0, 13.6, -11]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a1214" frame="#e5233a" lines={[{ t: "WILL ROCKSTAR", s: 76, c: "#ff8a8a" }, { t: "ANSWER?", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 9.6, -9.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 3.77, 15.14, 27.22, 36.81, 47.33, 56.35, 66.62];
export const TdnV44: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#101a2e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1b140c" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0b161b" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1e0c0e" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#150e1d" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0f1624" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#121c30" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 3.77 ? "rgba(120,190,255,.06)" : t < 15.14 ? "rgba(255,200,110,.06)" : t < 27.22 ? "rgba(120,190,255,.06)" : t < 36.81 ? "rgba(255,90,90,.06)" : t < 47.33 ? "rgba(150,90,255,.06)" : t < 56.35 ? "rgba(120,190,255,.06)" : "rgba(120,170,255,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
