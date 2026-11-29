// Bedah Kasus #4 — NovaTech & the $1,367,023,585 Judgment, LONG-FORM (animated style, refs 4+5).
// Style: TDN toon engine (Remotion + Three.js), 1280x720 design @30fps, scale 1.5 -> 1920x1080.
// Grammar: ref 4 — the MECHANISM is animated (coins travel through the system: deposits in,
// a trickle traded, founders' wallets, payouts from new money); ref 5 — CHARACTERS ACT OUT
// every step. Serious documentary tone; no jokes.
// Framing: CIVIL case decided by DEFAULT. The Petions never answered, appeared, or produced
// the accounting ordered, so liability was found without a contested trial and without any
// defence heard. The SEC case is also civil; its allegations are unproven in court. The
// film states this plainly (S7, S9) and frames conduct as the state's findings/allegations.
// Victims are generic figures only, never identified. No criminal conviction is claimed.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane, INK } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Desk, Sign, Clock, Calendar, ChartScreen, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, WallDoor, SideWall, Glow, Shaft, Plant, Lamp, Monitor, Chair, Rug, WindowCity } from "../style/props";
import { Cam, Stars, Globe } from "../style/extra";
import { BEATS, SECTIONS, DURATION } from "./bedahNTBeats";

export const FPS = 30;
export const TOTAL_FRAMES = Math.ceil(DURATION * FPS);
const WALK = 3.4;
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const fmtInt = (n: number) => { const s = String(Math.max(0, Math.round(n))); return s.replace(/\B(?=(\d{3})+(?!\d))/g, ","); };
const useT = () => useCurrentFrame() / FPS;
const SEC = (n: number) => SECTIONS[n - 1];
const at = (id: string) => BEATS.find((b) => b.id === id)!.start;

/* ---------------- cast ---------------- */
const cynthiaLook: Look = { skin: "#8a5a34", body: "#5e1420", outfit: "blazer", shirt: "#f5f0e6", hair: "bob", hairColor: "#0d0d14", shoe: "#101018" };
const eddyLook: Look = { skin: "#8a5a34", body: "#232a38", outfit: "suit", shirt: "#ffffff", tie: "#39424e", hair: "short", hairColor: "#0d0d14", shoe: "#101018" };
const investorLook: Look = { skin: "#caa27e", body: "#7a4a5e", outfit: "shirt", hair: "bob", hairColor: "#2a1a12", shoe: "#1b1b2a" };
const investor2Look: Look = { skin: "#e8b98d", body: "#38618c", outfit: "shirt", hair: "short", hairColor: "#0d0d14", shoe: "#1b1b2a" };
const promoterLook: Look = { skin: "#f0c8a0", body: "#2b3448", outfit: "suit", shirt: "#dfe8f5", tie: "#c9a227", hair: "short", hairColor: "#14100c", shoe: "#101018" };
const agentLook: Look = { skin: "#e8b98d", body: "#232a38", outfit: "suit", shirt: "#eef1f5", tie: "#7a1f1f", hair: "short", hairColor: "#3a3a3a", badge: "#ffd36a", shoe: "#101018" };
const agent2Look: Look = { skin: "#caa27e", body: "#1f3350", outfit: "suit", shirt: "#dfe8f5", tie: "#12233d", hair: "short", hairColor: "#0d0d14", badge: "#ffd36a", shoe: "#101018" };
const judgeLook: Look = { skin: "#f0c8a0", body: "#17171f", outfit: "blazer", shirt: "#f5f0e6", hair: "grey", hairColor: "#c9c9c9", shoe: "#101018" };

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

/* ================= SCENE N1 — HOOK (S1) =================
   Night vault: the great counter spins to $1,367,023,585; the judgment stamp
   slams; two empty chairs stand for the absent founders; the question lands:
   how little of the money was ever traded? */
const SceneHook: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const s0 = SEC(1).start, s1 = SEC(1).end;
  const total = Math.floor(lerp(0, 1367023585, seg(t, s0 + 0.3, at("s1b02"))));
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
        <WalletGrid lit={1} />
      </group>
      <Board p={[5.6, 4.6, -2.5]} w={8.2} h={3.9} px={[1024, 488]} draw={(c, W, H) => {
        c.fillStyle = "#0d1526"; c.fillRect(0, 0, W, H);
        if (t < at("s1b09")) {
          txt(c, "NEW YORK JUDGMENT", W / 2, H * 0.16, 36, "#8ae8ff", "center", 700);
          txt(c, "$" + fmtInt(total), W / 2, H * 0.44, 92, "#ffd36a");
          txt(c, t >= at("s1b04") ? "SIGNED 24 NOVEMBER 2026" : "COUNTING…", W / 2, H * 0.68, 40, "#f5f7fa");
          txt(c, "Justice Anar Rathod Patel — NY Supreme Court", W / 2, H * 0.86, 30, "#8ae8ff", "center", 700);
        } else {
          txt(c, "THE REAL QUESTION", W / 2, H * 0.2, 40, "#8ae8ff", "center", 700);
          txt(c, "HOW LITTLE", W / 2, H * 0.48, 84, "#ffd36a");
          txt(c, "WAS EVER TRADED?", W / 2, H * 0.72, 52, "#f5f7fa");
        }
      }} />
      {t >= at("s1b04") && t < at("s1b09") ? (() => {
        const k = seg(t, at("s1b04"), at("s1b04") + 0.35, Easing.out(Easing.back(2)));
        return (
          <Board p={[5.6, 1.15, 0.5]} w={7.6} h={1.7} px={[1024, 230]} draw={(c, W, H) => {
            c.fillStyle = "#101728"; c.fillRect(0, 0, W, H);
            c.save(); c.translate(W / 2, H / 2); c.scale(k, k); c.rotate(-0.02);
            c.strokeStyle = "#e5233a"; c.lineWidth = 9; c.strokeRect(-W * 0.46, -H * 0.36, W * 0.92, H * 0.72);
            txt(c, "$1.37 BILLION — JOINTLY LIABLE", 0, 0, 40, "#e5233a");
            c.restore();
          }} />
        );
      })() : null}
      {t >= at("s1b05") ? (
        <group>
          <Chair p={[-1.6, 0, 2.4]} rotY={Math.PI} color="#232842" />
          <Chair p={[1.6, 0, 2.4]} rotY={Math.PI} color="#232842" />
          <Sign p={[-1.6, 0.72, 3.5]} s={[3.0, 0.55]} text="CYNTHIA PETION" bg="#101728" fg="#5a6a8a" size={56} />
          <Sign p={[1.6, 0.72, 3.5]} s={[3.0, 0.55]} text="EDDY PETION" bg="#101728" fg="#5a6a8a" size={56} />
          <Sign p={[0, 5.9, 1.5]} s={[7.6, 0.8]} text="NOT IN THE COURTROOM — WHEREABOUTS UNKNOWN" bg="#5e1420" fg="#ffd36a" size={42} />
        </group>
      ) : null}
    </Stage>
  );
};

