// FB REEL #55 — "Trump Renamed a Forest After John Wayne"
// FB 22:00 slot, premake 7 Dec 2026. Story: Trump signed an executive order
// Friday 4 Dec 2026 renaming San Bernardino National Forest (east of Los
// Angeles) the John Wayne National Forest, and directing the Interior
// Secretary to rename Santiago Peak (Orange County's highest point) John
// Wayne Peak — days after the Orange County Board of Supervisors voted 3-2
// on 1 Dec to strip Wayne's name from the airport over renewed scrutiny of
// his derogatory comments about Black, Native American and gay people.
// Wayne's family brought on stage at the Reagan forum/library signing; FAA
// keeps his name in the airspace (waypoints JOHNW, WAYNN, TDUKE).
// Verified 7 Dec 2026 (White House EO + fact sheet, CNN, AP, WSJ, USA
// Today, NY Post) — >=2 independent sources, gate passed.
// Hook-first, payoff (John Wayne National Forest) in the middle ~14 s.
// 9:16 720x1280 30fps, 1275 frames (42.42 s voiceover). Production only — parent releases.
// CUTS = [0, 4.15, 8.27, 13.66, 20.46, 26.52, 30.46, 38.60, 42.42].
// S1 hook JOHN WAYNE / A FOREST + A MOUNTAIN / S2 Orange County 3-2 strips
// airport name / S3 Trump signs EO, San Bernardino / S4 payoff John Wayne
// National Forest + John Wayne Peak / S5 scrutiny of derogatory comments /
// S6 family on stage, American icon / S7 sky waypoints JOHNW WAYNN TDUKE /
// S8 lost an airport, gained a forest + brand.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Building, StreetLamp, Lectern } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const cowboy: Look = { skin: "#e8b98d", body: "#6e4a2a", outfit: "blazer", shirt: "#8a5a32", hair: "short", hairColor: "#3a2a1a", shoe: "#2a1a0c" };
const trump: Look = { skin: "#f0c090", body: "#1c2a5a", outfit: "suit", shirt: "#f5f7fa", hair: "short", hairColor: "#e8c85a", shoe: "#0c0c12" };
const official: Look = { skin: "#c98f5f", body: "#2a2a3a", outfit: "suit", shirt: "#f5f7fa", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const family1: Look = { skin: "#e8b98d", body: "#7a2a3a", outfit: "shirt", shirt: "#c94a5e", hair: "bob", hairColor: "#5a3a1a", shoe: "#0c0c12" };
const family2: Look = { skin: "#d9a06a", body: "#2e4a6e", outfit: "shirt", shirt: "#5e8ac9", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV53) ---------- */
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
const Pine = ({ p, s = 1 }: { p: V3; s?: number }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 0.7, 0]} rt={0.16} rb={0.22} h={1.4} color="#5a3a1e" line={1} />
    <Cyl p={[0, 2.4, 0]} rt={0.12} rb={1.25} h={2.6} color="#1e6e3e" line={1} />
    <Cyl p={[0, 3.9, 0]} rt={0.08} rb={0.85} h={2.0} color="#2a8a4e" line={1} />
  </group>
);
const Pines = ({ z = -6.5 }: { z?: number }) => (<>
  <Pine p={[-7.6, 0, z]} s={1.25} /><Pine p={[-5.4, 0, z - 0.8]} s={1.0} />
  <Pine p={[5.4, 0, z - 0.8]} s={1.05} /><Pine p={[7.6, 0, z]} s={1.3} />
  <Pine p={[-9.4, 0, z + 1.2]} s={0.9} /><Pine p={[9.4, 0, z + 1.2]} s={0.95} />
</>);
const Mountain = ({ p, s = 1 }: { p: V3; s?: number }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 3.4, 0]} rt={0.15} rb={4.6} h={6.8} color="#5a6a8a" line={1} />
    <Cyl p={[0, 5.9, 0]} rt={0.12} rb={1.35} h={1.9} color="#f5f7fa" line={0} />
  </group>
);
const Plane = ({ p }: { p: V3 }) => (
  <group position={p}>
    <Box p={[0, 0, 0]} s={[3.6, 0.55, 0.55]} color="#e8eef8" line={1} />
    <Box p={[1.95, 0.05, 0]} s={[0.5, 0.4, 0.45]} color="#c9d4e8" line={1} />
    <Box p={[-0.1, 0, 0]} s={[0.9, 0.12, 2.6]} color="#8ab4e0" line={1} />
    <Box p={[-1.85, 0.45, 0]} s={[0.45, 0.95, 0.12]} color="#c94a3a" line={1} />
  </group>
);

