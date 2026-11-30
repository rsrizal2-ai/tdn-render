// FB REEL #4 — "$412 Million of Cocaine Hidden in a Port":
// Ghana's Narcotics Control Commission (NACOC) + Bureau of National Intelligence
// (BNI) seized ~2.75 tonnes of cocaine worth ~$412.5 million at Tema Port on
// Saturday night 28 Nov 2026, after a week of surveillance; arrested five foreign
// nationals. NACOC announced in a statement dated 29 Nov. Authorities have NOT
// disclosed suspects' nationalities, or the cocaine's origin/destination; still
// pursuing suspected local collaborators. NACOC called it a major blow to
// international organised crime; warned Ghana "will not serve as a haven, storage
// hub, or transit corridor" for the drug trade. Suspects "arrested", not convicted
// — no identifiable suspects shown, no nationalities named. Generic officers only.
// Sources: Accra Street Journal 30 Nov 2026; The Evening Mail 30 Nov 2026.
// Verified 1 Dec 2026.
// 9:16 720x1280 30fps, 1328 frames (44.17 s voiceover). Production only — parent releases.
// CUTS = [0, 4.61, 16.43, 25.41, 32.95, 41.11, 44.17].
// S1 hook / S2 the bust / S3 the agencies + the twist (payoff mid-video) /
// S4 the unknowns / S5 the warning / S6 closing question
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const officer: Look = { skin: "#8a5a32", body: "#1d2f4d", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#1b1b2a", shoe: "#0c0c12" };
const agent: Look = { skin: "#e8b98d", body: "#2c4a6e", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const worker: Look = { skin: "#c98f5f", body: "#c0643a", outfit: "shirt", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV03) ---------- */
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

/* ---------- shared props (same as FbV03) ---------- */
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
/* Ghana flag: red-yellow-green horizontal */
const GhanaFlag: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 0.41, 0]} s={[1.95, 0.41, 0.06]} color="#e5233a" line={1} />
    <Box p={[0, 0, 0]} s={[1.95, 0.83, 0.06]} color="#ffd23a" line={1} />
    <Box p={[0, -0.41, 0]} s={[1.95, 0.41, 0.06]} color="#2f8f4a" line={1} />
    <Ball p={[0, 0, 0.06]} r={0.22} color="#14141f" ink={0.01} />
  </group>
);
/* a stack of shipping containers */
const Containers: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[-2.6, 0.9, 0]} s={[2.4, 1.8, 1.6]} color="#2f6fb2" line={2} />
    <Box p={[0, 0.9, 0]} s={[2.4, 1.8, 1.6]} color="#c0643a" line={2} />
    <Box p={[2.6, 0.9, 0]} s={[2.4, 1.8, 1.6]} color="#2f8f4a" line={2} />
    <Box p={[-1.3, 2.7, 0]} s={[2.4, 1.8, 1.6]} color="#c9a227" line={2} />
    <Box p={[1.3, 2.7, 0]} s={[2.4, 1.8, 1.6]} color="#8a5a32" line={2} />
  </group>
);
/* an open container with white packages visible: a row protruding at the
   front face and a row peeking above the rim, lid tilted open behind */
const OpenContainer: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 1.0, 0]} s={[5.6, 2.0, 2.0]} color="#2f6fb2" line={2} />
    <Box p={[0, 2.5, -0.8]} s={[5.6, 0.22, 2.0]} color="#1d4d7a" line={2} rot={[-0.45, 0, 0]} />
    <Box p={[-2.9, 1.0, 0.4]} s={[0.22, 2.0, 1.6]} color="#1d4d7a" line={2} rot={[0, 0.5, 0]} />
    {/* front row: packages spilling out of the open face */}
    {[[-2.2, 0.6], [-1.2, 0.6], [-0.2, 0.6], [0.8, 0.6], [1.8, 0.6], [-1.7, 1.25], [-0.7, 1.25], [0.3, 1.25], [1.3, 1.25]].map(([x, y], i) => (
      <Box key={i} p={[x, y, 1.15]} s={[0.85, 0.55, 0.6]} color="#f5f7fa" line={1} />
    ))}
    {/* top row: packages peeking above the rim */}
    {[[-1.8, 2.15], [-0.6, 2.15], [0.6, 2.15], [1.8, 2.15]].map(([x, y], i) => (
      <Box key={`t${i}`} p={[x, y, 0]} s={[0.9, 0.55, 0.9]} color="#f5f7fa" line={1} />
    ))}
  </group>
);
/* a surveillance monitor: dark screen, green timeline, blinking dot */
const Monitor: React.FC<{ p: V3; t: number }> = ({ p, t }) => {
  const blink = Math.sin(t * 4) > 0 ? 1 : 0.25;
  return (
    <group position={p}>
      <Box p={[0, 0, 0]} s={[6.4, 3.6, 0.3]} color="#101828" line={2} />
      <CanvasPlane p={[0, 0, 0.2]} s={[5.8, 3.0]} px={[580, 300]} draw={(c, W, H) => {
        c.fillStyle = "#0d1524"; c.fillRect(0, 0, W, H);
        c.strokeStyle = "#2fd46a"; c.lineWidth = 4; c.beginPath(); c.moveTo(30, 150); c.lineTo(W - 30, 150); c.stroke();
        c.fillStyle = "#2fd46a";
        for (let i = 0; i < 7; i++) { const x = 50 + i * 76; c.beginPath(); c.arc(x, 150, 14, 0, 7); c.fill(); }
        c.fillStyle = "#ffd36a"; c.font = "900 34px Inter, Arial"; c.textAlign = "center";
        c.fillText("7 DAYS OF SURVEILLANCE", W / 2, 52);
        c.fillStyle = "#8ae8ff"; c.fillText("TEMA PORT — NIGHT", W / 2, H - 40);
      }} />
      <Ball p={[2.4, 1.1, 0.4]} r={0.16} color={blink > 0.5 ? "#ff3b3b" : "#5a1a1a"} ink={0.01} />
    </group>
  );
};