/* ================= SCENE N2 — THE FOUNDERS (S2) =================
   A prayer hall: Cynthia and Eddy centre stage, investors seated around
   them; the board walks the pitch — Reverend CEO, God's vision, the
   audience, the false licence claim. */
const SceneFounders: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const s0 = SEC(2).start, s1 = SEC(2).end;
  const panel =
    t < at("s2b03") ? 0 :
    t < at("s2b06") ? 1 :
    t < at("s2b09") ? 2 :
    t < at("s2b10") ? 3 : 4;
  return (
    <Stage bg="#1a2233">
      <Cam t={t} keys={[
        { t: s0, pos: [0, 4.4, 14.5], look: [0, 2, -1], fov: 56 },
        { t: s0 + 12, pos: [0.5, 3.8, 13], look: [0, 2.1, -1], fov: 53 },
        { t: s1, pos: [0, 3.8, 12.5], look: [0, 2, -1], fov: 51 },
      ]} />
      <Lights warm="#ffeecf" />
      <Floor kind="carpet" a="#2a2438" b="#231d31" w={46} d={32} unit={2.4} />
      <group position={[0, 0, -5]}>
        <Box p={[0, 2.2, 0]} s={[9, 4.4, 2.4]} color="#3a2f4a" line={3} />
        <Box p={[0, 5.1, 0]} s={[5, 1.4, 2]} color="#2c2338" line={2} />
        <Box p={[0, 6.4, 0]} s={[0.35, 1.4, 0.35]} color="#ffd36a" line={1} />
        <Box p={[0, 6.4, 0]} s={[1.2, 0.35, 0.35]} color="#ffd36a" line={1} />
        <Sign p={[0, 3.2, 1.25]} s={[5.6, 0.85]} text="PRAYER GROUP" bg="#101728" fg="#ffd36a" size={64} />
      </group>
      <Person p={[-1.4, 0, 1.6]} h={2.8} look={cynthiaLook} f={f} pose={{ mood: t < at("s2b10") ? "smile" : "deadpan", arms: "hold", lookX: 0.3 }} />
      <Person p={[1.2, 0, 1.6]} h={2.8} look={eddyLook} f={f} pose={{ mood: "smile", arms: "down", lookX: -0.3 }} />
      <Person p={[-5.2, 0, 2.2]} h={2.4} look={investorLook} f={f} pose={{ mood: "smile", arms: "down", lookX: 0.5 }} />
      <Person p={[-3.6, 0, 2.6]} h={2.4} look={investor2Look} f={f} pose={{ mood: "smile", arms: "down", lookX: 0.4 }} />
      <Person p={[4.6, 0, 2.2]} h={2.4} look={investor2Look} f={f} pose={{ mood: "smile", arms: "down", lookX: -0.5 }} />
      <Person p={[6.2, 0, 2.6]} h={2.4} look={investorLook} f={f} pose={{ mood: "smile", arms: "down", lookX: -0.4 }} />
      <Board p={[4.6, 5.0, -3]} w={6.2} h={3.4} px={[920, 474]} draw={(c, W, H) => {
        c.fillStyle = "#0d1526"; c.fillRect(0, 0, W, H);
        if (panel === 0) {
          txt(c, "CYNTHIA PETION", W / 2, H * 0.26, 64, "#ffd36a");
          txt(c, "“THE REVEREND CEO”", W / 2, H * 0.52, 48, "#f5f7fa");
          txt(c, "with husband Eddy Petion, Florida", W / 2, H * 0.78, 32, "#8ae8ff", "center", 700);
        } else if (panel === 1) {
          txt(c, "“GOD SENT ME A VISION”", W / 2, H * 0.3, 52, "#ffd36a");
          txt(c, "she told investors — while brushing her teeth", W / 2, H * 0.56, 32, "#f5f7fa", "center", 700);
          txt(c, "“Jesus was the best affiliate marketer”", W / 2, H * 0.8, 30, "#8ae8ff", "center", 700);
        } else if (panel === 2) {
          txt(c, "THE AUDIENCE", W / 2, H * 0.2, 38, "#8ae8ff", "center", 700);
          txt(c, "HAITIAN FAMILIES", W / 2, H * 0.48, 56, "#ffd36a");
          txt(c, "prayer groups • WhatsApp • Creole ads", W / 2, H * 0.74, 32, "#f5f7fa", "center", 700);
          txt(c, "faith first, questions later", W / 2, H * 0.9, 28, "#8ae8ff", "center", 700);
        } else if (panel === 3) {
          txt(c, "THE CLAIM", W / 2, H * 0.2, 38, "#8ae8ff", "center", 700);
          txt(c, "“REGISTERED HEDGE", W / 2, H * 0.46, 48, "#ffd36a");
          txt(c, "FUND BROKER”", W / 2, H * 0.66, 48, "#ffd36a");
          txt(c, "licensed to trade crypto in the US", W / 2, H * 0.86, 30, "#f5f7fa", "center", 700);
        } else {
          txt(c, "THE ATTORNEY GENERAL SAYS:", W / 2, H * 0.2, 36, "#ff9db0", "center", 700);
          txt(c, "BOTH CLAIMS", W / 2, H * 0.5, 76, "#e5233a");
          txt(c, "WERE FALSE", W / 2, H * 0.78, 76, "#e5233a");
        }
      }} />
      {panel === 2 ? <Globe p={[-10.4, 2.4, -1]} r={1.7} rotY={t * 0.15} /> : null}
    </Stage>
  );
};

/* ================= SCENE N3 — ACT ONE: AWS MINING (S3) =================
   A mining hall: rig racks hum, the promised returns flash on the board,
   then the COLLAPSED stamp lands and the court's own AWS orders appear. */
