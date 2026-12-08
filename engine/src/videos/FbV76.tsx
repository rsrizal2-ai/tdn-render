// FB REEL #76 — "Second Tanker in 6 Days."
// FB 16:00 slot, premake 9 Dec 2026. Giant LNG carrier Umm Slal
// (266,000 cubic metres, among world's largest) hit by unknown
// projectile Monday leaving Strait of Hormuz near Khasab, Oman; fire
// on board, crew uninjured, ship damaged. Qatar blames Iran, calls it
// hostile act / dangerous escalation; Iran's navy says tankers struck
// mines in forbidden zone; no independent proof of who fired
// published. Follows Glasgow strike Dec 2; another tanker hit Monday.
// Attribution framed as dispute. Hook-first, payoff middle.
// 9:16 720x1280 30fps, 1189 frames (39.54 s). Production only.
// CUTS=[0,6.41,11.90,16.61,20.64,26.13,32.29,36.62,39.54]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Ball, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const captain: Look = { skin: "#c98f5f", body: "#1e3a5e", outfit: "shirt", shirt: "#2a5a8c", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const crew: Look = { skin: "#d9a06a", body: "#e86a17", outfit: "shirt", shirt: "#f07d1a", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const officialA: Look = { skin: "#e8b98d", body: "#6e1423", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };
const officialB: Look = { skin: "#a8764a", body: "#1e4a34", outfit: "suit", shirt: "#f5f7fa", hair: "short", hairColor: "#2a2a2a", shoe: "#0c0c12" };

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
const K=(a:number,b:number):Key[]=>[{t:a,pos:[0,4.4,11.6],look:[0,4.5,-6],fov:60},{t:b,pos:[0,4.2,10.2],look:[0,4.5,-6],fov:58}];

const Sea = ({t}:{t:number}) => (<>
 <Box p={[0,0.45,-6.4]} s={[34,0.9,7]} color="#14507e" line={0}/>
 {[0,1,2,3].map(i=><Box key={i} p={[-11+((t*2.2+i*6.5)%22),0.98,-4.6-i*1.1]} s={[3.4,0.14,0.45]} color="#bfe6f8" line={0}/>)}
</>);
const Cliffs = () => (<>
 <Box p={[-10.5,3.4,-11]} s={[9,6.8,2.4]} color="#8c6a44" line={1}/>
 <Box p={[-11.5,5.6,-11.6]} s={[7,3.4,2]} color="#a07a4e" line={1}/>
 <Box p={[10.5,3.8,-11]} s={[9,7.6,2.4]} color="#7a5c3a" line={1}/>
 <Box p={[11.5,6.2,-11.6]} s={[7,3.2,2]} color="#96703f" line={1}/>
</>);
const Flames = ({t,x=1.6}:{t:number;x?:number}) => (<group position={[x,0,0]}>
 {[0,1,2].map(i=>{const h=2.6+Math.sin(t*9+i*2.1)*0.55; return <Cyl key={i} p={[-0.9+i*0.9,4.6+h/2,0.4]} rt={0.12} rb={0.62} h={h} color={i===1?"#ffd23a":"#f06414"} line={0}/>;})}
 <Glow p={[0,5.6,0.8]} r={2.1} color="#ff8c2a" o={0.75}/>
 {[0,1,2].map(i=><Ball key={i} p={[1.5+i*0.55+Math.sin(t*1.4+i)*0.25,7.3+((t*0.9+i*1.1)%1.7),0.2]} r={0.42+i*0.1} color="#3a3f4a"/>)}
</group>);
const Tanker = ({t,x=0,z=-7.6,s=1,fire=false,tilt=0}:{t:number;x?:number;z?:number;s?:number;fire?:boolean;tilt?:number}) => (
 <group position={[x,0.85+Math.sin(t*1.6)*0.08,z]} rotation={[0,0,tilt]} scale={[s,s,s]}>
  <Box p={[0,1.15,0]} s={[13.5,2.3,2.6]} color="#8c1f28" line={1}/>
  <Box p={[7.3,1.15,0]} s={[2.6,2.1,2.3]} color="#a32430" rot={[0,0,0.5]} line={1}/>
  <Box p={[0,2.45,0]} s={[13.2,0.35,2.7]} color="#2a3444" line={1}/>
  {[-4.6,-1.6,1.4,4.4].map(px=><Ball key={px} p={[px,3.85,0]} r={1.42} color="#eef3f8"/>)}
  <Box p={[-6.1,4.1,0]} s={[1.9,3.4,2.2]} color="#f2e8d8" line={1}/>
  <Box p={[-6.1,5.15,1.13]} s={[1.6,0.7,0.12]} color="#8cd4f0" line={1}/>
  <Box p={[-6.1,6.25,0]} s={[0.18,1.1,0.18]} color="#2a3444" line={0}/>
  {fire?<Flames t={t}/>:null}
 </group>);
