// FB REEL #75 — "5 Million People. Australia Post Hacked."
// FB 14:00 slot, premake 9 Dec 2026. Intrusion detected Fri 4 Dec, announced
// Tue 8 Dec: ~5M customers (name/address/email) + 335,000 current/former
// staff (phone, birth date, salary, superannuation) exposed; NO banking,
// credit card or ID documents; contained, operations unaffected.
// Verified 9 Dec 2026: Reuters + BleepingComputer + Australia Post statement
// (>=2 independent). "Exposed/accessed" framing. Hook-first, payoff middle.
// 9:16 720x1280 30fps, 1417 frames (47.14 s). Production only.
// CUTS=[0,4.84,10.25,16.27,19.94,25.63,35.19,41.24,47.14]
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

const postie: Look = { skin: "#c98f5f", body: "#c8102e", outfit: "shirt", shirt: "#e02040", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const customer: Look = { skin: "#d9a06a", body: "#2e6a8c", outfit: "shirt", shirt: "#4aa8d8", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const official: Look = { skin: "#e8b98d", body: "#2a2a3a", outfit: "suit", shirt: "#f5f7fa", hair: "grey", hairColor: "#a9aab4", shoe: "#0c0c12" };
const staffer: Look = { skin: "#a8764a", body: "#4a5a3a", outfit: "shirt", shirt: "#6a7d4f", hair: "grey", hairColor: "#c9c9c9", shoe: "#0c0c12" };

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


const Parcels=({y=0}:{y?:number})=>(<>
 {[[-5.2,0.9,-5.6,2.6],[-2.2,0.7,-6.2,2.0],[3.4,0.9,-5.8,2.6],[5.8,0.65,-6.4,1.8],[0.6,0.6,-6.6,1.7]].map(([x,yy,z,s],i)=>(
  <group key={i} position={[x,yy+y,z]} rotation={[0,(i%3-1)*0.18,0]}>
   <Box p={[0,0,0]} s={[s,s*0.72,s*0.8]} color={i%2?"#c89a62":"#d8ae74"} line={1}/>
   <Box p={[0,s*0.37,0]} s={[s*0.28,0.1,s*0.82]} color="#8c6a44" line={0}/>
   <Box p={[s*0.18,0,s*0.41]} s={[s*0.42,s*0.34,0.06]} color="#f5f7fa" line={0}/>
  </group>))}
</>);
const PostOffice=()=>(<group position={[0,0,-9.2]}>
 <Box p={[0,3.4,0]} s={[13,6.8,2]} color="#f0e6d4" line={1}/>
 <Box p={[0,7.3,0]} s={[14,1.1,2.6]} color="#c8102e" line={1}/>
 <Box p={[0,1.9,1.05]} s={[2.4,3.8,0.16]} color="#3a4a5e" line={1}/>
 {[-4.6,-2.3,2.3,4.6].map(x=><Box key={x} p={[x,4.6,1.05]} s={[1.7,1.9,0.16]} color="#a8d8f0" line={1}/>)}
 {[-4.6,4.6].map(x=><Box key={x} p={[x,1.9,1.05]} s={[1.7,2.2,0.16]} color="#ffe9a8" line={1}/>)}
</group>);
const Screen=({x=0,red=false}:{x?:number;red?:boolean})=>(<group position={[x,3.1,-6.8]}>
 <Box p={[0,0,0]} s={[6.4,4.2,0.35]} color="#101828" line={1}/>
 <Box p={[0,0,0.22]} s={[5.8,3.6,0.1]} color={red?"#5e1220":"#123a4e"} line={0}/>
 {[1.1,0.35,-0.4,-1.15].map((yy,i)=><Box key={i} p={[-0.4+(i%2)*0.7,yy,0.3]} s={[3.6-(i%2)*1.2,0.34,0.08]} color={red?"#ff8a9a":"#7ae0c8"} line={0}/>)}
 <Box p={[0,-2.5,0]} s={[0.5,0.9,0.4]} color="#2a2a3a" line={1}/>
</group>);
const Shield=()=>(<group position={[0,3.4,-6.6]}>
 <Box p={[0,0.4,0]} s={[4.6,4.4,0.4]} color="#1e7a4e" line={1}/>
 <Box p={[0,-2.2,0]} s={[2.6,1.6,0.4]} color="#1e7a4e" line={1}/>
 <group rotation={[0,0,-0.7]}><Box p={[-0.7,0.1,0.3]} s={[0.55,1.7,0.15]} color="#f5f7fa" line={0}/></group>
 <group rotation={[0,0,0.65]}><Box p={[0.75,0.55,0.3]} s={[0.55,2.7,0.15]} color="#f5f7fa" line={0}/></group>
</group>);
const Cards=()=>(<>
 {[[-3.6,"#2e6a8c"],[0,"#c9a227"],[3.6,"#5e3d8c"]].map(([x,c],i)=>(
  <group key={i} position={[x as number,3.2,-6.6]} rotation={[0,0,(i-1)*0.12]}>
   <Box p={[0,0,0]} s={[3.1,2.0,0.18]} color={c as string} line={1}/>
   <Box p={[0,0.55,0.14]} s={[3.1,0.45,0.06]} color="#101828" line={0}/>
   <Box p={[-0.7,-0.45,0.14]} s={[1.3,0.4,0.06]} color="#ffd36a" line={0}/>
   <group rotation={[0,0,0.75]}><Box p={[0,0,0.22]} s={[0.34,3.4,0.1]} color="#e02040" line={0}/></group>
   <group rotation={[0,0,-0.75]}><Box p={[0,0,0.22]} s={[0.34,3.4,0.1]} color="#e02040" line={0}/></group>
  </group>))}
</>);
const K=(a:number,b:number):Key[]=>[{t:a,pos:[0,4.4,11.6],look:[0,4.5,-6],fov:60},{t:b,pos:[0,4.2,10.2],look:[0,4.5,-6],fov:58}];

const S1=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(0,4.84)} impacts={[[0.3,0.11],[2.2,0.09]]}/><Lights warm="#ffe9c4"/>
 <Floor kind="tile" a="#3e3430" b="#322a26" unit={2.6} w={58} d={48}/><PostOffice/><Parcels/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={postie} f={f} pose={{mood:"shock",arms:"chest",lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.2} look={customer} f={f} pose={{mood:"shock",arms:"chest",lookX:-0.5}}/>
 {t<2.4?<B k={pop(t,0.1)} frame="#e02040" lines={[{t:"5 MILLION",s:150,c:"#ffd36a"},{t:"PEOPLE",s:120,c:"#f5f7fa"}]}/>:null}
 {t>=2.4?<B k={pop(t,2.5)} frame="#e02040" lines={[{t:"AUSTRALIA POST",s:92,c:"#ff8a9a"},{t:"HACKED",s:140,c:"#f5f7fa"}]}/>:null}
</>);
const S2=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(4.84,10.25)} impacts={[[5.0,0.08],[8.7,0.09]]}/><Lights warm="#d8e8f4"/>
 <Floor kind="tile" a="#2c3644" b="#222a36" unit={2.6} w={58} d={48}/><Screen red/><Parcels/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={postie} f={f} pose={{mood:"worry",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.2} look={customer} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<7.4?<B k={pop(t,5.0)} frame="#8ac8e8" lines={[{t:"SENDER + RECEIVER",s:78,c:"#a8d8f0"},{t:"PARCEL DETAILS",s:88,c:"#f5f7fa"}]}/>:null}
 {t>=7.4?<B k={pop(t,7.5)} frame="#e02040" lines={[{t:"DATA SCAMMERS",s:92,c:"#ff8a9a"},{t:"LOVE TO ABUSE",s:96,c:"#f5f7fa"}]}/>:null}