const SceneAWS: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const s0 = SEC(3).start, s1 = SEC(3).end;
  const collapsed = t >= at("s3b05");
  return (
    <Stage bg="#0d1424">
      <Cam t={t} keys={[
        { t: s0, pos: [0, 4.8, 15], look: [0, 2, -1.5], fov: 55 },
        { t: s0 + 14, pos: [0, 4.2, 13.5], look: [0, 2.1, -1.5], fov: 52 },
        { t: s1, pos: [-1, 3.8, 12.5], look: [-0.5, 2, -1.5], fov: 50 },
      ]} />
      <DimLights a={0.9} d={0.8} />
      <Stars p={[0, 10, -34]} s={[110, 30]} t={t} top="#04060f" bottom="#0b1428" />
      <Floor kind="tile" a="#141c31" b="#101728" w={46} d={34} unit={2.6} />
      {[0, 1, 2].map((r) => (
        <group key={r} position={[-8.6 + r * 0.4, 0, -4.5]}>
          {[0, 1, 2, 3].map((i) => (
            <Box key={i} p={[-1.6 + i * 1.1, 0.55 + r * 1.05, 0]} s={[0.95, 0.9, 0.8]} color={collapsed ? "#232c47" : "#1d2a4a"} line={2} />
          ))}
        </group>
      ))}
      <Sign p={[-6.8, 4.4, -4.5]} s={[4.6, 0.7]} text="AWS MINING" bg="#101728" fg="#8ae8ff" size={60} />
      <group position={[7.5, 0, -4]}>
        <Tower p={[0, 0, 0]} h={5.2} w={3} color="#8fa3cc" sign="NOVATECH" />
      </group>
      {t >= at("s3b09") ? (
        <Sign p={[0.4, 5.6, -2]} s={[6.2, 0.8]} text="2019 — THE SAME YEAR, NOVATECH IS BORN" bg="#101728" fg="#ffd36a" size={42} />
      ) : null}
      <Person p={[-1.5, 0, 1.8]} h={2.7} look={cynthiaLook} f={f} pose={{ mood: collapsed ? "deadpan" : "smile", arms: "hold", lookX: 0.3 }} />
      <Person p={[1.2, 0, 1.8]} h={2.7} look={eddyLook} f={f} pose={{ mood: collapsed ? "deadpan" : "smile", arms: "down", lookX: -0.3 }} />
      <Board p={[4.4, 4.8, -2]} w={6.4} h={3.6} px={[940, 500]} draw={(c, W, H) => {
        c.fillStyle = "#0d1526"; c.fillRect(0, 0, W, H);
        if (t < at("s3b03")) {
          txt(c, "ACT ONE — BEFORE NOVATECH", W / 2, H * 0.18, 34, "#8ae8ff", "center", 700);
          txt(c, "AWS MINING", W / 2, H * 0.46, 76, "#ffd36a");
          txt(c, "crypto mining contracts", W / 2, H * 0.72, 34, "#f5f7fa", "center", 700);
          txt(c, "promoted by the Petions", W / 2, H * 0.88, 30, "#8ae8ff", "center", 700);
        } else if (t < at("s3b05")) {
          txt(c, "THE PROMISE", W / 2, H * 0.18, 36, "#8ae8ff", "center", 700);
          txt(c, "15–20% A MONTH", W / 2, H * 0.46, 64, "#ffd36a");
          txt(c, "200% BACK IN 15 MONTHS", W / 2, H * 0.7, 48, "#ffd36a");
          txt(c, "machines the investors never saw", W / 2, H * 0.88, 29, "#f5f7fa", "center", 700);
        } else if (t < at("s3b06")) {
          txt(c, "COLLAPSED", W / 2, H * 0.42, 96, "#e5233a");
          txt(c, "2019", W / 2, H * 0.72, 64, "#f5f7fa");
        } else {
          txt(c, "THE COURT'S AWS ORDERS", W / 2, H * 0.16, 34, "#8ae8ff", "center", 700);
          txt(c, "AWS MINING — $1,455,666", W / 2, H * 0.4, 44, "#ffd36a");
          txt(c, "CYNTHIA PETION — $4,694,712", W / 2, H * 0.62, 42, "#ffd36a");
          txt(c, "for promoting the mining scheme", W / 2, H * 0.82, 30, "#f5f7fa", "center", 700);
        }
      }} />
      {collapsed && t < at("s3b06") ? (() => {
        const k = seg(t, at("s3b05"), at("s3b05") + 0.35, Easing.out(Easing.back(2.2)));
        return (
          <Board p={[-6.8, 2.2, 0.5]} w={5.4} h={2.0} px={[900, 330]} draw={(c, W, H) => {
            c.fillStyle = "rgba(13,18,32,0.95)"; c.fillRect(0, 0, W, H);
            c.save(); c.translate(W / 2, H / 2); c.scale(k, k); c.rotate(-0.03);
            c.strokeStyle = "#e5233a"; c.lineWidth = 10; c.strokeRect(-W * 0.44, -H * 0.32, W * 0.88, H * 0.64);
            txt(c, "COLLAPSED 2019", 0, 0, 56, "#e5233a");
            c.restore();
          }} />
        );
      })() : null}
    </Stage>
  );
};

/* ================= SCENE N4 — THE PITCH (S4) =================
   Ref 5 core: an investor at home watches her balance climb on a giant
   phone while a promoter works the same pitch from a desk; coins travel
   investor -> promoter's network as the downline grows. */
