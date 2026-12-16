// The Market Wire #95 - "Apple Commits $8.5 Billion to Micron"
// $8.5B memory for Apple 5G modems, Virginia, 2028 beyond 2030; Micron >$1B expansion.
// Wed 16 Dec close recheck: MU +7.9% $801.79, AAPL -0.3% $326.57 (IBD/Fool/Finnhub).
// Earnings Thursday after close not yet happened - no result claimed. Bull host, NFA board big uncovered.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

/* ---------- scene wrapper (same pattern as MarketWireV16) ---------- */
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

/* ---------- shared boards (same pattern as MarketWireV16) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
/* a scoreboard tile: label, big value, coloured % pill */
const Tile: React.FC<{ p: V3; w?: number; label: string; value: string; pct: string; up: boolean; dim?: boolean }> = ({ p, w = 4.35, label, value, pct, up, dim }) => (
  <CanvasPlane p={p} s={[w, w * 0.78]} px={[560, 437]} frame={up ? "#2fd46a" : "#e5233a"} draw={(c, W, H) => {
    c.fillStyle = dim ? "#0b1220" : "#101828"; c.fillRect(0, 0, W, H);
    c.textAlign = "center"; c.textBaseline = "middle";
    c.fillStyle = dim ? "#5a7292" : "#8ae8ff"; c.font = "900 54px Inter, Arial"; c.fillText(label, W / 2, 58);
    c.fillStyle = dim ? "#7d8ea8" : "#f5f7fa"; let fs = 96; c.font = `900 ${fs}px Inter, Arial`;
    while (c.measureText(value).width > W - 40 && fs > 30) { fs -= 6; c.font = `900 ${fs}px Inter, Arial`; }
    c.fillText(value, W / 2, 168);
    const col = up ? "#2fd46a" : "#ff5a4c";
    c.fillStyle = col; const pw = 300, ph = 92, px = (W - pw) / 2, py = 268;
    c.beginPath(); c.roundRect(px, py, pw, ph, 40); c.fill();
    c.fillStyle = "#0b0d1a"; let pfs = 62; c.font = `900 ${pfs}px Inter, Arial`;
    while (c.measureText((up ? "▲ " : "▼ ") + pct).width > pw - 24 && pfs > 26) { pfs -= 4; c.font = `900 ${pfs}px Inter, Arial`; }
    c.fillText((up ? "▲ " : "▼ ") + pct, W / 2, py + ph / 2 + 4);
    c.fillStyle = dim ? "#5a7292" : col; c.font = "900 44px Inter, Arial"; c.fillText(up ? "▲" : "▼", W / 2, H - 34);
  }} />
);

