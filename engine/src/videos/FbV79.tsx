// FB REEL #79 — "7 Offsides. One Half."
// FB 22:00 slot (9 Dec), premake 9 Dec 2026. Dallas Cowboys lost 36-10
// to Seattle Seahawks, Monday Night Football 7 Dec 2026 at Lumen Field.
// Seven defensive offside penalties in the first half — most by any
// team in one half this century (FOX Sports Research/ESPN; SI/CBS: most
// since at least 1977); in the first 12 weeks Dallas had 7 total
// (Athlon). Seattle 30-10 halftime, 208 rushing yards, 4 rushing TDs;
// Dallas fell to 5-8, Dak Prescott 2 interceptions. Accepted-count
// claim avoided (sources differ). Verified >=2 independent: FOX
// Sports, Sports Illustrated, Athlon Sports. Hook-first, payoff middle.
// 9:16 720x1280 30fps, 1097 frames (36.49 s). Production only.
// CUTS=[0,5.77,12.28,18.21,23.86,28.91,31.67,36.49]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor } from "../style/props";
import { Cam, Key, Stars, StreetLamp } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";


const cowboy: Look = { skin: "#8c5a3a", body: "#041e42", outfit: "shirt", shirt: "#041e42", hair: "short", hairColor: "#14141c", shoe: "#f5f7fa" };
const cowboy2: Look = { skin: "#d9a06a", body: "#869397", outfit: "shirt", shirt: "#c8ced4", hair: "short", hairColor: "#3a2a1c", shoe: "#041e42" };
const seahawk: Look = { skin: "#6e452a", body: "#002244", outfit: "shirt", shirt: "#69be28", hair: "short", hairColor: "#101018", shoe: "#f5f7fa" };
const ref: Look = { skin: "#e8b98d", body: "#f5f7fa", outfit: "shirt", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };
const fan: Look = { skin: "#c98f5f", body: "#7a1f2b", outfit: "shirt", shirt: "#a62b3a", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };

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


const Field = () => (<>
 <Box p={[0,0.32,-7.5]} s={[34,0.64,9]} color="#1e6a34" line={0}/>
 {[-9,-6,-3,0,3,6,9].map(x=><Box key={x} p={[x,0.66,-7.5]} s={[0.28,0.06,9]} color="#f5f7fa" line={0}/>)}
 <Box p={[0,0.67,-4.6]} s={[34,0.06,0.3]} color="#ffd36a" line={0}/>
</>);
const Stands = () => (<>
 <Box p={[0,7.6,-13.5]} s={[36,7.5,2]} color="#14243e" line={1}/>
 {[5.6,7.2,8.8].map(y=><Box key={y} p={[0,y,-12.4]} s={[34,0.5,0.4]} color="#2a4a7a" line={0}/>)}
 {Array.from({length:18},(_,i)=><Box key={i} p={[-15+i*1.75,6.4+(i%3)*1.6,-12.3]} s={[0.9,0.9,0.3]} color={i%3===0?"#69be28":i%3===1?"#c8ced4":"#4aa8d8"} line={0}/>)}
</>);
const GoalPost = ({x=8.6}:{x?:number}) => (<group position={[x,0,-9.5]}>
 <Box p={[0,3.4,0]} s={[0.32,6.8,0.32]} color="#ffd36a" line={1}/>
 <Box p={[0,6.6,0]} s={[4.4,0.32,0.32]} color="#ffd36a" line={1}/>
 <Box p={[-2.1,8.3,0]} s={[0.32,3.6,0.32]} color="#ffd36a" line={1}/>
 <Box p={[2.1,8.3,0]} s={[0.32,3.6,0.32]} color="#ffd36a" line={1}/>
</group>);
const Flags = ({n,t}:{n:number;t:number}) => (<>
 {Array.from({length:n},(_,i)=>{const x=-6.3+i*2.1; const y=1.1+Math.abs(Math.sin(t*3+i))*0.5; return (
  <group key={i} position={[x,y,-3.1]} rotation={[0,0,Math.sin(t*4+i*1.3)*0.35]}>
   <Box p={[0,0,0]} s={[1.15,0.8,0.12]} color="#ffe23a" line={1}/>
  </group>);})}
</>);
const Ball = ({x=0,y=0.95,z=-2.2}:{x?:number;y?:number;z?:number}) => (
 <group position={[x,y,z]} rotation={[0,0,0.7]}><Box p={[0,0,0]} s={[1.5,0.85,0.85]} color="#8c4a24" line={1}/><Box p={[0,0,0.44]} s={[0.7,0.14,0.05]} color="#f5f7fa" line={0}/></group>
);
const K=(a:number,b:number):Key[]=>[{t:a,pos:[0,4.4,11.6],look:[0,4.5,-6],fov:60},{t:b,pos:[0,4.2,10.2],look:[0,4.5,-6],fov:58}];

