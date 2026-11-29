// TDN v24 — "AI Voice-Clone Scam, 47 Months":
// David Anthony Sanchez, 36, of Port St. Lucie, Florida, was sentenced to 47
// months in federal prison for impersonating popular Kick streamer N3on
// (Mikyle Rafiq) with AI: fake accounts posing as N3on and his representative,
// agreements signed in N3on's name, and an AI-generated voice recording that
// mimicked N3on's voice to falsely confirm he would endorse a memecoin
// project. Organizers transferred about $260,000 in crypto to accounts
// Sanchez controlled; he converted a substantial portion to US dollars through
// transactions designed to conceal the source, nature and ownership. He
// pleaded guilty to money laundering and aggravated identity theft; US District
// Judge Melissa Damian imposed the sentence and ordered restitution. Announced
// 24 Nov 2026 by the US Attorney's Office, Southern District of Florida
// (case 26-cr-60089); FBI Miami investigated. N3on himself said in September
// he would run a never-ending AI version of his stream.
// Sources: DOJ press release 24 Nov 2026, People, Gizmodo, Engadget, The
// Verge, Times Now World, Daily AI Brief. Verified 30 Nov 2026.
// 9:16 720x1280 30fps, 1779 frames (59.23 s voiceover). Production only — parent releases.
// CUTS = [0, 2.93, 10.97, 24.18, 31.13, 40.37, 47.97, 59.23].
// S1 hook / S2 the sentence / S3 the impersonation / S4 the clincher voice
// message / S5 the money / S6 guilty + sentence / S7 twist + warning
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Lectern, PressCam } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const sanchez: Look = { skin: "#e8b98d", body: "#2c2c38", outfit: "hoodie", hair: "short", hairColor: "#1c1c22", shoe: "#14141f" };
const n3on: Look = { skin: "#f2c894", body: "#0e6e4e", outfit: "hoodie", hair: "swept", hairColor: "#14141c", shoe: "#0c0c12" };
const n3onAI: Look = { skin: "#c9d4d8", body: "#3d5a66", outfit: "hoodie", hair: "swept", hairColor: "#5a6a72", shoe: "#232a2e" };
const judge: Look = { skin: "#eec39a", body: "#1a1a22", outfit: "suit", tie: "#5a5a6e", hair: "grey", hairColor: "#c9c9d2", shoe: "#0c0c12" };
const teamA: Look = { skin: "#f2c894", body: "#37455e", outfit: "suit", tie: "#2f8f6e", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const teamB: Look = { skin: "#e8b98d", body: "#5e3a37", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#3a2c1c", shoe: "#23231f" };

/* ---------- scene wrapper (same pattern as TdnV6–TdnV21) ---------- */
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

/* ---------- shared props ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const Stamp: React.FC<{ p: V3; w: number; text: string; color?: string }> = ({ p, w, text, color = "#e5233a" }) => (
  <group position={p} rotation={[0, 0, -0.16]}>
    <CanvasPlane p={[0, 0, 0]} s={[w, w * 0.3]} px={[1024, 307]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.strokeStyle = color; c.lineWidth = 16; c.strokeRect(14, 14, W - 28, H - 28);
      c.fillStyle = color; c.textAlign = "center"; c.textBaseline = "middle";
      let fs = 118; c.font = `900 ${fs}px Inter, Arial`;
      while (c.measureText(text).width > W - 110 && fs > 30) { fs -= 6; c.font = `900 ${fs}px Inter, Arial`; }
      c.fillText(text, W / 2, H / 2 + 4);
    }} />
  </group>
);
/* a phone with a glowing voice-wave screen */
const Phone: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0, 0]} s={[1.9, 3.4, 0.28]} color="#101018" line={2} />
    <CanvasPlane p={[0, 0, 0.2]} s={[1.6, 2.9]} px={[256, 464]} draw={(c, W, H) => {
      c.fillStyle = "#0d2f47"; c.fillRect(0, 0, W, H);
      c.strokeStyle = "#2fd46a"; c.lineWidth = 10; c.lineCap = "round"; c.beginPath();
      for (let x = 0; x <= W; x += 8) { const y = H / 2 + Math.sin(x / 22) * 52 * Math.sin(x / 61); x === 0 ? c.moveTo(x, y) : c.lineTo(x, y); }
      c.stroke();
      c.fillStyle = "#8affc1"; c.font = "900 44px Inter, Arial"; c.textAlign = "center"; c.fillText("N3ON", W / 2, 52);
    }} />
  </group>
);
/* expanding soundwave ring (circle outline, so it never covers the phone) */
const Ring: React.FC<{ p: V3; r: number; color?: string }> = ({ p, r, color = "#2fd46a" }) => (
  <CanvasPlane p={p} s={[r * 2, r * 2]} px={[256, 256]} draw={(c, W, H) => {
    c.clearRect(0, 0, W, H); c.strokeStyle = color; c.lineWidth = 12; c.beginPath(); c.arc(W / 2, H / 2, W / 2 - 10, 0, Math.PI * 2); c.stroke();
  }} />
);
/* a gold crypto coin, face toward the camera */
const Coin: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 0, 0]} rt={0.55} rb={0.55} h={0.14} color="#c9a227" line={2} rot={[Math.PI / 2, 0, 0]} />
    <CanvasPlane p={[0, 0, 0.12]} s={[0.8, 0.8]} px={[128, 128]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.fillStyle = "#7a5c10"; c.font = "900 84px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("$", W / 2, H / 2 + 4);
    }} />
  </group>
);
/* a fake profile card */
const ProfileCard: React.FC<{ p: V3; name: string; sub: string; fake?: boolean }> = ({ p, name, sub, fake }) => (
  <group position={p}>
    <Box p={[0, 0, 0]} s={[3.4, 2.2, 0.16]} color={fake ? "#2a0f14" : "#12291f"} line={2} />
    <CanvasPlane p={[0, 0, 0.12]} s={[3.1, 1.9]} px={[512, 320]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.textAlign = "left"; c.textBaseline = "middle";
      let fs = 64; c.font = `900 ${fs}px Inter, Arial`;
      while (c.measureText(name).width > W - 48 && fs > 28) { fs -= 4; c.font = `900 ${fs}px Inter, Arial`; }
      c.fillStyle = "#f5f7fa"; c.fillText(name, 24, 84);
      c.fillStyle = fake ? "#ff9a8a" : "#8affc1"; c.font = "900 44px Inter, Arial"; c.fillText(sub, 24, 168);
      c.fillStyle = "#ffd36a"; c.font = "900 40px Inter, Arial"; c.fillText(fake ? "FAKE ACCOUNT" : "VERIFIED", 24, 248);
    }} />
  </group>
);

