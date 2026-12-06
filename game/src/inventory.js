// The inventory strip: the row of objects Rara carries, drawn along the bottom
// of the screen. Click an object to pick it up, click again to put it down, then
// click a hotspot to use it there. Every object is drawn by hand on the canvas.
import { G } from './state.js';
import { clickBlip } from './sound.js';

export const STRIP = { x: 0, y: 636, w: 1280, h: 76 };

/** Slot rectangles, laid out from the left; used by input and by drawing. */
export function slotRects() {
  return G.inventory.map((item, i) => ({
    item,
    x: 24 + i * 92,
    y: STRIP.y + 10,
    w: 80,
    h: 56,
  }));
}

export function itemAt(px, py) {
  return slotRects().find((s) => px >= s.x && px <= s.x + s.w && py >= s.y && py <= s.y + s.h) || null;
}

export function pickItem(id) {
  G.selected = G.selected === id ? null : id;
  clickBlip();
}

export function drawInventory(ctx) {
  const { x, y, w, h } = STRIP;
  ctx.save();
  ctx.fillStyle = 'rgba(10, 13, 32, 0.88)';
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#c9a35f';
  ctx.fillRect(x, y, w, 2);
  ctx.fillStyle = '#8b93b8';
  ctx.font = 'italic 13px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(
    G.selected ? `Holding: ${G.inventory.find((i) => i.id === G.selected)?.name ?? ''} — click a hotspot to use it` : 'Click an object, then click where to use it',
    G.W - 24,
    y + 70,
  );
  for (const slot of slotRects()) {
    ctx.fillStyle = G.selected === slot.item.id ? 'rgba(232, 182, 76, 0.28)' : 'rgba(255, 255, 255, 0.06)';
    ctx.strokeStyle = G.selected === slot.item.id ? '#e8b64c' : '#5a6285';
    ctx.lineWidth = G.selected === slot.item.id ? 2.5 : 1.5;
    roundRect(ctx, slot.x, slot.y, slot.w, slot.h, 8);
    ctx.fill();
    ctx.stroke();
    drawItemIcon(ctx, slot.item.id, slot.x + slot.w / 2, slot.y + slot.h / 2 - 4);
    ctx.fillStyle = '#e8e2d0';
    ctx.font = '12px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(slot.item.name, slot.x + slot.w / 2, slot.y + slot.h - 6);
  }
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

/** Each object gets its own little painted icon. */
export function drawItemIcon(ctx, id, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  if (id === 'matches') {
    ctx.fillStyle = '#7a4a2b';
    ctx.fillRect(-14, -8, 28, 16);
    ctx.fillStyle = '#e8b64c';
    ctx.fillRect(10, -8, 4, 16);
    ctx.strokeStyle = '#f3ead2';
    ctx.lineWidth = 1.5;
    for (let i = -1; i <= 1; i += 1) {
      ctx.beginPath();
      ctx.moveTo(-8 + i * 7, -4);
      ctx.lineTo(-8 + i * 7, 6);
      ctx.stroke();
      ctx.fillStyle = '#c0392b';
      ctx.beginPath();
      ctx.arc(-8 + i * 7, -5, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (id === 'tea') {
    ctx.fillStyle = '#d9c9a3';
    ctx.beginPath();
    ctx.moveTo(-12, -8);
    ctx.lineTo(12, -8);
    ctx.lineTo(9, 10);
    ctx.lineTo(-9, 10);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#8a6d3b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-12, -2);
    ctx.lineTo(12, -2);
    ctx.stroke();
    ctx.fillStyle = '#5a7d4a';
    ctx.beginPath();
    ctx.ellipse(0, -11, 7, 3.5, -0.4, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'cup') {
    ctx.fillStyle = '#f3ead2';
    ctx.beginPath();
    ctx.moveTo(-11, -6);
    ctx.lineTo(11, -6);
    ctx.lineTo(8, 10);
    ctx.lineTo(-8, 10);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#c9a35f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(12, 0, 5, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(180, 120, 60, 0.8)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-4, -10);
    ctx.quadraticCurveTo(-7, -15, -4, -19);
    ctx.moveTo(3, -10);
    ctx.quadraticCurveTo(6, -15, 3, -19);
    ctx.stroke();
  } else if (id === 'fish') {
    ctx.fillStyle = '#c9a35f';
    ctx.beginPath();
    ctx.ellipse(0, 0, 14, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(12, 0);
    ctx.lineTo(20, -6);
    ctx.lineTo(20, 6);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#1a2038';
    ctx.beginPath();
    ctx.arc(-9, -2, 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8a6d3b';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-2, -5);
    ctx.lineTo(-2, 5);
    ctx.moveTo(3, -5);
    ctx.lineTo(3, 5);
    ctx.stroke();
  } else if (id === 'token') {
    // A worn brass ferry token: a circle with a star punched in it.
    ctx.fillStyle = '#c9a35f';
    ctx.beginPath();
    ctx.arc(0, 0, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8a6d3b';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#7a5a28';
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8b64c';
    ctx.beginPath();
    ctx.arc(0, 0, 2, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'oil') {
    ctx.fillStyle = '#3f6b4f';
    ctx.fillRect(-9, -6, 18, 16);
    ctx.fillStyle = '#2c4d38';
    ctx.fillRect(-4, -12, 8, 7);
    ctx.fillStyle = '#e8b64c';
    ctx.beginPath();
    ctx.moveTo(9, -2);
    ctx.lineTo(17, 2);
    ctx.lineTo(9, 6);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f3ead2';
    ctx.font = 'bold 9px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('OIL', 0, 6);
  }
  ctx.restore();
}
