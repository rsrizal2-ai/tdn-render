// FB REEL #77 — "Under 16? No TikTok. No YouTube."
// FB 18:00 slot, batch 9 Dec 2026, premake 9 Dec 2026. Britain plans to
// ban under-16s from around 200 social media services from 26 May 2027;
// minimum account age 13->16, highly effective age checks; fines up to
// GBP18m or 10% of qualifying worldwide revenue. Expected covered:
// TikTok, YouTube, Instagram, Facebook, X, Snapchat, Reddit, Threads,
// Twitch, Discord, Pinterest. WhatsApp/Roblox/Spotify expected out.
// Final list NOT yet set: Ofcom to publish May 2027 (payoff, middle).
// Verified 9 Dec 2026 >=2 independent: Reuters + BBC (via 8 Dec reports),
// DCMS; scout-2026-12-09-world.md. Generic phones, no brand logos.
// Hook-first, payoff middle. 9:16 720x1280 30fps, 1377 frames (45.79 s).
// CUTS=[0,9.03,17.12,24.19,30.35,37.46,40.85,45.79]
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
const teen: Look = { skin: "#a8764a", body: "#3a6ad8", outfit: "shirt", shirt: "#5a8ae8", hair: "grey", hairColor: "#c9c9c9", shoe: "#0c0c12" };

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


const Phone = ({x=0,z=-6.2,c="#1c2432",screen="#7ac8f0",tilt=0}:{x?:number;z?:number;c?:string;screen?:string;tilt?:number}) => (<group position={[x,0,z]} rotation={[0,0,tilt]}>
 <Box p={[0,3.1,0]} s={[2.6,6.2,0.5]} color={c} line={1}/>
 <Box p={[0,3.35,0.3]} s={[2.15,5.3,0.12]} color={screen} line={0}/>
 <Box p={[0,0.45,0.3]} s={[0.7,0.18,0.12]} color="#f5f7fa" line={0}/>
 {[4.9,3.9,2.9].map(y=><Box key={y} p={[0,y,0.38]} s={[1.7,0.55,0.06]} color="#ffffff" line={0}/>)}
</group>);
const Gate = ({x=0,z=-3.2}:{x?:number;z?:number}) => (<group position={[x,0,z]}>
 <Box p={[-3.4,2.2,0]} s={[0.55,4.4,0.55]} color="#c93a3a" line={1}/>
 <Box p={[3.4,2.2,0]} s={[0.55,4.4,0.55]} color="#c93a3a" line={1}/>
 <Box p={[0,3.9,0]} s={[7.4,0.6,0.4]} color="#f5f7fa" line={1}/>
 <Box p={[0,3.9,0.24]} s={[7.4,0.28,0.06]} color="#c93a3a" line={0}/>
</group>);
const Skyline = () => (<>
 {[-9,-5.5,-2,2,5.5,9].map((x,i)=><Box key={x} p={[x,3+(i%3),-12]} s={[3,6+(i%3)*2,2]} color={i%2?"#24304a":"#1c263e"} line={1}/>)}
 {[0,1,2,3,4,5,6,7].map(i=><Glow key={i} p={[-8+i*2.3,4.5+(i%3)*1.6,-10.8]} r={0.28} color="#ffd36a" o={0.75}/>)}
</>);
const K=(a:number,b:number):Key[]=>[{t:a,pos:[0,4.4,11.6],look:[0,4.5,-6],fov:60},{t:b,pos:[0,4.2,10.2],look:[0,4.5,-6],fov:58}];

const S1=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(0,9.03)} impacts={[[0.3,0.1],[2.6,0.09],[5.0,0.09],[7.2,0.09]]}/><Lights warm="#d8e8f8"/>
 <Floor kind="tile" a="#26324a" b="#1e283c" unit={2.6} w={58} d={48}/><Skyline/>
 <Phone x={-4.6} screen="#f06a8a" tilt={0.06}/><Phone x={4.6} screen="#e83a3a" tilt={-0.06}/><Gate/>
 <Person p={[0,0,-0.9]} h={4.0} look={teen} f={f} pose={{mood:"shock",arms:"chest",lookX:0}}/>
 <Person p={[-2.9,0,-0.9]} h={4.3} look={official} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:0.5}}/>
 {t<2.5?<B k={pop(t,0.1)} frame="#ffd36a" lines={[{t:"UNDER 16?",s:132,c:"#ffd36a"},{t:"NO TIKTOK",s:112,c:"#f5f7fa"}]}/>:null}
 {t>=2.5&&t<4.7?<B k={pop(t,2.6)} frame="#e83a3a" lines={[{t:"NO YOUTUBE",s:112,c:"#ffb0b0"},{t:"BRITAIN PLANS A BAN",s:72,c:"#f5f7fa"}]}/>:null}
 {t>=4.7&&t<7.0?<B k={pop(t,4.8)} frame="#7ac8f0" lines={[{t:"~200 SERVICES",s:104,c:"#a8dcf8"},{t:"EXPECTED IN SCOPE",s:76,c:"#f5f7fa"}]}/>:null}
 {t>=7.0?<B k={pop(t,7.1)} frame="#c9a227" lines={[{t:"WAIT FOR WHAT'S",s:88,c:"#ffd36a"},{t:"STILL MISSING",s:104,c:"#f5f7fa"}]}/>:null}