/* =================== S1 0 – 2.93  hook: a voice that was never his =================== */
const K1: Key[] = [
  { t: 0, pos: [0, 4.4, 18.5], look: [0, 4.6, -6], fov: 60 },
  { t: 2.93, pos: [0, 4.2, 16.4], look: [0, 4.6, -6], fov: 58 },
];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0.3, 0.85, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 1.15, 1.65, Easing.out(Easing.back(2.2)));
  const ring = clamp(seg(t, 1.1, 2.9));
  return (<>
    <Cam t={t} keys={K1} impacts={[[1.2, 0.08]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#1c1a26" b="#15131e" unit={2.6} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#241f33" line={0} />
    {/* the hooded figure in the dark, phone in hand */}
    <Person p={[-3.4, 0, -5.4]} h={3.9} look={sanchez} f={f} pose={{ mood: "deadpan", arms: "hold", armK: 0.85, armR: [0.7, 0.9], lookX: 0.5 }} />
    <Box p={[0.6, 0.85, -4.6]} s={[4.2, 1.7, 1.8]} color="#2c2438" line={2} />
    <Phone p={[2.6, 2.6, -4.4]} s={1.15} />
    <Ring p={[2.6, 2.6, -4.2]} r={0.6 + ring * 2.2} color="#2fd46a" />
    <Glow p={[2.6, 2.6, -3.8]} r={2.2} color="#2fd46a" o={0.3} />
    <Plant p={[-8.6, 0, -3.4]} />
    {bK > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#8a8f9c" lines={[{ t: "HE NEVER SAID A WORD", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 9.6, -10]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={10.8} text="A CLONED VOICE" /></group> : null}
  </>);
};

/* =================== S2 2.93 – 10.97  the sentence: 47 months =================== */
const K2: Key[] = [
  { t: 2.93, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 10.97, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S2 = ({ t, f }: Ctx) => {
  const stK = seg(t, 4.0, 4.5, Easing.out(Easing.back(2.2)));
  const bK = seg(t, 8.3, 8.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[4.1, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="carpet" a="#27334d" b="#202b42" unit={2} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#31405e" line={0} />
    <Cyl p={[-8.2, 4.6, -10.2]} rt={0.55} rb={0.7} h={9.2} color="#8a8f9c" line={2} />
    <Cyl p={[8.2, 4.6, -10.2]} rt={0.55} rb={0.7} h={9.2} color="#8a8f9c" line={2} />
    {/* the judge at the bench */}
    <Lectern p={[0, 0, -6.4]} h={1.9} color="#23232e" label="J" />
    <Person p={[0, 0, -7.6]} h={4.0} look={judge} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    {/* Sanchez at the dock, head down */}
    <Person p={[-4.8, 0, -4.2]} h={3.8} look={sanchez} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4, hunch: 0.35, nerv: 0.25 }} />
    <Person p={[4.8, 0, -4.6]} h={3.8} look={teamA} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
    <Plant p={[-9.2, 0, -3.6]} />
    {stK > 0.02 ? <group position={[0, 13.2, -10.4]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={9.4} text="47 MONTHS" /></group> : null}
    {bK > 0.02 ? <group position={[0, 9.4, -10]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#1d1608" frame="#c9a227" lines={[{ t: "$260,000 IN CRYPTO", s: 72, c: "#ffd36a" }, { t: "STOLEN WITH A FAKE VOICE", s: 52, c: "#f5f7fa" }]} /></group> : null}
    {bK > 0.02 ? <group position={[0, 6.2, -9.6]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[11.2, 0.9]} text="FEDERAL PRISON — FLORIDA" bg="#101828" fg="#8ae8ff" size={80} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S3 10.97 – 24.18  the impersonation =================== */
const K3: Key[] = [
  { t: 10.97, pos: [0, 4.4, 17.4], look: [0, 4.4, -6], fov: 60 },
  { t: 24.18, pos: [0, 4.2, 15.4], look: [0, 4.4, -6], fov: 57 },
];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 11.0, 11.55, Easing.out(Easing.back(1.7)));
  const nK = seg(t, 15.2, 15.75, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 17.6, 18.15, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 22.1, 22.6, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[15.3, 0.08]]} />
    <Lights warm="#dfe8ff" />
    <Floor kind="tile" a="#1d2a44" b="#182338" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#26334d" line={0} />
    {/* Sanchez at the laptop, building the fake identity — standing beside
        the screen, not behind it, so his head stays visible */}
    <Box p={[-3.4, 0.85, -5.2]} s={[3.6, 1.7, 1.8]} color="#4a3620" line={2} />
    <Box p={[-4.4, 1.55, -5.6]} s={[2.0, 1.3, 0.2]} color="#101018" line={2} />
    <CanvasPlane p={[-4.4, 1.55, -5.45]} s={[1.8, 1.1]} px={[384, 224]} draw={(c, W, H) => {
      c.fillStyle = "#0d2f47"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#8affc1"; c.font = "900 52px Inter, Arial"; c.textAlign = "center"; c.fillText("N3ON", W / 2, 84);
      c.fillStyle = "#ffd36a"; c.font = "900 38px Inter, Arial"; c.fillText("VERIFIED?", W / 2, 160);
    }} />
    <Person p={[-2.2, 0, -6.6]} h={3.85} look={sanchez} f={f} pose={{ mood: "deadpan", arms: "hold", armK: 0.8, armR: [0.6, 0.4], lookX: -0.4 }} />
    {/* the real N3on, unaware, on the other side */}
    <Person p={[4.6, 0, -5.6]} h={3.95} look={n3on} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Sign p={[4.6, 7.6, -7.6]} s={[3.4, 0.72]} text="THE REAL N3ON" bg="#0d2f1a" fg="#8affc1" size={88} frame="#2f8f6e" />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#101828" frame="#c9a227" lines={[{ t: "DAVID ANTHONY SANCHEZ, 36", s: 64, c: "#ffd36a" }, { t: "PORT ST. LUCIE, FLORIDA", s: 54, c: "#f5f7fa" }]} /></group> : null}
    {nK > 0.02 && t < 17.5 ? <group position={[0, 9.8, -10]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={11.6} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "PRETENDED TO BE N3ON", s: 72, c: "#8affc1" }]} /></group> : null}
    {cK > 0.02 ? <group position={[-3.2, 5.6, -9.2]} scale={[cK, cK, 1]}><ProfileCard p={[0, 0, 0]} name="N3ON" sub="@n3on — streamer" fake /></group> : null}
    {cK > 0.02 ? <group position={[3.4, 5.6, -9.2]} scale={[cK, cK, 1]}><ProfileCard p={[0, 0, 0]} name="N3ON'S MANAGER" sub="@n3on-team" fake /></group> : null}
    {sK > 0.02 ? <group position={[0, 3.6, -8.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="SIGNED DEALS IN HIS NAME" bg="#2a0f14" fg="#ff9a8a" size={80} frame="#e5233a" /></group> : null}
  </>);
};

/* =================== S4 24.18 – 31.13  the clincher: an AI voice message =================== */
const K4: Key[] = [
  { t: 24.18, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 31.13, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 24.8, 25.35, Easing.out(Easing.back(1.7)));
  const vK = seg(t, 25.9, 26.45, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 28.2, 28.75, Easing.out(Easing.back(2.2)));
  const ring = clamp(seg(t, 25.9, 31.13));
  return (<>
    <Cam t={t} keys={K4} impacts={[[28.3, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Floor kind="tile" a="#1d2a24" b="#16211b" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#24382c" line={0} />
    {/* the memecoin team listens to the phone */}
    <Person p={[-4.6, 0, -5.4]} h={3.85} look={teamA} f={f} pose={{ mood: "deadpan", arms: "hold", armK: 0.8, armR: [0.7, 1.1], lookX: 0.5 }} />
    <Person p={[4.6, 0, -5.4]} h={3.85} look={teamB} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Sign p={[-4.6, 5.8, -7.4]} s={[4.4, 0.72]} text="MEMECOIN TEAM" bg="#101828" fg="#ffd36a" size={84} frame="#c9a227" />
    <Phone p={[0, 2.8, -5.2]} s={1.5} />
    {/* rings hug the phone (max radius 1.9) so they never reach the stamp above */}
    <Ring p={[0, 2.8, -5.0]} r={0.8 + ring * 1.1} color="#2fd46a" />
    <Ring p={[0, 2.8, -4.9]} r={0.5 + ring * 0.9} color="#8affc1" />
    <Glow p={[0, 2.8, -4.6]} r={2.8} color="#2fd46a" o={0.3} />
    <Plant p={[-9.2, 0, -3.6]} />
    {bK > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={11.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "THE CLINCHER", s: 84, c: "#ff9a8a" }]} /></group> : null}
    {vK > 0.02 ? <group position={[0, 10.0, -10]} scale={[vK, vK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "AN AI VOICE MESSAGE", s: 68, c: "#8ae8ff" }, { t: "“YEAH — I'M IN”", s: 64, c: "#f5f7fa" }]} /></group> : null}
    {stK > 0.02 ? <group position={[0, 6.6, -9.4]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={11.4} text="SOUNDING JUST LIKE N3ON" /></group> : null}
  </>);
};

/* =================== S5 31.13 – 40.37  the money moves =================== */
const K5: Key[] = [
  { t: 31.13, pos: [0, 4.4, 17.2], look: [0, 4.4, -6], fov: 60 },
  { t: 40.37, pos: [0, 4.2, 15.2], look: [0, 4.4, -6], fov: 57 },
];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 32.2, 32.75, Easing.out(Easing.back(1.7)));
  const cK = seg(t, 35.9, 36.45, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 37.7, 38.25, Easing.out(Easing.back(1.7)));
  /* coins fly team -> Sanchez 32.2–35.8; dollars fly out 36.0–39.8 */
  const fly1 = clamp(seg(t, 32.2, 35.8));
  const fly2 = clamp(seg(t, 36.0, 39.8));
  return (<>
    <Cam t={t} keys={K5} impacts={[[36.0, 0.08]]} />
    <Lights warm="#ffd9c4" />
    <Floor kind="tile" a="#2b2417" b="#211b10" unit={2.6} w={58} d={48} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#3d2f1c" line={0} />
    {/* the memecoin team on the left, Sanchez on the right */}
    <Person p={[-5.2, 0, -5.6]} h={3.85} look={teamA} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.8, 0.6], lookX: 0.5 }} />
    <Person p={[-2.2, 0, -6.2]} h={3.8} look={teamB} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[5.2, 0, -5.6]} h={3.9} look={sanchez} f={f} pose={{ mood: "grin", arms: "hold", armK: 0.85, armR: [0.7, 0.4], lookX: -0.5 }} />
    <Box p={[5.2, 1.1, -4.4]} s={[2.2, 0.5, 1.4]} color="#1a2b1f" line={2} />
    <Sign p={[-4.0, 5.2, -7.6]} s={[4.6, 0.72]} text="MEMECOIN TEAM" bg="#101828" fg="#ffd36a" size={84} frame="#c9a227" />
    {/* gold coins arc across to Sanchez */}
    {t > 32.2 && t < 36.0 ? [0, 1, 2].map((i) => {
      const p = (fly1 + i * 0.12) % 1;
      return <Coin key={i} p={[lerp(-3.6, 4.6, p), 3.2 + Math.sin(p * Math.PI) * 1.6, -5.0]} s={0.9} />;
    }) : null}
    {/* green dollars arc out the other way */}
    {t > 36.0 ? [0, 1, 2].map((i) => {
      const p = (fly2 + i * 0.12) % 1;
      return <group key={i} position={[lerp(5.0, -4.6, p), 3.4 + Math.sin(p * Math.PI) * 1.4, -4.8]}>
        <Box p={[0, 0, 0]} s={[1.1, 0.55, 0.08]} color="#1d6e3e" line={1} />
      </group>;
    }) : null}
    <Glow p={[5.2, 2.2, -4.6]} r={2.0} color="#c9a227" o={0.3} />
    {bK > 0.02 ? <group position={[0, 13.4, -10.4]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#1d1608" frame="#c9a227" lines={[{ t: "$260,000 — SENT", s: 84, c: "#ffd36a" }]} /></group> : null}
    {cK > 0.02 ? <group position={[0, 9.8, -10]} scale={[cK, cK, 1]}><Board p={[0, 0, 0]} w={11.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "CASHED OUT", s: 84, c: "#ff9a8a" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 6.6, -9.4]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.8, 0.95]} text="TRANSACTIONS DESIGNED TO HIDE IT" bg="#101828" fg="#8ae8ff" size={72} frame="#38b6d9" /></group> : null}
  </>);
};

