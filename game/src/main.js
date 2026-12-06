// Boot and game loop for The Last Angkringan. One canvas, one animation frame:
// advance Rara's walk, run the action she walked toward, then paint the scene
// in back-to-front order with the inventory strip and dialogue on top.
import { G, seedSky } from './state.js';
import { drawStall } from './scene.js';
import { drawDock } from './dock.js';
import { drawInventory } from './inventory.js';
import { drawDialogue } from './dialogue.js';
import { drawHotspotGlow, runPendingAction } from './hotspots.js';
import { updateRara } from './characters.js';
import { bindInput, currentHoverLabel } from './input.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
G.canvas = canvas;
G.ctx = ctx;
seedSky();

const shot = applyShot();
bindInput(canvas);

let last = performance.now();

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!G.frozen) {
    G.time += dt;
    if (G.bellFlash > 0) G.bellFlash = Math.max(0, G.bellFlash - dt);
  }
  const wasWalking = G.rara.walking;
  updateRara(dt);
  if (wasWalking && !G.rara.walking) runPendingAction();
  render();
  requestAnimationFrame(frame);
}

function render() {
  ctx.clearRect(0, 0, G.W, G.H);
  if (G.scene === 'dock') {
    drawDock(ctx);
    drawDialogue(ctx);
    return;
  }
  drawStall(ctx, currentHoverLabel());
  drawHotspotGlow(ctx);
  drawInventory(ctx);
  drawDialogue(ctx);
}

// Paint the first frame at once, so a screenshot never catches a blank canvas.
render();
window.__shotReady = true;
window.__game = G; // for play-testing: the live state, readable from the console
requestAnimationFrame(frame);