/* =================== S1 0 – 4.61  hook: $412.5M of cocaine, one port, one night =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.0], look: [0, 4.4, -6], fov: 60 },
  { t: 4.61, pos: [0, 4.2, 16.2], look: [0, 4.4, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.35, 0.9, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 1.5, 2.05, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 2.9, 3.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.5, 0.08]]} />
    <Lights warm="#dfe8ff" />
    <Stars p={[0, 9.5, -11]} s={[26, 12]} t={t} />
    <Floor kind="tile" a="#0d1a2e" b="#0a1424" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#101d33" line={0} />
    <Containers p={[0, 2.6, -7.6]} />
    <Person p={[-4.4, 0, -4.6]} h={3.85} look={officer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.4, 0, -4.6]} h={3.85} look={agent} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "$412,500,000", s: 84, c: "#ff9a8a" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 10.0, -10.0]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "OF COCAINE", s: 84, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 6.6, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="ONE PORT. ONE NIGHT." bg="#0d2f47" fg="#8ae8ff" size={76} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S2 4.61 – 16.43  the bust: 2.75 tonnes, $412.5M, 5 arrested =================== */
const K2: Key[] = [
  { t: 4.61, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 16.43, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const tK = seg(t, 5.0, 5.55, Easing.out(Easing.back(1.7)));
  const wK = seg(t, 11.6, 12.15, Easing.out(Easing.back(1.7)));
  const aK = seg(t, 14.8, 15.35, Easing.out(Easing.back(2.2)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[5.0, 0.08]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    <OpenContainer p={[0, 0.4, -5.6]} />
    <Person p={[-4.6, 0, -3.4]} h={3.85} look={officer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -3.4]} h={3.85} look={agent} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Sign p={[0, 17.4, -12]} s={[9.6, 0.95]} text="TEMA PORT — SATURDAY NIGHT" bg="#101828" fg="#ffd36a" size={72} frame="#c9a227" />
    {tK > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[tK, tK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "2.75 TONNES", s: 84, c: "#8ae8ff" }]} /></group> : null}
    {wK > 0.02 ? <group position={[0, 10.0, -10.0]} scale={[wK, wK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#1d1608" frame="#c9a227" lines={[{ t: "WORTH $412.5 MILLION", s: 56, c: "#ffd36a" }]} /></group> : null}
    {aK > 0.02 ? <group position={[0, 6.2, -9.6]} scale={[aK, aK, 1]}><Stamp p={[0, 0, 0]} w={10.6} text="5 ARRESTED" /></group> : null}
  </>);
};

/* =================== S3 16.43 – 25.41  the agencies + the twist: watched a full week =================== */
const K3: Key[] = [
  { t: 16.43, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 25.41, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const nK = seg(t, 17.0, 17.55, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 19.0, 19.55, Easing.out(Easing.back(1.7)));
  const wK = seg(t, 23.0, 23.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[23.0, 0.09]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#14263e" b="#101e33" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Monitor p={[0, 5.2, -8.6]} t={t} />
    <Person p={[-4.6, 0, -3.4]} h={3.85} look={officer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -3.4]} h={3.85} look={agent} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {nK > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#38b6d9" lines={[{ t: "NACOC + BNI", s: 84, c: "#8ae8ff" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 10.0, -10.0]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "ANNOUNCED SUNDAY", s: 64, c: "#ffd36a" }]} /></group> : null}
    {wK > 0.02 ? <group position={[0, 6.6, -9.8]} scale={[wK, wK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "WATCHED FOR A FULL WEEK", s: 56, c: "#8affc1" }]} /></group> : null}
  </>);
};

/* =================== S4 25.41 – 32.95  the unknowns: no names, no origin, no destination =================== */
const K4: Key[] = [
  { t: 25.41, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 32.95, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const nK = seg(t, 26.0, 26.55, Easing.out(Easing.back(1.7)));
  const oK = seg(t, 28.5, 29.05, Easing.out(Easing.back(1.7)));
  const hK = seg(t, 31.0, 31.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[26.0, 0.08]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#2a0f14" b="#1d0a0e" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3d1a22" line={0} />
    {/* a big question mark low on the wall: what is still unknown (clear of the
        S4 sign at y=6.6, which pops later) */}
    <CanvasPlane p={[0, 4.0, -9.6]} s={[3.2, 3.2]} px={[256, 256]} frame="#e5233a" draw={(c, W, H) => {
      c.fillStyle = "#2a0f14"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#ff9a8a"; c.font = "900 190px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText("?", W / 2, H / 2 + 6);
    }} />
    <Person p={[-4.6, 0, -3.4]} h={3.85} look={officer} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, hunch: 0.3, nerv: 0.3 }} />
    <Person p={[4.6, 0, -3.4]} h={3.85} look={agent} f={f} pose={{ mood: "worry", arms: "head", armK: 0.7, lookX: -0.5, nerv: 0.3 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {nK > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NO NAMES RELEASED", s: 64, c: "#ff9a8a" }]} /></group> : null}
    {oK > 0.02 ? <group position={[0, 10.0, -10.0]} scale={[oK, oK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "NO ORIGIN. NO DESTINATION.", s: 52, c: "#ffd36a" }]} /></group> : null}
    {hK > 0.02 ? <group position={[0, 6.6, -9.8]} scale={[hK, hK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="STILL HUNTING COLLABORATORS" bg="#101828" fg="#ffd36a" size={64} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S5 32.95 – 41.11  the warning: no haven, no hub, no corridor =================== */
const K5: Key[] = [
  { t: 32.95, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 41.11, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 33.5, 34.05, Easing.out(Easing.back(1.7)));
  const hK = seg(t, 36.0, 36.55, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 38.5, 39.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[36.0, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#0d2f1a" b="#0a2412" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d3a52" line={0} />
    <Cyl p={[-4.8, 3.2, -4.2]} rt={0.09} rb={0.09} h={6.4} color="#8a8f9c" line={1} />
    <GhanaFlag p={[-4.8, 5.6, -4.2]} />
    <Cyl p={[4.8, 3.2, -4.2]} rt={0.09} rb={0.09} h={6.4} color="#8a8f9c" line={1} />
    <GhanaFlag p={[4.8, 5.6, -4.2]} />
    <Person p={[-3.4, 0, -3.2]} h={3.85} look={officer} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.4 }} />
    <Person p={[3.4, 0, -3.2]} h={3.85} look={agent} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: -0.4 }} />
    <Plant p={[0, 0, -4.8]} />
    {bK > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "A MAJOR BLOW", s: 76, c: "#8affc1" }]} /></group> : null}
    {hK > 0.02 ? <group position={[0, 10.0, -10.0]} scale={[hK, hK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "NO HAVEN. NO HUB.", s: 64, c: "#ffd36a" }]} /></group> : null}
    {cK > 0.02 ? <group position={[0, 6.6, -9.8]} scale={[cK, cK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="NO TRANSIT CORRIDOR" bg="#2a0f14" fg="#ff9a8a" size={76} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S6 41.11 – 44.17  closing: who were the local collaborators? =================== */
const K6: Key[] = [
  { t: 41.11, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 44.17, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const qK = seg(t, 41.5, 42.05, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 43.0, 43.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Person p={[-4.6, 0, -3.4]} h={3.85} look={officer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -3.4]} h={3.85} look={agent} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {qK > 0.02 ? <group position={[0, 10.4, -10.0]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "WHO WERE THE LOCAL", s: 60, c: "#8ae8ff" }, { t: "COLLABORATORS?", s: 68, c: "#ffd36a" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 6.4, -9.6]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 4.61, 16.43, 25.41, 32.95, 41.11, 44.17];
export const FbV04: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1424">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101c30" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#101c30" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d1608" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0c1626" trans="ghost">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0c1626">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 4.61 ? "rgba(120,190,255,.06)" : t < 16.43 ? "rgba(255,200,110,.06)" : t < 25.41 ? "rgba(120,190,255,.06)" : t < 32.95 ? "rgba(255,80,80,.06)" : t < 41.11 ? "rgba(80,255,150,.06)" : "rgba(255,200,110,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
