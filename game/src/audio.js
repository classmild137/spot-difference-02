// audio.js — tiny WebAudio music box. No files, no network: every sound is
// synthesised, so the game stays a handful of static files.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensure(); if (!ac || muted) return;
  const o = ac.createOscillator(); const g = ac.createGain();
  o.type = type; o.frequency.value = freq;
  const t = ac.currentTime + at;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ac.destination);
  o.start(t); o.stop(t + dur + 0.05);
}

export function setMuted(m) { muted = m; }
export function isMuted() { return muted; }

// A find climbs the music-box scale with your streak.
export function foundSound(streak = 1) {
  const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];
  const base = scale[Math.min(streak - 1, scale.length - 1)];
  tone(base, 0, 0.5, 'sine', 0.2);
  tone(base * 2, 0.02, 0.34, 'sine', 0.07);
  tone(base * 1.5, 0.09, 0.42, 'triangle', 0.1);
}

export function wrongSound() {
  tone(196, 0, 0.28, 'triangle', 0.14);
  tone(185, 0.1, 0.34, 'triangle', 0.12);
}

export function hintSound() {
  tone(1567.98, 0, 0.6, 'sine', 0.08);
  tone(2093, 0.14, 0.7, 'sine', 0.06);
}

export function tickSound() { tone(1174.66, 0, 0.09, 'square', 0.035); }

export function winSound() {
  [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.51].forEach((f, i) =>
    tone(f, i * 0.13, 0.65, 'sine', 0.17));
  tone(261.63, 0, 1.4, 'triangle', 0.08);
}

export function loseSound() {
  [392, 349.23, 311.13, 261.63].forEach((f, i) => tone(f, i * 0.22, 0.7, 'triangle', 0.13));
}

export function clickSound() { tone(880, 0, 0.08, 'sine', 0.06); }
