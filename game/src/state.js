// Shared game state for The Last Angkringan — one object every module reads and
// writes, so the scene, the characters, the puzzle and the dialogue stay in sync.
// No DOM here: main.js attaches the canvas after the page loads.

/** Deterministic little RNG, so the painted sky is the same on every load. */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const G = {
  W: 1280,
  H: 720,
  canvas: null,
  ctx: null,
  scene: 'stall', // 'stall' | 'dock'
  time: 0, // seconds since the game started; frozen in screenshot mode
  frozen: false,
  muted: false,
  // Puzzle progress. Every flag is set by exactly one honest action.
  flags: {
    brazierLit: false,
    teaMade: false,
    teaServed: false,
    catFed: false,
    crateOpen: false,
    lampOiled: false,
    lampLit: false,
    bellRung: false,
    ending: false,
  },
  // The strip starts with exactly two objects, as the bounty asks.
  inventory: [
    { id: 'matches', name: 'Matchbox', blurb: 'A box of sulphur matches, three left.' },
    { id: 'tea', name: 'Jasmine tea', blurb: 'Grandmother\u2019s jasmine tea, folded in paper.' },
  ],
  selected: null, // inventory id, or null
  hovered: null, // hotspot id under the mouse, or null
  focused: null, // hotspot id picked by Tab, or null
  dialogue: null, // { speaker, text, queue: [{speaker, text}] } or null
  toast: null, // short examine line shown briefly, { text, until }
  rara: { x: 660, y: 470, tx: 660, walking: false, facing: -1, bob: 0 },
  cat: { x: 258, y: 442, onCrate: true, purr: 0 },
  moths: [],
  stars: [],
  fireflies: [],
  bellFlash: 0,
};

export function hasItem(id) {
  return G.inventory.some((it) => it.id === id);
}

export function addItem(item) {
  if (!hasItem(item.id)) G.inventory.push(item);
}

export function removeItem(id) {
  G.inventory = G.inventory.filter((it) => it.id !== id);
  if (G.selected === id) G.selected = null;
}

export function setFlag(name) {
  G.flags[name] = true;
}

/** Open a dialogue box; queue holds the lines that follow. */
export function say(speaker, text, queue = []) {
  G.dialogue = { speaker, text, queue: queue.slice() };
}

/** Advance the dialogue one line; returns true while a line is still showing. */
export function advanceDialogue() {
  if (!G.dialogue) return false;
  const next = G.dialogue.queue.shift();
  if (next) {
    G.dialogue = { speaker: next.speaker, text: next.text, queue: G.dialogue.queue };
    return true;
  }
  G.dialogue = null;
  return false;
}

/** A one-line examine note that fades after a few seconds. */
export function toast(text) {
  G.toast = { text, until: G.time + 4 };
}

/** Seed the sky: stars, fireflies and the moths that come when the lamp burns. */
export function seedSky() {
  const rnd = mulberry32(20261206);
  G.stars = [];
  for (let i = 0; i < 130; i += 1) {
    G.stars.push({
      x: rnd() * G.W,
      y: rnd() * 250,
      r: 0.6 + rnd() * 1.5,
      tw: rnd() * Math.PI * 2,
    });
  }
  G.fireflies = [];
  for (let i = 0; i < 14; i += 1) {
    G.fireflies.push({
      x: 60 + rnd() * (G.W - 120),
      y: 300 + rnd() * 180,
      p: rnd() * Math.PI * 2,
      s: 0.4 + rnd() * 0.7,
    });
  }
  G.moths = [];
  for (let i = 0; i < 9; i += 1) {
    G.moths.push({ a: (i / 9) * Math.PI * 2, r: 26 + (i % 3) * 14, s: 0.5 + (i % 4) * 0.2 });
  }
}
