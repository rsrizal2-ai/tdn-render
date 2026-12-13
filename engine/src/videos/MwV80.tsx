// The Market Wire #80 — "Tesla Lost 15% in One Week"
// Tesla Fri 11 Dec close $349.17, -14.97% in 5 sessions from $410.65,
// low $343.60; SpaceX $144.76 +~10% same week; merger talks ended,
// committees failed on valuation, Tesla committee dissolved; combined
// >$3T. Fox Business + Finnhub/Longbridge + Barron's/Fool, verified 13 Dec 2026.
// 9:16 720x1280 30fps, 1699 frames (56.52 s voice).
// CUTS = [0,5.94,13.09,18.71,25.23,34.54,39.65,46.78,56.52].
// Hook TESLA -15% frame 1, payoff middle SpaceX +~10%, NFA closer clear.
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









const Car=({x=0,z=-4.6,s=1,tilt=0}:{x?:number;z?:number;s?:number;tilt?:number})=>(<group position={[x,0,z]} scale={[s,s,s]} rotation={[0,0,tilt]}>
<Box p={[0,0.95,0]} s={[4.6,0.95,1.9]} color="#c81e2b" line={2}/>
<Box p={[-0.25,1.72,0]} s={[2.5,0.85,1.7]} color="#8f1220" line={2}/>
<Box p={[-0.25,1.74,0.88]} s={[2.2,0.62,0.06]} color="#8ae8ff" line={1}/>
<CanvasPlane p={[0.9,0.98,0.99]} s={[1.5,0.62]} px={[256,106]} draw={(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle="#f5f7fa";c.font="900 64px Inter, Arial";c.textAlign="center";c.textBaseline="middle";c.fillText("EV",W/2,H/2);}}/>
{[-1.55,1.55].map((px,i)=>(<Cyl key={i} p={[px,0.48,0.95]} rt={0.48} rb={0.48} h={0.28} color="#14141f" line={2} rot={[Math.PI/2,0,0]}/>))}
{[-1.55,1.55].map((px,i)=>(<Cyl key={'h'+i} p={[px,0.48,1.12]} rt={0.2} rb={0.2} h={0.06} color="#c9a227" line={1} rot={[Math.PI/2,0,0]}/>))}
<Ball p={[2.28,1.05,0.6]} r={0.16} color="#ffd36a" ink={0.02}/>
<Ball p={[-2.28,1.05,0.6]} r={0.14} color="#ff5a4c" ink={0.02}/>
</group>);

const Rocket=({x=0,z=-4.6,s=1,lift=0}:{x?:number;z?:number;s?:number;lift?:number})=>(<group position={[x,lift,z]} scale={[s,s,s]}>
<Cyl p={[0,2.0,0]} rt={0.72} rb={0.85} h={3.2} color="#eef2f7" line={2}/>
<Cyl p={[0,4.05,0]} rt={0.06} rb={0.72} h={1.0} color="#c81e2b" line={2}/>
<Ball p={[0,2.85,0.78]} r={0.34} color="#38b6d9" ink={0.03}/>
<Box p={[-1.0,0.75,0]} s={[0.55,1.35,0.18]} color="#c81e2b" line={2}/>
<Box p={[1.0,0.75,0]} s={[0.55,1.35,0.18]} color="#c81e2b" line={2}/>
<Cyl p={[0,0.05,0]} rt={0.42} rb={0.08} h={0.85} color="#ff9a3c" line={1}/>
<CanvasPlane p={[0,1.75,0.9]} s={[1.35,0.55]} px={[256,104]} draw={(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle="#101828";c.font="900 58px Inter, Arial";c.textAlign="center";c.textBaseline="middle";c.fillText("SX",W/2,H/2);}}/>
</group>);

