// FB REEL #143 - "20 Countries - AI Lured Them to War" FB 12:00 premake 17 Dec 2026. Anthropic/OpenAI/Meta 15 Dec via Reuters: Skala Technologies allegedly used AI fake job ads, ~$15,000 + $2,500/mo, Indonesia on OpenAI target list, Sep pipeline 190/61 visas/15 arrived/1 enlisted, bonus reportedly never meant paid in full, Skala denies. Alleged framing, no victim identification. 869 frames 28.88s. CUTS=[0,5.51,12.99,16.3,25.61,28.88]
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

const suit: Look = { skin: "#e8b88a", body: "#1a2340", outfit: "shirt", shirt: "#33477a", hair: "short", hairColor: "#2a2a2a", shoe: "#0c0c12" };
const man: Look = { skin: "#c98f5f", body: "#3a3a46", outfit: "shirt", shirt: "#4c4c5c", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const woman: Look = { skin: "#d9a06a", body: "#63304a", outfit: "shirt", shirt: "#7a3a58", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const player: Look = { skin: "#b97f4e", body: "#7a2a1e", outfit: "shirt", shirt: "#93392a", hair: "short", hairColor: "#14100c", shoe: "#e8e2d2" };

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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.18) contrast(1.07) brightness(1.02)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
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
const B = ({ k, frame, lines, y = 10.9 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={13.9} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const star: Look = { skin: "#8a5a34", body: "#e8e2d2", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#14100c", shoe: "#c9a227" };
const legend: Look = { skin: "#e8b88a", body: "#6ab8e8", outfit: "shirt", shirt: "#a8d8f5", hair: "short", hairColor: "#2a1c12", shoe: "#0c0c12" };
const mate: Look = { skin: "#e8b88a", body: "#24406e", outfit: "shirt", shirt: "#2e5aa8", hair: "short", hairColor: "#2a2a2a", shoe: "#f5f7fa" };




const seeker: Look = { skin: "#c98f5f", body: "#24406e", outfit: "shirt", shirt: "#2e5aa8", hair: "short", hairColor: "#14100c", shoe: "#f5f7fa" };
const recruiter: Look = { skin: "#e8b88a", body: "#3a3a46", outfit: "shirt", shirt: "#4c4c5c", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const woman2: Look = { skin: "#d9a06a", body: "#63304a", outfit: "shirt", shirt: "#7a3a58", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };

// City office backdrop: towers with lit windows, street.
const City = ({c="#1c2438"}:{c?:string}) => (<>
  <Box p={[0,5.2,-12.4]} s={[34,10.4,0.6]} color={c} line={1} />
  {[-13,-9,-5,-1,3,7,11].map((x)=><group key={x}>{[2.4,4.4,6.4,8.4].map((y)=><Box key={y} p={[x,y,-12.05]} s={[2.6,1.2,0.08]} color="#ffd98a" line={0} />)}</group>)}
  <Box p={[0,0.03,-1.2]} s={[18,0.05,0.22]} color="#ffd36a" line={0} />
</>);
const Ground = () => <Floor kind="tile" a="#2c3140" b="#232834" unit={2.6} w={58} d={48} />;
// Giant phone with job ad
const Phone = ({p,lines}:{p:V3;lines:{t:string;s?:number;c?:string}[]}) => (
  <group position={p}>
    <Box p={[0,2.6,0]} s={[3.4,5.6,0.35]} color="#14161c" line={1} />
    <Board p={[0,2.9,0.22]} w={3.0} bg="#f5f7fa" frame="#2e5aa8" lines={lines} />
    <Ball p={[0,0.15,0.22]} r={0.22} color="#8a93a8" />
  </group>
);
const Money = ({p}:{p:V3}) => (<group position={p}>
  <Box p={[0,0.5,0]} s={[2.6,1.0,1.4]} color="#7ac98a" line={1} />
  <Box p={[0,1.15,0]} s={[2.2,0.35,1.1]} color="#a8e0b0" line={1} />
  <Cyl p={[0,1.5,0]} rt={0.55} h={0.18} color="#ffd36a" line={1} />
</group>);

const S1 = ({t,f}:Ctx) => (<>
  <Cam t={t} keys={K(0,5.51)} impacts={[[1.0,0.06]]} /><Lights warm="#dfe8f7" />
  <Ground /><City />
  <Phone p={[2.9,0,-4.2]} lines={[{t:"JOB OFFER",s:120,c:"#2e5aa8"},{t:"$15,000",s:150,c:"#1e7a3a"}]} />
  <Person p={[-2.2,0,-1.7]} h={3.5} look={seeker} f={f} pose={{mood:"nerv",arms:"point",armK:0.8,lookX:0.5}} />
  <Person p={[0.2,0,-2.0]} h={3.5} look={woman2} f={f} pose={{mood:"nerv",arms:"down",lookX:0.4}} />
  {t<3.74 ? <B k={1} frame="#ffd36a" lines={[{t:"20 COUNTRIES",s:104,c:"#ffd36a"},{t:"AI ALLEGEDLY LURED THEM",s:58,c:"#f5f7fa"},{t:"TO RUSSIA'S WAR",s:76,c:"#ff8a6a"}]} /> : null}
  {t>=3.74 ? <B k={pop(t,3.74)} frame="#ff8a6a" lines={[{t:"INDONESIA WAS",s:88,c:"#f5f7fa"},{t:"ON THE TARGET LIST",s:72,c:"#ff8a6a"}]} /> : null}
</>);
const S2 = ({t,f}:Ctx) => (<>
  <Cam t={t} keys={K(5.51,12.99)} /><Lights warm="#ffe9c4" />
  <Ground /><City c="#24304a" />
  <Phone p={[-3.0,0,-4.4]} lines={[{t:"DRIVER / PLUMBER",s:78,c:"#2e5aa8"},{t:"NON-COMBAT",s:96,c:"#1e7a3a"}]} />
  <Money p={[2.6,0,-3.6]} />
  <Person p={[0.4,0,-1.7]} h={3.5} look={recruiter} f={f} pose={{mood:"nerv",arms:"point",armK:0.8,lookX:-0.4}} />
  <Person p={[2.9,0,-1.9]} h={3.5} look={seeker} f={f} pose={{mood:"nerv",arms:"down",lookX:-0.3}} />
  {t<7.57 ? <B k={pop(t,5.59)} frame="#c8ccd8" lines={[{t:"ANTHROPIC, OPENAI",s:72,c:"#f5f7fa"},{t:"AND META SAY",s:84,c:"#ffd36a"}]} /> : null}
  {t>=7.57 && t<10.06 ? <B k={pop(t,7.57)} frame="#ffd36a" lines={[{t:"FAKE JOB ADS",s:96,c:"#ffd36a"},{t:"NON-COMBAT WORK",s:72,c:"#f5f7fa"}]} /> : null}
  {t>=10.06 && t<11.71 ? <B k={pop(t,10.06)} frame="#7ac98a" lines={[{t:"$15,000",s:140,c:"#7ac98a"},{t:"UP FRONT",s:84,c:"#f5f7fa"}]} /> : null}
  {t>=11.71 ? <B k={pop(t,11.71)} frame="#7ac98a" lines={[{t:"$2,500",s:140,c:"#7ac98a"},{t:"A MONTH",s:84,c:"#f5f7fa"}]} /> : null}
</>);
const S3 = ({t,f}:Ctx) => (<>
  <Cam t={t} keys={K(12.99,16.3)} impacts={[[12.99,0.07]]} /><Lights warm="#f7dfe0" />
  <Ground /><City c="#38202a" />
  <Phone p={[3.0,0,-4.4]} lines={[{t:"BONUS",s:130,c:"#8c2e3e"},{t:"$0 ?",s:170,c:"#8c2e3e"}]} />
  <Person p={[-2.0,0,-1.7]} h={3.5} look={seeker} f={f} pose={{mood:"nerv",arms:"down",lookX:0.5}} />
  <Person p={[0.6,0,-1.9]} h={3.5} look={woman2} f={f} pose={{mood:"nerv",arms:"point",armK:0.7,lookX:0.4}} />
  {t<14.51 ? <B k={pop(t,13.07)} frame="#ff8a6a" lines={[{t:"BUT THE FULL BONUS",s:72,c:"#f5f7fa"},{t:"REPORTEDLY...",s:84,c:"#ff8a6a"}]} /> : null}
  {t>=14.51 ? <B k={pop(t,14.51)} frame="#ff8a6a" lines={[{t:"NEVER MEANT",s:104,c:"#ff8a6a"},{t:"TO BE PAID",s:96,c:"#f5f7fa"}]} /> : null}
</>);
const S4 = ({t,f}:Ctx) => {
  const walk = lerp(-3.4,1.8,seg(t,17.49,23.31));
  return (<>
  <Cam t={t} keys={K(16.3,25.61)} /><Lights warm="#dfe8f7" />
  <Ground /><City />
  {[-4.5,-1.5,1.5,4.5].map((x,i)=><group key={x}><Box p={[x,2.2,-6.8]} s={[0.35,4.4,0.35]} color="#8a93a8" line={1} /><Box p={[x,4.55,-6.8]} s={[2.2,0.35,0.35]} color={i===3?"#ff8a6a":"#ffd36a"} line={1} /></group>)}
  <Person p={[walk,0,-2.2]} h={3.5} look={seeker} f={f} pose={{mood:"nerv",arms:"down",lookX:0.4}} />
  <Person p={[-3.8,0,-1.8]} h={3.4} look={woman2} f={f} pose={{mood:"nerv",arms:"down",lookX:0.4}} />
  {t<17.49 ? <B k={pop(t,16.38)} frame="#c8ccd8" lines={[{t:"SEPTEMBER ALONE",s:84,c:"#f5f7fa"},{t:"THE PIPELINE",s:96,c:"#ffd36a"}]} /> : null}
  {t>=17.49 && t<19.4 ? <B k={pop(t,17.49)} frame="#ffd36a" lines={[{t:"190 ENTERED",s:110,c:"#ffd36a"},{t:"THE PIPELINE",s:72,c:"#f5f7fa"}]} /> : null}
  {t>=19.4 && t<21.38 ? <B k={pop(t,19.4)} frame="#ffd36a" lines={[{t:"61 PROCESSED",s:100,c:"#ffd36a"},{t:"FOR VISAS",s:84,c:"#f5f7fa"}]} /> : null}
  {t>=21.38 && t<23.53 ? <B k={pop(t,21.38)} frame="#ff8a6a" lines={[{t:"15 ARRIVED",s:110,c:"#ff8a6a"},{t:"IN RUSSIA",s:88,c:"#f5f7fa"}]} /> : null}
  {t>=23.53 ? <B k={pop(t,23.53)} frame="#ff8a6a" lines={[{t:"1 RECORDED",s:110,c:"#ff8a6a"},{t:"AS ENLISTED",s:88,c:"#f5f7fa"}]} /> : null}
  </>);
};
const S5 = ({t,f}:Ctx) => (<>
  <Cam t={t} keys={K(25.61,28.88)} /><Lights warm="#dfe8f7" />
  <Ground /><City /><Stars p={[0,12.5,-12]} s={[26,8]} t={t} />
  <Phone p={[-3.1,0,-4.4]} lines={[{t:"JOB OFFER",s:110,c:"#2e5aa8"},{t:"$15,000",s:140,c:"#1e7a3a"}]} />
  <Person p={[0.6,0,-1.7]} h={3.5} look={seeker} f={f} pose={{mood:"nerv",arms:"point",armK:0.8,lookX:-0.4}} />
  {t<27.83 ? <B k={pop(t,25.69)} frame="#c8ccd8" lines={[{t:"SKALA TECHNOLOGIES",s:64,c:"#f5f7fa"},{t:"DENIES WRONGDOING",s:72,c:"#ffd36a"}]} /> : null}
  {t>=27.83 ? <B k={pop(t,27.83)} frame="#ff8a6a" lines={[{t:"WOULD YOU SPOT",s:84,c:"#f5f7fa"},{t:"THIS TRAP?",s:110,c:"#ff8a6a"}]} /> : null}
  {t>=27.9 ? <group position={[0,6.0,-5.2]} scale={[pop(t,27.9),pop(t,27.9),1]}><Sign p={[0,0,0]} s={[10.6,2.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 5.51, 12.99, 16.3, 25.61, 28.88];
export const FbV143: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#10162a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#141a2e" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1e1218">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#10162a">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#10162a">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(140,170,255,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