/* =================== S1 0 – 4.15  hook: forest + mountain + sky =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 13.8], look: [0, 4.6, -6], fov: 60 },
  { t: 4.15, pos: [0, 4.2, 12.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0, 0.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.1]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#2a5e3a" b="#20482c" unit={2.6} w={56} d={46} />
    <Mountain p={[0, 0, -13]} s={1.15} />
    <Pines z={-6.8} />
    <Glow p={[0, 9.6, -11]} r={3.4} color="#ffd36a" o={0.35} />
    <Person p={[0, 0, -3.2]} h={4.1} look={cowboy} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0 }} />
    <Person p={[-4.2, 0, -2.8]} h={3.9} look={family1} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.5 }} />
    <Person p={[4.2, 0, -2.8]} h={3.9} look={family2} f={f} pose={{ mood: "shock", arms: "chest", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 11.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#0e2416" frame="#2fd46a" lines={[{ t: "JOHN WAYNE", s: 128, c: "#ffd36a" }, { t: "A FOREST + A MOUNTAIN", s: 68, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 4.15 – 8.27  Orange County 3-2 strips airport =================== */
const K2: Key[] = [
  { t: 4.15, pos: [-1.2, 4.4, 13.2], look: [0, 4.4, -6], fov: 60 },
  { t: 8.27, pos: [-0.6, 4.2, 11.8], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 4.3, 4.85, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 6.4, 6.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[4.4, 0.09], [6.5, 0.11]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#4a3a2a" b="#382c20" unit={2.6} w={58} d={48} />
    <Building p={[0, 0, -13]} s={[8.5, 6.5, 3.5]} color="#3a4258" seed={4} />
    <Plane p={[0, 7.6, -9.5]} />
    <StreetLamp p={[-8.2, 0, -4]} />
    <StreetLamp p={[8.2, 0, -4]} />
    <Person p={[0, 0, -3.4]} h={4.1} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: 0 }} />
    <Person p={[-4.2, 0, -2.8]} h={3.9} look={cowboy} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5, sweat: 0.7, lookX: 0.5 }} />
    <Person p={[4.2, 0, -2.8]} h={3.9} look={family2} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.5 }} />
    {bK > 0.02 && t < 6.4 ? <group position={[0, 11.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#ff9a3a" lines={[{ t: "ORANGE COUNTY", s: 92, c: "#ffb84a" }, { t: "VOTED 3 - 2", s: 104, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 11.9, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "NAME STRIPPED", s: 96, c: "#ff9a8a" }, { t: "FROM ITS AIRPORT", s: 80, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 8.27 – 13.66  Trump signs EO, San Bernardino =================== */
const K3: Key[] = [
  { t: 8.27, pos: [0, 4.4, 13.0], look: [0, 4.4, -6], fov: 60 },
  { t: 13.66, pos: [0, 4.2, 11.9], look: [0, 4.4, -6], fov: 58 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 8.4, 8.95, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 10.6, 11.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[8.5, 0.09], [10.7, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#2a3a6e" b="#202c54" unit={2.6} w={58} d={48} />
    <Mountain p={[-6.5, 0, -13]} s={0.85} />
    <Mountain p={[6.5, 0, -13]} s={0.95} />
    <Pines z={-7.2} />
    <Lectern p={[0, 0, -4.6]} h={1.7} color="#1c2a5a" label="EO" />
    <Person p={[0, 0, -5.6]} h={4.2} look={trump} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.95, armR: [0.95, 0.5], lookX: 0 }} />
    <Person p={[-4.2, 0, -2.8]} h={3.9} look={official} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.5 }} />
    <Person p={[4.2, 0, -2.8]} h={3.9} look={cowboy} f={f} pose={{ mood: "shock", arms: "chest", lookX: -0.5 }} />
    {bK > 0.02 && t < 10.6 ? <group position={[0, 11.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#8ae8ff" lines={[{ t: "TRUMP SIGNED", s: 104, c: "#8ae8ff" }, { t: "EXECUTIVE ORDER FRIDAY", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 11.9, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#2fd46a" lines={[{ t: "SAN BERNARDINO", s: 96, c: "#8ae8a8" }, { t: "NATIONAL FOREST", s: 84, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 13.66 – 20.46  payoff: John Wayne forest + peak =================== */
const K4: Key[] = [
  { t: 13.66, pos: [0, 4.4, 13.0], look: [0, 4.4, -6], fov: 60 },
  { t: 20.46, pos: [0, 4.2, 11.9], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 13.8, 14.35, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 16.2, 16.75, Easing.out(Easing.back(1.7)));
  const b3K = seg(t, 18.7, 19.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[13.9, 0.11], [16.3, 0.09], [18.8, 0.11]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#1e5e3a" b="#17482c" unit={2.6} w={58} d={48} />
    <Mountain p={[0, 0, -13.5]} s={1.2} />
    <Pines z={-6.8} />
    <Glow p={[0, 8.6, -10]} r={3.6} color="#ffd36a" o={0.4} />
    <Person p={[0, 0, -3.4]} h={4.2} look={trump} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.95, armR: [0.95, 0.6], lookX: 0 }} />
    <Person p={[-4.2, 0, -2.8]} h={3.9} look={cowboy} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.5 }} />
    <Person p={[4.2, 0, -2.8]} h={3.9} look={family1} f={f} pose={{ mood: "shock", arms: "chest", lookX: -0.5 }} />
    {bK > 0.02 && t < 16.2 ? <group position={[0, 11.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#0e2416" frame="#ffd36a" lines={[{ t: "JOHN WAYNE", s: 116, c: "#ffd36a" }, { t: "NATIONAL FOREST", s: 88, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 && t < 18.7 ? <group position={[0, 11.9, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#8ae8ff" lines={[{ t: "SANTIAGO PEAK", s: 96, c: "#8ae8ff" }, { t: "ORANGE COUNTY'S HIGHEST", s: 62, c: "#f5f7fa" }]} /></group> : null}
    {b3K > 0.02 ? <group position={[0, 11.9, -10.2]} scale={[b3K, b3K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#0e2416" frame="#ffd36a" lines={[{ t: "RENAMED", s: 92, c: "#8ae8a8" }, { t: "JOHN WAYNE PEAK", s: 92, c: "#ffd36a" }]} /></group> : null}
  </>);
};

/* =================== S5 20.46 – 26.52  scrutiny of derogatory comments =================== */
const K5: Key[] = [
  { t: 20.46, pos: [0, 4.4, 13.2], look: [0, 4.4, -6], fov: 60 },
  { t: 26.52, pos: [0, 4.2, 11.7], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 20.6, 21.15, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 23.0, 23.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[20.7, 0.09], [23.1, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#4a2a3a" b="#38202c" unit={2.6} w={58} d={48} />
    <Building p={[0, 0, -13]} s={[8.5, 6.5, 3.5]} color="#3a2a42" seed={6} />
    <Plane p={[0, 7.6, -9.5]} />
    <Person p={[0, 0, -3.4]} h={4.1} look={cowboy} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5, sweat: 0.7, lookX: 0 }} />
    <Person p={[-4.2, 0, -2.8]} h={3.9} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.2, 0, -2.8]} h={3.9} look={family2} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, lookX: -0.5 }} />
    {bK > 0.02 && t < 23.0 ? <group position={[0, 11.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#ff9a3a" lines={[{ t: "RENEWED SCRUTINY", s: 84, c: "#ffb84a" }, { t: "OF WAYNE'S COMMENTS", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 11.9, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "DEROGATORY", s: 104, c: "#ff9a8a" }, { t: "COMMENTS", s: 96, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 26.52 – 30.46  family on stage, American icon =================== */
const K6: Key[] = [
  { t: 26.52, pos: [0, 4.5, 13.4], look: [0, 4.5, -6], fov: 60 },
  { t: 30.46, pos: [0, 4.3, 11.9], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 26.65, 27.2, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 28.7, 29.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[26.8, 0.09], [28.8, 0.11]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#3a2a5e" b="#2c2048" unit={2.6} w={58} d={48} />
    <Box p={[0, 0.45, -6.2]} s={[13, 0.9, 3.4]} color="#5a3a2a" line={1} />
    <Glow p={[0, 7.5, -10]} r={3.8} color="#ffd36a" o={0.35} />
    <Plant p={[-8.6, 0, -3.6]} />
    <Plant p={[8.6, 0, -3.6]} />
    <Person p={[-2.6, 0.9, -6.2]} h={4.0} look={trump} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.4 }} />
    <Person p={[0.6, 0.9, -6.2]} h={3.9} look={family1} f={f} pose={{ mood: "shock", arms: "chest", lookX: -0.3 }} />
    <Person p={[3.4, 0.9, -6.2]} h={3.9} look={family2} f={f} pose={{ mood: "shock", arms: "down", lookX: -0.5 }} />
    <Person p={[-4.2, 0, -2.8]} h={3.9} look={cowboy} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: 0.5 }} />
    {bK > 0.02 && t < 28.7 ? <group position={[0, 11.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "WAYNE'S FAMILY", s: 92, c: "#ffd36a" }, { t: "BROUGHT ON STAGE", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 11.9, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#ffd36a" lines={[{ t: "CALLED HIM AN", s: 84, c: "#f5f7fa" }, { t: "AMERICAN ICON", s: 96, c: "#ffd36a" }]} /></group> : null}
  </>);
};

/* =================== S7 30.46 – 38.60  sky waypoints JOHNW WAYNN TDUKE =================== */
const K7: Key[] = [
  { t: 30.46, pos: [0, 4.4, 13.0], look: [0, 4.4, -6], fov: 60 },
  { t: 38.60, pos: [0, 4.2, 11.7], look: [0, 4.4, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 30.6, 31.15, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 34.5, 35.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[30.7, 0.09], [34.6, 0.11]]} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#1e3a5e" b="#162c48" unit={2.6} w={60} d={52} />
    <Plane p={[0, 7.8, -9.5]} />
    <Ball p={[-5.6, 6.2, -8]} r={0.32} color="#8ae8ff" />
    <Ball p={[0, 5.6, -8]} r={0.32} color="#ffd36a" />
    <Ball p={[5.6, 6.2, -8]} r={0.32} color="#8ae8a8" />
    <Glow p={[0, 6.4, -9]} r={3.2} color="#8ae8ff" o={0.3} />
    <Person p={[0, 0, -3.4]} h={4.1} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.95, armR: [0.95, 0.6], lookX: 0 }} />
    <Person p={[-4.2, 0, -2.8]} h={3.9} look={cowboy} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.5 }} />
    <Person p={[4.2, 0, -2.8]} h={3.9} look={family1} f={f} pose={{ mood: "shock", arms: "chest", lookX: -0.5 }} />
    {bK > 0.02 && t < 34.5 ? <group position={[0, 11.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#8ae8ff" lines={[{ t: "EVEN THE SKY", s: 104, c: "#8ae8ff" }, { t: "KEPT HIS NAME", s: 96, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 11.9, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#ffd36a" lines={[{ t: "WAYPOINTS", s: 92, c: "#ffd36a" }, { t: "JOHNW · WAYNN · TDUKE", s: 66, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S8 38.60 – 42.42  lost airport, gained forest + brand =================== */
const K8: Key[] = [
  { t: 38.60, pos: [0, 4.5, 13.4], look: [0, 4.5, -6], fov: 60 },
  { t: 42.42, pos: [0, 4.3, 12.0], look: [0, 4.5, -6], fov: 58 },
];
const S8 = ({ t, f }: Ctx) => {
  const sK = seg(t, 38.7, 39.25, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 39.9, 40.45, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 41.05, 41.6, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#1e5e3a" b="#17482c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#12261a" line={0} />
    <Mountain p={[0, 0, -12.5]} s={1.05} />
    <Pines z={-6.6} />
    <Glow p={[0, 7.2, -10]} r={3.8} color="#ffd36a" o={0.35} />
    <Person p={[-4.2, 0, -3.4]} h={3.9} look={cowboy} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: 0.5 }} />
    <Person p={[4.2, 0, -3.4]} h={3.9} look={trump} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: -0.5 }} />
    <Plant p={[-8.6, 0, -3.6]} />
    <Plant p={[8.6, 0, -3.6]} />
    {sK > 0.02 && t < 39.85 ? <group position={[0, 10.9, -9.6]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "THE DUKE LOST", s: 96, c: "#ff9a8a" }, { t: "AN AIRPORT", s: 104, c: "#f5f7fa" }]} /></group> : null}
    {s2K > 0.02 && t < 41.0 ? <group position={[0, 10.9, -9.6]} scale={[s2K, s2K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#0e2416" frame="#2fd46a" lines={[{ t: "AND GAINED", s: 96, c: "#8ae8a8" }, { t: "A FOREST", s: 112, c: "#ffd36a" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.4, -5.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 1.6]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 4.15, 8.27, 13.66, 20.46, 26.52, 30.46, 38.60, 42.42];
export const FbV55: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#16301f">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#2a2016" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#16224a">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#12301e" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#2a1620">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#20163a" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#12263e">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#10261a" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 4.15 ? "rgba(140,255,170,.05)" : t < 8.27 ? "rgba(255,180,100,.06)" : t < 13.66 ? "rgba(120,190,255,.05)" : t < 20.46 ? "rgba(255,220,130,.06)" : t < 26.52 ? "rgba(255,140,150,.05)" : t < 30.46 ? "rgba(255,210,130,.05)" : t < 38.60 ? "rgba(120,200,255,.05)" : "rgba(140,255,170,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
