// FB REEL #48 — "Eight Hostages Dead. Three Were Foreigners."
// FB 08:00 slot, premake 7 Dec 2026. Story: final official count from the
// Reko Diq copper-gold mine siege, Balochistan — 8 hostages dead (1
// Australian, 2 South Africans, 5 Pakistanis); attack Sat 5 Dec 2026 with
// a 2,000 kg car bomb; 19 hostages freed alive; a soldier also died in the
// rescue and all 7 attackers were killed; 1,000+ workers evacuated;
// Barrick suspended all operations; BLF claimed the attack. Verified
// 7 Dec 2026 (Reuters 6 Dec; BBC; CNN; AP via TBS; Pakistan Foreign
// Office via Daily Jagran). DROPPED: the "23 hostages taken" figure — it
// does not add up with 19 freed + 8 killed across briefings, so the script
// states no total hostage count. No BLF casualty claims used.
// Hook-first, payoff (the 1 / 2 / 5 breakdown) in the middle.
// 9:16 720x1280 30fps, 1419 frames (47.20 s voiceover). Production only — parent releases.
// CUTS = [0, 6.48, 13.66, 19.16, 22.54, 26.75, 32.98, 37.38, 47.20].
// S1 hook 8 HOSTAGES DEAD / 3 WERE FOREIGNERS / S2 gunmen + 2,000 kg car
// bomb / S3 19 freed, 8 killed / S4 the breakdown: 1 / 2 / 5 / S5 soldier
// lost, 7 attackers killed / S6 1,000+ evacuated, operations halted /
// S7 one of the world's largest copper-gold deposits / S8 BLF claim +
// 3 families waiting + brand.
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

