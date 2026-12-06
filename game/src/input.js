// Mouse and keyboard for The Last Angkringan. Click walks and uses, right-click
// looks, Tab cycles the hotspots, Enter uses the focused one, number keys pick
// inventory objects, M mutes, and Escape closes a dialogue or puts an object down.
import { G, advanceDialogue } from './state.js';
import { HOTSPOTS, hotspotAt, walkToAndDo, examineHotspot, talkHotspot, labelFor } from './hotspots.js';
import { itemAt, pickItem } from './inventory.js';
import { dialogueOpen } from './dialogue.js';
import { unlockAudio, clickBlip, setMuted } from './sound.js';
import { restart } from './puzzle.js';

function toGameCoords(event, canvas) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * G.W,
    y: ((event.clientY - rect.top) / rect.height) * G.H,
  };
}

export function bindInput(canvas) {
  canvas.addEventListener('pointermove', (event) => {
    const p = toGameCoords(event, canvas);
    G.mouse = p;
    if (G.scene !== 'stall') return;
    G.hovered = hotspotAt(p.x, p.y)?.id ?? null;
    canvas.style.cursor = G.hovered ? 'pointer' : 'default';
  });

  canvas.addEventListener('pointerdown', (event) => {
    unlockAudio();
    const p = toGameCoords(event, canvas);
    G.mouse = p;
    // The dock scene: any click starts the night over.
    if (G.scene === 'dock') {
      if (G.dialogue) {
        advanceDialogue();
      } else {
        restart();
      }
      return;
    }
    // A dialogue is open: any click steps through it.
    if (dialogueOpen()) {
      advanceDialogue();
      clickBlip();
      return;
    }
    // The inventory strip answers first.
    const slot = itemAt(p.x, p.y);
    if (slot) {
      pickItem(slot.item.id);
      return;
    }
    const h = hotspotAt(p.x, p.y);
    if (!h) {
      // An empty click is a walk order: Rara strolls over, nothing more.
      G.rara.tx = Math.max(60, Math.min(G.W - 60, p.x));
      G.rara.walking = true;
      G.pendingAction = null;
      return;
    }
    if (event.button === 2) {
      examineHotspot(h);
      return;
    }
    clickBlip();
    walkToAndDo(h);
  });

  canvas.addEventListener('contextmenu', (event) => event.preventDefault());

  window.addEventListener('keydown', (event) => {
    unlockAudio();
    if (event.key === 'm' || event.key === 'M') {
      setMuted(!G.muted);
      return;
    }
    if (G.scene === 'dock') {
      if (event.key === 'Enter' || event.key === ' ') {
        if (G.dialogue) advanceDialogue();
        else restart();
      }
      return;
    }
    if (event.key === 'Escape') {
      if (G.dialogue) {
        advanceDialogue();
      } else if (G.selected) {
        G.selected = null;
      }
      return;
    }
    if (dialogueOpen()) {
      if (event.key === 'Enter' || event.key === ' ') advanceDialogue();
      return;
    }
    if (event.key === 'Tab') {
      event.preventDefault();
      const ids = HOTSPOTS.map((h) => h.id);
      const i = ids.indexOf(G.focused ?? '');
      G.focused = ids[(i + 1) % ids.length];
      G.hovered = G.focused;
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      const h = HOTSPOTS.find((x) => x.id === (G.focused ?? G.hovered));
      if (h) walkToAndDo(h);
      return;
    }
    const num = Number.parseInt(event.key, 10);
    if (num >= 1 && num <= G.inventory.length) {
      pickItem(G.inventory[num - 1].id);
    }
  });
}

/** The label the scene shows under the cursor right now. */
export function currentHoverLabel() {
  if (G.scene !== 'stall') return null;
  const h = HOTSPOTS.find((x) => x.id === (G.hovered ?? G.focused));
  return labelFor(h ?? null);
}
