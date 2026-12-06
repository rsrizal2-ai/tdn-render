// TDN v51 — "The Richest Man Died Quietly":
// Warren Buffett died peacefully Tue 1 Dec 2026, age 96; buried Thu 3 Dec in
// Omaha in a small ceremony (three children + surviving sister). Fortune ~$157B
// (Forbes); ~62% of Berkshire shares already given away, last gift $5.5B on
// 16 Nov 2026; remaining shares to charity by 31 Dec 2034, all three children
// must agree unanimously. Same Omaha house bought 1958 for $31,500.
// Celebration of life later + public tribute at next year's Berkshire annual
// meeting. Sources: AP (via WVLT / AccessNorthGA / Reflector) 4 Dec 2026;
// Seoul Economic Daily 5 Dec 2026; JKN 5 Dec 2026; Fox Business 3 Dec 2026;
// B17 News / Berkshire releases (Nov 16 gift, 62%). Verified 7 Dec 2026.
// NOTE: burial was Thursday Dec 3 (AP reported it Fri Dec 4) — the brief's
// "Kamis 4 Des" is corrected here; script says "Thursday" via "two days later".
// 9:16 720x1280 30fps, 1827 frames (60.83 s voiceover). Production only.
// CUTS = [0, 4.25, 13.31, 16.06, 23.21, 32.33, 41.68, 60.83].
// S1 hook / S2 death + burial / S3 no state funeral / S4 the empire /
// S5 the giving / S6 the deadline / S7 the house + goodbye + close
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

const buffett: Look = { skin: "#e8b98d", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const susie: Look = { skin: "#e8b98d", body: "#5e2a3a", outfit: "blazer", hair: "bob", hairColor: "#8a7a6a", shoe: "#0c0c12" };
const howard: Look = { skin: "#d9a06a", body: "#2a4a2a", outfit: "suit", tie: "#8a8f9c", hair: "short", hairColor: "#e8e8e8", shoe: "#0c0c12" };
const peter: Look = { skin: "#e8b98d", body: "#3a2a4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#d8d8d8", shoe: "#0c0c12" };
const sister: Look = { skin: "#f2c894", body: "#6e3a2a", outfit: "blazer", hair: "bob", hairColor: "#f0f0f0", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as TdnV50) ---------- */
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

/* ---------- shared props (same pattern as TdnV50) ---------- */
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
/* a stack of gold coins */
const CoinStack: React.FC<{ p: V3; h?: number }> = ({ p, h = 3 }) => (
  <group position={p}>
    {Array.from({ length: h }).map((_, i) => (
      <Cyl key={i} p={[0, 0.28 + i * 0.55, 0]} rt={0.95} h={0.5} color="#c9a227" line={1} />
    ))}
    <Cyl p={[0, 0.28 + h * 0.55, 0]} rt={0.95} h={0.5} color="#ffd36a" line={1} />
  </group>
);
/* a modest house: walls + roof slab + chimney + door + window */
const House: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 1.5, 0]} s={[5.2, 3.0, 0.5]} color="#d9c9a8" line={2} />
    <Box p={[0, 3.25, 0]} s={[5.8, 0.5, 0.9]} color="#5e2a3a" line={2} />
    <Box p={[1.8, 3.9, 0]} s={[0.7, 1.2, 0.5]} color="#8a4a3a" line={1} />
    <Box p={[-0.9, 1.0, 0.3]} s={[1.1, 2.0, 0.2]} color="#3a2a1c" line={1} />
    <Box p={[1.3, 1.9, 0.3]} s={[1.2, 1.2, 0.2]} color="#8ae8ff" line={1} />
    <Box p={[-1.9, 1.9, 0.3]} s={[1.2, 1.2, 0.2]} color="#8ae8ff" line={1} />
  </group>
);
/* a headstone with flowers at its base */
const Headstone: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 1.1, 0]} s={[1.8, 2.2, 0.5]} color="#8a8f9c" line={2} />
    <Ball p={[0, 2.2, 0]} r={0.9} color="#8a8f9c" line={2} />
    <Box p={[0, 0.15, 0]} s={[2.4, 0.3, 0.9]} color="#6a6f7c" line={1} />
    <Ball p={[-0.9, 0.5, 0.6]} r={0.28} color="#e5233a" line={1} />
    <Ball p={[-0.4, 0.45, 0.7]} r={0.26} color="#ff6a7a" line={1} />
    <Ball p={[0.2, 0.5, 0.6]} r={0.28} color="#ffd36a" line={1} />
    <Ball p={[0.7, 0.45, 0.7]} r={0.26} color="#e5233a" line={1} />
  </group>
);
/* an empty chair */
const Chair: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 0.5, 0]} s={[1.7, 0.35, 1.5]} color="#3a2a1c" line={2} />
    <Box p={[0, 1.5, -0.65]} s={[1.7, 2.0, 0.3]} color="#3a2a1c" line={2} />
    <Box p={[-0.7, 0.25, 0.6]} s={[0.25, 0.5, 0.25]} color="#2a1e14" line={1} />
    <Box p={[0.7, 0.25, 0.6]} s={[0.25, 0.5, 0.25]} color="#2a1e14" line={1} />
  </group>
);

