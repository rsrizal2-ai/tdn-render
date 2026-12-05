// FB REEL #39 — "A Grenade on the Airport Road"
// FB 14:00 slot, premake 6 Dec 2026. Story: Hezbollah supporters protested
// for four days (1–4 Dec 2026) after Lebanon's cabinet on Tuesday 1 Dec
// referred a case accusing 13 people of smuggling explosives for Hezbollah
// (Dahr al-Baidar truck seizure, 5 Oct, nearly 800 kilos) to the Judicial
// Council — the first such step ever against the group. On the Beirut airport
// road a hand grenade was thrown and shots fired at an army patrol: three
// wounded. The army arrested 13 people that night; five soldiers were hurt
// in the week's attacks. Sergeant Wissam Ali died on Tuesday 1 Dec after
// being struck by a vehicle on the airport road. Friday 4 Dec was the
// "day of rage": the most widespread protests yet, roads blocked, tyres
// burning, fireworks fired at security forces near the Grand Serail.
// On Saturday 5 Dec Hezbollah leader Naim Qassem vowed a political campaign
// against the government — more protests and civil action.
// Verified 6 Dec 2026: Reuters (5 Dec — Qassem speech, 4 days of protests,
// 13 arrested, 5 soldiers wounded, day of rage), TBS News (5 Dec, Reuters
// wire — 4th consecutive day, 13 accused, first such step ever, soldier
// killed first night, 13 arrested, 5 wounded), ISW Iran Update 4 Dec
// (grenade + shots at LAF on Beirut Airport Road, three injured; nearly
// 800 kg explosives; 13 accused), Lebanese Army site + Al-Monitor/Ya Libnan
// (Sergeant Wissam Ali, struck by a vehicle on Airport Road, 1 Dec).
// Claims NOT used: "50 soldiers killed" (no source), any attribution of the
// grenade to a named person or group (army named none), the 2,400 m tunnel
// length (different story). All protester violence is framed as reported
// acts; no victim is identified beyond the named soldier (public record).
// 9:16 720x1280 30fps, 1343 frames (44.69 s voiceover). Production only — parent releases.
// CUTS = [0, 7.04, 15.45, 18.88, 24.83, 29.8, 34.05, 39.18, 44.69].
// S1 hook grenade / S2 cabinet, first time ever, 13 accused / S3 800 kilos seized /
// S4 PAYOFF MIDDLE: biggest protests yet / S5 grenade, three wounded, thirteen arrested /
// S6 Sergeant Wissam Ali / S7 Qassem vows a political campaign / S8 closing question.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Building } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const soldier: Look = { skin: "#c98f5f", body: "#3a4a2a", outfit: "shirt", shirt: "#5a6a3a", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const protester: Look = { skin: "#d9a06a", body: "#7a6a1a", outfit: "shirt", shirt: "#ffd36a", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const reporter: Look = { skin: "#d9a06a", body: "#2a5e8f", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const leader: Look = { skin: "#e8b98d", body: "#1d2f4d", outfit: "suit", tie: "#c0392b", hair: "short", hairColor: "#6a6a72", shoe: "#0c0c12" };
const woman: Look = { skin: "#c98f5f", body: "#7a2a4a", outfit: "shirt", shirt: "#ffd36a", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV37) ---------- */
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

