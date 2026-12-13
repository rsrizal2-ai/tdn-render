// The Market Wire #79 — "Dell Crashed 15% in Two Days"
// Dell Fri 11 Dec close $300.80 -8.85%, Thu -6.79%, ~-15% two sessions;
// Nscale WV pause financing >$69B/8GW resume early 2027 expected;
// Dell investor/supplier + ~$2.54B lease TX/NC; Nvidia retain-ownership;
// backlog $132.3B. Stocks Down Under + Reuters/Tech in Asia + Barron's.
// 9:16 720x1280 30fps, 1701 frames (56.62 s).
// CUTS = [0,7.2,17.71,24.37,36.52,43.27,50.0,56.62].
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










const Server=({x=0,z=-4.6,s=1}:{x?:number;z?:number;s?:number})=>(<group position={[x,0,z]} scale={[s,s,s]}>
<Box p={[0,1.7,0]} s={[2.2,3.4,0.9]} color="#141c2e" line={2}/>
{[0.55,1.25,1.95,2.65].map((py,i)=>(<group key={i}><Box p={[0,py,0.5]} s={[1.85,0.52,0.1]} color="#1d2a44" line={1}/><Ball p={[-0.72,py,0.58]} r={0.09} color={i%2?"#ff5a4c":"#38b6d9"} ink={0.01}/><Ball p={[-0.42,py,0.58]} r={0.09} color="#2fd46a" ink={0.01}/><Box p={[0.35,py,0.57]} s={[0.85,0.12,0.05]} color="#8ae8ff" line={0}/></group>))}
<CanvasPlane p={[0,3.15,0.52]} s={[1.8,0.42]} px={[320,76]} draw={(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle="#f5f7fa";c.font="900 54px Inter, Arial";c.textAlign="center";c.textBaseline="middle";c.fillText("DELL AI",W/2,H/2);}}/>
</group>);