const ScenePitch: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const s0 = SEC(4).start, s1 = SEC(4).end;
  const step =
    t < at("s4b03") ? 0 :
    t < at("s4b06") ? 1 :
    t < at("s4b09") ? 2 :
    t < at("s4b11") ? 3 : 4;
  const chipLabels = ["1 THE PITCH", "2 2–4% A WEEK", "3 BRING A FRIEND", "4 TRUST BUILT"];
  const bal = Math.floor(lerp(1000, 86400, seg(t, at("s4b04"), at("s4b09"))));
  return (
    <Stage bg="#11182c">
      <Cam t={t} keys={[
        { t: s0, pos: [0, 3.4, 12.5], look: [0, 1.8, -1], fov: 57 },
        { t: s0 + 18, pos: [0.5, 3, 11], look: [0.3, 1.9, -1], fov: 54 },
        { t: s1, pos: [0, 3.2, 11.8], look: [0, 1.8, -1], fov: 56 },
      ]} />
      <Lights warm="#ffe9c4" />
      <Floor kind="carpet" a="#2a2438" b="#231d31" w={44} d={30} unit={2.4} />
      <group position={[-7.9, 0, 0.5]}>
        <Box p={[0, 0.35, 1.8]} s={[3.6, 0.7, 1.4]} color="#5e4630" line={2} />
        <Lamp p={[-1.9, 0, -0.6]} h={2.8} />
        <Person p={[0.2, 0, 1.2]} h={2.5} look={investorLook} f={f}
          pose={{ mood: step >= 3 ? "grin" : "smile", arms: "box", lookX: 0.4 }} />
        <Sign p={[0, 4.3, -0.8]} s={[3.4, 0.7]} text="THE INVESTOR" bg="#101728" fg="#f5f7fa" size={60} />
      </group>
      <group position={[7.9, 0, 0.5]}>
        <Desk p={[0, 0, 0.8]} w={3.6} top="#39424e" leg="#232842" />
        <Monitor p={[-0.8, 1.1, 0.6]} s={1.1} />
        <Person p={[0.3, 0, 1.5]} h={2.4} look={promoterLook} f={f} pose={{ mood: "smile", arms: "box", lookX: -0.4 }} />
        <Sign p={[0, 4.3, -0.8]} s={[4.2, 0.7]} text="THE PROMOTER" bg="#101728" fg="#ff9db0" size={50} />
      </group>
      <group position={[0, 0, -1.5]}>
        <Box p={[0, 2.9, 0]} s={[3.5, 5.8, 0.24]} color="#0b0e1a" line={3} />
        {step <= 1 ? (
          <Board p={[0, 2.9, 0.16]} w={3.1} h={5.3} px={[620, 1060]} draw={(c, W, H) => {
            c.fillStyle = "#101b30"; c.fillRect(0, 0, W, H);
            txt(c, "NOVATECH", W / 2, H * 0.08, 40, "#ffd36a");
            txt(c, "TRADING PACKAGE", W / 2, H * 0.16, 28, "#8ae8ff", "center", 700);
            txt(c, "2–4%", W / 2, H * 0.38, 120, "#2fd46a");
            txt(c, "EVERY WEEK", W / 2, H * 0.52, 44, "#f5f7fa");
            txt(c, "NEVER A LOSING WEEK", W / 2, H * 0.64, 32, "#8ae8ff", "center", 700);
            txt(c, "“in profit from day one”", W / 2, H * 0.78, 30, "#f5f7fa", "center", 700);
            txt(c, "— Cynthia Petion, per the SEC", W / 2, H * 0.86, 24, "#5a6a8a", "center", 700);
          }} />
        ) : (
          <group>
            <ChartScreen p={[0, 3.6, 0.16]} s={[3.1, 3.4]} prog={seg(t, at("s4b04"), at("s4b09"))} up label="BALANCE — ALWAYS UP" />
            <Board p={[0, 1.15, 0.16]} w={3.1} h={1.3} px={[620, 260]} draw={(c, W, H) => {
              c.fillStyle = "#0d1526"; c.fillRect(0, 0, W, H);
              txt(c, "BALANCE", W / 2, H * 0.26, 30, "#8ae8ff", "center", 700);
              txt(c, "$" + fmtInt(bal), W / 2, H * 0.66, 62, "#2fd46a");
            }} />
          </group>
        )}
      </group>
      {step >= 2 ? [0, 1, 2, 3].map((i) => {
        const lt = ((t - at("s4b06")) * 0.26 + i / 4) % 1;
        return <Coin key={i} p={arcPos([-7.6, 1.6, 1.6], [8.2, 1.8, 0.9], 2.2, lt)} s={1.15} />;
      }) : null}
      <Board p={[0, 6.6, -3]} w={12.6} h={1.0} px={[1600, 124]} draw={(c, W, H) => {
        c.fillStyle = "rgba(6,9,18,0.85)"; c.fillRect(0, 0, W, H);
        chipLabels.forEach((label, i) => {
          const x = (i + 0.5) * (W / 4);
          const on = step >= i + 1;
          c.fillStyle = on ? "#c9a227" : "#232842";
          rr(c, x - W * 0.115, H * 0.14, W * 0.23, H * 0.72, 14); c.fill();
          txt(c, label, x, H / 2, 29, on ? "#10131a" : "#5a6a8a");
        });
      }} />
      {t >= at("s4b11") ? (
        <Board p={[0, 5.4, -3]} w={7.2} h={1.5} px={[1000, 210]} draw={(c, W, H) => {
          c.fillStyle = "#0d1526"; c.fillRect(0, 0, W, H);
          txt(c, "200,000+ INVESTORS — SEC COUNT", W / 2, H * 0.32, 38, "#ffd36a");
          txt(c, "$650,000,000+ RAISED — SEC", W / 2, H * 0.7, 38, "#f5f7fa");
        }} />
      ) : null}
      <Sign p={[-4.4, 5.6, -3]} s={[4.6, 0.78]} text="THE PITCH — per the regulators" bg="#5e1420" fg="#ffd36a" size={38} />
    </Stage>
  );
};

/* ================= SCENE N5 — THE MACHINE (S5) =================
   Ref 4 core: a river of coins pours into the CoinPayments wallet; a thin
   trickle reaches the broker and is lost; a fat stream flows to the
   founders' wallets; the rest cycles back as "profits" to earlier investors. */