/* =================== S6 40.37 – 47.97  guilty plea + sentence =================== */
const K6: Key[] = [
  { t: 40.37, pos: [0, 4.4, 17.0], look: [0, 4.4, -6], fov: 60 },
  { t: 47.97, pos: [0, 4.2, 15.0], look: [0, 4.4, -6], fov: 57 },
];
const S6 = ({ t, f }: Ctx) => {
  const gK = seg(t, 40.8, 41.35, Easing.out(Easing.back(1.7)));
  const mK = seg(t, 41.5, 42.05, Easing.out(Easing.back(1.7)));
  const aK = seg(t, 42.3, 42.85, Easing.out(Easing.back(1.7)));
  const stK = seg(t, 44.9, 45.45, Easing.out(Easing.back(2.2)));
  const pK = seg(t, 46.8, 47.3, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[45.0, 0.09]]} />
    <Lights warm="#ffe9c4" />
    <Floor kind="carpet" a="#27334d" b="#202b42" unit={2} w={56} d={46} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#31405e" line={0} />
    <Cyl p={[-8.2, 4.6, -10.2]} rt={0.55} rb={0.7} h={9.2} color="#8a8f9c" line={2} />
    <Cyl p={[8.2, 4.6, -10.2]} rt={0.55} rb={0.7} h={9.2} color="#8a8f9c" line={2} />
    <Lectern p={[0, 0, -6.4]} h={1.9} color="#23232e" label="J" />
    <Person p={[0, 0, -7.6]} h={4.0} look={judge} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0 }} />
    <Person p={[-4.8, 0, -4.2]} h={3.8} look={sanchez} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4, hunch: 0.45, nerv: 0.3 }} />
    <PressCam p={[4.6, 1.1, -1.8]} s={1.15} />
    <PressCam p={[-4.6, 1.1, -1.2]} s={1.0} />
    {gK > 0.02 ? <group position={[0, 13.2, -10.4]} scale={[gK, gK, 1]}><Board p={[0, 0, 0]} w={11.8} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "PLEADED GUILTY", s: 84, c: "#8affc1" }]} /></group> : null}
    {mK > 0.02 ? <group position={[0, 10.6, -10]} scale={[mK, mK, 1]}><Sign p={[0, 0, 0]} s={[11.0, 0.95]} text="MONEY LAUNDERING" bg="#2a0f14" fg="#ff9a8a" size={84} frame="#e5233a" /></group> : null}
    {aK > 0.02 ? <group position={[0, 9.2, -9.8]} scale={[aK, aK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 0.95]} text="AGGRAVATED IDENTITY THEFT" bg="#2a0f14" fg="#f5f7fa" size={72} frame="#e5233a" /></group> : null}
    {stK > 0.02 ? <group position={[0, 6.4, -9.4]} scale={[stK, stK, 1]}><Stamp p={[0, 0, 0]} w={9.4} text="47 MONTHS" /></group> : null}
    {pK > 0.02 ? <group position={[0, 3.8, -8.6]} scale={[pK, pK, 1]}><Sign p={[0, 0, 0]} s={[11.0, 0.95]} text="PAY THE MONEY BACK" bg="#1d1608" fg="#ffd36a" size={88} frame="#c9a227" /></group> : null}
  </>);
};

