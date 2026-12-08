// FB REEL #70 — "30 Years. She Walked Out in Her Daughter's Clothes."
// FB 04:00 slot 9 Dec, premake 9 Dec 2026. Jessica Lancini, 44, former
// psychiatrist, 30 years for killing her husband; escaped Haren prison,
// Brussels, Sunday 6 Dec after swapping clothes with her 15-year-old
// daughter in a private visiting room, walked out with boyfriend and
// another daughter, left the 15-year-old inside (minor NOT identified,
// not depicted). Car found Couvin ~115 km south near France ~90 min
// later. Most-wanted Belgium + Europe, still on run Tue 8 Dec. Final
// appeal rejected 2 Dec. Verified: Reuters + CNN/AP. Hook-first,
// payoff (swap / daughter locked inside) middle ~13.5-19.4 s.
// 9:16 720x1280 30fps, 1250 frames (41.58 s). Production only.
// CUTS=[0,2.92,7.83,13.51,19.40,25.19,31.77,35.71,41.58]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, Calendar, Clock, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant, Chair } from "../style/props";
import { Cam, Key, Stars, StreetLamp, Taxi, Barrier } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";


const woman: Look = { skin: "#e8b98d", body: "#b3122e", outfit: "blazer", shirt: "#f5f7fa", hair: "bob", hairColor: "#2a1a12", shoe: "#0c0c12" };
const inmate: Look = { skin: "#e8b98d", body: "#6a7280", outfit: "hoodie", shirt: "#8a929e", hair: "bob", hairColor: "#2a1a12", shoe: "#0c0c12" };
const boyfriend: Look = { skin: "#c98f5f", body: "#1c1c26", outfit: "leather", shirt: "#2a2a3a", hair: "short", hairColor: "#0c0c12", shoe: "#0c0c12" };
const guard: Look = { skin: "#d9a06a", body: "#1e3a5c", outfit: "suit", shirt: "#cfe0f4", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const lawyer: Look = { skin: "#e8b98d", body: "#2a2a3a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };
const official: Look = { skin: "#a8764a", body: "#3a2a4a", outfit: "blazer", shirt: "#f5f7fa", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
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


const PrisonWall = ({gate=0}:{gate?:number}) => (<group position={[0,0,-8.8]}>
 <Box p={[-7.5,4.5,0]} s={[13,9,1.6]} color="#8a7a68" line={1}/>
 <Box p={[7.5,4.5,0]} s={[13,9,1.6]} color="#7d6e5e" line={1}/>
 <Box p={[0,8.2,0]} s={[4.4,1.6,1.6]} color="#6e6050" line={1}/>
 {[-9,-6,6,9].map(x=>(<group key={x} position={[x,6.2,0.85]}>
   <Box p={[0,0,0]} s={[1.5,2.0,0.14]} color="#1c2632" line={1}/>
   {[-0.45,0,0.45].map(bx=><Box key={bx} p={[bx,0,0.12]} s={[0.12,2.0,0.1]} color="#c8ccd4" line={0}/>)}
 </group>))}
 <group position={[-2.1,0,0.4]} rotation={[0,-gate*1.9,0]}>
   {[-1.6,-0.8,0,0.8,1.6].map((bx,i)=><Box key={i} p={[bx+2.1,3.4,0]} s={[0.16,6.8,0.16]} color="#3a4250" line={0}/>)}
   <Box p={[2.1,6.6,0]} s={[4.2,0.3,0.2]} color="#3a4250" line={1}/>
   <Box p={[2.1,0.4,0]} s={[4.2,0.3,0.2]} color="#3a4250" line={1}/>
 </group>
</group>);
const Bars = ({x=0,z=-4.6}:{x?:number;z?:number}) => (<group position={[x,0,z]}>
 {[-3.2,-2.4,-1.6,-0.8,0,0.8,1.6,2.4,3.2].map(bx=><Box key={bx} p={[bx,3.6,0]} s={[0.18,7.2,0.18]} color="#454e5e" line={0}/>)}
 <Box p={[0,7.1,0]} s={[7.2,0.35,0.25]} color="#333c4a" line={1}/>
 <Box p={[0,0.25,0]} s={[7.2,0.35,0.25]} color="#333c4a" line={1}/>
</group>);
const CoatStand = ({x,color}:{x:number;color:string}) => (<group position={[x,0,-3.2]}>
 <Box p={[0,2.0,0]} s={[0.16,4.0,0.16]} color="#5e4630" line={1}/>
 <Box p={[0,3.1,0.15]} s={[1.7,2.3,0.4]} color={color} line={1}/>
 <Box p={[0,4.35,0.15]} s={[1.1,0.35,0.42]} color={color} line={1}/>
</group>);
const K=(a:number,b:number):Key[]=>[{t:a,pos:[0,4.4,11.6],look:[0,4.5,-6],fov:60},{t:b,pos:[0,4.2,10.2],look:[0,4.5,-6],fov:58}];

const S1=({t,f}:Ctx)=>{const wk=seg(t,0.2,2.8); return (<>
 <Cam t={t} keys={K(0,2.92)} impacts={[[0.3,0.12],[1.3,0.1]]}/><Lights warm="#ffe9c4"/>
 <Floor kind="tile" a="#3e3a34" b="#322e28" unit={2.6} w={58} d={48}/><PrisonWall gate={seg(t,0.1,1.2)}/>
 <StreetLamp p={[-8.2,0,-3.4]}/><StreetLamp p={[8.2,0,-3.4]}/>
 <Person p={[lerp(-0.6,1.2,wk),0,-1.2]} h={4.4} look={woman} f={f} pose={{mood:"deadpan",arms:"down",walk:wk*7,speed:0.8,lookX:0.2}}/>
 <Person p={[-2.8,0,-1.6]} h={4.3} look={guard} f={f} pose={{mood:"shock",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:0.6}}/>
 {t<1.18?<B k={pop(t,0.05)} frame="#e23b3b" lines={[{t:"30 YEARS",s:150,c:"#ffd36a"},{t:"FOR MURDER",s:112,c:"#f5f7fa"}]}/>:null}
 {t>=1.18?<B k={pop(t,1.25)} frame="#e8b84a" lines={[{t:"SHE WALKED OUT",s:104,c:"#ffd36a"},{t:"IN HER DAUGHTER'S CLOTHES",s:68,c:"#f5f7fa"}]}/>:null}
</>);};
const S2=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(2.92,7.83)} impacts={[[3.0,0.08],[5.0,0.08],[6.9,0.08]]}/><Lights warm="#d8e4f0"/>
 <Floor kind="tile" a="#2c3440" b="#222a34" unit={2.6} w={58} d={48}/><PrisonWall/><Bars z={-5.6}/>
 <Person p={[0,0,-2.2]} h={4.4} look={inmate} f={f} pose={{mood:"deadpan",arms:"chest",lookX:0}}/>
 <Person p={[-2.7,0,-1.0]} h={4.3} look={guard} f={f} pose={{mood:"deadpan",arms:"down",lookX:0.5}}/>
 <Person p={[2.7,0,-1.0]} h={4.3} look={lawyer} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<4.6?<B k={pop(t,3.0)} frame="#8ac8e8" lines={[{t:"JESSICA LANCINI",s:96,c:"#a8d8f0"},{t:"AGE 44",s:124,c:"#f5f7fa"}]}/>:null}
 {t>=4.6&&t<6.1?<B k={pop(t,4.7)} frame="#e8b84a" lines={[{t:"FORMER",s:104,c:"#ffd36a"},{t:"PSYCHIATRIST",s:96,c:"#f5f7fa"}]}/>:null}
 {t>=6.1?<B k={pop(t,6.2)} frame="#e23b3b" lines={[{t:"SERVING 30 YEARS",s:88,c:"#ffb08a"},{t:"KILLING HER HUSBAND",s:80,c:"#f5f7fa"}]}/>:null}
</>);
const S3=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(7.83,13.51)} impacts={[[7.9,0.08],[9.4,0.08],[11.2,0.09]]}/><Lights warm="#ffe9c4"/>
 <Floor kind="tile" a="#3a342c" b="#2e2a24" unit={2.6} w={58} d={48}/><PrisonWall/>
 <Chair p={[-2.2,0,-3.6]} color="#4a5a7a"/><Chair p={[2.2,0,-3.6]} color="#7a4a5a"/>
 <CoatStand x={-4.0} color="#6a7280"/><CoatStand x={4.0} color="#b3122e"/>
 <Person p={[-1.6,0,-1.4]} h={4.4} look={inmate} f={f} pose={{mood:"deadpan",arms:"chest",lookX:0.4}}/>
 <Person p={[2.6,0,-1.2]} h={4.3} look={guard} f={f} pose={{mood:"deadpan",arms:"down",lookX:-0.5}}/>
 {t<9.3?<B k={pop(t,7.9)} frame="#e8b84a" lines={[{t:"SUNDAY AFTERNOON",s:88,c:"#ffd36a"},{t:"HAREN PRISON, BRUSSELS",s:72,c:"#f5f7fa"}]}/>:null}
 {t>=9.3&&t<11.1?<B k={pop(t,9.4)} frame="#8ac8e8" lines={[{t:"SHE MET HER",s:100,c:"#a8d8f0"},{t:"15-YEAR-OLD DAUGHTER",s:76,c:"#f5f7fa"}]}/>:null}
 {t>=11.1?<B k={pop(t,11.2)} frame="#c96a4a" lines={[{t:"PRIVATE",s:112,c:"#ffb08a"},{t:"VISITING ROOM",s:96,c:"#f5f7fa"}]}/>:null}
