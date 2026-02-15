// Next chapter button
import { goToNextChapter, getCurrentChapter } from '../router/router.js';
import { startMusic } from '../audio/musicController.js';
import { getState, setState } from '../state/storyState.js';

export function updateNextChapterButton(chapter) {
  const container = document.getElementById('next-chapter-container');
  const btn = document.getElementById('next-chapter-btn');
  
  if (!container || !btn) return;
  
  // Show for chapters 1-4 and 6-8 (not 5 and 9)
  if (chapter >= 1 && chapter < 9 && chapter !== 5) {
    container.style.display = 'block';
    
    // Remove old listener
    const newBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(newBtn, btn);
    
    // Add new listener
    newBtn.addEventListener('click', () => {
      // Start music on 1→2 transition
      if (chapter === 1 && !getState().musicStarted) {
        startMusic();
        setState({ musicStarted: true });
        showMuteToggle();
      }
      
      goToNextChapter();
    });
  } else {
    container.style.display = 'none';
  }
}

function showMuteToggle() {
  const muteContainer = document.getElementById('mute-toggle-container');
  if (muteContainer) {
    muteContainer.style.display = 'block';
    muteContainer.classList.add('animate-fade-in');
  }
}
