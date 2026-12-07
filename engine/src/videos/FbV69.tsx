// FB REEL #69 — "5 Children. One Family. One Landslide."
// FB 02:00 slot (9 Dec), premake 8 Dec 2026. Heavy El Nino-linked rain,
// landslide buried family home in Nuevo Israel, Santo Domingo de los
// Tsachilas, Ecuador, Saturday night; 5 children same family died, other
// family rescued; ages 2-14 local-media reported, unconfirmed; 3 days
// mourning. Manabi/San Vicente stream swept people away, >=3 bodies
// recovered, others missing. 2,500+ severe-weather events since late Aug.
// Verified 8 Dec 2026: AP + Al Jazeera (>=2 independent). Respectful, no
// graphic detail, no depiction of victims. Hook-first, payoff middle.
// 9:16 720x1280 30fps, 1310 frames (43.59 s). Production only.
// CUTS=[0,4.24,10.13,17.22,23.72,30.06,33.17,40.08,43.59]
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
const Hills = () => (<>
 <Box p={[-7,2.2,-11]} s={[14,4.4,2]} color="#2e4a34" line={1}/>
 <Box p={[7.5,3.0,-12]} s={[15,6,2]} color="#243e2c" line={1}/>
 <Box p={[0,0.35,-7]} s={[30,0.7,6]} color="#4a3a28" line={0}/>
</>);
const House = ({x=0,z=-8.6,tilt=0}:{x?:number;z?:number;tilt?:number}) => (<group position={[x,0,z]} rotation={[0,0,tilt]}>
 <Box p={[0,2.3,0]} s={[7.2,4.6,2.2]} color="#e8dcc0" line={1}/>
 <group position={[0,5.3,0]} rotation={[0,0,0.6]}><Box p={[-2,0,0]} s={[5,0.45,2.9]} color="#8c4a34" line={1}/></group>
 <group position={[0,5.3,0]} rotation={[0,0,-0.6]}><Box p={[2,0,0]} s={[5,0.45,2.9]} color="#8c4a34" line={1}/></group>
 <Box p={[0,1.6,1.16]} s={[1.6,3.2,0.14]} color="#5e3d24" line={1}/>
 <Box p={[-2.4,2.9,1.16]} s={[1.5,1.5,0.14]} color="#ffe9a8" line={1}/>
 <Box p={[2.4,2.9,1.16]} s={[1.5,1.5,0.14]} color="#ffe9a8" line={1}/>
</group>);
const Mud = ({x=0}:{x?:number}) => (<group position={[x,0,-6.4]}>
 <Box p={[0,0.9,0]} s={[11,1.8,2.6]} color="#5e4630" line={1}/>
 <Box p={[-2.5,1.9,0]} s={[6,1.4,2.2]} color="#6e543a" line={1}/>
 <Box p={[2.8,1.6,0.4]} s={[4.5,1.1,2]} color="#4e3a28" line={1}/>
</group>);
const Candles = () => (<>
 {[-3.6,-1.8,0,1.8,3.6].map((x,i)=>(<group key={x} position={[x,0,-3.4]}>
   <Box p={[0,0.75,0]} s={[0.55,1.5,0.55]} color="#f5efe0" line={1}/>
   <Glow p={[0,1.85,0.2]} r={0.55} color="#ffb84a" o={0.8}/>
 </group>))}
</>);
const Stream = ({t}:{t:number}) => (<>
 <Box p={[0,0.55,-6.2]} s={[30,1.1,5]} color="#2a6a9c" line={0}/>
 {[0,1,2].map(i=><Box key={i} p={[-8+((t*3+i*6)%16),1.18,-5.2-i*0.9]} s={[3.2,0.16,0.5]} color="#cfeaf8" line={0}/>)}
</>);
const K=(a:number,b:number):Key[]=>[{t:a,pos:[0,4.4,11.6],look:[0,4.5,-6],fov:60},{t:b,pos:[0,4.2,10.2],look:[0,4.5,-6],fov:58}];

const S1=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(0,4.24)} impacts={[[0.3,0.1]]}/><Lights warm="#cfe0ee"/>
 <Floor kind="tile" a="#33413a" b="#28342e" unit={2.6} w={58} d={48}/><Hills/><House tilt={-0.04}/><Mud/><Rain t={t}/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={rescuer} f={f} pose={{mood:"worry",arms:"chest",lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.2} look={neighbour} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<2.2?<B k={pop(t,0.1)} frame="#e8b84a" lines={[{t:"5 CHILDREN",s:132,c:"#ffd36a"},{t:"ONE FAMILY",s:112,c:"#f5f7fa"}]}/>:null}
 {t>=2.2?<B k={pop(t,2.3)} frame="#c96a4a" lines={[{t:"ONE LANDSLIDE",s:104,c:"#ffb08a"},{t:"ECUADOR",s:112,c:"#f5f7fa"}]}/>:null}
