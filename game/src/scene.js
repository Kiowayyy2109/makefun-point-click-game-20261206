// The painted stall scene: night sky, harbour, and Rara's food cart, all drawn
// on the canvas with gradients and soft light — no image files, no network.
// The lamp is the scene's focal point: dark while it waits, warm once it burns.
import { G } from './state.js';
import { drawRara, drawDarno, drawCat } from './characters.js';

function sky(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, 330);
  g.addColorStop(0, '#0a0e24');
  g.addColorStop(0.55, '#18224e');
  g.addColorStop(1, '#2c3a6e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, G.W, 330);
  // Stars, twinkling gently.
  for (const s of G.stars) {
    const a = 0.35 + 0.4 * Math.abs(Math.sin(G.time * 0.7 + s.tw));
    ctx.fillStyle = `rgba(230, 235, 255, ${a.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  // Low moon with a soft halo.
  const mg = ctx.createRadialGradient(1060, 110, 10, 1060, 110, 90);
  mg.addColorStop(0, 'rgba(244, 226, 178, 0.85)');
  mg.addColorStop(0.25, 'rgba(244, 226, 178, 0.28)');
  mg.addColorStop(1, 'rgba(244, 226, 178, 0)');
  ctx.fillStyle = mg;
  ctx.beginPath();
  ctx.arc(1060, 110, 90, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f4e2b2';
  ctx.beginPath();
  ctx.arc(1060, 110, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(190, 170, 130, 0.5)';
  ctx.beginPath();
  ctx.arc(1048, 102, 6, 0, Math.PI * 2);
  ctx.arc(1072, 122, 4, 0, Math.PI * 2);
  ctx.fill();
}

function seaAndRoad(ctx) {
  // The sea: a dark band with the moon's path on it and a far ferry silhouette.
  const sg = ctx.createLinearGradient(0, 250, 0, 330);
  sg.addColorStop(0, '#1d2f57');
  sg.addColorStop(1, '#101a38');
  ctx.fillStyle = sg;
  ctx.fillRect(0, 250, G.W, 80);
  ctx.fillStyle = 'rgba(244, 226, 178, 0.18)';
  for (let i = 0; i < 5; i += 1) {
    const wob = Math.sin(G.time * 0.9 + i * 1.7) * 14;
    ctx.fillRect(1020 + wob, 262 + i * 12, 80 - i * 8, 3);
  }
  // The night ferry, waiting far out with its own small lights.
  ctx.fillStyle = '#0a0e24';
  ctx.fillRect(180, 268, 150, 26);
  ctx.fillRect(215, 248, 80, 20);
  ctx.fillStyle = '#e8b64c';
  for (let i = 0; i < 5; i += 1) {
    ctx.fillRect(196 + i * 26, 276, 8, 8);
  }
  // The harbour road: packed earth, warm where the cart's light falls.
  const rg = ctx.createLinearGradient(0, 330, 0, 640);
  rg.addColorStop(0, '#3d2f26');
  rg.addColorStop(1, '#241c17');
  ctx.fillStyle = rg;
  ctx.fillRect(0, 330, G.W, 310);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
  for (let i = 0; i < 26; i += 1) {
    const px = (i * 97) % G.W;
    ctx.beginPath();
    ctx.ellipse(px, 360 + ((i * 53) % 260), 14 + (i % 3) * 6, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function stringLights(ctx) {
  // From the cart's awning to the bench post, a line of warm bulbs.
  ctx.strokeStyle = '#2c2418';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(400, 306);
  ctx.quadraticCurveTo(760, 372, 1120, 322);
  ctx.stroke();
  for (let i = 0; i <= 10; i += 1) {
    const t = i / 10;
    const x = 400 + (1120 - 400) * t;
    const sag = 306 * (1 - t) * (1 - t) + 2 * 372 * t * (1 - t) + 322 * t * t;
    const lit = G.flags.lampLit;
    const glow = lit ? 0.95 : 0.25;
    ctx.fillStyle = `rgba(255, 196, 90, ${glow})`;
    ctx.beginPath();
    ctx.arc(x, sag + 8, 5, 0, Math.PI * 2);
    ctx.fill();
    if (lit) {
      ctx.fillStyle = 'rgba(255, 196, 90, 0.18)';
      ctx.beginPath();
      ctx.arc(x, sag + 8, 12, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function cart(ctx) {
  // Wooden counter with jars, skewers and glasses; striped awning above.
  ctx.fillStyle = '#5a3d28';
  ctx.fillRect(392, 420, 368, 52);
  ctx.fillStyle = '#6d4a30';
  ctx.fillRect(392, 420, 368, 10);
  ctx.fillStyle = '#3d2a1c';
  ctx.fillRect(392, 420, 8, 52);
  ctx.fillRect(752, 420, 8, 52);
  // Jars of tea and sugar on the counter.
  const jars = ['#b5763f', '#7d9b57', '#a34a3a'];
  jars.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(430 + i * 46, 408, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.fillRect(424 + i * 46, 398, 4, 8);
  });
  // Satay skewers leaning in a glass.
  ctx.strokeStyle = '#d9c9a3';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.moveTo(600 + i * 9, 392);
    ctx.lineTo(596 + i * 9, 420);
    ctx.stroke();
  }
  ctx.fillStyle = '#8a5a28';
  for (let i = 0; i < 4; i += 1) {
    ctx.fillRect(597 + i * 9, 402, 5, 5);
  }
  // Awning posts and striped canopy.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(396, 306, 10, 116);
  ctx.fillRect(748, 306, 10, 116);
  for (let i = 0; i < 8; i += 1) {
    ctx.fillStyle = i % 2 === 0 ? '#c65f3d' : '#f3ead2';
    ctx.beginPath();
    ctx.moveTo(392 + i * 46, 306);
    ctx.lineTo(392 + (i + 1) * 46, 306);
    ctx.lineTo(392 + (i + 1) * 46 + 12, 336);
    ctx.lineTo(392 + i * 46 + 12, 336);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
  ctx.fillRect(392, 330, 368, 6);
}

function lamp(ctx) {
  const lit = G.flags.lampLit;
  const oiled = G.flags.lampOiled;
  // The lamp hangs from the awning by a short chain, centre of the scene.
  ctx.strokeStyle = '#2c2418';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(576, 336);
  ctx.lineTo(576, 356);
  ctx.stroke();
  if (lit) {
    const glow = ctx.createRadialGradient(576, 392, 6, 576, 392, 190);
    glow.addColorStop(0, 'rgba(255, 196, 90, 0.5)');
    glow.addColorStop(0.5, 'rgba(255, 170, 60, 0.16)');
    glow.addColorStop(1, 'rgba(255, 170, 60, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(576, 392, 190, 0, Math.PI * 2);
    ctx.fill();
  }
  // Brass body and glass.
  ctx.fillStyle = '#8a6d3b';
  ctx.fillRect(566, 352, 20, 6);
  ctx.fillStyle = oiled || lit ? 'rgba(255, 214, 130, 0.85)' : 'rgba(120, 125, 145, 0.55)';
  ctx.beginPath();
  ctx.moveTo(562, 358);
  ctx.lineTo(590, 358);
  ctx.lineTo(586, 392);
  ctx.lineTo(566, 392);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a6d3b';
  ctx.fillRect(560, 392, 32, 5);
  if (lit) {
    const flick = 0.75 + Math.sin(G.time * 9) * 0.08 + Math.sin(G.time * 23) * 0.06;
    ctx.fillStyle = `rgba(255, 236, 160, ${flick.toFixed(2)})`;
    ctx.beginPath();
    ctx.ellipse(576, 378, 6, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff6cf';
    ctx.beginPath();
    ctx.ellipse(576, 380, 3, 6, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Moths dance around a lit lamp.
  if (lit) {
    ctx.fillStyle = 'rgba(240, 230, 200, 0.9)';
    for (const m of G.moths) {
      const mx = 576 + Math.cos(G.time * m.s + m.a) * m.r;
      const my = 378 + Math.sin(G.time * m.s * 1.3 + m.a) * (m.r * 0.55);
      ctx.beginPath();
      ctx.ellipse(mx, my, 3, 2, G.time * 2 + m.a, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function brazierAndKettle(ctx) {
  const lit = G.flags.brazierLit;
  // Charcoal brazier: a clay pot on iron legs, glowing when lit.
  ctx.fillStyle = '#4a3a30';
  ctx.beginPath();
  ctx.moveTo(796, 430);
  ctx.lineTo(880, 430);
  ctx.lineTo(868, 470);
  ctx.lineTo(808, 470);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#2c2418';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(806, 470);
  ctx.lineTo(800, 486);
  ctx.moveTo(870, 470);
  ctx.lineTo(876, 486);
  ctx.stroke();
  if (lit) {
    const glow = ctx.createRadialGradient(838, 428, 4, 838, 428, 70);
    glow.addColorStop(0, 'rgba(255, 140, 50, 0.55)');
    glow.addColorStop(1, 'rgba(255, 140, 50, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(838, 428, 70, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff8c32';
    for (let i = 0; i < 3; i += 1) {
      const fx = 818 + i * 20 + Math.sin(G.time * 6 + i * 2) * 3;
      ctx.beginPath();
      ctx.ellipse(fx, 424 - (i % 2) * 6, 5, 10 + Math.sin(G.time * 8 + i) * 2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    ctx.fillStyle = '#1c1712';
    ctx.beginPath();
    ctx.ellipse(838, 428, 34, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Brass kettle on the brazier, steaming once the tea is made.
  ctx.fillStyle = '#b08d3f';
  ctx.beginPath();
  ctx.moveTo(812, 428);
  ctx.quadraticCurveTo(812, 396, 838, 396);
  ctx.quadraticCurveTo(864, 396, 864, 428);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a6d3b';
  ctx.fillRect(832, 388, 12, 8);
  ctx.strokeStyle = '#8a6d3b';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(866, 412, 10, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();
  if (G.flags.teaMade) {
    ctx.strokeStyle = 'rgba(240, 240, 240, 0.55)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 2; i += 1) {
      ctx.beginPath();
      ctx.moveTo(834 + i * 8, 386);
      ctx.quadraticCurveTo(830 + i * 8, 372, 836 + i * 8, 360);
      ctx.stroke();
    }
  }
}

function crateAndBench(ctx) {
  // Grandmother's crate, where the oil waits under Mochi's watch.
  ctx.fillStyle = '#6d4a30';
  ctx.fillRect(180, 424, 150, 48);
  ctx.fillStyle = '#5a3d28';
  ctx.fillRect(180, 424, 150, 8);
  ctx.strokeStyle = '#3d2a1c';
  ctx.lineWidth = 3;
  ctx.strokeRect(180, 424, 150, 48);
  ctx.beginPath();
  ctx.moveTo(180, 448);
  ctx.lineTo(330, 448);
  ctx.stroke();
  if (G.flags.crateOpen) {
    ctx.fillStyle = '#3d2a1c';
    ctx.beginPath();
    ctx.moveTo(180, 424);
    ctx.lineTo(210, 396);
    ctx.lineTo(330, 396);
    ctx.lineTo(330, 424);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 214, 130, 0.25)';
    ctx.fillRect(196, 424, 118, 10);
  }
  // Bench where Pak Darno sits, with a folded sarong beside him.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(950, 452, 190, 10);
  ctx.fillRect(962, 462, 8, 14);
  ctx.fillRect(1120, 462, 8, 14);
  ctx.fillStyle = '#7d5a8a';
  ctx.fillRect(1130, 440, 34, 12);
}

function ferryBell(ctx) {
  // The bell post at the far right; it waits for the lamp.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(1196, 330, 12, 140);
  ctx.fillStyle = '#2c2418';
  ctx.fillRect(1180, 322, 44, 8);
  const glow = G.flags.lampLit;
  ctx.fillStyle = glow ? '#e8b64c' : '#6d6a5e';
  ctx.beginPath();
  ctx.moveTo(1188, 330);
  ctx.lineTo(1216, 330);
  ctx.lineTo(1212, 356);
  ctx.lineTo(1192, 356);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a6d3b';
  ctx.beginPath();
  ctx.arc(1202, 360, 3, 0, Math.PI * 2);
  ctx.fill();
  if (G.bellFlash > 0) {
    ctx.strokeStyle = `rgba(255, 220, 120, ${Math.min(1, G.bellFlash).toFixed(2)})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(1202, 344, 30, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function fireflies(ctx) {
  if (G.flags.lampLit) return; // the lamp's moths take over once it burns
  for (const f of G.fireflies) {
    const x = f.x + Math.sin(G.time * f.s + f.p) * 18;
    const y = f.y + Math.cos(G.time * f.s * 0.8 + f.p) * 10;
    const a = 0.25 + 0.45 * Math.abs(Math.sin(G.time * 1.5 + f.p * 3));
    ctx.fillStyle = `rgba(190, 255, 150, ${a.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(x, y, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
}

function objectiveBar(ctx) {
  ctx.save();
  ctx.fillStyle = 'rgba(10, 13, 32, 0.72)';
  ctx.fillRect(0, 0, G.W, 40);
  ctx.fillStyle = '#e8b64c';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('The Last Angkringan', 20, 27);
  ctx.fillStyle = '#d9d2bd';
  ctx.font = '16px Georgia, serif';
  ctx.textAlign = 'center';
  const goal = G.flags.lampLit
    ? 'The lamp burns — ring the ferry bell!'
    : 'Relight the hanging lamp before the night ferry leaves.';
  ctx.fillText(goal, G.W / 2 + 60, 26);
  ctx.fillStyle = '#8b93b8';
  ctx.font = '14px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(G.muted ? 'M — sound off' : 'M — sound on', G.W - 20, 26);
  ctx.restore();
}

function hoverLabel(ctx, label) {
  if (!label || G.dialogue) return;
  ctx.save();
  ctx.font = 'bold 17px Georgia, serif';
  const w = ctx.measureText(label).width + 28;
  const x = Math.max(12, Math.min(G.W - w - 12, (G.mouse?.x ?? G.W / 2) - w / 2));
  const y = (G.mouse?.y ?? 600) - 44;
  ctx.fillStyle = 'rgba(12, 16, 38, 0.92)';
  ctx.strokeStyle = '#c9a35f';
  ctx.lineWidth = 1.5;
  roundRect(ctx, x, y, w, 30, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#f3ead2';
  ctx.textAlign = 'center';
  ctx.fillText(label, x + w / 2, y + 21);
  ctx.restore();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function toastLine(ctx) {
  const t = G.toast;
  if (!t || G.time > t.until) return;
  ctx.save();
  ctx.font = 'italic 18px Georgia, serif';
  const w = ctx.measureText(t.text).width + 30;
  const x = (G.W - w) / 2;
  const y = 600;
  ctx.fillStyle = 'rgba(12, 16, 38, 0.85)';
  roundRect(ctx, x, y, w, 32, 8);
  ctx.fill();
  ctx.fillStyle = '#e8e2d0';
  ctx.textAlign = 'center';
  ctx.fillText(t.text, G.W / 2, y + 22);
  ctx.restore();
}

function vignette(ctx) {
  const g = ctx.createRadialGradient(640, 360, 300, 640, 360, 760);
  g.addColorStop(0, 'rgba(0, 0, 0, 0)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0.35)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, G.W, G.H);
}

/** Paint the whole stall scene, in back-to-front order. */
export function drawStall(ctx, hoverText) {
  sky(ctx);
  seaAndRoad(ctx);
  stringLights(ctx);
  crateAndBench(ctx);
  cart(ctx);
  brazierAndKettle(ctx);
  ferryBell(ctx);
  drawCat(ctx);
  drawDarno(ctx);
  lamp(ctx);
  drawRara(ctx);
  fireflies(ctx);
  objectiveBar(ctx);
  toastLine(ctx);
  hoverLabel(ctx, hoverText);
  vignette(ctx);
}
