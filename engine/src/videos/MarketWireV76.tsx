// The Market Wire #76 — "Birkenstock Crashed 23% to a Record Low"
// Thu 10 Dec close $25.01 (-23.05%), record low, IPO Oct 2023 $46;
// Q4 revenue +16% to EUR610m slightly ahead; FY27 guide 5-6% cc
// (from 15%), Americas flat after +14%, adj EPS EUR2.15-2.30 vs
// ~EUR2.45 consensus; Boston taupe clog concentration, elevated
// inventory, softer holiday; $200m buyback. AInvest + Insider
// Monkey + WallStreetNavigator, verified 12 Dec 2026.
// 9:16 720x1280 30fps, 1505 frames (50.07 s).
// CUTS = [0, 10.59, 17.42, 29.45, 35.55, 43.73, 50.07].
// Closing NFA board big/centred, bull far left small.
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









const Clog=({x=0,z=-4.6,s=1}:{x?:number;z?:number;s?:number})=>(<group position={[x,0,z]} scale={[s,s,s]}>
<Box p={[0,0.35,0]} s={[4.6,0.7,1.9]} color="#8a5a32" line={2}/>
<Box p={[-0.9,1.05,0]} s={[2.2,0.55,1.7]} color="#b8a88e" line={2}/>
<Box p={[0.6,1.05,0]} s={[1.1,0.55,1.7]} color="#a89878" line={2}/>
<Ball p={[-1.9,1.0,0.5]} r={0.28} color="#c9a227" ink={0.03}/><Ball p={[-1.9,1.0,-0.5]} r={0.28} color="#c9a227" ink={0.03}/>
</group>);

