// FB REEL #125 - "3,404 Prisoners. Trump Says Putin Agreed."
// FB 18:00 slot, premake 13 Dec 2026. Trump claim framed as claim;
// Kremlin aide Ushakov: Putin proposed pause along entire front line,
// Trump supported. Kyiv: dates still under discussion (payoff middle).
// Swap 1,702/side tentatively around Dec 15-16, largest of war.
// Hook-first, 9:16 720x1280 30fps, 1227 frames (40.83 s).
// CUTS=[0,4.12,8.58,11.72,17.52,24.25,28.91,36.63,40.83]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, CanvasPlane, Ball, Cyl } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Dust } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";


const trump: Look = { skin: "#f0c090", body: "#1a2340", outfit: "shirt", shirt: "#24304f", hair: "swept", hairColor: "#e8c84a", shoe: "#0c0c12" };
const putin: Look = { skin: "#e8b88a", body: "#26262e", outfit: "shirt", shirt: "#33333d", hair: "grey", shoe: "#0c0c12" };
const zel: Look = { skin: "#d9a06a", body: "#3a4426", outfit: "shirt", shirt: "#4a5a30", hair: "short", hairColor: "#2a2a2a", shoe: "#0c0c12" };
const aide: Look = { skin: "#c98f5f", body: "#3d3d4a", outfit: "shirt", shirt: "#4a4a5c", hair: "grey", glasses: true, shoe: "#0c0c12" };
const prisA: Look = { skin: "#e8b88a", body: "#2456a8", outfit: "shirt", shirt: "#2a6ad4", hair: "short", hairColor: "#3a2a1a", shoe: "#0c0c12" };
const prisB: Look = { skin: "#c98f5f", body: "#6e2c2c", outfit: "shirt", shirt: "#8c3a3a", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const woman: Look = { skin: "#f0c8a0", body: "#2456a8", outfit: "shirt", shirt: "#e8c84a", hair: "bob", hairColor: "#4a2e14", shoe: "#0c0c12" };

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

const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ k, frame, lines, y = 11.15 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));