const miner1: Look = { skin: "#c98f5f", body: "#e86a1a", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const miner2: Look = { skin: "#8a5a32", body: "#2a5e8f", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const miner3: Look = { skin: "#e8b98d", body: "#5a7a2a", outfit: "shirt", shirt: "#f5f7fa", hair: "bob", hairColor: "#3a2a1a", shoe: "#0c0c12" };
const soldier: Look = { skin: "#d9a06a", body: "#3a5a2a", outfit: "shirt", shirt: "#dfe8d2", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const gunman: Look = { skin: "#a8763a", body: "#1c1c22", outfit: "hoodie", shirt: "#1c1c22", hair: "short", hairColor: "#0c0c12", shoe: "#0c0c12" };
const official: Look = { skin: "#e8b98d", body: "#2a2a3a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };

/* ---------- scene wrapper (same pattern as FbV46/FbV45) ---------- */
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

/* ---------- shared props (same as FbV46) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);

/* ---------- shared desert mine-camp dressing ---------- */
const Headframe = ({ p, s = 1 }: { p: V3; s?: number }) => (<group position={p} scale={[s, s, s]}>
  <Box p={[-1.1, 3.4, 0]} s={[0.5, 6.8, 0.5]} color="#4a3220" line={1} />
  <Box p={[1.1, 3.4, 0]} s={[0.5, 6.8, 0.5]} color="#4a3220" line={1} />
  <Box p={[0, 6.9, 0]} s={[3.4, 0.5, 0.5]} color="#4a3220" line={1} />
  <Box p={[0, 5.6, 0]} s={[2.7, 0.4, 0.4]} color="#6b4423" line={1} />
  <Cyl p={[0, 7.5, 0]} rt={0.7} rb={0.7} h={0.3} color="#c9a227" line={1} rot={[Math.PI / 2, 0, 0]} />
  <Box p={[0, 1.2, 0]} s={[1.6, 2.4, 1.2]} color="#8a5a32" line={1} />
</group>);
const Mountains = () => (<>
  <Box p={[-9.5, 2.2, -15]} s={[11, 4.4, 1]} color="#5a3a24" line={0} />
  <Box p={[9.5, 2.8, -15]} s={[11, 5.6, 1]} color="#4a2e1e" line={0} />
  <Box p={[0, 1.6, -16]} s={[10, 3.2, 1]} color="#6b4423" line={0} />
</>);
const CampBlock = ({ p, w = 4, h = 3, color = "#8a5a32" }: { p: V3; w?: number; h?: number; color?: string }) => (
  <Box p={p} s={[w, h, 2.4]} color={color} line={1} />
);

/* =================== S1 0 – 6.48  hook: 8 hostages dead =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 6.48, pos: [0, 4.2, 16.6], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.25, 0.8, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.55, 0.09]]} />
    <Lights warm="#ffdf9e" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#c98f4e" b="#a8763a" unit={2.6} w={56} d={46} />
    <Mountains />
    <Headframe p={[-7.5, 0, -11]} s={1.1} />
    <CampBlock p={[7.6, 1.5, -11]} w={5} h={3} color="#7a4a2a" />
    <Glow p={[0, 8.6, -9.6]} r={3.0} color="#ff8a3c" o={0.25} />
    <Person p={[-5.4, 0, -2.8]} h={3.7} look={miner1} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, sweat: 0.7, lookX: 0.5 }} />
    <Person p={[5.4, 0, -2.8]} h={3.7} look={miner2} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, sweat: 0.7, lookX: -0.5 }} />
    <Person p={[0, 0, -3.4]} h={3.7} look={soldier} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0 }} />
    {bK > 0.02 ? <group position={[0, 12.7, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "8 HOSTAGES DEAD", s: 100, c: "#ff9a8a" }, { t: "3 WERE FOREIGNERS", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S2 6.48 – 13.66  the attack: car bomb =================== */
const K2: Key[] = [
  { t: 6.48, pos: [-1.2, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 13.66, pos: [-0.8, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 6.78, 7.33, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 10.9, 11.45, Easing.out(Easing.back(1.7)));
  const boom = 0.3 + 0.6 * seg(t, 10.9, 11.35) * (1 - seg(t, 11.8, 13.2));
  return (<>
    <Cam t={t} keys={K2} impacts={[[6.9, 0.09], [11.0, 0.14]]} />
    <Lights warm="#ffcf9e" />
    <Floor kind="tile" a="#b57a3e" b="#96622e" unit={2.6} w={58} d={48} />
    <Mountains />
    <Headframe p={[7.8, 0, -11]} s={1.0} />
    <CampBlock p={[-7.8, 1.5, -11]} w={5} h={3} color="#7a4a2a" />
    <Glow p={[-3.5, 3.2, -7.5]} r={4.2} color="#ff6a1a" o={boom} />
    <Glow p={[-3.5, 5.5, -7.5]} r={2.6} color="#ffd36a" o={boom * 0.8} />
    <Person p={[0, 0, -3.4]} h={3.7} look={gunman} f={f} pose={{ mood: "angry", arms: "point", armK: 0.9, armR: [0.9, 0.4], lookX: 0 }} />
    <Person p={[-5.4, 0, -2.8]} h={3.7} look={gunman} f={f} pose={{ mood: "angry", arms: "down", lookX: 0.5 }} />
    <Person p={[5.4, 0, -2.8]} h={3.7} look={miner1} f={f} pose={{ mood: "shock", arms: "head", nerv: 0.6, sweat: 0.9, lookX: -0.5 }} />
    {bK > 0.02 && t < 10.9 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "GUNMEN STORMED", s: 88, c: "#ff9a8a" }, { t: "THE MINE", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "2,000 KG", s: 100, c: "#ffd36a" }, { t: "CAR BOMB", s: 84, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S3 13.66 – 19.16  hostages: 19 freed, 8 killed =================== */
const K3: Key[] = [
  { t: 13.66, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 19.16, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 15.95, 16.5, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 18.3, 18.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[16.0, 0.09], [18.3, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#c98f4e" b="#a8763a" unit={2.6} w={58} d={48} />
    <Mountains />
    <CampBlock p={[-8.0, 1.5, -11]} w={5} h={3} color="#7a4a2a" />
    <CampBlock p={[8.0, 1.5, -11]} w={5} h={3} color="#8a5a32" />
    <Person p={[0, 0, -3.4]} h={3.7} look={soldier} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0 }} />
    <Person p={[-5.4, 0, -2.8]} h={3.7} look={miner2} f={f} pose={{ mood: "gulp", arms: "down", nerv: 0.5, sweat: 0.8, lookX: 0.5 }} />
    <Person p={[5.4, 0, -2.8]} h={3.7} look={miner3} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5, sweat: 0.7, lookX: -0.5 }} />
    {bK > 0.02 && t < 18.07 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#2fd46a" lines={[{ t: "19 FREED ALIVE", s: 96, c: "#8ae8a8" }, { t: "IN THE RESCUE", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "8 WERE KILLED", s: 96, c: "#ff9a8a" }, { t: "THE FINAL COUNT", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S4 19.16 – 22.54  payoff: 1 / 2 / 5 =================== */
const K4: Key[] = [
  { t: 19.16, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 22.54, pos: [0, 4.2, 15.8], look: [0, 4.4, -6], fov: 58 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 19.46, 20.01, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[19.5, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#c98f4e" b="#a8763a" unit={2.6} w={58} d={48} />
    <Mountains />
    <Headframe p={[0, 0, -12.5]} s={0.9} />
    <Person p={[-5.4, 0, -2.8]} h={3.7} look={miner1} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[0, 0, -3.4]} h={3.7} look={miner2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Person p={[5.4, 0, -2.8]} h={3.7} look={miner3} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "1 AUSTRALIAN", s: 76, c: "#ffd36a" }, { t: "2 SOUTH AFRICANS", s: 62, c: "#8ae8ff" }, { t: "5 PAKISTANIS", s: 76, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S5 22.54 – 26.75  soldier lost, 7 attackers killed =================== */
const K5: Key[] = [
  { t: 22.54, pos: [0, 4.4, 17.6], look: [0, 4.4, -6], fov: 60 },
  { t: 26.75, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 22.84, 23.39, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[22.9, 0.09]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#241a3e" b="#1a142e" unit={2.6} w={58} d={48} />
    <Mountains />
    <CampBlock p={[-8.0, 1.5, -11]} w={5} h={3} color="#5a3a24" />
    <CampBlock p={[8.0, 1.5, -11]} w={5} h={3} color="#4a2e1e" />
    <Person p={[0, 0, -3.4]} h={3.9} look={soldier} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: 0 }} />
    <Person p={[-5.6, 0, -2.8]} h={3.7} look={gunman} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[5.6, 0, -2.8]} h={3.7} look={official} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, sweat: 0.6, lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#e5233a" lines={[{ t: "1 SOLDIER LOST", s: 76, c: "#ff9a8a" }, { t: "7 ATTACKERS KILLED", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S6 26.75 – 32.98  evacuation + operations halted =================== */
const K6: Key[] = [
  { t: 26.75, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 32.98, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 27.05, 27.6, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 30.9, 31.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[27.1, 0.09], [30.9, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#c98f4e" b="#a8763a" unit={2.6} w={58} d={48} />
    <Mountains />
    <Headframe p={[-7.8, 0, -11]} s={1.0} />
    <CampBlock p={[7.8, 1.5, -11]} w={5} h={3} color="#7a4a2a" />
    <Person p={[-3.4, 0, -2.6]} h={3.9} look={soldier} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.95, armR: [0.95, 0.5], lookX: 0.5 }} />
    <Person p={[2.6, 0, -3.4]} h={3.7} look={miner1} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, sweat: 0.6, lookX: -0.5 }} />
    <Person p={[5.6, 0, -2.8]} h={3.7} look={miner3} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, sweat: 0.6, lookX: -0.5 }} />
    {bK > 0.02 && t < 30.9 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#2fd46a" lines={[{ t: "1,000+ EVACUATED", s: 88, c: "#8ae8a8" }, { t: "WORKERS SAFE", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#101828" frame="#c9a227" lines={[{ t: "OPERATIONS", s: 88, c: "#ffd36a" }, { t: "SUSPENDED", s: 88, c: "#f5f7fa" }]} /></group> : null}
  </>);
};

/* =================== S7 32.98 – 37.38  one of the world's largest deposits =================== */
const K7: Key[] = [
  { t: 32.98, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 37.38, pos: [0, 4.2, 15.6], look: [0, 4.4, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 33.28, 33.83, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[33.3, 0.09]]} />
    <Lights warm="#ffdf9e" />
    <Floor kind="tile" a="#c98f4e" b="#a8763a" unit={2.6} w={60} d={52} />
    <Mountains />
    <Headframe p={[-6.5, 0, -10.5]} s={1.3} />
    <Headframe p={[6.8, 0, -11.5]} s={1.0} />
    <Glow p={[0, 8.6, -9.6]} r={4.4} color="#ffd36a" o={0.35} />
    <Person p={[-5.4, 0, -2.8]} h={3.7} look={miner2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[5.4, 0, -2.8]} h={3.7} look={official} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: -0.5 }} />
    {bK > 0.02 ? <group position={[0, 12.9, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "ONE OF THE WORLD'S", s: 64, c: "#ffd36a" }, { t: "LARGEST COPPER-GOLD", s: 64, c: "#f5f7fa" }, { t: "DEPOSITS", s: 80, c: "#ffd36a" }]} /></group> : null}
  </>);
};

/* =================== S8 37.38 – 47.20  BLF claim + families waiting + brand =================== */
const K8: Key[] = [
  { t: 37.38, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 47.20, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S8 = ({ t, f }: Ctx) => {
  const sK = seg(t, 37.68, 38.23, Easing.out(Easing.back(1.7)));
  const s2K = seg(t, 42.9, 43.45, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 46.1, 46.65, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} />
    <Lights warm="#ffe9c4" />
    <Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
    <Floor kind="tile" a="#8a5a32" b="#6b4423" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241a3e" line={0} />
    <Glow p={[0, 6.8, -10.6]} r={4.4} color="#ff8a3c" o={0.4} />
    {/* dusk skyline — brand sign sits high at y=8.2, clear of every roofline (fb26 lesson) */}
    <Building p={[-8.6, 0, -11.5]} s={[3.6, 7.5, 3]} color="#23233a" seed={3} />
    <Building p={[8.8, 0, -11.5]} s={[3.4, 9.0, 3]} color="#1d1d30" seed={7} />
    <Building p={[0, 0, -13]} s={[4.2, 5.0, 3]} color="#1a2440" seed={11} />
    <Person p={[-5.2, 0, -5.2]} h={3.85} look={miner1} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, sweat: 0.6, lookX: 0.5 }} />
    <Person p={[5.2, 0, -5.2]} h={3.85} look={miner3} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.4, sweat: 0.6, lookX: -0.5 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {sK > 0.02 && t < 42.69 ? <group position={[0, 9.6, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="BLF CLAIMED THE ATTACK" bg="#101828" fg="#ff9a8a" size={170} frame="#e5233a" /></group> : null}
    {s2K > 0.02 && t < 45.71 ? <group position={[0, 9.6, -9.6]} scale={[s2K, s2K, 1]}><Sign p={[0, 0, 0]} s={[13.2, 0.95]} text="3 FAMILIES WAITING FOR ANSWERS" bg="#101828" fg="#ffd36a" size={160} frame="#c9a227" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={130} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 6.48, 13.66, 19.16, 22.54, 26.75, 32.98, 37.38, 47.20];
export const FbV48: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#2a1a2e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#3a2418" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#2a1a2e">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#2a1a2e" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1a142e">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#2a1a2e" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#2a1a2e">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0c1626" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 6.48 ? "rgba(255,160,80,.06)" : t < 13.66 ? "rgba(255,120,60,.06)" : t < 19.16 ? "rgba(255,200,110,.06)" : t < 22.54 ? "rgba(255,200,110,.06)" : t < 26.75 ? "rgba(120,190,255,.05)" : t < 32.98 ? "rgba(255,200,110,.06)" : t < 37.38 ? "rgba(255,200,110,.05)" : "rgba(255,160,80,.05)"} />
      <Captions />
    </AbsoluteFill>
  );
};
