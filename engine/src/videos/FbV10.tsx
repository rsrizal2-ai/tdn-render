// FB REEL #10 — "Ninety-Three Years. A Hundred and Sixty Films. Two Oscars. Michael Caine Is Gone":
// Sir Michael Caine died peacefully Tue 1 Dec 2026 at his London home, surrounded by family.
// Born Maurice Joseph Micklewhite, 14 Mar 1933, a fish porter's son from South London.
// Two Oscars: Hannah and Her Sisters (1986), The Cider House Rules (1999). Alfred, Batman's
// butler, in Christopher Nolan's Dark Knight trilogy. Knighted by Queen Elizabeth II in 2000.
// Retired in 2023 after his final film, The Great Escaper.
// Sources: PEOPLE 1 Dec 2026; Reuters 1 Dec 2026; The Wrap 1 Dec 2026; CNN 1 Dec 2026.
// CAUTION: film count varies by source (160 per Breitbart/Hypebeast; "close to 200" per PEOPLE)
// — script says "a hundred and sixty films" (the credited count). No real likeness — generic
// actor stand-in; no Batman logo, only the name Alfred as text.
// 9:16 720x1280 30fps, 1341 frames (44.61 s voiceover). Production only — parent releases.
// CUTS = [0, 5.17, 11.94, 19.31, 29.48, 38.73, 44.61].
// S1 hook / S2 the family statement / S3 origins / S4 Oscars + Alfred / S5 knighted + retirement / S6 closing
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

const actor: Look = { skin: "#e8b98d", body: "#2c2c38", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#e8e8e8", shoe: "#0c0c12" };
const actorYoung: Look = { skin: "#f2c894", body: "#5e2a2a", outfit: "shirt", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const woman: Look = { skin: "#d9a06a", body: "#7a2a4a", outfit: "shirt", hair: "long", hairColor: "#1c1c22", shoe: "#0c0c12" };
const exec1: Look = { skin: "#c98f5f", body: "#1d2f4d", outfit: "suit", tie: "#38b6d9", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };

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
/* a film reel: two gold discs on a stand */
const Reel: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Cyl p={[0, 1.2, 0]} rt={1.1} h={0.3} color="#c9a227" line={3} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 1.2, 0]} rt={0.35} h={0.4} color="#2c2c38" line={3} rot={[Math.PI / 2, 0, 0]} />
    <Box p={[0, 0.5, 0]} s={[0.3, 1.0, 0.3]} color="#2c2c38" line={2} />
  </group>
);
/* a gold awards statuette on a base */
const Statuette: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 0.25, 0]} s={[1.4, 0.5, 1.4]} color="#1d2f4d" line={2} />
    <Cyl p={[0, 1.3, 0]} rt={0.32} h={1.8} color="#c9a227" line={3} />
    <Cyl p={[0, 2.35, 0]} rt={0.42} h={0.5} color="#ffd36a" line={3} />
  </group>
);

/* =================== S1 0 – 5.17  hook: 93 years, 160 films, 2 Oscars =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 5.17, pos: [0, 4.2, 16.0], look: [0, 4.4, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 3.69, 4.24, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.08]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="carpet" a="#2a0f14" b="#1d0a0e" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3d1a22" line={0} />
    {/* a cinema stage: the actor takes a bow between two film reels */}
    <Box p={[0, 0.6, -6.0]} s={[10.0, 1.2, 3.0]} color="#2c2c38" line={2} />
    <Reel p={[-5.6, 0, -5.0]} />
    <Reel p={[5.6, 0, -5.0]} />
    <Person p={[0, 1.2, -5.6]} h={3.85} look={actor} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Person p={[-3.4, 0, -4.0]} h={3.7} look={exec1} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[3.4, 0, -4.0]} h={3.7} look={woman} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Glow p={[0, 7.0, -9.0]} r={5.0} color="#ff9a3a" o={0.18} />
    {bK > 0.02 && t < 3.69 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "93 YEARS", s: 76, c: "#ffd36a" }, { t: "160 FILMS", s: 76, c: "#f5f7fa" }, { t: "2 OSCARS", s: 76, c: "#ffd36a" }]} /></group> : null}
    {nK > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "MICHAEL CAINE", s: 72, c: "#ff9a8a" }, { t: "IS GONE", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 5.17 – 11.94  the family statement =================== */
const K2: Key[] = [
  { t: 5.17, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 11.94, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 5.3, 5.85, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 8.9, 9.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} />
    <Lights warm="#ffe9c4" />
    <Floor kind="wood" a="#4a3220" b="#3d2818" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#5a3a28" line={0} />
    {/* a warm living room: an empty armchair, framed photos, family gathered */}
    <Box p={[0, 1.6, -6.0]} s={[4.6, 3.2, 2.6]} color="#7a2a4a" line={2} />
    <Box p={[0, 3.6, -6.0]} s={[4.0, 1.2, 2.2]} color="#7a2a4a" line={2} />
    <CanvasPlane p={[-5.4, 8.2, -9.8]} s={[3.6, 2.7]} px={[512, 384]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#f5e6c8"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#2c2c38"; c.beginPath(); c.arc(W / 2, 150, 70, 0, 7); c.fill();
      c.beginPath(); c.moveTo(W / 2 - 120, H); c.quadraticCurveTo(W / 2, 200, W / 2 + 120, H); c.fill();
    }} />
    <CanvasPlane p={[5.4, 8.2, -9.8]} s={[3.6, 2.7]} px={[512, 384]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#dfe8ff"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#c9a227"; c.font = "900 150px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("★", W / 2, H / 2 + 10);
    }} />
    <Person p={[-4.6, 0, -4.4]} h={3.85} look={woman} f={f} pose={{ mood: "sad", arms: "down", lookX: 0.4 }} />
    <Person p={[4.6, 0, -4.4]} h={3.7} look={actorYoung} f={f} pose={{ mood: "sad", arms: "down", lookX: -0.4 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 8.73 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "DIED PEACEFULLY", s: 72, c: "#ffd36a" }, { t: "AT HOME IN LONDON", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 7.2, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.0, 0.95]} text="SURROUNDED BY FAMILY" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S3 11.94 – 19.31  origins: South London, 1933 =================== */