</>);
const S4=({t,f}:Ctx)=>{const wk=seg(t,14.9,17.4); return (<>
 <Cam t={t} keys={K(13.51,19.40)} impacts={[[13.6,0.1],[14.0,0.12],[17.6,0.12]]}/><Lights warm="#ffe9c4"/>
 <Floor kind="tile" a="#342e3a" b="#2a2430" unit={2.6} w={58} d={48}/><PrisonWall gate={seg(t,14.6,15.6)}/>
 <CoatStand x={-4.0} color="#6a7280"/><CoatStand x={4.0} color="#b3122e"/>
 <Person p={[lerp(-1.2,1.6,wk),0,-1.2]} h={4.4} look={woman} f={f} pose={{mood:"deadpan",arms:"down",walk:wk*7,speed:wk<1?0.85:0,lookX:0.3}}/>
 <Person p={[2.9,0,-2.2]} h={4.3} look={boyfriend} f={f} pose={{mood:"deadpan",arms:"down",lookX:-0.4}}/>
 {t<14.85?<B k={pop(t,13.6)} frame="#e23b3b" lines={[{t:"THEY SWAPPED",s:104,c:"#ffd36a"},{t:"CLOTHES",s:140,c:"#f5f7fa"}]}/>:null}
 {t>=14.85&&t<17.42?<B k={pop(t,14.95)} frame="#e8b84a" lines={[{t:"SHE WALKED OUT",s:100,c:"#ffd36a"},{t:"WITH HER BOYFRIEND",s:84,c:"#f5f7fa"}]}/>:null}
 {t>=17.42?<B k={pop(t,17.5)} frame="#8ac8e8" lines={[{t:"HER DAUGHTER",s:104,c:"#a8d8f0"},{t:"STAYED LOCKED INSIDE",s:76,c:"#f5f7fa"}]}/>:null}
</>);};
const S5=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(19.40,25.19)} impacts={[[19.5,0.09],[20.6,0.08],[22.8,0.1]]}/><Lights warm="#d8e8f4"/>
 <Floor kind="tile" a="#26323e" b="#1e2832" unit={2.6} w={58} d={48}/>
 <Box p={[0,3.2,-11]} s={[34,6.4,1.6]} color="#2e4a34" line={1}/>
 <Taxi p={[0,0,-4.0]} rotY={0.35} color="#c23b4a"/><StreetLamp p={[-7.6,0,-3.2]}/><StreetLamp p={[7.6,0,-3.2]}/><Plant p={[-5.8,0,-2.2]}/><Plant p={[5.8,0,-2.2]}/><Barrier p={[-4.6,0,-3.0]}/><Barrier p={[4.6,0,-3.0]}/>
 <Person p={[-2.9,0,-0.9]} h={4.3} look={guard} f={f} pose={{mood:"shock",arms:"point",armK:0.9,armR:[0.9,0.4],lookX:0.5}}/>
 <Person p={[2.9,0,-0.9]} h={4.3} look={official} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<20.4?<B k={pop(t,19.5)} frame="#e8b84a" lines={[{t:"90 MINUTES LATER",s:92,c:"#ffd36a"},{t:"CAR FOUND",s:116,c:"#f5f7fa"}]}/>:null}
 {t>=20.4&&t<22.6?<B k={pop(t,20.5)} frame="#8ac8e8" lines={[{t:"GETAWAY CAR",s:104,c:"#a8d8f0"},{t:"IN COUVIN",s:112,c:"#f5f7fa"}]}/>:null}
 {t>=22.6?<B k={pop(t,22.7)} frame="#e23b3b" lines={[{t:"115 KM SOUTH",s:112,c:"#ffb08a"},{t:"NEAR FRANCE",s:104,c:"#f5f7fa"}]}/>:null}
