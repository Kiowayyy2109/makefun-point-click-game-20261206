// Dialogue for The Last Angkringan: the box at the bottom of the screen, the
// lines Pak Darno says, and the memory that changes what he says. He remembers
// whether you served him tea, and whether the lamp is burning yet.
import { G, say } from './state.js';
import { chime } from './sound.js';

/** Pak Darno's opening, the first time you talk to him. */
function darnoFirstTalk() {
  say(
    'Pak Darno',
    'Hot tea first, child — your lamp is dying, and the ferry won\u2019t wait for the dark.',
    [
      { speaker: 'Rara', text: 'The oil is in the crate, but Mochi won\u2019t move off the lid.' },
      { speaker: 'Pak Darno', text: 'That cat guards your grandmother\u2019s crate like a lighthouse keeper. Feed her, and she\u2019ll let you in.' },
      { speaker: 'Rara', text: 'First the tea, then. The brazier needs a match.' },
    ],
  );
}

/** What Pak Darno says depends on what you have already done for him. */
export function talkToDarno() {
  const f = G.flags;
  if (!f.teaServed) {
    darnoFirstTalk();
    return;
  }
  if (!f.lampLit) {
    say(
      'Pak Darno',
      'Jasmine, just like your grandmother made it. She kept a dried fish in her apron for Mochi — there\u2019s one in my coat pocket. Take it.',
      [
        { speaker: 'Rara', text: 'Thank you, Pak. She\u2019ll move for a fish, I hope.' },
        { speaker: 'Pak Darno', text: 'She will. Then the oil, then the match — and this whole road will see your light again.' },
      ],
    );
    return;
  }
  say(
    'Pak Darno',
    'There she burns! The whole harbour can see us now. Your grandmother would be proud, child.',
    [{ speaker: 'Rara', text: 'Ring the bell, Pak. The ferry is coming home.' }],
  );
}

/** Rara's line when the lamp is lit and the story turns to the ferry. */
export function lampLitLine() {
  chime();
  say(
    'Rara',
    'It burns! Warm and steady — the moths are already dancing around it.',
    [
      { speaker: 'Pak Darno', text: 'Take my old ferry token, child — you have earned the ride home.' },
      { speaker: 'Pak Darno', text: 'Ring the bell, child. Let the ferry know we\u2019re still open.' },
    ],
  );
}

/** The closing lines on the dock, after the bell. */
export function endingLines() {
  say(
    'Pak Darno',
    'There she is — the night ferry, right on time, guided by your light.',
    [{ speaker: 'Rara', text: 'The last angkringan stays open one more night.' }],
  );
}

export function dialogueOpen() {
  return G.dialogue !== null;
}

/** Draw the dialogue box: speaker name, line, and a "click to continue" hint. */
export function drawDialogue(ctx) {
  const d = G.dialogue;
  if (!d) return;
  const x = 90;
  const y = 500;
  const w = G.W - 180;
  const h = 118;
  ctx.save();
  ctx.fillStyle = 'rgba(12, 16, 38, 0.92)';
  ctx.strokeStyle = '#c9a35f';
  ctx.lineWidth = 2;
  roundRect(ctx, x, y, w, h, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#e8b64c';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(d.speaker, x + 24, y + 32);
  ctx.fillStyle = '#f3ead2';
  ctx.font = '21px Georgia, serif';
  wrapText(ctx, d.text, x + 24, y + 64, w - 48, 28);
  ctx.fillStyle = '#8b93b8';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(d.queue.length > 0 ? 'click to continue ▸' : 'click to close ▸', x + w - 18, y + h - 12);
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

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let cy = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, cy);
      line = word;
      cy += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, cy);
}
