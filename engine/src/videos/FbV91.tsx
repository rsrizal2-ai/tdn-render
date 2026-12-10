// FB REEL #91 — "Iron Man Ignored Him?"
// FB 22:00 slot, batch 10 Dec 2026. Allegation framing only: viral clip
// from London Avengers: Doomsday premiere/fan event Mon 7 Dec 2026 seems
// to show Robert Downey Jr. hugging Kathryn Newton, walking past Simu Liu,
// then embracing Sebastian Stan; fans called it a snub. Payoff mid-video:
// Page Six source says absolutely no issue between Robert and Simu, Downey
// was welcoming cast he had not toured with yet. Liu told People he felt
// like the new kid at school among formed cliques, but everyone was
// professional/kind with great moments with Downey. Downey = Doctor Doom,
// Liu = Shang-Chi; film opens 18 Dec 2026.
// Verified >=2 sources 10 Dec 2026: Page Six, Parade, EntertainmentNow/People.
// 9:16 720x1280 30fps, 1246 frames (41.53 s). Production only, no upload.
// CUTS=[0,7.96,13.98,19.73,27.51,35.46,41.53]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Rug } from "../style/props";
import { Cam, Key, Stars, PressCam, Barrier, SpotCone } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const downey: Look = { skin: "#e8b98d", body: "#7a1420", outfit: "suit", shirt: "#f5f7fa", tie: "#c9a227", hair: "swept", hairColor: "#3a2a1a", shoe: "#0c0c12" };
const simu: Look = { skin: "#e8c39a", body: "#14665a", outfit: "blazer", shirt: "#f5f7fa", hair: "short", hairColor: "#14141c", shoe: "#0c0c12" };
const kathryn: Look = { skin: "#f0c8a8", body: "#7a4a8c", outfit: "blazer", shirt: "#e8d8f4", hair: "bob", hairColor: "#6a4a2a", shoe: "#0c0c12" };
const stan: Look = { skin: "#d9a06a", body: "#1c2a5a", outfit: "suit", shirt: "#f5f7fa", tie: "#8ac8e8", hair: "short", hairColor: "#2a1a12", shoe: "#0c0c12" };
const fan: Look = { skin: "#a8764a", body: "#c8102e", outfit: "shirt", shirt: "#ffd36a", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };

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
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#160c1c" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));

