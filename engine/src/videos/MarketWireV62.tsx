// The Market Wire #62 — "$15 Trillion Opens to Crypto":
// US Department of Labor final rule Tue 8 Dec 2026: legal safe harbor for
// 401(k) fiduciaries adding crypto/other alternative assets after documented
// review; >90M savers, 401(k) $10.8T end-Jun 2026 inside $15T defined-
// contribution plans; effective 65 days after Federal Register publication;
// employers NOT required to offer crypto. Follows Trump Aug 2025 EO.
// Verified 10 Dec 2026 (Cointelegraph, Bitcoin.com, WealthManagement/WSJ
// via scout + re-check). 9:16 720x1280 30fps, 1795 frames (59.76 s).
// CUTS = [0, 6.43, 16.33, 22.6, 30.83, 42.91, 52.07, 59.76].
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





/* S1 0-6.43 hook: $15 trillion opens to crypto, 90M+ savers at the door */
const K1: Key[] = [{t:0,pos:[0,4.4,17.6],look:[0,4.2,-6],fov:60},{t:6.43,pos:[0,4.2,15.8],look:[0,4.2,-6],fov:57}];
const S1=({t}:Ctx)=>{const hK=seg(t,1.99,2.54,Easing.out(Easing.back(1.7)));const mK=seg(t,3.27,3.82,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.08],[2.2,0.08],[5.9,0.08]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#12241a" b="#0d1a13" unit={2.4} w={60} d={56}/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#17301f" line={0}/>
<Sign p={[0,17.2,-12]} s={[11.8,0.95]} text="THE MARKET WIRE — DECEMBER" bg="#101828" fg="#ffd36a" size={145} frame="#c9a227"/>
<Board p={[0,11.2,-10.6]} w={16.0} bg="#0d2a1a" frame="#2fd46a" lines={[{t:"$15 TRILLION",s:150,c:"#7dffb0"},{t:"OPENS TO CRYPTO",s:96,c:"#f5f7fa"}]}/>
{hK>0.02&&t<3.27?<group position={[0,7.4,-10.5]} scale={[hK,hK,1]}><Sign p={[0,0,0]} s={[15.5,1.25]} text="JUST OPENED" bg="#101828" fg="#8ae8ff" size={240} frame="#38b6d9"/></group>:null}
{mK>0.02?<group position={[0,7.4,-10.5]} scale={[mK,mK,1]}><Sign p={[0,0,0]} s={[15.5,1.25]} text="90 MILLION+ SAVERS AT THE DOOR" bg="#101828" fg="#ffd36a" size={150} frame="#c9a227"/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#2fd46a" o={0.12}/>
<Bull p={[-4.55,0,-3.6]} t={t} pose="point"/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 6.43-16.33 DOL final rule, safe harbor for 401(k) managers */
const K2: Key[] = [{t:6.43,pos:[0,4.4,17.4],look:[0,4.2,-6],fov:60},{t:16.33,pos:[0,4.2,15.6],look:[0,4.2,-6],fov:57}];
const S2=({t}:Ctx)=>{const nK=seg(t,6.43,6.98,Easing.out(Easing.back(1.7)));const dK=seg(t,9.45,10.0,Easing.out(Easing.back(1.7)));const cK=seg(t,12.83,13.38,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[6.6,0.09],[9.7,0.08],[13.1,0.09]]}/><Lights warm="#cfd8ff"/>
<Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
<Sign p={[0,15.8,-11]} s={[13.5,1.2]} text="TUESDAY FINAL RULE" bg="#0d2a1a" fg="#7dffb0" size={215} frame="#2fd46a"/>
{nK>0.02&&t<9.45?<group position={[0,11.2,-10.6]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"US DEPARTMENT",s:92,c:"#8ae8ff"},{t:"OF LABOR",s:92,c:"#f5f7fa"}]}/></group>:null}
{dK>0.02&&t<12.83?<group position={[0,11.2,-10.6]} scale={[dK,dK,1]}><Board p={[0,0,0]} w={16.0} bg="#0d2a1a" frame="#2fd46a" lines={[{t:"401(k) MANAGERS",s:92,c:"#ffd36a"},{t:"LEGAL SAFE HARBOR",s:84,c:"#7dffb0"}]}/></group>:null}
{cK>0.02?<group position={[0,11.2,-10.6]} scale={[cK,cK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#c9a227" lines={[{t:"ADD CRYPTO +",s:96,c:"#f5f7fa"},{t:"ALTERNATIVE ASSETS",s:76,c:"#ffd36a"}]}/></group>:null}
{cK>0.02?<Sign p={[0,7.3,-10.5]} s={[13.5,1.1]} text="AFTER DOCUMENTED REVIEW" bg="#101828" fg="#8ae8ff" size={175} frame="#38b6d9"/>:null}
<Bull p={[4.5,0,-3.4]} t={t} pose="point" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 16.33-22.6 follows Trump Aug 2025 democratize-access order */
const K3: Key[] = [{t:16.33,pos:[0,4.4,17.4],look:[0,4.2,-6],fov:60},{t:22.6,pos:[0,4.2,15.4],look:[0,4.2,-6],fov:57}];
const S3=({t}:Ctx)=>{const wK=seg(t,16.33,16.88,Easing.out(Easing.back(1.7)));const aK=seg(t,19.35,19.9,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[16.6,0.09],[19.6,0.1]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#2e2114" line={0}/>
{wK>0.02?<group position={[0,11.2,-10.6]} scale={[wK,wK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#c9a227" lines={[{t:"TRUMP ORDER",s:104,c:"#ffd36a"},{t:"AUGUST 2025",s:92,c:"#f5f7fa"}]}/></group>:null}
{aK>0.02?<Sign p={[0,7.3,-10.5]} s={[14.5,1.1]} text="DEMOCRATIZE ACCESS" bg="#0d2a1a" fg="#7dffb0" size={215} frame="#2fd46a"/>:null}
<Glow p={[0,11,-11]} r={7} color="#c9a227" o={0.1}/>
<Bull p={[-4.5,0,-3.4]} t={t} pose="thumb" s={0.8}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 22.6-30.83 payoff: no employer forced, no auto coins, employers choose */
const K4: Key[] = [{t:22.6,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:30.83,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S4=({t}:Ctx)=>{const hK=seg(t,22.6,23.15,Easing.out(Easing.back(1.7)));const iK=seg(t,24.02,24.57,Easing.out(Easing.back(1.7)));const jK=seg(t,29.18,29.73,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[22.9,0.09],[24.3,0.1],[29.5,0.08]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#12241a" b="#0d1a13" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#17301f" line={0}/>
{hK>0.02&&t<24.02?<group position={[0,11.6,-10.6]} scale={[hK,hK,1]}><Sign p={[0,0,0]} s={[14.0,1.4]} text="HERE IS THE PAYOFF" bg="#101828" fg="#ffd36a" size={265} frame="#c9a227"/></group>:null}
{iK>0.02?<group position={[0,11.2,-10.6]} scale={[iK,iK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"NO EMPLOYER FORCED",s:76,c:"#ff9a8a"},{t:"NO AUTOMATIC COINS",s:76,c:"#f5f7fa"}]}/></group>:null}
{jK>0.02?<Sign p={[0,7.3,-10.5]} s={[14.5,1.1]} text="EMPLOYERS STILL CHOOSE THE MENU" bg="#101828" fg="#8ae8ff" size={150} frame="#38b6d9"/>:null}
<Bull p={[4.5,0,-3.4]} t={t} pose="shrug" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S5 30.83-42.91 legal excuse weaker; $10.8T 401(k) inside $15T pool */
const K5: Key[] = [{t:30.83,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:42.91,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S5=({t}:Ctx)=>{const hK=seg(t,30.83,31.38,Easing.out(Easing.back(1.7)));const jK=seg(t,34.95,35.5,Easing.out(Easing.back(1.7)));const kK=seg(t,39.67,40.22,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K5} impacts={[[31.1,0.09],[35.2,0.08],[39.9,0.09]]}/><Lights warm="#bcd2ff"/>
<Floor kind="tile" a="#1d2a44" b="#182338" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#26334d" line={0}/>
{hK>0.02&&t<34.95?<group position={[0,11.2,-10.6]} scale={[hK,hK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"LEGAL EXCUSE",s:96,c:"#8ae8ff"},{t:"MUCH WEAKER",s:96,c:"#ffd36a"}]}/></group>:null}
{jK>0.02&&t<39.67?<group position={[0,10.9,-10.6]} scale={[jK,jK,1]}><Tile p={[0,0,0]} w={7.4} label="401(k) PLANS" value="$10.8T" pct="END OF JUNE" up={true}/></group>:null}
{kK>0.02?<group position={[0,11.2,-10.6]} scale={[kK,kK,1]}><Board p={[0,0,0]} w={16.0} bg="#0d2a1a" frame="#2fd46a" lines={[{t:"INSIDE $15 TRILLION",s:84,c:"#7dffb0"},{t:"DEFINED-CONTRIBUTION",s:68,c:"#f5f7fa"}]}/></group>:null}
<Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.8}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S6 42.91-52.07 effective 65 days after Federal Register; six factors */
const K6: Key[] = [{t:42.91,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:52.07,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S6=({t}:Ctx)=>{const hK=seg(t,42.91,43.46,Easing.out(Easing.back(1.7)));const jK=seg(t,46.69,47.24,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K6} impacts={[[43.2,0.09],[47.0,0.08]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#2e2114" line={0}/>
{hK>0.02&&t<46.69?<group position={[0,11.2,-10.6]} scale={[hK,hK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#c9a227" lines={[{t:"65 DAYS",s:140,c:"#ffd36a"},{t:"AFTER FEDERAL REGISTER",s:62,c:"#f5f7fa"}]}/></group>:null}
{jK>0.02?<Sign p={[0,15.8,-11]} s={[13.5,1.2]} text="FIDUCIARIES MUST WEIGH" bg="#101828" fg="#8ae8ff" size={185} frame="#38b6d9"/>:null}
{jK>0.02?<group position={[0,11.2,-10.6]} scale={[jK,jK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"PERFORMANCE • FEES",s:68,c:"#f5f7fa"},{t:"LIQUIDITY • VALUATION",s:68,c:"#8ae8ff"},{t:"BENCHMARKS • COMPLEXITY",s:60,c:"#ffd36a"}]}/></group>:null}
<Bull p={[4.5,0,-3.4]} t={t} pose="down" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S7 52.07-59.76 critics vs supporters, door or floodgates, NFA closer */
const K7: Key[] = [{t:52.07,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:59.76,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S7=({t}:Ctx)=>{const gK=seg(t,52.07,52.52,Easing.out(Easing.back(1.7)));const sK=seg(t,54.26,54.71,Easing.out(Easing.back(1.7)));const dK=seg(t,56.65,57.1,Easing.out(Easing.back(1.7)));const nK=seg(t,58.51,58.91,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K7} impacts={[[52.3,0.08],[56.9,0.08],[58.7,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{gK>0.02&&t<54.26?<group position={[0.8,11.2,-10.6]} scale={[gK,gK,1]}><Board p={[0,0,0]} w={14.5} bg="#2a0f14" frame="#e5233a" lines={[{t:"CRITICS: FEES +",s:84,c:"#ff9a8a"},{t:"ILLIQUIDITY",s:84,c:"#f5f7fa"}]}/></group>:null}
{sK>0.02&&t<56.65?<group position={[0.8,11.2,-10.6]} scale={[sK,sK,1]}><Board p={[0,0,0]} w={14.5} bg="#0d2a1a" frame="#2fd46a" lines={[{t:"SUPPORTERS:",s:84,c:"#7dffb0"},{t:"DEMOCRATIZING ACCESS",s:62,c:"#f5f7fa"}]}/></group>:null}
{dK>0.02&&t<58.51?<group position={[0.8,11.2,-10.6]} scale={[dK,dK,1]}><Board p={[0,0,0]} w={14.5} bg="#101828" frame="#c9a227" lines={[{t:"DOOR OPEN,",s:92,c:"#ffd36a"},{t:"OR FLOODGATES?",s:84,c:"#8ae8ff"}]}/></group>:null}
{t<58.51?<Sign p={[0.8,15.6,-11]} s={[11.0,1.2]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={235} frame="#c9a227"/>:null}
{nK>0.02?<group position={[0.3,8.8,-9.6]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={14.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,6.43,16.33,22.6,30.83,42.91,52.07,59.76];
export const MarketWireV62: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1a10">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1120" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#241a12" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1a10" trans="zoom">{(c)=><S4 {...c}/>}</Scene>
<Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="flash">{(c)=><S5 {...c}/>}</Scene>
<Scene start={CUTS[5]} end={CUTS[6]} bg="#241a12" trans="zoom">{(c)=><S6 {...c}/>}</Scene>
<Scene start={CUTS[6]} end={CUTS[7]} bg="#0a1120" trans="whip">{(c)=><S7 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<6.43?"rgba(120,255,170,.06)":t<16.33?"rgba(120,190,255,.06)":t<22.6?"rgba(255,200,110,.06)":t<30.83?"rgba(120,255,170,.06)":t<42.91?"rgba(120,190,255,.06)":t<52.07?"rgba(255,200,110,.06)":"rgba(120,255,170,.05)"}/>
<Captions/></AbsoluteFill>);};