const Mine = ({x,y=0.9,z=-4.2}:{x:number;y?:number;z?:number}) => (<group position={[x,y,z]}>
 <Ball p={[0,0,0]} r={0.72} color="#23262e"/>
 {[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3; return <Box key={i} p={[Math.cos(a)*0.85,Math.sin(a)*0.85,0]} s={[0.55,0.16,0.16]} color="#23262e" rot={[0,0,a]} line={0}/>;})}
 <Ball p={[0,0,0.62]} r={0.2} color="#e23b3b"/>
</group>);

const S1=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(0,6.41)} impacts={[[0.3,0.11],[1.9,0.09],[4.8,0.1]]}/><Lights warm="#ffd9b0"/>
 <Floor kind="tile" a="#123a5c" b="#0e2e4a" unit={2.6} w={58} d={48}/><Cliffs/><Sea t={t}/><Tanker t={t} fire/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={captain} f={f} pose={{mood:"shock",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.2} look={crew} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<1.8?<B k={pop(t,0.1)} frame="#e23b3b" lines={[{t:"SECOND TANKER",s:112,c:"#ffd36a"},{t:"IN 6 DAYS",s:124,c:"#f5f7fa"}]}/>:null}
 {t>=1.8&&t<4.6?<B k={pop(t,1.9)} frame="#f06414" lines={[{t:"GIANT GAS SHIP",s:104,c:"#ffb08a"},{t:"BURNING IN HORMUZ",s:88,c:"#f5f7fa"}]}/>:null}
 {t>=4.6?<B k={pop(t,4.75)} frame="#e8b84a" lines={[{t:"QATAR BLAMES",s:108,c:"#ffd36a"},{t:"IRAN",s:132,c:"#f5f7fa"}]}/>:null}
</>);
const S2=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(6.41,11.90)} impacts={[[6.55,0.08],[9.6,0.11]]}/><Lights warm="#ffe9c4"/>
 <Floor kind="tile" a="#16456e" b="#123858" unit={2.6} w={58} d={48}/><Cliffs/><Sea t={t}/><Tanker t={t} s={1.06}/>
 <Person p={[0,0,-1.6]} h={4.4} look={captain} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:0}}/>
 <Person p={[-2.9,0,-0.9]} h={4.2} look={crew} f={f} pose={{mood:"worry",arms:"down",lookX:0.5}}/>
 <Person p={[2.9,0,-0.9]} h={4.2} look={crew} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<8.4?<B k={pop(t,6.55)} frame="#8ac8e8" lines={[{t:"UMM SLAL",s:128,c:"#a8d8f0"},{t:"AMONG THE LARGEST LNG",s:72,c:"#f5f7fa"}]}/>:null}
 {t>=8.4?<B k={pop(t,8.55)} frame="#e8b84a" lines={[{t:"266,000",s:140,c:"#ffd36a"},{t:"CUBIC METRES",s:96,c:"#f5f7fa"}]}/>:null}
