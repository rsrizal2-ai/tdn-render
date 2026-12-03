// TDN v40 — "Gambia Votes With Marbles, Not Ballots":
// The Gambia picks its president on Saturday 5 December 2026 by dropping
// a single glass marble into a sealed drum — no paper ballots. 1,146,474
// registered voters; 1,773 polling stations; 53 constituencies; 7
// candidates. System in use since the 1960s; the marble strikes a bicycle
// bell inside the drum; marbles are counted on hole boards in public.
// Incumbent Adama Barrow, 61, seeks a third term after ending 22 years of
// dictatorship in 2016 on a one-term promise. Main challengers Ousainou
// Darboe, 78, and Talib Bensouda, 40. One recent poll (Gambia Participates,
// 18 Nov) has the top three within 4 points (28/25/24). Twist: single
// round, first past the post — most marbles wins, no runoff, no 50% needed;
// results the day after.
// Sources: AP (via reflector.com) 3 Dec 2026; Wikipedia 2026 Gambian
// presidential election; TalkAfrica; The African Mirror; The Times.
// Verified 4 Dec 2026.
// 9:16 720x1280 30fps, 2213 frames (73.69 s voiceover). Production only — parent releases.
// CUTS = [0, 9.30, 15.98, 26.94, 42.67, 58.59, 62.05, 73.69].
// S1 hook / S2 smallest country, no paper / S3 how it works: the bell /
// S4 since the 1960s: the count / S5 the race: third term? /
// S6 poll punch: within 4 points / S7 twist + close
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

const voter: Look = { skin: "#8a5a3b", body: "#2f7a3d", outfit: "shirt", hair: "short", hairColor: "#1c1c22", shoe: "#1b1b2a" };
const official: Look = { skin: "#e8b98d", body: "#e8e8e8", outfit: "shirt", hair: "short", hairColor: "#3a3a3a", shoe: "#0c0c12" };
const elder: Look = { skin: "#6b4423", body: "#1d4d2f", outfit: "suit", tie: "#ffd36a", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const rival: Look = { skin: "#7a4a28", body: "#1d2f4d", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const mayor: Look = { skin: "#5e3a22", body: "#5e2a2a", outfit: "suit", tie: "#8affc1", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as TdnV37) ---------- */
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

/* ---------- shared props (same pattern as TdnV37) ---------- */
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
      // Deterministic size: Inter 900 uppercase averages ~0.66em/char; never
      // trust canvas measureText here (font may not be loaded yet -> no shrink -> overflow).
      const fs = Math.min(118, Math.floor(900 / (0.66 * text.length)));
      c.font = `900 ${fs}px Inter, Arial`;
      c.fillText(text, W / 2, H / 2 + 4);
    }} />
  </group>
);
/* a voting drum: painted cylinder, gold rim, drop tube, photo plate with a generic silhouette */
const Drum: React.FC<{ p: V3; color: string; dark: string; skin: string; suit: string }> = ({ p, color, dark, skin, suit }) => (
  <group position={p}>
    <Cyl p={[0, 1.6, 0]} rt={1.5} h={3.2} color={color} line={2} />
    <Cyl p={[0, 3.25, 0]} rt={1.56} h={0.18} color={dark} line={1} />
    <Cyl p={[0, 3.75, 0]} rt={0.32} h={0.9} color="#c9a227" line={1} />
    <CanvasPlane p={[0, 1.9, 1.53]} s={[2.0, 2.0]} px={[256, 256]} draw={(c, W, H) => {
      c.fillStyle = "#f5f7fa"; c.fillRect(0, 0, W, H);
      c.fillStyle = color; c.fillRect(0, H - 44, W, 44);
      c.fillStyle = skin; c.beginPath(); c.arc(W / 2, 96, 44, 0, 7); c.fill();
      c.fillStyle = suit; c.beginPath(); c.moveTo(W / 2 - 72, H - 44); c.quadraticCurveTo(W / 2, 128, W / 2 + 72, H - 44); c.closePath(); c.fill();
      c.strokeStyle = "#101828"; c.lineWidth = 6; c.strokeRect(3, 3, W - 6, H - 6);
    }} />
  </group>
);