/* S1 hook 0-7.2 */
const K1: Key[] = [{t:0,pos:[0,4.4,17.6],look:[0,4.2,-6],fov:60},{t:7.2,pos:[0,4.2,15.8],look:[0,4.2,-6],fov:57}];
const S1=({t}:Ctx)=>{const hK=seg(t,2.65,3.2,Easing.out(Easing.back(1.7)));const rK=seg(t,3.43,3.98,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.1],[2.8,0.09],[6.7,0.09]]}/><Lights warm="#ffd9c4"/>
<Floor kind="tile" a="#2a1114" b="#1f0d10" unit={2.4} w={60} d={56}/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#33161a" line={0}/>
<Sign p={[0,15.8,-11]} s={[13.5,1.2]} text="MARKET WIRE — FRI CLOSE" bg="#101828" fg="#ffd36a" size={150} frame="#c9a227"/>
{t<2.65?<Board p={[0,11.2,-10.6]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"DELL -15%",s:168,c:"#ff9a8a"},{t:"IN 2 DAYS ▼",s:92,c:"#f5f7fa"}]}/>:null}
{hK>0.02&&t<3.43?<group position={[0,11.2,-10.6]} scale={[hK,hK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"THE REASON?",s:110,c:"#ffd36a"}]}/></group>:null}
{rK>0.02?<group position={[0,11.2,-10.6]} scale={[rK,rK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"$69B AI DATA CENTER",s:80,c:"#8ae8ff"},{t:"JUST FROZE",s:96,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#e5233a" o={0.12}/>
<Server x={1.4}/><Bull p={[-4.55,0,-3.6]} t={t} pose="down"/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 close/two sessions 7.2-17.71 */
const K2: Key[] = [{t:7.2,pos:[0,4.4,17.4],look:[0,4.2,-6],fov:60},{t:17.71,pos:[0,4.2,15.6],look:[0,4.2,-6],fov:57}];
const S2=({t}:Ctx)=>{const nK=seg(t,7.2,7.75,Easing.out(Easing.back(1.7)));const dK=seg(t,10.15,10.7,Easing.out(Easing.back(1.7)));const uK=seg(t,12.39,12.94,Easing.out(Easing.back(1.7)));const gK=seg(t,15.08,15.63,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[7.4,0.09],[10.3,0.09],[15.2,0.1]]}/><Lights warm="#ffd9c4"/>
<Floor kind="tile" a="#2a1114" b="#1f0d10" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#33161a" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="DELL (DELL) — FRIDAY" bg="#101828" fg="#ff9a8a" size={180} frame="#e5233a"/>
{nK>0.02&&t<10.15?<group position={[0,11.2,-10.6]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#e5233a" lines={[{t:"CLOSED $300.80",s:100,c:"#ff9a8a"},{t:"FRIDAY CLOSE",s:80,c:"#f5f7fa"}]}/></group>:null}
{dK>0.02&&t<15.08?<group position={[0,11.2,-10.6]} scale={[dK,dK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"-8.85% FRIDAY",s:104,c:"#ff9a8a"},{t:"DOWN HARD ▼",s:84,c:"#f5f7fa"}]}/></group>:null}
{uK>0.02&&t<15.08?<group position={[0,7.4,-10.5]} scale={[uK,uK,1]}><Sign p={[0,0,0]} s={[13.5,1.25]} text="-6.79% THURSDAY ▼" bg="#101828" fg="#ff9a8a" size={170} frame="#e5233a"/></group>:null}
{gK>0.02?<group position={[0,11.2,-10.6]} scale={[gK,gK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"15% GONE",s:128,c:"#ff9a8a"},{t:"IN TWO SESSIONS",s:84,c:"#f5f7fa"}]}/></group>:null}
<Server x={-1.4}/><Bull p={[4.5,0,-3.4]} t={t} pose="down" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 trigger 17.71-24.37 */
const K3: Key[] = [{t:17.71,pos:[0,4.4,17.4],look:[0,4.2,-6],fov:60},{t:24.37,pos:[0,4.2,15.4],look:[0,4.2,-6],fov:57}];
const S3=({t}:Ctx)=>{const aK=seg(t,17.79,18.34,Easing.out(Easing.back(1.7)));const pK=seg(t,19.78,20.33,Easing.out(Easing.back(1.7)));const mK=seg(t,22.51,23.06,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[18.0,0.09],[19.9,0.1],[22.7,0.09]]}/><Lights warm="#cfd8ff"/>
<Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="THE TRIGGER" bg="#101828" fg="#ffd36a" size={220} frame="#c9a227"/>
{aK>0.02&&t<19.78?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"NVIDIA-BACKED",s:96,c:"#8ae8ff"},{t:"NSCALE",s:110,c:"#f5f7fa"}]}/></group>:null}
{pK>0.02?<group position={[0,11.2,-10.6]} scale={[pK,pK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"PAUSED: WEST VIRGINIA",s:72,c:"#8ae8ff"},{t:"CONSTRUCTION HALTED",s:76,c:"#f5f7fa"}]}/></group>:null}
{mK>0.02?<group position={[0,7.4,-10.5]} scale={[mK,mK,1]}><Sign p={[0,0,0]} s={[13.5,1.25]} text="HUNTING FULL FINANCING" bg="#101828" fg="#ffd36a" size={150} frame="#c9a227"/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#38b6d9" o={0.1}/>
<Server x={1.4}/><Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.8}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 payoff middle 24.37-36.52 (invested/supplier/$2.54B ~26.8-30.9) */
const K4: Key[] = [{t:24.37,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:36.52,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S4=({t}:Ctx)=>{const hK=seg(t,24.37,24.92,Easing.out(Easing.back(1.7)));const iK=seg(t,26.77,27.32,Easing.out(Easing.back(1.7)));const dK=seg(t,30.89,31.44,Easing.out(Easing.back(1.7)));const xK=seg(t,34.88,35.43,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[24.6,0.09],[27.0,0.1],[31.1,0.1]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#2e2114" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="DELL IS IN DEEP" bg="#101828" fg="#ffd36a" size={200} frame="#c9a227"/>
{hK>0.02&&t<26.77?<group position={[0,11.2,-10.6]} scale={[hK,hK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#c9a227" lines={[{t:"NOT JUST WATCHING",s:84,c:"#ffd36a"},{t:"FROM THE SIDELINES",s:76,c:"#f5f7fa"}]}/></group>:null}
{iK>0.02&&t<30.89?<group position={[0,11.2,-10.6]} scale={[iK,iK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"INVESTED IN NSCALE",s:80,c:"#8ae8ff"},{t:"+ SUPPLIES SERVERS",s:80,c:"#f5f7fa"}]}/></group>:null}
{dK>0.02?<group position={[0,11.2,-10.6]} scale={[dK,dK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"$2.54B LEASE",s:116,c:"#ff9a8a"},{t:"COMMITMENTS",s:84,c:"#f5f7fa"}]}/></group>:null}
{xK>0.02?<group position={[0,7.4,-10.5]} scale={[xK,xK,1]}><Sign p={[0,0,0]} s={[13.5,1.15]} text="TEXAS + NORTH CAROLINA" bg="#101828" fg="#ffd36a" size={150} frame="#c9a227"/></group>:null}
<Server x={-1.4} s={1.1}/><Bull p={[4.5,0,-3.4]} t={t} pose="point" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S5 resume/deny 36.52-43.27 */
const K5: Key[] = [{t:36.52,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:43.27,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S5=({t}:Ctx)=>{const hK=seg(t,37.44,37.99,Easing.out(Easing.back(1.7)));const jK=seg(t,40.13,40.68,Easing.out(Easing.back(1.7)));const nK=seg(t,41.64,42.19,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K5} impacts={[[37.6,0.09],[40.3,0.09],[41.8,0.08]]}/><Lights warm="#cfd8ff"/>
<Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="NSCALE SAYS" bg="#101828" fg="#8ae8ff" size={220} frame="#38b6d9"/>
{hK>0.02&&t<41.64?<group position={[0,11.2,-10.6]} scale={[hK,hK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#2fd46a" lines={[{t:"WORK RESUMES",s:104,c:"#7dffb0"},{t:"ONCE FINANCING CLOSES",s:72,c:"#f5f7fa"}]}/></group>:null}
{jK>0.02&&t<41.64?<group position={[0,7.4,-10.5]} scale={[jK,jK,1]}><Sign p={[0,0,0]} s={[13.5,1.15]} text="EXPECTED EARLY 2027" bg="#101828" fg="#7dffb0" size={170} frame="#2fd46a"/></group>:null}
{nK>0.02?<group position={[0,11.2,-10.6]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#c9a227" lines={[{t:"DENIES SELLING",s:104,c:"#ffd36a"},{t:"THE SITE",s:96,c:"#f5f7fa"}]}/></group>:null}
<Server x={1.4}/><Bull p={[-4.8,0,-3.2]} t={t} pose="shrug" s={0.75}/></>);};

/* S6 Nvidia ownership squeeze 43.27-50.0 */
const K6: Key[] = [{t:43.27,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:50.0,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S6=({t}:Ctx)=>{const hK=seg(t,44.55,45.1,Easing.out(Easing.back(1.7)));const sK=seg(t,48.07,48.62,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K6} impacts={[[44.7,0.09],[48.2,0.1]]}/><Lights warm="#d8ffd8"/>
<Floor kind="tile" a="#0f2418" b="#0b1a12" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#123524" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="BUT NVIDIA PLANS" bg="#0d2a18" fg="#7dffb0" size={200} frame="#2fd46a"/>
{hK>0.02&&t<48.07?<group position={[0,11.2,-10.6]} scale={[hK,hK,1]}><Board p={[0,0,0]} w={16.0} bg="#0d2a18" frame="#2fd46a" lines={[{t:"NVIDIA KEEPS OWNERSHIP",s:68,c:"#7dffb0"},{t:"OF AI SYSTEMS",s:92,c:"#f5f7fa"}]}/></group>:null}
{sK>0.02?<group position={[0,11.2,-10.6]} scale={[sK,sK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"SQUEEZING SERVER MAKERS",s:64,c:"#ff9a8a"},{t:"LIKE DELL ▼",s:96,c:"#f5f7fa"}]}/></group>:null}
<Server x={-1.4}/><Bull p={[4.5,0,-3.4]} t={t} pose="down" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S7 backlog/NFA 50.0-56.62 */
const K7: Key[] = [{t:50.0,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:56.62,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S7=({t}:Ctx)=>{const qK=seg(t,50.19,50.64,Easing.out(Easing.back(1.7)));const nK=seg(t,55.41,55.81,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K7} impacts={[[50.4,0.08],[55.5,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{qK>0.02&&t<55.41?<group position={[0.8,11.2,-10.6]} scale={[qK,qK,1]}><Board p={[0,0,0]} w={14.5} bg="#101828" frame="#38b6d9" lines={[{t:"RECORD $132B AI BACKLOG",s:64,c:"#8ae8ff"},{t:"COULD NOT STOP SELLOFF",s:64,c:"#ff9a8a"}]}/></group>:null}
{(qK>0.02&&t<55.41)?<Sign p={[0.8,15.6,-11]} s={[11.0,1.2]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={235} frame="#c9a227"/>:null}
{nK>0.02?<group position={[0.3,9.4,-9.2]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={15.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,7.2,17.71,24.37,36.52,43.27,50.0,56.62];
export const MwV79: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#160a10">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#160a10" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#0a1120" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#241a12" trans="zoom">{(c)=><S4 {...c}/>}</Scene>
<Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="flash">{(c)=><S5 {...c}/>}</Scene>
<Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1a10" trans="zoom">{(c)=><S6 {...c}/>}</Scene>
<Scene start={CUTS[6]} end={CUTS[7]} bg="#0a1120" trans="whip">{(c)=><S7 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<7.2?"rgba(255,80,60,.06)":t<17.71?"rgba(255,80,60,.06)":t<24.37?"rgba(120,190,255,.06)":t<36.52?"rgba(255,200,110,.06)":t<43.27?"rgba(120,190,255,.06)":t<50.0?"rgba(80,255,140,.06)":"rgba(120,190,255,.05)"}/>
<Captions/></AbsoluteFill>);};