</>);
const S3=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(11.90,16.61)} impacts={[[12.05,0.09],[12.75,0.13],[15.55,0.08]]}/><Lights warm="#ffd9b0"/>
 <Floor kind="tile" a="#123a5c" b="#0e2e4a" unit={2.6} w={58} d={48}/><Cliffs/><Sea t={t}/><Tanker t={t} fire={t>12.7} tilt={t>12.7?-0.025:0}/>
 {t<12.7?<group position={[-6+(t-11.9)*13,6.6-(t-11.9)*2.2,-5.4]}><Ball p={[0,0,0]} r={0.34} color="#ffd23a"/><Glow p={[0,0,0.3]} r={0.8} color="#ffb84a" o={0.85}/></group>:null}
 <Person p={[-2.7,0,-0.9]} h={4.3} look={captain} f={f} pose={{mood:"shock",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.2} look={crew} f={f} pose={{mood:"shock",arms:"chest",lookX:-0.5}}/>
 {t<13.8?<B k={pop(t,12.05)} frame="#e23b3b" lines={[{t:"HIT BY UNKNOWN",s:100,c:"#ffb08a"},{t:"PROJECTILE",s:116,c:"#f5f7fa"}]}/>:null}
 {t>=13.8&&t<15.4?<B k={pop(t,13.9)} frame="#8ac8e8" lines={[{t:"MONDAY",s:128,c:"#a8d8f0"},{t:"LEAVING THE STRAIT",s:84,c:"#f5f7fa"}]}/>:null}
 {t>=15.4?<B k={pop(t,15.5)} frame="#e8b84a" lines={[{t:"NEAR KHASAB",s:112,c:"#ffd36a"},{t:"OMAN",s:120,c:"#f5f7fa"}]}/>:null}
</>);
const S4=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(16.61,20.64)} impacts={[[16.75,0.1],[17.95,0.09],[19.55,0.09]]}/><Lights warm="#ffd9b0"/>
 <Floor kind="tile" a="#1a3450" b="#142a42" unit={2.6} w={58} d={48}/><Cliffs/><Sea t={t}/><Tanker t={t} fire tilt={-0.03}/>
 <Person p={[-2.7,0,-0.9]} h={4.2} look={crew} f={f} pose={{mood:"worry",arms:"chest",lookX:0.5}}/>
 <Person p={[0,0,-1.7]} h={4.4} look={captain} f={f} pose={{mood:"worry",arms:"down",lookX:0}}/>
 <Person p={[2.7,0,-0.9]} h={4.2} look={crew} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<17.8?<B k={pop(t,16.7)} frame="#f06414" lines={[{t:"FIRE BROKE OUT",s:100,c:"#ffb08a"},{t:"ON BOARD",s:120,c:"#f5f7fa"}]}/>:null}
 {t>=17.8&&t<19.2?<B k={pop(t,17.9)} frame="#3ecf7a" lines={[{t:"CREW SURVIVED",s:104,c:"#8af0b8"},{t:"UNINJURED",s:116,c:"#f5f7fa"}]}/>:null}
 {t>=19.2?<B k={pop(t,19.3)} frame="#e23b3b" lines={[{t:"BUT THE SHIP",s:104,c:"#ffb08a"},{t:"WAS DAMAGED",s:112,c:"#f5f7fa"}]}/>:null}
</>);
const S5=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(20.64,26.13)} impacts={[[20.8,0.09],[22.55,0.1],[24.95,0.1]]}/><Lights warm="#ffe9c4"/>
 <Floor kind="tile" a="#2c2c3e" b="#222232" unit={2.6} w={58} d={48}/><Cliffs/><Sea t={t}/><Tanker t={t} z={-8.6} s={0.9} fire/>
 <Person p={[-2.7,0,-0.9]} h={4.4} look={officialA} f={f} pose={{mood:"deadpan",arms:"point",armK:0.95,armR:[0.95,0.45],lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.4} look={officialB} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<22.4?<B k={pop(t,20.75)} frame="#e8b84a" lines={[{t:"HERE IS",s:104,c:"#ffd36a"},{t:"THE DISPUTE",s:116,c:"#f5f7fa"}]}/>:null}
 {t>=22.4&&t<24.8?<B k={pop(t,22.5)} frame="#e23b3b" lines={[{t:"QATAR: HOSTILE ACT",s:84,c:"#ffb08a"},{t:"DANGEROUS ESCALATION",s:76,c:"#f5f7fa"}]}/>:null}
 {t>=24.8?<B k={pop(t,24.9)} frame="#e8b84a" lines={[{t:"DEMANDING",s:112,c:"#ffd36a"},{t:"IRAN STOP",s:124,c:"#f5f7fa"}]}/>:null}