</>);
const S3=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(10.25,16.27)} impacts={[[10.4,0.08],[12.3,0.1],[15.6,0.08]]}/><Lights warm="#cfe0ee"/>
 <Floor kind="tile" a="#33413a" b="#28342e" unit={2.6} w={58} d={48}/><PostOffice/><Parcels/>
 <Person p={[0,0,-2.0]} h={4.4} look={official} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:0}}/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={postie} f={f} pose={{mood:"worry",arms:"down",lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.2} look={customer} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<13.0?<B k={pop(t,10.4)} frame="#8ac8e8" lines={[{t:"INTRUSION DETECTED",s:80,c:"#a8d8f0"},{t:"FRIDAY DEC 4",s:104,c:"#f5f7fa"}]}/>:null}
 {t>=13.0?<B k={pop(t,13.1)} frame="#e8b84a" lines={[{t:"PUBLIC TOLD",s:104,c:"#ffd36a"},{t:"ON TUESDAY",s:112,c:"#f5f7fa"}]}/>:null}
</>);
const S4=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(16.27,19.94)} impacts={[[16.4,0.08],[18.6,0.08]]}/><Lights warm="#ffe9c4"/>
 <Floor kind="tile" a="#3e3428" b="#30281e" unit={2.6} w={58} d={48}/><Screen/><Parcels/>
 <Person p={[-2.7,0,-0.9]} h={4.2} look={customer} f={f} pose={{mood:"shock",arms:"chest",lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.3} look={postie} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<18.2?<B k={pop(t,16.4)} frame="#e8b84a" lines={[{t:"CUSTOMERS:",s:104,c:"#ffd36a"},{t:"NAMES + ADDRESSES",s:80,c:"#f5f7fa"}]}/>:null}
 {t>=18.2?<B k={pop(t,18.3)} frame="#8ac8e8" lines={[{t:"EMAILS",s:128,c:"#a8d8f0"},{t:"ACCESSED",s:112,c:"#f5f7fa"}]}/>:null}
