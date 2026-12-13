// The Market Wire #77 — "$130 Million in Bitcoin Shorts Wiped Out"
// 24h into Sat 12 Dec 2026: total liq ~$159M, shorts $130M (~82%),
// longs ~$29M, BTC $91M, ETH ~$18M, largest single $9.5M+,
// BTC toward $48,000 +~3%, ETH +2%+. PANews/BitKan + TokenPost/Lypp,
// verified 13 Dec 2026. Saturday snapshot, not a close.
// 9:16 720x1280 30fps, 1602 frames (53.29 s).
// CUTS = [0,5.8,11.69,16.58,21.5,27.6,34.09,41.98,53.29].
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










const Coin=({x=0,z=-4.6,s=1}:{x?:number;z?:number;s?:number})=>(<group position={[x,0,z]} scale={[s,s,s]}>
<Cyl p={[0,1.9,0]} rt={1.75} rb={1.75} h={0.38} color="#c9a227" line={2} rot={[Math.PI/2,0,0]}/>
<Cyl p={[0,1.9,0.22]} rt={1.42} rb={1.42} h={0.1} color="#f2c94c" line={1} rot={[Math.PI/2,0,0]}/>
<CanvasPlane p={[0,1.9,0.34]} s={[2.2,1.1]} px={[256,128]} draw={(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle="#7a5b00";c.font="900 84px Inter, Arial";c.textAlign="center";c.textBaseline="middle";c.fillText("BTC",W/2,H/2);}}/>
<Box p={[0,0.12,0]} s={[2.6,0.24,0.9]} color="#14141f" line={1}/>
</group>);