</>);
const S6=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(26.13,32.29)} impacts={[[26.25,0.09],[28.05,0.12],[29.9,0.09]]}/><Lights warm="#cfe8f4"/>
 <Floor kind="tile" a="#16456e" b="#123858" unit={2.6} w={58} d={48}/><Cliffs/><Sea t={t}/><Tanker t={t} z={-8.8} s={0.88}/>
 <Mine x={-4.4} z={-2.7}/><Mine x={4.5} y={1.0} z={-2.7}/><Mine x={0} y={0.8} z={-2.9}/>
 <Person p={[2.7,0,-0.9]} h={4.4} look={officialB} f={f} pose={{mood:"deadpan",arms:"point",armK:0.95,armR:[0.95,0.45],lookX:-0.5}}/>
 <Person p={[-2.7,0,-0.9]} h={4.4} look={officialA} f={f} pose={{mood:"worry",arms:"chest",lookX:0.5}}/>
 {t<27.2?<B k={pop(t,26.25)} frame="#3ecf7a" lines={[{t:"IRAN'S NAVY",s:112,c:"#8af0b8"},{t:"SAYS:",s:116,c:"#f5f7fa"}]}/>:null}
 {t>=27.2&&t<29.8?<B k={pop(t,27.3)} frame="#e23b3b" lines={[{t:"TANKERS STRUCK MINES",s:80,c:"#ffb08a"},{t:"IN A FORBIDDEN ZONE",s:84,c:"#f5f7fa"}]}/>:null}
 {t>=29.8?<B k={pop(t,29.9)} frame="#8ac8e8" lines={[{t:"NO PROOF PUBLISHED",s:88,c:"#a8d8f0"},{t:"WHO FIRED?",s:120,c:"#f5f7fa"}]}/>:null}
</>);
const S7=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(32.29,36.62)} impacts={[[32.45,0.1],[35.25,0.12]]}/><Lights warm="#ffd9b0"/>
 <Floor kind="tile" a="#123a5c" b="#0e2e4a" unit={2.6} w={58} d={48}/><Cliffs/><Sea t={t}/>
 <Tanker t={t} x={-3.4} z={-8.8} s={0.72} fire/><Tanker t={t} x={4.6} z={-7.4} s={0.82} fire tilt={-0.03}/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={captain} f={f} pose={{mood:"shock",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.2} look={crew} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<34.8?<B k={pop(t,32.4)} frame="#e8b84a" lines={[{t:"GLASGOW STRIKE",s:104,c:"#ffd36a"},{t:"DECEMBER 2",s:116,c:"#f5f7fa"}]}/>:null}
 {t>=34.8?<B k={pop(t,34.9)} frame="#e23b3b" lines={[{t:"ANOTHER TANKER",s:104,c:"#ffb08a"},{t:"HIT MONDAY",s:120,c:"#f5f7fa"}]}/>:null}
</>);
const S8=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(36.62,39.54)} impacts={[[36.75,0.1],[38.15,0.08]]}/><Lights warm="#ffe9c4"/>
 <Floor kind="tile" a="#1a3450" b="#142a42" unit={2.6} w={60} d={52}/><Cliffs/><Sea t={t}/><Tanker t={t} z={-8.6} s={0.92} fire/>
 <Stars p={[0,10.5,-12]} s={[26,10]} t={t}/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={captain} f={f} pose={{mood:"worry",arms:"chest",lookX:0.4}}/>
 <Person p={[2.7,0,-0.9]} h={4.2} look={crew} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.4}}/>
 {t<38.0?<B k={pop(t,36.72)} frame="#e8b84a" lines={[{t:"WHO CAN KEEP",s:108,c:"#ffd36a"},{t:"HORMUZ SAFE?",s:116,c:"#f5f7fa"}]}/>:null}
 {t>=38.0?<group position={[0,8.2,-5.2]} scale={[pop(t,38.12),pop(t,38.12),1]}><Sign p={[0,0,0]} s={[12.6,2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c"/></group>:null}
</>);

const CUTS=[0,6.41,11.90,16.61,20.64,26.13,32.29,36.62,39.54];
export const FbV76: React.FC = () => {
  const f=useCurrentFrame(), t=f/FPS;
  return (
    <AbsoluteFill style={{background:"#000"}}>
      <Audio src={staticFile("mix.wav")}/>
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#2a1a14">{(c)=><S1 {...c}/>}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#12283e" trans="flash">{(c)=><S2 {...c}/>}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#2a1a14">{(c)=><S3 {...c}/>}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#241612" trans="zoom">{(c)=><S4 {...c}/>}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1a1a2c">{(c)=><S5 {...c}/>}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#12283e" trans="zoom">{(c)=><S6 {...c}/>}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#2a1a14">{(c)=><S7 {...c}/>}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#1a1a2c" trans="zoom">{(c)=><S8 {...c}/>}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,170,90,.05)"/>
      <Captions/>
    </AbsoluteFill>
  );
};
