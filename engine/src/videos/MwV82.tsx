// The Market Wire #82 — "Nikkei Plunged 2,249 Points"
// Nikkei 225 Fri 11 Dec 2026 close 57,564.61 -2,249.43 pts -3.76%,
// Topix -2.96%, Kospi -5.36%, Taiex -5.3%, Hang Seng -0.88%,
// Shanghai -0.65%. Trigger: AI funding fears, Nscale halt, Fed hikes.
// BusinessNews Malaysia (AP/Xinhua) + MoneySavings.ca, verified 13 Dec 2026.
// 9:16 720x1280 30fps, 1497 frames (49.81 s).
// CUTS = [0,6.19,16.52,22.49,37.13,45.6,49.81]. Payoff middle S4.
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









const Chip=({x=0,z=-4.6,s=1}:{x?:number;z?:number;s?:number})=>(<group position={[x,0,z]} scale={[s,s,s]}>
<Box p={[0,1.15,0]} s={[3.4,2.3,0.45]} color="#123524" line={2}/>
<Box p={[0,1.15,0.28]} s={[1.9,1.3,0.12]} color="#2fd46a" line={2}/>
<CanvasPlane p={[0,1.15,0.42]} s={[1.7,0.8]} px={[256,120]} draw={(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle="#0b0d1a";c.font="900 72px Inter, Arial";c.textAlign="center";c.textBaseline="middle";c.fillText("AI",W/2,H/2);}}/>
{[-1.2,-0.4,0.4,1.2].map((px,i)=>(<Box key={i} p={[px,0.18,0]} s={[0.28,0.5,0.3]} color="#c9a227" line={1}/>))}
{[-1.2,-0.4,0.4,1.2].map((px,i)=>(<Box key={'t'+i} p={[px,2.42,0]} s={[0.28,0.35,0.3]} color="#c9a227" line={1}/>))}
</group>);


/* falling red bars prop */
const Bars=({x=1.4,z=-4.6}:{x?:number;z?:number})=>(<group position={[x,0,z]}>
{[3.4,2.9,2.35,1.8,1.25].map((h,i)=>(<Box key={i} p={[-1.6+i*0.8,h/2,0]} s={[0.62,h,0.5]} color={i>2?"#e5233a":"#ff5a4c"} line={2}/>))}
<Box p={[0,3.75,0.1]} s={[4.6,0.22,0.22]} color="#ffd36a" line={1} rot={[0,0,-0.42]}/>
</group>);

