// The puzzle: one honest chain, each step earned from the story, never from
// combining everything with everything. Matches light the brazier, the brazier
// brews the tea, the tea moves the fisherman, the fish moves the cat, the crate
// gives the oil, the oil and a match light the lamp, and the bell ends the night.
import { G, addItem, removeItem, hasItem, say, setFlag, toast } from './state.js';
import { lampLitLine, endingLines } from './dialogue.js';
import { chime, thud, bellRing, clickBlip } from './sound.js';

/** Click a hotspot with nothing in hand: talk, open, or look. */
export function interact(id) {
  const f = G.flags;
  if (id === 'darno') return; // talkToDarno handles him, via hotspots.js
  if (id === 'lamp') {
    if (f.lampLit) {
      toast('The lamp burns warm and steady. The moths dance around it.');
    } else if (f.lampOiled) {
      toast('The wick is oiled and ready — it only needs a match.');
    } else {
      toast('The lamp hangs dark. Its wick is dry; it needs oil first.');
    }
    return;
  }
  if (id === 'brazier') {
    if (f.brazierLit) {
      toast('The charcoal glows orange. The kettle can boil on it now.');
    } else {
      toast('Cold charcoal. A match would wake it up.');
    }
    return;
  }
  if (id === 'kettle') {
    if (f.teaMade) {
      toast('The kettle steams with jasmine tea. Pak Darno is waiting for his cup.');
    } else if (f.brazierLit) {
      toast('The water is warming. The jasmine tea leaves would brew here.');
    } else {
      toast('The kettle sits cold on a cold brazier.');
    }
    return;
  }
  if (id === 'crate') {
    if (f.crateOpen) {
      toast('The crate stands open. Grandmother\u2019s oil can is gone — it\u2019s in your basket now.');
    } else if (f.catFed) {
      setFlag('crateOpen');
      addItem({ id: 'oil', name: 'Oil can', blurb: 'Grandmother\u2019s oil can, still half full.' });
      chime();
      say('Rara', 'The oil can — at last! Now the lamp can burn again.', [
        { speaker: 'Pak Darno', text: 'Oil it, light it, and this whole road will find its way home.' },
      ]);
    } else {
      toast('Mochi sleeps on the lid, one ear up. She won\u2019t budge for anything — except maybe a fish.');
    }
    return;
  }
  if (id === 'cat') {
    if (f.catFed) {
      toast('Mochi purrs on the bench, full and happy, dreaming of the harbour.');
    } else {
      toast('Mochi sleeps curled on the crate, guarding it like a lighthouse keeper.');
    }
    return;
  }
  if (id === 'bell') {
    if (f.lampLit) {
      ringTheBell();
    } else {
      toast('The bell waits. The lamp must burn first, or the ferry will pass us by.');
    }
    return;
  }
}