const Carpet = ({ t }: { t: number }) => (<>
  <Box p={[0, 4.2, -11.5]} s={[30, 8.4, 0.6]} color="#1c1430" line={1} />
  <Box p={[0, 8.55, -11.5]} s={[30, 0.35, 0.7]} color="#c9a227" line={0} />
  {[-9, -6, -3, 0, 3, 6, 9].map((x, i) => <Box key={x} p={[x, 5.4 + (i % 2) * 1.4, -11.1]} s={[1.5, 1.0, 0.3]} color={i % 3 === 0 ? "#c8102e" : i % 3 === 1 ? "#f5f7fa" : "#c9a227"} line={0} />)}
  <Rug p={[0, 0.04, -3.4]} s={[7.5, 13]} a="#a3122a" b="#c8102e" />
  <Barrier p={[-5.6, 0, -2.6]} w={3.4} rotY={0.5} /><Barrier p={[5.6, 0, -2.6]} w={3.4} rotY={-0.5} />
  <PressCam p={[-4.9, 2.6, -1.6]} s={2.2} /><PressCam p={[4.9, 2.6, -1.6]} s={2.2} />
  <Glow p={[-4.9, 3.4, -1.4]} r={0.9} color="#ffffff" o={0.35 + 0.4 * Math.abs(Math.sin(t * 5.1))} />
  <Glow p={[4.9, 3.4, -1.4]} r={0.9} color="#ffffff" o={0.35 + 0.4 * Math.abs(Math.cos(t * 4.3))} />
  <SpotCone p={[-3.4, 9.6, -4]} h={9} r={2.6} o={0.12} /><SpotCone p={[3.4, 9.6, -4]} h={9} r={2.6} o={0.12} />
</>);
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 7.96)} impacts={[[0.2, 0.12], [1.5, 0.09], [5.7, 0.09]]} /><Lights warm="#ffe9c4" />
  <Floor kind="marble" a="#241a38" b="#1a1228" unit={2.6} w={58} d={48} /><Carpet t={t} />
  <Person p={[-2.2, 0, -0.9]} h={4.3} look={downey} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.5 }} />
  <Person p={[1.4, 0, -0.9]} h={4.1} look={kathryn} f={f} pose={{ mood: "laugh", arms: "up", lookX: -0.4 }} />
  <Person p={[2.9, 0, -1.6]} h={4.2} look={simu} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5 }} />
  {t < 1.4 ? <B k={pop(t, 0.1)} frame="#e01a36" lines={[{ t: "IRON MAN", s: 140, c: "#ffd36a" }, { t: "IGNORED HIM?", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 1.4 && t < 5.6 ? <B k={pop(t, 1.5)} frame="#c9a227" lines={[{ t: "VIRAL CLIP", s: 120, c: "#ffd36a" }, { t: "LONDON PREMIERE", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 5.6 ? <B k={pop(t, 5.7)} frame="#e01a36" lines={[{ t: "DOWNEY HUGS", s: 112, c: "#ffd36a" }, { t: "KATHRYN NEWTON", s: 92, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(7.96, 13.98)} impacts={[[8.1, 0.1], [9.8, 0.1], [11.9, 0.11]]} /><Lights warm="#ffe9c4" />
  <Floor kind="marble" a="#241a38" b="#1a1228" unit={2.6} w={58} d={48} /><Carpet t={t} />
  <Person p={[-2.5, 0, -0.9]} h={4.3} look={downey} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.6 }} />
  <Person p={[0, 0, -1.4]} h={4.2} look={simu} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.4 }} />
  <Person p={[2.5, 0, -0.9]} h={4.2} look={stan} f={f} pose={{ mood: "laugh", arms: "up", lookX: -0.5 }} />
  {t < 9.7 ? <B k={pop(t, 8.1)} frame="#e01a36" lines={[{ t: "WALKED PAST", s: 112, c: "#ff8a9a" }, { t: "SIMU LIU", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 9.7 && t < 11.8 ? <B k={pop(t, 9.8)} frame="#c9a227" lines={[{ t: "EMBRACED", s: 120, c: "#ffd36a" }, { t: "SEBASTIAN STAN", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 11.8 ? <B k={pop(t, 11.9)} frame="#e01a36" lines={[{ t: "FANS CALLED IT", s: 96, c: "#ff8a9a" }, { t: "A SNUB!", s: 140, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(13.98, 19.73)} impacts={[[14.2, 0.1], [15.9, 0.09], [17.6, 0.12]]} /><Lights warm="#fff2d8" />
  <Floor kind="marble" a="#2a1e40" b="#1e1530" unit={2.6} w={58} d={48} /><Carpet t={t} />
  <Glow p={[0, 6.4, -5]} r={1.4} color="#ffd36a" o={0.7} />
  <Person p={[-2.4, 0, -0.9]} h={4.3} look={downey} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0.5 }} />
  <Person p={[2.4, 0, -0.9]} h={4.2} look={simu} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.5 }} />
  {t < 15.8 ? <B k={pop(t, 14.2)} frame="#2fd46a" lines={[{ t: "BUT WAIT...", s: 112, c: "#ffd36a" }, { t: "PAGE SIX SAYS", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 15.8 && t < 18.4 ? <B k={pop(t, 15.9)} frame="#2fd46a" lines={[{ t: "ABSOLUTELY", s: 112, c: "#8affb0" }, { t: "NO ISSUE", s: 140, c: "#f5f7fa" }]} /> : null}
  {t >= 18.4 ? <B k={pop(t, 18.5)} frame="#c9a227" lines={[{ t: "BETWEEN ROBERT", s: 96, c: "#ffd36a" }, { t: "AND SIMU", s: 128, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(19.73, 27.51)} impacts={[[20.0, 0.09], [24.5, 0.09], [26.2, 0.09]]} /><Lights warm="#ffe9c4" />
  <Floor kind="marble" a="#241a38" b="#1a1228" unit={2.6} w={58} d={48} /><Carpet t={t} />
  <Person p={[-2.8, 0, -1.4]} h={4.2} look={kathryn} f={f} pose={{ mood: "smile", arms: "chest", lookX: 0.5 }} />
  <Person p={[-1.6, 0, -0.9]} h={4.3} look={downey} f={f} pose={{ mood: "grin", arms: "shrug", lookX: 0.4 }} />
  <Person p={[1.6, 0, -0.9]} h={4.2} look={simu} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.4 }} />
  <Person p={[2.8, 0, -1.4]} h={4.2} look={stan} f={f} pose={{ mood: "smile", arms: "chest", lookX: -0.5 }} />
  {t < 23.6 ? <B k={pop(t, 20.0)} frame="#c9a227" lines={[{ t: "JUST WELCOMING", s: 96, c: "#ffd36a" }, { t: "NEW CAST", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 23.6 && t < 26.1 ? <B k={pop(t, 24.5)} frame="#8ac8e8" lines={[{ t: "NEW KID", s: 128, c: "#a8d8f0" }, { t: "AT SCHOOL", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 26.1 ? <B k={pop(t, 26.2)} frame="#8ac8e8" lines={[{ t: "FORMED", s: 128, c: "#a8d8f0" }, { t: "CLIQUES", s: 128, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(27.51, 35.46)} impacts={[[28.0, 0.09], [29.8, 0.09], [32.0, 0.11]]} /><Lights warm="#fff2d8" />
  <Floor kind="marble" a="#2a1e40" b="#1e1530" unit={2.6} w={58} d={48} /><Carpet t={t} />
  <Glow p={[0, 6.4, -5]} r={1.2} color="#8affb0" o={0.6} />
  <Person p={[-2.4, 0, -0.9]} h={4.3} look={downey} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[2.4, 0, -0.9]} h={4.2} look={simu} f={f} pose={{ mood: "laugh", arms: "up", lookX: -0.5 }} />
  {t < 29.7 ? <B k={pop(t, 28.0)} frame="#2fd46a" lines={[{ t: "EVERYONE WAS", s: 104, c: "#8affb0" }, { t: "PROFESSIONAL", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 29.7 && t < 31.7 ? <B k={pop(t, 29.8)} frame="#2fd46a" lines={[{ t: "AND KIND", s: 128, c: "#8affb0" }, { t: "GREAT MOMENTS", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 31.7 ? <B k={pop(t, 32.0)} frame="#e01a36" lines={[{ t: "DOCTOR DOOM", s: 112, c: "#ffd36a" }, { t: "SHANG-CHI RETURNS", s: 84, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(35.46, 41.53)} impacts={[[35.6, 0.11], [38.0, 0.1], [40.3, 0.08]]} /><Lights warm="#ffe9c4" />
  <Floor kind="marble" a="#241a38" b="#1a1228" unit={2.6} w={60} d={52} /><Carpet t={t} /><Stars p={[0, 10.5, -12]} s={[26, 10]} t={t} />
  <Person p={[-2.7, 0, -0.9]} h={4.3} look={fan} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0.4 }} />
  <Person p={[0, 0, -1.8]} h={4.4} look={downey} f={f} pose={{ mood: "grin", arms: "up", lookX: 0 }} />
  <Person p={[2.7, 0, -0.9]} h={4.2} look={simu} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.4 }} />
  {t < 37.8 ? <B k={pop(t, 35.6)} frame="#e01a36" lines={[{ t: "DOOMSDAY OPENS", s: 96, c: "#ffd36a" }, { t: "DECEMBER 18", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 37.8 && t < 40.1 ? <B k={pop(t, 38.0)} frame="#c9a227" lines={[{ t: "SNUB OR", s: 128, c: "#ffd36a" }, { t: "MISREAD MOMENT?", s: 96, c: "#f5f7fa" }]} /> : null}
  {t >= 40.1 ? <group position={[0, 8.2, -5.2]} scale={[pop(t, 40.25), pop(t, 40.25), 1]}><Sign p={[0, 0, 0]} s={[12.6, 2.4]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={170} frame="#7a4a8c" /></group> : null}
</>);

const CUTS = [0, 7.96, 13.98, 19.73, 27.51, 35.46, 41.53];
export const FbV91: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#160c24">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#140a20" trans="flash">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0e1c18" trans="zoom">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#140a20">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0e1c18">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#160c24" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(240,200,160,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