const SceneMachine: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const s0 = SEC(5).start, s1 = SEC(5).end;
  const inOn = t >= at("s5b04");
  const outOn = t >= at("s5b07");
  const foundersOn = t >= at("s5b10");
  return (
    <Stage bg="#0a1020">
      <Cam t={t} keys={[
        { t: s0, pos: [0, 4.6, 14.5], look: [0, 1.8, -1], fov: 58 },
        { t: s0 + 16, pos: [1, 3.8, 13], look: [0.5, 1.9, -1], fov: 55 },
        { t: s1, pos: [0, 4.2, 13.7], look: [0, 1.8, -1], fov: 57 },
      ]} />
      <DimLights a={1.0} d={1.0} />
      <Floor kind="tile" a="#121b31" b="#0e1626" w={46} d={32} unit={2.6} />
      <Person p={[-10.6, 0, 1]} h={2.2} look={investorLook} f={f} pose={{ mood: "smile", arms: "down", lookX: 0.4 }} />
      <Person p={[-9.0, 0, 1.4]} h={2.2} look={investor2Look} f={f} pose={{ mood: "smile", arms: "down", lookX: 0.4 }} />
      <Person p={[-7.4, 0, 1]} h={2.2} look={investorLook} f={f} pose={{ mood: "smile", arms: "down", lookX: 0.4 }} />
      <Sign p={[-9.0, 3.6, 1]} s={[4.4, 0.7]} text="INVESTORS" bg="#101728" fg="#f5f7fa" size={56} />
      <group position={[-8.8, 0, 0.5]}>
        {[[0, 0.35, 0], [0.5, 0.35, 0.3], [-0.45, 0.35, 0.25], [0.15, 0.85, 0.1], [-0.2, 0.85, 0.3]].map((p, i) => (
          <Coin key={i} p={p as V3} s={1.5} />
        ))}
      </group>
      <group position={[-1.5, 0, -2.5]}>
        <WalletBox p={[0, 0, 0]} lit={1} s={2.2} />
        <Sign p={[0, 3.6, 0]} s={[5.2, 0.75]} text="COINPAYMENTS WALLET" bg="#101728" fg="#8ae8ff" size={52} />
        <Sign p={[0, 4.55, 0]} s={[5.6, 0.66]} text="only Cynthia Petion could move it" bg="#101728" fg="#ff9db0" size={40} />
      </group>
      <group position={[6.4, 0, -4.5]}>
        <Box p={[0, 1.1, 0]} s={[3, 2.2, 2]} color="#2c3a5c" line={3} />
        <Sign p={[0, 1.4, 1.05]} s={[2.7, 0.62]} text="B2BROKER" bg="#101728" fg="#f5f7fa" size={56} />
        <Sign p={[0, 2.9, 0]} s={[4.4, 0.66]} text="THE TRADING DESK" bg="#101728" fg="#8ae8ff" size={46} />
      </group>
      <group position={[9.6, 0, 0.8]}>
        <WalletBox p={[-0.9, 0, 0]} lit={foundersOn ? 1 : 0.25} s={1.3} />
        <WalletBox p={[0.9, 0, 0]} lit={foundersOn ? 1 : 0.25} s={1.3} />
        <Sign p={[0, 2.6, 0]} s={[4.6, 0.7]} text="FOUNDERS' WALLETS" bg="#5e1420" fg="#ffd36a" size={48} />
        <Sign p={[0, 3.5, 0]} s={[4.2, 0.66]} text="≥ $134.5 MILLION" bg="#101728" fg="#ffd36a" size={48} />
      </group>
      {inOn ? [0, 1, 2, 3, 4, 5].map((i) => {
        const lt = ((t - at("s5b04")) * 0.5 + i / 6) % 1;
        return <Coin key={"in" + i} p={arcPos([-9.2, 1.2, 0.5], [-1.5, 1.8, -2.2], 1.6, lt)} s={0.9} />;
      }) : null}
      {outOn ? [0, 1].map((i) => {
        const lt = ((t - at("s5b07")) * 0.35 + i / 2) % 1;
        return <Coin key={"tr" + i} p={arcPos([-0.5, 1.8, -2.2], [6.4, 1.8, -4.2], 1.4, lt)} s={0.7} />;
      }) : null}
      {foundersOn ? [0, 1, 2].map((i) => {
        const lt = ((t - at("s5b10")) * 0.4 + i / 3) % 1;
        return <Coin key={"fo" + i} p={arcPos([-0.5, 1.8, -2.2], [9.4, 1.6, 0.8], 1.8, lt)} s={0.95} />;
      }) : null}
      {t >= at("s5b12") ? [0, 1].map((i) => {
        const lt = ((t - at("s5b12")) * 0.3 + i / 2) % 1;
        return <Coin key={"cy" + i} p={arcPos([-0.5, 1.8, -2.2], [-8.6, 1.8, 1], 2.0, lt)} s={0.8} />;
      }) : null}
      <Board p={[-6.4, 5.4, -3]} w={6.6} h={3.2} px={[940, 460]} draw={(c, W, H) => {
        c.fillStyle = "#0d1526"; c.fillRect(0, 0, W, H);
        if (t < at("s5b07")) {
          txt(c, "IN — AUG 2019 → MAY 2023", W / 2, H * 0.18, 32, "#8ae8ff", "center", 700);
          txt(c, "$1.16 BILLION", W / 2, H * 0.48, 72, "#ffd36a");
          txt(c, "$1,160,544,294 deposited", W / 2, H * 0.74, 34, "#f5f7fa", "center", 700);
          txt(c, "in crypto, via CoinPayments", W / 2, H * 0.9, 28, "#8ae8ff", "center", 700);
        } else if (t < at("s5b10")) {
          txt(c, "TRADED — THE TRICKLE", W / 2, H * 0.18, 34, "#8ae8ff", "center", 700);
          txt(c, "$26 MILLION", W / 2, H * 0.44, 76, "#f5f7fa");
          txt(c, "2.2% of deposits — $18.2M lost", W / 2, H * 0.7, 36, "#ff5040", "center", 700);
          txt(c, "the rest never touched a market", W / 2, H * 0.88, 30, "#f5f7fa", "center", 700);
        } else {
          txt(c, "THE STATE'S ONE SENTENCE", W / 2, H * 0.16, 30, "#8ae8ff", "center", 700);
          txt(c, "EVERY PAYOUT CAME", W / 2, H * 0.4, 52, "#ffd36a");
          txt(c, "FROM NEW INVESTORS", W / 2, H * 0.6, 52, "#ffd36a");
          txt(c, "no trading profit funded anything", W / 2, H * 0.82, 30, "#f5f7fa", "center", 700);
        }
      }} />
      <Sign p={[-8.2, 6.6, -3]} s={[4.8, 0.78]} text="THE MACHINE — per the court filing" bg="#5e1420" fg="#ffd36a" size={42} />
    </Stage>
  );
};

/* ================= SCENE N6 — THE COLLAPSE (S6) =================
   A frozen phone, a collapsed platform, Ontario's ruling, and a small
   plane that leaves for Panama a year before the fall. */