/* ---------- the host: cartoon bull in a suit, from the channel avatar ---------- */
type BullPose = "point" | "down" | "shrug" | "thumb";
const Bull: React.FC<{ p: V3; t: number; pose?: BullPose; flip?: boolean; headTilt?: number; s?: number }> = ({ p, t, pose = "point", flip, headTilt = 0, s = 0.82 }) => {
  const bob = Math.sin(t * 2.1) * 0.045;
  const armRz: Record<BullPose, [number, number]> = {
    point: [-1.5, 0.14], down: [0.14, 0.14], shrug: [-2.25, 2.25], thumb: [-0.55, 0.14],
  };
  const [rzR, rzL] = armRz[pose];
  return (
    <group position={[p[0], p[1] + bob, p[2]]} scale={[s * (flip ? -1 : 1), s, s]}>
      {/* shoes + trousers */}
      <Box p={[-0.42, 0.12, 0.08]} s={[0.52, 0.24, 0.98]} color="#14141f" line={2} />
      <Box p={[0.42, 0.12, 0.08]} s={[0.52, 0.24, 0.98]} color="#14141f" line={2} />
      <Box p={[-0.42, 0.82, 0]} s={[0.54, 1.25, 0.62]} color="#23232e" line={2} />
      <Box p={[0.42, 0.82, 0]} s={[0.54, 1.25, 0.62]} color="#23232e" line={2} />
      {/* suit torso, shirt, gold tie */}
      <Box p={[0, 2.15, 0]} s={[1.95, 1.75, 1.02]} color="#1d2a44" line={3} />
      <Box p={[0, 2.18, 0.53]} s={[0.82, 1.5, 0.06]} color="#f5f7fa" line={1} />
      <Box p={[0, 2.2, 0.6]} s={[0.27, 1.15, 0.05]} color="#c9a227" line={1} />
      {/* gold SF chest emblem */}
      <CanvasPlane p={[0.63, 2.52, 0.56]} s={[0.54, 0.54]} px={[128, 128]} draw={(c, W, H) => {
        c.clearRect(0, 0, W, H); c.fillStyle = "#c9a227"; c.beginPath(); c.arc(W / 2, H / 2, 58, 0, 7); c.fill();
        c.fillStyle = "#14141f"; c.font = "900 52px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("SF", W / 2, H / 2 + 3);
      }} />
      {/* arms */}
      <group position={[1.08, 2.78, 0]} rotation={[0, 0, rzR]}>
        <Box p={[0, -0.58, 0]} s={[0.44, 1.3, 0.52]} color="#1d2a44" line={2} />
        <Ball p={[0, -1.32, 0]} r={0.22} color="#8a5a32" ink={0.03} />
        {pose === "thumb" ? <Box p={[0.05, -1.62, 0.05]} s={[0.16, 0.42, 0.16]} color="#8a5a32" line={1} /> : null}
      </group>
      <group position={[-1.08, 2.78, 0]} rotation={[0, 0, rzL]}>
        <Box p={[0, -0.58, 0]} s={[0.44, 1.3, 0.52]} color="#1d2a44" line={2} />
        <Ball p={[0, -1.32, 0]} r={0.22} color="#8a5a32" ink={0.03} />
      </group>
      {/* neck + head */}
      <Cyl p={[0, 3.12, 0]} rt={0.3} h={0.34} color="#7a4e2a" line={1} />
      <group position={[0, 3.92, 0]} rotation={[0, 0, headTilt]}>
        <Ball p={[0, 0, 0]} r={0.92} color="#8a5a32" s={[1.12, 0.98, 0.95]} ink={0.05} />
        {/* horns + ears */}
        <Cyl p={[-1.02, 0.44, -0.05]} rt={0.09} rb={0.17} h={0.95} color="#e9e4d8" line={2} rot={[0, 0, 0.85]} />
        <Cyl p={[1.02, 0.44, -0.05]} rt={0.09} rb={0.17} h={0.95} color="#e9e4d8" line={2} rot={[0, 0, -0.85]} />
        <Ball p={[-1.08, -0.02, 0]} r={0.3} color="#7a4e2a" s={[1, 0.55, 0.8]} ink={0.03} />
        <Ball p={[1.08, -0.02, 0]} r={0.3} color="#7a4e2a" s={[1, 0.55, 0.8]} ink={0.03} />
        {/* snout + nostrils */}
        <Ball p={[0, -0.34, 0.6]} r={0.5} color="#d9b98c" s={[1.25, 0.72, 0.8]} ink={0.04} />
        <Ball p={[-0.22, -0.3, 1.0]} r={0.07} color="#3a2415" ink={0.01} />
        <Ball p={[0.22, -0.3, 1.0]} r={0.07} color="#3a2415" ink={0.01} />
        {/* sunglasses */}
        <Box p={[-0.42, 0.14, 0.8]} s={[0.74, 0.42, 0.1]} color="#0b0d1a" line={2} />
        <Box p={[0.42, 0.14, 0.8]} s={[0.74, 0.42, 0.1]} color="#0b0d1a" line={2} />
        <Box p={[0, 0.14, 0.8]} s={[0.22, 0.09, 0.1]} color="#0b0d1a" line={1} />
      </group>
    </group>
  );
};