</>);
const S2=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(9.03,17.12)} impacts={[[9.2,0.08],[12.6,0.08],[15.2,0.08]]}/><Lights warm="#ffe9d8"/>
 <Floor kind="tile" a="#3a2c4a" b="#2e223c" unit={2.6} w={58} d={48}/><Skyline/>
 <Phone x={-5.2} screen="#8a5ae8"/><Phone x={0} z={-7.2} screen="#f06a8a"/><Phone x={5.2} screen="#3aa8e8"/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={official} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.0} look={teen} f={f} pose={{mood:"worry",arms:"chest",lookX:-0.5}}/>
 {t<12.4?<B k={pop(t,9.2)} frame="#f06a8a" lines={[{t:"EXPECTED:",s:80,c:"#ffb0c8"},{t:"TIKTOK · YOUTUBE",s:84,c:"#f5f7fa"}]}/>:null}
 {t>=12.4&&t<15.0?<B k={pop(t,12.5)} frame="#7ac8f0" lines={[{t:"INSTAGRAM · FACEBOOK",s:68,c:"#a8dcf8"},{t:"X · SNAPCHAT · REDDIT",s:68,c:"#f5f7fa"}]}/>:null}
 {t>=15.0?<B k={pop(t,15.1)} frame="#c9a227" lines={[{t:"THREADS · TWITCH",s:80,c:"#ffd36a"},{t:"DISCORD · PINTEREST",s:80,c:"#f5f7fa"}]}/>:null}
</>);
const S3=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(17.12,24.19)} impacts={[[17.3,0.08],[20.9,0.1],[22.5,0.08]]}/><Lights warm="#d8f0e8"/>
 <Floor kind="tile" a="#24403a" b="#1c322e" unit={2.6} w={58} d={48}/><Skyline/><Gate z={-4.2}/>
 <Phone x={5.4} screen="#4ad8a8"/>
 <Person p={[-2.7,0,-0.9]} h={4.3} look={official} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:0.5}}/>
 <Person p={[2.7,0,-0.9]} h={4.0} look={teen} f={f} pose={{mood:"worry",arms:"down",lookX:-0.5}}/>
 {t<20.7?<B k={pop(t,17.3)} frame="#4ad8a8" lines={[{t:"26 MAY 2027",s:116,c:"#8af0c8"},{t:"PLANNED START",s:84,c:"#f5f7fa"}]}/>:null}
 {t>=20.7&&t<22.4?<B k={pop(t,20.8)} frame="#ffd36a" lines={[{t:"AGE 13 → 16",s:120,c:"#ffd36a"},{t:"MINIMUM ACCOUNT AGE",s:68,c:"#f5f7fa"}]}/>:null}
 {t>=22.4?<B k={pop(t,22.5)} frame="#7ac8f0" lines={[{t:"HIGHLY EFFECTIVE",s:84,c:"#a8dcf8"},{t:"AGE CHECKS",s:104,c:"#f5f7fa"}]}/>:null}
</>);
const S4=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(24.19,30.35)} impacts={[[24.4,0.11],[27.4,0.09]]}/><Lights warm="#ffe9c4"/>
 <Floor kind="tile" a="#4a3424" b="#3a281c" unit={2.6} w={58} d={48}/><Skyline/>
 <Phone x={-5.2} screen="#f5f7fa" tilt={0.1}/><Phone x={5.2} screen="#f5f7fa" tilt={-0.1}/>
 <Box p={[0,3.2,-6.4]} s={[5.2,6.4,0.4]} color="#f5efe0" line={1}/>
 <Box p={[0,5.6,-6.1]} s={[4.2,0.5,0.1]} color="#c9a227" line={0}/>
 {[4.4,3.5,2.6].map(y=><Box key={y} p={[-0.8,y,-6.1]} s={[2.6,0.32,0.1]} color="#9aa4b4" line={0}/>)}
 <Person p={[0,0,-0.9]} h={4.4} look={official} f={f} pose={{mood:"deadpan",arms:"chest",lookX:0}}/>
 <Person p={[-2.9,0,-0.9]} h={4.0} look={teen} f={f} pose={{mood:"shock",arms:"chest",lookX:0.5}}/>
 {t<27.2?<B k={pop(t,24.4)} frame="#e83a3a" lines={[{t:"THE TWIST:",s:88,c:"#ffb0b0"},{t:"NO FINAL LIST YET",s:88,c:"#f5f7fa"}]}/>:null}
 {t>=27.2?<B k={pop(t,27.3)} frame="#ffd36a" lines={[{t:"OFCOM PUBLISHES IT",s:80,c:"#ffd36a"},{t:"MAY 2027",s:120,c:"#f5f7fa"}]}/>:null}
