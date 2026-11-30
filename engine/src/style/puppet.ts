// 2D stick-figure puppet v4 — upgraded visual polish
// Thicker ink, stronger volume shading, better eyes, richer secondary motion, premium readability.
export type Look = {
  skin: string; body: string; outfit?: "suit" | "leather" | "blazer" | "hoodie" | "shirt"; tie?: string; shirt?: string;
  hair?: "none" | "short" | "bob" | "swept" | "grey"; hairColor?: string; glasses?: boolean; badge?: string; hat?: string; shoe?: string;
};
export type Arms = "down" | "up" | "hold" | "point" | "head" | "chest" | "box" | "shrug";
export type Pose = {
  t: number; walk?: number /* phase radians */; speed?: number /* 0..1 stride amplitude */; mood?: "grin" | "smile" | "shock" | "deadpan" | "worry" | "angry" | "laugh" | "gulp";
  arms?: Arms; armK?: number; armR?: [number, number]; armL?: [number, number]; armRK?: number; armLK?: number; /* IK hand targets in puppet-height units: x from body centre (screen right +), y from feet up */ nerv?: number; sweat?: number; squash?: number; tilt?: number; lookX?: number; flip?: boolean; hunch?: number; air?: number;
};
export const INK = "#0b0d1a";
const sh = (c: CanvasRenderingContext2D, color: string, f: () => void) => { c.save(); f(); c.restore(); };
export function drawPuppet(c: CanvasRenderingContext2D, W: number, H: number, look: Look, p: Pose) {
  c.clearRect(0, 0, W, H); c.save();
  const S = W / 400, cx = W / 2, feetY = H * 0.983, nerv = p.nerv ?? 0;
  const sq = p.squash ?? 0, tilt = p.tilt ?? 0;
  if (p.flip) { c.translate(W, 0); c.scale(-1, 1); }
  // shiver: whole-body jitter (stronger when nervous)
  const jx = nerv > 0.35 ? Math.sin(p.t * 3.1) * 2.0 * S * Math.min(1, nerv) : 0;
  const jy = nerv > 0.6 ? Math.sin(p.t * 4.7) * 1.1 * S * (nerv - 0.5) : 0;
  c.translate(cx + jx, feetY + jy); c.rotate(tilt); c.scale(1 - sq * 0.55, 1 + sq); c.translate(-cx, -feetY);
  c.lineCap = "round"; c.lineJoin = "round"; c.strokeStyle = INK;
  const w = p.walk, amp = p.speed ?? 0, moving = w !== undefined && amp > 0;
  // stronger breathing for life
  const breath = Math.sin(p.t * 0.13) * 0.018, hunch = p.hunch ?? 0;
  const bodyTopBase = H * 0.465, bodyH = H * 0.275 * (1 + breath), bodyW = W * 0.50;
  const bob = moving ? Math.abs(Math.sin(w!)) * 10 * S * amp : 0;
  const bodyTop = bodyTopBase - bob + hunch * 9 * S;
  const shoe = look.shoe ?? INK;

  // ========== LEGS (thicker, better contact) ==========
  for (const s of [-1, 1]) {
    const ph = moving ? Math.sin(w! + (s > 0 ? Math.PI : 0)) : 0;
    const lift = moving ? Math.max(0, Math.cos(w! + (s > 0 ? Math.PI : 0))) : 0;
    const sw = moving ? ph * 46 * S * amp : s * 13 * S + (p.air ? s * 15 * S : 0);
    const x0 = cx + s * 26 * S, y0 = bodyTop + bodyH - 6 * S;
    const fy = feetY - 11 * S - (moving ? lift * 15 * S * amp : 0) - (p.air ?? 0) * 19 * S;
    // leg stroke thicker
    c.lineWidth = 12 * S; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x0 + sw * 0.22, (y0 + fy) / 2, x0 + sw, fy); c.stroke();
    // shoe with soft sole highlight
    c.fillStyle = shoe; c.lineWidth = 5.5 * S;
    c.beginPath(); c.ellipse(x0 + sw + 11 * S, fy + 7 * S, 23 * S, 11 * S, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = "rgba(255,255,255,.18)"; c.beginPath(); c.ellipse(x0 + sw + 6 * S, fy + 3 * S, 9 * S, 4 * S, -0.3, 0, 7); c.fill();
  }

  // ========== ARMS (thicker, better IK feel) ==========
  const mode = p.arms ?? "down", ak = p.armK ?? 1;
  const hr = W * 0.285; // slightly larger head for readability
  const hyBase = bodyTop - hr * 0.48, hxBase = cx + hunch * 15 * S;
  for (const s of [-1, 1]) {
    const swing = moving ? Math.sin(w! + (s > 0 ? 0 : Math.PI)) * 32 * S * amp : 0;
    const sx = cx + s * bodyW * 0.47, sy = bodyTop + bodyH * 0.20;
    let ex = sx + s * 40 * S, ey = bodyTop + bodyH * 0.86 + swing * 0.32, bend = 13 * S;
    const tremble = nerv ? Math.sin(p.t * 3.4 + s) * 6 * S * nerv : 0;
    const target = (tx: number, ty: number) => { ex = ex + (tx - ex) * ak; ey = ey + (ty - ey) * ak; };
    if (mode === "up") target(sx + s * 22 * S, sy - 125 * S);
    if (mode === "head") { target(hxBase + s * hr * 1.0, hyBase + hr * 0.04); bend = 42 * S; }
    if (mode === "chest") target(cx + s * 15 * S, bodyTop + bodyH * 0.36);
    if (mode === "hold") target(cx + s * 32 * S, bodyTop + bodyH * 0.48);
    if (mode === "box") target(cx + s * 55 * S, bodyTop + bodyH * 0.58);
    if (mode === "shrug") target(sx + s * 55 * S, sy + 26 * S);
    if (mode === "point" && s > 0) target(sx + 125 * S, sy - 16 * S);
    const ik = s > 0 ? p.armR : p.armL, ikK = s > 0 ? (p.armRK ?? 1) : (p.armLK ?? 1);
    if (ik) { const tx = cx + ik[0] * H, ty = (0.983 - ik[1]) * H; ex = ex + (tx - ex) * ikK; ey = ey + (ty - ey) * ikK; bend = 15 * S; }
    ex += tremble; ey += tremble * 0.55;
    c.lineWidth = 11 * S; c.beginPath(); c.moveTo(sx, sy); c.quadraticCurveTo((sx + ex) / 2 + s * bend, (sy + ey) / 2 + 13 * S, ex, ey); c.stroke();
    // hand
    c.fillStyle = INK; c.beginPath(); c.arc(ex, ey, 14 * S, 0, 7); c.fill();
    // subtle hand highlight
    c.fillStyle = "rgba(255,255,255,.12)"; c.beginPath(); c.arc(ex - 3 * S, ey - 3 * S, 5 * S, 0, 7); c.fill();
  }

  // ========== TORSO ==========
  const torso = () => {
    c.beginPath();
    c.moveTo(cx - bodyW / 2, bodyTop + 28 * S);
    c.quadraticCurveTo(cx - bodyW / 2 - 12 * S, bodyTop + bodyH * 0.9, cx, bodyTop + bodyH);
    c.quadraticCurveTo(cx + bodyW / 2 + 12 * S, bodyTop + bodyH * 0.9, cx + bodyW / 2, bodyTop + 28 * S);
    c.quadraticCurveTo(cx, bodyTop - 18 * S, cx - bodyW / 2, bodyTop + 28 * S);
  };
  c.lineWidth = 12 * S; c.fillStyle = look.body; torso(); c.fill();
  c.save(); torso(); c.clip();
  const o = look.outfit ?? "shirt"; c.lineWidth = 6.5 * S;
  if (o === "suit" || o === "blazer") {
    c.fillStyle = look.shirt ?? "#f4f4f4";
    c.beginPath(); c.moveTo(cx - 30 * S, bodyTop - 4 * S); c.lineTo(cx + 30 * S, bodyTop - 4 * S); c.lineTo(cx, bodyTop + bodyH * 0.64); c.closePath(); c.fill(); c.stroke();
    if (look.tie && o === "suit") {
      const sway = Math.sin(p.t * 0.22) * 4 * S + (moving ? Math.sin(w!) * 6 * S : 0);
      c.fillStyle = look.tie;
      c.beginPath(); c.moveTo(cx, bodyTop + 8 * S); c.lineTo(cx + 15 * S, bodyTop + 36 * S); c.lineTo(cx + sway, bodyTop + bodyH * 0.76); c.lineTo(cx - 15 * S, bodyTop + 36 * S); c.closePath(); c.fill(); c.stroke();
    }
    c.beginPath(); c.moveTo(cx - 42 * S, bodyTop - 6 * S); c.lineTo(cx, bodyTop + bodyH * 0.68); c.lineTo(cx + 42 * S, bodyTop - 6 * S); c.stroke();
    c.fillStyle = INK; for (const k of [0.8, 0.92]) { c.beginPath(); c.arc(cx, bodyTop + bodyH * k, 5 * S, 0, 7); c.fill(); }
    c.fillStyle = "rgba(255,255,255,.60)"; c.fillRect(cx - bodyW * 0.36, bodyTop + bodyH * 0.34, 19 * S, 7 * S);
  } else if (o === "leather") {
    c.fillStyle = "#eceef5"; c.beginPath(); c.moveTo(cx - 32 * S, bodyTop - 4 * S); c.lineTo(cx + 32 * S, bodyTop - 4 * S); c.lineTo(cx, bodyTop + bodyH * 0.58); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = "#3a3d4a";
    for (const s of [-1, 1]) {
      c.beginPath(); c.moveTo(cx + s * 46 * S, bodyTop - 8 * S); c.lineTo(cx + s * 8 * S, bodyTop + 24 * S); c.lineTo(cx + s * 12 * S, bodyTop + bodyH + 6); c.lineTo(cx + s * bodyW, bodyTop + bodyH); c.closePath(); c.fill(); c.stroke();
    }
    c.strokeStyle = "#9aa0b8"; c.lineWidth = 4.5 * S;
    c.beginPath(); c.moveTo(cx - 9 * S, bodyTop + bodyH * 0.45); c.lineTo(cx - 13 * S, bodyTop + bodyH * 0.95);
    c.moveTo(cx + 9 * S, bodyTop + bodyH * 0.45); c.lineTo(cx + 13 * S, bodyTop + bodyH * 0.95); c.stroke();
    c.fillStyle = "rgba(255,255,255,.28)"; c.beginPath(); c.ellipse(cx - bodyW * 0.32, bodyTop + bodyH * 0.28, 11 * S, 30 * S, 0.3, 0, 7); c.fill();
  } else if (o === "hoodie") {
    c.fillStyle = "rgba(0,0,0,.20)"; c.beginPath(); c.ellipse(cx, bodyTop + 7 * S, 48 * S, 19 * S, 0, 0, 7); c.fill();
    c.strokeStyle = "#fff"; c.lineWidth = 4.5 * S;
    c.beginPath(); c.moveTo(cx - 13 * S, bodyTop + 17 * S); c.lineTo(cx - 13 * S, bodyTop + 74 * S);
    c.moveTo(cx + 13 * S, bodyTop + 17 * S); c.lineTo(cx + 13 * S, bodyTop + 74 * S); c.stroke();
  } else {
    // shirt highlight
    c.fillStyle = "rgba(255,255,255,.32)"; c.beginPath(); c.ellipse(cx - 36 * S, bodyTop + 46 * S, 15 * S, 44 * S, 0.2, 0, 7); c.fill();
    c.strokeStyle = "rgba(0,0,0,.22)"; c.lineWidth = 4.5 * S;
    c.beginPath(); c.moveTo(cx - 22 * S, bodyTop + bodyH * 0.8); c.quadraticCurveTo(cx, bodyTop + bodyH * 0.66, cx + 26 * S, bodyTop + bodyH * 0.8); c.stroke();
  }

  // stronger form shading (left light, right dark + bottom)
  const g = c.createLinearGradient(cx - bodyW / 2, 0, cx + bodyW / 2, 0);
  g.addColorStop(0, "rgba(255,255,255,.16)");
  g.addColorStop(0.45, "rgba(0,0,0,0)");
  g.addColorStop(1, "rgba(0,0,25,.38)");
  c.fillStyle = g; c.fillRect(cx - bodyW, bodyTop - 22, bodyW * 2, bodyH + 44);
  // bottom soft shadow inside torso
  const g2 = c.createLinearGradient(0, bodyTop + bodyH * 0.55, 0, bodyTop + bodyH + 10);
  g2.addColorStop(0, "rgba(0,0,0,0)"); g2.addColorStop(1, "rgba(0,0,0,.18)");
  c.fillStyle = g2; c.fillRect(cx - bodyW, bodyTop, bodyW * 2, bodyH + 20);
  c.restore();

  // outer outline thicker
  c.lineWidth = 12 * S; torso(); c.stroke();

  // badge with more life
  if (look.badge) {
    const sw = Math.sin(p.t * 0.16) * 2.5 * S + (moving ? Math.sin(w!) * 4.5 * S : 0);
    c.fillStyle = "#fff"; c.strokeStyle = INK; c.lineWidth = 4.5 * S;
    c.fillRect(cx + 24 * S + sw, bodyTop + bodyH * 0.40, 38 * S, 48 * S);
    c.strokeRect(cx + 24 * S + sw, bodyTop + bodyH * 0.40, 38 * S, 48 * S);
    c.fillStyle = look.badge; c.fillRect(cx + 28 * S + sw, bodyTop + bodyH * 0.40 + 5 * S, 30 * S, 12 * S);
    c.fillStyle = "#99a"; c.fillRect(cx + 30 * S + sw, bodyTop + bodyH * 0.40 + 24 * S, 26 * S, 4.5 * S);
    c.fillRect(cx + 30 * S + sw, bodyTop + bodyH * 0.40 + 33 * S, 18 * S, 4.5 * S);
  }

  // ========== HEAD ==========
  const hy = hyBase + Math.sin(p.t * 0.13) * 2.0 * S + (moving ? Math.sin((w ?? 0) * 2) * 3.5 * S * amp : 0);
  const hx = hxBase;
  const hc = look.hairColor ?? "#2a1a12", hair = look.hair ?? "none";

  // hair behind (bob)
  if (hair === "bob") {
    c.fillStyle = hc; c.lineWidth = 8 * S;
    c.beginPath(); c.ellipse(hx, hy + hr * 0.20, hr * 1.08, hr * 1.15, 0, 0, 7); c.fill(); c.stroke();
  }

  // head base
  c.fillStyle = look.skin;
  c.beginPath(); c.arc(hx, hy, hair === "bob" ? hr * 0.90 : hr, 0, 7); c.fill();

  // volume shading + highlight (stronger)
  c.save();
  c.beginPath(); c.arc(hx, hy, hair === "bob" ? hr * 0.90 : hr, 0, 7); c.clip();
  const hg = c.createRadialGradient(hx - hr * 0.38, hy - hr * 0.38, hr * 0.08, hx, hy, hr * 1.15);
  hg.addColorStop(0, "rgba(255,255,255,.38)");
  hg.addColorStop(0.45, "rgba(255,255,255,.08)");
  hg.addColorStop(0.75, "rgba(0,0,0,0)");
  hg.addColorStop(1, "rgba(50,15,0,.32)");
  c.fillStyle = hg; c.fillRect(hx - hr * 1.2, hy - hr * 1.2, hr * 2.4, hr * 2.4);

  // blush / flush when nervous / shock / worry
  if (nerv > 0.15 || p.mood === "shock" || p.mood === "worry" || p.mood === "gulp") {
    const alpha = 0.16 + nerv * 0.28;
    c.fillStyle = `rgba(255,85,95,${alpha})`;
    for (const s of [-1, 1]) {
      c.beginPath(); c.ellipse(hx + s * hr * 0.58, hy + hr * 0.28, hr * 0.22, hr * 0.13, 0, 0, 7); c.fill();
    }
  }
  c.restore();

  // head outline thicker
  c.strokeStyle = INK; c.lineWidth = 13 * S;
  c.beginPath(); c.arc(hx, hy, hair === "bob" ? hr * 0.90 : hr, 0, 7); c.stroke();

  // hair on top
  if (hair !== "none" && hair !== "bob") {
    c.fillStyle = hair === "grey" ? "#a9aab4" : hc;
    c.lineWidth = 9 * S;
    c.beginPath(); c.arc(hx, hy, hr - 3 * S, Math.PI * 1.04, Math.PI * 1.96);
    if (hair === "swept") c.quadraticCurveTo(hx + hr * 0.38, hy - hr * 0.72, hx - hr * 0.98, hy - hr * 0.16);
    else c.quadraticCurveTo(hx, hy - hr * 0.32, hx - hr * 0.98, hy - hr * 0.28);
    c.fill(); c.stroke();
    // hair shine
    c.strokeStyle = "rgba(255,255,255,.30)"; c.lineWidth = 4.5 * S;
    c.beginPath(); c.arc(hx, hy, hr * 0.78, Math.PI * 1.18, Math.PI * 1.48); c.stroke();
    c.strokeStyle = INK;
  }
  if (hair === "bob") {
    c.fillStyle = hc; c.lineWidth = 8 * S;
    c.beginPath(); c.arc(hx, hy - hr * 0.08, hr * 0.87, Math.PI * 1.03, Math.PI * 1.97);
    c.quadraticCurveTo(hx, hy - hr * 0.42, hx - hr * 0.84, hy - hr * 0.08); c.fill();
  }

  // ========== FACE ==========
  c.lineWidth = 6.5 * S; c.strokeStyle = INK;
  const m = p.mood ?? "smile";
  const blink = (p.t % 110) > 104; // slightly less frequent blink
  const eyeY = hy + hr * 0.02, ex0 = hx - hr * 0.40, ex1 = hx + hr * 0.40;
  const dartX = (nerv ? Math.sin(p.t * 0.38) * 7 * S * nerv : 0) + (p.lookX ?? 0) * 8 * S;

  const eye = (ex: number) => {
    if (m === "grin" || m === "laugh") {
      c.beginPath(); c.arc(ex, eyeY + 10 * S, 17 * S, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); return;
    }
    if (blink) {
      c.beginPath(); c.moveTo(ex - 15 * S, eyeY); c.lineTo(ex + 15 * S, eyeY); c.stroke(); return;
    }
    const r = m === "shock" ? 25 * S : 15.5 * S;
    // eye white with subtle gradient feel
    c.fillStyle = "#fff";
    c.beginPath(); c.arc(ex, eyeY, r, 0, 7); c.fill();
    c.stroke();
    // pupil
    c.fillStyle = INK;
    c.beginPath(); c.arc(ex + dartX, eyeY + 1.5 * S, m === "shock" ? 5 * S : 6.2 * S, 0, 7); c.fill();
    // primary highlight
    c.fillStyle = "#fff";
    c.beginPath(); c.arc(ex + dartX - 2.2 * S, eyeY - 2.0 * S, 2.4 * S, 0, 7); c.fill();
    // secondary tiny highlight
    c.beginPath(); c.arc(ex + dartX + 2.8 * S, eyeY + 2.5 * S, 1.1 * S, 0, 7); c.fill();
  };
  eye(ex0); eye(ex1);

  // brows
  c.lineWidth = 7 * S; c.strokeStyle = INK; c.beginPath();
  if (m === "angry") {
    c.moveTo(ex0 - 22 * S, eyeY - 34 * S); c.lineTo(ex0 + 17 * S, eyeY - 18 * S);
    c.moveTo(ex1 + 22 * S, eyeY - 34 * S); c.lineTo(ex1 - 17 * S, eyeY - 18 * S);
  } else if (m === "worry" || m === "gulp") {
    const tw = nerv ? Math.sin(p.t * 0.75) * 3.5 * S : 0;
    c.moveTo(ex0 - 17 * S, eyeY - 17 * S + tw); c.lineTo(ex0 + 17 * S, eyeY - 34 * S);
    c.moveTo(ex1 + 17 * S, eyeY - 17 * S - tw); c.lineTo(ex1 - 17 * S, eyeY - 34 * S);
  } else if (m === "shock") {
    c.moveTo(ex0 - 17 * S, eyeY - 42 * S); c.lineTo(ex0 + 17 * S, eyeY - 42 * S);
    c.moveTo(ex1 - 17 * S, eyeY - 42 * S); c.lineTo(ex1 + 17 * S, eyeY - 42 * S);
  } else if (m === "deadpan") {
    c.moveTo(ex0 - 17 * S, eyeY - 28 * S); c.lineTo(ex0 + 17 * S, eyeY - 24 * S);
    c.moveTo(ex1 - 17 * S, eyeY - 24 * S); c.lineTo(ex1 + 17 * S, eyeY - 28 * S);
  }
  c.stroke();

  // mouth
  const my = hy + hr * 0.48;
  c.beginPath();
  if (m === "grin" || m === "laugh") {
    c.fillStyle = "#fff";
    c.roundRect(hx - 36 * S, my - 13 * S, 72 * S, m === "laugh" ? 48 * S : 32 * S, 10 * S);
    c.fill(); c.stroke();
    c.lineWidth = 3.5 * S;
    for (let i = -2; i <= 2; i++) {
      c.beginPath(); c.moveTo(hx + i * 14 * S, my - 13 * S); c.lineTo(hx + i * 14 * S, my + 19 * S); c.stroke();
    }
  } else if (m === "shock") {
    c.fillStyle = "#2a0a18";
    c.ellipse(hx, my + 9 * S, 14 * S, 23 * S, 0, 0, 7); c.fill(); c.stroke();
  } else if (m === "worry" || m === "gulp") {
    const wob = nerv ? Math.sin(p.t * 2.1) * 3.5 * S : 0;
    c.moveTo(hx - 28 * S, my + 13 * S); c.quadraticCurveTo(hx, my - 7 * S + wob, hx + 28 * S, my + 13 * S); c.stroke();
  } else if (m === "angry") {
    c.moveTo(hx - 28 * S, my + 15 * S); c.quadraticCurveTo(hx, my - 9 * S, hx + 28 * S, my + 15 * S); c.stroke();
  } else if (m === "deadpan") {
    c.moveTo(hx - 22 * S, my + 5 * S); c.lineTo(hx + 22 * S, my + 5 * S); c.stroke();
  } else {
    // default smile
    c.arc(hx, my - 15 * S, 32 * S, 0.32, Math.PI - 0.32); c.stroke();
  }

  // glasses
  if (look.glasses) {
    c.lineWidth = 7 * S;
    c.fillStyle = "rgba(180,220,255,.32)";
    for (const ex of [ex0, ex1]) {
      c.beginPath(); c.arc(ex, eyeY, 30 * S, 0, 7); c.fill(); c.stroke();
    }
    c.beginPath(); c.moveTo(ex0 + 30 * S, eyeY); c.lineTo(ex1 - 30 * S, eyeY); c.stroke();
    // glasses shine
    c.strokeStyle = "rgba(255,255,255,.35)"; c.lineWidth = 3 * S;
    c.beginPath(); c.arc(ex0 - 8 * S, eyeY - 10 * S, 12 * S, 0.2, 1.4); c.stroke();
    c.strokeStyle = INK;
  }

  // ========== SWEAT (improved sliding drops) ==========
  const sw = p.sweat ?? 0;
  if (sw > 0) {
    c.fillStyle = "#9bdcff"; c.strokeStyle = "#3f8fc4"; c.lineWidth = 3.2 * S;
    for (let k = 0; k < 4; k++) {
      const u = ((p.t * 0.032 + k / 4) % 1);
      const x = hx + hr * (0.72 + 0.08 * k) * (k % 2 ? -1 : 1);
      const y = hy - hr * 0.55 + u * hr * 1.5;
      const r = (1 - u * 0.55) * 12 * S * sw;
      c.beginPath();
      c.moveTo(x, y - r * 1.7);
      c.quadraticCurveTo(x + r, y, x, y + r * 0.7);
      c.quadraticCurveTo(x - r, y, x, y - r * 1.7);
      c.fill(); c.stroke();
    }
    if (sw > 0.55) {
      for (let k = 0; k < 3; k++) {
        const u = ((p.t * 0.055 + k * 0.33) % 1);
        const dir = k % 2 ? -1 : 1;
        const x = hx + dir * (hr + u * 80 * S);
        const y = hy - hr * 0.45 - Math.sin(u * Math.PI) * 45 * S + u * u * 70 * S;
        c.globalAlpha = 1 - u;
        c.beginPath(); c.arc(x, y, 6.5 * S, 0, 7); c.fill();
        c.globalAlpha = 1;
      }
    }
  }

  // hat
  if (look.hat) {
    c.fillStyle = look.hat; c.lineWidth = 9 * S;
    c.beginPath(); c.ellipse(hx, hy - hr * 0.82, hr * 0.98, hr * 0.30, 0, Math.PI, 0); c.fill(); c.stroke();
  }

  c.restore();
}