/* =================== S7 47.97 – 59.23  the twist + the warning =================== */
const K7: Key[] = [
  { t: 47.97, pos: [0, 4.5, 17.8], look: [0, 4.5, -6], fov: 60 },
  { t: 59.23, pos: [0, 4.3, 15.8], look: [0, 4.5, -6], fov: 58 },
];
const S7 = ({ t, f }: Ctx) => {
  const tK = seg(t, 48.5, 49.05, Easing.out(Easing.back(1.7)));
  const aK = seg(t, 50.3, 50.85, Easing.out(Easing.back(1.7)));
  const fK = seg(t, 52.7, 53.25, Easing.out(Easing.back(1.7)));
  const wK = seg(t, 56.4, 56.95, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 57.9, 58.4, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} />
    <Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color="#1d2c49" line={0} />
    {/* the real N3on and his AI double, side by side */}
    <Person p={[-3.2, 0, -5.6]} h={3.95} look={n3on} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.4 }} />
    <Person p={[3.2, 0, -5.6]} h={3.95} look={n3onAI} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
    {/* name tags label the two figures only until the warning board arrives,
        so they never sit on top of it */}
    {t < 56.4 ? <>
      <Sign p={[-3.2, 5.9, -7.6]} s={[3.6, 0.72]} text="THE REAL N3ON" bg="#0d2f1a" fg="#8affc1" size={84} frame="#2f8f6e" />
      <Sign p={[3.2, 5.9, -7.6]} s={[3.6, 0.72]} text="AI N3ON" bg="#101828" fg="#8ae8ff" size={84} frame="#38b6d9" />
    </> : null}
    <Glow p={[3.2, 3.4, -5.0]} r={2.2} color="#38b6d9" o={0.25} />
    <Plant p={[-9.2, 0, -3.6]} />
    <Plant p={[9.2, 0, -3.6]} />
    {tK > 0.02 ? <group position={[0, 13.3, -10.4]} scale={[tK, tK, 1]}><Board p={[0, 0, 0]} w={11.0} bg="#101828" frame="#c9a227" lines={[{ t: "THE TWIST", s: 84, c: "#ffd36a" }]} /></group> : null}
    {aK > 0.02 ? <group position={[0, 10.2, -10]} scale={[aK, aK, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0d2f47" frame="#38b6d9" lines={[{ t: "N3ON'S OWN AI STREAM", s: 64, c: "#8ae8ff" }]} /></group> : null}
    {fK > 0.02 ? <group position={[0, 7.6, -9.6]} scale={[fK, fK, 1]}><Sign p={[0, 0, 0]} s={[12.8, 0.95]} text="THE FAKE JUST SOUNDED REAL ENOUGH" bg="#2a0f14" fg="#ff9a8a" size={72} frame="#e5233a" /></group> : null}
    {wK > 0.02 ? <group position={[0, 4.6, -9.0]} scale={[wK, wK, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#1d1608" frame="#c9a227" lines={[{ t: "CALL THE PERSON BACK FIRST", s: 60, c: "#ffd36a" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 2.2, -8.4]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 2.93, 10.97, 24.18, 31.13, 40.37, 47.97, 59.23];
export const TdnV24: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#141420">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#141d2e" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#101c30">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#101c18" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1d1608" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#141d2e">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0c1626" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint={t < 2.93 ? "rgba(255,200,110,.06)" : t < 10.97 ? "rgba(120,190,255,.06)" : t < 24.18 ? "rgba(120,190,255,.06)" : t < 31.13 ? "rgba(90,220,140,.06)" : t < 40.37 ? "rgba(255,200,110,.06)" : t < 47.97 ? "rgba(255,200,110,.05)" : "rgba(120,190,255,.06)"} />
      <Captions />
    </AbsoluteFill>
  );
};
