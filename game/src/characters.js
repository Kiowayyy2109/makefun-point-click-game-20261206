// The characters of The Last Angkringan, drawn as canvas silhouettes with a clear
// outline each: Rara in her apron and headscarf, Pak Darno in his cap and shawl,
// and Mochi the cat, curled on the crate until a fish moves her.
import { G } from './state.js';

/** Rara walks toward her target; call once a frame. */
export function updateRara(dt) {
  const r = G.rara;
  if (!r.walking) return;
  const dx = r.tx - r.x;
  const step = 260 * dt;
  if (Math.abs(dx) <= step) {
    r.x = r.tx;
    r.walking = false;
  } else {
    r.x += Math.sign(dx) * step;
    r.facing = Math.sign(dx);
  }
  r.bob += dt * 10;
}

/** Feet position on the ground; used to place Rara beside a hotspot. */
export function raraFeetY() {
  return 470;
}

export function drawRara(ctx) {
  const r = G.rara;
  const bob = r.walking ? Math.abs(Math.sin(r.bob)) * 3 : 0;
  const x = r.x;
  const y = raraFeetY() - bob;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(r.facing, 1);
  // Soft shadow.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 26, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  // Legs and sandals.
  ctx.strokeStyle = '#3a2f28';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  const legSwing = r.walking ? Math.sin(r.bob) * 7 : 0;
  ctx.beginPath();
  ctx.moveTo(-4, -42);
  ctx.lineTo(-8 + legSwing, 0);
  ctx.moveTo(4, -42);
  ctx.lineTo(8 - legSwing, 0);
  ctx.stroke();
  // Apron dress: deep teal with a warm sash.
  ctx.fillStyle = '#1f6f6b';
  ctx.beginPath();
  ctx.moveTo(-13, -88);
  ctx.quadraticCurveTo(-20, -55, -16, -40);
  ctx.lineTo(16, -40);
  ctx.quadraticCurveTo(20, -55, 13, -88);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8b64c';
  ctx.fillRect(-16, -58, 32, 5);
  // Arms: one carries the basket strap.
  ctx.strokeStyle = '#d9a06b';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-11, -82);
  ctx.lineTo(-18, -58);
  ctx.moveTo(11, -82);
  ctx.lineTo(17, -60);
  ctx.stroke();
  // Headscarf: warm rust, tied at the back, face in warm light.
  ctx.fillStyle = '#c65f3d';
  ctx.beginPath();
  ctx.arc(0, -98, 13, Math.PI, 0);
  ctx.quadraticCurveTo(13, -84, 8, -80);
  ctx.lineTo(-8, -80);
  ctx.quadraticCurveTo(-13, -84, -13, -98);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(10, -96);
  ctx.quadraticCurveTo(22, -92, 16, -78);
  ctx.quadraticCurveTo(12, -86, 10, -88);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(2, -92, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1a2038';
  ctx.beginPath();
  ctx.arc(5, -93, 1.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawDarno(ctx) {
  const x = 1030;
  const y = 470;
  const sway = Math.sin(G.time * 0.8) * 1.5;
  ctx.save();
  ctx.translate(x, y);
  // Bench shadow.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 60, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // Seated body: shawl over shoulders, hands on a walking stick.
  ctx.fillStyle = '#4a3f55';
  ctx.beginPath();
  ctx.moveTo(-26, -6);
  ctx.quadraticCurveTo(-30, -70, -12, -78);
  ctx.lineTo(14, -78);
  ctx.quadraticCurveTo(28, -68, 26, -6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a6d3b';
  ctx.beginPath();
  ctx.moveTo(-26, -46);
  ctx.lineTo(26, -46);
  ctx.lineTo(24, -34);
  ctx.lineTo(-24, -34);
  ctx.closePath();
  ctx.fill();
  // Head: grey beard, flat fisherman's cap.
  ctx.fillStyle = '#d9a06b';
  ctx.beginPath();
  ctx.arc(0, -88, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8e2d0';
  ctx.beginPath();
  ctx.moveTo(-9, -82);
  ctx.quadraticCurveTo(0, -66, 9, -82);
  ctx.quadraticCurveTo(4, -74, 0, -74);
  ctx.quadraticCurveTo(-4, -74, -9, -82);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2c4d38';
  ctx.beginPath();
  ctx.ellipse(0, -96, 14, 6, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-14, -99, 28, 4);
  ctx.fillStyle = '#1a2038';
  ctx.beginPath();
  ctx.arc(-4, -89, 1.5, 0, Math.PI * 2);
  ctx.arc(5, -89, 1.5, 0, Math.PI * 2);
  ctx.fill();
  // Walking stick, swaying gently as he taps it.
  ctx.strokeStyle = '#7a5a34';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(20 + sway, -60);
  ctx.lineTo(26 + sway, 0);
  ctx.stroke();
  ctx.restore();
}

export function drawCat(ctx) {
  const c = G.cat;
  const x = c.onCrate ? 258 : 985;
  const y = c.onCrate ? 442 : 466;
  const breathe = Math.sin(G.time * 1.4) * 1.2;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 30, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  // Curled body: ginger with darker stripes.
  ctx.fillStyle = '#c97e3f';
  ctx.beginPath();
  ctx.ellipse(0, -8 + breathe * 0.3, 28, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a5a28';
  ctx.lineWidth = 3;
  for (let i = -1; i <= 1; i += 1) {
    ctx.beginPath();
    ctx.moveTo(-12 + i * 11, -18);
    ctx.quadraticCurveTo(-10 + i * 11, -8, -12 + i * 11, 2);
    ctx.stroke();
  }
  // Head resting on paws, ears up — one ear always listening.
  ctx.fillStyle = '#c97e3f';
  ctx.beginPath();
  ctx.arc(20, -12, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(13, -19);
  ctx.lineTo(15, -28);
  ctx.lineTo(20, -20);
  ctx.closePath();
  ctx.moveTo(24, -20);
  ctx.lineTo(28, -28);
  ctx.lineTo(30, -19);
  ctx.closePath();
  ctx.fill();
  // Tail curled around the body.
  ctx.strokeStyle = '#c97e3f';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-26, -4);
  ctx.quadraticCurveTo(-34, 4, -20, 4);
  ctx.stroke();
  // Closed eye: a peaceful curve, or a slit when she smells fish.
  ctx.strokeStyle = '#1a2038';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  if (G.flags.catFed) {
    ctx.arc(22, -13, 2, 0, Math.PI * 2);
  } else {
    ctx.moveTo(18, -13);
    ctx.quadraticCurveTo(21, -11, 24, -13);
  }
  ctx.stroke();
  ctx.restore();
}