</>);
const S5=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(19.94,25.63)} impacts={[[20.9,0.09],[21.4,0.11],[23.5,0.08]]}/><Lights warm="#e2f4e4"/>
 <Floor kind="tile" a="#27403a" b="#1e322c" unit={2.6} w={58} d={48}/><Shield/><Cards/>
 <Person p={[-2.7,0,-0.9]} h={4.2} look={customer} f={f} pose={{mood:"shock",arms:"chest",lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.3} look={postie} f={f} pose={{mood:"worry",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:-0.5}}/>
 {t<21.2?<B k={pop(t,20.0)} frame="#e8b84a" lines={[{t:"BUT HERE IS",s:104,c:"#ffd36a"},{t:"THE TWIST",s:124,c:"#f5f7fa"}]}/>:null}
 {t>=21.2&&t<23.4?<B k={pop(t,21.3)} frame="#2ee08a" lines={[{t:"NO BANK DETAILS",s:88,c:"#7ae0b8"},{t:"NO CREDIT CARDS",s:88,c:"#f5f7fa"}]}/>:null}
 {t>=23.4?<B k={pop(t,23.5)} frame="#2ee08a" lines={[{t:"NO IDENTITY",s:112,c:"#7ae0b8"},{t:"DOCUMENTS TAKEN",s:84,c:"#f5f7fa"}]}/>:null}
</>);
const S6=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(25.63,35.19)} impacts={[[25.8,0.09],[28.5,0.11],[32.1,0.08]]}/><Lights warm="#f4dcc8"/>
 <Floor kind="tile" a="#44302c" b="#362622" unit={2.6} w={58} d={48}/><PostOffice/><Parcels/>
 <Person p={[0,0,-2.0]} h={4.4} look={staffer} f={f} pose={{mood:"shock",arms:"chest",lookX:0}}/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={postie} f={f} pose={{mood:"worry",arms:"chest",lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.2} look={customer} f={f} pose={{mood:"worry",arms:"down",lookX:-0.5}}/>
 {t<27.1?<B k={pop(t,25.8)} frame="#e02040" lines={[{t:"STAFF HIT",s:120,c:"#ff8a9a"},{t:"HARDER",s:130,c:"#f5f7fa"}]}/>:null}
 {t>=27.1&&t<30.6?<B k={pop(t,27.2)} frame="#e8b84a" lines={[{t:"335,000",s:150,c:"#ffd36a"},{t:"EMPLOYEES",s:108,c:"#f5f7fa"}]}/>:null}
 {t>=30.6&&t<33.2?<B k={pop(t,30.7)} frame="#8ac8e8" lines={[{t:"PHONE + BIRTH DATES",s:78,c:"#a8d8f0"},{t:"SALARIES EXPOSED",s:84,c:"#f5f7fa"}]}/>:null}
 {t>=33.2?<B k={pop(t,33.3)} frame="#c9a2e8" lines={[{t:"SUPERANNUATION",s:92,c:"#d8b8f8"},{t:"DETAILS TOO",s:104,c:"#f5f7fa"}]}/>:null}
</>);
const S7=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(35.19,41.24)} impacts={[[35.4,0.08],[37.0,0.09],[39.5,0.08]]}/><Lights warm="#d8f0e0"/>
 <Floor kind="tile" a="#2c4038" b="#22322c" unit={2.6} w={58} d={48}/><Shield/><Parcels/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={postie} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.2} look={customer} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<37.8?<B k={pop(t,35.4)} frame="#2ee08a" lines={[{t:"INCIDENT",s:116,c:"#7ae0b8"},{t:"CONTAINED",s:124,c:"#f5f7fa"}]}/>:null}
 {t>=37.8&&t<39.6?<B k={pop(t,37.9)} frame="#8ac8e8" lines={[{t:"DELIVERIES",s:112,c:"#a8d8f0"},{t:"UNAFFECTED",s:112,c:"#f5f7fa"}]}/>:null}
 {t>=39.6?<B k={pop(t,39.7)} frame="#e8b84a" lines={[{t:"AFFECTED PEOPLE",s:88,c:"#ffd36a"},{t:"BEING CONTACTED",s:88,c:"#f5f7fa"}]}/>:null}