/* S1 hook 0-6.19: -2,249 frame 1 */
const K1: Key[] = [{t:0,pos:[0,4.4,17.6],look:[0,4.2,-6],fov:60},{t:6.19,pos:[0,4.2,15.8],look:[0,4.2,-6],fov:57}];
const S1=({t}:Ctx)=>{const rK=seg(t,4.33,4.88,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.1],[4.5,0.09]]}/><Lights warm="#ffd9c4"/>
<Floor kind="tile" a="#2a1114" b="#1f0d10" unit={2.4} w={60} d={56}/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#33161a" line={0}/>
<Sign p={[0,15.8,-11]} s={[13.5,1.2]} text="MARKET WIRE — ASIA CLOSE" bg="#101828" fg="#ffd36a" size={150} frame="#c9a227"/>
{t<4.33?<Board p={[0,11.2,-10.6]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"-2,249",s:190,c:"#ff5a4c"},{t:"POINTS ▼ NIKKEI",s:84,c:"#f5f7fa"}]}/>:null}
{rK>0.02?<group position={[0,11.2,-10.6]} scale={[rK,rK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"SELLING DID NOT",s:96,c:"#ff9a8a"},{t:"STOP THERE ▼",s:96,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#e5233a" o={0.12}/>
<Bars x={1.4}/><Bull p={[-4.55,0,-3.6]} t={t} pose="down" headTilt={0.12}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 close/Topix 6.19-16.52 */
const K2: Key[] = [{t:6.19,pos:[0,4.4,17.4],look:[0,4.2,-6],fov:60},{t:16.52,pos:[0,4.2,15.6],look:[0,4.2,-6],fov:57}];
const S2=({t}:Ctx)=>{const nK=seg(t,6.19,6.74,Easing.out(Easing.back(1.7)));const dK=seg(t,9.28,9.83,Easing.out(Easing.back(1.7)));const uK=seg(t,14.01,14.56,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[6.4,0.09],[9.5,0.09],[14.2,0.09]]}/><Lights warm="#cfd8ff"/>
<Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="FRIDAY, DECEMBER 11" bg="#101828" fg="#8ae8ff" size={190} frame="#38b6d9"/>
{nK>0.02&&t<9.28?<group position={[0,11.2,-10.6]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"NIKKEI 225",s:116,c:"#8ae8ff"},{t:"FRIDAY CLOSE",s:84,c:"#f5f7fa"}]}/></group>:null}
{dK>0.02&&t<14.01?<group position={[0,11.2,-10.6]} scale={[dK,dK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"CLOSED 57,564",s:104,c:"#ff9a8a"},{t:"-3.76% ▼",s:104,c:"#ff5a4c"}]}/></group>:null}
{uK>0.02?<group position={[0,11.2,-10.6]} scale={[uK,uK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"TOPIX -2.96%",s:104,c:"#ff5a4c"},{t:"BROADER MARKET ▼",s:76,c:"#f5f7fa"}]}/></group>:null}
<Bars x={-1.4}/><Bull p={[4.5,0,-3.4]} t={t} pose="point" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 Kospi/Taiex 16.52-22.49 */
const K3: Key[] = [{t:16.52,pos:[0,4.4,17.4],look:[0,4.2,-6],fov:60},{t:22.49,pos:[0,4.2,15.4],look:[0,4.2,-6],fov:57}];
const S3=({t}:Ctx)=>{const aK=seg(t,16.52,17.07,Easing.out(Easing.back(1.7)));const mK=seg(t,19.66,20.21,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[16.7,0.1],[19.9,0.09]]}/><Lights warm="#ffd9c4"/>
<Floor kind="tile" a="#2a1114" b="#1f0d10" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#33161a" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="ASIA ROUT DEEPENS" bg="#2a0f14" fg="#ff9a8a" size={200} frame="#e5233a"/>
{aK>0.02&&t<19.66?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"KOSPI -5.36%",s:104,c:"#ff5a4c"},{t:"SOUTH KOREA CRASHED ▼",s:68,c:"#f5f7fa"}]}/></group>:null}
{mK>0.02?<group position={[0,11.2,-10.6]} scale={[mK,mK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"TAIEX -5.3%",s:116,c:"#ff5a4c"},{t:"TAIWAN SLID ▼",s:84,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#e5233a" o={0.1}/>
<Bars x={1.4}/><Bull p={[-4.5,0,-3.4]} t={t} pose="down" s={0.8} headTilt={0.12}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 payoff/trigger 22.49-37.13 (payoff middle) */
const K4: Key[] = [{t:22.49,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:37.13,pos:[0,4.2,15.4],look:[0,4.3,-6],fov:57}];
const S4=({t}:Ctx)=>{const qK=seg(t,22.49,23.04,Easing.out(Easing.back(1.7)));const pK=seg(t,24.55,25.1,Easing.out(Easing.back(1.7)));const nK=seg(t,28.33,28.88,Easing.out(Easing.back(1.7)));const fK=seg(t,32.4,32.95,Easing.out(Easing.back(1.7)));const hK=seg(t,35.62,36.17,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[22.7,0.09],[24.8,0.1],[28.6,0.09],[35.8,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#2e2114" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="THE TRIGGER" bg="#101828" fg="#ffd36a" size={230} frame="#c9a227"/>
{qK>0.02&&t<24.55?<group position={[0,11.2,-10.6]} scale={[qK,qK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#c9a227" lines={[{t:"WHAT TRIGGERED",s:96,c:"#ffd36a"},{t:"THE ROUT?",s:104,c:"#f5f7fa"}]}/></group>:null}
{pK>0.02&&t<28.33?<group position={[0,11.2,-10.6]} scale={[pK,pK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"AI BUILD-OUT",s:104,c:"#ff9a8a"},{t:"EASY MONEY GONE?",s:84,c:"#ffd36a"}]}/></group>:null}
{nK>0.02&&t<35.62?<group position={[0,11.2,-10.6]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"NSCALE HALTED",s:104,c:"#8ae8ff"},{t:"US DATA CENTRE",s:84,c:"#f5f7fa"}]}/></group>:null}
{fK>0.02&&t<35.62?<group position={[0,7.4,-10.5]} scale={[fK,fK,1]}><Sign p={[0,0,0]} s={[13.5,1.15]} text="FINANCING DIFFICULTIES" bg="#2a0f14" fg="#ff9a8a" size={170} frame="#e5233a"/></group>:null}
{hK>0.02?<group position={[0,11.2,-10.6]} scale={[hK,hK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#c9a227" lines={[{t:"FED RATE HIKES",s:96,c:"#ffd36a"},{t:"INVESTORS BRACED",s:84,c:"#f5f7fa"}]}/></group>:null}
<Chip x={-1.4}/><Bull p={[4.5,0,-3.4]} t={t} pose="shrug" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S5 HK/Shanghai + chips 37.13-45.6 */
const K5: Key[] = [{t:37.13,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:45.6,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S5=({t}:Ctx)=>{const hK=seg(t,37.13,37.68,Easing.out(Easing.back(1.7)));const aK=seg(t,41.09,41.64,Easing.out(Easing.back(1.7)));const cK=seg(t,43.94,44.49,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K5} impacts={[[37.3,0.08],[41.3,0.09],[44.1,0.1]]}/><Lights warm="#bcd2ff"/>
<Floor kind="tile" a="#1d2a44" b="#182338" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#26334d" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="CHIPS TOOK THE HIT" bg="#2a0f14" fg="#ff9a8a" size={190} frame="#e5233a"/>
{hK>0.02&&t<41.09?<group position={[0,11.2,-10.6]} scale={[hK,hK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"HONG KONG + SHANGHAI",s:72,c:"#8ae8ff"},{t:"DOWN <1% EACH ▼",s:96,c:"#f5f7fa"}]}/></group>:null}
{aK>0.02&&t<43.94?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#c9a227" lines={[{t:"ASIA CAUGHT UP",s:96,c:"#ffd36a"},{t:"WALL STREET SELLOFF",s:76,c:"#f5f7fa"}]}/></group>:null}
{cK>0.02?<group position={[0,11.2,-10.6]} scale={[cK,cK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"CHIP STOCKS",s:104,c:"#ff9a8a"},{t:"HARDEST HIT ▼",s:96,c:"#ff5a4c"}]}/></group>:null}
<Chip x={1.4} s={1.15}/><Bull p={[-4.8,0,-3.2]} t={t} pose="down" s={0.75} headTilt={0.12}/></>);};

/* S6 question/NFA 45.6-49.81 */
const K6: Key[] = [{t:45.6,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:49.81,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S6=({t}:Ctx)=>{const qK=seg(t,45.6,46.05,Easing.out(Easing.back(1.7)));const nK=seg(t,48.54,48.94,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K6} impacts={[[45.8,0.08],[48.7,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{qK>0.02&&t<48.54?<group position={[0.8,11.2,-10.6]} scale={[qK,qK,1]}><Board p={[0,0,0]} w={14.5} bg="#2a0f14" frame="#e5233a" lines={[{t:"PANIC, OR FIRST",s:84,c:"#ff9a8a"},{t:"CRACK IN AI BOOM?",s:84,c:"#ffd36a"}]}/></group>:null}
{(qK>0.02&&t<48.54)?<Sign p={[0.8,15.6,-11]} s={[11.0,1.2]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={235} frame="#c9a227"/>:null}
{nK>0.02?<group position={[0.3,9.4,-9.2]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={15.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,6.19,16.52,22.49,37.13,45.6,49.81];
export const MwV82: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#160a10">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1120" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#160a10" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#241a12" trans="zoom">{(c)=><S4 {...c}/>}</Scene>
<Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="flash">{(c)=><S5 {...c}/>}</Scene>
<Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1120" trans="whip">{(c)=><S6 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<16.52?"rgba(255,80,60,.06)":t<22.49?"rgba(255,80,60,.07)":t<37.13?"rgba(255,200,110,.06)":t<45.6?"rgba(120,190,255,.06)":"rgba(255,200,110,.05)"}/>
<Captions/></AbsoluteFill>);};
