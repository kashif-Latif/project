// Mute toggle button
import { toggleMute } from '../audio/musicController.js';
import { getState, setState } from '../state/storyState.js';

export function showMuteToggle() {
  const container = document.getElementById('mute-toggle-container');
  const btn = document.getElementById('mute-toggle');
  const icon = document.getElementById('mute-icon');
  
  if (!container || !btn || !icon) return;
  
  container.style.display = 'block';
  container.classList.add('animate-fade-in');
  
  btn.addEventListener('click', () => {
    const muted = toggleMute();
    setState({ musicMuted: muted });
    icon.textContent = muted ? '🔇' : '🔊';
  });
}
