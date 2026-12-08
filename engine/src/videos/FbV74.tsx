// FB REEL #74 — "103,600 Tents Under Water."
// FB 12:00 slot, premake 9 Dec 2026. Gaza local authorities say a week of
// rain/wind flooded or damaged ~103,600 tents, >220,000 affected, >1,000
// displacement sites declared disaster areas; figures NOT independently
// verified. COGAT says >114,000 tents + 9,700 truckloads winter supplies
// entered, 67,000 more tents approved. Wall collapsed onto tents eastern
// Gaza City 7 Dec, one woman killed, others injured.
// Verified 9 Dec 2026: Reuters + Anadolu/The National (>=2 independent).
// Respectful, no graphic detail, no depiction of victims.
// Hook-first, payoff (attribution/unverified + COGAT) middle.
// 9:16 720x1280 30fps, 1385 frames (46.08 s). Production only.
// CUTS=[0,2.82,7.97,14.49,19.13,25.49,35.7,41.56,46.08]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, StreetLamp } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const rescuer: Look = { skin: "#c98f5f", body: "#e86a17", outfit: "shirt", shirt: "#f07d1a", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const neighbour: Look = { skin: "#d9a06a", body: "#2e6a8c", outfit: "shirt", shirt: "#4aa8d8", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const official: Look = { skin: "#e8b98d", body: "#2a2a3a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };
const elder: Look = { skin: "#a8764a", body: "#4a5a3a", outfit: "shirt", shirt: "#6a7d4f", hair: "grey", hairColor: "#c9c9c9", shoe: "#0c0c12" };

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


const Rain = ({t,n=26}:{t:number;n?:number}) => (<>
 {Array.from({length:n},(_,i)=>{const x=-10+((i*37)%20); const y=13-(((t*7+i*1.37)%13)); return <Box key={i} p={[x,y,-6-(i%4)]} s={[0.07,0.85,0.07]} color="#a8d8f0" line={0}/>;})}
</>);
const Backdrop = () => (<>
 <Box p={[-7,2.0,-11]} s={[14,4,2]} color="#3a4450" line={1}/>
 <Box p={[7.5,2.6,-12]} s={[15,5.2,2]} color="#2e3844" line={1}/>
 <Box p={[0,0.3,-7]} s={[30,0.6,6]} color="#5a5244" line={0}/>
</>);
const Tent = ({x=0,z=-7,s=1,c="#e8e0cc"}:{x?:number;z?:number;s?:number;c?:string}) => (<group position={[x,0,z]} scale={[s,s,s]}>
 <group position={[-1.05,1.15,0]} rotation={[0,0,0.72]}><Box p={[0,0,0]} s={[3.1,0.18,2.6]} color={c} line={1}/></group>
 <group position={[1.05,1.15,0]} rotation={[0,0,-0.72]}><Box p={[0,0,0]} s={[3.1,0.18,2.6]} color={c} line={1}/></group>
 <Box p={[0,0.85,1.32]} s={[1.1,1.7,0.12]} color="#4a4234" line={1}/>
</group>);
const Camp = ({t}:{t:number}) => (<>
 <Backdrop/>
 <Box p={[0,0.42,-5.6]} s={[30,0.85,6]} color="#2a6a9c" line={0}/>
 {[0,1,2].map(i=><Box key={i} p={[-8+((t*2.2+i*6)%16),0.9,-4.6-i*0.9]} s={[3.2,0.14,0.45]} color="#cfeaf8" line={0}/>)}
 <Tent x={-6.4} z={-8.2} c="#e8e0cc"/><Tent x={-2.2} z={-8.8} s={1.15} c="#d8e4ee"/><Tent x={2.4} z={-8.4} c="#efe4c8"/><Tent x={6.6} z={-8.9} s={1.1} c="#e2d8c2"/>
 <Tent x={-4.6} z={-5.2} s={0.85} c="#dfe8f0"/><Tent x={4.8} z={-5.0} s={0.85} c="#e8e0cc"/>
</>);
const Sandbags = () => (<>
 {[-3.4,-2.2,-1,0.2,1.4,2.6].map((x,i)=>(<Box key={x} p={[x,0.45+(i%2)*0.55,-3.2]} s={[1.25,0.62,0.9]} color="#c2a878" line={1}/>))}
</>);
const Truck = ({x=0}:{x?:number}) => (<group position={[x,0,-6.2]}>
 <Box p={[-1.6,2.0,0]} s={[4.6,2.6,2.2]} color="#f0ead8" line={1}/>
 <Box p={[1.9,1.55,0]} s={[2.0,1.7,2.1]} color="#3a7ca8" line={1}/>
 <Box p={[2.45,1.95,1.08]} s={[1.0,0.8,0.1]} color="#cfeaf8" line={1}/>
 {[-2.6,-0.6,2.0].map(wx=>(<Box key={wx} p={[wx,0.55,1.05]} s={[1.05,1.05,0.3]} color="#16181e" line={1}/>))}
</group>);
const Wall = () => (<group position={[-4.6,0,-8.4]}>
 <Box p={[0,3.4,0]} s={[6.4,6.8,1.4]} color="#cbbfa4" line={1}/>
 <Box p={[-1.2,4.6,0.76]} s={[0.28,3.4,0.1]} color="#4a4234" line={0}/>
 <Box p={[0.9,3.2,0.76]} s={[0.24,2.6,0.1]} color="#4a4234" line={0}/>
 <Box p={[2.0,5.2,0.76]} s={[1.3,1.3,0.1]} color="#8a7c62" line={1}/>
</group>);
const Candles = () => (<>
 {[-3.6,-1.8,0,1.8,3.6].map((x)=>(<group key={x} position={[x,0,-3.4]}>
   <Box p={[0,0.75,0]} s={[0.55,1.5,0.55]} color="#f5efe0" line={1}/>
   <Glow p={[0,1.85,0.2]} r={0.55} color="#ffb84a" o={0.8}/>
 </group>))}
</>);
const K=(a:number,b:number):Key[]=>[{t:a,pos:[0,4.4,11.6],look:[0,4.5,-6],fov:60},{t:b,pos:[0,4.2,10.2],look:[0,4.5,-6],fov:58}];