/* =================== S1 0 – 9.30  hook: 1.1M voters, zero ballot papers =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.6, 17.5], look: [0, 3.8, -6], fov: 60 },
  { t: 9.30, pos: [0, 4.4, 15.5], look: [0, 3.8, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 2.15, 2.7, Easing.out(Easing.back(1.7)));
  const bob = 1.2 + 0.15 * Math.sin(t * 2.0);
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.09]]} />
    <Lights warm="#ffe8c9" />
    <Floor kind="tile" a="#2a2118" b="#211a12" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#33261a" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={4.0} color="#ffd36a" o={0.3} />
    <Drum p={[-4.2, 0, -5.2]} color="#2f7a3d" dark="#1d4d2f" skin="#8a5a3b" suit="#2f7a3d" />
    <Drum p={[0, 0, -5.6]} color="#2a4a7a" dark="#1d2f4d" skin="#6b4423" suit="#2a4a7a" />
    <Drum p={[4.2, 0, -5.2]} color="#7a2a2a" dark="#4d1d1d" skin="#7a4a28" suit="#7a2a2a" />
    {/* hero marble: one giant glass marble, bobbing in front of the drums */}
    <Ball p={[0, bob, -3.0]} r={0.9} color="#9fd8ff" ink={0.02} />
    <Glow p={[0, bob, -2.6]} r={1.1} color="#8ae8ff" o={0.35} />
    <Person p={[-5.8, 0, -2.4]} h={3.85} look={voter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.8, 0, -2.4]} h={3.8} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    <Sign p={[0, 17.4, -12]} s={[11.2, 0.95]} text="THE GAMBIA — DECEMBER 5" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" />
    {bK > 0.02 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "1.1M VOTERS", s: 76, c: "#8affc1" }, { t: "ZERO BALLOT PAPERS", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 8.2, -10.2]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="WITH MARBLES" color="#2fd46a" /></group> : null}
  </>);
};