const S1=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(0,5.77)} impacts={[[0.3,0.12],[2.1,0.08],[4.6,0.09]]}/><Lights warm="#d8e8f4"/>
 <Floor kind="tile" a="#1c4a2a" b="#173e24" unit={2.6} w={58} d={48}/><Stands/><Field/><GoalPost/><Flags n={7} t={t}/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={cowboy} f={f} pose={{mood:"shock",arms:"chest",lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.3} look={ref} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:-0.5}}/>
 {t<2.0?<B k={pop(t,0.1)} frame="#ffd36a" lines={[{t:"7 OFFSIDES",s:140,c:"#ffd36a"},{t:"ONE HALF",s:120,c:"#f5f7fa"}]}/>:null}
 {t>=2.0&&t<4.3?<B k={pop(t,2.1)} frame="#c8ced4" lines={[{t:"DALLAS COWBOYS",s:96,c:"#f5f7fa"},{t:"RECORD NOBODY WANTS",s:72,c:"#ffd36a"}]}/>:null}
 {t>=4.3?<B k={pop(t,4.4)} frame="#e84a4a" lines={[{t:"THE COMPARISON",s:92,c:"#ffb08a"},{t:"IS BRUTAL",s:124,c:"#f5f7fa"}]}/>:null}
</>);
const S2=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(5.77,12.28)} impacts={[[5.9,0.08],[8.1,0.12],[9.8,0.09]]}/><Lights warm="#cfe0ee"/>
 <Floor kind="tile" a="#1c4a2a" b="#173e24" unit={2.6} w={58} d={48}/><Stands/><Field/><GoalPost x={-8.6}/><Ball x={0.4}/>
 <Person p={[-2.7,Math.abs(Math.sin(t*2.6))*0.35,-0.9]} h={4.3} look={cowboy} f={f} pose={{mood:"worry",arms:"point",armK:0.9,armR:[0.9,0.4],lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.3} look={seahawk} f={f} pose={{mood:"deadpan",arms:"chest",lookX:-0.5}}/>
 {t>=7.6?<Flags n={7} t={t}/>:null}
 {t<7.4?<B k={pop(t,5.9)} frame="#69be28" lines={[{t:"MONDAY NIGHT",s:104,c:"#a8e86a"},{t:"SEATTLE",s:124,c:"#f5f7fa"}]}/>:null}
 {t>=7.4&&t<9.6?<B k={pop(t,7.5)} frame="#ffe23a" lines={[{t:"JUMPED OFFSIDE",s:92,c:"#ffe23a"},{t:"7 TIMES",s:140,c:"#f5f7fa"}]}/>:null}
 {t>=9.6?<B k={pop(t,9.7)} frame="#e84a4a" lines={[{t:"MOST IN ONE HALF",s:84,c:"#ffb08a"},{t:"THIS CENTURY",s:104,c:"#f5f7fa"}]}/>:null}
</>);
const S3=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(12.28,18.21)} impacts={[[12.4,0.09],[13.7,0.08],[17.0,0.13]]}/><Lights warm="#ffe9c4"/>
 <Floor kind="tile" a="#24384a" b="#1c2c3a" unit={2.6} w={58} d={48}/><Stands/><Field/><Flags n={7} t={t}/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={cowboy2} f={f} pose={{mood:"shock",arms:"chest",lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.2} look={fan} f={f} pose={{mood:"shock",arms:"chest",lookX:-0.5}}/>
 {t<13.1?<B k={pop(t,12.4)} frame="#ffd36a" lines={[{t:"HERE IS",s:104,c:"#ffd36a"},{t:"THE PAYOFF",s:112,c:"#f5f7fa"}]}/>:null}
 {t>=13.1&&t<16.8?<B k={pop(t,13.2)} frame="#8ac8e8" lines={[{t:"FIRST 12 WEEKS",s:96,c:"#a8d8f0"},{t:"OF THE SEASON",s:92,c:"#f5f7fa"}]}/>:null}
 {t>=16.8?<B k={pop(t,16.9)} frame="#e84a4a" lines={[{t:"ONLY 7 TOTAL",s:112,c:"#ffd36a"},{t:"ALL 12 WEEKS",s:96,c:"#f5f7fa"}]}/>:null}
</>);
const S4=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(18.21,23.86)} impacts={[[18.5,0.09],[19.7,0.1],[23.4,0.11]]}/><Lights warm="#d8f4d8"/>
 <Floor kind="tile" a="#1c4a2a" b="#173e24" unit={2.6} w={58} d={48}/><Stands/><Field/><GoalPost/><Ball x={-0.4} y={1.4}/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={seahawk} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[0.9,0.6],lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.3} look={cowboy} f={f} pose={{mood:"worry",arms:"down",lookX:-0.5}}/>
 {t<19.5?<B k={pop(t,18.4)} frame="#69be28" lines={[{t:"SEATTLE",s:120,c:"#a8e86a"},{t:"CASHED IN",s:104,c:"#f5f7fa"}]}/>:null}
 {t>=19.5&&t<22.3?<B k={pop(t,19.6)} frame="#ffd36a" lines={[{t:"30 - 10",s:150,c:"#ffd36a"},{t:"AT HALFTIME",s:96,c:"#f5f7fa"}]}/>:null}
 {t>=22.3?<B k={pop(t,22.4)} frame="#69be28" lines={[{t:"208 RUSH YARDS",s:88,c:"#a8e86a"},{t:"4 TOUCHDOWNS",s:96,c:"#f5f7fa"}]}/>:null}