const S1=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(0,2.82)} impacts={[[0.3,0.1]]}/><Lights warm="#cfe0ee"/>
 <Floor kind="tile" a="#33414a" b="#28343e" unit={2.6} w={58} d={48}/><Camp t={t}/><Rain t={t} n={30}/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={rescuer} f={f} pose={{mood:"worry",arms:"chest",lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.2} look={neighbour} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 <B k={pop(t,0.05)} frame="#8ac8e8" lines={[{t:"103,600 TENTS",s:118,c:"#ffd36a"},{t:"UNDER WATER",s:118,c:"#f5f7fa"}]}/>
</>);
const S2=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(2.82,7.97)} impacts={[[2.9,0.08],[4.8,0.08]]}/><Lights warm="#cfe0ee"/>
 <Floor kind="tile" a="#2c3a44" b="#222e36" unit={2.6} w={58} d={48}/><Camp t={t}/><Rain t={t} n={36}/>
 <StreetLamp p={[7.8,0,-3.6]}/>
 <Person p={[2.7,0,-0.9]} h={4.2} look={neighbour} f={f} pose={{mood:"worry",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:-0.5}}/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={elder} f={f} pose={{mood:"worry",arms:"chest",lookX:0.5}}/>
 {t<5.4?<B k={pop(t,2.95)} frame="#e8b84a" lines={[{t:"LOCAL AUTHORITIES",s:88,c:"#ffd36a"},{t:"IN GAZA SAY",s:104,c:"#f5f7fa"}]}/>:null}
 {t>=5.4?<B k={pop(t,5.5)} frame="#8ac8e8" lines={[{t:"A WEEK OF RAIN",s:100,c:"#a8d8f0"},{t:"STRONG WINDS",s:104,c:"#f5f7fa"}]}/>:null}
</>);
const S3=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(7.97,14.49)} impacts={[[8.0,0.08],[11.2,0.11]]}/><Lights warm="#e8dcc8"/>
 <Floor kind="tile" a="#3e3a2e" b="#302c22" unit={2.6} w={58} d={48}/><Camp t={t}/><Rain t={t} n={22}/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={rescuer} f={f} pose={{mood:"worry",arms:"point",armK:0.9,armR:[0.9,0.4],lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.3} look={rescuer} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<11.0?<B k={pop(t,8.05)} frame="#e8b84a" lines={[{t:"220,000+ PEOPLE",s:104,c:"#ffd36a"},{t:"AFFECTED",s:112,c:"#f5f7fa"}]}/>:null}
 {t>=11.0?<B k={pop(t,11.15)} frame="#c96a4a" lines={[{t:"1,000+ SITES",s:116,c:"#ffb08a"},{t:"DISASTER AREAS",s:96,c:"#f5f7fa"}]}/>:null}