const SceneCollapse: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const s0 = SEC(6).start, s1 = SEC(6).end;
  const frozen = t >= at("s6b02");
  const collapsed = t >= at("s6b04");
  return (
    <Stage bg="#080d1c">
      <Cam t={t} keys={[
        { t: s0, pos: [0, 4.4, 14], look: [0, 2, -1.5], fov: 55 },
        { t: s0 + 14, pos: [0, 3.8, 12.5], look: [0, 2.1, -1.5], fov: 52 },
        { t: s1, pos: [-1, 3.4, 12], look: [-0.5, 2, -1.5], fov: 50 },
      ]} />
      <DimLights a={0.55} d={0.5} />
      <Stars p={[0, 10, -34]} s={[110, 30]} t={t} top="#03050d" bottom="#0a1226" />
      <Floor kind="tile" a="#10182c" b="#0c1322" w={46} d={34} unit={2.6} />
      <Calendar p={[-10.6, 2.6, -2]} month="FEB" day="23" s={2} />
      <group position={[0, 0, -1.5]}>
        <Box p={[0, 2.9, 0]} s={[3.5, 5.8, 0.24]} color={collapsed ? "#160b10" : "#0b0e1a"} line={3} />
        <Board p={[0, 2.9, 0.16]} w={3.1} h={5.3} px={[620, 1060]} draw={(c, W, H) => {
          c.fillStyle = collapsed ? "#160b10" : "#101b30"; c.fillRect(0, 0, W, H);
          txt(c, "NOVATECH", W / 2, H * 0.1, 40, "#ffd36a");
          if (!frozen) {
            txt(c, "WITHDRAWAL", W / 2, H * 0.3, 36, "#f5f7fa", "center", 700);
            txt(c, "ANY TIME", W / 2, H * 0.44, 56, "#2fd46a");
            txt(c, "— as promised —", W / 2, H * 0.6, 30, "#8ae8ff", "center", 700);
          } else if (!collapsed) {
            c.save(); c.translate(W / 2, H * 0.42); c.rotate(-0.04);
            c.strokeStyle = "#8ae8ff"; c.lineWidth = 9; c.strokeRect(-W * 0.4, -H * 0.08, W * 0.8, H * 0.16);
            txt(c, "FROZEN", 0, -H * 0.01, 54, "#8ae8ff");
            c.restore();
            txt(c, "“temporary” — the company said", W / 2, H * 0.62, 30, "#f5f7fa", "center", 700);
            txt(c, "it was not", W / 2, H * 0.72, 34, "#ff9db0", "center", 700);
          } else {
            txt(c, "WITHDRAWAL", W / 2, H * 0.24, 36, "#f5f7fa", "center", 700);
            c.save(); c.translate(W / 2, H * 0.46); c.rotate(-0.04);
            c.strokeStyle = "#e5233a"; c.lineWidth = 10; c.strokeRect(-W * 0.42, -H * 0.09, W * 0.84, H * 0.18);
            txt(c, "BLOCKED", 0, -H * 0.01, 54, "#e5233a");
            c.restore();
            txt(c, "MAY 2023 — COLLAPSED", W / 2, H * 0.68, 36, "#ff5040");
            txt(c, "tens of thousands locked out", W / 2, H * 0.8, 30, "#f5f7fa", "center", 700);
          }
        }} />
      </group>
      <Person p={[-5.6, 0, 1.6]} h={2.5} look={investorLook} f={f} pose={{ mood: collapsed ? "shock" : "worry", arms: collapsed ? "shrug" : "down", nerv: collapsed ? 0.7 : 0.2, lookX: 0.4 }} />
      <Person p={[-3.4, 0, 1.9]} h={2.5} look={investor2Look} f={f} pose={{ mood: collapsed ? "shock" : "worry", arms: "down", nerv: collapsed ? 0.6 : 0.2, lookX: 0.3 }} />
      {t >= at("s6b06") ? (
        <Board p={[8.6, 4.8, -2]} w={5.6} h={3.2} px={[860, 490]} draw={(c, W, H) => {
          c.fillStyle = "#0d1526"; c.fillRect(0, 0, W, H);
          txt(c, "ONTARIO — JULY 2024", W / 2, H * 0.18, 32, "#8ae8ff", "center", 700);
          txt(c, "SECURITIES LAW", W / 2, H * 0.42, 52, "#ffd36a");
          txt(c, "BROKEN", W / 2, H * 0.62, 52, "#e5233a");
          txt(c, "cease-trade order extended Mar 2023", W / 2, H * 0.84, 28, "#f5f7fa", "center", 700);
        }} />
      ) : null}
      {t >= at("s6b09") ? (
        <group position={[7.6, 0, 1.2]}>
          <Box p={[0, 0.8, 0]} s={[4.2, 0.5, 1.1]} color="#cfd6e4" line={2} />
          <Box p={[1.7, 1.15, 0]} s={[1, 0.35, 0.9]} color="#8fa3cc" line={2} />
          <Box p={[-2.0, 1.3, 0]} s={[0.9, 0.5, 0.9]} color="#39424e" line={2} />
          <Sign p={[0, 2.4, 0]} s={[4.4, 0.7]} text="TO PANAMA — JUNE 2022" bg="#101728" fg="#8ae8ff" size={50} />
        </group>
      ) : null}
      {t >= at("s6b12") ? (
        <Sign p={[0, 6.6, -3]} s={[7.2, 0.85]} text="TODAY: WHEREABOUTS UNKNOWN" bg="#5e1420" fg="#ffd36a" size={46} />
      ) : null}
    </Stage>
  );
};

/* ================= SCENE N7 — THE LAW CLOSES IN (S7) =================
   A New York courthouse. Four blows land as stamps: SUED, SEC CHARGES,
   DEFAULT JUDGMENT, BANNED — and the defence table stands empty. */
