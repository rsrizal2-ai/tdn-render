// Bedah Kasus #3 — Chen Zhi & the Prince Group, LONG-FORM (animated style, refs 4+5).
// Style: TDN toon engine (Remotion + Three.js), 1280x720 design @30fps, scale 1.5 -> 1920x1080.
// Grammar: ref 4 — the MECHANISM is animated (coins, chats, victims' money travel through
// the system); ref 5 — CHARACTERS ACT OUT every step. Serious documentary tone; no jokes.
// Framing: ONGOING case. Everything is allegation ("prosecutors say"); Chen Zhi is CHARGED,
// NOT convicted, and Prince Group categorically denies all allegations — the denial is shown
// on screen (S7) and the status board closes the film (S8). Trafficked workers and scam
// victims are never identified — generic figures only, no detail of alleged violence.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane, INK } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Desk, Sign, Clock, Calendar, ChartScreen, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, WallDoor, SideWall, Glow, Shaft, Plant, Lamp, Monitor, Chair, Rug, WindowCity } from "../style/props";
import { Cam, Stars, Globe } from "../style/extra";
import { BEATS, SECTIONS, DURATION } from "./bedahCZBeats";

export const FPS = 30;
export const TOTAL_FRAMES = Math.ceil(DURATION * FPS);
const WALK = 3.4;
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const fmtInt = (n: number) => { const s = String(Math.max(0, Math.round(n))); return s.replace(/\B(?=(\d{3})+(?!\d))/g, ","); };
const useT = () => useCurrentFrame() / FPS;
const SEC = (n: number) => SECTIONS[n - 1];
const at = (id: string) => BEATS.find((b) => b.id === id)!.start;

/* ---------------- cast ---------------- */
const chenLook: Look = { skin: "#e8b98d", body: "#1c2333", outfit: "suit", shirt: "#ffffff", tie: "#c9a227", hair: "short", hairColor: "#0d0d14", shoe: "#101018" };
const execLook: Look = { skin: "#caa27e", body: "#2b3448", outfit: "suit", shirt: "#dfe8f5", tie: "#39424e", hair: "short", hairColor: "#14100c", shoe: "#101018" };
const exec2Look: Look = { skin: "#f0c8a0", body: "#33393f", outfit: "blazer", shirt: "#eef1f5", hair: "bob", hairColor: "#0d0d14", shoe: "#101018" };
const workerLook: Look = { skin: "#caa27e", body: "#5a6270", outfit: "shirt", hair: "short", hairColor: "#0d0d14", shoe: "#1b1b2a" };
const worker2Look: Look = { skin: "#f0c8a0", body: "#6a5a4a", outfit: "shirt", hair: "bob", hairColor: "#14100c", shoe: "#1b1b2a" };
const worker3Look: Look = { skin: "#8a5a34", body: "#4a5568", outfit: "shirt", hair: "short", hairColor: "#1b1b2a", shoe: "#1b1b2a" };
const guardLook: Look = { skin: "#a97a4e", body: "#22262e", outfit: "shirt", hair: "short", hairColor: "#0d0d14", hat: "#10131a", shoe: "#101018" };
const victimLook: Look = { skin: "#f0c8a0", body: "#7a4a5e", outfit: "shirt", hair: "bob", hairColor: "#2a1a12", shoe: "#1b1b2a" };
const victim2Look: Look = { skin: "#8a5a34", body: "#38618c", outfit: "shirt", hair: "short", hairColor: "#0d0d14", shoe: "#1b1b2a" };
const agentLook: Look = { skin: "#e8b98d", body: "#232a38", outfit: "suit", shirt: "#eef1f5", tie: "#7a1f1f", hair: "short", hairColor: "#3a3a3a", badge: "#ffd36a", shoe: "#101018" };
const agent2Look: Look = { skin: "#caa27e", body: "#1f3350", outfit: "suit", shirt: "#dfe8f5", tie: "#12233d", hair: "short", hairColor: "#0d0d14", badge: "#ffd36a", shoe: "#101018" };
const judgeLook: Look = { skin: "#f0c8a0", body: "#17171f", outfit: "blazer", shirt: "#f5f0e6", hair: "grey", hairColor: "#c9c9c9", shoe: "#101018" };
const officerLook: Look = { skin: "#caa27e", body: "#2e4634", outfit: "shirt", hair: "short", hairColor: "#0d0d14", badge: "#8ae8ff", hat: "#1d2f24", shoe: "#101018" };
const bankerLook: Look = { skin: "#e8b98d", body: "#4a3a2a", outfit: "suit", shirt: "#ffffff", tie: "#5e1420", hair: "short", hairColor: "#14100c", shoe: "#101018" };

/* ---------------- shared bits ---------------- */
const txt = (c: CanvasRenderingContext2D, s: string, x: number, y: number, size: number, color: string, align: CanvasTextAlign = "center", weight = 900) => {
  c.fillStyle = color; c.font = `${weight} ${size}px Inter, Arial`; c.textAlign = align; c.textBaseline = "middle"; c.fillText(s, x, y);
};
const rr = (c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
};
const Board: React.FC<{ p: V3; w: number; h: number; px?: [number, number]; draw: (c: CanvasRenderingContext2D, W: number, H: number) => void; frame?: string; rot?: V3; face?: boolean }> =
  ({ p, w, h, px = [1024, 512], draw, frame = "#39424e", rot, face }) => (
    <CanvasPlane p={p} s={[w, h]} px={px} frame={frame} rot={rot} face={face} draw={draw} />
  );
const Stage: React.FC<{ bg: string; children: React.ReactNode }> = ({ bg, children }) => (
  <AbsoluteFill style={{ background: bg }}>
    <ThreeCanvas width={1280} height={720} camera={{ fov: 58, position: [0, 2.3, 11], near: 0.1, far: 240 }} gl={{ antialias: true }}>
      <color attach="background" args={[bg]} />{children}
    </ThreeCanvas>
  </AbsoluteFill>
);
const DimLights: React.FC<{ a?: number; d?: number }> = ({ a = 0.75, d = 0.85 }) => (
  <><ambientLight intensity={a} /><directionalLight position={[4, 8, 5]} intensity={d} color="#cdd8ff" /><directionalLight position={[-5, 3, 2]} intensity={0.3} color="#5a76b8" /></>
);
/** A bitcoin coin (ref 4 travelling unit). */
const Coin: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 0, 0]} rt={0.3} rb={0.3} h={0.09} color="#f5b921" rot={[Math.PI / 2, 0, 0]} line={2} />
    <Cyl p={[0, 0, 0.01]} rt={0.21} rb={0.21} h={0.1} color="#ffd76a" rot={[Math.PI / 2, 0, 0]} line={1} />
  </group>
);
/** Flight path: quadratic arc from a to b, k in 0..1. */
const arcPos = (a: V3, b: V3, hgt: number, k: number): V3 => {
  const x = lerp(a[0], b[0], k), z = lerp(a[2], b[2], k);
  const y = lerp(a[1], b[1], k) + Math.sin(k * Math.PI) * hgt;
  return [x, y, z];
};
/** One of the 25 unhosted wallets: a dark vault box with a glowing key light. */
const WalletBox: React.FC<{ p: V3; lit?: number; s?: number }> = ({ p, lit = 1, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.55, 0]} s={[1.05, 1.1, 0.8]} color="#1d2a4a" line={2} />
    <Box p={[0, 1.16, 0]} s={[1.15, 0.12, 0.9]} color="#39424e" line={1} />
    <Ball p={[0, 0.6, 0.42]} r={0.09} color={lit > 0.5 ? "#2fd46a" : "#233046"} ink={0.02} />
  </group>
);
/** The 25-wallet grid, centred at origin of its group. */
const WalletGrid: React.FC<{ lit?: number; dimFrom?: number }> = ({ lit = 1, dimFrom = -1 }) => (
  <group>
    {Array.from({ length: 25 }, (_, i) => {
      const col = i % 5, row = Math.floor(i / 5);
      const on = dimFrom >= 0 && i >= dimFrom ? 0.15 : lit;
      return <WalletBox key={i} p={[(col - 2) * 1.5, row * 1.35, 0]} lit={on} />;
    })}
  </group>
);
/** A Prince-style tower block. */
const Tower: React.FC<{ p: V3; h: number; w?: number; color?: string; sign?: string; dark?: boolean }> = ({ p, h, w = 2.6, color = "#aab7dc", sign, dark }) => (
  <group position={p}>
    <Box p={[0, h / 2, 0]} s={[w, h, w * 0.8]} color={dark ? "#232842" : color} line={3} />
    {Array.from({ length: Math.floor(h / 0.9) }, (_, i) => (
      <Box key={i} p={[0, 0.7 + i * 0.9, w * 0.41]} s={[w * 0.7, 0.42, 0.05]} color={dark ? "#39424e" : "#ffd36a"} line={1} />
    ))}
    {sign ? <Sign p={[0, h + 0.55, 0]} s={[w + 0.9, 0.72]} text={sign} bg="#101728" fg="#ffd36a" size={64} /> : null}
  </group>
);
/** A scam compound: wall ring, gate, dormitory block, desk hall. Sober palette. */
const CompoundCZ: React.FC<{ night?: boolean }> = ({ night }) => {
  const wall = night ? "#3d4a75" : "#6a7488";
  return (
    <group>
      <Box p={[0, 0.55, -5.5]} s={[24, 1.1, 0.35]} color={wall} line={2} />
      <Box p={[-12, 0.55, 0]} s={[0.35, 1.1, 11]} color={wall} line={2} />
      <Box p={[12, 0.55, 0]} s={[0.35, 1.1, 11]} color={wall} line={2} />
      {Array.from({ length: 12 }, (_, i) => (
        <Box key={i} p={[-11 + i * 2, 1.32, -5.5]} s={[0.09, 0.45, 0.09]} color="#9aa7c2" line={0} />
      ))}
      <group position={[-6.5, 0, -3.2]}>
        <Box p={[0, 1.5, 0]} s={[6.5, 3, 3]} color={night ? "#4a5a8c" : "#8a93a5"} line={3} />
        {[-2, 0, 2].map((x, i) => (
          <Box key={i} p={[x, 1.9, 1.53]} s={[0.85, 1, 0.05]} color="#ffd36a" line={1} />
        ))}
        {[-2, 0, 2].map((x, i) => (
          <Box key={i} p={[x, 0.8, 1.53]} s={[0.85, 0.7, 0.05]} color="#5a6a8a" line={1} />
        ))}
      </group>
      <group position={[5.8, 0, -3.2]}>
        <Box p={[0, 1.1, 0]} s={[7.5, 2.2, 3.2]} color={night ? "#42507a" : "#7c8699"} line={3} />
        <Box p={[0, 2.4, 0]} s={[7.9, 0.4, 3.5]} color={night ? "#2c3a5f" : "#4d586e"} line={2} />
      </group>
      <Box p={[-1.7, 1.05, 5.2]} s={[0.32, 2.1, 0.32]} color={wall} line={2} />
      <Box p={[1.7, 1.05, 5.2]} s={[0.32, 2.1, 0.32]} color={wall} line={2} />
      <Box p={[0, 2.25, 5.2]} s={[3.8, 0.32, 0.36]} color={wall} line={2} />
    </group>
  );
};