</>);
const S6=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(25.19,31.77)} impacts={[[25.3,0.08],[27.2,0.1],[28.6,0.12]]}/><Lights warm="#ffe9c4"/>
 <Floor kind="tile" a="#2c2c3e" b="#222232" unit={2.6} w={58} d={48}/><PrisonWall/>
 <Stars p={[0,10.5,-12]} s={[26,10]} t={t}/>
 <Person p={[0,0,-2.0]} h={4.4} look={official} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:0}}/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={guard} f={f} pose={{mood:"worry",arms:"chest",lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.3} look={lawyer} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<27.1?<B k={pop(t,25.3)} frame="#8ac8e8" lines={[{t:"PRISON SPOKESPERSON",s:76,c:"#a8d8f0"},{t:"'METICULOUSLY PLANNED'",s:68,c:"#f5f7fa"}]}/>:null}
 {t>=27.1&&t<28.5?<B k={pop(t,27.2)} frame="#e8b84a" lines={[{t:"NOW ON THE",s:100,c:"#ffd36a"},{t:"MOST-WANTED LISTS",s:88,c:"#f5f7fa"}]}/>:null}
 {t>=28.5?<B k={pop(t,28.6)} frame="#e23b3b" lines={[{t:"BELGIUM + EUROPE",s:96,c:"#ffb08a"},{t:"MOST WANTED",s:116,c:"#f5f7fa"}]}/>:null}
