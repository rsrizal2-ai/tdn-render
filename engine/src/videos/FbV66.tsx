// FB REEL #66 - "23 Civilians. One Drone." FB 20:00 slot, batch 8 Dec 2026.
// Emergency Lawyers reported 6 Dec: drone struck vehicle returning from social
// event in West Kordofan evening 4 Dec, 23 killed incl 5 children + 5 women.
// Tasis accused army, claimed 30; army no comment; AFP could not verify.
// Toll + perpetrator framed as claims. Verified AFP/NewsCentral, AP/Reflector,
// Sweden Herald. Hook-first, payoff (unknown toll/who) middle. 1266 frames.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Building, StreetLamp } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const hacker: Look = { skin: "#c98f5f", body: "#3a4a5e", outfit: "hoodie", shirt: "#5e7a9a", hair: "short", hairColor: "#0c0c12", shoe: "#0c0c12" };
const courier: Look = { skin: "#e8b98d", body: "#c1272d", outfit: "shirt", shirt: "#e5233a", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const customer: Look = { skin: "#d9a06a", body: "#2e6a8c", outfit: "shirt", shirt: "#4aa8d8", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const official: Look = { skin: "#e8b98d", body: "#2a2a3a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };
const scammer: Look = { skin: "#c98f5f", body: "#3a2a4e", outfit: "leather", shirt: "#5e3a7a", hair: "short", hairColor: "#0c0c12", shoe: "#0c0c12" };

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


const Road=()=> (<>
  <Box p={[0,0.06,-6]} s={[7,0.12,26]} color="#3a342e" line={0}/>
  {[-9,-6,-3,0,3].map(z=><Box key={z} p={[0,0.14,z]} s={[0.35,0.05,1.6]} color="#f5e6b8" line={0}/>)}
  {[-9.5,9.5].map(x=>(<group key={x}><Box p={[x,2.2,-10]} s={[5,4.4,3]} color="#6e5a42" line={1}/><Box p={[x,4.7,-10]} s={[5.6,0.5,3.6]} color="#8c6a4a" line={1}/></group>))}
</>);
const Vehicle=({p=[0,0,-4.2]}:{p?:V3})=>(<group position={p}>
  <Box p={[0,1.25,0]} s={[4.6,1.5,2.0]} color="#d8d2c4" line={1}/>
  <Box p={[-0.3,2.35,0]} s={[3.2,1.1,1.9]} color="#b8c8d4" line={1}/>
  <Box p={[-0.3,2.4,0.98]} s={[2.7,0.8,0.08]} color="#2a3a4a" line={0}/>
  {[-1.6,1.6].map(x=><Box key={x} p={[x,0.45,1.0]} s={[0.95,0.95,0.25]} color="#14141c" line={1}/>)}
  <Glow p={[2.45,1.25,0.6]} r={0.5} color="#ffe9a8" o={0.8}/>
</group>);
const Drone=({x=0,y=8.2}:{x?:number;y?:number})=>(<group position={[x,y,-7]}>
  <Box p={[0,0,0]} s={[1.7,0.45,0.8]} color="#1c2432" line={1}/>
  {[-1.35,1.35].map(dx=>(<group key={dx}><Box p={[dx,0.32,0]} s={[1.25,0.12,0.3]} color="#39465c" line={0}/><Glow p={[dx,-0.15,0.3]} r={0.28} color="#ff5a4a" o={0.9}/></group>))}
</group>);
const Candles=()=> (<>{[-4.8,-3.2,-1.6,0,1.6,3.2,4.8].map((x,i)=>(<group key={x} position={[x,0,-2.6]}>
  <Box p={[0,0.55,0]} s={[0.55,1.1,0.55]} color="#f5efe0" line={1}/>
  <Glow p={[0,1.45,0.2]} r={0.55} color="#ffb84a" o={0.85}/>
</group>))}</>);

/* S1 hook */
const K1: Key[]=[{t:0,pos:[0,4.4,11.9],look:[0,4.6,-6],fov:60},{t:4.36,pos:[0,4.2,10.5],look:[0,4.6,-6],fov:58}];
const S1=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K1} impacts={[[0.3,0.08]]}/><Lights warm="#ffd8a8"/>
 <Floor kind="tile" a="#5e4a36" b="#4a3a2a" unit={2.6} w={56} d={46}/><Road/><Vehicle/><Drone x={0} y={6.9}/>
 <Person p={[-3.0,0,-1.7]} h={4.2} look={customer} f={f} pose={{mood:"worry",arms:"chest",lookX:0.5}}/>
 <Person p={[-3.0,0,-1.7]} h={4.2} look={official} f={f} pose={{mood:"worry",arms:"down",lookX:-0.5}}/>
 <B k={pop(t,0.1)} frame="#ffb84a" lines={[{t:"23 CIVILIANS",s:122,c:"#ffb84a"},{t:"ONE DRONE",s:122,c:"#f5f7fa"}]}/>
</>);
/* S2 rights group */
const K2: Key[]=[{t:4.36,pos:[-1,4.4,11.3],look:[0,4.4,-6],fov:60},{t:10.76,pos:[0,4.2,9.9],look:[0,4.4,-6],fov:58}];
const S2=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K2} impacts={[[4.5,0.07],[7.1,0.07],[9.6,0.07]]}/><Lights warm="#ffe9c4"/>
 <Floor kind="tile" a="#4a4238" b="#38302a" unit={2.6} w={58} d={48}/><Road/><Vehicle/>
 <Person p={[-3.0,0,-1.7]} h={4.4} look={official} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:0.5}}/>
 <Person p={[-3.0,0,-1.7]} h={4.2} look={customer} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<7.0?<B k={pop(t,4.5)} frame="#8ae8ff" lines={[{t:"EMERGENCY",s:104,c:"#8ae8ff"},{t:"LAWYERS REPORT",s:92,c:"#f5f7fa"}]}/>:null}
 {t>=7.0&&t<9.5?<B k={pop(t,7.1)} frame="#ffb84a" lines={[{t:"VEHICLE STRUCK",s:92,c:"#ffb84a"},{t:"WEST KORDOFAN",s:96,c:"#f5f7fa"}]}/>:null}
 {t>=9.5?<B k={pop(t,9.6)} frame="#8ae8ff" lines={[{t:"EVENING OF",s:92,c:"#8ae8ff"},{t:"DECEMBER 4",s:112,c:"#f5f7fa"}]}/>:null}
