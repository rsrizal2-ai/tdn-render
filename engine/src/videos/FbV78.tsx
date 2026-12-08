// FB REEL #78 — "Fear: 6 Out of 100."
// FB 20:00 slot, premake 9 Dec 2026. BTC ~$47.5k Tue 8 Dec, -62% from ATH,
// weekend low near $41k weakest since Jan 2024; futures liquidations $5.6B
// each Dec 5 and Dec 6 (>3/4 longs); Glassnode record $8.1B realised losses
// Dec 3; 12.5M BTC underwater, >2M above any previous bear-market bottom.
// Verified 9 Dec 2026 >=2 independent: CoinJuice/CoinDesk-Glassnode +
// TheNewsCrypto (+TradingView). Hook-first, payoff middle (liquidations).
// 9:16 720x1280 30fps, 1204 frames (40.05 s). Production only, no release.
// CUTS=[0,4.32,9.49,14.45,19.44,23.87,28.71,34.95,40.05]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const trader: Look = { skin: "#c98f5f", body: "#8c1a1a", outfit: "shirt", shirt: "#c22a2a", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const holder: Look = { skin: "#d9a06a", body: "#2e6a8c", outfit: "shirt", shirt: "#4aa8d8", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const analyst: Look = { skin: "#e8b98d", body: "#2a2a3a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ k, frame, lines, y = 11.15 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#101828" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const Chart = ({drop=0}:{drop?:number}) => (<>
 {[0,1,2,3,4,5].map(i=><Box key={i} p={[-7.5+i*3, 7.6-i*0.95-drop*(i/5), -8.6]} s={[2.2,1.5,0.5]} color={i>3?"#c22a2a":"#e86a17"} line={1}/>)}
 <Box p={[0,1.2,-8.6]} s={[19,0.35,0.5]} color="#8ac8e8" line={0}/>
</>);
const Coins = ({t,water=false}:{t:number;water?:boolean}) => (<>
 {[-5.4,-2.7,0,2.7,5.4].map((x,i)=>(<group key={x} position={[x, water?1.1:2.6+Math.sin(t*2+i)*0.18, -5.2]}>
   <Box p={[0,0,0]} s={[1.7,1.7,0.35]} color="#f7931a" line={1}/>
   <Glow p={[0,0,0.35]} r={0.75} color="#ffd36a" o={0.55}/>
 </group>))}
 {water?<Box p={[0,2.05,-4.6]} s={[17,0.28,1.6]} color="#2a6a9c" line={0}/>:null}
</>);
const Gauge = () => (<>
 <Box p={[0,5.6,-8.8]} s={[13,0.7,0.5]} color="#3a3a4a" line={1}/>
 <Box p={[-5.7,5.6,-8.4]} s={[1.6,0.85,0.5]} color="#c22a2a" line={1}/>
 <Box p={[-5.7,6.7,-8.4]} s={[0.35,1.5,0.35]} color="#ffd36a" line={0}/>
</>);
const K=(a:number,b:number):Key[]=>[{t:a,pos:[0,4.4,11.6],look:[0,4.5,-6],fov:60},{t:b,pos:[0,4.2,10.2],look:[0,4.5,-6],fov:58}];
const S1=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(0,4.32)} impacts={[[0.2,0.12],[2.3,0.1]]}/><Lights warm="#f4d8c8"/>
 <Floor kind="tile" a="#2c1c22" b="#22161c" unit={2.6} w={58} d={48}/><Gauge/><Chart/><Coins t={t}/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={trader} f={f} pose={{mood:"shock",arms:"chest",lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.2} look={holder} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<2.1?<B k={pop(t,0.05)} frame="#c22a2a" lines={[{t:"FEAR: 6 / 100",s:124,c:"#ff6a5a"},{t:"EXTREME FEAR",s:96,c:"#f5f7fa"}]}/>:null}
 {t>=2.1?<B k={pop(t,2.2)} frame="#e8b84a" lines={[{t:"BITCOIN -62%",s:118,c:"#ffd36a"},{t:"BELOW ITS RECORD",s:84,c:"#f5f7fa"}]}/>:null}