/* S1 hook 0-5.94 */
const K1: Key[] = [{t:0,pos:[0,4.4,17.6],look:[0,4.2,-6],fov:60},{t:5.94,pos:[0,4.2,15.8],look:[0,4.2,-6],fov:57}];
const S1=({t}:Ctx)=>{const mK=seg(t,2.89,3.44,Easing.out(Easing.back(1.7)));const dK=seg(t,5.17,5.62,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.1],[3.05,0.09],[5.3,0.1]]}/><Lights warm="#ffd9c4"/>
<Floor kind="tile" a="#2a1114" b="#1f0d10" unit={2.4} w={60} d={56}/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#33161a" line={0}/>
<Sign p={[0,15.8,-11]} s={[13.5,1.2]} text="MARKET WIRE — FRI CLOSE" bg="#101828" fg="#ffd36a" size={150} frame="#c9a227"/>
{t<2.89?<Board p={[0,11.2,-10.6]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"TESLA -15%",s:168,c:"#ff5a4c"},{t:"IN ONE WEEK ▼",s:88,c:"#f5f7fa"}]}/>:null}
{mK>0.02&&t<5.17?<group position={[0,11.2,-10.6]} scale={[mK,mK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"SPACEX MERGER",s:104,c:"#8ae8ff"},{t:"INVESTORS BET ON IT",s:76,c:"#f5f7fa"}]}/></group>:null}
{dK>0.02?<group position={[0,11.2,-10.6]} scale={[dK,dK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"JUST DIED",s:140,c:"#ff5a4c"},{t:"TALKS ENDED ✕",s:84,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#e5233a" o={0.12}/>
<Car x={1.5} tilt={-0.04}/><Bull p={[-4.55,0,-3.6]} t={t} pose="down"/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 close 5.94-13.09 */
const K2: Key[] = [{t:5.94,pos:[0,4.4,17.4],look:[0,4.2,-6],fov:60},{t:13.09,pos:[0,4.2,15.6],look:[0,4.2,-6],fov:57}];
const S2=({t}:Ctx)=>{const nK=seg(t,5.94,6.49,Easing.out(Easing.back(1.7)));const dK=seg(t,9.52,10.07,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[6.2,0.09],[9.8,0.09]]}/><Lights warm="#cfd8ff"/>
<Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="FRIDAY'S CLOSE" bg="#101828" fg="#8ae8ff" size={210} frame="#38b6d9"/>
{nK>0.02&&t<9.52?<group position={[0,11.2,-10.6]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#e5233a" lines={[{t:"CLOSED $349.17",s:100,c:"#ff9a8a"},{t:"TESLA (TSLA)",s:84,c:"#f5f7fa"}]}/></group>:null}
{dK>0.02?<group position={[0,11.2,-10.6]} scale={[dK,dK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"FROM $410.65",s:112,c:"#ff5a4c"},{t:"A WEEK EARLIER ▼",s:80,c:"#f5f7fa"}]}/></group>:null}
<Car x={-1.5} tilt={-0.06}/><Bull p={[4.5,0,-3.4]} t={t} pose="point" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 drop/bounce 13.09-18.71 */
const K3: Key[] = [{t:13.09,pos:[0,4.4,17.4],look:[0,4.2,-6],fov:60},{t:18.71,pos:[0,4.2,15.4],look:[0,4.2,-6],fov:57}];
const S3=({t}:Ctx)=>{const aK=seg(t,13.09,13.64,Easing.out(Easing.back(1.7)));const bK=seg(t,16.86,17.41,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[13.3,0.1],[17.05,0.08]]}/><Lights warm="#ffd9c4"/>
<Floor kind="tile" a="#2a1114" b="#1f0d10" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#33161a" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="FIVE SESSIONS" bg="#2a0f14" fg="#ff9a8a" size={220} frame="#e5233a"/>
{aK>0.02&&t<16.86?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"-14.97%",s:160,c:"#ff5a4c"},{t:"IN FIVE SESSIONS ▼",s:80,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#c9a227" lines={[{t:"SMALL FRIDAY",s:104,c:"#ffd36a"},{t:"BOUNCE +0.37%",s:96,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#e5233a" o={0.1}/>
<Car x={1.5} tilt={0.03}/><Bull p={[-4.5,0,-3.4]} t={t} pose="shrug" s={0.8}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 payoff twist 18.71-25.23 */
const K4: Key[] = [{t:18.71,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:25.23,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S4=({t}:Ctx)=>{const hK=seg(t,18.71,19.26,Easing.out(Easing.back(1.7)));const pK=seg(t,20.46,21.01,Easing.out(Easing.back(1.7)));const cK=seg(t,22.34,22.89,Easing.out(Easing.back(1.7)));const lift=seg(t,20.46,24.5)*0.9;return(<>
<Cam t={t} keys={K4} impacts={[[18.9,0.09],[20.65,0.1],[22.55,0.09]]}/><Lights warm="#d8ffd8"/>
<Floor kind="tile" a="#0f2418" b="#0b1a12" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#123524" line={0}/>
{hK>0.02&&t<20.46?<group position={[0,11.6,-10.6]} scale={[hK,hK,1]}><Sign p={[0,0,0]} s={[14.0,1.4]} text="HERE IS THE TWIST" bg="#101828" fg="#ffd36a" size={245} frame="#c9a227"/></group>:null}
{hK>0.02&&t<20.46?<Board p={[0,8.2,-10.6]} w={15.0} bg="#0d2a18" frame="#2fd46a" lines={[{t:"SPACEX, SAME WEEK",s:80,c:"#7dffb0"}]}/>:null}
{pK>0.02&&t<22.34?<group position={[0,11.2,-10.6]} scale={[pK,pK,1]}><Board p={[0,0,0]} w={16.0} bg="#0d2a18" frame="#2fd46a" lines={[{t:"SPACEX +~10%",s:124,c:"#7dffb0"},{t:"WHILE TESLA FELL ▲",s:80,c:"#f5f7fa"}]}/></group>:null}
{cK>0.02?<group position={[0,11.2,-10.6]} scale={[cK,cK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#2fd46a" lines={[{t:"CLOSED $144.76",s:100,c:"#7dffb0"},{t:"SPACEX ▲",s:92,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#2fd46a" o={0.12}/>
<Rocket x={1.6} lift={lift}/><Bull p={[-4.6,0,-3.4]} t={t} pose="thumb" s={0.8}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S5 talks ended 25.23-34.54 */
const K5: Key[] = [{t:25.23,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:34.54,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S5=({t}:Ctx)=>{const hK=seg(t,25.23,25.78,Easing.out(Easing.back(1.7)));const eK=seg(t,27.94,28.49,Easing.out(Easing.back(1.7)));const vK=seg(t,31.83,32.38,Easing.out(Easing.back(1.7)));const dK=seg(t,32.98,33.53,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K5} impacts={[[25.45,0.08],[28.15,0.09],[32.0,0.08],[33.2,0.09]]}/><Lights warm="#bcd2ff"/>
<Floor kind="tile" a="#1d2a44" b="#182338" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#26334d" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="MONDAY'S FILING" bg="#101828" fg="#8ae8ff" size={200} frame="#38b6d9"/>
{hK>0.02&&t<27.94?<group position={[0,11.2,-10.6]} scale={[hK,hK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"TESLA TOLD",s:112,c:"#8ae8ff"},{t:"REGULATORS",s:100,c:"#f5f7fa"}]}/></group>:null}
{eK>0.02&&t<31.83?<group position={[0,11.2,-10.6]} scale={[eK,eK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"MERGER TALKS",s:104,c:"#ff9a8a"},{t:"ENDED ✕",s:104,c:"#f5f7fa"}]}/></group>:null}
{vK>0.02&&t<32.98?<group position={[0,11.2,-10.6]} scale={[vK,vK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#c9a227" lines={[{t:"NO AGREEMENT ON",s:88,c:"#ffd36a"},{t:"VALUATION",s:116,c:"#f5f7fa"}]}/></group>:null}
{dK>0.02?<group position={[0,11.2,-10.6]} scale={[dK,dK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#e5233a" lines={[{t:"COMMITTEE",s:116,c:"#ff9a8a"},{t:"DISSOLVED",s:112,c:"#f5f7fa"}]}/></group>:null}
<Car x={-2.2} s={0.85}/><Rocket x={2.6} s={0.8}/><Bull p={[5.0,0,-3.2]} t={t} pose="shrug" s={0.72}/></>);};

/* S6 $3T 34.54-39.65 */
const K6: Key[] = [{t:34.54,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:39.65,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S6=({t}:Ctx)=>{const hK=seg(t,34.54,35.09,Easing.out(Easing.back(1.7)));const mK=seg(t,36.04,36.59,Easing.out(Easing.back(1.7)));const lK=seg(t,37.67,38.22,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K6} impacts={[[34.75,0.08],[36.25,0.1],[37.9,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#2e2114" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="WHAT WAS AT STAKE" bg="#101828" fg="#ffd36a" size={195} frame="#c9a227"/>
{hK>0.02&&t<36.04?<group position={[0,11.2,-10.6]} scale={[hK,hK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#c9a227" lines={[{t:"COMBINED COMPANY",s:88,c:"#ffd36a"},{t:"COULD HAVE TOPPED",s:80,c:"#f5f7fa"}]}/></group>:null}
{mK>0.02&&t<37.67?<group position={[0,11.2,-10.6]} scale={[mK,mK,1]}><Board p={[0,0,0]} w={16.0} bg="#241a12" frame="#c9a227" lines={[{t:"$3 TRILLION+",s:140,c:"#ffd36a"},{t:"COMBINED VALUE",s:84,c:"#f5f7fa"}]}/></group>:null}
{lK>0.02?<group position={[0,11.2,-10.6]} scale={[lK,lK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#c9a227" lines={[{t:"LARGEST MERGER",s:100,c:"#ffd36a"},{t:"EVER ATTEMPTED",s:92,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#c9a227" o={0.12}/>
<Car x={-1.6} s={0.9}/><Rocket x={2.8} s={0.85}/><Bull p={[-5.0,0,-3.2]} t={t} pose="point" s={0.72}/></>);};

/* S7 Monday wipe/low 39.65-46.78 */
const K7: Key[] = [{t:39.65,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:46.78,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S7=({t}:Ctx)=>{const hK=seg(t,39.65,40.2,Easing.out(Easing.back(1.7)));const lK=seg(t,42.73,43.28,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K7} impacts={[[39.85,0.1],[42.95,0.09]]}/><Lights warm="#ffd9c4"/>
<Floor kind="tile" a="#2a1114" b="#1f0d10" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#33161a" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="THE DAMAGE" bg="#2a0f14" fg="#ff9a8a" size={240} frame="#e5233a"/>
{hK>0.02&&t<42.73?<group position={[0,11.2,-10.6]} scale={[hK,hK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"MONDAY ALONE",s:104,c:"#ff9a8a"},{t:"MORE THAN -10% ▼",s:96,c:"#ff5a4c"}]}/></group>:null}
{lK>0.02?<group position={[0,11.2,-10.6]} scale={[lK,lK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#e5233a" lines={[{t:"FRIDAY LOW $343.60",s:84,c:"#ff9a8a"},{t:"INTRADAY ▼",s:92,c:"#f5f7fa"}]}/></group>:null}
<Car x={1.5} tilt={-0.08}/><Bull p={[-4.5,0,-3.4]} t={t} pose="down" s={0.8}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S8 alone/NFA 46.78-56.52 */
const K8: Key[] = [{t:46.78,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:56.52,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S8=({t}:Ctx)=>{const qK=seg(t,46.78,47.23,Easing.out(Easing.back(1.7)));const aK=seg(t,49.62,50.17,Easing.out(Easing.back(1.7)));const nK=seg(t,55.14,55.54,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K8} impacts={[[47.0,0.08],[49.85,0.09],[55.3,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{qK>0.02&&t<49.62?<group position={[0.8,11.2,-10.6]} scale={[qK,qK,1]}><Board p={[0,0,0]} w={14.5} bg="#101828" frame="#38b6d9" lines={[{t:"NO PLAN TO",s:96,c:"#8ae8ff"},{t:"REOPEN TALKS",s:96,c:"#f5f7fa"}]}/></group>:null}
{aK>0.02&&t<55.14?<group position={[0.8,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.5} bg="#2a0f14" frame="#e5233a" lines={[{t:"TESLA STANDS ALONE",s:76,c:"#ff9a8a"},{t:"NO SPACEX LIFELINE",s:76,c:"#ffd36a"}]}/></group>:null}
{(qK>0.02&&t<55.14)?<Sign p={[0.8,15.6,-11]} s={[11.0,1.2]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={235} frame="#c9a227"/>:null}
{nK>0.02?<group position={[0.3,9.4,-9.2]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={15.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
{t<55.14?<Car x={1.6} s={0.9}/>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,5.94,13.09,18.71,25.23,34.54,39.65,46.78,56.52];
export const MwV80: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#160a10">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1120" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#160a10" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1a10" trans="zoom">{(c)=><S4 {...c}/>}</Scene>
<Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="flash">{(c)=><S5 {...c}/>}</Scene>
<Scene start={CUTS[5]} end={CUTS[6]} bg="#241a12" trans="zoom">{(c)=><S6 {...c}/>}</Scene>
<Scene start={CUTS[6]} end={CUTS[7]} bg="#160a10" trans="flash">{(c)=><S7 {...c}/>}</Scene>
<Scene start={CUTS[7]} end={CUTS[8]} bg="#0a1120" trans="whip">{(c)=><S8 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<5.94?"rgba(255,80,60,.06)":t<13.09?"rgba(120,190,255,.06)":t<18.71?"rgba(255,80,60,.06)":t<25.23?"rgba(80,255,140,.06)":t<34.54?"rgba(120,190,255,.06)":t<39.65?"rgba(255,200,110,.06)":t<46.78?"rgba(255,80,60,.06)":"rgba(120,190,255,.05)"}/>
<Captions/></AbsoluteFill>);};