</>);
/* S3 heading home, toll claim */
const K3: Key[]=[{t:10.76,pos:[0,4.4,11.1],look:[0,4.4,-6],fov:60},{t:17.53,pos:[0,4.2,10],look:[0,4.4,-6],fov:58}];
const S3=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K3} impacts={[[10.9,0.07],[14.2,0.08],[15.9,0.07]]}/><Lights warm="#ffd8a8"/>
 <Floor kind="tile" a="#5e4632" b="#483626" unit={2.6} w={58} d={48}/><Road/><Vehicle/><Candles/>
 <Person p={[-3.0,0,-1.4]} h={4.2} look={customer} f={f} pose={{mood:"worry",arms:"chest",lookX:0.5}}/>
 <Person p={[-3.0,0,-1.4]} h={4.2} look={courier} f={f} pose={{mood:"worry",arms:"down",lookX:-0.5}}/>
 {t<14.1?<B k={pop(t,10.9)} frame="#ffd36a" lines={[{t:"HEADING HOME",s:104,c:"#ffd36a"},{t:"FROM A GATHERING",s:84,c:"#f5f7fa"}]}/>:null}
 {t>=14.1&&t<15.8?<B k={pop(t,14.2)} frame="#ffb84a" lines={[{t:"GROUP SAYS",s:96,c:"#ffb84a"},{t:"23 PEOPLE DIED",s:96,c:"#f5f7fa"}]}/>:null}
 {t>=15.8?<B k={pop(t,15.9)} frame="#ffb84a" lines={[{t:"5 CHILDREN",s:108,c:"#ffb84a"},{t:"5 WOMEN",s:108,c:"#f5f7fa"}]}/>:null}
</>);
/* S4 payoff middle: unknown */
const K4: Key[]=[{t:17.53,pos:[0,4.4,11.1],look:[0,4.4,-6],fov:60},{t:21.3,pos:[0,4.2,9.8],look:[0,4.4,-6],fov:58}];
const S4=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K4} impacts={[[17.7,0.08],[19.9,0.08]]}/><Lights warm="#ffe9c4"/>
 <Floor kind="tile" a="#2e3a52" b="#222c40" unit={2.6} w={58} d={48}/><Road/><Drone x={0} y={6.9}/>
 <Person p={[0,0,-2.3]} h={4.4} look={official} f={f} pose={{mood:"deadpan",arms:"chest",lookX:0}}/>
 <Person p={[-3.0,0,-1.7]} h={4.2} look={customer} f={f} pose={{mood:"worry",arms:"chest",lookX:0.5}}/>
 <Person p={[-3.0,0,-1.7]} h={4.2} look={courier} f={f} pose={{mood:"worry",arms:"down",lookX:-0.5}}/>
 {t<19.8?<B k={pop(t,17.7)} frame="#ffd36a" lines={[{t:"WHAT REMAINS",s:100,c:"#ffd36a"},{t:"UNKNOWN?",s:122,c:"#f5f7fa"}]}/>:null}
 {t>=19.8?<B k={pop(t,19.9)} frame="#ffb84a" lines={[{t:"THE TOLL +",s:104,c:"#ffb84a"},{t:"WHO FIRED IT",s:104,c:"#f5f7fa"}]}/>:null}