</>);
const S2=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(4.24,10.13)} impacts={[[4.4,0.08],[7.0,0.08]]}/><Lights warm="#cfe0ee"/>
 <Floor kind="tile" a="#2c3a44" b="#222e36" unit={2.6} w={58} d={48}/><Hills/><House x={-2}/><Rain t={t} n={34}/>
 <StreetLamp p={[7.8,0,-3.6]}/><Plant p={[6.4,0,-2.4]}/>
 <Person p={[2.7,0,-0.9]} h={4.2} look={neighbour} f={f} pose={{mood:"worry",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:-0.5}}/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={elder} f={f} pose={{mood:"worry",arms:"chest",lookX:0.5}}/>
 {t<6.9?<B k={pop(t,4.4)} frame="#8ac8e8" lines={[{t:"HEAVY RAIN",s:112,c:"#a8d8f0"},{t:"EL NIÑO LINKED",s:92,c:"#f5f7fa"}]}/>:null}
 {t>=6.9?<B k={pop(t,7.0)} frame="#e8b84a" lines={[{t:"NUEVO ISRAEL",s:104,c:"#ffd36a"},{t:"SATURDAY NIGHT",s:88,c:"#f5f7fa"}]}/>:null}
</>);
const S3=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(10.13,17.22)} impacts={[[10.3,0.08],[11.4,0.12],[15.0,0.09]]}/><Lights warm="#e8dcc8"/>
 <Floor kind="tile" a="#3e3428" b="#30281e" unit={2.6} w={58} d={48}/><Hills/><House tilt={-0.06}/><Mud/><Rain t={t} n={18}/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={rescuer} f={f} pose={{mood:"worry",arms:"point",armK:0.9,armR:[0.9,0.4],lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.3} look={rescuer} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 <Box p={[-1.9,1.0,-2.2]} s={[0.16,2.0,0.16]} color="#8c6a44" line={1}/>
 {t<11.9?<B k={pop(t,10.3)} frame="#ffd36a" lines={[{t:"A SOUND LIKE",s:96,c:"#ffd36a"},{t:"THUNDER",s:124,c:"#f5f7fa"}]}/>:null}
 {t>=11.9&&t<14.9?<B k={pop(t,12.0)} frame="#8ac8e8" lines={[{t:"RESCUE CREWS",s:100,c:"#a8d8f0"},{t:"DUG THROUGH MUD",s:88,c:"#f5f7fa"}]}/>:null}
 {t>=14.9?<B k={pop(t,15.0)} frame="#c96a4a" lines={[{t:"OTHERS SAVED",s:104,c:"#ffb08a"},{t:"FIVE DID NOT SURVIVE",s:72,c:"#f5f7fa"}]}/>:null}
</>);
const S4=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(17.22,23.72)} impacts={[[17.4,0.08],[20.0,0.08],[22.6,0.09]]}/><Lights warm="#ffe9c4"/>
 <Floor kind="tile" a="#2c2c3e" b="#222232" unit={2.6} w={58} d={48}/><Hills/><Candles/>
 <Stars p={[0,10.5,-12]} s={[26,10]} t={t}/>
 <Person p={[-2.7,0,-0.9]} h={4.2} look={neighbour} f={f} pose={{mood:"worry",arms:"chest",lookX:0.4}}/>
 <Person p={[2.7,0,-0.9]} h={4.3} look={elder} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.4}}/>
 {t<19.9?<B k={pop(t,17.4)} frame="#e8b84a" lines={[{t:"REPORTED AGES",s:96,c:"#ffd36a"},{t:"2 TO 14",s:128,c:"#f5f7fa"}]}/>:null}
 {t>=19.9&&t<22.5?<B k={pop(t,20.0)} frame="#8ac8e8" lines={[{t:"NOT YET",s:104,c:"#a8d8f0"},{t:"CONFIRMED",s:112,c:"#f5f7fa"}]}/>:null}
 {t>=22.5?<B k={pop(t,22.6)} frame="#f5efe0" lines={[{t:"3 DAYS OF",s:104,c:"#ffd36a"},{t:"MOURNING",s:120,c:"#f5f7fa"}]}/>:null}