</>);
const S5=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(30.35,37.46)} impacts={[[30.6,0.08],[33.0,0.11],[35.2,0.1]]}/><Lights warm="#f8e0d8"/>
 <Floor kind="tile" a="#4a2630" b="#3a1e26" unit={2.6} w={58} d={48}/><Skyline/>
 <Phone x={-5.0} screen="#e83a3a"/><Phone x={5.0} screen="#f0a83a"/>
 {[[-2.2,1.1],[0,1.1],[2.2,1.1],[-1.1,2.2],[1.1,2.2]].map(([x,y],i)=><Box key={i} p={[x,y,-4.6]} s={[2.0,1.05,1.1]} color="#d8b84a" line={1}/>)}
 <Person p={[-2.9,0,-0.9]} h={4.3} look={official} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:0.5}}/>
 <Person p={[2.9,0,-0.9]} h={4.2} look={neighbour} f={f} pose={{mood:"shock",arms:"chest",lookX:-0.5}}/>
 {t<32.8?<B k={pop(t,30.6)} frame="#f0a83a" lines={[{t:"BREAK THE RULES?",s:88,c:"#ffc88a"},{t:"FACE A FINE",s:104,c:"#f5f7fa"}]}/>:null}
 {t>=32.8&&t<35.0?<B k={pop(t,32.9)} frame="#ffd36a" lines={[{t:"UP TO £18 MILLION",s:88,c:"#ffd36a"},{t:"OR...",s:96,c:"#f5f7fa"}]}/>:null}
 {t>=35.0?<B k={pop(t,35.1)} frame="#e83a3a" lines={[{t:"10% OF GLOBAL",s:104,c:"#ffb0b0"},{t:"QUALIFYING REVENUE",s:72,c:"#f5f7fa"}]}/>:null}
</>);
const S6=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(37.46,40.85)} impacts={[[37.6,0.08]]}/><Lights warm="#d8f0d8"/>
 <Floor kind="tile" a="#2a4430" b="#213626" unit={2.6} w={58} d={48}/><Skyline/>
 <Phone x={-5.0} screen="#4ad86a"/><Phone x={0} z={-7.2} screen="#7ac8f0"/><Phone x={5.0} screen="#4ad8a8"/>
 <Person p={[0,0,-0.9]} h={4.0} look={teen} f={f} pose={{mood:"smile",arms:"chest",lookX:0}}/>
 {t<40.85?<B k={pop(t,37.6)} frame="#4ad86a" lines={[{t:"EXPECTED TO STAY OUT:",s:64,c:"#8af0a8"},{t:"WHATSAPP · ROBLOX · SPOTIFY",s:58,c:"#f5f7fa"}]}/>:null}
</>);
const S7=({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K(40.85,45.79)} impacts={[[40.9,0.09],[44.4,0.08]]}/><Lights warm="#ffe9c4"/>
 <Floor kind="tile" a="#26324a" b="#1e283c" unit={2.6} w={60} d={52}/><Skyline/><Gate z={-4.6}/>
 <StreetLamp p={[-8.4,0,-3.6]}/><StreetLamp p={[8.4,0,-3.6]}/>
 <Person p={[-2.7,0,-0.9]} h={4.0} look={teen} f={f} pose={{mood:"worry",arms:"chest",lookX:0.4}}/>
 <Person p={[2.7,0,-0.9]} h={4.3} look={official} f={f} pose={{mood:"deadpan",arms:"chest",lookX:-0.4}}/>
 {t<44.25?<B k={pop(t,40.95)} frame="#ffd36a" lines={[{t:"A DATE, BUT NO",s:96,c:"#ffd36a"},{t:"FULL GUEST LIST",s:96,c:"#f5f7fa"}]}/>:null}
 {t>=44.25?<group position={[0,8.2,-5.2]} scale={[pop(t,44.4),pop(t,44.4),1]}><Sign p={[0,0,0]} s={[12.6,2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c"/></group>:null}
</>);

const CUTS=[0,9.03,17.12,24.19,30.35,37.46,40.85,45.79];
export const FbV77: React.FC = () => {
  const f=useCurrentFrame(), t=f/FPS;
  return (
    <AbsoluteFill style={{background:"#000"}}>
      <Audio src={staticFile("mix.wav")}/>
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#141e30">{(c)=><S1 {...c}/>}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#241832" trans="flash">{(c)=><S2 {...c}/>}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#14261f">{(c)=><S3 {...c}/>}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#2a1c12" trans="zoom">{(c)=><S4 {...c}/>}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#2a141c">{(c)=><S5 {...c}/>}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#16261a">{(c)=><S6 {...c}/>}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#141e30" trans="zoom">{(c)=><S7 {...c}/>}</Scene>
      <Grade t={t} shaft={false} tint="rgba(140,180,220,.05)"/>
      <Captions/>
    </AbsoluteFill>
  );
};
