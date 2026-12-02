// TDN v32 — "Venezuela: Pardons Promised, BP Moves In":
// On Tue 1 Dec 2026, Venezuela's acting president Delcy Rodríguez
// announced pardons to be issued in December for people jailed over
// opposition-led protests, calling it a step toward "democratic
// coexistence". She gave no number, no date and no criteria. Rights
// group Foro Penal estimates about 300 people remain detained for
// political reasons. The announcement came as her government presented
// the "Venezuela Renace" economic recovery plan, after talks last week
// with opposition negotiators, under pressure from the US government.
// Hours later the same day, Rodríguez told lawmakers Venezuela will sign
// a deal with BP for exploration off the Atlantic coast — no further
// details given; the latest of dozens of contracts as Venezuela opens
// its economy to foreign investment.
// Sources: AP 1 Dec 2026; Al Jazeera via QNC News; Newstro (Foro Penal);
// Reuters 1 Dec 2026 23:48 UTC. Verified 2 Dec 2026.
// CAUTION: the BP deal is "will sign" — never "granted". No pardon
// number/date/criteria were given — the script says so. Pardons are
// promised for December, not yet issued. "Acting president" per AP.
// 9:16 720x1280 30fps, 1996 frames (66.44 s voiceover). Production only — parent releases.
// CUTS = [0, 6.65, 18.05, 26.82, 35.9, 51.99, 66.44].
// S1 hook / S2 the announcement / S3 the gaps /
// S4 the context / S5 BP / S6 the question + close
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Lectern } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const president: Look = { skin: "#d9a06a", body: "#7a2a3a", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#2a1a12", shoe: "#0c0c12" };
const exec: Look = { skin: "#e8b98d", body: "#1d2f4d", outfit: "suit", tie: "#2fd46a", hair: "short", hairColor: "#f0f0f0", shoe: "#1b1b2a" };
const prisoner: Look = { skin: "#f2c894", body: "#c0643a", outfit: "shirt", hair: "short", hairColor: "#3a2c1c", shoe: "#23231f" };
const citizen: Look = { skin: "#d9a87e", body: "#2f8f6e", outfit: "shirt", hair: "short", hairColor: "#4a4a55", shoe: "#1b1b2a" };

/* ---------- scene wrapper (same pattern as TdnV25/TdnV29) ---------- */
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
/* a prison gate: two towers + barred gate */
const PrisonGate: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[-3.0, 2.6, 0]} s={[1.6, 5.2, 1.6]} color="#3a3a48" line={2} />
    <Box p={[3.0, 2.6, 0]} s={[1.6, 5.2, 1.6]} color="#3a3a48" line={2} />
    <Box p={[0, 5.4, 0]} s={[7.6, 0.7, 1.2]} color="#2b3350" line={2} />
    {[-2.2, -1.1, 0, 1.1, 2.2].map((x, i) => (
      <Box key={i} p={[x, 2.6, 0]} s={[0.28, 4.8, 0.28]} color="#8a8f9c" line={1} />
    ))}
    <Box p={[0, 2.6, 0]} s={[5.4, 0.3, 0.3]} color="#8a8f9c" line={1} />
  </group>
);
/* an offshore platform: deck on legs over the sea, flare burning */
const Platform: React.FC<{ p: V3; t: number }> = ({ p, t }) => (
  <group position={p}>
    <Cyl p={[-2.2, -1.0, 0]} rt={0.22} rb={0.3} h={4.4} color="#3a3a48" line={1} />
    <Cyl p={[2.2, -1.0, 0]} rt={0.22} rb={0.3} h={4.4} color="#3a3a48" line={1} />
    <Box p={[0, 1.4, 0]} s={[6.4, 0.9, 3.2]} color="#c9a227" line={2} />
    <Box p={[-1.8, 2.6, 0]} s={[2.0, 1.6, 2.4]} color="#2a3a5a" line={2} />
    <Box p={[1.8, 2.6, 0]} s={[1.6, 2.2, 2.0]} color="#f5f7fa" line={2} />
    {/* derrick tower on the deck */}
    <Box p={[-2.4, 4.4, 0]} s={[0.3, 4.4, 0.3]} color="#8a8f9c" line={1} />
    <Box p={[-1.4, 4.4, 0]} s={[0.3, 4.4, 0.3]} color="#8a8f9c" line={1} />
    <Box p={[-1.9, 6.4, 0]} s={[1.4, 0.3, 0.3]} color="#8a8f9c" line={1} />
    <Box p={[-1.9, 4.4, 0]} s={[1.3, 0.25, 0.25]} color="#8a8f9c" line={1} rot={[0, 0, 0.6]} />
    <Cyl p={[3.0, 3.4, 0]} rt={0.18} rb={0.18} h={2.4} color="#8a8f9c" line={1} />
    <Glow p={[3.0, 4.9, 0.4]} r={1.6} color="#ff8a3c" o={0.6} />
  </group>
);