</>);
const S7=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(31.77,35.71)} impacts={[[31.9,0.09],[33.4,0.09],[35.2,0.1]]}/><Lights warm="#d8e4f0"/>
 <Floor kind="tile" a="#33302a" b="#282520" unit={2.6} w={58} d={48}/><PrisonWall/>
 <Calendar p={[-4.1,4.6,-5.4]} month="DEC" day="2" s={2.2}/>
 <Person p={[0,0,-2.0]} h={4.4} look={lawyer} f={f} pose={{mood:"deadpan",arms:"chest",lookX:0}}/>
 <Person p={[2.7,0,-0.9]} h={4.4} look={woman} f={f} pose={{mood:"deadpan",arms:"down",lookX:-0.4}}/>
 {t<33.3?<B k={pop(t,31.9)} frame="#e8b84a" lines={[{t:"FINAL APPEAL",s:104,c:"#ffd36a"},{t:"REJECTED",s:124,c:"#f5f7fa"}]}/>:null}
 {t>=33.3&&t<35.1?<B k={pop(t,33.4)} frame="#8ac8e8" lines={[{t:"DECEMBER 2",s:116,c:"#a8d8f0"},{t:"DAYS BEFORE",s:100,c:"#f5f7fa"}]}/>:null}
 {t>=35.1?<B k={pop(t,35.2)} frame="#e23b3b" lines={[{t:"SHE VANISHED",s:112,c:"#ffb08a"},{t:"DAYS LATER",s:100,c:"#f5f7fa"}]}/>:null}
