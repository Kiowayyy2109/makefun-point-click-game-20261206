// Hotspots: the places in the scene that answer back. Each one knows where it
// is, what to call itself, where Rara should stand to reach it, and what happens
// when she gets there — a look, a talk, or the puzzle's next step.
import { G } from './state.js';
import { talkToDarno } from './dialogue.js';
import { interact, useItemOn, examine } from './puzzle.js';

export const HOTSPOTS = [
  {
    id: 'lamp',
    name: 'Hanging oil lamp',
    rect: { x: 545, y: 330, w: 62, h: 72 },
    standX: 576,
    verb: (f) => (f.lampLit ? 'Look at the burning lamp' : f.lampOiled ? 'Light the lamp' : 'Look at the oil lamp'),
  },
  {
    id: 'brazier',
    name: 'Charcoal brazier',
    rect: { x: 790, y: 400, w: 100, h: 70 },
    standX: 838,
    verb: (f) => (f.brazierLit ? 'Look at the glowing brazier' : 'Light the brazier'),
  },
  {
    id: 'kettle',
    name: 'Brass kettle',
    rect: { x: 806, y: 380, w: 64, h: 50 },
    standX: 838,
    verb: (f) => (f.teaMade ? 'Look at the steaming kettle' : 'Brew the jasmine tea'),
  },
  {
    id: 'darno',
    name: 'Pak Darno, the old fisherman',
    rect: { x: 960, y: 330, w: 160, h: 140 },
    standX: 940,
    verb: () => 'Talk to Pak Darno',
  },
  {
    id: 'crate',
    name: "Grandmother's wooden crate",
    rect: { x: 180, y: 420, w: 150, h: 52 },
    standX: 340,
    verb: (f) => (f.crateOpen ? 'Look inside the crate' : 'Open the crate'),
  },
  {
    id: 'cat',
    name: 'Mochi the cat',
    rect: { x: 212, y: 404, w: 96, h: 40 },
    standX: 340,
    verb: () => 'Pet Mochi',
  },
  {
    id: 'bell',
    name: 'Ferry bell',
    rect: { x: 1176, y: 322, w: 52, h: 140 },
    standX: 1150,
    verb: (f) => (f.lampLit ? 'Ring the ferry bell' : 'Look at the ferry bell'),
  },
];

/** Where the cat is right now: on the crate until a fish moves her to the bench. */
function effectiveRect(h) {
  if (h.id === 'cat' && !G.cat.onCrate) return { x: 950, y: 440, w: 100, h: 36 };
  return h.rect;
}

export function hotspotAt(px, py) {
  // Where two hotspots overlap (the kettle sits on the brazier, Mochi sleeps
  // on the crate), the smaller one wins: the thing you can see on top.
  const hits = HOTSPOTS.filter((h) => {
    const r = effectiveRect(h);
    return px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h;
  });
  if (hits.length === 0) return null;
  return hits.reduce((a, b) => {
    const ra = effectiveRect(a);
    const rb = effectiveRect(b);
    return ra.w * ra.h <= rb.w * rb.h ? a : b;
  });
}

/** The label the cursor shows: what a click here will do right now. */
export function labelFor(h) {
  if (!h) return null;
  if (G.selected) {
    const item = G.inventory.find((i) => i.id === G.selected);
    return `Use ${item ? item.name : G.selected} on ${h.name}`;
  }
  return h.verb(G.flags);
}

/** Draw the soft glow that marks a hotspot as usable. */
export function drawHotspotGlow(ctx) {
  const id = G.hovered || G.focused;
  if (!id || G.dialogue) return;
  const h = HOTSPOTS.find((x) => x.id === id);
  if (!h) return;
  const pulse = 0.25 + 0.15 * Math.sin(G.time * 3);
  ctx.save();
  ctx.strokeStyle = `rgba(232, 182, 76, ${pulse + 0.35})`;
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 6]);
  ctx.strokeRect(h.rect.x - 4, h.rect.y - 4, h.rect.w + 8, h.rect.h + 8);
  ctx.restore();
}

/** Rara walks to the hotspot, then the action runs on arrival. */
export function walkToAndDo(h) {
  G.rara.tx = h.standX;
  G.rara.walking = true;
  G.pendingAction = { hotspot: h.id, item: G.selected };
  G.selected = null;
}

/** Run the action Rara was walking toward, now that she has arrived. */
export function runPendingAction() {
  const p = G.pendingAction;
  if (!p) return;
  G.pendingAction = null;
  if (p.item) {
    useItemOn(p.item, p.hotspot);
  } else if (p.hotspot === 'darno') {
    talkToDarno();
  } else {
    interact(p.hotspot);
  }
}

/** Right-click: a closer look, no walking needed. */
export function examineHotspot(h) {
  examine(h.id);
}

/** Talk is special: Darno's lines are the story's spine. */
export function talkHotspot(h) {
  if (h.id === 'darno') talkToDarno();
  else interact(h.id);
}

export function clearHover() {
  G.hovered = null;
}