/* ================= SCENE C1 — HOOK (S1) =================
   Night vault: the 25 wallets in a grid; the great counter spins to 127,271;
   the value board flips $15B; the FORFEITURE stamp slams; Chen is named;
   then the wallets dim and the unanswered question lands. */
const SceneHook: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const s0 = SEC(1).start, s1 = SEC(1).end;
  const count = Math.floor(lerp(0, 127271, seg(t, s0 + 0.3, at("s1b02"))));
  const dimK = seg(t, at("s1b08"), at("s1b09"));
  return (
    <Stage bg="#070b18">
      <Cam t={t} keys={[
        { t: s0, pos: [0, 4.6, 15.5], look: [0, 2, -1], fov: 55 },
        { t: s0 + 9, pos: [0, 4, 13.5], look: [0, 2.1, -1], fov: 52 },
        { t: s1, pos: [-1, 3.6, 12.5], look: [-0.5, 2, -1.5], fov: 50 },
      ]} />
      <DimLights a={0.55} d={0.5} />
      <Stars p={[0, 10, -34]} s={[110, 30]} t={t} top="#03050d" bottom="#0a1226" />
      <Floor kind="tile" a="#10182c" b="#0c1322" w={46} d={34} unit={2.6} />
      <group position={[-6.8, 0.2, -4]}>
        <WalletGrid lit={1 - dimK * 0.85} />
      </group>
      <Board p={[5.6, 4.6, -2.5]} w={8.2} h={3.9} px={[1024, 488]} draw={(c, W, H) => {
        c.fillStyle = "#0d1526"; c.fillRect(0, 0, W, H);
        txt(c, "BITCOIN IN US CUSTODY", W / 2, H * 0.16, 36, "#8ae8ff", "center", 700);
        txt(c, fmtInt(count), W / 2, H * 0.44, 118, "#ffd36a");
        txt(c, t >= at("s1b03") ? "≈ $15,000,000,000 — OCTOBER 2025" : "COUNTING…", W / 2, H * 0.68, 40, "#f5f7fa");
        txt(c, "held in 25 unhosted wallets", W / 2, H * 0.86, 32, "#8ae8ff", "center", 700);
      }} />
      {t >= at("s1b04") ? (() => {
        const k = seg(t, at("s1b04"), at("s1b04") + 0.35, Easing.out(Easing.back(2)));
        return (
          <Board p={[5.6, 1.15, 0.5]} w={7.6} h={1.7} px={[1024, 230]} draw={(c, W, H) => {
            c.fillStyle = "#101728"; c.fillRect(0, 0, W, H);
            c.save(); c.translate(W / 2, H / 2); c.scale(k, k); c.rotate(-0.02);
            c.strokeStyle = "#e5233a"; c.lineWidth = 9; c.strokeRect(-W * 0.46, -H * 0.36, W * 0.92, H * 0.72);
            txt(c, "LARGEST FORFEITURE IN DOJ HISTORY", 0, 0, 44, "#e5233a");
            c.restore();
          }} />
        );
      })() : null}
      {t >= at("s1b07") ? (
        <group>
          <Person p={[-0.5, 0, 2.2]} h={2.8} look={chenLook} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.2 }} />
          <Sign p={[-3.2, 3.2, 1.4]} s={[4.2, 0.75]} text="CHEN ZHI — “VINCENT”" bg="#101728" fg="#ffd36a" size={56} />
        </group>
      ) : null}
      {t >= at("s1b09") ? (() => {
        const k = seg(t, at("s1b09"), at("s1b09") + 0.5, Easing.out(Easing.back(1.6)));
        return (
          <Board p={[5.6, 4.6, -2.5]} w={8.2} h={3.9} px={[1024, 488]} draw={(c, W, H) => {
            c.fillStyle = "#0d1526"; c.fillRect(0, 0, W, H);
            c.save(); c.translate(W / 2, H * 0.42); c.scale(k, k);
            txt(c, "?", 0, 0, 190, "#e5233a");
            c.restore();
            txt(c, "HOW DID THE US GET THE KEYS?", W / 2, H * 0.74, 44, "#f5f7fa");
            txt(c, "never publicly explained", W / 2, H * 0.88, 32, "#8ae8ff", "center", 700);
          }} />
        );
      })() : null}
    </Stage>
  );
};

/* ================= SCENE C2 — THE TYCOON (S2) =================
   Day: Phnom Penh towers + Prince Bank; the stat board walks the empire's
   numbers; late in the section the light cools and a dark twin tower rises
   behind the bright one — the alleged secret empire. */
const SceneTycoon: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const s0 = SEC(2).start, s1 = SEC(2).end;
  const panel =
    t < at("s2b03") ? 0 :
    t < at("s2b04") ? 1 :
    t < at("s2b06") ? 2 :
    t < at("s2b08") ? 3 : 4;
  const darkK = seg(t, at("s2b08"), at("s2b10"));
  return (
    <Stage bg="#16233f">
      <Cam t={t} keys={[
        { t: s0, pos: [0, 5.5, 16.5], look: [0, 2, -2], fov: 56 },
        { t: s0 + 12, pos: [0.5, 4.6, 14.5], look: [0, 2.1, -2], fov: 53 },
        { t: s1, pos: [0, 4.2, 13.5], look: [0, 2, -2], fov: 51 },
      ]} />
      <Lights warm="#ffeecf" />
      <Floor kind="tile" a="#2c3a5c" b="#25324f" w={46} d={34} unit={2.6} />
      <Tower p={[-8.8, 0, -4]} h={6.4} sign="PRINCE GROUP" />
      <Tower p={[-4.6, 0, -4.6]} h={4.6} w={2.2} color="#8fa3cc" />
      <group position={[9.4, 0, -4]}>
        <Box p={[0, 2, 0]} s={[3.6, 4, 2.8]} color="#cfd6e4" line={3} />
        {[-1, 0, 1].map((x, i) => (
          <Box key={i} p={[x, 2.6, 1.43]} s={[0.7, 0.9, 0.05]} color="#ffd36a" line={1} />
        ))}
        {[-1, 0, 1].map((x, i) => (
          <Box key={i} p={[x, 1.3, 1.43]} s={[0.7, 0.9, 0.05]} color="#ffd36a" line={1} />
        ))}
        <Sign p={[0, 4.75, 0]} s={[4.2, 0.8]} text="PRINCE BANK" bg="#101728" fg="#8ae8ff" size={64} />
      </group>
      {darkK > 0 ? (
        <group position={[0, 0, -7.5]}>
          <Box p={[0, 3.4 * darkK, 0]} s={[7.5, 6.8 * darkK, 2.5]} color="#141a2e" line={3} />
          {darkK > 0.85 ? <Sign p={[0, 7.6, 0]} s={[6.8, 0.85]} text="THE SECRET EMPIRE — alleged" bg="#5e1420" fg="#ffd36a" size={46} /> : null}
        </group>
      ) : null}
      <Person p={[-1.5, 0, 1.8]} h={2.8} look={chenLook} f={f} pose={{ mood: t < at("s2b08") ? "smile" : "deadpan", arms: "down", lookX: 0.3 }} />
      <Person p={[0.6, 0, 1.6]} h={2.6} look={execLook} f={f} pose={{ mood: "smile", arms: "down", lookX: -0.2 }} />
      <Person p={[2.4, 0, 1.9]} h={2.6} look={exec2Look} f={f} pose={{ mood: "smile", arms: "hold", lookX: -0.3 }} />
      <Board p={[4.2, 5.0, -3]} w={6.0} h={3.4} px={[920, 474]} draw={(c, W, H) => {
        c.fillStyle = "#0d1526"; c.fillRect(0, 0, W, H);
        if (panel === 0) {
          txt(c, "CHEN ZHI", W / 2, H * 0.3, 84, "#ffd36a");
          txt(c, "“VINCENT” — founder & chairman", W / 2, H * 0.58, 40, "#f5f7fa");
          txt(c, "born 1987, China — Cambodian citizen", W / 2, H * 0.8, 32, "#8ae8ff", "center", 700);
        } else if (panel === 1) {
          txt(c, "THE PUBLIC EMPIRE", W / 2, H * 0.2, 38, "#8ae8ff", "center", 700);
          txt(c, "SINCE 2015", W / 2, H * 0.52, 84, "#ffd36a");
          txt(c, "dozens of companies — 30+ countries", W / 2, H * 0.8, 34, "#f5f7fa", "center", 700);
        } else if (panel === 2) {
          txt(c, "REAL ESTATE", W / 2, H * 0.3, 56, "#ffd36a");
          txt(c, "FINANCE  •  CONSUMER SERVICES", W / 2, H * 0.58, 38, "#f5f7fa");
          txt(c, "its own bank: PRINCE BANK", W / 2, H * 0.8, 34, "#8ae8ff", "center", 700);
        } else if (panel === 3) {
          txt(c, "RESPECTABILITY", W / 2, H * 0.28, 52, "#ffd36a");
          txt(c, "skyscrapers — charity — awards", W / 2, H * 0.56, 36, "#f5f7fa");
          txt(c, "reportedly close to the ruling elite", W / 2, H * 0.8, 32, "#8ae8ff", "center", 700);
        } else {
          txt(c, "PROSECUTORS SAY:", W / 2, H * 0.2, 38, "#ff9db0", "center", 700);
          txt(c, "“ONE OF ASIA'S LARGEST", W / 2, H * 0.46, 46, "#ffd36a");
          txt(c, "CRIMINAL ORGANIZATIONS”", W / 2, H * 0.66, 46, "#ffd36a");
          txt(c, "grown in the shadow of the legitimate group", W / 2, H * 0.86, 30, "#f5f7fa", "center", 700);
        }
      }} />
      {panel === 1 ? <Globe p={[-10.6, 2.4, -1]} r={1.7} rotY={t * 0.15} /> : null}
    </Stage>
  );
};