</>);
const S2=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(4.32,9.49)} impacts={[[4.5,0.08],[7.0,0.1]]}/><Lights warm="#f4d8c8"/>
 <Floor kind="tile" a="#241c2c" b="#1c1622" unit={2.6} w={58} d={48}/><Chart drop={0.8}/><Coins t={t}/>
 <Person p={[0,0,-2.0]} h={4.4} look={analyst} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:0}}/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={trader} f={f} pose={{mood:"worry",arms:"down",lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.2} look={holder} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<6.9?<B k={pop(t,4.5)} frame="#c22a2a" lines={[{t:"THE WORST NUMBER",s:92,c:"#ff6a5a"},{t:"IS STILL COMING",s:96,c:"#f5f7fa"}]}/>:null}
 {t>=6.9?<B k={pop(t,7.0)} frame="#e8b84a" lines={[{t:"BTC ~$47,500",s:118,c:"#ffd36a"},{t:"TUESDAY",s:100,c:"#f5f7fa"}]}/>:null}
</>);
const S3=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(9.49,14.45)} impacts={[[9.7,0.1],[12.2,0.09]]}/><Lights warm="#cfe0ee"/>
 <Floor kind="tile" a="#1c2434" b="#161c28" unit={2.6} w={58} d={48}/><Chart drop={1.8}/><Coins t={t} water/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={trader} f={f} pose={{mood:"shock",arms:"point",armK:0.9,armR:[0.9,0.4],lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.2} look={holder} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<11.9?<B k={pop(t,9.7)} frame="#8ac8e8" lines={[{t:"WEEKEND LOW",s:100,c:"#a8d8f0"},{t:"NEAR $41,000",s:112,c:"#f5f7fa"}]}/>:null}
 {t>=11.9?<B k={pop(t,11.95)} frame="#c22a2a" lines={[{t:"WEAKEST SINCE",s:100,c:"#ff6a5a"},{t:"JANUARY 2024",s:104,c:"#f5f7fa"}]}/>:null}
</>);
const S4=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(14.45,19.44)} impacts={[[14.6,0.11],[16.9,0.12]]}/><Lights warm="#f4d8c8"/>
 <Floor kind="tile" a="#2c1c22" b="#22161c" unit={2.6} w={58} d={48}/><Chart drop={2.4}/><Coins t={t} water/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={trader} f={f} pose={{mood:"shock",arms:"chest",lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.2} look={holder} f={f} pose={{mood:"shock",arms:"chest",lookX:-0.5}}/>
 {t<16.7?<B k={pop(t,14.6)} frame="#c22a2a" lines={[{t:"FORCED",s:124,c:"#ff6a5a"},{t:"SELLING",s:124,c:"#f5f7fa"}]}/>:null}
 {t>=16.7?<B k={pop(t,16.8)} frame="#e8b84a" lines={[{t:"$5.6 BILLION",s:118,c:"#ffd36a"},{t:"LIQUIDATED - DEC 5",s:80,c:"#f5f7fa"}]}/>:null}
</>);
const S5=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(19.44,23.87)} impacts={[[19.6,0.12],[22.3,0.09]]}/><Lights warm="#f4d8c8"/>
 <Floor kind="tile" a="#241c2c" b="#1c1622" unit={2.6} w={58} d={48}/><Chart drop={2.8}/><Coins t={t} water/>
 <Person p={[0,0,-2.0]} h={4.4} look={analyst} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:0}}/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={trader} f={f} pose={{mood:"worry",arms:"down",lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.2} look={holder} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<22.1?<B k={pop(t,19.6)} frame="#e8b84a" lines={[{t:"ANOTHER $5.6B",s:112,c:"#ffd36a"},{t:"DECEMBER 6",s:104,c:"#f5f7fa"}]}/>:null}
 {t>=22.1?<B k={pop(t,22.2)} frame="#c22a2a" lines={[{t:"OVER 3/4 WERE",s:100,c:"#ff6a5a"},{t:"LONGS",s:128,c:"#f5f7fa"}]}/>:null}
