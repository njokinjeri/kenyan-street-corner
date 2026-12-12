export interface StreetAudioController {
  toggleAudio: () => boolean;
}

export function createStreetAudioController(
  buttonId = 'btn-audio',
  iconOffId = 'icon-audio-off',
  iconOnId = 'icon-audio-on'
): StreetAudioController {
  let audioCtx: AudioContext | null = null;
  let audioEnabled = false;
  let chickenTimer: number | null = null;
  let matatuTimer: number | null = null;

  const btnAudio = document.getElementById(buttonId);
  const iconOff = document.getElementById(iconOffId);
  const iconOn = document.getElementById(iconOnId);

  function initAudio(): void {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    audioCtx = new AudioCtx();

    const bufferSize = audioCtx.sampleRate * 3;
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = audioCtx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 520;
    filter.Q.value = 0.65;

    const gain = audioCtx.createGain();
    gain.gain.value = 0.022;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    noise.start();

    const playCluck = (): void => {
      if (!audioEnabled || !audioCtx) return;
      const now = audioCtx.currentTime;
      for (let i = 0; i < 3; i++) {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = 'triangle';
        const t = now + i * 0.14;
        osc.frequency.setValueAtTime(360 + i * 45, t);
        osc.frequency.exponentialRampToValueAtTime(240, t + 0.09);
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.06, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
        osc.connect(g);
        g.connect(audioCtx.destination);
        osc.start(t);
        osc.stop(t + 0.11);
      }
    };

    const playMatatuHonk = (): void => {
      if (!audioEnabled || !audioCtx) return;
      const now = audioCtx.currentTime;
      const osc1 = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc1.type = 'sawtooth';
      osc2.type = 'square';
      osc1.frequency.setValueAtTime(295, now);
      osc2.frequency.setValueAtTime(372, now);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.032, now + 0.04);
      g.gain.setValueAtTime(0.032, now + 0.22);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      osc1.connect(g);
      osc2.connect(g);
      g.connect(audioCtx.destination);
      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.38);
      osc2.stop(now + 0.38);
    };

    chickenTimer = window.setInterval(() => {
      if (Math.random() > 0.45) playCluck();
    }, 5500);

    matatuTimer = window.setInterval(() => {
      if (Math.random() > 0.65) playMatatuHonk();
    }, 11000);
  }

  function toggleAudio(): boolean {
    if (!audioCtx) initAudio();
    audioEnabled = !audioEnabled;
    if (audioCtx && audioEnabled && audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    if (iconOff) iconOff.style.display = audioEnabled ? 'none' : 'block';
    if (iconOn) iconOn.style.display = audioEnabled ? 'block' : 'none';
    return audioEnabled;
  }

  btnAudio?.addEventListener('click', toggleAudio);
  window.addEventListener('beforeunload', () => {
    if (chickenTimer !== null) window.clearInterval(chickenTimer);
    if (matatuTimer !== null) window.clearInterval(matatuTimer);
  });

  return { toggleAudio };
}
