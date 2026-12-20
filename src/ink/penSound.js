// =====================================================================
// Subtle Fountain Pen Writing Sound (Web Audio API — zero external MP3s)
// Filtered pink-ish noise modulated gently by pen velocity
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
  let gainNode = null;
  let bandpass = null;
  let started = false;

  function ensureGraph() {
    if (started) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    try {
      ctx = new AudioCtx();
      // 2-second soft pink noise buffer for natural paper grain
      const sampleRate = ctx.sampleRate;
      const length = sampleRate * 2;
      const buffer = ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);

      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
        b6 = white * 0.115926;
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      // Highpass removes rumble; bandpass shapes crisp nib-on-paper texture
      const highpass = ctx.createBiquadFilter();
      highpass.type = 'highpass';
      highpass.frequency.value = 1400;

      bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.value = 3400;
      bandpass.Q.value = 1.6;

      gainNode = ctx.createGain();
      gainNode.gain.value = 0;

      source.connect(highpass);
      highpass.connect(bandpass);
      bandpass.connect(gainNode);
      gainNode.connect(ctx.destination);
      source.start();

      started = true;
      return true;
    } catch {
      return false;
    }
  }

  function unlock() {
    if (!enabled) return;
    if (!ensureGraph()) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }

  function setEnabled(next) {
    enabled = Boolean(next);
    saveSoundPref(enabled);
    if (enabled) {
      unlock();
    } else if (gainNode && ctx) {
      gainNode.gain.setTargetAtTime(0, ctx.currentTime, 0.04);
    }
    return enabled;
  }

  function toggle() {
    return setEnabled(!enabled);
  }

  // Called once per animation frame with active writing flag and pen speed
  function update(writing, speed) {
    if (!enabled || !started || !gainNode || !ctx || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const clampedSpeed = Math.min(1, Math.max(0, speed / 12));

    if (writing && clampedSpeed > 0.03) {
      const targetGain = 0.018 + clampedSpeed * 0.065;
      const targetFreq = 2600 + clampedSpeed * 2100;
      gainNode.gain.setTargetAtTime(targetGain, now, 0.035);
      bandpass.frequency.setTargetAtTime(targetFreq, now, 0.04);
    } else {
      gainNode.gain.setTargetAtTime(0, now, 0.06);
    }
  }

  return {
    isEnabled: () => enabled,
    toggle,
    unlock,
    update,
  };
}
