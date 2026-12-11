// The Market Wire #73 — "Nvidia Fell 5.5% Toward Its Low":
// NVDA closed Thursday 10 Dec at $125.57, down 5.46%, lowest close
// since 20 Nov; $1.07 above 52-week low $124.50, nearly half below
// $243.37 high; led Magnificent Seven lower; Reuters: Nvidia-backed
// Nscale paused West Virginia data-center build seeking financing;
// semiconductor index about -4.7%; >90% of S&P 500 closed lower Thu.
// Thursday close is final; no Friday intraday claimed as a close.
// TechFlowPost, MarketsOnDeck, MarketBeat/Finnhub range. Verified
// 12 Dec 2026. 9:16 720x1280 30fps, 1557 frames (51.82 s).
// CUTS = [0, 11.14, 20.22, 29.33, 37.23, 46.92, 51.82].
// Closing NFA board big/centred, bull far left small (MW72 pattern).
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









/* S1 0-11.14 hook: -5.5% gone, Thu close $125.57 -5.46%, lowest since 20 Nov */
const K1: Key[] = [{t:0,pos:[0,4.4,17.6],look:[0,4.2,-6],fov:60},{t:11.14,pos:[0,4.2,15.8],look:[0,4.2,-6],fov:57}];
const S1=({t}:Ctx)=>{const hK=seg(t,2.79,3.34,Easing.out(Easing.back(1.7)));const rK=seg(t,8.8,9.35,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.12],[3.0,0.09],[9.0,0.09]]}/><Lights warm="#d8ffd0"/>
<Floor kind="tile" a="#12240f" b="#0d1a0b" unit={2.4} w={60} d={56}/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#183014" line={0}/>
<Sign p={[0,17.2,-12]} s={[11.8,0.95]} text="THE MARKET WIRE — THURSDAY CLOSE" bg="#101828" fg="#ffd36a" size={105} frame="#c9a227"/>
{t<2.79?<Board p={[0,11.2,-10.6]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"-5.5%",s:170,c:"#ff9a8a"},{t:"NVIDIA: GONE IN A SESSION",s:72,c:"#f5f7fa"}]}/>:null}
{hK>0.02&&t<8.8?<group position={[0,11.2,-10.6]} scale={[hK,hK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"NVDA $125.57",s:116,c:"#ff9a8a"},{t:"THURSDAY CLOSE -5.46%",s:80,c:"#f5f7fa"}]}/></group>:null}
{rK>0.02?<group position={[0,11.2,-10.6]} scale={[rK,rK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#e5233a" lines={[{t:"LOWEST CLOSE",s:112,c:"#ff9a8a"},{t:"SINCE NOVEMBER 20",s:92,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#76b900" o={0.14}/>
<Bull p={[-4.55,0,-3.6]} t={t} pose="point"/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 11.14-20.22 $1.07 above $124.50 low, nearly half below $243 high */
const K2: Key[] = [{t:11.14,pos:[0,4.4,17.4],look:[0,4.2,-6],fov:60},{t:20.22,pos:[0,4.2,15.6],look:[0,4.2,-6],fov:57}];
const S2=({t}:Ctx)=>{const nK=seg(t,11.14,11.69,Easing.out(Easing.back(1.7)));const dK=seg(t,16.49,17.04,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[11.4,0.1],[16.8,0.1]]}/><Lights warm="#cfd8ff"/>
<Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
<Sign p={[0,15.8,-11]} s={[13.5,1.2]} text="TOWARD ITS LOW" bg="#2a0f14" fg="#ff9a8a" size={210} frame="#e5233a"/>
{nK>0.02&&t<16.49?<group position={[0,11.2,-10.6]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#e5233a" lines={[{t:"JUST $1.07 ABOVE",s:104,c:"#ffd36a"},{t:"52-WEEK LOW $124.50",s:92,c:"#ff9a8a"}]}/></group>:null}
{dK>0.02?<group position={[0,10.9,-10.6]} scale={[dK,dK,1]}><Tile p={[-3.9,0,0]} w={7.0} label="52W LOW" value="$124.50" pct="NOV 20" up={false}/><Tile p={[3.9,0,0]} w={7.0} label="52W HIGH" value="$243.37" pct="NEARLY HALF BELOW" up={false}/></group>:null}
<Bull p={[4.5,0,-3.4]} t={t} pose="down" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 20.22-29.33 payoff: led Magnificent Seven, Alphabet/Microsoft/Apple/Amazon ~3%+ */
const K3: Key[] = [{t:20.22,pos:[0,4.4,17.4],look:[0,4.2,-6],fov:60},{t:29.33,pos:[0,4.2,15.4],look:[0,4.2,-6],fov:57}];
const S3=({t}:Ctx)=>{const aK=seg(t,20.22,20.77,Easing.out(Easing.back(1.7)));const mK=seg(t,24.03,24.58,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[20.5,0.11],[24.3,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#2e2114" line={0}/>
{aK>0.02&&t<24.03?<group position={[0,11.6,-10.6]} scale={[aK,aK,1]}><Sign p={[0,0,0]} s={[14.0,1.4]} text="HERE IS THE PAYOFF" bg="#101828" fg="#ffd36a" size={265} frame="#c9a227"/></group>:null}
{aK>0.02&&t<24.03?<Board p={[0,8.2,-10.6]} w={15.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"LED THE MAGNIFICENT SEVEN LOWER",s:54,c:"#ff9a8a"}]}/>:null}
{mK>0.02?<group position={[0,11.2,-10.6]} scale={[mK,mK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"ALPHABET -3.74%  MICROSOFT -3.56%",s:58,c:"#ff9a8a"},{t:"APPLE -3.08%  AMAZON -2.97%",s:66,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#c9a227" o={0.1}/>
<Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.8}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 29.33-37.23 Reuters: Nscale paused WV data-center build, financing */
const K4: Key[] = [{t:29.33,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:37.23,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S4=({t}:Ctx)=>{const hK=seg(t,29.33,29.88,Easing.out(Easing.back(1.7)));const iK=seg(t,34.33,34.88,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[29.6,0.09],[34.6,0.1]]}/><Lights warm="#bcd2ff"/>
<Floor kind="tile" a="#1d2a44" b="#182338" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#26334d" line={0}/>
{[-4.5,-1.5,1.5,4.5].map((x)=><Box key={x} p={[x,2.2,-8.6]} s={[2.2,4.4,1.2]} color="#101828" line={1}/>)}
{[-4.5,-1.5,1.5,4.5].map((x)=><Box key={x} p={[x,3.4,-7.95]} s={[1.7,0.35,0.08]} color="#76b900" line={0}/>)}
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="REUTERS REPORTED" bg="#2a0f14" fg="#ff9a8a" size={210} frame="#e5233a"/>
{hK>0.02&&t<34.33?<group position={[0,11.2,-10.6]} scale={[hK,hK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#76b900" lines={[{t:"NSCALE PAUSED",s:112,c:"#b8e986"},{t:"WV DATA-CENTER BUILD",s:84,c:"#f5f7fa"}]}/></group>:null}
{iK>0.02?<group position={[0,11.2,-10.6]} scale={[iK,iK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"SEEKING FINANCING",s:96,c:"#ffd36a"},{t:"AI NAMES RATTLED",s:96,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[4.5,0,-3.4]} t={t} pose="shrug" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S5 37.23-46.92 semi index -4.7%, >90% S&P 500 closed lower Thursday */
const K5: Key[] = [{t:37.23,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:46.92,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S5=({t}:Ctx)=>{const hK=seg(t,37.23,37.78,Easing.out(Easing.back(1.7)));const jK=seg(t,40.45,41.0,Easing.out(Easing.back(1.7)));const rK=seg(t,43.23,43.78,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K5} impacts={[[37.5,0.09],[40.7,0.08],[43.5,0.1]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#2c1218" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="EVERY SECTOR HIT" bg="#2a0f14" fg="#ff9a8a" size={210} frame="#e5233a"/>
{hK>0.02&&t<40.45?<group position={[0,11.2,-10.6]} scale={[hK,hK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"SEMICONDUCTORS",s:104,c:"#ff9a8a"},{t:"DOWN ABOUT 4.7%",s:104,c:"#f5f7fa"}]}/></group>:null}
{jK>0.02&&t<43.23?<group position={[0,11.2,-10.6]} scale={[jK,jK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"THURSDAY SELLOFF",s:104,c:"#ff9a8a"},{t:"HIT EVERY SECTOR",s:104,c:"#f5f7fa"}]}/></group>:null}
{rK>0.02?<group position={[0,11.2,-10.6]} scale={[rK,rK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#e5233a" lines={[{t:">90% OF S&P 500",s:112,c:"#ff9a8a"},{t:"CLOSED LOWER",s:112,c:"#ffd36a"}]}/></group>:null}
<Bull p={[-4.5,0,-3.4]} t={t} pose="down" s={0.8}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S6 46.92-51.82 bargain or falling knife, NFA closer unobstructed */
const K6: Key[] = [{t:46.92,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:51.82,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S6=({t}:Ctx)=>{const gK=seg(t,46.92,47.37,Easing.out(Easing.back(1.7)));const nK=seg(t,50.57,50.97,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K6} impacts={[[47.1,0.08],[50.75,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{gK>0.02&&t<50.57?<group position={[0.8,11.2,-10.6]} scale={[gK,gK,1]}><Board p={[0,0,0]} w={14.5} bg="#2a0f14" frame="#e5233a" lines={[{t:"BARGAIN NEAR THE LOW,",s:76,c:"#b8e986"},{t:"OR FALLING KNIFE?",s:96,c:"#ffd36a"}]}/></group>:null}
{gK>0.02&&t<50.57?<Sign p={[0.8,15.6,-11]} s={[11.0,1.2]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={235} frame="#c9a227"/>:null}
{nK>0.02?<group position={[0.3,8.8,-9.6]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={14.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,11.14,20.22,29.33,37.23,46.92,51.82];
export const MarketWireV73: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1a08">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1120" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#241a12" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1120" trans="zoom">{(c)=><S4 {...c}/>}</Scene>
<Scene start={CUTS[4]} end={CUTS[5]} bg="#160a10" trans="flash">{(c)=><S5 {...c}/>}</Scene>
<Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1120" trans="whip">{(c)=><S6 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<11.14?"rgba(118,185,0,.07)":t<20.22?"rgba(120,190,255,.06)":t<29.33?"rgba(255,200,110,.06)":t<37.23?"rgba(120,190,255,.06)":t<46.92?"rgba(255,80,60,.07)":"rgba(120,190,255,.05)"}/>
<Captions/></AbsoluteFill>);};