</>);
/* S5 accusation claim 30 */
const K5: Key[]=[{t:21.3,pos:[0,4.4,11.3],look:[0,4.4,-6],fov:60},{t:26.72,pos:[0,4.2,9.8],look:[0,4.4,-6],fov:58}];
const S5=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K5} impacts={[[21.5,0.07],[24.2,0.07],[25.6,0.08]]}/><Lights warm="#ffe9c4"/>
 <Floor kind="tile" a="#463a52" b="#352c40" unit={2.6} w={58} d={48}/><Road/>
 <Person p={[-3.0,0,-1.7]} h={4.4} look={official} f={f} pose={{mood:"deadpan",arms:"point",armK:0.95,armR:[0.95,0.5],lookX:0.5}}/>
 <Person p={[-3.0,0,-1.7]} h={4.4} look={hacker} f={f} pose={{mood:"deadpan",arms:"chest",lookX:-0.5}}/>
 {t<24.1?<B k={pop(t,21.5)} frame="#c4a8ff" lines={[{t:"TASIS ACCUSED",s:100,c:"#c4a8ff"},{t:"SUDAN'S ARMY",s:100,c:"#f5f7fa"}]}/>:null}
 {t>=24.1&&t<25.5?<B k={pop(t,24.2)} frame="#ffb84a" lines={[{t:"AN ACCUSATION",s:96,c:"#ffb84a"},{t:"NOT A VERDICT",s:96,c:"#f5f7fa"}]}/>:null}
 {t>=25.5?<B k={pop(t,25.6)} frame="#ffb84a" lines={[{t:"CLAIMED TOLL:",s:92,c:"#ffb84a"},{t:"30 KILLED",s:118,c:"#f5f7fa"}]}/>:null}
</>);
/* S6 no comment, AFP unverified */
const K6: Key[]=[{t:26.72,pos:[0,4.4,11.3],look:[0,4.4,-6],fov:60},{t:31.78,pos:[0,4.2,9.8],look:[0,4.4,-6],fov:58}];
const S6=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K6} impacts={[[26.9,0.07],[28.8,0.07],[30.8,0.07]]}/><Lights warm="#cfe8ff"/>
 <Floor kind="tile" a="#2a3e52" b="#1e2e40" unit={2.6} w={58} d={48}/><Road/><Candles/>
 <Person p={[-3.0,0,-1.4]} h={4.4} look={hacker} f={f} pose={{mood:"deadpan",arms:"chest",lookX:0.5}}/>
 <Person p={[-3.0,0,-1.4]} h={4.2} look={official} f={f} pose={{mood:"worry",arms:"down",lookX:-0.5}}/>
 {t<28.7?<B k={pop(t,26.9)} frame="#8ae8ff" lines={[{t:"ARMY: NO",s:108,c:"#8ae8ff"},{t:"COMMENT",s:118,c:"#f5f7fa"}]}/>:null}
 {t>=28.7&&t<30.7?<B k={pop(t,28.8)} frame="#ffd36a" lines={[{t:"AFP COULD NOT",s:96,c:"#ffd36a"},{t:"VERIFY NUMBERS",s:96,c:"#f5f7fa"}]}/>:null}
 {t>=30.7?<B k={pop(t,30.8)} frame="#ffb84a" lines={[{t:"TOLL UNVERIFIED",s:92,c:"#ffb84a"},{t:"CLAIMS ONLY",s:104,c:"#f5f7fa"}]}/>:null}