const SceneLaw: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const s0 = SEC(7).start, s1 = SEC(7).end;
  const stamp = (bid: string, label: string, sub: string, p: V3, w: number) => {
    if (t < at(bid)) return null;
    const k = seg(t, at(bid), at(bid) + 0.32, Easing.out(Easing.back(2.2)));
    return (
      <Board p={p} w={w} h={w * 0.42} px={[900, 378]} draw={(c, W, H) => {
        c.fillStyle = "#101728"; c.fillRect(0, 0, W, H);
        c.save(); c.translate(W / 2, H / 2); c.scale(k, k); c.rotate(-0.02);
        c.strokeStyle = "#e5233a"; c.lineWidth = 10; c.strokeRect(-W * 0.45, -H * 0.34, W * 0.9, H * 0.68);
        txt(c, label, 0, -H * 0.13, 48, "#e5233a");
        txt(c, sub, 0, H * 0.2, 28, "#f5f7fa", "center", 700);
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
      <group position={[0, 0, -5.5]}>
        <Box p={[0, 0.3, 0]} s={[11, 0.6, 3]} color="#39424e" line={2} />
        {[-4.4, -2.2, 0, 2.2, 4.4].map((cx, i) => (
          <Cyl key={i} p={[cx, 2.4, 0.8]} rt={0.3} rb={0.3} h={3.6} color="#cfd6e4" line={2} />
        ))}
        <Box p={[0, 4.5, 0]} s={[11.4, 0.6, 3]} color="#7a4a2a" line={2} />
        <Box p={[0, 5.15, 0]} s={[7, 0.7, 2.4]} color="#7a4a2a" line={2} />
        <Sign p={[0, 6.15, 0]} s={[9.6, 0.9]} text="SUPREME COURT — NEW YORK COUNTY" bg="#101728" fg="#f5f7fa" size={48} />
      </group>
      <Calendar p={[-10.8, 2.4, -2]} month="JUN" day="6" s={2} />
      {stamp("s7b02", "SUED", "6 June 2024 — Martin Act + pyramid schemes", [-6.9, 5.6, -1], 5.6)}
      {stamp("s7b06", "SEC CHARGES", "12 Aug 2024 — $650M fraud, S.D. Florida", [6.9, 5.6, -1], 5.6)}
      {stamp("s7b13", "DEFAULT JUDGMENT", "4 Aug 2025 — no answer, no appearance", [-6.9, 3.4, -1], 5.6)}
      {stamp("s7b15", "BANNED", "from securities, commodities & crypto", [6.9, 3.4, -1], 5.6)}
      {t >= at("s7b11") ? (
        <group>
          <Desk p={[0, 0, 1.8]} w={7} top="#6b4a2a" leg="#3d2b1a" />
          <Chair p={[-2.2, 0, 2.8]} rotY={Math.PI} color="#232842" />
          <Chair p={[2.2, 0, 2.8]} rotY={Math.PI} color="#232842" />
          <Sign p={[-2.2, 0.72, 3.9]} s={[2.7, 0.55]} text="CYNTHIA" bg="#101728" fg="#5a6a8a" size={60} />
          <Sign p={[2.2, 0.72, 3.9]} s={[2.7, 0.55]} text="EDDY" bg="#101728" fg="#5a6a8a" size={60} />
          <Sign p={[0, 5.9, 1.5]} s={[6.6, 0.8]} text="THE DEFENCE TABLE — EMPTY" bg="#101728" fg="#ff9db0" size={44} />
        </group>
      ) : null}
      {t >= at("s7b10") ? (
        <Sign p={[0, 1.4, 3.2]} s={[8.4, 0.75]} text="SEC CASE: CIVIL — ALLEGATIONS NOT PROVEN IN COURT" bg="#12351f" fg="#7be495" size={38} />
      ) : null}
    </Stage>
  );
};

/* ================= SCENE N8 — THE JUDGMENT (S8) =================
   The arithmetic, line by line, on the big board; the judge; the
   promoters' $5.98M beside the $1.37B; the attorney general's words. */
const SceneJudgment: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const s0 = SEC(8).start, s1 = SEC(8).end;
  return (
    <Stage bg="#0d1526">
      <Cam t={t} keys={[
        { t: s0, pos: [0, 3.8, 13], look: [0, 2, -1.5], fov: 56 },
        { t: s0 + 16, pos: [-0.5, 3.2, 11.5], look: [0, 2.1, -1.5], fov: 53 },
        { t: s1, pos: [0, 3.4, 12], look: [0, 2, -1.5], fov: 55 },
      ]} />
      <Lights warm="#dfe8f5" />
      <Floor kind="tile" a="#1d2942" b="#182238" w={44} d={30} unit={2.6} />
      <group position={[0, 0, -4.6]}>
        <Box p={[0, 0.5, 0]} s={[11, 1, 3.2]} color="#4a3421" line={3} />
        <Desk p={[0, 0, 1.3]} w={9} top="#6b4a2a" leg="#3d2b1a" />
        <Person p={[0, 1, 0.3]} h={2.6} look={judgeLook} f={f} pose={{ mood: "deadpan", arms: t >= at("s8b07") ? "point" : "down", lookX: 0 }} />
        <Sign p={[0, 4.9, -1.6]} s={[7.6, 0.9]} text="JUSTICE ANAR RATHOD PATEL" bg="#101728" fg="#f5f7fa" size={48} />
      </group>
      <Person p={[-4.6, 0, 2.2]} h={2.6} look={agentLook} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.3 }} />
      <Person p={[4.6, 0, 2.2]} h={2.6} look={agent2Look} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.3 }} />
      <Board p={[0, 6.4, -3]} w={13} h={1.1} px={[1660, 140]} draw={(c, W, H) => {
        c.fillStyle = "rgba(6,9,18,0.9)"; c.fillRect(0, 0, W, H);
        txt(c, "THE ARITHMETIC — STRAIGHT FROM THE COURT FILING", W / 2, H / 2, 34, "#8ae8ff", "center", 700);
      }} />
      {t >= at("s8b08") ? (
        <Board p={[0, 3.4, -1]} w={10.6} h={4.2} px={[1150, 460]} draw={(c, W, H) => {
          c.fillStyle = "#0d1526"; c.fillRect(0, 0, W, H);
          const rows: [string, string, number][] = [
            ["DEPOSITS IN — COINPAYMENTS", "$1,160,544,294", 0.2],
            ["MINUS — SENT TO A BROKER", "− $25,994,603", 0.4],
            ["DISGORGEMENT", "$1,134,549,691", 0.58],
            ["+ INTEREST AT 9% / YEAR", "+ $232,473,894", 0.74],
          ];
          rows.forEach((r, i) => {
            if (t < at(["s8b09", "s8b10", "s8b11", "s8b12"][i])) return;
            txt(c, r[0], W * 0.05, H * r[2], 30, "#8ae8ff", "left", 700);
            txt(c, r[1], W * 0.95, H * r[2], 34, "#f5f7fa", "right");
          });
          if (t >= at("s8b13")) {
            c.strokeStyle = "#c9a227"; c.lineWidth = 4;
            c.beginPath(); c.moveTo(W * 0.05, H * 0.86); c.lineTo(W * 0.95, H * 0.86); c.stroke();
            txt(c, "TOTAL  $1,367,023,585", W / 2, H * 0.94, 44, "#ffd36a");
          }
        }} />
      ) : null}
      {t >= at("s8b03") && t < at("s8b08") ? (
        <Board p={[0, 3.4, -1]} w={10.0} h={3.8} px={[1100, 420]} draw={(c, W, H) => {
          c.fillStyle = "#0d1526"; c.fillRect(0, 0, W, H);
          txt(c, "22 OCTOBER 2026 — FOUR PROMOTERS SETTLE", W / 2, H * 0.16, 36, "#8ae8ff", "center", 700);
          txt(c, "ZIZI $2.9M  •  CICERON $2.05M", W / 2, H * 0.4, 40, "#ffd36a");
          txt(c, "CORBETT $750K  •  ROY $275,861", W / 2, H * 0.6, 40, "#ffd36a");
          txt(c, "TOTAL — NEARLY $6 MILLION", W / 2, H * 0.82, 40, "#f5f7fa");
        }} />
      ) : null}
      {t >= at("s8b15") ? (
        <Board p={[0, 1.6, 1.2]} w={11} h={1.9} px={[1300, 224]} draw={(c, W, H) => {
          c.fillStyle = "#14213d"; c.fillRect(0, 0, W, H);
          c.strokeStyle = "#ffd36a"; c.lineWidth = 5; c.strokeRect(8, 8, W - 16, H - 16);
          txt(c, "“HISTORIC” — ATTORNEY GENERAL LETITIA JAMES, 25 NOV 2026", W / 2, H * 0.3, 34, "#8ae8ff", "center", 700);
          txt(c, "“some semblance of justice for the New Yorkers targeted”", W / 2, H * 0.66, 36, "#f5f7fa", "center", 700);
        }} />
      ) : null}
    </Stage>
  );
};

