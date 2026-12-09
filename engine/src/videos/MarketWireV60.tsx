// The Market Wire #60 — "Nvidia's Deadline Is Today":
// Delayed 10-Q (quarter ended 25 Oct 2026) due 4 Dec; 5-day extension made
// Wed 9 Dec last day, 17:30 ET EDGAR cutoff, not filed as of 9 Dec morning.
// Semafor reportedly on track (framed reportedly, NOT filed). Revenue
// $115.8B +103% y/y. NVDA $132.52 +2.05% 11:56 ET 9 Dec intraday, not a
// close. Board investigation + admitted material weaknesses.
// Verified 10 Dec 2026 (>=2 sources). 9:16 720x1280 30fps, 1601 frames (53.36 s).
// CUTS = [0, 8.98, 19.93, 30.0, 42.15, 50.56, 53.36].
// Closing NFA board big/centred, bull far left small (MW58 pattern), uncovered.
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






/* S1 0-8.98 hook: 5:30 PM ET deadline today, $115.8B no filed report */
const K1: Key[] = [{t:0,pos:[0,4.4,17.6],look:[0,4.2,-6],fov:60},{t:8.98,pos:[0,4.2,15.8],look:[0,4.2,-6],fov:57}];
const S1=({t}:Ctx)=>{const hK=seg(t,3.44,3.99,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.08],[3.6,0.08]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#12240f" b="#0d1b0b" unit={2.4} w={60} d={56}/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#17300f" line={0}/>
<Sign p={[0,17.2,-12]} s={[11.8,0.95]} text="THE MARKET WIRE — DECEMBER" bg="#101828" fg="#ffd36a" size={145} frame="#c9a227"/>
<Board p={[0,11.2,-10.6]} w={16.0} bg="#0f2a0f" frame="#76b900" lines={[{t:"5:30 PM ET",s:150,c:"#b6ff5e"},{t:"NVIDIA'S DEADLINE IS TODAY",s:62,c:"#f5f7fa"}]}/>
{hK>0.02?<group position={[0,7.4,-10.5]} scale={[hK,hK,1]}><Sign p={[0,0,0]} s={[15.5,1.25]} text="$115.8B — NO FILED 10-Q YET" bg="#2a0f14" fg="#ff9a8a" size={170} frame="#e5233a"/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#76b900" o={0.12}/>
<Bull p={[-4.55,0,-3.6]} t={t} pose="point"/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 8.98-19.93 delayed 10-Q, due Dec 4, +5 days, Dec 9 last day cutoff */
const K2: Key[] = [{t:8.98,pos:[0,4.4,17.4],look:[0,4.2,-6],fov:60},{t:19.93,pos:[0,4.2,15.6],look:[0,4.2,-6],fov:57}];
const S2=({t}:Ctx)=>{const nK=seg(t,8.98,9.53,Easing.out(Easing.back(1.7)));const dK=seg(t,13.87,14.42,Easing.out(Easing.back(1.7)));const cK=seg(t,17.61,18.16,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[9.2,0.09],[14.1,0.08],[17.9,0.09]]}/><Lights warm="#cfd8ff"/>
<Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
<Sign p={[0,15.8,-11]} s={[13.5,1.2]} text="DELAYED 10-Q" bg="#2a0f14" fg="#ff9a8a" size={250} frame="#e5233a"/>
{nK>0.02&&t<13.87?<group position={[0,11.2,-10.6]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"QUARTER ENDED OCT 25",s:76,c:"#8ae8ff"},{t:"DUE DECEMBER 4",s:92,c:"#f5f7fa"}]}/></group>:null}
{dK>0.02&&t<17.61?<group position={[0,11.2,-10.6]} scale={[dK,dK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#c9a227" lines={[{t:"5-DAY EXTENSION",s:92,c:"#ffd36a"},{t:"DEC 9 = LAST DAY",s:92,c:"#f5f7fa"}]}/></group>:null}
{cK>0.02?<group position={[0,11.2,-10.6]} scale={[cK,cK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"5:30 PM ET",s:120,c:"#ff9a8a"},{t:"FILING CUTOFF",s:92,c:"#f5f7fa"}]}/></group>:null}
<Bull p={[4.5,0,-3.4]} t={t} pose="down" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 19.93-30.0 payoff: reportedly on track — not filed yet */
const K3: Key[] = [{t:19.93,pos:[0,4.4,17.4],look:[0,4.2,-6],fov:60},{t:30.0,pos:[0,4.2,15.4],look:[0,4.2,-6],fov:57}];
const S3=({t}:Ctx)=>{const wK=seg(t,19.93,20.48,Easing.out(Easing.back(1.7)));const aK=seg(t,21.09,21.64,Easing.out(Easing.back(1.7)));const mK=seg(t,27.9,28.45,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[20.2,0.09],[21.4,0.1],[28.2,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#241a12" b="#1b140c" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#2e2114" line={0}/>
{wK>0.02&&t<21.09?<group position={[0,11.6,-10.6]} scale={[wK,wK,1]}><Sign p={[0,0,0]} s={[14.0,1.4]} text="HERE IS THE PAYOFF" bg="#101828" fg="#ffd36a" size={265} frame="#c9a227"/></group>:null}
{aK>0.02&&t<27.9?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#0f2a0f" frame="#76b900" lines={[{t:"REPORTEDLY ON TRACK",s:80,c:"#b6ff5e"},{t:"SEMAFOR",s:92,c:"#f5f7fa"}]}/></group>:null}
{aK>0.02&&t<27.9?<Sign p={[0,7.3,-10.5]} s={[14.5,1.1]} text="FINANCE TEAM WORKED OVERNIGHT" bg="#101828" fg="#8ae8ff" size={150} frame="#38b6d9"/>:null}
{mK>0.02?<group position={[0,11.2,-10.6]} scale={[mK,mK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"REPORTEDLY —",s:92,c:"#ffd36a"},{t:"NOT FILED YET",s:104,c:"#ff9a8a"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#c9a227" o={0.1}/>
<Bull p={[-4.5,0,-3.4]} t={t} pose="shrug" s={0.8}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 30.0-42.15 revenue +103%, NVDA $132.52 +2.05% intraday not a close */
const K4: Key[] = [{t:30.0,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:42.15,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S4=({t}:Ctx)=>{const hK=seg(t,30.0,30.55,Easing.out(Easing.back(1.7)));const iK=seg(t,33.18,33.73,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[30.3,0.09],[36.6,0.1],[40.8,0.08]]}/><Lights warm="#bcd2ff"/>
<Floor kind="tile" a="#12240f" b="#0d1b0b" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#17300f" line={0}/>
<Sign p={[0,15.8,-11]} s={[13.5,1.2]} text="$115.8B REVENUE" bg="#101828" fg="#b6ff5e" size={240} frame="#76b900"/>
{hK>0.02&&t<33.18?<group position={[0,11.2,-10.6]} scale={[hK,hK,1]}><Board p={[0,0,0]} w={16.0} bg="#0f2a0f" frame="#76b900" lines={[{t:"+103%",s:150,c:"#b6ff5e"},{t:"FROM A YEAR EARLIER",s:76,c:"#f5f7fa"}]}/></group>:null}
{iK>0.02?<group position={[0,10.9,-10.6]} scale={[iK,iK,1]}><Tile p={[0,0,0]} w={7.4} label="NVDA — 11:56 AM ET" value="$132.52" pct="+2.05%" up={true}/></group>:null}
{iK>0.02?<Sign p={[0,7.3,-10.5]} s={[14.5,1.1]} text="INTRADAY — NOT A CLOSE" bg="#2a0f14" fg="#ff9a8a" size={190} frame="#e5233a"/>:null}
<Bull p={[4.5,0,-3.4]} t={t} pose="thumb" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S5 42.15-50.56 board investigation, material weaknesses, miss = official */
const K5: Key[] = [{t:42.15,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:50.56,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S5=({t}:Ctx)=>{const hK=seg(t,42.15,42.7,Easing.out(Easing.back(1.7)));const jK=seg(t,47.66,48.21,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K5} impacts={[[42.4,0.09],[48.0,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#241114" b="#1b0d0f" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#2c1218" line={0}/>
{hK>0.02&&t<47.66?<group position={[0,11.2,-10.6]} scale={[hK,hK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"BOARD INVESTIGATION",s:76,c:"#ff9a8a"},{t:"MATERIAL WEAKNESSES",s:76,c:"#f5f7fa"}]}/></group>:null}
{hK>0.02&&t<47.66?<Sign p={[0,7.3,-10.5]} s={[14.5,1.1]} text="IN INTERNAL CONTROLS" bg="#101828" fg="#8ae8ff" size={200} frame="#38b6d9"/>:null}
{jK>0.02?<group position={[0,11.2,-10.6]} scale={[jK,jK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"MISS THE CUTOFF =",s:84,c:"#ffd36a"},{t:"LATE FILING OFFICIAL",s:80,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.5,0,-3.4]} t={t} pose="down" s={0.8}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S6 50.56-53.36 paperwork in time? NFA closer big, bull far left small */
const K6: Key[] = [{t:50.56,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:53.36,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S6=({t}:Ctx)=>{const gK=seg(t,50.56,51.01,Easing.out(Easing.back(1.7)));const nK=seg(t,52.07,52.47,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K6} impacts={[[50.8,0.08],[52.3,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{gK>0.02&&t<52.07?<group position={[0.8,11.2,-10.6]} scale={[gK,gK,1]}><Board p={[0,0,0]} w={14.5} bg="#101828" frame="#c9a227" lines={[{t:"WILL THE PAPERWORK",s:76,c:"#f5f7fa"},{t:"LAND IN TIME?",s:92,c:"#ffd36a"}]}/></group>:null}
{t<52.07?<Sign p={[0.8,15.6,-11]} s={[11.0,1.2]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={235} frame="#c9a227"/>:null}
{nK>0.02?<group position={[0.3,8.8,-9.6]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={14.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,8.98,19.93,30.0,42.15,50.56,53.36];
export const MarketWireV60: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#0d1b0b">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1120" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#241a12" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#0d1b0b" trans="zoom">{(c)=><S4 {...c}/>}</Scene>
<Scene start={CUTS[4]} end={CUTS[5]} bg="#160a10" trans="flash">{(c)=><S5 {...c}/>}</Scene>
<Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1120" trans="whip">{(c)=><S6 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<8.98?"rgba(120,255,120,.06)":t<19.93?"rgba(120,190,255,.06)":t<30.0?"rgba(255,200,110,.06)":t<42.15?"rgba(120,255,120,.06)":t<50.56?"rgba(255,80,60,.07)":"rgba(120,255,170,.05)"}/>
<Captions/></AbsoluteFill>);};