</>);
const S5=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(23.86,28.91)} impacts={[[24.7,0.11],[26.0,0.08],[28.1,0.12]]}/><Lights warm="#e8dcc8"/>
 <Floor kind="tile" a="#2c3644" b="#222a36" unit={2.6} w={58} d={48}/><Stands/><Field/><GoalPost x={-8.6}/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={cowboy} f={f} pose={{mood:"worry",arms:"down",lookX:0.4}}/>
 <Person p={[2.7,0,-0.9]} h={4.3} look={seahawk} f={f} pose={{mood:"deadpan",arms:"chest",lookX:-0.5}}/>
 {t<25.7?<B k={pop(t,24.0)} frame="#e84a4a" lines={[{t:"DALLAS LOST",s:104,c:"#ffb08a"},{t:"36 - 10",s:150,c:"#f5f7fa"}]}/>:null}
 {t>=25.7&&t<26.8?<B k={pop(t,25.8)} frame="#c8ced4" lines={[{t:"FELL TO",s:104,c:"#c8ced4"},{t:"5 - 8",s:150,c:"#f5f7fa"}]}/>:null}
 {t>=26.8?<B k={pop(t,26.9)} frame="#ffd36a" lines={[{t:"DAK PRESCOTT",s:96,c:"#ffd36a"},{t:"2 INTERCEPTIONS",s:80,c:"#f5f7fa"}]}/>:null}
</>);
const S6=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(28.91,31.67)} impacts={[[29.2,0.1],[31.0,0.09]]}/><Lights warm="#ffe9c4"/>
 <Floor kind="tile" a="#1c4a2a" b="#173e24" unit={2.6} w={58} d={48}/><Stands/><Field/><Flags n={3} t={t}/>
 <Person p={[0,0,-2.0]} h={4.4} look={cowboy2} f={f} pose={{mood:"shock",arms:"chest",lookX:0}}/>
 <Person p={[-2.9,0,-0.9]} h={4.2} look={fan} f={f} pose={{mood:"shock",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:0.5}}/>
 <Person p={[2.9,0,-0.9]} h={4.3} look={ref} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:-0.5}}/>
 <B k={pop(t,29.1)} frame="#e84a4a" lines={[{t:"AMERICA'S TEAM",s:92,c:"#ffd36a"},{t:"CAN'T LINE UP LEGALLY",s:68,c:"#f5f7fa"}]}/>
</>);
const S7=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(31.67,36.49)} impacts={[[32.4,0.09],[35.2,0.08]]}/><Lights warm="#ffe9c4"/>
 <Floor kind="tile" a="#1a2438" b="#141c2c" unit={2.6} w={60} d={52}/><Stands/><Field/><Stars p={[0,10.5,-12]} s={[26,10]} t={t}/>
 <StreetLamp p={[-8.4,0,-3.6]}/><StreetLamp p={[8.4,0,-3.6]}/>
 <Person p={[-2.7,0,-0.9]} h={4.2} look={fan} f={f} pose={{mood:"worry",arms:"chest",lookX:0.4}}/>
 <Person p={[2.7,0,-0.9]} h={4.3} look={cowboy} f={f} pose={{mood:"worry",arms:"down",lookX:-0.4}}/>
 {t<34.4?<B k={pop(t,31.8)} frame="#ffd36a" lines={[{t:"MOST EMBARRASSING HALF",s:66,c:"#ffd36a"},{t:"IN COWBOYS HISTORY?",s:76,c:"#f5f7fa"}]}/>:null}
 {t>=34.4&&t<35.1?<B k={pop(t,34.5)} frame="#8ac8e8" lines={[{t:"TELL US",s:112,c:"#a8d8f0"},{t:"BELOW",s:124,c:"#f5f7fa"}]}/>:null}
 {t>=35.1?<group position={[0,8.2,-5.2]} scale={[pop(t,35.2),pop(t,35.2),1]}><Sign p={[0,0,0]} s={[12.6,2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c"/></group>:null}
</>);

const CUTS=[0,5.77,12.28,18.21,23.86,28.91,31.67,36.49];
export const FbV79: React.FC = () => {
  const f=useCurrentFrame(), t=f/FPS;
  return (
    <AbsoluteFill style={{background:"#000"}}>
      <Audio src={staticFile("mix.wav")}/>
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#10241a">{(c)=><S1 {...c}/>}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0e1e2e" trans="flash">{(c)=><S2 {...c}/>}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1a2438" trans="zoom">{(c)=><S3 {...c}/>}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#10241a">{(c)=><S4 {...c}/>}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1c222c" trans="zoom">{(c)=><S5 {...c}/>}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#10241a" trans="flash">{(c)=><S6 {...c}/>}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#141c2c" trans="zoom">{(c)=><S7 {...c}/>}</Scene>
      <Grade t={t} shaft={false} tint="rgba(120,200,140,.05)"/>
      <Captions/>
    </AbsoluteFill>
  );
};
