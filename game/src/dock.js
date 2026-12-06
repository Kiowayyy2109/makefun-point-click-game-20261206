// The ending scene: the dock, after the bell. The night ferry comes in under
// Rara's light, and the last angkringan stays open one more night.
import { G } from './state.js';
import { drawRara } from './characters.js';

export function drawDock(ctx) {
  // Dawn-touched sky over the water.
  const g = ctx.createLinearGradient(0, 0, 0, 400);
  g.addColorStop(0, '#0d1230');
  g.addColorStop(0.6, '#27355f');
  g.addColorStop(1, '#4a5a8a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, G.W, 400);
  for (const s of G.stars) {
    ctx.fillStyle = 'rgba(230, 235, 255, 0.5)';
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#f4e2b2';
  ctx.beginPath();
  ctx.arc(1060, 110, 30, 0, Math.PI * 2);
  ctx.fill();
  // The sea, lit by the lamp's path.
  const sg = ctx.createLinearGradient(0, 330, 0, 560);
  sg.addColorStop(0, '#1d2f57');
  sg.addColorStop(1, '#0e1830');
  ctx.fillStyle = sg;
  ctx.fillRect(0, 330, G.W, 230);
  ctx.fillStyle = 'rgba(255, 196, 90, 0.22)';
  for (let i = 0; i < 6; i += 1) {
    const wob = Math.sin(G.time * 0.9 + i * 1.7) * 12;
    ctx.fillRect(560 + wob, 350 + i * 26, 130 - i * 10, 4);
  }
  // The night ferry, close now, every window lit.
  const fx = 430 + Math.sin(G.time * 0.4) * 4;
  ctx.fillStyle = '#0a0e24';
  ctx.fillRect(fx, 300, 420, 90);
  ctx.fillRect(fx + 60, 258, 300, 44);
  ctx.fillStyle = '#1c2447';
  ctx.fillRect(fx + 180, 226, 60, 34);
  ctx.fillStyle = '#ffd98a';
  for (let i = 0; i < 10; i += 1) {
    ctx.fillRect(fx + 24 + i * 38, 322, 18, 22);
  }
  for (let i = 0; i < 6; i += 1) {
    ctx.fillRect(fx + 84 + i * 46, 272, 16, 16);
  }
  // The dock planks and the lamp post that guides her in.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(0, 560, G.W, 76);
  ctx.fillStyle = '#5a3d28';
  for (let x = 0; x < G.W; x += 64) {
    ctx.fillRect(x, 560, 2, 76);
  }
  ctx.fillStyle = '#2c2418';
  ctx.fillRect(180, 430, 10, 130);
  ctx.fillStyle = '#8a6d3b';
  ctx.fillRect(172, 424, 26, 8);
  const glow = ctx.createRadialGradient(185, 448, 4, 185, 448, 120);
  glow.addColorStop(0, 'rgba(255, 196, 90, 0.55)');
  glow.addColorStop(1, 'rgba(255, 196, 90, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(185, 448, 120, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.ellipse(185, 448, 7, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  // Rara waves from the end of the dock; Pak Darno sits nearby with Mochi.
  const savedX = G.rara.x;
  const savedFacing = G.rara.facing;
  G.rara.x = 980;
  G.rara.facing = -1;
  drawRara(ctx);
  G.rara.x = savedX;
  G.rara.facing = savedFacing;
  // Her raised arm, waving.
  ctx.strokeStyle = '#d9a06b';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(991, 388);
  ctx.lineTo(1002, 356 + Math.sin(G.time * 5) * 5);
  ctx.stroke();
  // Closing words across the sky.
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f3ead2';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('The night ferry comes home.', G.W / 2, 90);
  ctx.font = 'italic 20px Georgia, serif';
  ctx.fillStyle = '#d9d2bd';
  ctx.fillText('The last angkringan stays open one more night.', G.W / 2, 126);
  ctx.font = '15px Georgia, serif';
  ctx.fillStyle = '#8b93b8';
  ctx.fillText('Click anywhere to play again.', G.W / 2, 690);
  ctx.restore();
  const vg = ctx.createRadialGradient(640, 360, 300, 640, 360, 760);
  vg.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vg.addColorStop(1, 'rgba(0, 0, 0, 0.35)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, G.W, G.H);
}