/* ================= SCENE C3 — THE COMPOUNDS (S3) =================
   Sober. A compound diorama; guards at the gate; inside, dormitory + desk
   hall; a phone-farm rack wall lights up phone by phone; the counter board
   lands the scale. Workers are small, distant, generic — never close up. */
const SceneCompounds: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const s0 = SEC(3).start, s1 = SEC(3).end;
  const farmOn = t >= at("s3b12");
  const phonesLit = farmOn ? Math.min(24, Math.floor((t - at("s3b12")) * 7)) : 0;
  return (
    <Stage bg="#0d1424">
      <Cam t={t} keys={[
        { t: s0, pos: [0, 7.5, 16], look: [0, 1, -2], fov: 55 },
        { t: s0 + 14, pos: [0, 6, 14], look: [0, 1.1, -2], fov: 52 },
        { t: s1, pos: [-1, 5, 12.5], look: [-0.5, 1.2, -2], fov: 50 },
      ]} />
      <DimLights a={0.9} d={0.8} />
      <Stars p={[0, 10, -34]} s={[110, 30]} t={t} top="#04060f" bottom="#0b1428" />
      <Floor kind="tile" a="#141c31" b="#101728" w={46} d={34} unit={2.6} />
      <group position={[0, 0, -2.5]}>
        <CompoundCZ night />
      </group>
      <Person p={[-2.9, 0, 3.4]} h={2.5} look={guardLook} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.4 }} />
      <Person p={[2.9, 0, 3.4]} h={2.5} look={guardLook} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
      {/* desk rows in the yard in front of the hall: workers at screens, seen from afar */}
      {[0.4, 2.1].map((rz, r) => (
        <group key={r}>
          {[-4.6, -1.6, 1.6, 4.6].map((x, i) => (
            <group key={i}>
              <Desk p={[x, 0, rz]} w={2.4} top="#39424e" leg="#232842" d={1.1} />
              <Monitor p={[x, 1.1, rz - 0.1]} s={1} />
              <Person p={[x + 0.2, 0, rz + 0.75]} h={2.0} look={[workerLook, worker2Look, worker3Look, workerLook][(i + r) % 4]} f={f}
                pose={{ mood: "deadpan", arms: "box", lookX: 0 }} />
            </group>
          ))}
        </group>
      ))}
      {/* phone farm rack on the left block's face */}
      <group position={[-6.5, 0, 0.6]}>
        <Box p={[0, 2.1, 0]} s={[5.6, 3.6, 0.3]} color="#141c31" line={2} />
        {Array.from({ length: 24 }, (_, i) => {
          const col = i % 8, row = Math.floor(i / 8);
          const on = i < phonesLit;
          return <Box key={i} p={[-2.4 + col * 0.68, 3.1 - row * 1.05, 0.2]} s={[0.5, 0.85, 0.08]} color={on ? "#8ae8ff" : "#232c47"} line={1} />;
        })}
        <Sign p={[0, 4.35, 0]} s={[4.8, 0.66]} text="PHONE FARM" bg="#101728" fg="#8ae8ff" size={64} />
      </group>
      <Board p={[8.3, 4.6, -2]} w={5.9} h={3.4} px={[860, 496]} draw={(c, W, H) => {
        c.fillStyle = "#0d1526"; c.fillRect(0, 0, W, H);
        if (t < at("s3b13")) {
          txt(c, "THE COMPOUNDS", W / 2, H * 0.2, 38, "#8ae8ff", "center", 700);
          txt(c, "10+ SITES", W / 2, H * 0.5, 76, "#ffd36a");
          txt(c, "walls — wire — guards — dormitories", W / 2, H * 0.78, 31, "#f5f7fa", "center", 700);
        } else if (t < at("s3b15")) {
          txt(c, "ONE PHONE FARM (per the complaint)", W / 2, H * 0.16, 29, "#8ae8ff", "center", 700);
          txt(c, "1,250 PHONES", W / 2, H * 0.44, 68, "#ffd36a");
          txt(c, "76,000 ACCOUNTS", W / 2, H * 0.68, 56, "#ffd36a");
          txt(c, "an army of fake people", W / 2, H * 0.88, 31, "#f5f7fa", "center", 700);
        } else {
          txt(c, "ALLEGED PEAK TAKE", W / 2, H * 0.2, 36, "#8ae8ff", "center", 700);
          txt(c, "$30,000,000", W / 2, H * 0.5, 74, "#ff5040");
          txt(c, "PER DAY — prosecutors allege", W / 2, H * 0.78, 32, "#f5f7fa", "center", 700);
        }
      }} />
      {t >= at("s3b06") && t < at("s3b12") ? (
        <Sign p={[0, 5.9, 3.2]} s={[7.4, 0.8]} text="WORKERS TRAFFICKED FROM ACROSS ASIA — alleged" bg="#101728" fg="#ff9db0" size={42} />
      ) : null}
    </Stage>
  );
};

/* ================= SCENE C4 — THE SCAM (S4) =================
   Ref 5 core: a victim at home acts out the whole arc while, across the
   room, an operator works the same chat from a compound desk. The giant
   phone board centre-stage shows each step; step chips light 1-5; coins
   travel victim -> network at step 4; at step 5 the screen dies. */
