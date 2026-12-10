/**
 * Modul efek suara lembut opsional berbasis Web Audio API murni.
 *
 * Ketentuan:
 * - Default WAJIB nonaktif (`enabled = false`).
 * - Tidak menggunakan file audio eksternal dan tidak membuat AudioContext sebelum
 *   pengguna mengaktifkan sakelar audio secara eksplisit.
 * - Aman dipanggil pada lingkungan Node.js maupun peramban tanpa dukungan Web Audio API.
 */

function defaultGetAudioContextClass() {
  if (typeof globalThis === 'undefined') {
    return null;
  }
  return globalThis.AudioContext || globalThis.webkitAudioContext || null;
}

/**
 * Membuat pengelola efek suara terisolasi yang mudah diuji dengan dependency injection.
 *
 * @param {{
 *   getAudioContextClass?: () => (typeof AudioContext | null),
 *   now?: () => number
 * }} [deps]
 */
export function createSoundManager(deps = {}) {
  const getAudioContextClass =
    typeof deps.getAudioContextClass === 'function'
      ? deps.getAudioContextClass
      : defaultGetAudioContextClass;

  let enabled = false;
  let audioCtx = null;
  const activeNodes = new Set();

  function cleanupNodePair(osc, gain) {
    activeNodes.delete(entryFor(osc, gain));
    try {
      if (osc && typeof osc.disconnect === 'function') {
        osc.disconnect();
      }
    } catch {
      // Abaikan error pembersihan node audio
    }
    try {
      if (gain && typeof gain.disconnect === 'function') {
        gain.disconnect();
      }
    } catch {
      // Abaikan error pembersihan gain node
    }
  }

  function entryFor(osc, gain) {
    for (const item of activeNodes) {
      if (item.osc === osc && item.gain === gain) {
        return item;
      }
    }
    return null;
  }

  function isSupported() {
    try {
      return typeof getAudioContextClass() === 'function';
    } catch {
      return false;
    }
  }

  function ensureContext() {
    if (audioCtx) {
      if (audioCtx.state === 'suspended' && typeof audioCtx.resume === 'function') {
        try {
          const resumeResult = audioCtx.resume();
          if (resumeResult && typeof resumeResult.catch === 'function') {
            resumeResult.catch(() => {});
          }
        } catch {
          // Abaikan penolakan resume dari browser
        }
      }
      return audioCtx;
    }

    const AudioCtxClass = getAudioContextClass();
    if (typeof AudioCtxClass !== 'function') {
      return null;
    }

    try {
      audioCtx = new AudioCtxClass();
      if (audioCtx && audioCtx.state === 'suspended' && typeof audioCtx.resume === 'function') {
        const resumeResult = audioCtx.resume();
        if (resumeResult && typeof resumeResult.catch === 'function') {
          resumeResult.catch(() => {});
        }
      }
      return audioCtx;
    } catch {
      audioCtx = null;
      return null;
    }
  }

  function stopAllSounds() {
    for (const item of [...activeNodes]) {
      activeNodes.delete(item);
      try {
        if (item.gain && item.gain.gain && audioCtx && typeof item.gain.gain.setValueAtTime === 'function') {
          item.gain.gain.setValueAtTime(0, audioCtx.currentTime || 0);
        }
      } catch {
        // Abaikan error penghentian gain
      }
      try {
        if (item.osc && typeof item.osc.stop === 'function') {
          item.osc.stop();
        }
      } catch {
        // Abaikan error jika oscillator sudah berhenti
      }
      try {
        if (item.osc && typeof item.osc.disconnect === 'function') {
          item.osc.disconnect();
        }
      } catch {
        // Abaikan error disconnect oscillator
      }
      try {
        if (item.gain && typeof item.gain.disconnect === 'function') {
          item.gain.disconnect();
        }
      } catch {
        // Abaikan error disconnect gain
      }
    }

    if (audioCtx && audioCtx.state === 'running' && typeof audioCtx.suspend === 'function') {
      try {
        const suspendResult = audioCtx.suspend();
        if (suspendResult && typeof suspendResult.catch === 'function') {
          suspendResult.catch(() => {});
        }
      } catch {
        // Abaikan error suspend
      }
    }
  }

  function setEnabled(nextEnabled) {
    const wantsEnabled = Boolean(nextEnabled);
    if (!wantsEnabled) {
      enabled = false;
      stopAllSounds();
      return { enabled: false, supported: isSupported(), error: false };
    }

    if (!isSupported()) {
      enabled = false;
      return { enabled: false, supported: false, error: false };
    }

    const ctx = ensureContext();
    if (!ctx) {
      enabled = false;
      return { enabled: false, supported: false, error: true };
    }

    enabled = true;
    return { enabled: true, supported: true, error: false };
  }

  function toggle() {
    return setEnabled(!enabled);
  }

  function scheduleTone({ frequency, startOffset = 0, duration = 0.1, peakGain = 0.028 }) {
    if (!enabled) {
      return false;
    }

    const ctx = ensureContext();
    if (!ctx || typeof ctx.createOscillator !== 'function' || typeof ctx.createGain !== 'function') {
      return false;
    }

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const baseTime = typeof ctx.currentTime === 'number' ? ctx.currentTime : 0;
      const startTime = baseTime + startOffset;
      const attackEnd = startTime + Math.min(0.02, duration * 0.35);
      const stopTime = startTime + duration;

      osc.type = 'sine';
      if (osc.frequency && typeof osc.frequency.setValueAtTime === 'function') {
        osc.frequency.setValueAtTime(frequency, startTime);
      } else if (osc.frequency) {
        osc.frequency.value = frequency;
      }

      if (gain.gain && typeof gain.gain.setValueAtTime === 'function') {
        gain.gain.setValueAtTime(0.0001, startTime);
        if (typeof gain.gain.linearRampToValueAtTime === 'function') {
          gain.gain.linearRampToValueAtTime(peakGain, attackEnd);
        }
        if (typeof gain.gain.exponentialRampToValueAtTime === 'function') {
          gain.gain.exponentialRampToValueAtTime(0.0001, stopTime);
        } else if (typeof gain.gain.linearRampToValueAtTime === 'function') {
          gain.gain.linearRampToValueAtTime(0.0001, stopTime);
        }
      }

      osc.connect(gain);
      if (ctx.destination) {
        gain.connect(ctx.destination);
      }

      const record = { osc, gain };
      activeNodes.add(record);
      osc.onended = () => {
        cleanupNodePair(osc, gain);
      };

      osc.start(startTime);
      osc.stop(stopTime);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Ketukan nada lembut saat pengguna memilih opsi refleksi atau strategi.
   */
  function playSelectTone() {
    if (!enabled) {
      return false;
    }
    return scheduleTone({ frequency: 528, startOffset: 0, duration: 0.085, peakGain: 0.024 });
  }

  /**
   * Akor singkat yang hangat ketika ringkasan hasil skor muncul.
   */
  function playResultChord() {
    if (!enabled) {
      return false;
    }
    const notes = [
      { frequency: 392.0, startOffset: 0, duration: 0.34, peakGain: 0.02 },
      { frequency: 493.88, startOffset: 0.045, duration: 0.32, peakGain: 0.018 },
      { frequency: 587.33, startOffset: 0.09, duration: 0.3, peakGain: 0.016 },
    ];
    return notes.every((note) => scheduleTone(note));
  }

  /**
   * Nada lembut dua langkah ketika timer jeda mikro 90 detik selesai.
   */
  function playTimerCompleteTone() {
    if (!enabled) {
      return false;
    }
    const first = scheduleTone({ frequency: 523.25, startOffset: 0, duration: 0.22, peakGain: 0.024 });
    const second = scheduleTone({
      frequency: 659.25,
      startOffset: 0.16,
      duration: 0.3,
      peakGain: 0.024,
    });
    return first && second;
  }

  function isEnabled() {
    return enabled;
  }

  function getActiveNodeCount() {
    return activeNodes.size;
  }

  return {
    isEnabled,
    isSupported,
    setEnabled,
    toggle,
    playSelectTone,
    playResultChord,
    playTimerCompleteTone,
    stopAllSounds,
    getActiveNodeCount,
  };
}

let defaultManager = createSoundManager();

export function isSoundEnabled() {
  return defaultManager.isEnabled();
}

export function isAudioSupported() {
  return defaultManager.isSupported();
}

export function setSoundEnabled(nextEnabled) {
  return defaultManager.setEnabled(nextEnabled);
}

export function toggleSound() {
  return defaultManager.toggle();
}

export function playSelectTone() {
  return defaultManager.playSelectTone();
}

export function playResultChord() {
  return defaultManager.playResultChord();
}

export function playTimerCompleteTone() {
  return defaultManager.playTimerCompleteTone();
}

export function stopAllSounds() {
  defaultManager.stopAllSounds();
}

export function resetSoundManagerForTest() {
  defaultManager.stopAllSounds();
  defaultManager = createSoundManager();
}
