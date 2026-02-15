// Music controller
let audio = null;
let fadeInterval = null;

export function initMusicController() {
  audio = new Audio('/assets/audio/soft-emotional-track.mp3');
  audio.loop = true;
  audio.volume = 0;
  audio.preload = 'auto';
}

export async function startMusic() {
  if (!audio) return;
  
  try {
    await audio.play();
    fade(0, 0.4, 2000);
  } catch (error) {
    console.warn('Audio autoplay blocked, will retry on user interaction');
  }
}

export function toggleMute() {
  if (!audio) return;
  audio.muted = !audio.muted;
  return audio.muted;
}

export function fadeOutMusic() {
  if (!audio) return;
  fade(audio.volume, 0, 2000, () => {
    audio.pause();
  });
}

function fade(from, to, duration, onComplete) {
  if (fadeInterval) {
    clearInterval(fadeInterval);
  }

  const steps = 50;
  const stepDuration = duration / steps;
  const volumeStep = (to - from) / steps;
  let currentStep = 0;

  audio.volume = from;

  fadeInterval = setInterval(() => {
    currentStep++;
    audio.volume = Math.max(0, Math.min(1, from + volumeStep * currentStep));

    if (currentStep >= steps) {
      clearInterval(fadeInterval);
      fadeInterval = null;
      if (onComplete) onComplete();
    }
  }, stepDuration);
}

export function cleanup() {
  if (fadeInterval) {
    clearInterval(fadeInterval);
  }
  if (audio) {
    audio.pause();
  }
}
