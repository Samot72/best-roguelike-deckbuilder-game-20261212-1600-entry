// Tiny WebAudio synth: no audio files, everything is oscillators.
// Sound starts muted-safe: the context only opens after a user gesture.
let ctx = null;
let muted = false;
export function isMuted() { return muted; }
export function toggleMute() { muted = !muted; return muted; }
function ensureContext() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur, type = 'sine', gain = 0.12, slideTo = null, delay = 0) {
  if (muted) return;
  const ac = ensureContext();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  amp.gain.setValueAtTime(gain, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0); osc.stop(t0 + dur + 0.02);
}
export const sfx = {
  playCard() { tone(520, 0.12, 'triangle', 0.10, 780); },
  hit() { tone(160, 0.16, 'sawtooth', 0.14, 60); tone(90, 0.2, 'square', 0.08, 45); },
  block() { tone(240, 0.14, 'triangle', 0.12, 180); },
  poison() { tone(700, 0.25, 'sine', 0.08, 300); },
  heal() { tone(440, 0.2, 'sine', 0.09); tone(660, 0.28, 'sine', 0.09, null, 0.1); },
  coin() { tone(1180, 0.09, 'square', 0.05); tone(1560, 0.16, 'square', 0.05, null, 0.07); },
  hurt() { tone(220, 0.22, 'sawtooth', 0.13, 90); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.32, 'triangle', 0.11, null, i * 0.13)); },
  lose() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.4, 'triangle', 0.11, null, i * 0.17)); },
  click() { tone(660, 0.06, 'triangle', 0.06); },
};