</>);
/* S7 war since 2023 */
const K7: Key[]=[{t:31.78,pos:[0,4.4,11.1],look:[0,4.4,-6],fov:60},{t:37.42,pos:[0,4.2,9.8],look:[0,4.4,-6],fov:58}];
const S7=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K7} impacts={[[32,0.07],[34.8,0.07],[36.4,0.07]]}/><Lights warm="#ffd8a8"/>
 <Floor kind="tile" a="#5e4632" b="#483626" unit={2.6} w={58} d={48}/><Road/><Candles/>
 <Person p={[-3.0,0,-1.4]} h={4.2} look={customer} f={f} pose={{mood:"worry",arms:"chest",lookX:0.5}}/>
 <Person p={[-3.0,0,-1.4]} h={4.2} look={courier} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<34.7?<B k={pop(t,32)} frame="#ffd36a" lines={[{t:"SUDAN'S WAR",s:108,c:"#ffd36a"},{t:"SINCE APRIL 2023",s:92,c:"#f5f7fa"}]}/>:null}
 {t>=34.7&&t<36.3?<B k={pop(t,34.8)} frame="#ffb84a" lines={[{t:"TENS OF THOUSANDS",s:80,c:"#ffb84a"},{t:"KILLED",s:118,c:"#f5f7fa"}]}/>:null}
 {t>=36.3?<B k={pop(t,36.4)} frame="#ffb84a" lines={[{t:"MILLIONS",s:118,c:"#ffb84a"},{t:"DISPLACED",s:118,c:"#f5f7fa"}]}/>:null}
</>);
/* S8 closing */
const K8: Key[]=[{t:37.42,pos:[0,4.5,11.5],look:[0,4.5,-6],fov:60},{t:42.11,pos:[0,4.3,10.1],look:[0,4.5,-6],fov:58}];
const S8=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K8} impacts={[[37.6,0.07],[39.7,0.07]]}/><Lights warm="#ffe9c4"/>
 <Floor kind="tile" a="#463626" b="#36281c" unit={2.6} w={60} d={52}/>
 <Box p={[0,5.8,-11]} s={[27,11.6,0.4]} color="#241a12" line={0}/><Road/><Candles/>
 <StreetLamp p={[-8.6,0,-3.6]}/><StreetLamp p={[8.6,0,-3.6]}/>
 <Plant p={[-6.8,0,-2.6]}/><Plant p={[6.8,0,-2.6]}/>
 <Person p={[-3.0,0,-1.6]} h={4.2} look={customer} f={f} pose={{mood:"worry",arms:"chest",lookX:0.5}}/>
 <Person p={[-3.0,0,-1.6]} h={4.2} look={official} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<39.6?<B k={pop(t,37.6)} frame="#ffd36a" lines={[{t:"FAMILIES DESERVE",s:88,c:"#ffd36a"},{t:"ANSWERS",s:118,c:"#f5f7fa"}]}/>:null}
 {t>=39.6&&t<40.9?<B k={pop(t,39.7)} frame="#ffb84a" lines={[{t:"THEY WERE SIMPLY",s:84,c:"#ffb84a"},{t:"GOING HOME",s:112,c:"#f5f7fa"}]}/>:null}
 {t>=40.9?<group position={[0,7.7,-5.2]} scale={[pop(t,41.05),pop(t,41.05),1]}><Sign p={[0,0,0]} s={[12.6,2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c"/></group>:null}
</>);
const CUTS=[0,4.36,10.76,17.53,21.3,26.72,31.78,37.42,42.11];
export const FbV66: React.FC=()=>{
 const f=useCurrentFrame(), t=f/FPS;
 return (<AbsoluteFill style={{background:"#000"}}>
  <Audio src={staticFile("mix.wav")}/>
  <Scene first start={CUTS[0]} end={CUTS[1]} bg="#3a2a1c">{(c)=><S1 {...c}/>}</Scene>
  <Scene start={CUTS[1]} end={CUTS[2]} bg="#2c2620" trans="flash">{(c)=><S2 {...c}/>}</Scene>
  <Scene start={CUTS[2]} end={CUTS[3]} bg="#3a2a1c">{(c)=><S3 {...c}/>}</Scene>
  <Scene start={CUTS[3]} end={CUTS[4]} bg="#1c2638" trans="zoom">{(c)=><S4 {...c}/>}</Scene>
  <Scene start={CUTS[4]} end={CUTS[5]} bg="#2e2438">{(c)=><S5 {...c}/>}</Scene>
  <Scene start={CUTS[5]} end={CUTS[6]} bg="#1c2c3c" trans="zoom">{(c)=><S6 {...c}/>}</Scene>
  <Scene start={CUTS[6]} end={CUTS[7]} bg="#3a2a1c">{(c)=><S7 {...c}/>}</Scene>
  <Scene start={CUTS[7]} end={CUTS[8]} bg="#2a1e14" trans="zoom">{(c)=><S8 {...c}/>}</Scene>
  <Grade t={t} shaft={false} tint="rgba(255,190,120,.06)"/>
  <Captions/>
 </AbsoluteFill>);
};