</>);
const S4=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(14.49,19.13)} impacts={[[14.6,0.08],[16.5,0.08],[17.9,0.09]]}/><Lights warm="#ffe9c4"/>
 <Floor kind="tile" a="#34404a" b="#28323c" unit={2.6} w={58} d={48}/><Camp t={t}/><Sandbags/><Rain t={t} n={26}/>
 <Person p={[-2.7,0,-0.9]} h={4.2} look={neighbour} f={f} pose={{mood:"worry",arms:"point",armK:0.9,armR:[0.9,0.35],lookX:0.4}}/>
 <Person p={[2.7,0,-0.9]} h={4.3} look={elder} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.4}}/>
 {t<16.4?<B k={pop(t,14.6)} frame="#e8b84a" lines={[{t:"FAMILIES REINFORCED",s:82,c:"#ffd36a"},{t:"WORN TENTS",s:108,c:"#f5f7fa"}]}/>:null}
 {t>=16.4&&t<17.8?<B k={pop(t,16.5)} frame="#8ac8e8" lines={[{t:"SAND + ROPES",s:108,c:"#a8d8f0"},{t:"AGAINST THE WIND",s:84,c:"#f5f7fa"}]}/>:null}
 {t>=17.8?<B k={pop(t,17.9)} frame="#c96a4a" lines={[{t:"WINDS SHOOK",s:104,c:"#ffb08a"},{t:"THE SHELTERS",s:104,c:"#f5f7fa"}]}/>:null}
</>);
const S5=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(19.13,25.49)} impacts={[[19.2,0.09],[21.1,0.08],[24.2,0.1]]}/><Lights warm="#d8e8f4"/>
 <Floor kind="tile" a="#24384a" b="#1c2c3a" unit={2.6} w={58} d={48}/><Backdrop/><Camp t={t}/>
 <Person p={[0,0,-2.0]} h={4.4} look={official} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:0}}/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={rescuer} f={f} pose={{mood:"worry",arms:"down",lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.2} look={neighbour} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<21.0?<B k={pop(t,19.25)} frame="#ffd36a" lines={[{t:"BUT HERE IS THE",s:92,c:"#ffd36a"},{t:"CRUCIAL CONTEXT",s:96,c:"#f5f7fa"}]}/>:null}
 {t>=21.0&&t<23.6?<B k={pop(t,21.1)} frame="#8ac8e8" lines={[{t:"FIGURES FROM GAZA'S",s:82,c:"#a8d8f0"},{t:"LOCAL AUTHORITIES",s:88,c:"#f5f7fa"}]}/>:null}
 {t>=23.6?<B k={pop(t,23.7)} frame="#c96a4a" lines={[{t:"NOT INDEPENDENTLY",s:92,c:"#ffb08a"},{t:"VERIFIED",s:124,c:"#f5f7fa"}]}/>:null}
</>);
const S6=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(25.49,35.7)} impacts={[[25.6,0.08],[27.2,0.1],[29.5,0.09],[33.4,0.09]]}/><Lights warm="#cfe8f4"/>
 <Floor kind="tile" a="#2c3e4a" b="#22323c" unit={2.6} w={58} d={48}/><Backdrop/><Truck x={-1.5}/><Tent x={6.2} z={-8.4}/><Tent x={-7.2} z={-8.6} s={0.9}/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={official} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.2} look={neighbour} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<27.1?<B k={pop(t,25.6)} frame="#8ac8e8" lines={[{t:"ISRAEL'S COGAT",s:100,c:"#a8d8f0"},{t:"SAYS",s:112,c:"#f5f7fa"}]}/>:null}
 {t>=27.1&&t<29.4?<B k={pop(t,27.2)} frame="#e8b84a" lines={[{t:"114,000+ TENTS",s:112,c:"#ffd36a"},{t:"ENTERED GAZA",s:100,c:"#f5f7fa"}]}/>:null}
 {t>=29.4&&t<33.2?<B k={pop(t,29.5)} frame="#8ac8e8" lines={[{t:"9,700 TRUCKLOADS",s:100,c:"#a8d8f0"},{t:"WINTER SUPPLIES",s:96,c:"#f5f7fa"}]}/>:null}
 {t>=33.2?<B k={pop(t,33.35)} frame="#e8b84a" lines={[{t:"67,000 MORE TENTS",s:96,c:"#ffd36a"},{t:"APPROVED",s:112,c:"#f5f7fa"}]}/>:null}
