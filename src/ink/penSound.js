// =====================================================================
// Subtle Fountain Pen Writing Sound (Web Audio API — zero external MP3s)
// Strict idle-silence gating: gain stays at 0 unless actively scrolling or drawing
// Muted by default; preference persisted in localStorage
// =====================================================================

const SOUND_KEY = 'ink-portfolio-pen-sound';

function loadSoundPref() {
  try {
    return window.localStorage.getItem(SOUND_KEY) === 'on';
  } catch {
    return false;
  }
}

function saveSoundPref(enabled) {
  try {
    window.localStorage.setItem(SOUND_KEY, enabled ? 'on' : 'off');
  } catch {
    // Ignore storage access errors
  }
}

export function createPenSound() {
  let enabled = loadSoundPref();
  let ctx = null;
  let sourceNode = null;
  let gainNode = null;
  let bandpass = null;
  let stopTimer = 0;

  function teardownSource() {
    clearTimeout(stopTimer);
    if (sourceNode) {
      try {
        sourceNode.stop();
        sourceNode.disconnect();
      } catch {
        // Already stopped
      }
      sourceNode = null;
    }
    if (bandpass) {
      try { bandpass.disconnect(); } catch {}
      bandpass = null;
    }
    if (gainNode) {
      try { gainNode.disconnect(); } catch {}
      gainNode = null;
    }
  }

  function silenceImmediately(tc = 0.03) {
    clearTimeout(stopTimer);
    if (!ctx || !gainNode) return;
    const now = ctx.currentTime;
    gainNode.gain.cancelScheduledValues(now);
    gainNode.gain.setTargetAtTime(0, now, tc);
  }

  function scheduleStop(delayMs = 90) {
    clearTimeout(stopTimer);
    stopTimer = window.setTimeout(() => {
      silenceImmediately(0.03);
    }, delayMs);
  }

  function ensureGraph() {
    if (sourceNode && ctx && gainNode && bandpass) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    try {
      teardownSource();
      if (!ctx) ctx = new AudioCtx();

      const sampleRate = ctx.sampleRate;
      const length = sampleRate * 2;
      const buffer = ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);

      // Healthy pink/white blend (~0.35 peak) so laptop speakers reproduce it clearly
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        const pink = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.14;
        b6 = white * 0.115926;
        data[i] = Math.max(-0.9, Math.min(0.9, pink * 0.72 + white * 0.14));
      }

      sourceNode = ctx.createBufferSource();
      sourceNode.buffer = buffer;
      sourceNode.loop = true;

      bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.value = 2650;
      bandpass.Q.value = 1.2;

      gainNode = ctx.createGain();
      gainNode.gain.value = 0; // Strictly silent by default

      sourceNode.connect(bandpass);
      bandpass.connect(gainNode);
      gainNode.connect(ctx.destination);
      sourceNode.start();
      return true;
    } catch {
      return false;
    }
  }

  function playConfirmationScratch() {
    if (!ctx || !gainNode || !bandpass || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    bandpass.frequency.setTargetAtTime(2800, now, 0.01);
    gainNode.gain.cancelScheduledValues(now);
    gainNode.gain.setValueAtTime(0.0001, now);
    gainNode.gain.linearRampToValueAtTime(0.16, now + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
    scheduleStop(95);
  }

  async function unlock() {
    if (!enabled) return;
    if (!ensureGraph()) return;
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        // Ignore resume errors
      }
    }
  }

  async function setEnabled(next) {
    enabled = Boolean(next);
    saveSoundPref(enabled);
    if (enabled) {
      await unlock();
      playConfirmationScratch();
    } else {
      silenceImmediately(0.02);
    }
    return enabled;
  }

  async function toggle() {
    return setEnabled(!enabled);
  }

  // Trigger only on active scroll change (|deltaY| > 1px)
  function triggerScrollScratch(deltaY) {
    if (!enabled || !sourceNode || !gainNode || !ctx || ctx.state !== 'running') return;
    if (Math.abs(deltaY) <= 1) return;

    const norm = Math.min(1, Math.max(0.18, Math.abs(deltaY) / 90));
    const now = ctx.currentTime;
    bandpass.frequency.setTargetAtTime(2250 + norm * 900, now, 0.025);
    gainNode.gain.cancelScheduledValues(now);
    gainNode.gain.setTargetAtTime(0.12 + norm * 0.1, now, 0.02);
    scheduleStop(90);
  }

  // Trigger only while actively dragging/drawing on the hero canvas
  function triggerDrawScratch(speed = 5) {
    if (!enabled || !sourceNode || !gainNode || !ctx || ctx.state !== 'running') return;
    const norm = Math.min(1, Math.max(0.2, speed / 10));
    const now = ctx.currentTime;
    bandpass.frequency.setTargetAtTime(2350 + norm * 850, now, 0.02);
    gainNode.gain.cancelScheduledValues(now);
    gainNode.gain.setTargetAtTime(0.12 + norm * 0.08, now, 0.02);
    scheduleStop(90);
  }

  function stop() {
    silenceImmediately(0.03);
  }

  return {
    isEnabled: () => enabled,
    getState: () => (ctx ? ctx.state : 'uninitialized'),
    toggle,
    unlock,
    triggerScrollScratch,
    triggerDrawScratch,
    stop,
  };
}