/** Use an inventory object on a hotspot. Wrong pairs answer in the story's voice. */
export function useItemOn(itemId, hotspotId) {
  const f = G.flags;
  if (itemId === 'matches' && hotspotId === 'brazier') {
    if (f.brazierLit) {
      toast('The brazier already burns. Save the matches — the lamp will need one.');
      return;
    }
    setFlag('brazierLit');
    chime();
    say('Rara', 'The charcoal catches with a soft whoosh. The kettle can boil now.');
    return;
  }
  if (itemId === 'matches' && hotspotId === 'lamp') {
    if (f.lampLit) {
      toast('The lamp already burns bright.');
      return;
    }
    if (!f.lampOiled) {
      toast('The wick is dry — a match alone won\u2019t catch. It needs oil first.');
      thud();
      return;
    }
    setFlag('lampLit');
    addItem({ id: 'token', name: 'Ferry token', blurb: 'Pak Darno\u2019s old ferry token, worn smooth.' });
    lampLitLine();
    return;
  }
  if (itemId === 'matches' && hotspotId === 'kettle') {
    toast('The kettle is cold iron. It needs the brazier\u2019s heat, not a match.');
    return;
  }
  if (itemId === 'tea' && hotspotId === 'kettle') {
    if (!f.brazierLit) {
      toast('The water is cold. Light the brazier first, then brew.');
      return;
    }
    if (f.teaMade) {
      toast('The tea is already brewed. Serve it to Pak Darno while it\u2019s hot.');
      return;
    }
    setFlag('teaMade');
    removeItem('tea');
    addItem({ id: 'cup', name: 'Hot jasmine tea', blurb: 'A cup of jasmine tea, steaming.' });
    chime();
    say('Rara', 'Jasmine, just like grandmother made it. Pak Darno will love this.');
    return;
  }
  if (itemId === 'cup' && hotspotId === 'darno') {
    setFlag('teaServed');
    removeItem('cup');
    addItem({ id: 'fish', name: 'Dried fish', blurb: 'A dried fish from Pak Darno\u2019s coat pocket.' });
    chime();
    say(
      'Pak Darno',
      'Ah — jasmine, just like your grandmother made it. You\u2019ve earned this, child.',
      [
        { speaker: 'Rara', text: 'A dried fish? For Mochi, you mean.' },
        { speaker: 'Pak Darno', text: 'She guards that crate like a lighthouse keeper. Feed her, and she\u2019ll let you in.' },
      ],
    );
    return;
  }
  if (itemId === 'fish' && hotspotId === 'cat') {
    if (f.catFed) {
      toast('Mochi is already full, purring on the bench.');
      return;
    }
    setFlag('catFed');
    removeItem('fish');
    G.cat.onCrate = false;
    G.cat.x = 985;
    chime();
    say('Rara', 'Mochi takes the fish, purring — and hops down from the crate at last!');
    return;
  }
  if (itemId === 'oil' && hotspotId === 'lamp') {
    if (f.lampOiled) {
      toast('The lamp is already oiled.');
      return;
    }
    setFlag('lampOiled');
    removeItem('oil');
    chime();
    say('Rara', 'Oil in the lamp, wick soaked and ready. One match, and the night lights up.');
    return;
  }
  // Everything else: a gentle no, in the world's own words.
  const item = G.inventory.find((i) => i.id === itemId);
  const names = {
    lamp: 'the lamp',
    brazier: 'the brazier',
    kettle: 'the kettle',
    darno: 'Pak Darno',
    crate: 'the crate',
    cat: 'Mochi',
    bell: 'the bell',
  };
  toast(`That won\u2019t work — ${item ? item.name.toLowerCase() : 'that'} doesn\u2019t belong on ${names[hotspotId] ?? 'that'}.`);
  thud();
}

/** Right-click: a closer look at anything, in Rara's voice. */
export function examine(id) {
  const lines = {
    lamp: 'Grandmother\u2019s hanging lamp. Brass, glass, and a wick that has lit a thousand nights.',
    brazier: 'A clay brazier, full of charcoal. It smells faintly of last night\u2019s satay smoke.',
    kettle: 'A dented brass kettle. It has boiled tea for this whole road, one cup at a time.',
    darno: 'Pak Darno has fished this harbour for fifty years. He knows every tide by name.',
    crate: 'Grandmother\u2019s crate, painted with a faded lotus. Mochi has claimed it as her throne.',
    cat: 'Mochi, the ginger cat. She sleeps with one ear up and dreams of fish.',
    bell: 'The ferry bell. When it rings, the night ferry turns toward the light.',
  };
  toast(lines[id] ?? 'Nothing more to see here.');
  clickBlip();
}

/** The bell, once the lamp burns: the ferry comes home, and the night ends. */
function ringTheBell() {
  setFlag('bellRung');
  setFlag('ending');
  G.bellFlash = 1.4;
  bellRing();
  G.scene = 'dock';
  endingLines();
}

/** Back to the start, for the dock's "play again". */
export function restart() {
  G.scene = 'stall';
  G.flags = {
    brazierLit: false,
    teaMade: false,
    teaServed: false,
    catFed: false,
    crateOpen: false,
    lampOiled: false,
    lampLit: false,
    bellRung: false,
    ending: false,
  };
  G.inventory = [
    { id: 'matches', name: 'Matchbox', blurb: 'A box of sulphur matches, three left.' },
    { id: 'tea', name: 'Jasmine tea', blurb: 'Grandmother\u2019s jasmine tea, folded in paper.' },
  ];
  G.selected = null;
  G.dialogue = null;
  G.toast = null;
  G.rara.x = 660;
  G.rara.tx = 660;
  G.rara.walking = false;
  G.cat.onCrate = true;
  G.cat.x = 258;
}