</>);
const S6=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(23.87,28.71)} impacts={[[24.0,0.09],[25.3,0.12]]}/><Lights warm="#ffe9c4"/>
 <Floor kind="tile" a="#2c2418" b="#221c12" unit={2.6} w={58} d={48}/><Chart drop={3.0}/><Coins t={t} water/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={trader} f={f} pose={{mood:"worry",arms:"chest",lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.4} look={analyst} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:-0.5}}/>
 {t<25.2?<B k={pop(t,24.0)} frame="#8ac8e8" lines={[{t:"GLASSNODE:",s:104,c:"#a8d8f0"},{t:"A RECORD",s:112,c:"#f5f7fa"}]}/>:null}
 {t>=25.2?<B k={pop(t,25.3)} frame="#c22a2a" lines={[{t:"$8.1 BILLION",s:118,c:"#ff6a5a"},{t:"REALISED LOSSES - DEC 3",s:68,c:"#f5f7fa"}]}/>:null}
</>);
const S7=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(28.71,34.95)} impacts={[[28.9,0.11],[31.8,0.1]]}/><Lights warm="#cfe8f4"/>
 <Floor kind="tile" a="#16262e" b="#121e24" unit={2.6} w={58} d={48}/><Coins t={t} water/>
 <Box p={[0,3.4,-8.8]} s={[19,2.6,0.5]} color="#1c4a6a" line={1}/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={holder} f={f} pose={{mood:"shock",arms:"chest",lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.3} look={trader} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<31.6?<B k={pop(t,28.9)} frame="#8ac8e8" lines={[{t:"12.5 MILLION BTC",s:104,c:"#a8d8f0"},{t:"UNDERWATER",s:112,c:"#f5f7fa"}]}/>:null}
 {t>=31.6?<B k={pop(t,31.7)} frame="#e8b84a" lines={[{t:"2M+ MORE THAN ANY",s:88,c:"#ffd36a"},{t:"PAST BEAR BOTTOM",s:92,c:"#f5f7fa"}]}/>:null}
</>);
const S8=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(34.95,40.05)} impacts={[[35.1,0.1],[37.4,0.09],[38.8,0.08]]}/><Lights warm="#ffe9c4"/>
 <Floor kind="tile" a="#1a1a2c" b="#141422" unit={2.6} w={60} d={52}/><Gauge/><Coins t={t} water/>
 <Stars p={[0,10.5,-12]} s={[26,10]} t={t}/>
 <Person p={[-2.7,0,-0.9]} h={4.2} look={holder} f={f} pose={{mood:"worry",arms:"chest",lookX:0.4}}/>
 <Person p={[2.7,0,-0.9]} h={4.3} look={trader} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.4}}/>
 {t<37.2?<B k={pop(t,35.1)} frame="#c22a2a" lines={[{t:"CAPITULATION,",s:104,c:"#ff6a5a"},{t:"NOT CALM",s:116,c:"#f5f7fa"}]}/>:null}
 {t>=37.2&&t<38.65?<B k={pop(t,37.3)} frame="#e8b84a" lines={[{t:"A BOUNCE IS NOT",s:96,c:"#ffd36a"},{t:"A BOTTOM",s:116,c:"#f5f7fa"}]}/>:null}
 {t>=38.6?<group position={[0,8.2,-5.2]} scale={[pop(t,38.7),pop(t,38.7),1]}><Sign p={[0,0,0]} s={[12.6,2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c"/></group>:null}
</>);
const CUTS=[0,4.32,9.49,14.45,19.44,23.87,28.71,34.95,40.05];
export const FbV78: React.FC = () => {
  const f=useCurrentFrame(), t=f/FPS;
  return (
    <AbsoluteFill style={{background:"#000"}}>
      <Audio src={staticFile("mix.wav")}/>
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#2a161c">{(c)=><S1 {...c}/>}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1c1626" trans="flash">{(c)=><S2 {...c}/>}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#141e2c">{(c)=><S3 {...c}/>}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#2a161c" trans="zoom">{(c)=><S4 {...c}/>}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1c1626">{(c)=><S5 {...c}/>}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#241c12" trans="zoom">{(c)=><S6 {...c}/>}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#10222c">{(c)=><S7 {...c}/>}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#1a1a2c" trans="zoom">{(c)=><S8 {...c}/>}</Scene>
      <Grade t={t} shaft={false} tint="rgba(220,120,100,.05)"/>
      <Captions/>
    </AbsoluteFill>
  );
};