/* =================== S1 0 – 4.25  hook: $157 billion, gave it all away =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.6, 17.5], look: [0, 3.8, -6], fov: 60 },
  { t: 4.25, pos: [0, 4.4, 15.5], look: [0, 3.8, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 2.69, 3.24, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#0d1526" b="#0a101d" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#12233a" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={4.0} color="#ffd36a" o={0.3} />
    <CoinStack p={[-4.4, 0, -4.6]} h={4} />
    <CoinStack p={[4.4, 0, -4.6]} h={3} />
    <Box p={[-4.4, 2.9, -4.6]} s={[1.6, 0.7, 1.0]} color="#c9a227" line={1} />
    <Box p={[4.4, 2.4, -4.6]} s={[1.6, 0.7, 1.0]} color="#c9a227" line={1} />
    <Person p={[0, 0, -2.4]} h={3.9} look={buffett} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    <Sign p={[0, 17.4, -12]} s={[12.4, 0.95]} text="WARREN BUFFETT — OMAHA, NEBRASKA" bg="#101828" fg="#ffd36a" size={58} frame="#c9a227" />
    {bK > 0.02 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "$157 BILLION", s: 110, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.2, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.2} text="HE GAVE IT ALL AWAY" color="#2fd46a" /></group> : null}
  </>);
};

/* =================== S2 4.25 – 13.31  death + burial: small family ceremony =================== */
const K2: Key[] = [
  { t: 4.25, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 13.31, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 4.87, 5.42, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 10.58, 11.13, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[4.9, 0.08]]} />
    <Lights warm="#c9b8ff" />
    <Floor kind="tile" a="#1a1426" b="#130e1d" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241430" line={0} />
    <Glow p={[0, 9.0, -9.5]} r={3.5} color="#8a7aff" o={0.25} />
    <Headstone p={[0, 0, -6.2]} />
    <Person p={[-4.6, 0, -2.4]} h={3.7} look={susie} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.5, nerv: 0.3 }} />
    <Person p={[-1.6, 0, -2.4]} h={3.85} look={howard} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, nerv: 0.3 }} />
    <Person p={[1.6, 0, -2.4]} h={3.8} look={peter} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.3 }} />
    <Person p={[4.6, 0, -2.4]} h={3.6} look={sister} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.5, nerv: 0.3 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 10.58 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "DIED TUESDAY", s: 96, c: "#f5f7fa" }, { t: "AGE 96", s: 76, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="SMALL CEREMONY — FAMILY ONLY" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S3 13.31 – 16.06  no state funeral: empty hall =================== */
const K3: Key[] = [
  { t: 13.31, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 16.06, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 13.56, 14.11, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 14.36, 14.91, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[13.6, 0.08]]} />
    <Lights warm="#d9d9e8" />
    <Floor kind="tile" a="#14161c" b="#0f1116" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1e2028" line={0} />
    <Glow p={[0, 9.0, -9.5]} r={3.5} color="#8a8f9c" o={0.25} />
    <Chair p={[-3.4, 0, -3.0]} />
    <Chair p={[0, 0, -3.2]} />
    <Chair p={[3.4, 0, -3.0]} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "NO STATE FUNERAL", s: 82, c: "#ff6a7a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="NO CROWDS — NO CAMERAS" color="#c9a227" /></group> : null}
  </>);
};

/* =================== S4 16.06 – 23.21  the empire: textile mill to global empire =================== */
const K4: Key[] = [
  { t: 16.06, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 23.21, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 16.46, 17.01, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 19.9, 20.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[16.5, 0.08]]} />
    <Lights warm="#c9e8d8" />
    <Floor kind="tile" a="#0e241c" b="#0a1d15" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d3026" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={4.0} color="#2fd46a" o={0.25} />
    {/* failing textile mill, left */}
    <Box p={[-4.6, 1.4, -5.0]} s={[3.4, 2.8, 1.6]} color="#6a5a4a" line={2} />
    <Cyl p={[-5.6, 4.2, -5.0]} rt={0.4} h={3.4} color="#4a3e32" line={1} />
    <Box p={[-4.6, 1.4, -4.1]} s={[1.0, 1.0, 0.2]} color="#2a2a33" line={1} />
    {/* office tower, right */}
    <Box p={[4.6, 3.2, -5.0]} s={[3.0, 6.4, 1.6]} color="#1d4a6a" line={2} />
    <Box p={[4.6, 5.4, -4.1]} s={[2.2, 0.8, 0.2]} color="#8ae8ff" line={1} />
    <Box p={[4.6, 3.8, -4.1]} s={[2.2, 0.8, 0.2]} color="#8ae8ff" line={1} />
    <Box p={[4.6, 2.2, -4.1]} s={[2.2, 0.8, 0.2]} color="#8ae8ff" line={1} />
    <Person p={[0, 0, -2.4]} h={3.9} look={buffett} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 19.9 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "BERKSHIRE HATHAWAY", s: 76, c: "#8affc1" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="A GLOBAL EMPIRE" color="#2fd46a" /></group> : null}
  </>);
};