/* ---------- shared props (same as FbV37) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);

/* =================== S1 0 – 7.04  hook: a grenade on the airport road =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 7.04, pos: [0, 4.2, 16.6], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.45, 1.0, Easing.out(Easing.back(1.7)));
  const flash = seg(t, 0.45, 0.6, Easing.out(Easing.cubic)) * (1 - seg(t, 0.9, 1.6, Easing.out(Easing.cubic)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.55, 0.12]]} />
    <Lights warm="#ffd9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#141a2e" b="#0e1424" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1a2236" line={0} />
    {/* night airport road: road dashes, a burning tyre, an airport sign */}
    <Box p={[0, 0.07, -4.5]} s={[7.0, 0.14, 14.0]} color="#232838" line={0} />
    <Box p={[0, 0.16, -2.0]} s={[0.5, 0.06, 2.2]} color="#ffd36a" line={0} />
    <Box p={[0, 0.16, -6.0]} s={[0.5, 0.06, 2.2]} color="#ffd36a" line={0} />
    <Building p={[-8.8, 0, -11.5]} s={[3.8, 7.0, 3]} color="#1a2036" seed={4} />
    <Building p={[8.8, 0, -11.5]} s={[3.6, 8.5, 3]} color="#141a30" seed={9} />
    <Glow p={[-5.6, 1.2, -6.5]} r={2.6} color="#ff7a2a" o={0.55} />
    <Cyl p={[-5.6, 0.5, -6.5]} rt={0.9} rb={0.9} h={0.9} color="#1c1c22" line={2} />
    <Cyl p={[-5.6, 1.3, -6.5]} rt={0.7} rb={0.7} h={0.7} color="#2c2c34" line={2} />
    <Glow p={[0, 5.0, -9.8]} r={3.4 * flash + 0.4} color="#ffdf9e" o={0.25 + 0.6 * flash} />
    <Person p={[-4.6, 0, -4.2]} h={3.7} look={soldier} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0.5, sweat: 0.6 }} />
    <Person p={[4.6, 0, -4.2]} h={3.7} look={protester} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.7, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#2a0d05" frame="#e5233a" lines={[{ t: "A GRENADE", s: 150, c: "#ff6a5a" }, { t: "ON THE AIRPORT ROAD", s: 52, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 7.04 – 15.45  cabinet: first time ever, 13 accused =================== */