</>);
const S8=({t,f}:Ctx)=>{const wk=seg(t,38.5,40.2); return (<>
 <Cam t={t} keys={K(35.71,41.58)} impacts={[[35.9,0.08],[37.0,0.09],[38.6,0.11]]}/><Lights warm="#ffe9c4"/>
 <Floor kind="tile" a="#2c2c3e" b="#222232" unit={2.6} w={60} d={52}/><PrisonWall gate={1}/>
 <Stars p={[0,10.5,-12]} s={[26,10]} t={t}/>
 <Clock p={[4.3,5.2,-5.4]} r={1.1} t={t} speed={2}/>
 <StreetLamp p={[-8.4,0,-3.6]}/><StreetLamp p={[8.4,0,-3.6]}/>
 <Person p={[-2.9,0,-0.9]} h={4.3} look={lawyer} f={f} pose={{mood:"worry",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:0.5}}/>
 <Person p={[lerp(1.0,2.8,wk),0,-1.4]} h={4.4} look={woman} f={f} pose={{mood:"deadpan",arms:"down",walk:wk*6,speed:wk>0&&wk<1?0.8:0,lookX:0.4}}/>
 {t<37.0?<B k={pop(t,35.9)} frame="#8ac8e8" lines={[{t:"LAWYER: SURRENDER",s:88,c:"#a8d8f0"},{t:"BY TUESDAY NOON",s:92,c:"#f5f7fa"}]}/>:null}
 {t>=37.0&&t<40.3?<B k={pop(t,38.6)} frame="#e23b3b" lines={[{t:"TUESDAY:",s:112,c:"#ffd36a"},{t:"STILL ON THE RUN",s:96,c:"#f5f7fa"}]}/>:null}
 {t>=40.3?<group position={[0,8.2,-5.2]} scale={[pop(t,40.45),pop(t,40.45),1]}><Sign p={[0,0,0]} s={[12.6,2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c"/></group>:null}
</>);};

const CUTS=[0,2.92,7.83,13.51,19.40,25.19,31.77,35.71,41.58];
export const FbV70: React.FC = () => {
  const f=useCurrentFrame(), t=f/FPS;
  return (
    <AbsoluteFill style={{background:"#000"}}>
      <Audio src={staticFile("mix.wav")}/>
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#241e18">{(c)=><S1 {...c}/>}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#18202a" trans="flash">{(c)=><S2 {...c}/>}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#2a241c">{(c)=><S3 {...c}/>}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#221a2a" trans="zoom">{(c)=><S4 {...c}/>}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#16222e">{(c)=><S5 {...c}/>}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#1a1a2c">{(c)=><S6 {...c}/>}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#24211a" trans="zoom">{(c)=><S7 {...c}/>}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#1a1a2c" trans="zoom">{(c)=><S8 {...c}/>}</Scene>
      <Grade t={t} shaft={false} tint="rgba(220,180,140,.05)"/>
      <Captions/>
    </AbsoluteFill>
  );
};