/* share-certificate stack prop */
const Shares=({x=1.4,z=-4.6,s=1}:{x?:number;z?:number;s?:number})=>(<group position={[x,0,z]} scale={[s,s,s]}>
{[0,1,2,3,4].map((i)=>(<Box key={i} p={[(i%2?0.12:-0.12),0.28+i*0.34,0]} s={[3.6,0.3,2.0]} color={i%2?"#e9e4d8":"#c9a227"} line={2}/>))}
<Box p={[0,2.75,-0.2]} s={[3.2,1.9,0.14]} color="#f5f7fa" line={2} rot={[-0.12,0,0.06]}/>
<CanvasPlane p={[0,2.75,0.02]} s={[2.9,1.5]} px={[384,200]} draw={(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle="#101828";c.textAlign="center";c.textBaseline="middle";c.font="900 92px Inter, Arial";c.fillText("MU",W/2,H/2-34);c.fillStyle="#168a42";c.font="900 54px Inter, Arial";c.fillText("+7.9%",W/2,H/2+52);}}/>
</group>);






/* S1 hook 0-6.22 */
const K1: Key[] = [{t:0,pos:[0,4.4,17.6],look:[0,4.2,-6],fov:60},{t:6.22,pos:[0,4.2,15.8],look:[0,4.2,-6],fov:57}];
const S1=({t}:Ctx)=>{const aK=seg(t,2.11,2.56,Easing.out(Easing.back(1.7)));const bK=seg(t,4.68,5.13,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.1],[2.3,0.09],[4.9,0.1]]}/><Lights warm="#ffd9c4"/>
<Floor kind="tile" a="#2a1114" b="#1f0d10" unit={2.4} w={60} d={56}/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#33161a" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="MARKET WIRE — APPLE" bg="#101828" fg="#ffd36a" size={170} frame="#c9a227"/>
{t<2.11?<Board p={[0,11.2,-10.6]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"$8.5 BILLION",s:132,c:"#ff5a4c"},{t:"APPLE TO MICRON",s:96,c:"#ffd36a"}]}/>:null}
{aK>0.02&&t<4.68?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#0f2a1a" frame="#2fd46a" lines={[{t:"APPLE COMMITS",s:108,c:"#2fd46a"},{t:"$8.5 BILLION",s:118,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"MEMORY CHIPS",s:112,c:"#8ae8ff"},{t:"VIRGINIA",s:112,c:"#ffd36a"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#e5233a" o={0.12}/>
<Shares x={1.4}/><Bull p={[-4.55,0,-3.6]} t={t} pose="point" headTilt={0.1}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 modems 6.22-13.73 */
const K2: Key[] = [{t:6.22,pos:[0,4.4,17.4],look:[0,4.2,-6],fov:60},{t:13.73,pos:[0,4.2,15.6],look:[0,4.2,-6],fov:57}];
const S2=({t}:Ctx)=>{const aK=seg(t,6.22,6.67,Easing.out(Easing.back(1.7)));const bK=seg(t,9.48,9.93,Easing.out(Easing.back(1.7)));const cK=seg(t,11.90,12.35,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[6.4,0.09],[9.7,0.09],[12.1,0.1]]}/><Lights warm="#cfd8ff"/>
<Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="APPLE'S OWN CHIPS" bg="#101828" fg="#8ae8ff" size={180} frame="#38b6d9"/>
{aK>0.02&&t<9.48?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"APPLE'S OWN",s:112,c:"#8ae8ff"},{t:"5G MODEMS",s:122,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02&&t<11.90?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#0f2a1a" frame="#2fd46a" lines={[{t:"2028",s:150,c:"#2fd46a"},{t:"PRODUCTION STARTS",s:80,c:"#f5f7fa"}]}/></group>:null}
{cK>0.02?<group position={[0,11.2,-10.6]} scale={[cK,cK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#c9a227" lines={[{t:"BEYOND 2030",s:118,c:"#ffd36a"},{t:"LONG LOCK-IN",s:92,c:"#f5f7fa"}]}/></group>:null}
<Shares x={-1.4}/><Bull p={[4.5,0,-3.4]} t={t} pose="point" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 twist payoff 13.73-20.81 */
const K3: Key[] = [{t:13.73,pos:[0,4.4,17.4],look:[0,4.2,-6],fov:60},{t:20.81,pos:[0,4.2,15.4],look:[0,4.2,-6],fov:57}];
const S3=({t}:Ctx)=>{const aK=seg(t,13.73,14.18,Easing.out(Easing.back(1.7)));const bK=seg(t,14.78,15.23,Easing.out(Easing.back(1.7)));const cK=seg(t,17.77,18.22,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[13.9,0.1],[15.0,0.1],[18.0,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#2e2114" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="THE TWIST" bg="#101828" fg="#ffd36a" size={250} frame="#c9a227"/>
{aK>0.02&&t<14.78?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#c9a227" lines={[{t:"SAME DEAL.",s:118,c:"#ffd36a"},{t:"OPPOSITE MOVES",s:92,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02&&t<17.77?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#0f2a1a" frame="#2fd46a" lines={[{t:"MICRON +7.9%",s:118,c:"#2fd46a"},{t:"WEDNESDAY CLOSE",s:84,c:"#f5f7fa"}]}/></group>:null}
{cK>0.02?<group position={[0,11.2,-10.6]} scale={[cK,cK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"APPLE -0.3%",s:122,c:"#ff5a4c"},{t:"WEDNESDAY CLOSE",s:84,c:"#ffd36a"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#c9a227" o={0.1}/>
<Shares x={1.4} s={1.15}/><Bull p={[-4.5,0,-3.4]} t={t} pose="shrug" s={0.8}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 expansion + earnings 20.81-29.41 */
const K4: Key[] = [{t:20.81,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:29.41,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S4=({t}:Ctx)=>{const aK=seg(t,20.81,21.26,Easing.out(Easing.back(1.7)));const bK=seg(t,24.90,25.35,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[21.0,0.08],[25.1,0.1]]}/><Lights warm="#bcd2ff"/>
<Floor kind="tile" a="#1d2a44" b="#182338" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#26334d" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="ONE DAY BEFORE" bg="#101828" fg="#8ae8ff" size={200} frame="#38b6d9"/>
{aK>0.02&&t<24.90?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#0f2a1a" frame="#2fd46a" lines={[{t:"$1 BILLION+",s:122,c:"#2fd46a"},{t:"PLANT EXPANSION",s:88,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"EARNINGS THURSDAY",s:88,c:"#ff9a8a"},{t:"AFTER THE CLOSE",s:96,c:"#ffd36a"}]}/></group>:null}
<Shares x={1.4}/><Bull p={[-4.8,0,-3.2]} t={t} pose="thumb" s={0.75}/></>);};

/* S5 question/NFA 29.41-33.80 */
const K5: Key[] = [{t:29.41,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:33.80,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S5=({t}:Ctx)=>{const qK=seg(t,29.41,29.86,Easing.out(Easing.back(1.7)));const nK=seg(t,32.29,32.69,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K5} impacts={[[29.6,0.08],[32.5,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{qK>0.02&&t<32.29?<group position={[0.8,11.2,-10.6]} scale={[qK,qK,1]}><Board p={[0,0,0]} w={14.5} bg="#2a0f14" frame="#e5233a" lines={[{t:"SMART LOCK-IN,",s:92,c:"#2fd46a"},{t:"OR PEAK PRICES?",s:92,c:"#ff5a4c"}]}/></group>:null}
{(qK>0.02&&t<32.29)?<Sign p={[0.8,15.6,-11]} s={[11.0,1.2]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={235} frame="#c9a227"/>:null}
{nK>0.02?<group position={[0.3,9.4,-9.2]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={15.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,6.22,13.73,20.81,29.41,33.80];
export const MwV95: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#160a10">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1120" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#241a12" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1120" trans="zoom">{(c)=><S4 {...c}/>}</Scene>
<Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="whip">{(c)=><S5 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<6.22?"rgba(255,80,60,.06)":t<13.73?"rgba(120,190,255,.06)":t<20.81?"rgba(255,200,110,.06)":t<29.41?"rgba(120,190,255,.06)":"rgba(255,200,110,.05)"}/>
<Captions/></AbsoluteFill>);};
