// Kõnele A2 — Web Audio Sound Effects & Estonian Speech Synthesis (et-EE)

(function () {
  let audioCtx = null;
  let estonianVoice = null;
  let voicesLoaded = false;

  function ensureAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function isSoundOn() {
    return window.KoneleStore ? window.KoneleStore.getState().settings.soundEnabled : true;
  }

  function playTone(freq, startOffset, duration, type = 'sine', peakGain = 0.14) {
    if (!isSoundOn()) return;
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime + startOffset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {
      // ignore audio errors
    }
  }

  function pickEstonianVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;
    voicesLoaded = true;
    // Exact et-EE first, then any et*
    const exact = voices.find((v) => v.lang && v.lang.toLowerCase().replace('_', '-') === 'et-ee');
    if (exact) return exact;
    const partial = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('et'));
    if (partial) return partial;
    // Finnish voice is phonetically very close as a fallback if Estonian isn't installed on desktop
    const finnish = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('fi'));
    return finnish || null;
  }

  if ('speechSynthesis' in window) {
    estonianVoice = pickEstonianVoice();
    window.speechSynthesis.onvoiceschanged = () => {
      estonianVoice = pickEstonianVoice();
    };
  }

  window.KoneleAudio = {
    unlock() {
      ensureAudioCtx();
      if (!voicesLoaded) estonianVoice = pickEstonianVoice();
    },

    playTap() {
      playTone(540, 0, 0.045, 'triangle', 0.06);
    },

    playCorrect(combo = 1) {
      const boost = Math.min(combo - 1, 5) * 28;
      playTone(523.25 + boost, 0, 0.14, 'triangle', 0.14);
      playTone(659.25 + boost, 0.08, 0.22, 'triangle', 0.16);
    },

    playWrong() {
      playTone(260, 0, 0.15, 'sawtooth', 0.08);
      playTone(215, 0.11, 0.22, 'sawtooth', 0.08);
    },

    playMatch() {
      playTone(698.46, 0, 0.09, 'sine', 0.11);
      playTone(880.0, 0.06, 0.14, 'sine', 0.12);
    },

    playComplete() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => playTone(n, i * 0.09, 0.26, 'triangle', 0.15));
    },

    hasNativeEstonianVoice() {
      if (!('speechSynthesis' in window)) return false;
      const voices = window.speechSynthesis.getVoices() || [];
      return voices.some((v) => v.lang && v.lang.toLowerCase().startsWith('et'));
    },

    speak(text, slow = false) {
      if (!text || !('speechSynthesis' in window)) return false;
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        if (!estonianVoice) estonianVoice = pickEstonianVoice();
        if (estonianVoice) utter.voice = estonianVoice;
        utter.lang = 'et-EE';
        utter.rate = slow ? 0.65 : 0.94;
        utter.pitch = 1.02;
        window.speechSynthesis.speak(utter);
        return true;
      } catch {
        return false;
      }
    },

    stopSpeaking() {
      if ('speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // ignore
        }
      }
    }
  };
})();