/* =================== S1 0 – 6.65  hook: pardons promised, Big Oil moves in =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.6, 17.5], look: [0, 3.6, -6], fov: 60 },
  { t: 6.65, pos: [0, 4.4, 15.5], look: [0, 3.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 5.3, 5.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.4, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    <Glow p={[0, 8.5, -9.5]} r={4.0} color="#ffd36a" o={0.3} />
    <PrisonGate p={[-3.0, 0, -6.4]} />
    <Platform p={[3.0, 0, -6.6]} t={t} />
    <Person p={[-2.4, 0, -2.6]} h={3.8} look={prisoner} f={f} pose={{ mood: "worry", arms: "up", armK: 0.7, armR: [0.5, 1.2], lookX: 0.4, nerv: 0.35 }} />
    <Person p={[2.4, 0, -2.6]} h={3.8} look={exec} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.4 }} />
    <Sign p={[0, 17.4, -12]} s={[10.8, 0.95]} text="CARACAS — DECEMBER 1" bg="#101828" fg="#ffd36a" size={84} frame="#c9a227" />
    {bK > 0.02 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "PARDONS PROMISED", s: 68, c: "#ff9a8a" }, { t: "BIG OIL MOVES IN", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 9.2, -10.2]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="SAME DAY" color="#c9a227" /></group> : null}
  </>);
};

/* =================== S2 6.65 – 18.05  the announcement =================== */
const K2: Key[] = [
  { t: 6.65, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 18.05, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 6.8, 7.35, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 16.0, 16.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[6.9, 0.08]]} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#241a12" b="#1b140c" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#2e2114" line={0} />
    <Lectern p={[0, 0, -5.4]} h={2.2} color="#2a1846" label="ASSEMBLY" />
    <Person p={[-3.4, 0, -4.6]} h={3.85} look={president} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.7, armR: [0.8, 0.5], lookX: 0.5 }} />
    <Person p={[-4.6, 0, -2.6]} h={3.7} look={citizen} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, nerv: 0.3 }} />
    <Person p={[3.6, 0, -2.6]} h={3.7} look={prisoner} f={f} pose={{ mood: "worry", arms: "up", armK: 0.6, armR: [0.5, 1.1], lookX: -0.5, nerv: 0.3 }} />
    <Person p={[4.6, 0, -2.6]} h={3.7} look={citizen} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
    <Sign p={[0, 17.4, -12]} s={[11.2, 0.95]} text="DELCY RODRIGUEZ — ACTING PRESIDENT" bg="#101828" fg="#ffd36a" size={64} frame="#c9a227" />
    {bK > 0.02 && t < 16.0 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "DECEMBER", s: 76, c: "#8affc1" }, { t: "PARDONS", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {cK > 0.02 ? <group position={[0, 9.6, -10.2]} scale={[cK, cK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="“DEMOCRATIC COEXISTENCE”" bg="#0d2f47" fg="#8ae8ff" size={66} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S3 18.05 – 26.82  the gaps: no number, no date, no criteria =================== */
const K3: Key[] = [
  { t: 18.05, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 26.82, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 18.2, 18.75, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 22.4, 22.95, Easing.out(Easing.back(2.2)));
  return (<>
    <Cam t={t} keys={K3} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#1d1426" b="#150e1d" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241430" line={0} />
    {/* an empty list: three blank lines where the details should be */}
    <CanvasPlane p={[0, 7.2, -8.6]} s={[9.0, 5.4]} px={[768, 460]} frame="#c9a227" draw={(c, W, H) => {
      c.fillStyle = "#101828"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#f5f7fa"; c.textAlign = "left"; c.font = "900 52px Inter, Arial";
      c.fillText("WHO:  ________", 40, 110); c.fillText("WHEN:  ________", 40, 240); c.fillText("HOW MANY:  ________", 40, 370);
    }} />
    <Person p={[-3.4, 0, -2.6]} h={3.85} look={president} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.4 }} />
    <Person p={[3.4, 0, -2.6]} h={3.8} look={prisoner} f={f} pose={{ mood: "worry", arms: "up", armK: 0.6, armR: [0.5, 1.1], lookX: -0.4, nerv: 0.3 }} />
    {bK > 0.02 && t < 22.4 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "NO NUMBER", s: 64, c: "#ff9a8a" }, { t: "NO DATE — NO CRITERIA", s: 48, c: "#f5f7fa" }]} /></group> : null}
    {dK > 0.02 ? <group position={[0, 9.8, -10.2]} scale={[dK, dK, 1]}><Stamp p={[0, 0, 0]} w={12.0} text="~300 STILL DETAINED" color="#c9a227" /></group> : null}
  </>);
};