</>);
const S7=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(35.7,41.56)} impacts={[[35.8,0.08],[37.2,0.1],[39.5,0.09]]}/><Lights warm="#e8dcc8"/>
 <Floor kind="tile" a="#2c2c3e" b="#222232" unit={2.6} w={58} d={48}/><Backdrop/><Wall/><Tent x={3.4} z={-7.6}/><Tent x={7.0} z={-8.4} s={0.9}/><Rain t={t} n={18}/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={rescuer} f={f} pose={{mood:"worry",arms:"chest",lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.2} look={neighbour} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<37.1?<B k={pop(t,35.85)} frame="#8ac8e8" lines={[{t:"DECEMBER 7",s:116,c:"#a8d8f0"},{t:"EASTERN GAZA CITY",s:88,c:"#f5f7fa"}]}/>:null}
 {t>=37.1&&t<39.4?<B k={pop(t,37.2)} frame="#c96a4a" lines={[{t:"A WALL COLLAPSED",s:96,c:"#ffb08a"},{t:"ONTO TENTS",s:108,c:"#f5f7fa"}]}/>:null}
 {t>=39.4?<B k={pop(t,39.55)} frame="#f5efe0" lines={[{t:"ONE WOMAN KILLED",s:96,c:"#ffd36a"},{t:"OTHERS INJURED",s:100,c:"#f5f7fa"}]}/>:null}
</>);
const S8=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(41.56,46.08)} impacts={[[41.7,0.09],[44.9,0.08]]}/><Lights warm="#ffe9c4"/>
 <Floor kind="tile" a="#2c2c3e" b="#222232" unit={2.6} w={60} d={52}/><Backdrop/><Candles/><Stars p={[0,10.5,-12]} s={[26,10]} t={t}/>
 <StreetLamp p={[-8.4,0,-3.6]}/><StreetLamp p={[8.4,0,-3.6]}/>
 <Person p={[-2.7,0,-0.9]} h={4.2} look={neighbour} f={f} pose={{mood:"worry",arms:"chest",lookX:0.4}}/>
 <Person p={[2.7,0,-0.9]} h={4.3} look={rescuer} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.4}}/>
 {t<44.65?<B k={pop(t,41.7)} frame="#8ac8e8" lines={[{t:"WINTER IS ARRIVING",s:88,c:"#a8d8f0"},{t:"SHELTER IS THE EMERGENCY",s:72,c:"#f5f7fa"}]}/>:null}
 {t>=44.65?<group position={[0,8.2,-5.2]} scale={[pop(t,44.8),pop(t,44.8),1]}><Sign p={[0,0,0]} s={[12.6,2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c"/></group>:null}
</>);

const CUTS=[0,2.82,7.97,14.49,19.13,25.49,35.7,41.56,46.08];
export const FbV74: React.FC = () => {
  const f=useCurrentFrame(), t=f/FPS;
  return (
    <AbsoluteFill style={{background:"#000"}}>
      <Audio src={staticFile("mix.wav")}/>
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1e2a30">{(c)=><S1 {...c}/>}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#18242e" trans="flash">{(c)=><S2 {...c}/>}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#2a2820">{(c)=><S3 {...c}/>}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1e2a30" trans="zoom">{(c)=><S4 {...c}/>}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#14222e">{(c)=><S5 {...c}/>}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#16262e" trans="flash">{(c)=><S6 {...c}/>}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#1a1a2c">{(c)=><S7 {...c}/>}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#1a1a2c" trans="zoom">{(c)=><S8 {...c}/>}</Scene>
      <Grade t={t} shaft={false} tint="rgba(140,180,220,.05)"/>
      <Captions/>
    </AbsoluteFill>
  );
};
