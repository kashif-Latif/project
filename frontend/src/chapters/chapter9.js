// Chapter 9 - One More Thing
import { createChapterSection } from '../ui/chapterSection.js';
import { createFeedbackForm } from '../ui/feedbackForm.js';
import { createBlastEffect } from '../ui/blastEffect.js';
import { createWordByWordText } from '../ui/wordByWord.js';
import { getState, setState, subscribe } from '../state/storyState.js';

export function renderSection9(container) {
  const section = createChapterSection(9, 'One More Thing...');
  
  const content = document.createElement('div');
  content.className = 'max-w-4xl mx-auto w-full';
  content.id = 'chapter9-content';
  
  section.appendChild(content);
  container.appendChild(section);
  
  const renderContent = () => {
    const state = getState();
    const contentDiv = document.getElementById('chapter9-content');
    if (!contentDiv) return;
    
    if (!state.giftOpened) {
      contentDiv.innerHTML = `
        <div data-reveal="scale" data-reveal-delay="200" class="cinematic-reveal cinematic-reveal-scale">
          <div class="framed-panel-highlight">
            <div class="text-center py-12">
              <p class="text-lg md:text-xl text-amber-50/85 mb-8">
                Every story has a final chapter, but ours is just beginning.
                Here's something special for you...
              </p>
              <button id="gift-btn" class="gift-button text-6xl cursor-pointer transition-all duration-300 my-8">
                🎁
              </button>
              <p class="text-amber-50/70 text-lg">
                Click to open your gift
              </p>
            </div>
          </div>
        </div>
      `;
      
      setTimeout(() => {
        const giftBtn = document.getElementById('gift-btn');
        if (giftBtn) {
          giftBtn.addEventListener('click', handleGiftClick);
        }
      }, 100);
    } else {
      contentDiv.innerHTML = `
        <div class="space-y-16">
          <div data-reveal="scale" data-reveal-delay="0" class="cinematic-reveal cinematic-reveal-scale visible">
            <div class="framed-panel-highlight">
              <div class="py-8" id="birthday-message"></div>
            </div>
          </div>
          
          <div data-reveal="slideUp" data-reveal-delay="3000" class="cinematic-reveal cinematic-reveal-slideUp">
            <div class="framed-panel" id="feedback-form-container"></div>
          </div>
        </div>
      `;
      
      setTimeout(() => {
        const messageContainer = document.getElementById('birthday-message');
        if (messageContainer) {
          createWordByWordText(messageContainer);
        }
        
        const formContainer = document.getElementById('feedback-form-container');
        if (formContainer) {
          createFeedbackForm(formContainer);
        }
      }, 100);
    }
  };
  
  renderContent();
  subscribe(renderContent);
}

function handleGiftClick() {
  const giftBtn = document.getElementById('gift-btn');
  if (!giftBtn) return;
  
  const state = getState();
  if (state.giftOpened) return;
  
  giftBtn.classList.add('animate-gift-glow-active');
  giftBtn.disabled = true;
  
  // Create blast effect
  createBlastEffect();
  
  setTimeout(() => {
    setState({ giftOpened: true });
  }, 1500);
}