/* =================== S5 23.21 – 32.33  the giving: 62% gone, $5.5B last gift =================== */
const K5: Key[] = [
  { t: 23.21, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 32.33, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 25.01, 25.56, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 28.33, 28.88, Easing.out(Easing.back(1.7)));
  const tile = (x: number, label: string) => (
    <CanvasPlane p={[x, 6.4, -8.6]} s={[2.8, 2.8]} px={[256, 256]} frame="#2fd46a" draw={(c, W, H) => {
      c.fillStyle = "#0d2f1a"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#8affc1"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 40px Inter, Arial";
      c.fillText(label, W / 2, H / 2);
    }} />
  );
  return (<>
    <Cam t={t} keys={K5} impacts={[[25.1, 0.08]]} />
    <Lights warm="#c9e8d8" />
    <Floor kind="tile" a="#14261c" b="#0e1d15" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d3026" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={4.0} color="#2fd46a" o={0.25} />
    {tile(-4.9, "SUSAN")}
    {tile(-1.65, "SHERWOOD")}
    {tile(1.65, "HOWARD")}
    {tile(4.9, "NOVO")}
    <CoinStack p={[0, 0, -4.4]} h={4} />
    <Person p={[-4.6, 0, -2.4]} h={3.9} look={buffett} f={f} pose={{ mood: "smile", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -2.4]} h={3.7} look={susie} f={f} pose={{ mood: "smile", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 28.33 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "62% GIVEN AWAY", s: 96, c: "#8affc1" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="$5.5 BILLION — LAST GIFT" color="#c9a227" /></group> : null}
  </>);
};

/* =================== S6 32.33 – 41.68  the deadline: 2034, all three must agree =================== */
const K6: Key[] = [
  { t: 32.33, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 41.68, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 34.1, 34.65, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 40.32, 40.87, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[34.2, 0.08]]} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#101828" b="#0b1220" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1a2438" line={0} />
    <CanvasPlane p={[0, 7.6, -8.6]} s={[4.4, 4.4]} px={[256, 256]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#101828"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#ffd36a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 92px Inter, Arial";
      c.fillText("2034", W / 2, H / 2 - 30); c.font = "900 40px Inter, Arial"; c.fillStyle = "#f5f7fa";
      c.fillText("DEC 31", W / 2, H / 2 + 46);
    }} />
    <Person p={[-4.6, 0, -2.4]} h={3.7} look={susie} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[0, 0, -2.4]} h={3.85} look={howard} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0 }} />
    <Person p={[4.6, 0, -2.4]} h={3.8} look={peter} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 && t < 40.32 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "DEADLINE: 2034", s: 96, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="ALL THREE MUST AGREE" color="#e5233a" /></group> : null}
  </>);
};

/* =================== S7 41.68 – 60.83  the house + goodbye + close =================== */
const K7: Key[] = [
  { t: 41.68, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 60.83, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 43.07, 43.62, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 52.16, 52.71, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 58.57, 59.12, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#241d16" b="#1a140e" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#30241a" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={4.0} color="#ffd36a" o={0.3} />
    <House p={[0, 0, -6.0]} />
    <Person p={[-4.6, 0, -2.4]} h={3.9} look={buffett} f={f} pose={{ mood: "smile", arms: "down", lookX: 0.5 }} />
    <Person p={[-2.6, 0, -2.4]} h={3.7} look={susie} f={f} pose={{ mood: "smile", arms: "down", lookX: 0.5 }} />
    <Person p={[4.6, 0, -2.4]} h={3.85} look={howard} f={f} pose={{ mood: "smile", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 52.16 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "SAME HOUSE SINCE 1958", s: 68, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 && t < 58.57 ? <group position={[0, 9.6, -9.9]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="PUBLIC TRIBUTE — NEXT YEAR" color="#2fd46a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.0, -9.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 4.25, 13.31, 16.06, 23.21, 32.33, 41.68, 60.83];
export const TdnV51: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a101d">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#130e1d" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0f1116" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1d15" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0e1d15" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0b1220" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#1a140e" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 4.25 ? "rgba(255,210,140,.06)" : t < 13.31 ? "rgba(160,170,255,.06)" : t < 16.06 ? "rgba(200,200,220,.06)" : t < 23.21 ? "rgba(120,255,170,.06)" : t < 32.33 ? "rgba(120,255,170,.06)" : t < 41.68 ? "rgba(120,190,255,.06)" : "rgba(255,210,140,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
