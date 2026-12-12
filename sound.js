window.MathApp = window.MathApp || {};

window.MathApp.Sound = (function () {
  let ctx = null;
  let enabled = true;

  function getCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        ctx = new AudioCtx();
      }
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration, type, delay, gainVal) {
    const c = getCtx();
    if (!c) return;
    const now = c.currentTime + (delay || 0);
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(gainVal || 0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    setEnabled(val) {
      enabled = Boolean(val);
    },
    isEnabled() {
      return enabled;
    },
    click() {
      tone(520, 0.045, 'triangle', 0, 0.06);
    },
    correct() {
      tone(523.25, 0.12, 'sine', 0, 0.15);
      tone(659.25, 0.14, 'sine', 0.09, 0.15);
      tone(783.99, 0.22, 'sine', 0.18, 0.16);
    },
    wrong() {
      tone(260, 0.14, 'triangle', 0, 0.11);
      tone(210, 0.18, 'triangle', 0.11, 0.1);
    },
    fanfare() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        tone(n, 0.22, 'sine', idx * 0.11, 0.16);
      });
    }
  };
})();
