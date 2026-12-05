// FB REEL #37 — "300%. Build Here — or Pay."
// FB 10:00 slot, premake 6 Dec 2026. Story: at the Reagan National Defense
// Forum (Simi Valley, California, Fri 4 Dec 2026) President Donald Trump —
// the first sitting president ever to address the forum, in its 13th year —
// renewed his threat of tariffs of up to 300% on foreign companies that sell
// into the US without building factories there: "100 percent tariff, 200
// percent tariff, 300 percent tariff, depending on the industry." He named
// China, Japan, South Korea, Mexico and Canada as countries that had "ripped
// us off" with tariffs. He claimed more than 3,000 factories are being built
// across the US because of tariffs, and that the tariffs disappear the moment
// a factory opens. No order setting a 300% rate has been issued — no goods,
// no countries, no start date. Two days earlier (2 Dec) USTR Jamieson Greer
// proposed new Section 301 tariffs on 14 countries. Verified 6 Dec 2026
// (Vertex Briefing 5 Dec, citing Reuters + Aju Press + White House transcript;
// BigGo Finance 5 Dec — both agree on the quote, the named countries, the
// forum, the 14-country proposal and that no 300% order exists). The 99%
// claim from the brief was NOT verified in the sources read, so it is not
// used. The $1.5T defence-budget ask from the same speech belongs to the
// MW #38 story and is not used here.
// 9:16 720x1280 30fps, 1321 frames (43.97 s voiceover). Production only — parent releases.
// CUTS = [0, 4.74, 14.43, 20.18, 24.19, 29.19, 33.6, 38.49, 43.96].
// S1 hook 300% / S2 Reagan forum + 100/200/300 quote / S3 five countries named /
// S4 payoff middle: the deal — tariffs disappear when the factory opens /
// S5 the catch: no order issued / S6 fourteen countries, Section 301 /
// S7 3,000+ factories rising / S8 closing: build here, or pay?
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane, BrickWall } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Building } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const speaker: Look = { skin: "#e8b98d", body: "#1d2f4d", outfit: "suit", tie: "#c0392b", hair: "short", hairColor: "#e8c87a", shoe: "#0c0c12" };
const reporter: Look = { skin: "#d9a06a", body: "#2a5e8f", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const worker: Look = { skin: "#c98f5f", body: "#5a7a2a", outfit: "shirt", shirt: "#ffd36a", hair: "short", hairColor: "#4a3520", shoe: "#0c0c12" };
const woman: Look = { skin: "#c98f5f", body: "#7a2a4a", outfit: "shirt", shirt: "#ffd36a", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const banker: Look = { skin: "#f2c894", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV33) ---------- */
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

/* ---------- shared props (same as FbV33) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);

/* =================== S1 0 – 4.74  hook: 300% =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 4.74, pos: [0, 4.2, 16.6], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.55, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#1c1430" b="#150e24" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241a3e" line={0} />
    {/* a factory skyline under a red tariff wall */}
    <Building p={[-8.8, 0, -11.5]} s={[3.8, 7.0, 3]} color="#241228" seed={4} />
    <Building p={[8.8, 0, -11.5]} s={[3.6, 8.5, 3]} color="#1d1024" seed={9} />
    <Building p={[-5.2, 0, -12.5]} s={[3.0, 5.0, 3]} color="#2a1830" seed={6} />
    <Building p={[5.4, 0, -12.5]} s={[3.0, 6.0, 3]} color="#2a1830" seed={2} />
    <Glow p={[0, 8.2, -10.6]} r={4.6} color="#e5233a" o={0.45} />
    <Person p={[-4.6, 0, -4.2]} h={3.7} look={worker} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0.5, sweat: 0.6 }} />
    <Person p={[4.6, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.7, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#2a0d05" frame="#e5233a" lines={[{ t: "300%", s: 150, c: "#ff6a5a" }, { t: "BUILD HERE — OR PAY", s: 52, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 4.74 – 14.43  Reagan forum: build a factory, or pay 100/200/300% =================== */
const K2: Key[] = [
  { t: 4.74, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 14.43, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 4.99, 5.54, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 10.41, 10.96, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[5.2, 0.08], [10.6, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1a2c44" b="#142238" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#22344e" line={0} />
    {/* the forum hall: podium, two flags, a long red carpet */}
    <Box p={[0, 0.07, -5.4]} s={[4.5, 0.14, 9.0]} color="#8a1f2a" line={0} />
    <Box p={[-7.6, 2.6, -9.2]} s={[0.35, 5.2, 0.35]} color="#c9a227" line={1} />
    <Box p={[-7.6, 4.6, -9.2]} s={[2.6, 1.6, 0.2]} color="#2a5e8f" line={1} />
    <Box p={[7.6, 2.6, -9.2]} s={[0.35, 5.2, 0.35]} color="#c9a227" line={1} />
    <Box p={[7.6, 4.6, -9.2]} s={[2.6, 1.6, 0.2]} color="#8a1f2a" line={1} />
    <Box p={[0, 1.15, -7.6]} s={[4.4, 2.3, 1.6]} color="#3a2a18" line={2} />
    <Box p={[0, 2.45, -7.6]} s={[4.8, 0.35, 1.9]} color="#5e4020" line={2} />
    <Person p={[0, 0, -6.4]} h={3.7} look={speaker} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: 0 }} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={woman} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 && t < 10.16 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "BUILD A FACTORY", s: 88, c: "#ffd36a" }, { t: "IN AMERICA", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "100% • 200% • 300%", s: 80, c: "#ff6a5a" }, { t: "DEPENDING ON THE INDUSTRY", s: 48, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 14.43 – 20.18  five countries named =================== */
const K3: Key[] = [
  { t: 14.43, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 20.18, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 14.68, 15.23, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 17.0, 17.55, Easing.out(Easing.back(1.7)));
  const names = ["CHINA", "JAPAN", "SOUTH KOREA", "MEXICO", "CANADA"];
  return (<>
    <Cam t={t} keys={K3} impacts={[[14.9, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#14202e" b="#0f1824" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#182636" line={0} />
    {/* five country name strips stacked on the wall */}
    {names.map((n, i) => (
      <Sign key={n} p={[0, 8.3 - i * 1.55, -9.6]} s={[9.6, 0.95]} text={n} bg={i % 2 === 0 ? "#101828" : "#2a0d05"} fg={i % 2 === 0 ? "#8ae8ff" : "#ffb37a"} size={72} frame={i % 2 === 0 ? "#38b6d9" : "#e5233a"} />
    ))}
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={speaker} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "5 COUNTRIES NAMED", s: 84, c: "#ffd36a" }, { t: "RIPPED US OFF, HE SAYS", s: 50, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 1.15, -9.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.9]} text="FOR YEARS" bg="#2a0f14" fg="#ff9a8a" size={72} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S4 20.18 – 24.19  payoff middle: the deal — tariffs disappear =================== */
const K4: Key[] = [
  { t: 20.18, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 24.19, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 20.43, 20.98, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 22.1, 22.65, Easing.out(Easing.back(1.7)));
  const open = seg(t, 20.6, 23.4, Easing.out(Easing.cubic));
  return (<>
    <Cam t={t} keys={K4} impacts={[[20.6, 0.09]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#2c3a10" b="#22300a" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3a4a14" line={0} />
    {/* the new factory: walls slide open, golden light pours out */}
    <Box p={[-4.6, 3.2, -8.6]} s={[4.4, 6.4, 1.2]} color="#5a7a2a" line={2} />
    <Box p={[4.6, 3.2, -8.6]} s={[4.4, 6.4, 1.2]} color="#5a7a2a" line={2} />
    <Box p={[0, 6.9, -8.6]} s={[13.2, 1.0, 1.4]} color="#3a4a14" line={2} />
    <Glow p={[0, 3.4, -8.4]} r={3.2 + 1.6 * open} color="#ffd36a" o={0.35 + 0.35 * open} />
    <Box p={[-2.2 - 1.8 * open, 2.6, -8.3]} s={[4.4, 5.2, 0.5]} color="#2a5e8f" line={2} />
    <Box p={[2.2 + 1.8 * open, 2.6, -8.3]} s={[4.4, 5.2, 0.5]} color="#2a5e8f" line={2} />
    <Box p={[0, 0.4, -7.8]} s={[5.2, 0.8, 1.6]} color="#c9a227" line={1} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={worker} f={f} pose={{ mood: "smile", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "smile", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "TARIFFS DISAPPEAR", s: 76, c: "#ffd36a" }, { t: "THE MOMENT IT OPENS", s: 58, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.9, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[10.8, 0.95]} text="THE DEAL IS SIMPLE" bg="#2a0d05" fg="#ffb37a" size={68} frame="#e5632a" /></group> : null}
  </>);
};

/* =================== S5 24.19 – 29.19  the catch: no order issued =================== */
const K5: Key[] = [
  { t: 24.19, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 29.19, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 24.44, 24.99, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 26.9, 27.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[24.6, 0.08], [27.0, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#2a1214" b="#1f0d0f" unit={2.6} w={58} d={48} />
    <BrickWall p={[0, 5.8, -10.4]} s={[27, 11.6]} a="#4a1e22" b="#381619" />
    {/* an empty desk: unsigned papers, a dry pen, no stamp */}
    <Box p={[0, 1.5, -7.6]} s={[9.0, 0.5, 3.0]} color="#5e4020" line={2} />
    <Box p={[-3.6, 0.75, -7.6]} s={[0.5, 1.5, 0.5]} color="#3a2a18" line={1} />
    <Box p={[3.6, 0.75, -7.6]} s={[0.5, 1.5, 0.5]} color="#3a2a18" line={1} />
    <Box p={[-1.6, 1.85, -7.6]} s={[2.6, 0.12, 1.8]} color="#f5f7fa" line={1} />
    <Box p={[1.8, 1.85, -7.6]} s={[2.6, 0.12, 1.8]} color="#e8eef7" line={1} />
    <Box p={[3.4, 1.9, -7.2]} s={[1.4, 0.12, 0.25]} color="#1d2f4d" line={1} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={banker} f={f} pose={{ mood: "worry", arms: "head", lookX: 0.5, sweat: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NO ORDER ISSUED", s: 84, c: "#ff9a8a" }, { t: "NOT A TARIFF YET", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.9, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="NO GOODS • NO COUNTRIES • NO DATE" bg="#101828" fg="#8ae8ff" size={50} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S6 29.19 – 33.6  fourteen countries: the Section 301 proposal =================== */
const K6: Key[] = [
  { t: 29.19, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 33.6, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 29.44, 29.99, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 31.5, 32.05, Easing.out(Easing.back(1.7)));
  const cells = Array.from({ length: 14 }, (_, i) => i);
  return (<>
    <Cam t={t} keys={K6} impacts={[[29.6, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* the proposal wall: 14 country blocks, 7 across, 2 rows */}
    {cells.map((i) => (
      <Box key={i} p={[-8.1 + (i % 7) * 2.7, 6.6 - Math.floor(i / 7) * 2.2, -8.4]} s={[2.3, 1.8, 0.5]} color={i % 3 === 0 ? "#2a5e8f" : i % 3 === 1 ? "#c9531e" : "#5a7a2a"} line={2} />
    ))}
    <Box p={[0, 0.9, -8.4]} s={[19.5, 0.3, 0.6]} color="#f5f7fa" line={1} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={banker} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "14 COUNTRIES", s: 96, c: "#ffd36a" }, { t: "NEW TARIFFS PROPOSED", s: 58, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.9, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="SECTION 301 • TWO DAYS EARLIER" bg="#2a0d05" fg="#ffb37a" size={54} frame="#e5632a" /></group> : null}
  </>);
};

/* =================== S7 33.6 – 38.49  3,000+ factories rising =================== */
const K7: Key[] = [
  { t: 33.6, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 38.49, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 33.85, 34.4, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 36.6, 37.15, Easing.out(Easing.back(1.7)));
  const rise = seg(t, 34.0, 37.8, Easing.out(Easing.cubic));
  return (<>
    <Cam t={t} keys={K7} impacts={[[34.0, 0.09]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#1c2c14" b="#14210e" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#24361a" line={0} />
    <Glow p={[0, 8.6, -10.6]} r={4.4} color="#ffd36a" o={0.4} />
    {/* a factory row rising out of the ground, cranes overhead */}
    {[-8.2, -4.6, -1.0, 2.6, 6.2].map((x, i) => (
      <group key={i}>
        <Box p={[x, (1.6 + i * 0.5) * rise + 0.4, -8.8]} s={[3.0, (3.2 + i * 1.0) * rise + 0.4, 2.4]} color={i % 2 === 0 ? "#2a5e8f" : "#5a7a2a"} line={2} />
        <Cyl p={[x + 0.9, (3.2 + i * 1.0) * rise + 1.2, -8.8]} rt={0.22} rb={0.22} h={2.2} color="#c9a227" line={1} />
      </group>
    ))}
    <Box p={[-6.4, 7.6, -9.4]} s={[4.6, 0.4, 0.4]} color="#c9a227" line={1} />
    <Box p={[6.4, 8.2, -9.4]} s={[4.6, 0.4, 0.4]} color="#c9a227" line={1} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={worker} f={f} pose={{ mood: "smile", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "3,000+ FACTORIES", s: 84, c: "#ffd36a" }, { t: "ALREADY RISING", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.9, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.8, 0.95]} text="BECAUSE OF THE THREAT, HE SAYS" bg="#2a0d05" fg="#ffb37a" size={54} frame="#e5632a" /></group> : null}
  </>);
};

/* =================== S8 38.49 – 43.96  closing: build here, or pay? =================== */
const K8: Key[] = [
  { t: 38.49, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 43.96, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S8 = ({ t, f }: Ctx) => {
  const bK = seg(t, 38.74, 39.29, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 39.96, 40.51, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 42.48, 43.03, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <Glow p={[0, 6.8, -10.6]} r={4.4} color="#ff8a3c" o={0.4} />
    {/* dusk skyline — brand sign sits high at y=8.2, clear of every roofline (fb26 lesson) */}
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Building p={[0, 0, -13]} s={[4.2, 5.0, 3]} color="#1a2440" seed={11} />
    <Person p={[-5.2, 0, -5.2]} h={3.85} look={reporter} f={f} pose={{ mood: "smile", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.2, 0, -5.2]} h={3.85} look={woman} f={f} pose={{ mood: "smile", arms: "down", lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {bK > 0.02 && t < 39.96 ? <group position={[0, 12.6, -10.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#ff7a2a" lines={[{ t: "BUILD HERE,", s: 88, c: "#f5f7fa" }, { t: "OR PAY.", s: 88, c: "#ffb37a" }]} /></group> : null}
    {sK > 0.02 && t < 42.48 ? <group position={[0, 9.6, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="WHICH SIDE WILL EXPORTERS CHOOSE?" bg="#101828" fg="#8ae8ff" size={54} frame="#38b6d9" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 4.74, 14.43, 20.18, 24.19, 29.19, 33.6, 38.49, 43.96];
export const FbV37: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#200b06">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1a2c44" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0e1622" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1a2008">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1f0d0f" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0d1526" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#14210e" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0c1626">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 4.74 ? "rgba(255,110,60,.07)" : t < 14.43 ? "rgba(120,190,255,.05)" : t < 20.18 ? "rgba(120,190,255,.05)" : t < 24.19 ? "rgba(255,200,110,.06)" : t < 29.19 ? "rgba(255,110,80,.06)" : t < 33.6 ? "rgba(120,190,255,.05)" : t < 38.49 ? "rgba(255,200,110,.05)" : "rgba(255,160,80,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