/* S1 hook 0-5.8 */
const K1: Key[] = [{t:0,pos:[0,4.4,17.6],look:[0,4.2,-6],fov:60},{t:5.8,pos:[0,4.2,15.8],look:[0,4.2,-6],fov:57}];
const S1=({t}:Ctx)=>{const wK=seg(t,3.7,4.25,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.1],[3.0,0.09],[3.9,0.08]]}/><Lights warm="#ffd9c4"/>
<Floor kind="tile" a="#2a1114" b="#1f0d10" unit={2.4} w={60} d={56}/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#33161a" line={0}/>
<Sign p={[0,15.8,-11]} s={[13.5,1.2]} text="MARKET WIRE — SATURDAY" bg="#101828" fg="#ffd36a" size={150} frame="#c9a227"/>
{t<3.7?<Board p={[0,11.2,-10.6]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"$130 MILLION",s:150,c:"#ff9a8a"},{t:"BTC SHORTS WIPED OUT",s:76,c:"#f5f7fa"}]}/>:null}
{wK>0.02?<group position={[0,11.2,-10.6]} scale={[wK,wK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#c9a227" lines={[{t:"WHO PAID",s:130,c:"#ffd36a"},{t:"THIS TIME?",s:110,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#e5233a" o={0.12}/>
<Coin x={1.4}/><Bull p={[-4.55,0,-3.6]} t={t} pose="point"/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 total 5.8-11.69 */
const K2: Key[] = [{t:5.8,pos:[0,4.4,17.4],look:[0,4.2,-6],fov:60},{t:11.69,pos:[0,4.2,15.6],look:[0,4.2,-6],fov:57}];
const S2=({t}:Ctx)=>{const nK=seg(t,5.8,6.35,Easing.out(Easing.back(1.7)));const dK=seg(t,9.12,9.67,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[6.0,0.09],[9.3,0.09]]}/><Lights warm="#cfd8ff"/>
<Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="24H INTO SATURDAY" bg="#101828" fg="#8ae8ff" size={190} frame="#38b6d9"/>
{nK>0.02&&t<9.12?<group position={[0,11.2,-10.6]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"CRYPTO FUTURES",s:100,c:"#8ae8ff"},{t:"LIQUIDATIONS",s:96,c:"#f5f7fa"}]}/></group>:null}
{dK>0.02?<group position={[0,11.2,-10.6]} scale={[dK,dK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"$159 MILLION",s:140,c:"#ff9a8a"},{t:"TOTAL WIPED OUT",s:84,c:"#f5f7fa"}]}/></group>:null}
<Coin x={-1.4}/><Bull p={[4.5,0,-3.4]} t={t} pose="down" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 longs vs shorts 11.69-16.58 */
const K3: Key[] = [{t:11.69,pos:[0,4.4,17.4],look:[0,4.2,-6],fov:60},{t:16.58,pos:[0,4.2,15.4],look:[0,4.2,-6],fov:57}];
const S3=({t}:Ctx)=>{const aK=seg(t,11.69,12.24,Easing.out(Easing.back(1.7)));const mK=seg(t,14.06,14.61,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[11.9,0.09],[14.3,0.1]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#2e2114" line={0}/>
<Sign p={[0,15.8,-11]} s={[13.5,1.2]} text="WHO LOST WHAT" bg="#101828" fg="#ffd36a" size={200} frame="#c9a227"/>
{aK>0.02&&t<14.06?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#0d2a18" frame="#2fd46a" lines={[{t:"LONGS LOST",s:110,c:"#7dffb0"},{t:"ONLY $29M",s:120,c:"#f5f7fa"}]}/></group>:null}
{mK>0.02?<group position={[0,11.2,-10.6]} scale={[mK,mK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"SHORTS LOST",s:110,c:"#ff9a8a"},{t:"$130 MILLION",s:140,c:"#ffd36a"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#e5233a" o={0.1}/>
<Coin x={1.4}/><Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.8}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 payoff 16.58-21.5 */
const K4: Key[] = [{t:16.58,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:21.5,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S4=({t}:Ctx)=>{const pK=seg(t,16.58,17.03,Easing.out(Easing.back(1.7)));const mK=seg(t,17.49,18.04,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[16.8,0.09],[17.7,0.1]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#2e2114" line={0}/>
{pK>0.02&&t<17.49?<group position={[0,11.6,-10.6]} scale={[pK,pK,1]}><Sign p={[0,0,0]} s={[14.0,1.4]} text="HERE IS THE PAYOFF" bg="#101828" fg="#ffd36a" size={265} frame="#c9a227"/></group>:null}
{pK>0.02&&t<17.49?<Board p={[0,8.2,-10.6]} w={15.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"THE DAMAGE FLIPPED",s:72,c:"#ff9a8a"}]}/>:null}
{mK>0.02?<group position={[0,11.2,-10.6]} scale={[mK,mK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"82% OF DAMAGE",s:120,c:"#ff9a8a"},{t:"HIT THE SHORTS",s:96,c:"#ffd36a"}]}/></group>:null}
{mK>0.02?<Sign p={[0,7.4,-10.5]} s={[13.5,1.15]} text="BETTING ON ANOTHER FALL" bg="#101828" fg="#f5f7fa" size={150} frame="#e5233a"/>:null}
<Glow p={[0,11,-11]} r={7} color="#c9a227" o={0.1}/>
<Coin x={-1.4}/><Bull p={[4.5,0,-3.4]} t={t} pose="point" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S5 by coin 21.5-27.6 */
const K5: Key[] = [{t:21.5,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:27.6,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S5=({t}:Ctx)=>{const hK=seg(t,21.5,22.05,Easing.out(Easing.back(1.7)));const jK=seg(t,25.22,25.77,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K5} impacts={[[21.7,0.09],[23.7,0.09],[25.4,0.08]]}/><Lights warm="#bcd2ff"/>
<Floor kind="tile" a="#1d2a44" b="#182338" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#26334d" line={0}/>
<Sign p={[0,15.8,-11]} s={[13.5,1.2]} text="LIQUIDATIONS BY COIN" bg="#101828" fg="#8ae8ff" size={165} frame="#38b6d9"/>
{hK>0.02?<group position={[0,11.2,-10.6]} scale={[hK,hK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#c9a227" lines={[{t:"BITCOIN $91M",s:130,c:"#ffd36a"},{t:"LIQUIDATIONS ALONE",s:76,c:"#f5f7fa"}]}/></group>:null}
{jK>0.02?<group position={[0,7.4,-10.5]} scale={[jK,jK,1]}><Sign p={[0,0,0]} s={[13.5,1.15]} text="ETHER NEARLY $18M" bg="#101828" fg="#8ae8ff" size={190} frame="#38b6d9"/></group>:null}
<Coin x={1.4} s={1.15}/><Bull p={[-4.8,0,-3.2]} t={t} pose="down" s={0.75}/></>);};

/* S6 price back 27.6-34.09 */
const K6: Key[] = [{t:27.6,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:34.09,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S6=({t}:Ctx)=>{const hK=seg(t,27.6,28.15,Easing.out(Easing.back(1.7)));const vK=seg(t,31.97,32.52,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K6} impacts={[[27.8,0.08],[28.9,0.09],[32.2,0.08]]}/><Lights warm="#d8ffd8"/>
<Floor kind="tile" a="#0f2418" b="#0b1a12" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#123524" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="PRICE PUSHED BACK" bg="#0d2a18" fg="#7dffb0" size={190} frame="#2fd46a"/>
{hK>0.02?<group position={[0,11.2,-10.6]} scale={[hK,hK,1]}><Board p={[0,0,0]} w={16.0} bg="#0d2a18" frame="#2fd46a" lines={[{t:"BTC TOWARD $48,000",s:84,c:"#7dffb0"},{t:"+3% IN A DAY ▲",s:110,c:"#f5f7fa"}]}/></group>:null}
{vK>0.02?<group position={[0,7.4,-10.5]} scale={[vK,vK,1]}><Sign p={[0,0,0]} s={[13.5,1.15]} text="ETHER +2% ▲" bg="#101828" fg="#7dffb0" size={210} frame="#2fd46a"/></group>:null}
<Coin x={-1.4}/><Bull p={[4.5,0,-3.4]} t={t} pose="thumb" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S7 flip + single 34.09-41.98 */
const K7: Key[] = [{t:34.09,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:41.98,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S7=({t}:Ctx)=>{const hK=seg(t,34.09,34.64,Easing.out(Easing.back(1.7)));const sK=seg(t,36.49,37.04,Easing.out(Easing.back(1.7)));const vK=seg(t,38.31,38.86,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K7} impacts={[[34.3,0.08],[36.8,0.1],[38.5,0.09]]}/><Lights warm="#ffd9c4"/>
<Floor kind="tile" a="#2a1114" b="#1f0d10" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#33161a" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="THE SQUEEZE FLIPPED" bg="#2a0f14" fg="#ff9a8a" size={180} frame="#e5233a"/>
{hK>0.02&&t<36.49?<group position={[0,11.2,-10.6]} scale={[hK,hK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"LONGS FLUSHED",s:110,c:"#8ae8ff"},{t:"FOR WEEKS ▼",s:96,c:"#f5f7fa"}]}/></group>:null}
{sK>0.02&&t<38.31?<group position={[0,11.2,-10.6]} scale={[sK,sK,1]}><Board p={[0,0,0]} w={16.0} bg="#0d2a18" frame="#2fd46a" lines={[{t:"SQUEEZE FLIPPED",s:100,c:"#7dffb0"},{t:"SIDES ▲",s:110,c:"#ffd36a"}]}/></group>:null}
{vK>0.02?<group position={[0,11.2,-10.6]} scale={[vK,vK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"ONE LIQUIDATION",s:96,c:"#ff9a8a"},{t:"$9.5 MILLION+",s:120,c:"#ffd36a"}]}/></group>:null}
<Coin x={1.4}/><Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.8}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S8 bounce/question/NFA 41.98-53.29 */
const K8: Key[] = [{t:41.98,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:53.29,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S8=({t}:Ctx)=>{const bK=seg(t,41.98,42.53,Easing.out(Easing.back(1.7)));const qK=seg(t,47.69,48.14,Easing.out(Easing.back(1.7)));const nK=seg(t,52.0,52.4,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K8} impacts={[[42.2,0.08],[44.8,0.09],[47.9,0.08],[52.2,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{bK>0.02&&t<47.69?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#0d2a18" frame="#2fd46a" lines={[{t:"CROWDED SHORTS",s:104,c:"#7dffb0"},{t:"CAN FUEL A BOUNCE ▲",s:80,c:"#ffd36a"}]}/></group>:null}
{bK>0.02&&t<47.69?<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="WHY THE FLIP MATTERS" bg="#101828" fg="#ffd36a" size={175} frame="#c9a227"/>:null}
{qK>0.02&&t<52.0?<group position={[0.8,11.2,-10.6]} scale={[qK,qK,1]}><Board p={[0,0,0]} w={14.5} bg="#0d2a18" frame="#2fd46a" lines={[{t:"REAL REVERSAL,",s:88,c:"#7dffb0"},{t:"OR SHORTS TRAPPED?",s:80,c:"#ffd36a"}]}/></group>:null}
{(qK>0.02&&t<52.0)?<Sign p={[0.8,15.6,-11]} s={[11.0,1.2]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={235} frame="#c9a227"/>:null}
{nK>0.02?<group position={[0.3,9.4,-9.2]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={15.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,5.8,11.69,16.58,21.5,27.6,34.09,41.98,53.29];
export const MwV77: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#160a10">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1120" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#241a12" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#241a12" trans="zoom">{(c)=><S4 {...c}/>}</Scene>
<Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="flash">{(c)=><S5 {...c}/>}</Scene>
<Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1a10" trans="zoom">{(c)=><S6 {...c}/>}</Scene>
<Scene start={CUTS[6]} end={CUTS[7]} bg="#160a10" trans="flash">{(c)=><S7 {...c}/>}</Scene>
<Scene start={CUTS[7]} end={CUTS[8]} bg="#0a1120" trans="whip">{(c)=><S8 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<5.8?"rgba(255,80,60,.06)":t<11.69?"rgba(120,190,255,.06)":t<16.58?"rgba(255,200,110,.06)":t<21.5?"rgba(255,80,60,.06)":t<27.6?"rgba(120,190,255,.06)":t<34.09?"rgba(80,255,140,.06)":t<41.98?"rgba(255,80,60,.06)":"rgba(120,190,255,.05)"}/>
<Captions/></AbsoluteFill>);};