const SceneScam: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const s0 = SEC(4).start, s1 = SEC(4).end;
  const step =
    t < at("s4b02") ? 0 :
    t < at("s4b04") ? 1 :
    t < at("s4b07") ? 2 :
    t < at("s4b11") ? 3 :
    t < at("s4b14") ? 4 : 5;
  const chipLabels = ["1 THE HELLO", "2 THE FRIENDSHIP", "3 THE PLATFORM", "4 THE REAL MONEY", "5 THE SLAUGHTER"];
  const bal = step >= 3 ? Math.floor(lerp(400, 86400, seg(t, at("s4b09"), at("s4b13")))) : 0;
  const chatN = step === 1 ? 1 : step === 2 ? 4 : 0;
  return (
    <Stage bg="#11182c">
      <Cam t={t} keys={[
        { t: s0, pos: [0, 3.4, 12.5], look: [0, 1.8, -1], fov: 57 },
        { t: s0 + 18, pos: [0.5, 3, 11], look: [0.3, 1.9, -1], fov: 54 },
        { t: s1, pos: [0, 3.2, 11.8], look: [0, 1.8, -1], fov: 56 },
      ]} />
      <Lights warm="#ffe9c4" />
      <Floor kind="carpet" a="#2a2438" b="#231d31" w={44} d={30} unit={2.4} />
      {/* victim's home (left) */}
      <group position={[-7.9, 0, 0.5]}>
        <Box p={[0, 0.35, 1.8]} s={[3.6, 0.7, 1.4]} color="#5e4630" line={2} />
        <Lamp p={[-1.9, 0, -0.6]} h={2.8} />
        <Person p={[0.2, 0, 1.2]} h={2.5} look={victimLook} f={f}
          pose={{ mood: step >= 5 ? "shock" : step >= 3 ? "grin" : "smile", arms: "box", nerv: step >= 5 ? 0.7 : 0, lookX: 0.4 }} />
        <Sign p={[0, 4.3, -0.8]} s={[3.4, 0.7]} text="THE VICTIM" bg="#101728" fg="#f5f7fa" size={60} />
      </group>
      {/* operator desk (right) */}
      <group position={[7.9, 0, 0.5]}>
        <Desk p={[0, 0, 0.8]} w={3.6} top="#39424e" leg="#232842" />
        <Monitor p={[-0.8, 1.1, 0.6]} s={1.1} />
        <Person p={[0.3, 0, 1.5]} h={2.4} look={worker2Look} f={f} pose={{ mood: "deadpan", arms: "box", lookX: -0.4 }} />
        <Sign p={[0, 4.3, -0.8]} s={[4.2, 0.7]} text="THE “FRIEND” — A SCRIPT" bg="#101728" fg="#ff9db0" size={50} />
      </group>
      {/* the giant phone */}
      <group position={[0, 0, -1.5]}>
        <Box p={[0, 2.9, 0]} s={[3.5, 5.8, 0.24]} color="#0b0e1a" line={3} />
        {step <= 2 ? (
          <Board p={[0, 2.9, 0.16]} w={3.1} h={5.3} px={[620, 1060]} draw={(c, W, H) => {
            c.fillStyle = "#101b30"; c.fillRect(0, 0, W, H);
            txt(c, "MESSAGES", W / 2, H * 0.05, 30, "#8ae8ff", "center", 700);
            const msgs: [string, boolean][] = [
              ["Hi! Wrong number, sorry…", false],
              ["No problem — friends?", true],
              ["You seem kind. Your work?", false],
              ["I invest a little. Life-changing.", false],
            ];
            for (let i = 0; i < chatN; i++) {
              const [m, me] = msgs[i];
              const y = H * (0.14 + i * 0.17);
              c.fillStyle = me ? "#1d4a2e" : "#232c47";
              rr(c, me ? W * 0.24 : W * 0.05, y, W * 0.71, H * 0.13, 18); c.fill();
              txt(c, m, me ? W * 0.6 : W * 0.4, y + H * 0.065, 23, "#f5f7fa", "center", 600);
            }
            if (step === 2) txt(c, "…weeks of chats, every day…", W / 2, H * 0.9, 26, "#8ae8ff", "center", 700);
          }} />
        ) : step <= 4 ? (
          <group>
            <ChartScreen p={[0, 3.6, 0.16]} s={[3.1, 3.4]} prog={seg(t, at("s4b07"), at("s4b13"))} up label="CRYPTO — “PROFIT”" />
            <Board p={[0, 1.15, 0.16]} w={3.1} h={1.3} px={[620, 260]} draw={(c, W, H) => {
              c.fillStyle = "#0d1526"; c.fillRect(0, 0, W, H);
              txt(c, "BALANCE", W / 2, H * 0.26, 30, "#8ae8ff", "center", 700);
              txt(c, "$" + fmtInt(bal), W / 2, H * 0.66, 62, "#2fd46a");
            }} />
          </group>
        ) : (
          <Board p={[0, 2.9, 0.16]} w={3.1} h={5.3} px={[620, 1060]} draw={(c, W, H) => {
            c.fillStyle = "#160b10"; c.fillRect(0, 0, W, H);
            txt(c, "WITHDRAWAL", W / 2, H * 0.2, 36, "#f5f7fa", "center", 700);
            txt(c, "$86,400", W / 2, H * 0.32, 56, "#f5f7fa");
            if (t >= at("s4b15")) {
              c.save(); c.translate(W / 2, H * 0.55); c.rotate(-0.05);
              c.strokeStyle = "#e5233a"; c.lineWidth = 10; c.strokeRect(-W * 0.4, -H * 0.09, W * 0.8, H * 0.18);
              txt(c, "BLOCKED", 0, -H * 0.02, 54, "#e5233a");
              txt(c, "“TAX FEE REQUIRED”", 0, H * 0.055, 28, "#ff9db0");
              c.restore();
            }
            if (t >= at("s4b16")) txt(c, "then… silence", W / 2, H * 0.8, 30, "#5a6a8a", "center", 700);
          }} />
        )}
      </group>
      {/* coins travel victim -> network at step 4 */}
      {step >= 4 ? [0, 1, 2, 3].map((i) => {
        const lt = ((t - at("s4b11")) * 0.26 + i / 4) % 1;
        return <Coin key={i} p={arcPos([-7.6, 1.6, 1.6], [8.2, 1.8, 0.9], 2.2, lt)} s={1.15} />;
      }) : null}
      {/* step chips across the top */}
      <Board p={[0, 6.6, -3]} w={12.6} h={1.0} px={[1600, 124]} draw={(c, W, H) => {
        c.fillStyle = "rgba(6,9,18,0.85)"; c.fillRect(0, 0, W, H);
        chipLabels.forEach((label, i) => {
          const x = (i + 0.5) * (W / 5);
          const on = step >= i + 1;
          c.fillStyle = on ? "#e5233a" : "#232842";
          rr(c, x - W * 0.094, H * 0.14, W * 0.188, H * 0.72, 14); c.fill();
          txt(c, label, x, H / 2, 29, on ? "#ffffff" : "#5a6a8a");
        });
      }} />
      <Sign p={[-4.4, 5.6, -3]} s={[4.6, 0.78]} text="“PIG BUTCHERING” — the alleged method" bg="#5e1420" fg="#ffd36a" size={38} />
    </Stage>
  );
};

/* ================= SCENE C5 — THE LAUNDRY (S5) =================
   Ref 4 core: dirty coins enter left; SPRAYING blasts them across a fan of
   wallets; FUNNELING gathers them into three big wallets; pipes run to a
   casino, to mining rigs ("no cost"), to a Brooklyn storefront; the luxury
   row (yacht, jet, house, Picasso frame) fills the back. */
