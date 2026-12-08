// TDN #58 — "First Time Since World War II."
// SHORT 04:00 slot, premake 9 Dec 2026. YouTube + Instagram, no TikTok/FB.
// Ulrich Siegmund (AfD) elected Minister-President of Saxony-Anhalt on
// 8 Dec 2026 with 44 votes; AfD holds 39 of 83 seats, so at least five
// other-party lawmakers crossed the "firewall" in a secret ballot.
// First far-right politician to lead a German state since WWII.
// Verified 8 Dec 2026 (CNN, Reuters, WSJ). Classification attributed,
// party rejection included. Hook-first: 44 VOTES frame one, payoff end.
// 9:16 720x1280 30fps, 2066 frames (68.78 s voiceover). Production only.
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
const siegmund: Look = { skin: "#e8b98d", body: "#1c3a6e", outfit: "suit", shirt: "#f5f7fa", hair: "short", hairColor: "#2a1c10", shoe: "#0c0c12" };
const law1: Look = { skin: "#d9a06a", body: "#3a3a42", outfit: "suit", shirt: "#e8e8ee", hair: "grey", hairColor: "#c9c9d2", shoe: "#0c0c12" };
const law2: Look = { skin: "#8a5a32", body: "#5a2a3a", outfit: "suit", shirt: "#f5f7fa", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const law3: Look = { skin: "#c98f5f", body: "#2a4a3a", outfit: "suit", shirt: "#e8f2e8", hair: "short", hairColor: "#4a3220", shoe: "#0c0c12" };
const protest: Look = { skin: "#e8b98d", body: "#c22a2a", outfit: "suit", shirt: "#ffd36a", hair: "bob", hairColor: "#6e2a10", shoe: "#0c0c12" };
const merz: Look = { skin: "#d9a06a", body: "#24304a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#e8e8ee", shoe: "#0c0c12" };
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
const Chamber = () => (<>
  <Box p={[0, 6.4, -11.5]} s={[24, 12.8, 0.6]} color="#7a8296" line={1} />
  {[-8,-4,0,4,8].map((x,i)=>(<Box key={i} p={[x,5.2,-10.6]} s={[1.1,10.4,1.1]} color="#dfe6f2" line={1} />))}
  <Box p={[0, 10.9, -10.6]} s={[21, 1.1, 1.2]} color="#aebad2" line={1} />
  <Box p={[0, 0.35, -8.6]} s={[18, 0.7, 3.2]} color="#5e6a84" line={1} />
  {[-6,-3,0,3,6].map((x,i)=>(<Box key={i} p={[x,0.55,-6.4]} s={[2.2,1.1,0.9]} color="#24304a" line={1} />))}
</>);
const Wall = () => (<>
  <Box p={[-5.6, 2.6, -6.8]} s={[8.4, 5.2, 0.7]} color="#8a4a3a" line={1} />
  <Box p={[5.9, 2.6, -6.8]} s={[7.8, 5.2, 0.7]} color="#8a4a3a" line={1} />
  <Box p={[-0.9, 4.6, -6.8]} s={[1.4, 1.2, 0.7]} color="#7a3e30" line={1} />
  <Box p={[0.7, 0.6, -6.8]} s={[1.6, 1.2, 0.7]} color="#7a3e30" line={1} />
  <Box p={[0.1, 0.25, -5.6]} s={[1.1, 0.5, 0.8]} color="#9a5a44" line={1} />
</>);

const K1: Key[] = [{ t: 0, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 6.73, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S1 = ({ t, f }: Ctx) => {
  const b0K = seg(t, -0.55, 0.00, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 3.78, 4.33, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#4a5e76" b="#3c4e62" unit={2.6} w={58} d={48} />
    <Chamber />
    <Person p={[-3.6,0,-3.2]} h={3.8} look={law1} f={f} pose={{mood:"shock",arms:"head",sweat:0.7,lookX:0.6}} />
    <Person p={[2.8,0,-3.4]} h={3.8} look={siegmund} f={f} pose={{mood:"grin",arms:"point",lookX:-0.4}} />
    <Person p={[6.4,0,-4.2]} h={3.8} look={law2} f={f} pose={{mood:"shock",arms:"chest",lookX:-0.5}} />
    {b0K > 0.02 && t < 3.7 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "44 VOTES!", s: 118, c: "#ffd36a" }, { t: "81-YEAR TABOO BROKEN", s: 58, c: "#f5f7fa" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "WHO CAST", s: 84, c: "#f5f7fa" }, { t: "THE FIVE?", s: 96, c: "#ffd36a" }]} /></group> : null}
  </>);
};
const K2: Key[] = [{ t: 6.73, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 12.87, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S2 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 6.9, 7.45, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 10.48, 11.03, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#52667e" b="#43546a" unit={2.6} w={58} d={48} />
    <Chamber />
    <Person p={[0,0,-3.4]} h={3.8} look={siegmund} f={f} pose={{mood:"grin",arms:"point"}} />
    <Person p={[-4.6,0,-3.2]} h={3.8} look={law1} f={f} pose={{mood:"deadpan",arms:"down",lookX:0.5}} />
    <Person p={[4.6,0,-3.2]} h={3.8} look={law3} f={f} pose={{mood:"deadpan",arms:"down",lookX:-0.5}} />
    {b0K > 0.02 && t < 10.3 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#2a7ae5" lines={[{ t: "ULRICH SIEGMUND", s: 72, c: "#ffd36a" }, { t: "FAR-RIGHT AfD", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "MINISTER-PRESIDENT", s: 62, c: "#f5f7fa" }, { t: "SAXONY-ANHALT", s: 80, c: "#ffd36a" }]} /></group> : null}
  </>);
};
const K3: Key[] = [{ t: 12.87, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 19.78, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S3 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 13.0, 13.55, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 17.33, 17.88, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#5a4c6a" b="#4a3e58" unit={2.6} w={58} d={48} />
    <Chamber />
    <Person p={[0,0,-3.4]} h={3.8} look={siegmund} f={f} pose={{mood:"grin",arms:"chest"}} />
    <Person p={[-4.8,0,-3.2]} h={3.8} look={law2} f={f} pose={{mood:"shock",arms:"head",sweat:0.6,lookX:0.5}} />
    <Person p={[4.8,0,-3.2]} h={3.8} look={law1} f={f} pose={{mood:"shock",arms:"chest",lookX:-0.5}} />
    {b0K > 0.02 && t < 17.2 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "FIRST SINCE", s: 80, c: "#f5f7fa" }, { t: "WORLD WAR II", s: 92, c: "#ff9a8a" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "NOW IN THE", s: 76, c: "#f5f7fa" }, { t: "UPPER HOUSE", s: 84, c: "#ffd36a" }]} /></group> : null}
  </>);
};
const K4: Key[] = [{ t: 19.78, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 26.68, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S4 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 19.9, 20.45, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 24.77, 25.32, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K4} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#385a52" b="#2e4a42" unit={2.6} w={58} d={48} />
    <Chamber />
    <Person p={[-4.4,0,-3.2]} h={3.8} look={law3} f={f} pose={{mood:"deadpan",arms:"point",lookX:0.5}} />
    <Person p={[0.4,0,-3.4]} h={3.8} look={siegmund} f={f} pose={{mood:"worry",arms:"chest",sweat:0.5}} />
    <Person p={[4.8,0,-3.2]} h={3.8} look={law1} f={f} pose={{mood:"deadpan",arms:"down",lookX:-0.5}} />
    {b0K > 0.02 && t < 24.6 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#2fd46a" lines={[{ t: "83 SEATS", s: 96, c: "#ffd36a" }, { t: "42 VOTES NEEDED", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "AfD HOLDS", s: 80, c: "#f5f7fa" }, { t: "ONLY 39", s: 104, c: "#ff9a8a" }]} /></group> : null}
  </>);
};
const K5: Key[] = [{ t: 26.68, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 32.26, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S5 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 26.8, 27.35, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 29.88, 30.43, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#6a563e" b="#584632" unit={2.6} w={58} d={48} />
    <Chamber />
    <Person p={[0,0,-3.4]} h={3.8} look={siegmund} f={f} pose={{mood:"worry",arms:"chest",sweat:0.7}} />
    <Person p={[-4.8,0,-3.2]} h={3.8} look={law1} f={f} pose={{mood:"deadpan",arms:"down",lookX:0.5}} />
    <Person p={[4.8,0,-3.2]} h={3.8} look={law2} f={f} pose={{mood:"deadpan",arms:"down",lookX:-0.5}} />
    {b0K > 0.02 && t < 29.8 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "BALLOT 1: 41", s: 88, c: "#f5f7fa" }, { t: "ONE SHORT", s: 84, c: "#ff9a8a" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#2fd46a" lines={[{ t: "BALLOT 2:", s: 76, c: "#f5f7fa" }, { t: "44!", s: 124, c: "#ffd36a" }]} /></group> : null}
  </>);
};
const K6: Key[] = [{ t: 32.26, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 40.35, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S6 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 32.4, 32.95, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 35.79, 36.34, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#5a3a4a" b="#482e3c" unit={2.6} w={58} d={48} />
    <Chamber />
    <Wall />
    <Person p={[-3.4,0,-3.0]} h={3.8} look={law1} f={f} pose={{mood:"worry",arms:"down",lookX:0.4}} />
    <Person p={[0.2,0,-2.8]} h={3.8} look={law3} f={f} pose={{mood:"worry",arms:"down"}} />
    <Person p={[3.6,0,-3.0]} h={3.8} look={law2} f={f} pose={{mood:"worry",arms:"down",lookX:-0.4}} />
    <Person p={[6.8,0,-3.8]} h={3.8} look={siegmund} f={f} pose={{mood:"grin",arms:"point",lookX:-0.6}} />
    {b0K > 0.02 && t < 35.6 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "AT LEAST FIVE", s: 80, c: "#ffd36a" }, { t: "CROSSED OVER", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "THE 'FIREWALL'", s: 76, c: "#f5f7fa" }, { t: "CRACKED", s: 96, c: "#ff9a8a" }]} /></group> : null}
  </>);
};
const K7: Key[] = [{ t: 40.35, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 47.74, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S7 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 40.45, 41.00, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 42.81, 43.36, Easing.out(Easing.back(1.7)));
  const b2K = seg(t, 44.69, 45.24, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#485c72" b="#3a4c60" unit={2.6} w={58} d={48} />
    <Chamber />
    <Person p={[-4.6,0,-3.2]} h={3.8} look={protest} f={f} pose={{mood:"angry",arms:"point",lookX:0.5}} />
    <Person p={[0,0,-3.4]} h={3.8} look={siegmund} f={f} pose={{mood:"shock",arms:"head",sweat:0.7}} />
    <Person p={[4.6,0,-3.2]} h={3.8} look={law1} f={f} pose={{mood:"shock",arms:"chest",lookX:-0.5}} />
    {b0K > 0.02 && t < 42.7 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "SECRET BALLOT", s: 80, c: "#ffd36a" }, { t: "NAMES HIDDEN", s: 76, c: "#f5f7fa" }]} /></group> : null}
    {b1K > 0.02 && t < 44.6 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "PROTESTS DISRUPTED", s: 62, c: "#f5f7fa" }, { t: "BOTH ROUNDS", s: 80, c: "#ff9a8a" }]} /></group> : null}
    {b2K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b2K, b2K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "FIRE ALARM PAUSED", s: 66, c: "#f5f7fa" }, { t: "SWEARING-IN 5 MIN", s: 72, c: "#ffd36a" }]} /></group> : null}
  </>);
};
const K8: Key[] = [{ t: 47.74, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 54.03, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S8 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 47.85, 48.40, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 51.03, 51.58, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#4e4a38" b="#403c2e" unit={2.6} w={58} d={48} />
    <Chamber />
    <Plant p={[-8.6,0,-3.6]} /><Plant p={[8.6,0,-3.6]} />
    <Person p={[0,0,-3.4]} h={3.8} look={siegmund} f={f} pose={{mood:"grin",arms:"chest"}} />
    <Person p={[-4.6,0,-3.2]} h={3.8} look={law3} f={f} pose={{mood:"deadpan",arms:"down",lookX:0.5}} />
    <Person p={[4.6,0,-3.2]} h={3.8} look={law1} f={f} pose={{mood:"deadpan",arms:"down",lookX:-0.5}} />
    {b0K > 0.02 && t < 51.0 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "AGE 36", s: 104, c: "#ffd36a" }, { t: "EX-FRAGRANCE SALESMAN", s: 54, c: "#f5f7fa" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#2a7ae5" lines={[{ t: "8-MAN CABINET", s: 80, c: "#f5f7fa" }, { t: "NO WOMEN", s: 92, c: "#ffd36a" }]} /></group> : null}
  </>);
};
const K9: Key[] = [{ t: 54.03, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 60.2, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S9 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 54.15, 54.70, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 58.8, 59.35, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K9} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#48385c" b="#3a2e4c" unit={2.6} w={58} d={48} />
    <Chamber />
    <Person p={[-4.4,0,-3.2]} h={3.8} look={law2} f={f} pose={{mood:"deadpan",arms:"point",lookX:0.5}} />
    <Person p={[2.6,0,-3.4]} h={3.8} look={siegmund} f={f} pose={{mood:"angry",arms:"chest",lookX:-0.4}} />
    <Person p={[6.4,0,-4.0]} h={3.8} look={law1} f={f} pose={{mood:"worry",arms:"down",lookX:-0.5}} />
    {b0K > 0.02 && t < 58.7 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "'CONFIRMED RIGHT-WING", s: 58, c: "#ff9a8a" }, { t: "EXTREMIST'", s: 84, c: "#ff9a8a" }]} /></group> : null}
    {b1K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#2fd46a" lines={[{ t: "AfD REJECTS", s: 80, c: "#f5f7fa" }, { t: "THE LABEL", s: 84, c: "#8ae8a8" }]} /></group> : null}
  </>);
};
const K10: Key[] = [{ t: 60.2, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 63.37, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S10 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 60.3, 60.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K10} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#38525e" b="#2e444e" unit={2.6} w={58} d={48} />
    <Chamber />
    <Person p={[0,0,-3.4]} h={3.8} look={merz} f={f} pose={{mood:"deadpan",arms:"point"}} />
    <Person p={[-4.8,0,-3.2]} h={3.8} look={law1} f={f} pose={{mood:"worry",arms:"down",lookX:0.5}} />
    <Person p={[4.8,0,-3.2]} h={3.8} look={law3} f={f} pose={{mood:"worry",arms:"down",lookX:-0.5}} />
    {b0K > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "MERZ: INSTITUTIONS", s: 64, c: "#f5f7fa" }, { t: "REMAIN VIGILANT", s: 72, c: "#ffd36a" }]} /></group> : null}
  </>);
};
const K11: Key[] = [{ t: 63.37, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: 68.78, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];
const S11 = ({ t, f }: Ctx) => {
  const b0K = seg(t, 63.45, 64.00, Easing.out(Easing.back(1.7)));
  const b1K = seg(t, 65.36, 65.91, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 67.4, 67.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K11} />
    <Lights warm="#ffe2b8" />
    <Floor kind="tile" a="#5a3a4a" b="#482e3c" unit={2.6} w={58} d={48} />
    <Chamber />
    <Wall />
    <Person p={[-3.8,0,-3.0]} h={3.8} look={law1} f={f} pose={{mood:"shock",arms:"head",sweat:0.6,lookX:0.5}} />
    <Person p={[3.8,0,-3.0]} h={3.8} look={siegmund} f={f} pose={{mood:"grin",arms:"point",lookX:-0.4}} />
    {b0K > 0.02 && t < 65.3 ? <group position={[0, 12.8, -10.2]} scale={[b0K, b0K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#e5233a" lines={[{ t: "THE FIREWALL", s: 76, c: "#f5f7fa" }, { t: "HAS A CRACK", s: 88, c: "#ff9a8a" }]} /></group> : null}
    {b1K > 0.02 && t < 67.35 ? <group position={[0, 12.8, -10.2]} scale={[b1K, b1K, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame="#c9a227" lines={[{ t: "FIVE ANONYMOUS VOTES", s: 60, c: "#ffd36a" }, { t: "MADE HISTORY", s: 84, c: "#f5f7fa" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.2, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={130} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 6.73, 12.87, 19.78, 26.68, 32.26, 40.35, 47.74, 54.03, 60.2, 63.37, 68.78];
export const TdnV58: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}><Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#546a82">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#5e7290">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#6a5a7a" trans="zoom">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#426a60">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#7a6548">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#6a4456">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#546a82">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#5e5842">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#56426e">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#42606e">{(c) => <S10 {...c} />}</Scene>
      <Scene start={CUTS[10]} end={CUTS[11]} bg="#6a4456" trans="zoom">{(c) => <S11 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,190,110,.05)" /><Captions />
    </AbsoluteFill>);
};