</>);
const S5=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(23.72,30.06)} impacts={[[23.9,0.09],[26.8,0.09],[29.4,0.1]]}/><Lights warm="#cfe8f4"/>
 <Floor kind="tile" a="#27404e" b="#1e323e" unit={2.6} w={58} d={48}/><Hills/><Stream t={t}/><Rain t={t} n={30}/>
 <House x={-5.5} z={-9.4}/><House x={5.5} z={-9.4}/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={rescuer} f={f} pose={{mood:"worry",arms:"point",armK:0.9,armR:[0.9,0.4],lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.2} look={neighbour} f={f} pose={{mood:"shock",arms:"chest",lookX:-0.5}}/>
 {t<25.5?<B k={pop(t,23.9)} frame="#8ac8e8" lines={[{t:"RAIN STRUCK",s:104,c:"#a8d8f0"},{t:"ELSEWHERE TOO",s:96,c:"#f5f7fa"}]}/>:null}
 {t>=25.5&&t<28.7?<B k={pop(t,25.6)} frame="#e8b84a" lines={[{t:"MANABÍ COAST",s:104,c:"#ffd36a"},{t:"SAN VICENTE",s:100,c:"#f5f7fa"}]}/>:null}
 {t>=28.7?<B k={pop(t,28.8)} frame="#c96a4a" lines={[{t:"STREAM OVERFLOWED",s:84,c:"#ffb08a"},{t:"PEOPLE SWEPT AWAY",s:84,c:"#f5f7fa"}]}/>:null}
</>);
const S6=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(30.06,33.17)} impacts={[[30.2,0.09],[32.3,0.09]]}/><Lights warm="#e8dcc8"/>
 <Floor kind="tile" a="#2c3644" b="#222a36" unit={2.6} w={58} d={48}/><Hills/><Stream t={t}/><Rain t={t} n={16}/>
 <Person p={[0,0,-2.0]} h={4.4} look={rescuer} f={f} pose={{mood:"worry",arms:"chest",lookX:0}}/>
 <Person p={[-2.7,0,-0.9]} h={4.2} look={neighbour} f={f} pose={{mood:"worry",arms:"chest",lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.3} look={elder} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<31.7?<B k={pop(t,30.2)} frame="#c96a4a" lines={[{t:"AT LEAST 3",s:112,c:"#ffb08a"},{t:"BODIES RECOVERED",s:80,c:"#f5f7fa"}]}/>:null}
 {t>=31.7?<B k={pop(t,31.8)} frame="#8ac8e8" lines={[{t:"OTHERS STILL",s:104,c:"#a8d8f0"},{t:"MISSING",s:124,c:"#f5f7fa"}]}/>:null}
</>);
const S7=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(33.17,40.08)} impacts={[[33.4,0.08],[35.3,0.11],[38.8,0.08]]}/><Lights warm="#d8e8f4"/>
 <Floor kind="tile" a="#24384a" b="#1c2c3a" unit={2.6} w={58} d={48}/><Hills/><Rain t={t} n={24}/><Stream t={t}/>
 <Person p={[0,0,-2.0]} h={4.4} look={official} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:0}}/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={rescuer} f={f} pose={{mood:"worry",arms:"down",lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.2} look={neighbour} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<35.2?<B k={pop(t,33.4)} frame="#8ac8e8" lines={[{t:"EL NIÑO LINKED",s:96,c:"#a8d8f0"},{t:"TO THE DELUGE",s:96,c:"#f5f7fa"}]}/>:null}
 {t>=35.2&&t<38.6?<B k={pop(t,35.3)} frame="#e8b84a" lines={[{t:"2,500+ EVENTS",s:108,c:"#ffd36a"},{t:"FLOODS + LANDSLIDES",s:76,c:"#f5f7fa"}]}/>:null}
 {t>=38.6?<B k={pop(t,38.7)} frame="#c96a4a" lines={[{t:"SINCE LATE",s:104,c:"#ffb08a"},{t:"AUGUST",s:120,c:"#f5f7fa"}]}/>:null}
</>);
const S8=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(40.08,43.59)} impacts={[[40.3,0.09],[42.6,0.08]]}/><Lights warm="#ffe9c4"/>
 <Floor kind="tile" a="#2c2c3e" b="#222232" unit={2.6} w={60} d={52}/><Hills/><Candles/><Stars p={[0,10.5,-12]} s={[26,10]} t={t}/>
 <StreetLamp p={[-8.4,0,-3.6]}/><StreetLamp p={[8.4,0,-3.6]}/>
 <Person p={[-2.7,0,-0.9]} h={4.2} look={neighbour} f={f} pose={{mood:"worry",arms:"chest",lookX:0.4}}/>
 <Person p={[2.7,0,-0.9]} h={4.3} look={rescuer} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.4}}/>
 {t<42.4?<B k={pop(t,40.3)} frame="#e8b84a" lines={[{t:"EXTREME",s:120,c:"#ffd36a"},{t:"CAUTION URGED",s:96,c:"#f5f7fa"}]}/>:null}
 {t>=42.4?<group position={[0,8.2,-5.2]} scale={[pop(t,42.55),pop(t,42.55),1]}><Sign p={[0,0,0]} s={[12.6,2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c"/></group>:null}
</>);

const CUTS=[0,4.24,10.13,17.22,23.72,30.06,33.17,40.08,43.59];
export const FbV69: React.FC = () => {
  const f=useCurrentFrame(), t=f/FPS;
  return (
    <AbsoluteFill style={{background:"#000"}}>
      <Audio src={staticFile("mix.wav")}/>
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1e2a30">{(c)=><S1 {...c}/>}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#18242e" trans="flash">{(c)=><S2 {...c}/>}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#2a241c">{(c)=><S3 {...c}/>}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1a1a2c" trans="zoom">{(c)=><S4 {...c}/>}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#16262e">{(c)=><S5 {...c}/>}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#1c222c" trans="zoom">{(c)=><S6 {...c}/>}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#14222e">{(c)=><S7 {...c}/>}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#1a1a2c" trans="zoom">{(c)=><S8 {...c}/>}</Scene>
      <Grade t={t} shaft={false} tint="rgba(140,180,220,.05)"/>
      <Captions/>
    </AbsoluteFill>
  );
};