const SceneLaundry: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const s0 = SEC(5).start, s1 = SEC(5).end;
  const sprayOn = t >= at("s5b03");
  const funnelOn = t >= at("s5b05");
  const pipesOn = t >= at("s5b07");
  const luxOn = t >= at("s5b13");
  return (
    <Stage bg="#0a1020">
      <Cam t={t} keys={[
        { t: s0, pos: [0, 4.6, 14.5], look: [0, 1.8, -1], fov: 58 },
        { t: s0 + 16, pos: [1, 3.8, 13], look: [0.5, 1.9, -1], fov: 55 },
        { t: s1, pos: [0, 4.2, 13.7], look: [0, 1.8, -1], fov: 57 },
      ]} />
      <DimLights a={1.0} d={1.0} />
      <Floor kind="tile" a="#121b31" b="#0e1626" w={46} d={32} unit={2.6} />
      {/* dirty pile (left) */}
      <group position={[-8.8, 0, 0.5]}>
        {[[0, 0.35, 0], [0.5, 0.35, 0.3], [-0.45, 0.35, 0.25], [0.15, 0.85, 0.1], [-0.2, 0.85, 0.3]].map((p, i) => (
          <Coin key={i} p={p as V3} s={1.5} />
        ))}
        <Sign p={[0, 2.2, 0]} s={[3.4, 0.68]} text="STOLEN CRYPTO" bg="#5e1420" fg="#ffd36a" size={52} />
      </group>
      {/* the fan of spray wallets (centre) */}
      {Array.from({ length: 9 }, (_, i) => {
        const a = (i / 8 - 0.5) * 1.5;
        const x = Math.sin(a) * 5.2, y = 2.6 + Math.cos(a) * 1.4, z = -2.2 - Math.abs(i - 4) * 0.14;
        return <WalletBox key={i} p={[x - 0.5, y - 0.6, z]} lit={sprayOn ? 1 : 0.25} s={0.8} />;
      })}
      <Sign p={[-0.5, 5.6, -2.6]} s={[5.6, 0.78]} text={funnelOn ? "2 · FUNNELING — gather into a few" : "1 · SPRAYING — blast across scores of wallets"} bg="#101728" fg="#8ae8ff" size={40} />
      {/* three big clean wallets (right of fan) */}
      {[0, 1, 2].map((i) => (
        <WalletBox key={i} p={[4.6 + i * 0.2, 0.6 + i * 1.35, -2.4]} lit={funnelOn ? 1 : 0.25} s={1.25} />
      ))}
      {/* spraying streams */}
      {sprayOn && !funnelOn ? [0, 1, 2, 3, 4, 5].map((i) => {
        const lt = ((t - at("s5b03")) * 0.5 + i / 6) % 1;
        const a = ((i % 9) / 8 - 0.5) * 1.5;
        const tgt: V3 = [Math.sin(a) * 5.2 - 0.5, 2 + Math.cos(a) * 1.4, -2.2];
        return <Coin key={"s" + i} p={arcPos([-9.2, 1.2, 0.5], tgt, 1.6, lt)} s={0.8} />;
      }) : null}
      {/* funneling streams */}
      {funnelOn ? [0, 1, 2, 3].map((i) => {
        const lt = ((t - at("s5b05")) * 0.4 + i / 4) % 1;
        const a = ((i * 2.3) / 8 - 0.5) * 1.5;
        const src: V3 = [Math.sin(a) * 5.2 - 0.5, 2 + Math.cos(a) * 1.4, -2.2];
        return <Coin key={"f" + i} p={arcPos(src, [4.8, 1.8, -2.2], 1.1, lt)} s={0.8} />;
      }) : null}
      {/* destinations row (back): casino, mining, Brooklyn storefront, Huione */}
      <group position={[-8.6, 0, -5.6]}>
        <Cyl p={[0, 0.5, 0]} rt={1.05} rb={1.05} h={0.5} color="#e5233a" line={3} />
        <Cyl p={[0, 1.05, 0]} rt={1.05} rb={1.05} h={0.5} color="#f5f7fa" line={3} />
        <Cyl p={[0, 1.6, 0]} rt={1.05} rb={1.05} h={0.5} color="#232842" line={3} />
        <Sign p={[0, 2.9, 0]} s={[3.6, 0.66]} text="ONLINE GAMBLING" bg="#101728" fg="#f5f7fa" size={48} />
      </group>
      <group position={[-3.4, 0, -5.8]}>
        {[0, 1].map((r) => [0, 1, 2].map((i) => (
          <Box key={r + "-" + i} p={[-1.1 + i * 1.1, 0.55 + r * 1.05, 0]} s={[0.95, 0.9, 0.7]} color="#1d2a4a" line={2} />
        )))}
        <Sign p={[0, 2.9, 0]} s={[3.8, 0.66]} text="MINING — “NO COST”" bg="#101728" fg="#8ae8ff" size={48} />
      </group>
      <group position={[3.2, 0, -5.8]}>
        <Box p={[0, 1.3, 0]} s={[3, 2.6, 2]} color="#2c3a5c" line={3} />
        <Sign p={[0, 1.5, 1.05]} s={[2.7, 0.62]} text="BROOKLYN" bg="#101728" fg="#f5f7fa" size={60} />
        <Sign p={[0, 3.35, 0]} s={[4.4, 0.66]} text="$18M — 250+ VICTIMS" bg="#101728" fg="#ffd36a" size={46} />
      </group>
      <group position={[8.8, 0, -5.6]}>
        <Box p={[0, 1.7, 0]} s={[3.2, 3.4, 2.2]} color="#3a3444" line={3} />
        <Sign p={[0, 2.1, 1.13]} s={[2.9, 0.66]} text="HUIONE" bg="#101728" fg="#ff9db0" size={60} />
        <Sign p={[0, 3.9, 0]} s={[4.6, 0.62]} text="$4B+ LAUNDERED — US regulators" bg="#101728" fg="#ff9db0" size={38} />
      </group>
      {pipesOn ? [0, 1, 2].map((i) => {
        const lt = ((t - at("s5b07")) * 0.3 + i / 3) % 1;
        const tgts: V3[] = [[-8.6, 1.8, -5.2], [-3.4, 1.6, -5.4], [3.2, 2.2, -5.4]];
        return <Coin key={"p" + i} p={arcPos([5, 1.9, -2.2], tgts[i], 2, lt)} s={0.85} />;
      }) : null}
      {/* luxury row (front-right), from s5b13 */}
      {luxOn ? (
        <group position={[7.6, 0, 2.6]}>
          <Box p={[-1.6, 0.4, 0]} s={[2.6, 0.5, 0.9]} color="#e8eef8" line={2} />
          <Box p={[-1.6, 0.95, 0]} s={[1.4, 0.6, 0.7]} color="#cfd6e4" line={2} />
          <Box p={[1.3, 1, -0.4]} s={[0.16, 1.7, 0.16]} color="#39424e" line={1} />
          <Box p={[1.3, 1.8, -0.4]} s={[1.7, 0.14, 0.14]} color="#39424e" line={1} />
          <Board p={[2.55, 1.2, 0.6]} w={1.5} h={1.9} px={[300, 380]} draw={(c, W, H) => {
            c.fillStyle = "#7a4a2a"; c.fillRect(0, 0, W, H);
            c.fillStyle = "#31456e"; c.fillRect(W * 0.14, H * 0.12, W * 0.72, H * 0.76);
            c.fillStyle = "#c75b21"; c.beginPath(); c.arc(W * 0.5, H * 0.42, W * 0.16, 0, 7); c.fill();
            c.fillStyle = "#e8b98d"; c.fillRect(W * 0.38, H * 0.6, W * 0.24, H * 0.2);
            txt(c, "“PICASSO”", W / 2, H * 0.95, 26, "#ffd36a");
          }} />
          <Sign p={[0, 3.1, 0]} s={[4.6, 0.66]} text="YACHTS — JETS — HOUSES — ART" bg="#101728" fg="#ffd36a" size={46} />
        </group>
      ) : null}
      <Sign p={[-8.2, 5.9, -3]} s={[4.8, 0.78]} text="THE LAUNDRY — per the indictment" bg="#5e1420" fg="#ffd36a" size={42} />
    </Stage>
  );
};

/* ================= SCENE C6 — THE COINS THAT SLEPT (S6) =================
   A timeline stage. Left: the LuBian mining pool drains into the 25 wallets.
   The wallets sleep under a moon (pulse slows to nothing), stir once in
   2024, then US agents take custody. Three theory boards hang unresolved;
   the value board reprices $15B -> $7.7B on a falling chart. */
const SceneMystery: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const s0 = SEC(6).start, s1 = SEC(6).end;
  const drainOn = t >= at("s6b02") && t < at("s6b05");
  const stirK = t >= at("s6b07") ? Math.max(0, 1 - (t - at("s6b07")) * 0.8) : 0;
  const custodyK = seg(t, at("s6b08"), at("s6b08") + 2.5);
  return (
    <Stage bg="#080d1c">
      <Cam t={t} keys={[
        { t: s0, pos: [0, 4.8, 15], look: [0, 2, -1.5], fov: 55 },
        { t: s0 + 14, pos: [0, 4.2, 13.5], look: [0, 2.1, -1.5], fov: 52 },
        { t: s1, pos: [-1, 3.8, 12.5], look: [-0.5, 2, -1.5], fov: 50 },
      ]} />
      <DimLights a={0.55} d={0.5} />
      <Stars p={[0, 10, -34]} s={[110, 30]} t={t} top="#03050d" bottom="#0a1226" />
      <Floor kind="tile" a="#10182c" b="#0c1322" w={46} d={34} unit={2.6} />
      <Ball p={[9.8, 6.9, -8]} r={0.85} color="#dfe8f5" ink={0.03} />
      {/* LuBian pool (left) */}
      <group position={[-9.3, 0, -2]}>
        {[0, 1].map((r) => [0, 1].map((i) => (
          <Box key={r + "-" + i} p={[-0.6 + i * 1.2, 0.55 + r * 1.05, 0]} s={[1.05, 0.9, 0.8]} color="#1d2a4a" line={2} />
        )))}
        <Sign p={[0, 3.1, 0]} s={[3.2, 0.7]} text="LUBIAN POOL" bg="#101728" fg="#8ae8ff" size={56} />
        <Sign p={[0, 4.35, -0.5]} s={[3.4, 0.75]} text="DEC 2020" bg="#5e1420" fg="#ffd36a" size={64} />
      </group>
      {/* the 25 wallets (centre), sliding toward the DOJ door at custody */}
      <group position={[lerp(-1.2, 1.8, custodyK), 0.3, -3.5]}>
        <WalletGrid lit={t < at("s6b05") ? 1 : 0.35 + stirK * 0.65} />
      </group>
      {drainOn ? [0, 1, 2, 3, 4].map((i) => {
        const lt = ((t - at("s6b02")) * 0.45 + i / 5) % 1;
        const col = (i * 7) % 5, row = Math.floor(((i * 7) % 25) / 5);
        return <Coin key={i} p={arcPos([-8.6, 1.6, -2], [-1.2 + (col - 2) * 1.5, 0.8 + row * 1.35, -3.5], 2.4, lt)} s={0.95} />;
      }) : null}
      {t >= at("s6b05") && t < at("s6b07") ? (
        <Sign p={[-1.2, 6.6, -3.5]} s={[6.4, 0.85]} text="DORMANT — DEC 2020 → 2025" bg="#101728" fg="#8ae8ff" size={48} />
      ) : null}
      {stirK > 0 ? <Glow p={[-1.2 + 1.5, 1.6, -2.6]} r={1.1} color="#ffd36a" o={0.5 * stirK} /> : null}
      {/* DOJ door (right) */}
      <group position={[9.6, 0, -3.5]}>
        <Box p={[0, 2.2, 0]} s={[3.2, 4.4, 0.5]} color="#232c47" line={3} />
        <Sign p={[0, 4.9, 0]} s={[3.6, 0.75]} text="US CUSTODY" bg="#101728" fg="#ffd36a" size={54} />
        {t >= at("s6b08") ? (
          <group>
            <Person p={[-1.2, 0, 1.6]} h={2.6} look={agentLook} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.3 }} />
            <Person p={[1.4, 0, 1.6]} h={2.6} look={agent2Look} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.3 }} />
          </group>
        ) : null}
      </group>
      {/* theory boards */}
      {t >= at("s6b09") ? (
        <group>
          <Board p={[-8.6, 5.9, -0.5]} w={4.9} h={1.6} px={[860, 280]} draw={(c, W, H) => {
            c.fillStyle = "#101728"; c.fillRect(0, 0, W, H);
            txt(c, "HOW DID THE US GET THE KEYS?", W / 2, H * 0.32, 40, "#e5233a");
            txt(c, "never publicly explained", W / 2, H * 0.68, 32, "#f5f7fa", "center", 700);
          }} />
          {t >= at("s6b10") ? (
            <Board p={[-3.4, 6.6, -1]} w={4.6} h={1.5} px={[860, 280]} draw={(c, W, H) => {
              c.fillStyle = "#101728"; c.fillRect(0, 0, W, H);
              txt(c, "THEORY 1 — INSIDER THEFT?", W / 2, H * 0.32, 38, "#ffd36a");
              txt(c, "hinted in the complaint", W / 2, H * 0.68, 30, "#f5f7fa", "center", 700);
            }} />
          ) : null}
          {t >= at("s6b11") ? (
            <Board p={[1.9, 6.6, -1]} w={4.9} h={1.5} px={[860, 280]} draw={(c, W, H) => {
              c.fillStyle = "#101728"; c.fillRect(0, 0, W, H);
              txt(c, "THEORY 2 — “STATE-LEVEL HACKER”", W / 2, H * 0.32, 36, "#ffd36a");
              txt(c, "claimed by China's CVERC", W / 2, H * 0.68, 30, "#f5f7fa", "center", 700);
            }} />
          ) : null}
        </group>
      ) : null}
      {/* repricing board */}
      {t >= at("s6b14") ? (
        <group>
          <ChartScreen p={[8.9, 4.4, 0.5]} s={[4.6, 2.9]} prog={seg(t, at("s6b14"), at("s6b15"))} up={false} label="BTC PRICE" />
          <Board p={[8.9, 1.6, 0.8]} w={4.9} h={1.6} px={[860, 280]} draw={(c, W, H) => {
            c.fillStyle = "#0d1526"; c.fillRect(0, 0, W, H);
            txt(c, "$15B — OCT 2025", W / 2, H * 0.28, 40, "#8ae8ff");
            txt(c, "≈ $7.7B — NOV 2026", W / 2, H * 0.7, 44, "#ff5040");
          }} />
        </group>
      ) : null}
    </Stage>
  );
};