const K3: Key[] = [
  { t: 11.94, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 19.31, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 12.1, 12.65, Easing.out(Easing.back(1.7)));
  const yK = seg(t, 15.3, 15.85, Easing.out(Easing.back(1.7)));
  const vK = seg(t, 17.4, 17.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[15.3, 0.08]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#3a3a48" b="#2c2c38" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2c2c38" line={0} />
    {/* a 1930s London market stall: crates, a young man stepping out */}
    <Box p={[-3.4, 1.0, -5.2]} s={[5.2, 2.0, 2.2]} color="#5a3a1e" line={2} />
    <Box p={[-4.6, 2.6, -5.0]} s={[1.8, 1.2, 1.4]} color="#8a6a4a" line={2} />
    <Box p={[-2.4, 2.6, -5.0]} s={[1.8, 1.2, 1.4]} color="#6a4a2a" line={2} />
    <CanvasPlane p={[-3.4, 4.4, -5.0]} s={[4.4, 0.9]} px={[512, 105]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.fillStyle = "#f5f7fa"; c.font = "900 72px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("FISH MARKET", W / 2, H / 2);
    }} />
    <Box p={[5.4, 2.6, -6.4]} s={[3.0, 5.2, 2.4]} color="#4a3220" line={2} />
    <Person p={[1.6, 0, -4.2]} h={3.85} look={actorYoung} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Person p={[5.6, 0, -4.6]} h={3.7} look={exec1} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 && t < 14.53 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "MAURICE JOSEPH", s: 68, c: "#ffd36a" }, { t: "MICKLEWHITE", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {yK > 0.02 && t < 17.27 ? <group position={[0, 7.2, -9.6]} scale={[yK, yK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "BORN 1933", s: 76, c: "#8ae8ff" }, { t: "SOUTH LONDON", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {vK > 0.02 ? <group position={[0, 7.2, -9.6]} scale={[vK, vK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.95]} text="VOICE OF A GENERATION" bg="#101828" fg="#ffd36a" size={72} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S4 19.31 – 29.48  two Oscars, then Alfred =================== */
const K4: Key[] = [
  { t: 19.31, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 29.48, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const oK = seg(t, 19.4, 19.95, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 22.2, 22.75, Easing.out(Easing.back(1.7)));
  const aK = seg(t, 24.2, 24.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[24.2, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="carpet" a="#1d1608" b="#150f04" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2c2208" line={0} />
    {/* an awards stage: two gold statuettes, then the butler with his tray */}
    <Box p={[0, 0.6, -6.0]} s={[10.0, 1.2, 3.0]} color="#2c2c38" line={2} />
    <Statuette p={[-3.2, 1.2, -5.6]} />
    <Statuette p={[3.2, 1.2, -5.6]} />
    <Box p={[0.2, 2.4, -4.2]} s={[2.2, 0.16, 1.4]} color="#c9a227" line={2} />
    <Person p={[0, 0, -4.4]} h={3.85} look={actor} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[-5.8, 0, -4.4]} h={3.7} look={exec1} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[5.8, 0, -4.4]} h={3.7} look={woman} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Glow p={[0, 7.0, -9.0]} r={5.0} color="#ffd36a" o={0.2} />
    {oK > 0.02 && t < 22.09 ? <group position={[0, 13.4, -10.4]} scale={[oK, oK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "2 OSCARS", s: 84, c: "#ffd36a" }, { t: "HANNAH AND HER SISTERS", s: 48, c: "#f5f7fa" }]} /></group> : null}
    {cK > 0.02 && t < 24.06 ? <group position={[0, 13.4, -10.4]} scale={[cK, cK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "THE CIDER", s: 76, c: "#ffd36a" }, { t: "HOUSE RULES", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {aK > 0.02 ? <group position={[0, 7.2, -9.6]} scale={[aK, aK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d1a2e" frame="#38b6d9" lines={[{ t: "ALFRED", s: 84, c: "#8ae8ff" }, { t: "BATMAN'S BUTLER", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 29.48 – 38.73  knighted 2000, retired 2023 =================== */
const K5: Key[] = [
  { t: 29.48, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 38.73, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const kK = seg(t, 29.6, 30.15, Easing.out(Easing.back(1.7)));
  const aK = seg(t, 32.8, 33.35, Easing.out(Easing.back(1.7)));
  const rK = seg(t, 34.8, 35.35, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[29.6, 0.09]]} />
    <Lights warm="#e8d9ff" />
    <Floor kind="marble" a="#241430" b="#1a0e22" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#33194a" line={0} />
    {/* a knighting: the actor kneels before a chair, a sword rests on his shoulder */}
    <Box p={[0, 1.6, -6.0]} s={[4.6, 3.2, 2.6]} color="#7a2a4a" line={2} />
    <Box p={[0, 3.6, -6.0]} s={[4.0, 1.2, 2.2]} color="#7a2a4a" line={2} />
    <Box p={[-1.4, 3.4, -4.6]} s={[0.28, 3.4, 0.28]} color="#c9c9d9" line={2} rot={[0, 0, 0.9]} />
    <Person p={[0, 0, -4.4]} h={3.2} look={actor} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Person p={[-4.6, 0, -4.4]} h={3.85} look={exec1} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.6, 0, -4.4]} h={3.7} look={woman} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {kK > 0.02 && t < 32.69 ? <group position={[0, 13.4, -10.4]} scale={[kK, kK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#160d18" frame="#8a7bff" lines={[{ t: "KNIGHTED", s: 84, c: "#c9b8ff" }, { t: "IN 2000", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {aK > 0.02 && t < 34.63 ? <group position={[0, 7.2, -9.6]} scale={[aK, aK, 1]}><Sign p={[0, 0, 0]} s={[11.2, 0.95]} text="THE COCKNEY ACCENT" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" /></group> : null}
    {rK > 0.02 ? <group position={[0, 7.2, -9.6]} scale={[rK, rK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "RETIRED 2023", s: 72, c: "#8affc1" }, { t: "THE GREAT ESCAPER", s: 60, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 38.73 – 44.61  closing: a voice no one will forget =================== */
const K6: Key[] = [
  { t: 38.73, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 44.61, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const nK = seg(t, 38.9, 39.45, Easing.out(Easing.back(1.7)));
  const vK = seg(t, 41.6, 42.15, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 43.3, 43.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#0c1626" b="#0a1220" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16233a" line={0} />
    {/* a night marquee: the cinema sign glows, one figure looks up */}
    <CanvasPlane p={[0, 8.6, -9.8]} s={[11.0, 2.2]} px={[1024, 205]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#101828"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#ffd36a"; c.font = "900 92px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("★ MICHAEL CAINE ★", W / 2, H / 2);
    }} />
    <Reel p={[-5.6, 0, -5.0]} />
    <Reel p={[5.6, 0, -5.0]} />
    <Person p={[0, 0, -3.4]} h={3.85} look={actor} f={f} pose={{ mood: "sad", arms: "down", lookX: 0 }} />
    <Glow p={[0, 8.6, -9.0]} r={5.0} color="#ffd36a" o={0.2} />
    {nK > 0.02 && t < 41.45 ? <group position={[0, 13.4, -10.4]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "93 YEARS, 160 FILMS", s: 64, c: "#ffd36a" }]} /></group> : null}
    {vK > 0.02 && t < 43.18 ? <group position={[0, 7.2, -9.6]} scale={[vK, vK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#160d18" frame="#8a7bff" lines={[{ t: "A VOICE NO ONE", s: 68, c: "#c9b8ff" }, { t: "WILL FORGET", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 13.4, -9.4]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 5.17, 11.94, 19.31, 29.48, 38.73, 44.61];
export const FbV10: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1d0a0e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#3d2818" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#2c2c38" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#150f04" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1a0e22" trans="flash">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1220" trans="whip">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 5.17 ? "rgba(255,80,80,.06)" : t < 11.94 ? "rgba(255,200,110,.06)" : t < 19.31 ? "rgba(120,190,255,.06)" : t < 29.48 ? "rgba(255,200,110,.06)" : t < 38.73 ? "rgba(150,90,255,.06)" : "rgba(120,190,255,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
