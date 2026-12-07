// TDN #54 — "He Offered a Handshake. He Got Slapped."
// SHORT 04:00 slot, premake 8 Dec 2026. YouTube + Instagram, no TikTok/FB.
// Vincent Bollore was slapped outside a Paris courtroom on 7 Dec 2026
// after offering a handshake; the man shouted "You are a thief", was
// restrained and taken into custody, and Paris prosecutors opened a
// preliminary investigation into premeditated assault. Inside, Bollore
// (74) and two former executives face corruption and breach-of-trust
// charges; prosecutors allege support for candidates in Togo and Guinea
// who later granted lucrative port concessions. He denies wrongdoing.
// Trial until 17 Dec, up to 10 years if convicted.
// Verified 8 Dec 2026 (Reuters, The Times, AFP). Allegations framed.
// Hook-first: BOLLORÉ SLAPPED in frame one; payoff near end.
// 9:16 720x1280 30fps, 2037 frames (67.81 s voiceover). Production only.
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
const bollore: Look = { skin: "#e8b98d", body: "#1c2a4a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#c9c9d2", shoe: "#0c0c12" };
const slapper: Look = { skin: "#d9a06a", body: "#3a3a42", outfit: "suit", shirt: "#e8e8ee", hair: "grey", hairColor: "#f2f2f2", shoe: "#0c0c12" };
const police: Look = { skin: "#8a5a32", body: "#243a6e", outfit: "suit", shirt: "#cfe0ff", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const judge: Look = { skin: "#c98f5f", body: "#5a1a2a", outfit: "suit", shirt: "#f5f7fa", hair: "bob", hairColor: "#3a2a1a", shoe: "#0c0c12" };
const exec1: Look = { skin: "#e8b98d", body: "#2a4a3a", outfit: "suit", shirt: "#f5f7fa", hair: "short", hairColor: "#4a3220", shoe: "#0c0c12" };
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


const Court = () => (<>
  <Box p={[0, 6.4, -11.5]} s={[24, 12.8, 0.6]} color="#8a7a5e" line={1} />
  {[-8,-4,0,4,8].map((x,i)=>(<Cyl key={i} p={[x,5.2,-10.6]} rt={0.55} rb={0.65} h={10.4} color="#e8dcc2" line={1} />))}
  <Box p={[0, 10.9, -10.6]} s={[21, 1.1, 1.2]} color="#c9b48a" line={1} />
  <Box p={[0, 0.35, -8.6]} s={[18, 0.7, 3.2]} color="#b8a27a" line={1} />
  <Glow p={[0, 9.4, -10]} r={3.4} color="#ffd98a" o={0.22} />
</>);
const Bench = () => (<>
  <Box p={[0, 1.5, -7.6]} s={[13, 3.0, 1.4]} color="#5a3a22" line={1} />
  <Box p={[0, 3.15, -7.6]} s={[13.6, 0.35, 1.7]} color="#7a5230" line={1} />
</>);

const K1: Key[] = [{ t: 0, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 5.81, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S1 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 0.0, 0.55, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 3.46, 4.01, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#6e5a42" b="#594830" unit={2.6} w={58} d={48} />
    <Court />
    <Person p={[-3.4,0,-3.2]} h={3.8} look={slapper} f={f} pose={{mood:"grin",arms:"point",lookX:0.6}} /><Person p={[2.8,0,-3.4]} h={3.8} look={bollore} f={f} pose={{mood:"shock",arms:"point",sweat:0.7,lookX:-0.6}} />
    {b0K > 0.02 && t < 3.4 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "BOLLORÉ", s: 96, c: "#ffd36a" }, { t: "SLAPPED!", s: 104, c: "#ff9a8a" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "TRIAL HAD NOT", s: 72, c: "#f5f7fa" }, { t: "EVEN STARTED", s: 80, c: "#ffd36a" }]} /></group> : null}
  </>);
};
const K2: Key[] = [{ t: 5.81, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 14.33, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S2 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 6.0, 6.55, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 11.03, 11.58, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#7a6548" b="#63523a" unit={2.6} w={58} d={48} />
    <Court />
    <Person p={[-4.2,0,-3.0]} h={3.8} look={slapper} f={f} pose={{mood:"deadpan",arms:"down",lookX:0.6}} /><Person p={[3.2,0,-3.4]} h={3.8} look={bollore} f={f} pose={{mood:"grin",arms:"point",lookX:-0.6}} /><Person p={[6.4,0,-4.2]} h={3.6} look={police} f={f} pose={{mood:"deadpan",arms:"down",lookX:-0.4}} />
    {b0K > 0.02 && t < 11.0 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "PARIS COURTROOM", s: 72, c: "#f5f7fa" }, { t: "MONDAY, DEC 7", s: 84, c: "#ffd36a" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "HE OFFERED", s: 84, c: "#f5f7fa" }, { t: "A HANDSHAKE", s: 84, c: "#ffd36a" }]} /></group> : null}
  </>);
};
const K3: Key[] = [{ t: 14.33, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 20.99, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S3 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 14.5, 15.05, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 17.52, 18.07, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#6e4a3a" b="#593c2e" unit={2.6} w={58} d={48} />
    <Court />
    <Person p={[-3.2,0,-3.2]} h={3.8} look={slapper} f={f} pose={{mood:"grin",arms:"point",lookX:0.6}} /><Person p={[2.8,0,-3.4]} h={3.8} look={bollore} f={f} pose={{mood:"shock",arms:"head",sweat:0.8,lookX:-0.4}} />
    {b0K > 0.02 && t < 17.45 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "INSTEAD:", s: 80, c: "#f5f7fa" }, { t: "A SLAP", s: 104, c: "#ff9a8a" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: ""YOU ARE", s: 84, c: "#ffd36a" }, { t: "A THIEF"", s: 84, c: "#ffd36a" }]} /></group> : null}
  </>);
};
const K4: Key[] = [{ t: 20.99, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 27.56, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S4 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 21.1, 21.65, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 25.21, 25.76, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#5a5e72" b="#484c5e" unit={2.6} w={58} d={48} />
    <Court />
    <Person p={[-3.6,0,-3.2]} h={3.8} look={slapper} f={f} pose={{mood:"worry",arms:"chest",nerv:0.5,lookX:0.5}} /><Person p={[0.4,0,-3.0]} h={3.8} look={police} f={f} pose={{mood:"deadpan",arms:"hold",lookX:-0.5}} /><Person p={[4.6,0,-3.6]} h={3.8} look={bollore} f={f} pose={{mood:"shock",arms:"chest",sweat:0.6,lookX:-0.5}} />
    {b0K > 0.02 && t < 25.14 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "STOLEN FROM", s: 72, c: "#f5f7fa" }, { t: "MICHEL ROCARD", s: 76, c: "#ffd36a" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#243a6e" lines={[{ t: "POLICE RESTRAINED", s: 64, c: "#f5f7fa" }, { t: "HIM — CUSTODY", s: 76, c: "#8ab8ff" }]} /></group> : null}
  </>);
};
const K5: Key[] = [{ t: 27.56, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 34.23, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S5 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 27.7, 28.25, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 31.79, 32.34, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#4a5a6e" b="#3c4a5a" unit={2.6} w={58} d={48} />
    <Court />
    <Person p={[-4.4,0,-3.4]} h={3.7} look={judge} f={f} pose={{mood:"deadpan",arms:"chest",lookX:0.5}} /><Person p={[2.6,0,-3.2]} h={3.8} look={bollore} f={f} pose={{mood:"worry",arms:"down",sweat:0.7,lookX:-0.3}} /><Person p={[6.2,0,-4.0]} h={3.6} look={police} f={f} pose={{mood:"deadpan",arms:"down",lookX:-0.5}} />
    {b0K > 0.02 && t < 31.72 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "PROSECUTORS OPEN", s: 64, c: "#f5f7fa" }, { t: "INVESTIGATION", s: 80, c: "#ffd36a" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "SHAKEN, HE WALKED", s: 64, c: "#f5f7fa" }, { t: "INTO COURT", s: 88, c: "#ffd36a" }]} /></group> : null}
  </>);
};
const K6: Key[] = [{ t: 34.23, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 41.42, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S6 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 34.4, 34.95, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 37.38, 37.93, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#5e4a3a" b="#4c3c2e" unit={2.6} w={58} d={48} />
    <Court />
    <Bench /><Person p={[-4.6,0,-4.6]} h={3.7} look={exec1} f={f} pose={{mood:"worry",arms:"down",lookX:0.4}} /><Person p={[0,0,-4.8]} h={3.8} look={bollore} f={f} pose={{mood:"deadpan",arms:"down",lookX:0}} /><Person p={[4.6,0,-4.6]} h={3.7} look={judge} f={f} pose={{mood:"deadpan",arms:"chest",lookX:-0.4}} />
    {b0K > 0.02 && t < 37.31 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "AGE 74", s: 104, c: "#ffd36a" }, { t: "MEDIA TYCOON", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "CORRUPTION +", s: 76, c: "#ff9a8a" }, { t: "BREACH OF TRUST", s: 64, c: "#f5f7fa" }]} /></group> : null}
  </>);
};
const K7: Key[] = [{ t: 41.42, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 47.66, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S7 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 41.6, 42.15, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 45.07, 45.62, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#3a5a52" b="#2e4a42" unit={2.6} w={58} d={48} />
    <Court />
    <Person p={[-4.4,0,-3.4]} h={3.7} look={exec1} f={f} pose={{mood:"grin",arms:"point",lookX:0.5}} /><Person p={[0.6,0,-3.6]} h={3.8} look={bollore} f={f} pose={{mood:"grin",arms:"chest",lookX:0}} /><Plant p={[6.6,0,-3.6]} /><Plant p={[-7.2,0,-3.6]} />
    {b0K > 0.02 && t < 44.93 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#2fd46a" lines={[{ t: "HIS EMPIRE:", s: 80, c: "#f5f7fa" }, { t: "CNEWS CHANNEL", s: 72, c: "#ffd36a" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "PLANTATIONS +", s: 72, c: "#f5f7fa" }, { t: "LOGISTICS", s: 88, c: "#ffd36a" }]} /></group> : null}
  </>);
};
const K8: Key[] = [{ t: 47.66, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 56.31, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S8 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 47.8, 48.35, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 54.51, 55.06, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#5a3a4a" b="#482e3c" unit={2.6} w={58} d={48} />
    <Court />
    <Bench /><Person p={[-4.6,0,-4.6]} h={3.7} look={judge} f={f} pose={{mood:"deadpan",arms:"point",lookX:0.5}} /><Person p={[1.8,0,-4.4]} h={3.8} look={bollore} f={f} pose={{mood:"worry",arms:"chest",sweat:0.6,lookX:-0.5}} /><Person p={[5.8,0,-4.6]} h={3.7} look={exec1} f={f} pose={{mood:"worry",arms:"down",lookX:-0.4}} />
    {b0K > 0.02 && t < 52.97 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "ALLEGED: PORTS IN", s: 64, c: "#f5f7fa" }, { t: "TOGO + GUINEA", s: 80, c: "#ff9a8a" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#2fd46a" lines={[{ t: "BOLLORÉ DENIES", s: 72, c: "#f5f7fa" }, { t: "WRONGDOING", s: 88, c: "#8ae8a8" }]} /></group> : null}
  </>);
};
const K9: Key[] = [{ t: 56.31, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 61.87, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S9 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 56.5, 57.05, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 59.75, 60.30, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K9} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#4a3a5e" b="#3c2e4c" unit={2.6} w={58} d={48} />
    <Court />
    <Bench /><Person p={[-4.4,0,-4.6]} h={3.7} look={judge} f={f} pose={{mood:"deadpan",arms:"hold",lookX:0.5}} /><Person p={[2.4,0,-4.4]} h={3.8} look={bollore} f={f} pose={{mood:"shock",arms:"head",sweat:0.8,lookX:-0.4}} />
    {b0K > 0.02 && t < 59.68 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "TRIAL UNTIL", s: 76, c: "#f5f7fa" }, { t: "DECEMBER 17", s: 88, c: "#ffd36a" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "UP TO 10 YEARS", s: 80, c: "#ff9a8a" }, { t: "IF CONVICTED", s: 72, c: "#f5f7fa" }]} /></group> : null}
  </>);
};
const K10: Key[] = [{ t: 61.87, pos: [0, 4.5, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 67.81, pos: [0, 4.3, 16.2], look: [0, 4.6, -6], fov: 58 }];
const S10 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 62.0, 62.55, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 63.45, 64.0, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 66.24, 66.79, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K10} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#6e5a42" b="#594830" unit={2.6} w={60} d={52} />
    <Court />
    <Bench />
    <Person p={[-4.6, 0, -4.6]} h={3.85} look={judge} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: 0.5 }} />
    <Person p={[3.4, 0, -4.4]} h={3.85} look={bollore} f={f} pose={{ mood: "worry", arms: "down", sweat: 0.5, lookX: -0.4 }} />
    <Plant p={[-8.6, 0, -3.6]} />
    <Plant p={[8.6, 0, -3.6]} />
    {b0K > 0.02 && t < 63.38 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "ONE SLAP", s: 96, c: "#ff9a8a" }, { t: "BEFORE THE HEARING", s: 60, c: "#f5f7fa" }]} /></group> : null}
    {b1K > 0.02 && t < 66.17 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "NOW THE COURT", s: 72, c: "#f5f7fa" }, { t: "DECIDES", s: 96, c: "#ffd36a" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={130} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 5.81, 14.33, 20.99, 27.56, 34.23, 41.42, 47.66, 56.31, 61.87, 67.81];
export const TdnV54: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#7a6548">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#8a7350">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#7a5242" trans="zoom">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#646a82">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#546a82">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#6e5842">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#426a60">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#6a4456">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#56426e">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#6e5a42" trans="zoom">{(c) => <S10 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,190,110,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