/* ================= SCENE C7 — THE HAMMER (S7) =================
   A Brooklyn courthouse. Four blows land as stamps in sequence: INDICTED,
   FORFEITURE, 146 SANCTIONED, HUIONE CUT OFF — with a London freeze and
   Asia ripples between. Then the building's lights warm: the Prince Group
   DENIAL board takes centre stage, verbatim in substance. The chairman's
   chair stands empty at the end. */
const SceneHammer: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const s0 = SEC(7).start, s1 = SEC(7).end;
  const stamp = (bid: string, label: string, sub: string, p: V3, w: number, delay = 0) => {
    if (t < at(bid) + delay) return null;
    const k = seg(t, at(bid) + delay, at(bid) + delay + 0.32, Easing.out(Easing.back(2.2)));
    return (
      <Board p={p} w={w} h={w * 0.42} px={[900, 378]} draw={(c, W, H) => {
        c.fillStyle = "#101728"; c.fillRect(0, 0, W, H);
        c.save(); c.translate(W / 2, H / 2); c.scale(k, k); c.rotate(-0.02);
        c.strokeStyle = "#e5233a"; c.lineWidth = 10; c.strokeRect(-W * 0.45, -H * 0.34, W * 0.9, H * 0.68);
        txt(c, label, 0, -H * 0.13, 52, "#e5233a");
        txt(c, sub, 0, H * 0.2, 30, "#f5f7fa", "center", 700);
        c.restore();
      }} />
    );
  };
  return (
    <Stage bg="#10182c">
      <Cam t={t} keys={[
        { t: s0, pos: [0, 3.8, 13.5], look: [0, 2.2, -2], fov: 56 },
        { t: s0 + 16, pos: [-0.5, 3.2, 11.5], look: [0, 2.3, -2], fov: 53 },
        { t: s1, pos: [0, 3.4, 12.5], look: [0, 2.2, -2], fov: 55 },
      ]} />
      <Lights warm="#e8eef8" />
      <Floor kind="tile" a="#232f4d" b="#1d2942" w={44} d={30} unit={2.6} />
      {/* courthouse */}
      <group position={[0, 0, -5.5]}>
        <Box p={[0, 0.3, 0]} s={[11, 0.6, 3]} color="#39424e" line={2} />
        {[-4.4, -2.2, 0, 2.2, 4.4].map((cx, i) => (
          <Cyl key={i} p={[cx, 2.4, 0.8]} rt={0.3} rb={0.3} h={3.6} color="#cfd6e4" line={2} />
        ))}
        <Box p={[0, 4.5, 0]} s={[11.4, 0.6, 3]} color="#7a4a2a" line={2} />
        <Box p={[0, 5.15, 0]} s={[7, 0.7, 2.4]} color="#7a4a2a" line={2} />
        <Sign p={[0, 6.15, 0]} s={[8.6, 0.9]} text="EASTERN DISTRICT OF NEW YORK" bg="#101728" fg="#f5f7fa" size={52} />
      </group>
      <Calendar p={[-10.8, 2.4, -2]} month="OCT" day="14" s={2} />
      <Person p={[-3.4, 0, 1.8]} h={2.6} look={agentLook} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.3 }} />
      <Person p={[-1.7, 0, 1.8]} h={2.6} look={agent2Look} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.2 }} />
      {stamp("s7b02", "INDICTED", "wire fraud + money laundering conspiracies", [-6.9, 5.6, -1], 5.6)}
      {t >= at("s7b04") ? (
        <Sign p={[-6.9, 3.6, -1]} s={[4.8, 0.75]} text="UP TO 40 YEARS — if convicted" bg="#101728" fg="#ffd36a" size={42} />
      ) : null}
      {stamp("s7b05", "FORFEITURE FILED", "127,271 BTC — largest in DOJ history", [6.9, 5.6, -1], 5.6)}
      {stamp("s7b07", "146 SANCTIONED", "Prince Group named a criminal organization", [6.9, 3.4, -1], 5.6)}
      {t >= at("s7b09") ? (
        <Board p={[-9.7, 5.9, -2.5]} w={4.4} h={2} px={[760, 340]} draw={(c, W, H) => {
          c.fillStyle = "#101728"; c.fillRect(0, 0, W, H);
          txt(c, "LONDON FROZEN", W / 2, H * 0.26, 40, "#8ae8ff");
          txt(c, "£100M+ OFFICE", W / 2, H * 0.58, 44, "#ffd36a");
          txt(c, "SG — HK — TW seize more", W / 2, H * 0.84, 29, "#f5f7fa", "center", 700);
        }} />
      ) : null}
      {stamp("s7b10", "HUIONE CUT OFF", "severed from the US financial system", [-6.9, 1.5, 0.5], 5.2)}
      {/* the denial */}
      {t >= at("s7b12") ? (() => {
        const k = seg(t, at("s7b12"), at("s7b12") + 0.6);
        return (
          <Board p={[3.4, 3.1, 1]} w={8.6 * k + 0.01} h={4.2} px={[1100, 540]} draw={(c, W, H) => {
            c.fillStyle = "#14213d"; c.fillRect(0, 0, W, H);
            c.strokeStyle = "#ffd36a"; c.lineWidth = 6; c.strokeRect(10, 10, W - 20, H - 20);
            txt(c, "PRINCE GROUP — STATEMENT, 11 NOV 2025", W / 2, H * 0.13, 32, "#8ae8ff", "center", 700);
            txt(c, "“CATEGORICALLY REJECTS”", W / 2, H * 0.33, 52, "#ffd36a");
            txt(c, "the allegations are “baseless” — the seizure “unlawful”", W / 2, H * 0.55, 34, "#f5f7fa", "center", 700);
            txt(c, "“confident … fully exonerated”", W / 2, H * 0.76, 38, "#ffd36a");
            txt(c, "US law firm Boies Schiller Flexner retained", W / 2, H * 0.9, 28, "#8ae8ff", "center", 700);
          }} />
        );
      })() : null}
      {/* the empty chair */}
      {t >= at("s7b17") ? (
        <group>
          <Chair p={[8.9, 0, 2.2]} rotY={Math.PI} color="#232842" />
          <Sign p={[8.9, 0.72, 3.3]} s={[2.7, 0.55]} text="CHEN ZHI" bg="#101728" fg="#5a6a8a" size={64} />
        </group>
      ) : null}
    </Stage>
  );
};

/* ================= SCENE C8 — THE FALLOUT (S8) =================
   A 2026 timeline strip across the top lights month by month. Below, the
   year's blows act out in sequence: the arrest + flight to China, Prince
   Bank's LIQUIDATION slam, the May raids, +9 designations, the Brooklyn
   courtroom where nine claims are struck, Cambodia's $1B freeze — and the
   closing status board: PENDING / UNDECIDED / NOT CONVICTED. */