const Pine = ({x,z,s=1}:{x:number;z:number;s?:number}) => (<group position={[x,0,z]} scale={[s,s,s]}>
  <Cyl p={[0,0.7,0]} rt={0.22} h={1.4} color="#4a3220" line={1} />
  <Cyl p={[0,2.2,0]} rt={0.15} rb={1.25} h={2.6} color="#1e4a34" line={1} />
  <Cyl p={[0,3.6,0]} rt={0.12} rb={0.95} h={2.2} color="#256040" line={1} />
  <Cyl p={[0,4.8,0]} rt={0.08} rb={0.6} h={1.8} color="#2e7050" line={1} />
  <Ball p={[0,5.85,0]} r={0.28} color="#f5f7fa" />
</group>);
const Gate = ({x,color}:{x:number;color:string}) => (<group position={[x,0,-6.5]}>
  <Box p={[-1.15,2.6,0]} s={[0.55,5.2,0.55]} color="#3a4258" line={2} />
  <Box p={[1.15,2.6,0]} s={[0.55,5.2,0.55]} color="#3a4258" line={2} />
  <Box p={[0,5.35,0]} s={[3.1,0.6,0.6]} color={color} line={2} />
  <Box p={[0,5.85,0]} s={[3.3,0.35,0.7]} color="#eef3fa" line={1} />
  <Glow p={[0,4.55,0.5]} r={0.85} color="#ffd36a" o={0.65} />
  <Ball p={[0,4.55,0.45]} r={0.2} color="#ffe9a8" />
</group>);
const World = ({t,lights=1}:{t:number;lights?:number}) => (<>
  <Box p={[0,1.0,-12.5]} s={[34,2.0,0.6]} color="#8fa8c8" line={1} />
  <Box p={[-9,2.4,-12.2]} s={[13,2.8,0.6]} color="#a8bed8" line={1} />
  <Box p={[9.5,2.2,-12.2]} s={[12,2.4,0.6]} color="#9db4d4" line={1} />
  {[-12.5,-9.8,9.8,12.5].map((x,i)=><Pine key={x} x={x} z={-10.5} s={1.15+(i%2)*0.25} />)}
  {[-7.2,7.2].map((x)=><Pine key={x} x={x} z={-9.2} s={0.95} />)}
  <Gate x={-4.6} color="#2456a8" /><Gate x={4.6} color="#8c2e2e" />
  <Box p={[0,0.14,-3.4]} s={[13.5,0.28,2.6]} color="#7a5a38" line={2} />
  {[-6,-4,-2,0,2,4,6].map((x)=><Box key={x} p={[x,0.32,-3.4]} s={[0.18,0.1,2.6]} color="#5c4228" line={0} />)}
  <Box p={[0,0.75,-4.85]} s={[13.5,0.14,0.14]} color="#4a3a28" line={1} />
  <Box p={[0,0.75,-1.95]} s={[13.5,0.14,0.14]} color="#4a3a28" line={1} />
  {lights>0 ? [-5.4,-3.6,-1.8,0,1.8,3.6,5.4].map((x,i)=><Ball key={x} p={[x,6.15-Math.abs(x)*0.09+Math.sin(t*2+i)*0.04,-6.1]} r={0.17} color={["#ffd36a","#ff8a6a","#7ec8ff","#a8e88a"][i%4]} />) : null}
  <Dust t={t} n={26} area={[16,9,-4]} color="rgba(255,255,255,.95)" fall />
</>);
const Dove = ({t,x=0,y=7.6}:{t:number;x?:number;y?:number}) => (<group position={[x+Math.sin(t*0.9)*0.5,y+Math.sin(t*2.2)*0.18,-5.4]}>
  <Ball p={[0,0,0]} r={0.52} color="#ffffff" s={[1.35,0.85,0.8]} />
  <Ball p={[0.62,0.28,0]} r={0.3} color="#ffffff" />
  <Box p={[0.98,0.22,0]} s={[0.34,0.13,0.13]} color="#e8a83a" line={1} />
  <Box p={[-0.15,0.42,0]} s={[1.05,0.13,0.55]} color="#eef3fa" rot={[0,0,0.55+Math.sin(t*6)*0.3]} line={1} />
  <Box p={[-0.78,-0.05,0]} s={[0.55,0.1,0.42]} color="#dfe9f5" rot={[0,0,-0.35]} line={1} />
  <Glow p={[0,0,0.4]} r={1.25} color="#fff2c0" o={0.4} />
</group>);
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];
const walkX = (t:number,a:number,b:number,x0:number,x1:number)=>lerp(x0,x1,clamp((t-a)/(b-a)));

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 4.12)} impacts={[[0.08, 0.12], [1.9, 0.09]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#c8d8ec" b="#b4c8e2" unit={2.6} w={58} d={48} /><World t={t} /><Dove t={t} />
  <Person p={[walkX(t,0,4.12,-3.6,-1.2), 0.28, -3.2]} h={4.1} look={prisA} f={f} pose={{ mood: "smile", arms: "down", walk: t*7, speed: 0.8, lookX: 0.5 }} />
  <Person p={[walkX(t,0,4.12,3.6,1.2), 0.28, -3.7]} h={4.1} look={prisB} f={f} pose={{ mood: "smile", arms: "down", walk: t*7+2, speed: 0.8, flip: true, lookX: -0.5 }} />
  {t < 1.85 ? <B k={pop(t, 0.03)} frame="#ffd36a" lines={[{ t: "3,404 PRISONERS", s: 104, c: "#ffd36a" }, { t: "COULD GO HOME", s: 72, c: "#f5f7fa" }]} /> : null}
  {t >= 1.85 && t < 3.15 ? <B k={pop(t, 1.9)} frame="#e0483e" lines={[{ t: "TRUMP SAYS", s: 92, c: "#f5f7fa" }, { t: "PUTIN AGREED", s: 92, c: "#ff9a8a" }]} /> : null}
  {t >= 3.15 ? <B k={pop(t, 3.2)} frame="#3a9e6a" lines={[{ t: "THEY COULD", s: 88, c: "#f5f7fa" }, { t: "GO HOME", s: 116, c: "#a8e88a" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(4.12, 8.58)} impacts={[[4.2, 0.09], [6.45, 0.09]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#c8d8ec" b="#b4c8e2" unit={2.6} w={58} d={48} /><World t={t} />
  <Person p={[-3.0, 0, -0.9]} h={4.4} look={trump} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.5 }} />
  <Person p={[3.0, 0, -0.9]} h={4.2} look={woman} f={f} pose={{ mood: "smile", arms: "chest", lookX: -0.4 }} />
  {t < 6.4 ? <B k={pop(t, 4.18)} frame="#ffd36a" lines={[{ t: "HOLIDAY CEASEFIRES", s: 70, c: "#ffd36a" }, { t: "IN UKRAINE", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 6.4 ? <B k={pop(t, 6.46)} frame="#3a6ea8" lines={[{ t: "DEC 31 to JAN 2", s: 96, c: "#a8c8f0" }, { t: "FIRST PAUSE", s: 66, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(8.58, 11.72)} impacts={[[8.65, 0.09], [10.42, 0.08]]} /><Lights warm="#e8dcc8" />
  <Floor kind="tile" a="#bccfe8" b="#a8c0de" unit={2.6} w={58} d={48} /><World t={t} /><Dove t={t} x={2.4} y={8.0} />
  <Person p={[-3.0, 0, -0.9]} h={4.3} look={prisA} f={f} pose={{ mood: "smile", arms: "chest", lookX: 0.4 }} />
  <Person p={[3.0, 0, -0.9]} h={4.3} look={prisB} f={f} pose={{ mood: "smile", arms: "chest", lookX: -0.4 }} />
  {t < 10.36 ? <B k={pop(t, 8.64)} frame="#3a6ea8" lines={[{ t: "JAN 6 to JAN 8", s: 100, c: "#a8c8f0" }, { t: "SECOND PAUSE", s: 66, c: "#f5f7fa" }]} /> : null}
  {t >= 10.36 ? <B k={pop(t, 10.42)} frame="#ffd36a" lines={[{ t: "FOR ORTHODOX", s: 84, c: "#f5f7fa" }, { t: "CHRISTMAS", s: 104, c: "#ffd36a" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(11.72, 17.52)} impacts={[[11.8, 0.11], [13.42, 0.09], [14.88, 0.11]]} /><Lights warm="#dfe9f5" />
  <Floor kind="tile" a="#b4c6e0" b="#9fb4d2" unit={2.6} w={58} d={48} /><World t={t} lights={0} />
  <Person p={[-3.1, 0, -0.9]} h={4.4} look={putin} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.4 }} />
  <Person p={[3.1, 0, -0.9]} h={4.3} look={zel} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, lookX: -0.4 }} />
  {t < 13.37 ? <B k={pop(t, 11.78)} frame="#e0483e" lines={[{ t: "HERE IS THE CATCH", s: 78, c: "#ff9a8a" }, { t: "RIGHT IN THE MIDDLE", s: 62, c: "#f5f7fa" }]} /> : null}
  {t >= 13.37 && t < 14.82 ? <B k={pop(t, 13.43)} frame="#3a9e6a" lines={[{ t: "MOSCOW CONFIRMED", s: 76, c: "#a8e88a" }, { t: "THE IDEA", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 14.82 ? <B k={pop(t, 14.88)} frame="#ffd36a" lines={[{ t: "BUT KYIV SAYS: DATES", s: 62, c: "#ffd36a" }, { t: "STILL UNDER DISCUSSION", s: 58, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(17.52, 24.25)} impacts={[[17.6, 0.08], [19.22, 0.09], [22.72, 0.09]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#c8d8ec" b="#b4c8e2" unit={2.6} w={58} d={48} /><World t={t} />
  <Person p={[-3.2, 0, -0.9]} h={4.3} look={aide} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, lookX: 0.5 }} />
  <Person p={[0.2, 0, -1.3]} h={4.4} look={putin} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: 0 }} />
  <Person p={[3.3, 0, -0.9]} h={4.4} look={trump} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: -0.4 }} />
  {t < 19.17 ? <B k={pop(t, 17.58)} frame="#8c9ab8" lines={[{ t: "KREMLIN AIDE", s: 84, c: "#f5f7fa" }, { t: "YURI USHAKOV", s: 88, c: "#c8d4ea" }]} /> : null}
  {t >= 19.17 && t < 22.44 ? <B k={pop(t, 19.23)} frame="#e0483e" lines={[{ t: "PUTIN PROPOSED A PAUSE", s: 60, c: "#ff9a8a" }, { t: "ENTIRE FRONT LINE", s: 76, c: "#f5f7fa" }]} /> : null}
  {t >= 22.44 ? <B k={pop(t, 22.5)} frame="#3a9e6a" lines={[{ t: "TRUMP IMMEDIATELY", s: 72, c: "#f5f7fa" }, { t: "SUPPORTED IT", s: 92, c: "#a8e88a" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(24.25, 28.91)} impacts={[[24.32, 0.09], [25.5, 0.09]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#c8d8ec" b="#b4c8e2" unit={2.6} w={58} d={48} /><World t={t} /><Dove t={t} x={-2.4} y={8.0} />
  <Person p={[-3.0, 0, -0.9]} h={4.4} look={zel} f={f} pose={{ mood: "smile", arms: "point", armK: 0.9, lookX: 0.5 }} />
  <Person p={[3.0, 0, -0.9]} h={4.2} look={woman} f={f} pose={{ mood: "grin", arms: "chest", lookX: -0.4 }} />
  {t < 25.45 ? <B k={pop(t, 24.31)} frame="#3a6ea8" lines={[{ t: "ZELENSKYY", s: 104, c: "#a8c8f0" }, { t: "ALSO WANTS", s: 80, c: "#f5f7fa" }]} /> : null}
  {t >= 25.45 && t < 27.38 ? <B k={pop(t, 25.51)} frame="#ffd36a" lines={[{ t: "DEC 24 to DEC 26", s: 88, c: "#ffd36a" }, { t: "ONE MORE PAUSE", s: 66, c: "#f5f7fa" }]} /> : null}
  {t >= 27.38 ? <B k={pop(t, 27.44)} frame="#3a9e6a" lines={[{ t: "UKRAINE CELEBRATES", s: 68, c: "#f5f7fa" }, { t: "CHRISTMAS", s: 104, c: "#a8e88a" }]} /> : null}
</>);
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(28.91, 36.63)} impacts={[[28.98, 0.1], [30.0, 0.1], [33.0, 0.09], [35.16, 0.1]]} /><Lights warm="#ffe9c4" />
  <Floor kind="tile" a="#d0e0f2" b="#bccfe8" unit={2.6} w={58} d={48} /><World t={t} /><Dove t={t} y={8.1} />
  <Person p={[walkX(t,28.91,36.63,3.8,-2.6), 0.28, -3.1]} h={4.1} look={prisA} f={f} pose={{ mood: "grin", arms: "down", walk: t*7, speed: 0.85, flip: true, lookX: -0.5 }} />
  <Person p={[walkX(t,28.91,36.63,-3.8,2.6), 0.28, -3.8]} h={4.1} look={prisB} f={f} pose={{ mood: "grin", arms: "down", walk: t*7+2, speed: 0.85, lookX: 0.5 }} />
  <Person p={[-3.4, 0, -0.7]} h={4.2} look={woman} f={f} pose={{ mood: "grin", arms: "chest", lookX: 0.5 }} />
  {t < 29.96 ? <B k={pop(t, 28.97)} frame="#ffd36a" lines={[{ t: "THE PRISONER", s: 88, c: "#f5f7fa" }, { t: "SWAP", s: 128, c: "#ffd36a" }]} /> : null}
  {t >= 29.96 && t < 32.46 ? <B k={pop(t, 30.02)} frame="#3a6ea8" lines={[{ t: "1,702 PEOPLE", s: 104, c: "#a8c8f0" }, { t: "FROM EACH SIDE", s: 76, c: "#f5f7fa" }]} /> : null}
  {t >= 32.46 && t < 34.95 ? <B k={pop(t, 32.52)} frame="#3a9e6a" lines={[{ t: "COULD HAPPEN AROUND", s: 66, c: "#f5f7fa" }, { t: "DEC 15 and 16", s: 100, c: "#a8e88a" }]} /> : null}
  {t >= 34.95 ? <B k={pop(t, 35.01)} frame="#e0483e" lines={[{ t: "LARGEST EXCHANGE", s: 78, c: "#ff9a8a" }, { t: "OF THE WAR", s: 96, c: "#f5f7fa" }]} /> : null}
</>);
const S8 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(36.63, 40.83)} impacts={[[36.7, 0.1], [38.0, 0.09]]} /><Lights warm="#e8eef7" />
  <Floor kind="tile" a="#bccfe8" b="#a8c0de" unit={2.6} w={60} d={52} /><World t={t} /><Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} /><Dove t={t} y={8.2} />
  <Person p={[-3.0, 0, -0.9]} h={4.3} look={zel} f={f} pose={{ mood: "worry", arms: "chest", lookX: 0.4 }} />
  <Person p={[3.0, 0, -0.9]} h={4.4} look={trump} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
  {t < 37.78 ? <B k={pop(t, 36.69)} frame="#ffd36a" lines={[{ t: "NINE QUIET DAYS?", s: 88, c: "#ffd36a" }, { t: "IF EVERY DATE HOLDS", s: 56, c: "#f5f7fa" }]} /> : null}
  {t >= 37.78 && t < 39.52 ? <B k={pop(t, 37.84)} frame="#e0483e" lines={[{ t: "OR ANOTHER", s: 88, c: "#f5f7fa" }, { t: "BROKEN PROMISE?", s: 82, c: "#ff9a8a" }]} /> : null}
  {t >= 39.52 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 39.6), pop(t, 39.6), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 4.12, 8.58, 11.72, 17.52, 24.25, 28.91, 36.63, 40.83];
export const FbV125: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#16233c">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#16233c" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1a2a48" trans="zoom">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#141e33" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#16233c">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#1a2a48" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#16233c" trans="flash">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#101a2e">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(160,200,255,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
