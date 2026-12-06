// Screenshot setups for The Last Angkringan. `?shot=` in the page URL puts the
// game into a fixed, deterministic state for a real render: the cover, a
// mid-puzzle moment, the lamp lit, and the ending. Time is frozen in these
// states so every capture of the same shot looks the same.
import { G, say, setFlag, addItem, removeItem } from './state.js';
import { talkToDarno } from './dialogue.js';

export function applyShot() {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (!shot) return null;
  G.frozen = true;
  G.time = 6.5; // a settled moment: the moon up, the fireflies out
  if (shot === 'cover') {
    // The opening frame: lamp dark, brazier cold, Pak Darno talking, two objects.
    G.rara.x = 660;
    G.rara.tx = 660;
    G.hovered = 'lamp';
    talkToDarno();
    return 'cover';
  }
  if (shot === 'play') {
    // Mid-puzzle: tea served, Mochi fed, the crate open, oil in hand.
    setFlag('brazierLit');
    setFlag('teaMade');
    setFlag('teaServed');
    setFlag('catFed');
    setFlag('crateOpen');
    G.cat.onCrate = false;
    G.cat.x = 985;
    removeItem('tea');
    addItem({ id: 'oil', name: 'Oil can', blurb: 'Grandmother\u2019s oil can, still half full.' });
    G.rara.x = 380;
    G.rara.tx = 380;
    G.hovered = 'crate';
    say('Rara', 'The oil can — at last! Now the lamp can burn again.', [
      { speaker: 'Pak Darno', text: 'Oil it, light it, and this whole road will find its way home.' },
    ]);
    return 'play';
  }
  if (shot === 'lit') {
    // The turning point: the lamp burns, the moths dance, the road glows.
    setFlag('brazierLit');
    setFlag('teaMade');
    setFlag('teaServed');
    setFlag('catFed');
    setFlag('crateOpen');
    setFlag('lampOiled');
    setFlag('lampLit');
    G.cat.onCrate = false;
    G.cat.x = 985;
    removeItem('tea');
    removeItem('oil');
    addItem({ id: 'token', name: 'Ferry token', blurb: 'Pak Darno\u2019s old ferry token, worn smooth.' });
    G.rara.x = 620;
    G.rara.tx = 620;
    G.hovered = 'lamp';
    say('Rara', 'It burns! Warm and steady — the moths are already dancing around it.', [
      { speaker: 'Pak Darno', text: 'Take my old ferry token, child — you have earned the ride home.' },
      { speaker: 'Pak Darno', text: 'Ring the bell, child. Let the ferry know we\u2019re still open.' },
    ]);
    return 'lit';
  }
  if (shot === 'ending') {
    // The dock: the ferry comes in under Rara's light.
    setFlag('brazierLit');
    setFlag('teaMade');
    setFlag('teaServed');
    setFlag('catFed');
    setFlag('crateOpen');
    setFlag('lampOiled');
    setFlag('lampLit');
    setFlag('bellRung');
    setFlag('ending');
    G.cat.onCrate = false;
    G.cat.x = 985;
    G.scene = 'dock';
    say(
      'Pak Darno',
      'There she is — the night ferry, right on time, guided by your light.',
      [{ speaker: 'Rara', text: 'The last angkringan stays open one more night.' }],
    );
    return 'ending';
  }
  return null;
}