const K2: Key[] = [
  { t: 7.04, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 15.45, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 7.29, 7.84, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 10.99, 11.54, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[7.5, 0.08], [11.2, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1a2c44" b="#142238" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#22344e" line={0} />
    {/* the cabinet hall: columns, a long table, a gavel desk */}
    <Box p={[-8.6, 3.4, -9.4]} s={[1.4, 6.8, 1.4]} color="#3a2a18" line={2} />
    <Box p={[8.6, 3.4, -9.4]} s={[1.4, 6.8, 1.4]} color="#3a2a18" line={2} />
    <Box p={[0, 1.5, -7.6]} s={[10.0, 0.5, 3.0]} color="#5e4020" line={2} />
    <Box p={[-4.2, 0.75, -7.6]} s={[0.5, 1.5, 0.5]} color="#3a2a18" line={1} />
    <Box p={[4.2, 0.75, -7.6]} s={[0.5, 1.5, 0.5]} color="#3a2a18" line={1} />
    <Box p={[0, 1.85, -7.6]} s={[2.6, 0.14, 1.8]} color="#f5f7fa" line={1} />
    <Person p={[0, 0, -6.4]} h={3.7} look={leader} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: 0 }} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={woman} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 && t < 10.74 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "NO GOVERNMENT", s: 88, c: "#ffd36a" }, { t: "HAD EVER DARED", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "13 ACCUSED", s: 96, c: "#ff6a5a" }, { t: "SMUGGLING EXPLOSIVES", s: 48, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 15.45 – 18.88  nearly 800 kilos seized in October =================== */
const K3: Key[] = [
  { t: 15.45, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 18.88, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 15.7, 16.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[15.9, 0.08]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#2c2a1a" b="#222014" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3a341e" line={0} />
    {/* a mountain road: a truck, stacked crates, a checkpoint barrier */}
    <Box p={[0, 0.07, -5.0]} s={[8.0, 0.14, 12.0]} color="#3a3630" line={0} />
    <Box p={[-2.2, 1.4, -7.6]} s={[4.6, 2.8, 2.2]} color="#5a7a2a" line={2} />
    <Box p={[2.6, 0.9, -7.6]} s={[2.4, 1.8, 2.2]} color="#2a5e8f" line={2} />
    <Box p={[-4.8, 0.6, -6.2]} s={[1.4, 1.2, 1.4]} color="#8a6a2a" line={2} />
    <Box p={[-3.2, 0.6, -6.2]} s={[1.4, 1.2, 1.4]} color="#8a6a2a" line={2} />
    <Box p={[4.6, 0.6, -6.2]} s={[1.4, 1.2, 1.4]} color="#8a6a2a" line={2} />
    <Box p={[0, 1.0, -4.4]} s={[7.0, 0.3, 0.3]} color="#e8eef7" line={1} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={soldier} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "NEARLY 800 KILOS", s: 84, c: "#ffd36a" }, { t: "SEIZED IN OCTOBER", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 18.88 – 24.83  PAYOFF MIDDLE: biggest protests yet =================== */
const K4: Key[] = [
  { t: 18.88, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 24.83, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 19.13, 19.68, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 22.0, 22.55, Easing.out(Easing.back(1.7)));
  const smoke = seg(t, 19.0, 24.5, Easing.out(Easing.cubic));
  return (<>
    <Cam t={t} keys={K4} impacts={[[19.3, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#2a1214" b="#1f0d0f" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#381619" line={0} />
    {/* the street on Friday: burning tyres, a crowd, smoke rising */}
    <Glow p={[-5.8, 1.2, -6.5]} r={2.8} color="#ff7a2a" o={0.5} />
    <Cyl p={[-5.8, 0.5, -6.5]} rt={0.9} rb={0.9} h={0.9} color="#1c1c22" line={2} />
    <Glow p={[5.8, 1.2, -6.5]} r={2.4} color="#ff7a2a" o={0.45} />
    <Cyl p={[5.8, 0.5, -6.5]} rt={0.9} rb={0.9} h={0.9} color="#1c1c22" line={2} />
    <Box p={[0, 2.0 + 2.4 * smoke, -9.0]} s={[7.0, 2.4, 0.6]} color="#3a3a44" line={0} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={protester} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[-1.8, 0, -5.0]} h={3.5} look={woman} f={f} pose={{ mood: "worry", arms: "hold", lookX: 0 }} />
    <Person p={[1.8, 0, -5.0]} h={3.5} look={protester} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={soldier} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5, sweat: 0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5632a" lines={[{ t: "BIGGEST YET", s: 96, c: "#ffb37a" }, { t: "ROADS BLOCKED • TYRES BURNING", s: 44, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.9, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.8, 0.95]} text="FIREWORKS AT SECURITY FORCES" bg="#101828" fg="#8ae8ff" size={50} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S5 24.83 – 29.8  the grenade: three wounded, thirteen arrested =================== */
const K5: Key[] = [
  { t: 24.83, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 29.8, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 25.32, 25.87, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 27.45, 28.0, Easing.out(Easing.back(1.7)));
  const blast = seg(t, 25.32, 25.47, Easing.out(Easing.cubic)) * (1 - seg(t, 25.8, 26.6, Easing.out(Easing.cubic)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[25.4, 0.14], [27.6, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#141a2e" b="#0e1424" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1a2236" line={0} />
    {/* the patrol at night: a blast flash over the road, soldiers taking cover */}
    <Box p={[0, 0.07, -4.5]} s={[7.0, 0.14, 14.0]} color="#232838" line={0} />
    <Glow p={[0, 3.4, -7.0]} r={2.2 + 3.6 * blast} color="#ffdf9e" o={0.2 + 0.75 * blast} />
    <Box p={[-3.0, 0.5, -7.0]} s={[1.6, 1.0, 1.0]} color="#1c1c22" line={2} />
    <Person p={[-4.6, 0, -4.2]} h={3.7} look={soldier} f={f} pose={{ mood: "worry", arms: "head", lookX: 0.5, sweat: 0.7 }} />
    <Person p={[4.6, 0, -4.2]} h={3.7} look={soldier} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 && t < 27.2 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#e5233a" lines={[{ t: "A GRENADE", s: 110, c: "#ff6a5a" }, { t: "SHOTS AT THE PATROL", s: 52, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "THREE WOUNDED", s: 88, c: "#ffd36a" }, { t: "THIRTEEN ARRESTED", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 29.8 – 34.05  Sergeant Wissam Ali never went home =================== */
const K6: Key[] = [
  { t: 29.8, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 34.05, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 30.05, 30.6, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 31.95, 32.5, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[30.2, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* a quiet memorial: a lone soldier, a candle glow, an empty road */}
    <Box p={[0, 0.07, -4.5]} s={[7.0, 0.14, 14.0]} color="#232838" line={0} />
    <Glow p={[0, 1.6, -6.8]} r={2.2} color="#ffd36a" o={0.5} />
    <Cyl p={[0, 0.5, -6.8]} rt={0.3} rb={0.3} h={1.0} color="#f5f7fa" line={1} />
    <Person p={[0, 0, -5.2]} h={3.7} look={soldier} f={f} pose={{ mood: "worry", arms: "down", lookX: 0 }} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={reporter} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={woman} f={f} pose={{ mood: "worry", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "ONE SOLDIER", s: 96, c: "#f5f7fa" }, { t: "NEVER WENT HOME", s: 68, c: "#ffd36a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.9, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.95]} text="SERGEANT WISSAM ALI" bg="#2a0f14" fg="#ff9a8a" size={64} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S7 34.05 – 39.18  Qassem vows a political campaign =================== */
const K7: Key[] = [
  { t: 34.05, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 39.18, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 34.3, 34.85, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 37.0, 37.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[34.5, 0.09]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#1c2c14" b="#14210e" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#24361a" line={0} />
    {/* the speech: podium, two flags, a crowd below */}
    <Box p={[-7.6, 2.6, -9.2]} s={[0.35, 5.2, 0.35]} color="#c9a227" line={1} />
    <Box p={[-7.6, 4.6, -9.2]} s={[2.6, 1.6, 0.2]} color="#ffd36a" line={1} />
    <Box p={[7.6, 2.6, -9.2]} s={[0.35, 5.2, 0.35]} color="#c9a227" line={1} />
    <Box p={[7.6, 4.6, -9.2]} s={[2.6, 1.6, 0.2]} color="#2a5e8f" line={1} />
    <Box p={[0, 1.15, -7.6]} s={[4.4, 2.3, 1.6]} color="#3a2a18" line={2} />
    <Box p={[0, 2.45, -7.6]} s={[4.8, 0.35, 1.9]} color="#5e4020" line={2} />
    <Person p={[0, 0, -6.4]} h={3.7} look={leader} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: 0 }} />
    <Person p={[-5.4, 0, -4.2]} h={3.7} look={protester} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[5.4, 0, -4.2]} h={3.7} look={woman} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "A POLITICAL CAMPAIGN", s: 68, c: "#ffd36a" }, { t: "MORE PROTESTS", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.9, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="NO BACKING DOWN" bg="#2a0d05" fg="#ffb37a" size={64} frame="#e5632a" /></group> : null}
  </>);
};

/* =================== S8 39.18 – 44.69  closing: how far will this go? =================== */
const K8: Key[] = [
  { t: 39.18, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 44.69, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S8 = ({ t, f }: Ctx) => {
  const bK = seg(t, 39.43, 39.98, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 42.74, 43.29, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 43.2, 43.75, Easing.out(Easing.back(1.7)));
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
    {bK > 0.02 && t < 42.49 ? <group position={[0, 12.6, -10.0]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0d05" frame="#ff7a2a" lines={[{ t: "A GRENADE.", s: 88, c: "#f5f7fa" }, { t: "13 ARRESTED. 1 DEAD.", s: 64, c: "#ffb37a" }]} /></group> : null}
    {sK > 0.02 && t < 43.2 ? <group position={[0, 9.6, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="HOW FAR WILL THIS GO?" bg="#101828" fg="#8ae8ff" size={54} frame="#38b6d9" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 7.04, 15.45, 18.88, 24.83, 29.8, 34.05, 39.18, 44.69];
export const FbV39: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#200b06">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1a2c44" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#2c2a1a" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1f0d0f">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0e1424" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0d1526" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#14210e" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0c1626">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 7.04 ? "rgba(255,110,60,.07)" : t < 15.45 ? "rgba(120,190,255,.05)" : t < 18.88 ? "rgba(255,200,110,.05)" : t < 24.83 ? "rgba(255,110,80,.06)" : t < 29.8 ? "rgba(255,110,60,.07)" : t < 34.05 ? "rgba(120,190,255,.05)" : t < 39.18 ? "rgba(255,200,110,.05)" : "rgba(255,160,80,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
