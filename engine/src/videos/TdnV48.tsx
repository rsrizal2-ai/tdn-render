// TDN v48 — "The Phone Call That Never Happened":
// A purported transcript of a phone call between British PM Andy Burnham and
// French President Emmanuel Macron, allegedly 16 Oct, circulated in Russian
// state media this week. Both governments say the call never happened and the
// transcript is fake. First appeared ~1 Dec on Medium account "Well-wisher81",
// its only post, in Japanese; account since suspended. Fake text: keep Ukraine
// fighting until 2029, cut Russia off from Kaliningrad and Crimea. Russia
// summoned both ambassadors (~30 min each, per Interfax); Lavrov called it a
// "confession of guilt"; Peskov said Moscow has "no doubt" it is authentic.
// French Foreign Ministry mocked it on X: document dated 16 Oct 2008, when
// Nicolas Sarkozy ran France and Gordon Brown ran Britain ("time travel
// exists"). Joint statement: "a new low for the Kremlin"; Miliband called it
// "transparent and ridiculous nonsense".
// Sources: CNN 4 Dec 2026; AP (via Barchart) 4-5 Dec 2026; Fox News / The Times
// (2008 date detail). Verified 6 Dec 2026.
// 9:16 720x1280 30fps, 2099 frames (69.87 s voiceover). Production only — parent releases.
// CUTS = [0, 11.99, 20.22, 30.41, 40.94, 52.67, 63.78, 69.87].
// S1 hook / S2 origin: Medium post / S3 fake contents / S4 Moscow believed it /
// S5 denials / S6 the 2008 giveaway / S7 a new low + close
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, Calendar, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const macron: Look = { skin: "#e8b98d", body: "#1d2f4d", outfit: "suit", tie: "#2f6fd4", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const burnham: Look = { skin: "#f2c894", body: "#3a3a44", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#8a8f9c", shoe: "#0c0c12" };
const lavrov: Look = { skin: "#e8b98d", body: "#241a12", outfit: "suit", tie: "#8a8f9c", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const peskov: Look = { skin: "#d9a06a", body: "#2a2a33", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#3a3a44", shoe: "#0c0c12" };
const miliband: Look = { skin: "#f2c894", body: "#1d2f4d", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const sarkozy: Look = { skin: "#e8b98d", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#b8bcc4", shoe: "#0c0c12" };
const brown: Look = { skin: "#f2c894", body: "#3a3a44", outfit: "suit", tie: "#8a8f9c", hair: "short", hairColor: "#b8bcc4", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as TdnV45) ---------- */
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

/* ---------- shared props (same pattern as TdnV45) ---------- */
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
/* a toon smartphone with a red X on the screen: the call that never was */
const Phone: React.FC<{ p: V3; t: number }> = ({ p, t }) => {
  const bob = Math.sin(t * 2.2) * 0.08;
  return (
    <group position={[p[0], p[1] + bob, p[2]]} rotation={[0, 0, -0.06]}>
      <Box p={[0, 0, 0]} s={[2.2, 4.4, 0.3]} color="#101828" line={2} />
      <CanvasPlane p={[0, 0, 0.18]} s={[1.9, 3.8]} px={[256, 512]} draw={(c, W, H) => {
        c.fillStyle = "#0d2f47"; c.fillRect(0, 0, W, H);
        c.fillStyle = "#e5233a"; c.font = "900 64px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle";
        c.fillText("NO CALL", W / 2, 150);
        c.strokeStyle = "#e5233a"; c.lineWidth = 22; c.beginPath(); c.arc(W / 2, 300, 70, 0, 7); c.stroke();
        c.beginPath(); c.moveTo(W / 2 - 48, 252); c.lineTo(W / 2 + 48, 348); c.stroke();
        c.fillStyle = "#8ae8ff"; c.font = "900 34px Inter, Arial";
        c.fillText("NO AUDIO", W / 2, 430); c.fillText("NO RECORD", W / 2, 470);
      }} />
    </group>
  );
};

/* =================== S1 0 – 11.99  hook: the phone call that never happened =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.6, 17.5], look: [0, 3.8, -6], fov: 60 },
  { t: 11.99, pos: [0, 4.4, 15.5], look: [0, 3.8, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 10.42, 10.97, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#1a1426" b="#130e1d" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241430" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={4.0} color="#e5233a" o={0.3} />
    <Phone p={[0, 4.6, -6.0]} t={t} />
    <Person p={[-5.8, 0, -2.4]} h={3.85} look={macron} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.8, 0, -2.4]} h={3.8} look={burnham} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.3 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    <Sign p={[0, 17.4, -12]} s={[12.4, 0.95]} text="LONDON — PARIS" bg="#101828" fg="#ffd36a" size={72} frame="#c9a227" />
    {bK > 0.02 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "THE PHONE CALL", s: 68, c: "#ffd36a" }, { t: "THAT NEVER HAPPENED", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.2, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="ONE DATE GIVES IT AWAY" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S2 11.99 – 20.22  origin: one Medium post, in Japanese =================== */
const K2: Key[] = [
  { t: 11.99, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 20.22, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 14.2, 14.75, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 16.48, 17.03, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[14.4, 0.08]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#101c2e" b="#0c1524" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16233a" line={0} />
    {/* laptop screen: a Medium post card with text lines + "1 POST ONLY" */}
    <CanvasPlane p={[0, 6.4, -8.6]} s={[10.5, 7.0]} px={[900, 600]} frame="#38b6d9" draw={(c, W, H) => {
      c.fillStyle = "#0d2f47"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#f5f7fa"; c.textAlign = "left"; c.textBaseline = "middle"; c.font = "900 52px Inter, Arial";
      c.fillText("MEDIUM", 48, 62);
      c.fillStyle = "#e5233a"; c.textAlign = "right"; c.font = "900 44px Inter, Arial";
      c.fillText("1 POST ONLY", W - 48, 62);
      c.strokeStyle = "rgba(138,232,255,.6)"; c.lineWidth = 3;
      c.beginPath(); c.moveTo(48, 110); c.lineTo(W - 48, 110); c.stroke();
      c.fillStyle = "rgba(245,247,250,.85)";
      for (let i = 0; i < 6; i++) { const y = 170 + i * 56; const wdt = i === 5 ? 420 : 700 - (i % 3) * 90; c.fillRect(48, y, wdt, 22); }
      c.fillStyle = "#ffd36a"; c.textAlign = "center"; c.font = "900 44px Inter, Arial";
      c.fillText("ACCOUNT SUSPENDED", W / 2, 540);
    }} />
    <Person p={[-5.6, 0, -2.6]} h={3.85} look={macron} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -2.6]} h={3.8} look={burnham} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 16.48 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "ONE POST.", s: 68, c: "#8ae8ff" }, { t: "DECEMBER 1.", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.2} text="WRITTEN IN JAPANESE" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S3 20.22 – 30.41  fake contents: 2029, Kaliningrad, Crimea =================== */
const K3: Key[] = [
  { t: 20.22, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 30.41, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 24.6, 25.15, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 27.3, 27.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[24.7, 0.08]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    {/* stylised map panel: Baltic top, Black Sea bottom, two red targets */}
    <CanvasPlane p={[0, 6.4, -8.6]} s={[10.5, 7.0]} px={[900, 600]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#0d2f47"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#16233a";
      c.beginPath(); c.moveTo(120, 90); c.lineTo(780, 90); c.lineTo(820, 300); c.lineTo(700, 520); c.lineTo(200, 520); c.lineTo(90, 320); c.closePath(); c.fill();
      c.fillStyle = "#e5233a"; c.beginPath(); c.arc(330, 180, 20, 0, 7); c.fill();
      c.beginPath(); c.arc(560, 420, 20, 0, 7); c.fill();
      c.strokeStyle = "#e5233a"; c.lineWidth = 5;
      c.beginPath(); c.arc(330, 180, 34, 0, 7); c.stroke();
      c.beginPath(); c.arc(560, 420, 34, 0, 7); c.stroke();
      c.fillStyle = "#f5f7fa"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 40px Inter, Arial";
      c.fillText("KALININGRAD", 330, 120);
      c.fillText("CRIMEA", 560, 490);
      c.fillStyle = "#8ae8ff"; c.font = "900 36px Inter, Arial";
      c.fillText("BALTIC SEA", 620, 140);
      c.fillText("BLACK SEA", 300, 480);
    }} />
    <Person p={[-5.6, 0, -2.6]} h={3.85} look={lavrov} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, 0, -2.6]} h={3.8} look={peskov} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 27.3 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "WAR UNTIL 2029", s: 76, c: "#ff6a7a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="KALININGRAD + CRIMEA" color="#c9a227" /></group> : null}
  </>);
};

/* =================== S4 30.41 – 40.94  Moscow believed it: summoned, Lavrov, Peskov =================== */
const K4: Key[] = [
  { t: 30.41, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 40.94, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 30.41, 30.96, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 33.83, 34.38, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 35.32, 35.87, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 37.64, 38.19, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[35.4, 0.08]]} />
    <Lights warm="#d8c9ff" />
    <Floor kind="tile" a="#1d1426" b="#150e1d" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241430" line={0} />
    {/* ministry desk */}
    <Box p={[0, 1.1, -6.4]} s={[9.0, 2.2, 1.6]} color="#3a2c1c" line={2} />
    <Person p={[-2.6, 0, -2.6]} h={3.85} look={lavrov} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[2.6, 0, -2.6]} h={3.8} look={peskov} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[8.6, 0, -4.4]} />
    {bK > 0.02 && t < 33.83 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "AMBASSADORS", s: 68, c: "#ffd36a" }, { t: "SUMMONED", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 35.32 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.2} text="30 MINUTES EACH" color="#2fd46a" /></group> : null}
    {b2K > 0.02 && t < 37.64 ? <group position={[0, 13.6, -11]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2e1414" frame="#e5233a" lines={[{ t: "CONFESSION", s: 68, c: "#ff6a7a" }, { t: "OF GUILT", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[s2K, s2K, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="NO DOUBT IT IS REAL" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S5 40.94 – 52.67  denials: London and Paris =================== */
const K5: Key[] = [
  { t: 40.94, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 52.67, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 40.94, 41.49, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 48.84, 49.39, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[41.0, 0.08]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    {/* two podiums: London left, Paris right */}
    <Box p={[-4.4, 1.0, -5.2]} s={[3.4, 2.0, 1.4]} color="#1d2f4d" line={2} />
    <Box p={[4.4, 1.0, -5.2]} s={[3.4, 2.0, 1.4]} color="#2a3a5e" line={2} />
    <Person p={[-4.4, 0, -3.4]} h={3.9} look={burnham} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.4, 0, -3.4]} h={3.9} look={macron} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Person p={[0, 0, -2.4]} h={3.8} look={miliband} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 48.84 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "NEVER HAPPENED", s: 76, c: "#ff6a7a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="RIDICULOUS NONSENSE" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S6 52.67 – 63.78  the giveaway: dated October 16, 2008 =================== */
const K6: Key[] = [
  { t: 52.67, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 63.78, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 56.78, 57.33, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 57.55, 58.1, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 62.08, 62.63, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[56.9, 0.08]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16233a" line={0} />
    <Person p={[-5.4, 0, -2.4]} h={3.85} look={sarkozy} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -2.4]} h={3.8} look={brown} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 57.55 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "DATED: OCT 16, 2008", s: 64, c: "#8ae8ff" }]} /></group> : null}
    {nK > 0.02 && t < 62.08 ? <group position={[0, 13.6, -11]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "SARKOZY + BROWN", s: 60, c: "#8ae8ff" }, { t: "RAN BOTH COUNTRIES", s: 56, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="TIME TRAVEL EXISTS" color="#2fd46a" /></group> : null}
    {/* the 2008 calendar, centre stage once the date lands */}
    {bK > 0.02 ? <group position={[0, 6.2, -8.6]}><Calendar p={[0, 0, 0]} s={6.4} month="OCT" day="16" mark="2008" markK={1} /></group> : null}
  </>);
};

/* =================== S7 63.78 – 69.87  a new low + close =================== */
const K7: Key[] = [
  { t: 63.78, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 69.87, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 65.27, 65.82, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 68.33, 68.88, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Person p={[-5.4, 0, -2.4]} h={3.85} look={burnham} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -2.4]} h={3.8} look={macron} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 68.33 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "A NEW LOW", s: 76, c: "#ff6a7a" }, { t: "FOR THE KREMLIN", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.0, -9.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 11.99, 20.22, 30.41, 40.94, 52.67, 63.78, 69.87];
export const TdnV48: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#130e1d">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c1524" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1b140c" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#150e1d" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1b140c" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0f1624" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#121c30" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 11.99 ? "rgba(255,200,110,.06)" : t < 20.22 ? "rgba(120,190,255,.06)" : t < 30.41 ? "rgba(255,200,110,.06)" : t < 40.94 ? "rgba(150,90,255,.06)" : t < 52.67 ? "rgba(255,200,110,.06)" : t < 63.78 ? "rgba(120,190,255,.06)" : "rgba(120,170,255,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