const SceneFallout: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const s0 = SEC(8).start, s1 = SEC(8).end;
  const stage =
    t < at("s8b02") ? 0 :
    t < at("s8b04") ? 1 :
    t < at("s8b05") ? 2 :
    t < at("s8b06") ? 3 :
    t < at("s8b07") ? 4 :
    t < at("s8b12") ? 5 : 6;
  const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV"];
  const monthOn = stage === 0 ? 0 : stage === 1 ? 0 : stage === 2 ? 4 : stage === 3 ? 5 : stage === 4 ? 5 : stage === 5 ? 8 : 9;
  return (
    <Stage bg="#0d1526">
      <Cam t={t} keys={[
        { t: s0, pos: [0, 3.8, 13], look: [0, 2, -1.5], fov: 56 },
        { t: s0 + 16, pos: [-0.5, 3.2, 11.5], look: [0, 2.1, -1.5], fov: 53 },
        { t: s1, pos: [0, 3.4, 12], look: [0, 2, -1.5], fov: 55 },
      ]} />
      <Lights warm="#dfe8f5" />
      <Floor kind="tile" a="#1d2942" b="#182238" w={44} d={30} unit={2.6} />
      {/* timeline strip */}
      <Board p={[0, 6.7, -3]} w={13} h={0.95} px={[1660, 120]} draw={(c, W, H) => {
        c.fillStyle = "rgba(6,9,18,0.9)"; c.fillRect(0, 0, W, H);
        months.forEach((m, i) => {
          const x = (i + 0.5) * (W / months.length);
          const on = i <= monthOn;
          c.fillStyle = on ? "#c9a227" : "#232842";
          rr(c, x - W * 0.038, H * 0.16, W * 0.076, H * 0.68, 10); c.fill();
          txt(c, m, x, H / 2, 25, on ? "#10131a" : "#5a6a8a");
        });
        txt(c, "2026", W * 0.985, H / 2, 25, "#8ae8ff", "right", 700);
      }} />
      {stage === 1 ? (
        <group>
          <Person p={[-2.5, 0, 1.5]} h={2.7} look={chenLook} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.3 }} />
          <Person p={[-4.3, 0, 1.7]} h={2.6} look={officerLook} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
          <Person p={[-0.7, 0, 1.7]} h={2.6} look={officerLook} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
          <group position={[4.8, 0, -1]}>
            <Box p={[0, 0.8, 0]} s={[4.6, 0.5, 1.1]} color="#cfd6e4" line={2} />
            <Box p={[1.9, 1.15, 0]} s={[1, 0.35, 0.9]} color="#8fa3cc" line={2} />
            <Box p={[-2.2, 1.3, 0]} s={[0.9, 0.5, 0.9]} color="#39424e" line={2} />
            <Sign p={[0, 2.4, 0]} s={[4, 0.7]} text="TO CHINA" bg="#101728" fg="#8ae8ff" size={56} />
          </group>
          {t >= at("s8b03") ? (
            <Board p={[8.9, 4.6, -1]} w={4.6} h={2.1} px={[800, 366]} draw={(c, W, H) => {
              c.fillStyle = "#101728"; c.fillRect(0, 0, W, H);
              txt(c, "CITIZENSHIP", W / 2, H * 0.26, 38, "#8ae8ff", "center", 700);
              txt(c, "REVOKED", W / 2, H * 0.6, 62, "#e5233a");
            }} />
          ) : null}
        </group>
      ) : null}
      {stage === 2 ? (
        <group>
          <Tower p={[-5.5, 0, -3]} h={4.6} w={3} color="#cfd6e4" sign="PRINCE BANK" />
          {(() => {
            const k = seg(t, at("s8b04"), at("s8b04") + 0.35, Easing.out(Easing.back(2.2)));
            return (
              <Board p={[-5.5, 2.2, 0.2]} w={5.4} h={2.2} px={[900, 366]} draw={(c, W, H) => {
                c.fillStyle = "rgba(13,18,32,0.95)"; c.fillRect(0, 0, W, H);
                c.save(); c.translate(W / 2, H / 2); c.scale(k, k); c.rotate(-0.03);
                c.strokeStyle = "#e5233a"; c.lineWidth = 10; c.strokeRect(-W * 0.44, -H * 0.32, W * 0.88, H * 0.64);
                txt(c, "LIQUIDATION", 0, -H * 0.1, 56, "#e5233a");
                txt(c, "ordered by the central bank", 0, H * 0.2, 29, "#f5f7fa", "center", 700);
                c.restore();
              }} />
            );
          })()}
          <Person p={[0.5, 0, 1.5]} h={2.6} look={bankerLook} f={f} pose={{ mood: "worry", arms: "shrug", lookX: 0.2 }} />
          <Sign p={[5.8, 3.4, -1]} s={[5.6, 0.8]} text="MAY 2026 — RAIDS: ≈100 DETAINED" bg="#101728" fg="#ffd36a" size={42} />
        </group>
      ) : null}
      {stage === 3 ? (
        <Board p={[0, 3.4, -1]} w={9.6} h={3.6} px={[1100, 414]} draw={(c, W, H) => {
          c.fillStyle = "#0d1526"; c.fillRect(0, 0, W, H);
          txt(c, "JUNE 2026 — WASHINGTON ACTS AGAIN", W / 2, H * 0.22, 40, "#8ae8ff", "center", 700);
          txt(c, "+9 DESIGNATIONS", W / 2, H * 0.55, 84, "#ffd36a");
          txt(c, "more names tied to the network are sanctioned", W / 2, H * 0.82, 32, "#f5f7fa", "center", 700);
        }} />
      ) : null}
      {stage === 4 || stage === 5 ? (
        <group>
          <Box p={[0, 0.5, -4.6]} s={[11, 1, 3.2]} color="#4a3421" line={3} />
          <Desk p={[0, 0, -3.3]} w={9} top="#6b4a2a" leg="#3d2b1a" />
          <Person p={[0, 1, -4.3]} h={2.6} look={judgeLook} f={f} pose={{ mood: "deadpan", arms: t >= at("s8b09") ? "point" : "down", lookX: 0 }} />
          <Sign p={[0, 4.7, -6.2]} s={[7.6, 0.9]} text="BROOKLYN — THE FORFEITURE CASE" bg="#101728" fg="#f5f7fa" size={48} />
          {[-4.6, -3.4, -2.2].map((x, i) => (
            <Person key={i} p={[x, 0, 1.6]} h={2.35} look={[victim2Look, victimLook, victim2Look][i]} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.3 }} />
          ))}
          <Sign p={[-3.4, 3.3, 1.2]} s={[4.4, 0.62]} text="9 CLAIMANTS" bg="#101728" fg="#8ae8ff" size={48} />
          {t >= at("s8b09") ? (() => {
            const k = seg(t, at("s8b09"), at("s8b09") + 0.32, Easing.out(Easing.back(2.2)));
            return (
              <Board p={[6.9, 4.4, -1]} w={5.8} h={2.5} px={[940, 404]} draw={(c, W, H) => {
                c.fillStyle = "#101728"; c.fillRect(0, 0, W, H);
                c.save(); c.translate(W / 2, H / 2); c.scale(k, k); c.rotate(-0.02);
                c.strokeStyle = "#e5233a"; c.lineWidth = 10; c.strokeRect(-W * 0.45, -H * 0.36, W * 0.9, H * 0.72);
                txt(c, "CLAIMS STRUCK", 0, -H * 0.14, 54, "#e5233a");
                txt(c, "no standing — losses untraceable to the wallets", 0, H * 0.18, 27, "#f5f7fa", "center", 700);
                c.restore();
              }} />
            );
          })() : null}
          {t >= at("s8b11") ? (
            <Sign p={[6.9, 1.5, 0.5]} s={[5.8, 0.75]} text="THEIR ROAD: REMISSION — IF THE US WINS" bg="#12351f" fg="#7be495" size={38} />
          ) : null}
        </group>
      ) : null}
      {stage === 6 ? (
        <group>
          {t < at("s8b14") ? (
            <Board p={[0, 3.6, -1]} w={10.4} h={3.9} px={[1150, 430]} draw={(c, W, H) => {
              c.fillStyle = "#0d1526"; c.fillRect(0, 0, W, H);
              txt(c, "OCTOBER 2026 — CAMBODIA FREEZES MORE", W / 2, H * 0.18, 38, "#8ae8ff", "center", 700);
              txt(c, "≈ $1 BILLION", W / 2, H * 0.47, 88, "#ffd36a");
              txt(c, "$300M+ in cash — ≈198 companies", W / 2, H * 0.74, 38, "#f5f7fa", "center", 700);
              txt(c, "provisionally frozen by Cambodian courts", W / 2, H * 0.9, 29, "#8ae8ff", "center", 700);
            }} />
          ) : (
            <Board p={[0, 3.6, -1]} w={10.4} h={3.9} px={[1150, 430]} draw={(c, W, H) => {
              c.fillStyle = "#0d1526"; c.fillRect(0, 0, W, H);
              txt(c, "STATUS — LATE NOVEMBER 2026", W / 2, H * 0.14, 38, "#8ae8ff", "center", 700);
              const rows: [string, string, string][] = [
                ["US INDICTMENT", "PENDING", "#ffd36a"],
                ["FORFEITURE OF 127,271 BTC", "UNDECIDED", "#ffd36a"],
                ["CONVICTION", "NONE", "#2fd46a"],
              ];
              rows.forEach((r, i) => {
                const y = H * (0.36 + i * 0.21);
                txt(c, r[0], W * 0.06, y, 36, "#f5f7fa", "left", 700);
                txt(c, r[1], W * 0.94, y, 40, r[2], "right");
              });
              txt(c, "Chen Zhi is in China, facing reported charges there", W / 2, H * 0.94, 28, "#8ae8ff", "center", 700);
            }} />
          )}
        </group>
      ) : null}
    </Stage>
  );
};