/* ================= SCENE N9 — LESSONS + OUTRO (S9) =================
   The recovery gap, then the four red flags tick in, then the closing
   status board: judgment on paper, victims still waiting. */
const SceneLessons: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const s0 = SEC(9).start, s1 = SEC(9).end;
  const flags = [
    { at: "s9b10", label: "1. Returns that never lose — nothing is guaranteed" },
    { at: "s9b11", label: "2. A pitch to your faith, community, language — first" },
    { at: "s9b12", label: "3. Bonuses for bringing friends — the product is you" },
    { at: "s9b13", label: "4. Profits shown — frozen the day you try to leave" },
  ];
  return (
    <Stage bg="#0b1220">
      <Cam t={t} keys={[
        { t: s0, pos: [0, 4.2, 13.5], look: [0, 2, -1], fov: 55 },
        { t: s0 + 16, pos: [0, 3.8, 12.5], look: [0, 2.1, -1], fov: 52 },
        { t: s1, pos: [0, 3.6, 12], look: [0, 2, -1], fov: 50 },
      ]} />
      <DimLights a={0.8} d={0.8} />
      <Floor kind="tile" a="#141c31" b="#101728" w={46} d={32} unit={2.6} />
      {t < at("s9b09") ? (
        <Board p={[0, 3.6, -1]} w={10.6} h={4.0} px={[1150, 430]} draw={(c, W, H) => {
          c.fillStyle = "#0d1526"; c.fillRect(0, 0, W, H);
          txt(c, "THE GAP THE HEADLINE HIDES", W / 2, H * 0.14, 36, "#8ae8ff", "center", 700);
          txt(c, "JUDGMENT  $1,367,023,585", W / 2, H * 0.36, 44, "#ffd36a");
          txt(c, "SECURED FROM PROMOTERS  ≈ $6,000,000", W / 2, H * 0.56, 36, "#f5f7fa");
          txt(c, "LESS THAN 0.5% OF THE JUDGMENT", W / 2, H * 0.72, 36, "#ff5040");
          txt(c, "recovered from the founders: nothing announced", W / 2, H * 0.88, 30, "#8ae8ff", "center", 700);
        }} />
      ) : (
        <group>
          <Board p={[0, 3.8, -1]} w={11.4} h={4.4} px={[1250, 480]} draw={(c, W, H) => {
            c.fillStyle = "#0d1526"; c.fillRect(0, 0, W, H);
            txt(c, "READ THE PATTERN", W / 2, H * 0.12, 38, "#8ae8ff", "center", 700);
            flags.forEach((fl, i) => {
              if (t < at(fl.at)) return;
              const y = H * (0.3 + i * 0.17);
              txt(c, "✓", W * 0.05, y, 40, "#2fd46a", "left");
              txt(c, fl.label, W * 0.11, y, 32, "#f5f7fa", "left", 700);
            });
          }} />
          {t >= at("s9b14") ? (
            <Board p={[0, 6.6, -2]} w={9.6} h={1.2} px={[1150, 144]} draw={(c, W, H) => {
              c.fillStyle = "#14213d"; c.fillRect(0, 0, W, H);
              txt(c, "$1.37 BILLION ON PAPER — THE VICTIMS ARE STILL WAITING", W / 2, H / 2, 34, "#ffd36a");
            }} />
          ) : null}
        </group>
      )}
      {t >= at("s9b07") && t < at("s9b09") ? (
        <group>
          <Person p={[-3.4, 0, 1.8]} h={2.5} look={investorLook} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.3 }} />
          <Person p={[3.4, 0, 1.8]} h={2.5} look={investor2Look} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.3 }} />
          <Sign p={[0, 6.4, -2]} s={[7.4, 0.8]} text="WON BY DEFAULT — NO DEFENCE WAS EVER HEARD" bg="#101728" fg="#ff9db0" size={42} />
        </group>
      ) : null}
      {t >= at("s9b15") ? (
        <Board p={[0, 3.6, -1]} w={8.6} h={3.4} px={[1000, 400]} draw={(c, W, H) => {
          c.fillStyle = "#0d1526"; c.fillRect(0, 0, W, H);
          txt(c, "BEDAH KASUS", W / 2, H * 0.32, 72, "#ffd36a");
          txt(c, "Next time, we take apart another machine.", W / 2, H * 0.62, 34, "#f5f7fa", "center", 700);
          txt(c, "The Daily Toon News", W / 2, H * 0.82, 30, "#8ae8ff", "center", 700);
        }} />
      ) : null}
    </Stage>
  );
};


/* ================= driver / captions / chips ================= */
const SCENES = [SceneHook, SceneFounders, SceneAWS, ScenePitch, SceneMachine, SceneCollapse, SceneLaw, SceneJudgment, SceneLessons];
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
  1: "$1,367,023,585",
  2: "THE FOUNDERS",
  3: "ACT ONE — AWS MINING",
  4: "THE PITCH",
  5: "THE MACHINE",
  6: "THE COLLAPSE",
  7: "THE LAW CLOSES IN",
  8: "THE JUDGMENT",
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
export const BedahNTFilm: React.FC = () => {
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
      <BedahNTFilm />
    </Sequence>
  </AbsoluteFill>
);
export const BedahNTP1: React.FC = () => <Part start={0} />;
export const BedahNTP2: React.FC = () => <Part start={PART2_START} />;
export const BedahNTP3: React.FC = () => <Part start={PART3_START} />;
export const BedahNTP4: React.FC = () => <Part start={PART4_START} />;
export const PART2_START = 145.222; // S4 start (film-times.json)
export const PART3_START = 285.47; // S6 start
export const PART4_START = 418.514; // S8 start