/* =================== S4 26.82 – 35.9  the context: Renace plan, talks, US pressure =================== */
const K4: Key[] = [
  { t: 26.82, pos: [0, 4.4, 15.0], look: [0, 4.0, -6], fov: 60 },
  { t: 35.9, pos: [0, 4.2, 13.5], look: [0, 4.0, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const rK = seg(t, 27.0, 27.55, Easing.out(Easing.back(1.7)));
  const oK = seg(t, 32.5, 33.05, Easing.out(Easing.back(1.7)));
  const uK = seg(t, 34.6, 35.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[27.1, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    <Box p={[0, 1.4, -5.6]} s={[9.0, 2.8, 1.2]} color="#2a1846" line={2} />
    <CanvasPlane p={[0, 3.6, -4.9]} s={[8.0, 1.6]} px={[1024, 205]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#ffd36a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 84px Inter, Arial"; c.fillText("VENEZUELA RENACE", W / 2, H / 2); }} />
    <Person p={[-3.6, 0, -2.6]} h={3.85} look={president} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.4 }} />
    <Person p={[3.6, 0, -2.6]} h={3.8} look={exec} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
    <Plant p={[-8.6, 0, -4.4]} />
    <Plant p={[8.6, 0, -4.4]} />
    {rK > 0.02 && t < 32.5 ? <group position={[0, 13.6, -11]} scale={[rK, rK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#1d1608" frame="#c9a227" lines={[{ t: "VENEZUELA RENACE", s: 64, c: "#ffd36a" }, { t: "ECONOMIC RECOVERY PLAN", s: 48, c: "#f5f7fa" }]} /></group> : null}
    {oK > 0.02 && t < 34.6 ? <group position={[0, 13.6, -11]} scale={[oK, oK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "TALKS WITH THE", s: 64, c: "#8ae8ff" }, { t: "OPPOSITION", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {uK > 0.02 ? <group position={[0, 9.6, -10.2]} scale={[uK, uK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="US PRESSURE" bg="#2a0f14" fg="#ff9a8a" size={88} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S5 35.9 – 51.99  BP: Atlantic exploration =================== */
const K5: Key[] = [
  { t: 35.9, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 51.99, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 36.2, 36.75, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 39.9, 40.45, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 45.8, 46.35, Easing.out(Easing.back(1.7)));
  const dK = seg(t, 47.1, 47.65, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[40.0, 0.08]]} />
    <Lights warm="#c9d9ff" />
    <Floor kind="tile" a="#0e2a44" b="#0a2036" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#16233a" line={0} />
    <Platform p={[0, 0, -6.8]} t={t} />
    <Person p={[-3.6, 0, -2.6]} h={3.85} look={exec} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[3.6, 0, -2.6]} h={3.8} look={president} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Sign p={[0, 17.4, -12]} s={[11.2, 0.95]} text="BP — BRITISH PETROLEUM" bg="#101828" fg="#ffd36a" size={80} frame="#c9a227" />
    {bK > 0.02 && t < 39.9 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "BP: ATLANTIC", s: 68, c: "#8affc1" }, { t: "EXPLORATION", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 && t < 45.8 ? <group position={[0, 13.6, -11]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "VENEZUELA WILL SIGN", s: 60, c: "#ffd36a" }, { t: "A DEAL WITH BP", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {nK > 0.02 && t < 47.1 ? <group position={[0, 9.6, -10.2]} scale={[nK, nK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="NO DETAILS YET" bg="#0d2f47" fg="#8ae8ff" size={88} frame="#38b6d9" /></group> : null}
    {dK > 0.02 ? <group position={[0, 6.4, -9.6]} scale={[dK, dK, 1]}><Sign p={[0, 0, 0]} s={[12.0, 0.95]} text="DOZENS OF DEALS" bg="#1d1608" fg="#ffd36a" size={84} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S6 51.99 – 66.44  the question + close =================== */
const K6: Key[] = [
  { t: 51.99, pos: [0, 4.4, 15.2], look: [0, 4.0, -6], fov: 60 },
  { t: 66.44, pos: [0, 4.2, 13.8], look: [0, 4.0, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const qK = seg(t, 52.1, 52.65, Easing.out(Easing.back(1.7)));
  const pK = seg(t, 58.8, 59.35, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 65.1, 65.65, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    <PrisonGate p={[-3.0, 0, -6.4]} />
    <Platform p={[3.0, 0, -6.6]} t={t} />
    <Person p={[-2.4, 0, -2.6]} h={3.8} look={prisoner} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4, nerv: 0.3 }} />
    <Person p={[2.4, 0, -2.6]} h={3.8} look={exec} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
    {qK > 0.02 && t < 58.8 ? <group position={[0, 13.6, -11]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "TURNING A PAGE?", s: 64, c: "#8ae8ff" }, { t: "OR PARDONS FOR INVESTMENT?", s: 44, c: "#ffd36a" }]} /></group> : null}
    {pK > 0.02 && t < 65.1 ? <group position={[0, 13.6, -11]} scale={[pK, pK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "PARDONS PROMISED.", s: 60, c: "#ff9a8a" }, { t: "PRISONERS STILL WAITING.", s: 48, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.0, -9.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 6.65, 18.05, 26.82, 35.9, 51.99, 66.44];
export const TdnV32: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1d2a44">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#241a12" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1d1426" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d2a44" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0e2a44" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#16233a" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 6.65 ? "rgba(255,200,110,.06)" : t < 18.05 ? "rgba(255,180,90,.06)" : t < 26.82 ? "rgba(150,90,255,.06)" : t < 35.9 ? "rgba(255,200,110,.06)" : t < 51.99 ? "rgba(120,170,255,.06)" : "rgba(255,200,110,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
