// TDN #59 — "$13.3 Million. One Jacket."
// SHORT 10:00 slot, premake 9 Dec 2026. YouTube + Instagram, no TikTok/FB.
// Michael Jackson's red Thriller jacket sold 7 Dec 2026 at Julien's
// Auctions Abu Dhabi for $13.3M — most expensive music-video clothing
// ever auctioned; same jacket sold $1.8M in 2011 (>7x). Verified
// 9 Dec 2026 (Entertainment Weekly, GQ). Generic toon stand-ins only,
// no real face/logo likeness. Hook-first, payoff near end.
// 9:16 720x1280 30fps, 1998 frames (66.59 s voiceover). Production only.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Curtain, SpotCone } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const auctioneer: Look = { skin: "#d9a06a", body: "#1c1c2e", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#c9c9d2", shoe: "#0c0c12" };
const bidder1: Look = { skin: "#e8b98d", body: "#24304a", outfit: "suit", shirt: "#ffd36a", hair: "short", hairColor: "#2a1c10", shoe: "#0c0c12" };
const bidder2: Look = { skin: "#8a5a32", body: "#5a2a3a", outfit: "suit", shirt: "#f5f7fa", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const dancer: Look = { skin: "#a06a3a", body: "#c22a2a", outfit: "suit", shirt: "#2a0a0a", hair: "short", hairColor: "#14100c", shoe: "#0c0c12" };
const designer: Look = { skin: "#e8b98d", body: "#2a4a3a", outfit: "suit", shirt: "#e8f2e8", hair: "bob", hairColor: "#6e3a1a", shoe: "#0c0c12" };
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
const Hall = () => (<>
  <Box p={[0, 6.4, -11.5]} s={[24, 12.8, 0.6]} color="#4a2a3a" line={1} />
  {[-8,-4,0,4,8].map((x,i)=>(<Box key={i} p={[x,5.2,-10.6]} s={[1.1,10.4,1.1]} color="#e8d8b8" line={1} />))}
  <Box p={[0, 10.9, -10.6]} s={[21, 1.1, 1.2]} color="#c9a227" line={1} />
  <Box p={[0, 0.35, -8.6]} s={[18, 0.7, 3.2]} color="#6a1a2e" line={1} />
</>);
// Red jacket on a display stand: torso, winged shoulders, angled sleeves,
// sculpted collar, silver buckles. distressed = darker, torn-look twin.
const Jacket: React.FC<{ p: V3; s?: number; distressed?: boolean; bob?: number }> = ({ p, s = 1, distressed, bob = 0 }) => {
  const red = distressed ? "#7a1a1a" : "#d81f2e", dark = distressed ? "#4a0f0f" : "#8c1220";
  return (<group position={[p[0], p[1] + bob, p[2]]} scale={s}>
    <Cyl p={[0, -1.9, 0]} rt={0.09} h={2.2} color="#2b2b38" line={2} />
    <Cyl p={[0, -3.0, 0]} rt={0.85} h={0.22} color="#c9a227" line={2} />
    <Box p={[0, 0, 0]} s={[2.0, 2.9, 0.85]} color={red} line={2} />
    <Box p={[0, 0.1, 0.46]} s={[0.28, 2.5, 0.1]} color={dark} line={1} />
    <Box p={[-1.25, 1.35, 0]} s={[0.95, 0.55, 0.9]} color={red} rot={[0, 0, 0.5]} line={2} />
    <Box p={[1.25, 1.35, 0]} s={[0.95, 0.55, 0.9]} color={red} rot={[0, 0, -0.5]} line={2} />
    <Box p={[-1.55, 0.1, 0]} s={[0.62, 2.5, 0.7]} color={red} rot={[0, 0, 0.28]} line={2} />
    <Box p={[1.55, 0.1, 0]} s={[0.62, 2.5, 0.7]} color={red} rot={[0, 0, -0.28]} line={2} />
    <Box p={[0, 1.62, 0.1]} s={[1.3, 0.55, 0.95]} color={dark} line={2} />
    {[-0.7, 0.7].map((x,i)=>(<Box key={i} p={[x, -0.5, 0.5]} s={[0.42, 0.42, 0.12]} color="#dfe6f2" line={2} />))}
    {[-0.7, 0.7].map((x,i)=>(<Box key={i} p={[x, -1.15, 0.5]} s={[0.42, 0.42, 0.12]} color="#dfe6f2" line={2} />))}
    {distressed ? <><Box p={[-0.5, 0.6, 0.48]} s={[0.5, 0.9, 0.08]} color="#3a3a3a" line={1} /><Box p={[0.6, -0.2, 0.48]} s={[0.45, 0.7, 0.08]} color="#3a3a3a" line={1} /></> : null}
  </group>);
};
const Pedestal: React.FC<{ p: V3 }> = ({ p }) => (<group position={p}>
  <Box p={[0, 0.55, 0]} s={[3.4, 1.1, 2.0]} color="#2a1846" line={2} />
  <Box p={[0, 1.16, 0]} s={[3.7, 0.14, 2.3]} color="#c9a227" line={2} />
</group>);
const BTop: React.FC<{ k: number; frame?: string; lines: { t: string; s?: number; c?: string }[] }> = ({ k, frame = "#c9a227", lines }) => (
  k > 0.02 ? <group position={[0, 12.8, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame={frame} lines={lines} /></group> : null
);
const bk = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const cam = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 18.2], look: [0, 4.6, -6], fov: 60 }, { t: b, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(0, 7.05)} /><Lights warm="#ffe2b8" />
  <Floor kind="carpet" a="#6a1a2e" b="#581426" unit={2.6} w={58} d={48} /><Hall />
  <Curtain p={[-8.6, 5.2, -9.8]} s={[3.4, 10.4]} color="#8c1220" />
  <Curtain p={[8.6, 5.2, -9.8]} s={[3.4, 10.4]} color="#8c1220" />
  <SpotCone p={[0, 9.6, -3.4]} h={7.5} r={3.4} />
  <Pedestal p={[0, 0, -3.6]} />
  <Jacket p={[0, 5.6, -3.6]} s={1.25} bob={Math.sin(t * 2.2) * 0.09} />
  <Glow p={[0, 5.6, -4.6]} r={3.2} color="#ff5a4a" o={0.35} />
  <Person p={[-5.2,0,-2.8]} h={3.8} look={bidder1} f={f} pose={{mood:"shock",arms:"head",sweat:0.7,lookX:0.6}} />
  <Person p={[5.2,0,-2.8]} h={3.8} look={bidder2} f={f} pose={{mood:"shock",arms:"chest",lookX:-0.6}} />
  {t < 3.7 ? <BTop k={bk(t, -0.55)} frame="#e5233a" lines={[{ t: "$13.3 MILLION!", s: 112, c: "#ffd36a" }, { t: "ONE JACKET", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 3.7 ? <BTop k={bk(t, 3.75)} lines={[{ t: "LAST TIME IT SOLD?", s: 74, c: "#f5f7fa" }, { t: "WAIT FOR IT...", s: 80, c: "#ff9a8a" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(7.05, 14.68)} /><Lights warm="#ffe2b8" />
  <Floor kind="carpet" a="#5e1a3a" b="#4e1430" unit={2.6} w={58} d={48} /><Hall />
  <Pedestal p={[-3.4, 0, -3.8]} /><Jacket p={[-3.4, 5.4, -3.8]} s={1.15} bob={Math.sin(t * 2.2) * 0.08} />
  <Person p={[3.6,0,-3.2]} h={3.8} look={auctioneer} f={f} pose={{mood:"grin",arms:"point",lookX:-0.5}} />
  <Person p={[6.6,0,-4.0]} h={3.8} look={bidder1} f={f} pose={{mood:"shock",arms:"chest",lookX:-0.5}} />
  {t < 11.4 ? <BTop k={bk(t, 7.15)} frame="#2a7ae5" lines={[{ t: "DECEMBER 7", s: 92, c: "#ffd36a" }, { t: "ABU DHABI AUCTION", s: 68, c: "#f5f7fa" }]} /> : null}
  {t >= 11.4 ? <BTop k={bk(t, 11.5)} frame="#e5233a" lines={[{ t: "SOLD FOR", s: 76, c: "#f5f7fa" }, { t: "$13.3 MILLION", s: 96, c: "#ffd36a" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(14.68, 18.6)} /><Lights warm="#ffe2b8" />
  <Floor kind="marble" a="#4a3a5e" b="#3c2e4e" unit={2.6} w={58} d={48} /><Hall />
  <Pedestal p={[0, 0, -3.6]} /><Jacket p={[0, 5.6, -3.6]} s={1.3} bob={Math.sin(t * 2.4) * 0.1} />
  <Glow p={[0, 5.6, -4.6]} r={3.6} color="#ffd36a" o={0.4} />
  <Person p={[-5.4,0,-2.8]} h={3.8} look={bidder2} f={f} pose={{mood:"shock",arms:"head",sweat:0.6,lookX:0.6}} />
  <Person p={[5.4,0,-2.8]} h={3.8} look={bidder1} f={f} pose={{mood:"grin",arms:"point",lookX:-0.6}} />
  <BTop k={bk(t, 14.78)} frame="#c9a227" lines={[{ t: "MOST EXPENSIVE", s: 84, c: "#f5f7fa" }, { t: "MUSIC-VIDEO CLOTHING", s: 64, c: "#ffd36a" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(18.6, 23.01)} /><Lights warm="#cfe0ff" />
  <Floor kind="tile" a="#2e3a4e" b="#243044" unit={2.6} w={58} d={48} /><Hall />
  <Box p={[0, 0.3, -7.6]} s={[16, 0.6, 2.6]} color="#1c2438" line={1} />
  <Person p={[0,0.6,-5.4]} h={4.2} look={dancer} f={f} pose={{mood:"grin",arms:"point"}} />
  <Jacket p={[4.6, 5.2, -4.2]} s={1.05} bob={Math.sin(t * 2.2) * 0.08} />
  <Person p={[-5.2,0,-3.0]} h={3.8} look={bidder1} f={f} pose={{mood:"shock",arms:"chest",lookX:0.5}} />
  {t < 21.0 ? <BTop k={bk(t, 18.7)} frame="#e5233a" lines={[{ t: "CANDY-RED", s: 92, c: "#ff9a8a" }, { t: "CALF LEATHER", s: 76, c: "#f5f7fa" }]} /> : null}
  {t >= 21.0 ? <BTop k={bk(t, 21.1)} lines={[{ t: "1983", s: 116, c: "#ffd36a" }, { t: "THE THRILLER VIDEO", s: 64, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(23.01, 26.57)} /><Lights warm="#cfe0ff" />
  <Floor kind="tile" a="#26324a" b="#1e283c" unit={2.6} w={58} d={48} /><Hall />
  <Person p={[-3.6,0,-3.4]} h={4.0} look={dancer} f={f} pose={{mood:"shock",arms:"head",sweat:0.8}} />
  <Person p={[3.8,0,-3.2]} h={3.8} look={designer} f={f} pose={{mood:"deadpan",arms:"point",lookX:-0.5}} />
  <Jacket p={[0.2, 5.8, -5.2]} s={0.95} distressed bob={Math.sin(t * 2.0) * 0.07} />
  {t < 24.7 ? <BTop k={bk(t, 23.11)} frame="#2fd46a" lines={[{ t: "BEFORE THE", s: 80, c: "#f5f7fa" }, { t: "ZOMBIE TURN", s: 92, c: "#8ae8a8" }]} /> : null}
  {t >= 24.7 ? <BTop k={bk(t, 24.8)} lines={[{ t: "DESIGNER", s: 76, c: "#f5f7fa" }, { t: "DEBORAH LANDIS", s: 76, c: "#ffd36a" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(26.57, 31.4)} /><Lights warm="#ffe2b8" />
  <Floor kind="marble" a="#5e3a2e" b="#4e2e24" unit={2.6} w={58} d={48} /><Hall />
  <Pedestal p={[0, 0, -3.6]} /><Jacket p={[0, 5.7, -3.6]} s={1.35} bob={Math.sin(t * 2.2) * 0.08} />
  <Person p={[-5.4,0,-2.8]} h={3.8} look={designer} f={f} pose={{mood:"grin",arms:"point",lookX:0.6}} />
  <Person p={[5.4,0,-2.8]} h={3.8} look={bidder2} f={f} pose={{mood:"shock",arms:"chest",lookX:-0.6}} />
  {t < 28.6 ? <BTop k={bk(t, 26.67)} frame="#e5233a" lines={[{ t: "WINGED SHOULDERS", s: 70, c: "#ffd36a" }, { t: "SCULPTED COLLAR", s: 70, c: "#f5f7fa" }]} /> : null}
  {t >= 28.6 ? <BTop k={bk(t, 28.7)} lines={[{ t: "SILVER BUCKLES", s: 76, c: "#f5f7fa" }, { t: "RED SILK LINING", s: 72, c: "#ff9a8a" }]} /> : null}
</>);
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(31.4, 36.35)} /><Lights warm="#ffe2b8" />
  <Floor kind="marble" a="#3e4a5e" b="#323c4e" unit={2.6} w={58} d={48} /><Hall />
  <Pedestal p={[-3.8, 0, -3.8]} /><Jacket p={[-3.8, 5.4, -3.8]} s={1.1} />
  <Pedestal p={[3.8, 0, -3.8]} /><Jacket p={[3.8, 5.4, -3.8]} s={1.1} distressed />
  <Person p={[0,0,-2.6]} h={3.8} look={bidder1} f={f} pose={{mood:"shock",arms:"head",sweat:0.6}} />
  {t < 33.4 ? <BTop k={bk(t, 31.5)} frame="#e5233a" lines={[{ t: "ONLY TWO", s: 104, c: "#ffd36a" }, { t: "WERE EVER MADE", s: 68, c: "#f5f7fa" }]} /> : null}
  {t >= 33.4 ? <BTop k={bk(t, 33.5)} lines={[{ t: "ZOMBIE TWIN:", s: 76, c: "#f5f7fa" }, { t: "ROCK HALL, CLEVELAND", s: 60, c: "#ffd36a" }]} /> : null}
</>);
const S8 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(36.35, 40.11)} /><Lights warm="#cfe0ff" />
  <Floor kind="tile" a="#2a2a4e" b="#222240" unit={2.6} w={58} d={48} /><Hall />
  <Box p={[0, 5.4, -7.2]} s={[9.5, 6.2, 0.5]} color="#141428" line={2} />
  <Box p={[0, 5.4, -6.9]} s={[8.6, 5.3, 0.2]} color="#7a1a5e" line={1} />
  <Person p={[-5.6,0,-3.0]} h={3.8} look={dancer} f={f} pose={{mood:"grin",arms:"point",lookX:0.5}} />
  <Person p={[5.6,0,-3.0]} h={3.8} look={bidder2} f={f} pose={{mood:"shock",arms:"chest",lookX:-0.5}} />
  {t < 38.2 ? <BTop k={bk(t, 36.45)} frame="#2a7ae5" lines={[{ t: "MTV PREMIERE", s: 84, c: "#ffd36a" }, { t: "DECEMBER 2, 1983", s: 68, c: "#f5f7fa" }]} /> : null}
  {t >= 38.2 ? <BTop k={bk(t, 38.3)} lines={[{ t: "14 MINUTES LONG", s: 80, c: "#f5f7fa" }, { t: "A MINI-MOVIE", s: 80, c: "#ff9a8a" }]} /> : null}
</>);
const S9 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(40.11, 46.34)} /><Lights warm="#ffe2b8" />
  <Floor kind="carpet" a="#4e2a5e" b="#40224e" unit={2.6} w={58} d={48} /><Hall />
  <Pedestal p={[0, 0, -3.6]} /><Jacket p={[0, 5.6, -3.6]} s={1.2} bob={Math.sin(t * 2.2) * 0.09} />
  <Person p={[-5.2,0,-2.8]} h={3.8} look={auctioneer} f={f} pose={{mood:"deadpan",arms:"point",lookX:0.6}} />
  <Person p={[5.2,0,-2.8]} h={3.8} look={bidder1} f={f} pose={{mood:"shock",arms:"head",sweat:0.6,lookX:-0.6}} />
  {t < 43.2 ? <BTop k={bk(t, 40.21)} frame="#c9a227" lines={[{ t: "COST $500,000", s: 88, c: "#ffd36a" }, { t: "IN 1983 MONEY", s: 72, c: "#f5f7fa" }]} /> : null}
  {t >= 43.2 ? <BTop k={bk(t, 43.3)} frame="#e5233a" lines={[{ t: "THEN THE PRICIEST", s: 72, c: "#f5f7fa" }, { t: "MUSIC VIDEO EVER", s: 76, c: "#ff9a8a" }]} /> : null}
</>);
const S10 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(46.34, 49.12)} /><Lights warm="#ffe2b8" />
  <Floor kind="carpet" a="#6a3a1a" b="#582e14" unit={2.6} w={58} d={48} /><Hall />
  {[-6,-3,0,3,6].map((x,i)=>(<group key={i}><Pedestal p={[x, 0, -4.4]} /><Jacket p={[x, 4.9, -4.4]} s={0.78} distressed={i % 2 === 1} /></group>))}
  <Person p={[0,0,-2.2]} h={3.8} look={auctioneer} f={f} pose={{mood:"grin",arms:"point"}} />
  <BTop k={bk(t, 46.44)} frame="#c9a227" lines={[{ t: "100+ ITEMS", s: 100, c: "#ffd36a" }, { t: "IN ONE AUCTION", s: 72, c: "#f5f7fa" }]} />
</>);
const S11 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(49.12, 55.03)} /><Lights warm="#ffe2b8" />
  <Floor kind="carpet" a="#5e1a2e" b="#4e1424" unit={2.6} w={58} d={48} /><Hall />
  <Pedestal p={[-3.8, 0, -3.8]} />
  <group position={[-3.8, 4.9, -3.8]} scale={1.7}><Box p={[0,0,0]} s={[1.5,2.0,0.6]} color="#e8e8f2" line={2} />{[-0.45,-0.15,0.15,0.45].map((x,i)=>(<Box key={i} p={[x,1.45,0]} s={[0.26,1.0,0.5]} color="#e8e8f2" line={2} />))}<Glow p={[0,0.4,-0.8]} r={1.8} color="#ffffff" o={0.35} /></group>
  <Pedestal p={[3.8, 0, -3.8]} />
  <group position={[3.8, 4.2, -3.8]} scale={1.9}><Box p={[-0.7,0,0]} s={[1.1,0.55,2.4]} color="#1c1c2e" line={2} /><Box p={[0.7,0,0]} s={[1.1,0.55,2.4]} color="#1c1c2e" line={2} /><Box p={[-0.7,0.42,0.5]} s={[1.15,0.3,0.9]} color="#f5f7fa" line={1} /><Box p={[0.7,0.42,0.5]} s={[1.15,0.3,0.9]} color="#f5f7fa" line={1} /></group>
  <Person p={[0,0,-2.4]} h={3.8} look={bidder2} f={f} pose={{mood:"shock",arms:"head",sweat:0.7}} />
  {t < 52.0 ? <BTop k={bk(t, 49.22)} frame="#e5233a" lines={[{ t: "SEQUINED GLOVE", s: 76, c: "#f5f7fa" }, { t: "$1.5 MILLION", s: 92, c: "#ffd36a" }]} /> : null}
  {t >= 52.0 ? <BTop k={bk(t, 52.1)} lines={[{ t: "EVEN THE LOAFERS:", s: 68, c: "#f5f7fa" }, { t: "NEARLY $900K", s: 88, c: "#ffd36a" }]} /> : null}
</>);
const S12 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(55.03, 61.31)} /><Lights warm="#ffe2b8" />
  <Floor kind="marble" a="#4a2a3a" b="#3c2230" unit={2.6} w={58} d={48} /><Hall />
  <Curtain p={[-8.6, 5.2, -9.8]} s={[3.4, 10.4]} color="#8c1220" />
  <Curtain p={[8.6, 5.2, -9.8]} s={[3.4, 10.4]} color="#8c1220" />
  <Pedestal p={[0, 0, -3.6]} /><Jacket p={[0, 5.6, -3.6]} s={1.3} bob={Math.sin(t * 2.4) * 0.1} />
  <SpotCone p={[0, 9.6, -3.4]} h={7.5} r={3.4} />
  <Person p={[-5.4,0,-2.8]} h={3.8} look={bidder1} f={f} pose={{mood:"shock",arms:"head",sweat:0.7,lookX:0.6}} />
  <Person p={[5.4,0,-2.8]} h={3.8} look={auctioneer} f={f} pose={{mood:"grin",arms:"point",lookX:-0.6}} />
  {t < 58.0 ? <BTop k={bk(t, 55.13)} frame="#e5233a" lines={[{ t: "THE PAYOFF:", s: 84, c: "#f5f7fa" }, { t: "SAME JACKET, 2011", s: 72, c: "#ff9a8a" }]} /> : null}
  {t >= 58.0 ? <BTop k={bk(t, 58.1)} frame="#c9a227" lines={[{ t: "2011 PRICE:", s: 76, c: "#f5f7fa" }, { t: "$1.8 MILLION", s: 100, c: "#ffd36a" }]} /> : null}
</>);
const S13 = ({ t, f }: Ctx) => {
  const brandK = bk(t, 65.15);
  return (<>
  <Cam t={t} keys={cam(61.31, 66.59)} /><Lights warm="#ffe2b8" />
  <Floor kind="carpet" a="#6a1a2e" b="#581426" unit={2.6} w={58} d={48} /><Hall />
  <Plant p={[-8.6,0,-3.6]} /><Plant p={[8.6,0,-3.6]} />
  <Pedestal p={[0, 0, -3.8]} /><Jacket p={[0, 5.5, -3.8]} s={1.2} bob={Math.sin(t * 2.4) * 0.1} />
  <Glow p={[0, 5.5, -4.8]} r={3.4} color="#ffd36a" o={0.4} />
  <Person p={[-5.2,0,-2.8]} h={3.8} look={bidder2} f={f} pose={{mood:"grin",arms:"point",lookX:0.6}} />
  <Person p={[5.2,0,-2.8]} h={3.8} look={bidder1} f={f} pose={{mood:"shock",arms:"chest",lookX:-0.6}} />
  {t < 65.05 ? <BTop k={bk(t, 61.41)} frame="#2fd46a" lines={[{ t: "15 YEARS LATER:", s: 72, c: "#f5f7fa" }, { t: "MORE THAN 7x!", s: 104, c: "#8ae8a8" }]} /> : null}
  {brandK > 0.02 ? <group position={[0, 10.1, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={130} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 7.05, 14.68, 18.6, 23.01, 26.57, 31.4, 36.35, 40.11, 46.34, 49.12, 55.03, 61.31, 66.59];
export const TdnV59: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}><Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#5e2438">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#6a2a44">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#56426e" trans="zoom">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#36445e">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#2e3a56">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#6e4636">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#4c5a6e">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#36365e">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#5e366e">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#7a4a26">{(c) => <S10 {...c} />}</Scene>
      <Scene start={CUTS[10]} end={CUTS[11]} bg="#6e2a3c">{(c) => <S11 {...c} />}</Scene>
      <Scene start={CUTS[11]} end={CUTS[12]} bg="#5e3446" trans="zoom">{(c) => <S12 {...c} />}</Scene>
      <Scene start={CUTS[12]} end={CUTS[13]} bg="#6a2438">{(c) => <S13 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,190,110,.05)" /><Captions />
    </AbsoluteFill>);
};