/* S1 hook */
const K1: Key[] = [{t:0,pos:[0,4.4,17.6],look:[0,4.2,-6],fov:60},{t:10.59,pos:[0,4.2,15.8],look:[0,4.2,-6],fov:57}];
const S1=({t}:Ctx)=>{const hK=seg(t,2.23,2.78,Easing.out(Easing.back(1.7)));const rK=seg(t,5.6,6.15,Easing.out(Easing.back(1.7)));const iK=seg(t,7.16,7.71,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.1],[2.4,0.09],[5.8,0.09],[7.4,0.08]]}/><Lights warm="#ffd9c4"/>
<Floor kind="tile" a="#2a1114" b="#1f0d10" unit={2.4} w={60} d={56}/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#33161a" line={0}/>
<Sign p={[0,15.8,-11]} s={[13.5,1.2]} text="THE MARKET WIRE — THURSDAY CLOSE" bg="#101828" fg="#ffd36a" size={150} frame="#c9a227"/>
{t<2.23?<Board p={[0,11.2,-10.6]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"-23%",s:180,c:"#ff9a8a"},{t:"GONE IN ONE DAY",s:84,c:"#f5f7fa"}]}/>:null}
{hK>0.02&&t<7.16?<group position={[0,11.2,-10.6]} scale={[hK,hK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"BIRKENSTOCK $25.01",s:88,c:"#ff9a8a"},{t:"THURSDAY CLOSE",s:84,c:"#f5f7fa"}]}/></group>:null}
{iK>0.02?<group position={[0,11.2,-10.6]} scale={[iK,iK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#c9a227" lines={[{t:"IPO WAS $46",s:116,c:"#ffd36a"},{t:"OCTOBER 2023",s:84,c:"#f5f7fa"}]}/></group>:null}
{rK>0.02?<group position={[0,7.4,-10.5]} scale={[rK,rK,1]}><Sign p={[0,0,0]} s={[13.5,1.25]} text="RECORD LOW ▼" bg="#101828" fg="#ff5a4c" size={210} frame="#e5233a"/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#e5233a" o={0.12}/>
<Clog x={1.2}/><Bull p={[-4.55,0,-3.6]} t={t} pose="point"/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 quarter */
const K2: Key[] = [{t:10.59,pos:[0,4.4,17.4],look:[0,4.2,-6],fov:60},{t:17.42,pos:[0,4.2,15.6],look:[0,4.2,-6],fov:57}];
const S2=({t}:Ctx)=>{const nK=seg(t,10.59,11.14,Easing.out(Easing.back(1.7)));const dK=seg(t,12.24,12.79,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[10.8,0.09],[12.5,0.09]]}/><Lights warm="#cfd8ff"/>
<Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="THE QUARTER ITSELF" bg="#101828" fg="#8ae8ff" size={190} frame="#38b6d9"/>
{nK>0.02&&t<12.24?<group position={[0,11.2,-10.6]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"NOT THE DISASTER",s:100,c:"#8ae8ff"}]}/></group>:null}
{dK>0.02?<group position={[0,11.2,-10.6]} scale={[dK,dK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#2fd46a" lines={[{t:"REVENUE +16%",s:116,c:"#7dffb0"},{t:"€610 MILLION",s:96,c:"#f5f7fa"}]}/></group>:null}
{dK>0.02?<Sign p={[0,7.4,-10.5]} s={[15.5,1.15]} text="SLIGHTLY AHEAD OF ESTIMATES" bg="#101828" fg="#ffd36a" size={150} frame="#c9a227"/>:null}
<Clog x={-1.2}/><Bull p={[4.5,0,-3.4]} t={t} pose="thumb" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 payoff guidance */
const K3: Key[] = [{t:17.42,pos:[0,4.4,17.4],look:[0,4.2,-6],fov:60},{t:29.45,pos:[0,4.2,15.4],look:[0,4.2,-6],fov:57}];
const S3=({t}:Ctx)=>{const aK=seg(t,17.42,17.97,Easing.out(Easing.back(1.7)));const mK=seg(t,20.38,20.93,Easing.out(Easing.back(1.7)));const rK=seg(t,26.44,26.99,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[17.7,0.1],[20.6,0.09],[26.7,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#2e2114" line={0}/>
{aK>0.02&&t<20.38?<group position={[0,11.6,-10.6]} scale={[aK,aK,1]}><Sign p={[0,0,0]} s={[14.0,1.4]} text="HERE IS THE PAYOFF" bg="#101828" fg="#ffd36a" size={265} frame="#c9a227"/></group>:null}
{aK>0.02&&t<20.38?<Board p={[0,8.2,-10.6]} w={15.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"FORECAST BROKE GROWTH",s:68,c:"#ff9a8a"}]}/>:null}
{mK>0.02?<group position={[0,11.2,-10.6]} scale={[mK,mK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"FY27 GROWTH 5-6%",s:100,c:"#ff9a8a"},{t:"DOWN FROM 15%",s:92,c:"#f5f7fa"}]}/></group>:null}
{rK>0.02?<group position={[0,7.3,-10.5]} scale={[rK,rK,1]}><Sign p={[0,0,0]} s={[15.0,1.1]} text="AMERICAS: FLAT (WAS +14%)" bg="#101828" fg="#ffd36a" size={160} frame="#c9a227"/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#c9a227" o={0.1}/>
<Clog x={1.2}/><Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.8}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 EPS */
const K4: Key[] = [{t:29.45,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:35.55,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S4=({t}:Ctx)=>{const hK=seg(t,29.45,30.0,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[29.7,0.09],[33.2,0.09]]}/><Lights warm="#bcd2ff"/>
<Floor kind="tile" a="#1d2a44" b="#182338" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#26334d" line={0}/>
<Sign p={[0,15.8,-11]} s={[13.5,1.2]} text="EARNINGS GUIDANCE" bg="#2a0f14" fg="#ff9a8a" size={200} frame="#e5233a"/>
{hK>0.02?<group position={[0,11.2,-10.6]} scale={[hK,hK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#e5233a" lines={[{t:"EPS €2.15-€2.30",s:100,c:"#ff9a8a"},{t:"CONSENSUS ~€2.45",s:92,c:"#f5f7fa"}]}/></group>:null}
{hK>0.02?<Sign p={[0,7.4,-10.5]} s={[13.5,1.15]} text="GUIDANCE MISSED ▼" bg="#101828" fg="#ff5a4c" size={190} frame="#e5233a"/>:null}
<Clog x={-1.2}/><Bull p={[4.5,0,-3.4]} t={t} pose="down" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S5 clogs */
const K5: Key[] = [{t:35.55,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:43.73,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S5=({t}:Ctx)=>{const hK=seg(t,35.55,36.1,Easing.out(Easing.back(1.7)));const jK=seg(t,39.25,39.8,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K5} impacts={[[35.8,0.09],[39.5,0.09],[42.5,0.08]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#2c1218" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="AMERICA'S PROBLEM" bg="#2a0f14" fg="#ff9a8a" size={210} frame="#e5233a"/>
{hK>0.02&&t<39.25?<group position={[0,11.2,-10.6]} scale={[hK,hK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"TOO CONCENTRATED",s:92,c:"#ff9a8a"},{t:"BOSTON CLOGS",s:104,c:"#f5f7fa"}]}/></group>:null}
{jK>0.02?<group position={[0,11.2,-10.6]} scale={[jK,jK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"TAUPE EVERYWHERE",s:96,c:"#ffd36a"},{t:"ELEVATED INVENTORY",s:80,c:"#ff9a8a"}]}/></group>:null}
{jK>0.02?<Sign p={[0,7.3,-10.5]} s={[15.0,1.1]} text="SOFTER HOLIDAY START" bg="#101828" fg="#ffd36a" size={180} frame="#c9a227"/>:null}
<Clog x={1.4} s={1.25}/><Clog x={-2.2} z={-3.6} s={0.9}/><Bull p={[-4.8,0,-3.2]} t={t} pose="shrug" s={0.75}/></>);};

/* S6 buyback/question/NFA */
const K6: Key[] = [{t:43.73,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:50.07,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S6=({t}:Ctx)=>{const gK=seg(t,43.73,44.18,Easing.out(Easing.back(1.7)));const qK=seg(t,46.85,47.3,Easing.out(Easing.back(1.7)));const nK=seg(t,48.84,49.24,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K6} impacts={[[43.9,0.08],[47.0,0.08],[49.0,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{gK>0.02&&t<46.85?<group position={[0.8,11.2,-10.6]} scale={[gK,gK,1]}><Board p={[0,0,0]} w={14.5} bg="#101828" frame="#38b6d9" lines={[{t:"$200M BUYBACK",s:104,c:"#8ae8ff"},{t:"DID NOT STOP FALL",s:84,c:"#ff9a8a"}]}/></group>:null}
{qK>0.02&&t<48.84?<group position={[0.8,11.2,-10.6]} scale={[qK,qK,1]}><Board p={[0,0,0]} w={14.5} bg="#2a0f14" frame="#e5233a" lines={[{t:"TOO POPULAR,",s:104,c:"#ff9a8a"},{t:"OR TOO EXPOSED?",s:92,c:"#ffd36a"}]}/></group>:null}
{(gK>0.02&&t<48.84)?<Sign p={[0.8,15.6,-11]} s={[11.0,1.2]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={235} frame="#c9a227"/>:null}
{nK>0.02?<group position={[0.3,8.8,-9.6]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={14.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,10.59,17.42,29.45,35.55,43.73,50.07];
export const MarketWireV76: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#1a0a0d">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1120" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#241a12" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1120" trans="zoom">{(c)=><S4 {...c}/>}</Scene>
<Scene start={CUTS[4]} end={CUTS[5]} bg="#160a10" trans="flash">{(c)=><S5 {...c}/>}</Scene>
<Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1120" trans="whip">{(c)=><S6 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<10.59?"rgba(255,80,60,.07)":t<17.42?"rgba(120,190,255,.06)":t<29.45?"rgba(255,200,110,.06)":t<35.55?"rgba(120,190,255,.06)":t<43.73?"rgba(255,80,60,.07)":"rgba(120,190,255,.05)"}/>
<Captions/></AbsoluteFill>);};
