// Chapter rendering
import { renderSection1 } from '../chapters/chapter1.js';
import { renderSection2 } from '../chapters/chapter2.js';
import { renderSection3 } from '../chapters/chapter3.js';
import { renderSection4 } from '../chapters/chapter4.js';
import { renderSection5 } from '../chapters/chapter5.js';
import { renderSection6 } from '../chapters/chapter6.js';
import { renderSection7 } from '../chapters/chapter7.js';
import { renderSection8 } from '../chapters/chapter8.js';
import { renderSection9 } from '../chapters/chapter9.js';
import { updateNextChapterButton } from '../ui/nextChapterButton.js';
import { startMusic } from '../audio/musicController.js';
import { getState } from '../state/storyState.js';

export function renderChapter(chapter) {
  const container = document.getElementById('main-content');
  if (!container) return;

  // Clear previous content
  container.innerHTML = '';

  // Render appropriate chapter
  switch (chapter) {
    case 1:
      renderSection1(container);
      break;
    case 2:
      renderSection2(container);
      // Start music when entering chapter 2
      if (!getState().musicStarted) {
        startMusic();
        import('../ui/muteToggle.js').then(m => m.showMuteToggle());
      }
      break;
    case 3:
      renderSection3(container);
      break;
    case 4:
      renderSection4(container);
      break;
    case 5:
      renderSection5(container);
      break;
    case 6:
      renderSection6(container);
      break;
    case 7:
      renderSection7(container);
      break;
    case 8:
      renderSection8(container);
      break;
    case 9:
      renderSection9(container);
      break;
    default:
      container.innerHTML = `
        <section class="min-h-screen flex items-center justify-center">
          <p class="text-amber-50 text-xl">Chapter not found</p>
        </section>
      `;
  }

  // Update next chapter button visibility
  updateNextChapterButton(chapter);
  
  // Initialize reveal animations
  initRevealAnimations();
}

function initRevealAnimations() {
  const reveals = document.querySelectorAll('[data-reveal]');
  
  if (reveals.length === 0) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.revealDelay || '0', 10);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(el => observer.observe(el));
}