/* ================= SCENE C9 — LESSONS + OUTRO (S9) =================
   The red-flag checklist ticks in; then the stage empties to two figures
   at opposite ends of one long table — the investor and the trafficked
   operator — with a phone line between them that breaks. The wallets sit
   under a courthouse silhouette for the end card. */
const SceneLessons: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const s0 = SEC(9).start, s1 = SEC(9).end;
  const rows = [
    { at: "s9b03", label: "1. A stranger turns close friend — fast — then steers you to crypto" },
    { at: "s9b04", label: "2. Profits on screen, but a surprise “fee” blocks every withdrawal" },
    { at: "s9b05", label: "3. “Guaranteed” returns — real markets guarantee nothing" },
  ];
  const wide = t >= at("s9b06");
  return (
    <Stage bg="#0a0f1f">
      <Cam t={t} keys={[
        { t: s0, pos: [0, 3.4, 12.5], look: [0, 2.2, -2], fov: 56 },
        { t: at("s9b06"), pos: [0, 3, 13.5], look: [0, 1.6, -1], fov: 54 },
        { t: s1, pos: [0, 3.4, 12.5], look: [0, 2, -2], fov: 53 },
      ]} />
      <DimLights a={0.6} d={0.55} />
      <Stars p={[0, 10, -34]} s={[110, 30]} t={t} top="#03050d" bottom="#0a1226" />
      <Floor kind="tile" a="#141d33" b="#111829" w={44} d={30} unit={2.6} />
      {!wide ? (
        <Board p={[0, 3.2, 0.5]} w={11.8} h={5.2} px={[1280, 566]} draw={(c, W, H) => {
          c.fillStyle = "rgba(10,15,28,0.96)"; c.fillRect(0, 0, W, H);
          txt(c, "READING THE PATTERN — RED FLAGS", W / 2, H * 0.1, 44, "#ffd36a");
          rows.forEach((row, i) => {
            const y = H * (0.3 + i * 0.2);
            const on = t >= at(row.at);
            c.strokeStyle = on ? "#e5233a" : "#39424e"; c.lineWidth = 5;
            rr(c, W * 0.04, y - 28, 56, 56, 10); c.stroke();
            if (on) { c.strokeStyle = "#e5233a"; c.lineWidth = 11; c.beginPath(); c.moveTo(W * 0.04 + 11, y); c.lineTo(W * 0.04 + 25, y + 15); c.lineTo(W * 0.04 + 46, y - 17); c.stroke(); }
            txt(c, row.label, W * 0.085, y, 31, on ? "#f5f7fa" : "#5a6a8a", "left", 700);
          });
          txt(c, "the same pattern, whoever runs it", W / 2, H * 0.92, 32, "#8ae8ff", "center", 700);
        }} />
      ) : (
        <group>
          {/* one long table, two ends */}
          <Box p={[0, 0.45, 0.8]} s={[13.5, 0.28, 1.6]} color="#2a3049" line={2} />
          <Person p={[-6.2, 0, 1.6]} h={2.5} look={victimLook} f={f} pose={{ mood: "worry", arms: "box", lookX: 0.7 }} />
          <Person p={[6.2, 0, 1.6]} h={2.4} look={worker3Look} f={f} pose={{ mood: "deadpan", arms: "box", lookX: -0.7 }} />
          <Sign p={[-6.2, 3.4, 0.8]} s={[3.8, 0.66]} text="THE INVESTOR" bg="#101728" fg="#f5f7fa" size={52} />
          <Sign p={[6.2, 3.4, 0.8]} s={[4.4, 0.66]} text="THE OPERATOR" bg="#101728" fg="#ff9db0" size={52} />
          {(() => {
            const broken = t >= at("s9b09");
            const segsN = broken ? 3 : 6;
            return (
              <group>
                {Array.from({ length: segsN }, (_, i) => (
                  <Coin key={i} p={[-4.4 + i * 1.75, 1.15 + Math.sin(i * 1.1) * 0.14, 0.8]} s={0.55} />
                ))}
                {broken ? <Sign p={[2.8, 1.7, 0.8]} s={[2.6, 0.55]} text="— X —" bg="#101728" fg="#e5233a" size={52} /> : null}
              </group>
            );
          })()}
          {t >= at("s9b10") ? (
            <group>
              <group position={[0, 0, -4.5]} scale={[0.62, 0.62, 0.62]}>
                <WalletGrid lit={0.8} />
              </group>
              <Board p={[0, 5.6, -3]} w={9.8} h={2.4} px={[1100, 270]} draw={(c, W, H) => {
                c.fillStyle = "rgba(10,15,28,0.97)"; c.fillRect(0, 0, W, H);
                txt(c, "BEDAH KASUS", W / 2, H * 0.32, 72, "#ffd36a");
                txt(c, "The case continues — the courts will decide.", W / 2, H * 0.7, 36, "#f5f7fa", "center", 700);
              }} />
            </group>
          ) : null}
        </group>
      )}
    </Stage>
  );
};

/* ================= driver / captions / chips ================= */
const SCENES = [SceneHook, SceneTycoon, SceneCompounds, SceneScam, SceneLaundry, SceneMystery, SceneHammer, SceneFallout, SceneLessons];
const XF = 0.35;
const CaptionsID: React.FC = () => {
  const t = useT();
  const b = BEATS.find((x) => t >= x.start && t < x.end);
  if (!b) return null;
  const pop = 1 + 0.05 * Math.max(0, 1 - (t - b.start) * 6);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 34, display: "flex", justifyContent: "center", pointerEvents: "none" }}>
      <div style={{ transform: `scale(${pop})`, background: "rgba(5,7,13,0.88)", color: "#fff", fontFamily: "Inter, Arial", fontWeight: 800, fontSize: 27, lineHeight: 1.25, padding: "10px 22px", borderRadius: 14, maxWidth: "86%", textAlign: "center", boxShadow: "0 4px 18px rgba(0,0,0,0.5)" }}>
        {b.cap}
      </div>
    </div>
  );
};
const CHIPS: Record<number, string> = {
  1: "127,271 BITCOIN",
  2: "THE TYCOON",
  3: "THE COMPOUNDS",
  4: "THE SCAM — STEP BY STEP",
  5: "WASHING THE MONEY",
  6: "THE COINS THAT SLEPT",
  7: "14 OCTOBER 2025",
  8: "THE FALLOUT — 2026",
  9: "READING THE PATTERN",
};
const StageChip: React.FC = () => {
  const t = useT();
  const s = SECTIONS.find((x) => t >= x.start && t < x.end);
  if (!s) return null;
  return (
    <div style={{ position: "absolute", top: 22, left: 24, background: "#e5233a", color: "#fff", fontFamily: "Inter, Arial", fontWeight: 900, fontSize: 19, letterSpacing: 1.5, padding: "7px 14px", borderRadius: 8, boxShadow: "0 3px 10px rgba(0,0,0,0.45)" }}>
      {CHIPS[s.n]}
    </div>
  );
};
export const BedahCZFilm: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      {SECTIONS.map((s, i) => {
        const Scene = SCENES[i];
        const from = Math.round((s.start - (i > 0 ? XF : 0)) * FPS);
        const dur = Math.round((s.end - s.start + (i > 0 ? XF : 0) + (i < SECTIONS.length - 1 ? XF : 0)) * FPS);
        const fadeIn = i > 0 ? Math.min(1, Math.max(0, (t - (s.start - XF)) / XF)) : 1;
        const fadeOut = i < SECTIONS.length - 1 ? Math.min(1, Math.max(0, (s.end + XF - t) / XF)) : 1;
        return (
          <Sequence key={s.n} from={from} durationInFrames={dur}>
            <AbsoluteFill style={{ opacity: Math.min(fadeIn, fadeOut) }}>
              <Scene t={t} f={f} />
            </AbsoluteFill>
          </Sequence>
        );
      })}
      <CaptionsID />
      <StageChip />
    </AbsoluteFill>
  );
};
/** One render part: the full film, offset so this part's window starts at frame 0. */
const Part: React.FC<{ start: number }> = ({ start }) => (
  <AbsoluteFill>
    <Sequence from={-Math.round(start * FPS)}>
      <BedahCZFilm />
    </Sequence>
  </AbsoluteFill>
);
export const BedahCZP1: React.FC = () => <Part start={0} />;
export const BedahCZP2: React.FC = () => <Part start={PART2_START} />;
export const BedahCZP3: React.FC = () => <Part start={PART3_START} />;
export const BedahCZP4: React.FC = () => <Part start={PART4_START} />;
export const PART2_START = 164.61; // S4 start (film-times.json)
export const PART3_START = 311.282; // S6 start
export const PART4_START = 463.446; // S8 start