</>);
const S8=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(41.24,47.14)} impacts={[[41.4,0.09],[43.0,0.09],[45.9,0.08]]}/><Lights warm="#ffe9c4"/>
 <Floor kind="tile" a="#2c2c3e" b="#222232" unit={2.6} w={60} d={52}/><PostOffice/><Parcels/>
 <StreetLamp p={[-8.4,0,-3.6]}/><StreetLamp p={[8.4,0,-3.6]}/>
 <Person p={[-2.7,0,-0.9]} h={4.2} look={customer} f={f} pose={{mood:"worry",arms:"chest",lookX:0.4}}/>
 <Person p={[2.7,0,-0.9]} h={4.3} look={postie} f={f} pose={{mood:"worry",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:-0.4}}/>
 {t<43.5?<B k={pop(t,41.4)} frame="#e02040" lines={[{t:"WATCH FOR",s:116,c:"#ff8a9a"},{t:"SCAMS",s:150,c:"#f5f7fa"}]}/>:null}
 {t>=43.5&&t<45.7?<B k={pop(t,43.6)} frame="#e8b84a" lines={[{t:"NEVER SHARE",s:108,c:"#ffd36a"},{t:"PASSWORDS OR CODES",s:78,c:"#f5f7fa"}]}/>:null}
 {t>=45.7?<group position={[0,8.2,-5.2]} scale={[pop(t,45.85),pop(t,45.85),1]}><Sign p={[0,0,0]} s={[12.6,2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c"/></group>:null}
</>);

const CUTS=[0,4.84,10.25,16.27,19.94,25.63,35.19,41.24,47.14];
export const FbV75: React.FC = () => {
  const f=useCurrentFrame(), t=f/FPS;
  return (
    <AbsoluteFill style={{background:"#000"}}>
      <Audio src={staticFile("mix.wav")}/>
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#2a1c1c">{(c)=><S1 {...c}/>}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#16222e" trans="flash">{(c)=><S2 {...c}/>}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1c2a26">{(c)=><S3 {...c}/>}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#2a241c" trans="zoom">{(c)=><S4 {...c}/>}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#14261e" trans="flash">{(c)=><S5 {...c}/>}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#2a1a16">{(c)=><S6 {...c}/>}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#16261e" trans="zoom">{(c)=><S7 {...c}/>}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#1a1a2c" trans="zoom">{(c)=><S8 {...c}/>}</Scene>
      <Grade t={t} shaft={false} tint="rgba(220,160,140,.05)"/>
      <Captions/>
    </AbsoluteFill>
  );
};
