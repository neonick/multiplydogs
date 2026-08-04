let ctx = null;
let enabled = true;

function tone(freq, delay = 0, dur = 0.15, type = 'sine', vol = 0.18) {
  if (!enabled) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    const t0 = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    o.connect(g).connect(ctx.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.05);
  } catch { /* аудио — не критично */ }
}

export const sfx = {
  tap() { tone(880, 0, 0.05, 'sine', 0.06); },
  correct() { tone(523.25, 0, 0.12); tone(659.25, 0.09, 0.12); tone(783.99, 0.18, 0.22); },
  wrong() { tone(196, 0, 0.28, 'triangle', 0.12); },
  hint() { tone(587.33, 0, 0.1); tone(739.99, 0.08, 0.14); },
  unlock() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.12, 0.3, 'triangle', 0.2));
    tone(1318.5, 0.5, 0.5, 'sine', 0.12);
  },
  hug() { tone(392, 0, 0.2, 'sine', 0.15); tone(523.25, 0.1, 0.3, 'sine', 0.15); },
};

export function initAudio() {
  const unlock = () => {
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') ctx.resume();
    } catch { /* ок */ }
  };
  document.addEventListener('pointerdown', unlock, { once: true });
}

export function setSoundEnabled(b) {
  enabled = b;
}
