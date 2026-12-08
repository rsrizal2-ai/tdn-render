// The Market Wire #56 — "6 Million Bitcoin at Risk":
// Nine giants (BlackRock, Fidelity Digital Assets, Coinbase, Strategy +5)
// pledged 7 Dec to fund/review/test post-quantum Bitcoin signatures;
// draft proposals aimed late Jan 2027. Glassnode (May) estimated ~6M BTC
// (30.2% of supply) in exposed addresses, ~$245-292B at weekend prices
// (estimate, not a loss). Twist: 15,400 BTC mined ~17 years ago began
// moving five days before the pledge, ~$714M. No known quantum computer
// can break Bitcoin today; upgrade still needs consensus.
// Verified 9 Dec 2026 (>=2 sources; see kit story.md).
// 9:16 720x1280 30fps, 1706 frames (56.85 s voice).
// CUTS = [0, 13.17, 23.49, 39.25, 49.24, 56.85].
// Closing NFA board big/centred, bull far left small (MW46 pattern).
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




/* S1 0-13.17 hook: 6M exposed, BlackRock in, 9 giants, fund/review/test */
const K1: Key[] = [{t:0,pos:[0,4.4,17.6],look:[0,4.2,-6],fov:60},{t:13.17,pos:[0,4.2,15.8],look:[0,4.2,-6],fov:57}];
const S1=({t}:Ctx)=>{const bK=seg(t,2.51,3.06,Easing.out(Easing.back(1.7)));const gK=seg(t,4.65,5.2,Easing.out(Easing.back(1.7)));const pK=seg(t,9.66,10.21,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.08],[2.65,0.08],[4.8,0.08],[9.8,0.08]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={56}/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#2e2114" line={0}/>
<Sign p={[0,17.2,-12]} s={[11.8,0.95]} text="THE MARKET WIRE — DECEMBER" bg="#101828" fg="#ffd36a" size={145} frame="#c9a227"/>
{t<4.65?<Board p={[0,11.2,-10.6]} w={16.0} bg="#2a1a08" frame="#f7931a" lines={[{t:"6 MILLION",s:165,c:"#ffb84d"},{t:"BITCOIN EXPOSED?",s:92,c:"#f5f7fa"}]}/>:null}
{bK>0.02&&t<4.65?<group position={[0,7.4,-10.5]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[15.5,1.25]} text="BLACKROCK JUST STEPPED IN" bg="#101828" fg="#ffd36a" size={215} frame="#c9a227"/></group>:null}
{gK>0.02&&t<9.66?<group position={[0,11.2,-10.6]} scale={[gK,gK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"9 GIANTS PLEDGE",s:104,c:"#8ae8ff"},{t:"BLACKROCK • FIDELITY • COINBASE",s:52,c:"#f5f7fa"}]}/></group>:null}
{gK>0.02&&t<9.66?<Sign p={[0,7.4,-10.5]} s={[15.5,1.25]} text="STRATEGY + FIVE MORE" bg="#101828" fg="#ffd36a" size={230} frame="#c9a227"/>:null}
{pK>0.02?<group position={[0,11.2,-10.6]} scale={[pK,pK,1]}><Board p={[0,0,0]} w={16.0} bg="#0d2f1a" frame="#2fd46a" lines={[{t:"FUND • REVIEW • TEST",s:82,c:"#8affc1"},{t:"POST-QUANTUM SIGNATURES",s:62,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#f7931a" o={0.12}/>
<Bull p={[-4.55,0,-3.6]} t={t} pose="point"/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 13.17-23.49 draft proposals late Jan 2027, staff, open process */
const K2: Key[] = [{t:13.17,pos:[0,4.4,17.4],look:[0,4.2,-6],fov:60},{t:23.49,pos:[0,4.2,15.6],look:[0,4.2,-6],fov:57}];
const S2=({t}:Ctx)=>{const dK=seg(t,13.17,13.72,Easing.out(Easing.back(1.7)));const jK=seg(t,15.8,16.35,Easing.out(Easing.back(1.7)));const sK=seg(t,17.38,17.93,Easing.out(Easing.back(1.7)));const oK=seg(t,21.05,21.6,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[13.3,0.08],[15.95,0.08],[18.7,0.08],[22.2,0.08]]}/><Lights warm="#cfd8ff"/>
<Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
<Sign p={[0,15.8,-11]} s={[13.5,1.2]} text="THE DEFENSE PLAN" bg="#0d2f1a" fg="#8affc1" size={240} frame="#2fd46a"/>
{dK>0.02&&t<17.38?<group position={[0,11.2,-10.6]} scale={[dK,dK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"DRAFT PROPOSALS",s:96,c:"#8ae8ff"},{t:"AIMED FOR LATE JANUARY",s:66,c:"#f5f7fa"}]}/></group>:null}
{jK>0.02&&t<17.38?<group position={[0,7.4,-10.5]} scale={[jK,jK,1]}><Sign p={[0,0,0]} s={[15.5,1.25]} text="JANUARY 2027" bg="#101828" fg="#ffd36a" size={265} frame="#c9a227"/></group>:null}
{sK>0.02&&t<21.05?<group position={[0,11.2,-10.6]} scale={[sK,sK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#c9a227" lines={[{t:"ENGINEERING +",s:96,c:"#ffd36a"},{t:"CRYPTOGRAPHY STAFF",s:76,c:"#f5f7fa"}]}/></group>:null}
{oK>0.02?<group position={[0,11.2,-10.6]} scale={[oK,oK,1]}><Board p={[0,0,0]} w={16.0} bg="#0d2f1a" frame="#2fd46a" lines={[{t:"OPEN DEVELOPMENT",s:82,c:"#8affc1"},{t:"PROCESS RESPECTED",s:88,c:"#f5f7fa"}]}/></group>:null}
<Bull p={[4.5,0,-3.4]} t={t} pose="thumb" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 23.49-39.25 payoff: why rush, 6M / 30.2%, $245-292B estimate */
const K3: Key[] = [{t:23.49,pos:[0,4.4,17.4],look:[0,4.2,-6],fov:60},{t:39.25,pos:[0,4.2,15.4],look:[0,4.2,-6],fov:57}];
const S3=({t}:Ctx)=>{const wK=seg(t,23.49,24.04,Easing.out(Easing.back(1.7)));const gK=seg(t,24.28,24.83,Easing.out(Easing.back(1.7)));const eK=seg(t,26.25,26.8,Easing.out(Easing.back(1.7)));const kK=seg(t,29.93,30.48,Easing.out(Easing.back(1.7)));const mK=seg(t,34.02,34.57,Easing.out(Easing.back(1.7)));const nK=seg(t,37.87,38.42,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[23.6,0.09],[26.4,0.1],[32.4,0.08],[36.8,0.1]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#2c1218" line={0}/>
{wK>0.02&&t<26.25?<group position={[0,11.6,-10.6]} scale={[wK,wK,1]}><Sign p={[0,0,0]} s={[14.0,1.4]} text="WHY THE RUSH?" bg="#2a0f14" fg="#ff9a8a" size={300} frame="#e5233a"/></group>:null}
{gK>0.02&&t<26.25?<Sign p={[0,7.3,-10.5]} s={[13.5,1.1]} text="GLASSNODE, IN MAY" bg="#101828" fg="#8ae8ff" size={250} frame="#38b6d9"/>:null}
{eK>0.02&&t<34.02?<group position={[0,11.2,-10.6]} scale={[eK,eK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a1a08" frame="#f7931a" lines={[{t:"~6 MILLION BTC",s:118,c:"#ffb84d"},{t:"30.2% OF SUPPLY",s:92,c:"#f5f7fa"}]}/></group>:null}
{kK>0.02&&t<32.08?<group position={[0,7.4,-10.5]} scale={[kK,kK,1]}><Sign p={[0,0,0]} s={[15.5,1.25]} text="VISIBLE PUBLIC KEYS" bg="#2a0f14" fg="#ff9a8a" size={240} frame="#e5233a"/></group>:null}
{t>=32.08&&t<34.02?<Sign p={[0,7.4,-10.5]} s={[15.5,1.25]} text="AT WEEKEND PRICES" bg="#101828" fg="#ffd36a" size={240} frame="#c9a227"/>:null}
{mK>0.02&&t<37.87?<group position={[0,11.2,-10.6]} scale={[mK,mK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"$245–292 BILLION",s:104,c:"#ff9a8a"},{t:"AT WEEKEND PRICES",s:76,c:"#f5f7fa"}]}/></group>:null}
{nK>0.02?<group position={[0,11.2,-10.6]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"AN ESTIMATE,",s:104,c:"#8ae8ff"},{t:"NOT A LOSS",s:118,c:"#ffd36a"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#e5233a" o={0.12}/>
<Bull p={[-4.5,0,-3.4]} t={t} pose="down" s={0.8}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 39.25-49.24 twist: 15,400 BTC, ~17 years dormant, ~$714M moving */
const K4: Key[] = [{t:39.25,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:49.24,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S4=({t}:Ctx)=>{const tK=seg(t,39.25,39.8,Easing.out(Easing.back(1.7)));const dK=seg(t,41.62,42.17,Easing.out(Easing.back(1.7)));const yK=seg(t,44.4,44.95,Easing.out(Easing.back(1.7)));const mK=seg(t,47.02,47.57,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[39.7,0.09],[41.8,0.1],[45.9,0.08],[47.2,0.09]]}/><Lights warm="#bcd2ff"/>
<Floor kind="tile" a="#1d2a44" b="#182338" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#26334d" line={0}/>
<Sign p={[0,15.8,-11]} s={[13.5,1.2]} text="HERE IS THE TWIST" bg="#2a1a08" fg="#ffb84d" size={250} frame="#f7931a"/>
{tK>0.02&&t<41.62?<group position={[0,11.2,-10.6]} scale={[tK,tK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#c9a227" lines={[{t:"5 DAYS BEFORE",s:118,c:"#ffd36a"},{t:"THE PLEDGE…",s:104,c:"#f5f7fa"}]}/></group>:null}
{dK>0.02&&t<47.02?<group position={[0,11.2,-10.6]} scale={[dK,dK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a1a08" frame="#f7931a" lines={[{t:"15,400 BITCOIN",s:118,c:"#ffb84d"},{t:"MINED ~17 YEARS AGO",s:72,c:"#f5f7fa"}]}/></group>:null}
{yK>0.02&&t<47.02?<group position={[0,7.4,-10.5]} scale={[yK,yK,1]}><Sign p={[0,0,0]} s={[15.5,1.25]} text="BEGAN MOVING" bg="#2a0f14" fg="#ff9a8a" size={270} frame="#e5233a"/></group>:null}
{mK>0.02?<group position={[0,11.2,-10.6]} scale={[mK,mK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"~$714 MILLION",s:118,c:"#8ae8ff"},{t:"ON THE MOVE",s:104,c:"#ffd36a"}]}/></group>:null}
<Bull p={[4.5,0,-3.4]} t={t} pose="shrug" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S5 49.24-56.85 no quantum break today, consensus, defense/deadline, NFA */
const K5: Key[] = [{t:49.24,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:56.85,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S5=({t}:Ctx)=>{const qK=seg(t,49.24,49.79,Easing.out(Easing.back(1.7)));const cK=seg(t,52.42,52.97,Easing.out(Easing.back(1.7)));const gK=seg(t,54.3,54.75,Easing.out(Easing.back(1.7)));const nK=seg(t,55.79,56.19,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K5} impacts={[[49.4,0.08],[54.45,0.08],[55.95,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{qK>0.02&&t<52.42?<group position={[0,11.2,-10.6]} scale={[qK,qK,1]}><Board p={[0,0,0]} w={16.0} bg="#0d2f1a" frame="#2fd46a" lines={[{t:"NO QUANTUM BREAK",s:86,c:"#8affc1"},{t:"KNOWN TODAY",s:118,c:"#f5f7fa"}]}/></group>:null}
{cK>0.02&&t<54.3?<group position={[0,11.2,-10.6]} scale={[cK,cK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"ANY UPGRADE STILL",s:80,c:"#8ae8ff"},{t:"NEEDS CONSENSUS",s:92,c:"#ffd36a"}]}/></group>:null}
{gK>0.02&&t<55.79?<group position={[0.8,11.2,-10.6]} scale={[gK,gK,1]}><Board p={[0,0,0]} w={14.5} bg="#2a1a08" frame="#f7931a" lines={[{t:"DEFENSE, OR",s:112,c:"#ffb84d"},{t:"DEADLINE?",s:112,c:"#ffd36a"}]}/></group>:null}
{t<55.79?<Sign p={[0.8,15.6,-11]} s={[11.0,1.2]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={235} frame="#c9a227"/>:null}
{nK>0.02?<group position={[0.3,8.8,-9.6]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={14.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,13.17,23.49,39.25,49.24,56.85];
export const MarketWireV56: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#1a1208">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1120" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#160a10" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1120" trans="zoom">{(c)=><S4 {...c}/>}</Scene>
<Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="whip">{(c)=><S5 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<13.17?"rgba(255,170,80,.07)":t<23.49?"rgba(120,190,255,.06)":t<39.25?"rgba(255,80,60,.07)":t<49.24?"rgba(120,190,255,.06)":"rgba(120,255,170,.05)"}/>
<Captions/></AbsoluteFill>);};