/* =================== S2 9.30 – 15.98  smallest country, no paper =================== */
const K2: Key[] = [
  { t: 9.30, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 15.98, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 9.49, 10.04, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 13.51, 14.06, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[9.6, 0.08]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    {/* the voting booth: two side walls, one drum inside */}
    <Box p={[-3.4, 3.2, -6.4]} s={[0.4, 6.4, 3.0]} color="#7a4a2a" line={1} />
    <Box p={[3.4, 3.2, -6.4]} s={[0.4, 6.4, 3.0]} color="#7a4a2a" line={1} />
    <Box p={[0, 6.6, -6.4]} s={[7.2, 0.4, 3.0]} color="#7a4a2a" line={1} />
    <Drum p={[0, 0, -6.0]} color="#2f7a3d" dark="#1d4d2f" skin="#8a5a3b" suit="#2f7a3d" />
    <Person p={[-4.8, 0, -2.6]} h={3.85} look={voter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.8, 0, -2.6]} h={3.8} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 13.51 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "SMALLEST COUNTRY", s: 64, c: "#8affc1" }, { t: "ON MAINLAND AFRICA", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {nK > 0.02 ? <group position={[0, 10.0, -10]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "NO PAPER.", s: 68, c: "#ffd36a" }, { t: "NO MACHINES. NO SCREENS.", s: 56, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 15.98 – 26.94  how it works: drop, bell, one vote =================== */
const K3: Key[] = [
  { t: 15.98, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 26.94, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 16.8, 17.35, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 25.37, 25.92, Easing.out(Easing.back(1.7)));
  const drop = clamp((t - 19.04) / (22.07 - 19.04));
  const my = lerp(8.6, 4.0, drop * drop);
  const mx = lerp(-1.6, 0, drop);
  const ding = t >= 24.75 && t < 25.7 ? 0.85 : 0.15;
  return (<>
    <Cam t={t} keys={K3} impacts={[[24.8, 0.09]]} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#14263e" b="#101e33" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Drum p={[0, 0, -5.2]} color="#2a4a7a" dark="#1d2f4d" skin="#6b4423" suit="#2a4a7a" />
    {/* the marble drops into the tube, then the bell rings */}
    {t >= 18.9 && t < 24.75 ? <Ball p={[mx, my, -4.6]} r={0.42} color="#9fd8ff" ink={0.02} /> : null}
    <Glow p={[0, 4.4, -4.6]} r={0.9} color="#ffd36a" o={ding} />
    <Person p={[-4.6, 0, -2.4]} h={3.85} look={voter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [1.1, 0.5], lookX: 0.5 }} />
    <Person p={[4.6, 0, -2.4]} h={3.8} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[8.6, 0, -4.4]} />
    <Sign p={[0, 17.4, -12]} s={[11.2, 0.95]} text="HOW IT WORKS" bg="#101828" fg="#8ae8ff" size={84} frame="#38b6d9" />
    {bK > 0.02 && t < 25.37 ? <group key="s3-board-a" position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "ONE GLASS MARBLE", s: 68, c: "#8ae8ff" }, { t: "ONE VOTE", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group key="s3-sign-b" position={[0, 9.6, -10.2]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 4.2]} text={"ONE RING,\nONE VOTE"} bg="#101828" fg="#ffd36a" size={300} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S4 26.94 – 42.67  since the 1960s: the count =================== */
const K4: Key[] = [
  { t: 26.94, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 42.67, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const sK = seg(t, 27.65, 28.2, Easing.out(Easing.back(1.7)));
  const bK = seg(t, 37.08, 37.63, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 39.92, 40.47, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[27.8, 0.08]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    {/* the counting board: holes fill with marbles, counted in public */}
    <CanvasPlane p={[0, 4.8, -8.6]} s={[11.5, 6.0]} px={[1024, 534]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#0d1524"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#ffd36a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 44px Inter, Arial";
      c.fillText("COUNTED IN PUBLIC", W / 2, 46);
      for (let r = 0; r < 4; r++) {
        for (let col = 0; col < 10; col++) {
          const x = 82 + col * 98, y = 130 + r * 96, filled = r * 10 + col < 26;
          c.beginPath(); c.arc(x, y, 30, 0, 7);
          if (filled) { c.fillStyle = "#9fd8ff"; c.fill(); c.strokeStyle = "#0d1524"; c.lineWidth = 4; c.stroke(); }
          else { c.strokeStyle = "#3a4a63"; c.lineWidth = 4; c.stroke(); }
        }
      }
    }} />
    <Drum p={[-3.6, 0, -4.6]} color="#2f7a3d" dark="#1d4d2f" skin="#8a5a3b" suit="#2f7a3d" />
    <Person p={[-4.8, 0, -2.6]} h={3.85} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.8, 0, -2.6]} h={3.8} look={elder} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[9.2, 0, -3.6]} />
    {sK > 0.02 && t < 37.08 ? <group position={[0, 13.6, -11]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="SINCE THE 1960s" bg="#101828" fg="#ffd36a" size={84} frame="#c9a227" /></group> : null}
    {bK > 0.02 && t < 39.92 ? <group position={[0, 10.2, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "1,773 POLLING", s: 68, c: "#8affc1" }, { t: "STATIONS", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {cK > 0.02 ? <group position={[0, 10.2, -10]} scale={[cK, cK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "53 CONSTITUENCIES", s: 64, c: "#ffd36a" }, { t: "7 CANDIDATES", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 42.67 – 58.59  the race: a third term? =================== */
const K5: Key[] = [
  { t: 42.67, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 58.59, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 44.22, 44.77, Easing.out(Easing.back(1.7)));
  const hK = seg(t, 50.06, 50.61, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 54.78, 55.33, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[44.4, 0.08]]} />
    <Lights warm="#bcd2ff" />
    <Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16233a" line={0} />
    {/* three drums, three names: the incumbent and his two main challengers */}
    <Drum p={[-4.0, 0, -5.2]} color="#2f7a3d" dark="#1d4d2f" skin="#6b4423" suit="#1d4d2f" />
    <Drum p={[0, 0, -5.6]} color="#2a4a7a" dark="#1d2f4d" skin="#7a4a28" suit="#1d2f4d" />
    <Drum p={[4.0, 0, -5.2]} color="#7a2a2a" dark="#4d1d1d" skin="#5e3a22" suit="#5e2a2a" />
    <Sign p={[-4.0, 5.6, -4.4]} s={[3.9, 0.85]} text="BARROW" bg="#0d2f1a" fg="#8affc1" size={72} frame="#2fd46a" />
    <Sign p={[0, 5.6, -4.8]} s={[3.9, 0.85]} text="DARBOE" bg="#101828" fg="#8ae8ff" size={72} frame="#38b6d9" />
    <Sign p={[4.0, 5.6, -4.4]} s={[3.9, 0.85]} text="BENSOUDA" bg="#101828" fg="#ffb3b3" size={60} frame="#e5233a" />
    <Person p={[-4.8, 0, -2.6]} h={3.85} look={elder} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.8, 0, -2.6]} h={3.8} look={rival} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 50.06 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "A THIRD TERM?", s: 76, c: "#8affc1" }, { t: "BARROW, 61", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {hK > 0.02 && t < 54.78 ? <group position={[0, 10.0, -10]} scale={[hK, hK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "HE PROMISED", s: 68, c: "#ffd36a" }, { t: "ONE TERM", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {cK > 0.02 ? <group position={[0, 10.0, -10]} scale={[cK, cK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#38b6d9" lines={[{ t: "DARBOE, 78", s: 68, c: "#8ae8ff" }, { t: "BENSOUDA, 40", s: 68, c: "#ffb3b3" }]} /></group> : null}
  </>);
};

/* =================== S6 58.59 – 62.05  poll punch: within 4 points =================== */
const K6: Key[] = [
  { t: 58.59, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 62.05, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S6 = ({ t, f }: Ctx) => {
  const prog = clamp(seg(t, 59.0, 61.2));
  const sK = seg(t, 60.82, 61.37, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[60.9, 0.08]]} />
    <Lights warm="#d8c9ff" />
    <Floor kind="tile" a="#1d1426" b="#150e1d" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241430" line={0} />
    {/* three bars, nearly level: 28 / 25 / 24 */}
    <CanvasPlane p={[0, 5.6, -8.4]} s={[10.5, 6.2]} px={[900, 531]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#0d1524"; c.fillRect(0, 0, W, H);
      c.strokeStyle = "#22314e"; c.lineWidth = 2;
      for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(0, (H / 4) * i); c.lineTo(W, (H / 4) * i); c.stroke(); }
      const base = H - 90, maxH = 330;
      const bH = maxH * (28 / 28) * prog, dH = maxH * (25 / 28) * prog, sH = maxH * (24 / 28) * prog;
      c.fillStyle = "#2fd46a"; c.fillRect(120, base - bH, 170, bH);
      c.fillStyle = "#38b6d9"; c.fillRect(365, base - dH, 170, dH);
      c.fillStyle = "#e5233a"; c.fillRect(610, base - sH, 170, sH);
      c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 72px Inter, Arial";
      c.fillStyle = "#8affc1"; c.fillText("28", 205, base - bH - 52);
      c.fillStyle = "#8ae8ff"; c.fillText("25", 450, base - dH - 52);
      c.fillStyle = "#ffb3b3"; c.fillText("24", 695, base - sH - 52);
      c.font = "900 40px Inter, Arial";
      c.fillStyle = "#8affc1"; c.fillText("BARROW", 205, H - 44);
      c.fillStyle = "#8ae8ff"; c.fillText("DARBOE", 450, H - 44);
      c.fillStyle = "#ffb3b3"; c.fillText("BENSOUDA", 695, H - 44);
    }} />
    <Person p={[-4.8, 0, -2.6]} h={3.85} look={mayor} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.8, 0, -2.6]} h={3.8} look={elder} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Sign p={[0, 17.4, -12]} s={[12.0, 0.95]} text="GAMBIA PARTICIPATES — NOV 18" bg="#101828" fg="#ffd36a" size={68} frame="#c9a227" />
    {sK > 0.02 ? <group position={[0, 10.0, -10]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="WITHIN 4 POINTS" color="#2fd46a" /></group> : null}
  </>);
};

/* =================== S7 62.05 – 73.69  the twist: most marbles wins =================== */
const K7: Key[] = [
  { t: 62.05, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 73.69, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 63.06, 63.61, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 65.33, 65.88, Easing.out(Easing.back(1.7)));
  const rK = seg(t, 67.91, 68.46, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 72.07, 72.62, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Drum p={[-4.2, 0, -5.2]} color="#2f7a3d" dark="#1d4d2f" skin="#6b4423" suit="#1d4d2f" />
    <Drum p={[0, 0, -5.6]} color="#2a4a7a" dark="#1d2f4d" skin="#7a4a28" suit="#1d2f4d" />
    <Drum p={[4.2, 0, -5.2]} color="#7a2a2a" dark="#4d1d1d" skin="#5e3a22" suit="#5e2a2a" />
    {/* a spill of counted marbles in front of the drums */}
    <Ball p={[-2.2, 0.42, -3.2]} r={0.42} color="#9fd8ff" ink={0.02} />
    <Ball p={[-1.4, 0.42, -3.6]} r={0.42} color="#bfe8ff" ink={0.02} />
    <Ball p={[-0.6, 0.42, -3.2]} r={0.42} color="#9fd8ff" ink={0.02} />
    <Ball p={[0.4, 0.42, -3.6]} r={0.42} color="#8affc1" ink={0.02} />
    <Ball p={[1.4, 0.42, -3.2]} r={0.42} color="#9fd8ff" ink={0.02} />
    <Ball p={[2.2, 0.42, -3.6]} r={0.42} color="#ffd36a" ink={0.02} />
    <Person p={[-5.4, 0, -2.4]} h={3.85} look={voter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -2.4]} h={3.8} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 65.33 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "MOST MARBLES", s: 72, c: "#8affc1" }, { t: "WINS", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {nK > 0.02 && t < 67.91 ? <group position={[0, 13.6, -11]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "NO SECOND ROUND", s: 64, c: "#ffd36a" }, { t: "NO 50% NEEDED", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {rK > 0.02 && t < 72.07 ? <group position={[0, 13.6, -11]} scale={[rK, rK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "RESULTS LAND", s: 68, c: "#8ae8ff" }, { t: "THE DAY AFTER", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.0, -9.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 9.30, 15.98, 26.94, 42.67, 58.59, 62.05, 73.69];
export const TdnV40: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#211a12">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1b140c" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#101e33" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1b140c" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0f1624" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#150e1d" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#121c30" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 9.30 ? "rgba(255,200,110,.06)" : t < 15.98 ? "rgba(255,200,110,.06)" : t < 26.94 ? "rgba(120,190,255,.06)" : t < 42.67 ? "rgba(255,200,110,.06)" : t < 58.59 ? "rgba(120,190,255,.06)" : t < 62.05 ? "rgba(150,90,255,.06)" : "rgba(120,170,255,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
