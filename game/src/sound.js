// All sound in The Last Angkringan is synthesised live with WebAudio — no audio
// files, no network. A click blip, a success chime, a soft error thud, crickets
// and the harbour's low wash. Nothing starts until the player first interacts,
// and M mutes everything.
import { G } from './state.js';

let audio = null;
let master = null;
let cricketTimer = null;

function ensureAudio() {
  if (audio) return true;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return false;
    audio = new Ctx();
    master = audio.createGain();
    master.gain.value = 0.5;
    master.connect(audio.destination);
    return true;
  } catch {
    return false;
  }
}

/** Call from the first pointer or key gesture; unlocks the context. */
export function unlockAudio() {
  if (ensureAudio() && audio.state === 'suspended') audio.resume().catch(() => {});
  startCrickets();
}

function tone(freq, start, dur, type = 'sine', vol = 0.2) {
  if (!ensureAudio() || G.muted) return;
  const t = audio.currentTime + start;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(vol, t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain);
  gain.connect(master);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export function clickBlip() {
  tone(880, 0, 0.07, 'triangle', 0.12);
}

export function chime() {
  // A small pentatonic lift: E5, G5, B5, E6.
  [659.25, 783.99, 987.77, 1318.5].forEach((f, i) => tone(f, i * 0.09, 0.5, 'sine', 0.16));
}

export function thud() {
  tone(110, 0, 0.25, 'sine', 0.22);
  tone(55, 0, 0.3, 'triangle', 0.18);
}

export function bellRing() {
  tone(1244, 0, 1.4, 'sine', 0.2);
  tone(1864, 0.02, 1.1, 'sine', 0.08);
  tone(622, 0.05, 1.2, 'sine', 0.1);
}

function startCrickets() {
  if (cricketTimer || !ensureAudio()) return;
  const chirp = () => {
    if (!G.muted && !document.hidden) {
      const base = 4200 + Math.random() * 800;
      tone(base, 0, 0.05, 'sine', 0.02);
      tone(base * 1.02, 0.07, 0.04, 'sine', 0.015);
    }
    cricketTimer = window.setTimeout(chirp, 700 + Math.random() * 1800);
  };
  cricketTimer = window.setTimeout(chirp, 900);
}

export function setMuted(muted) {
  G.muted = muted;
  if (master) master.gain.value = muted ? 0 : 0.5;
}
