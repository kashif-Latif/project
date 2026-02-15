// Chapter 8 - A Special Moment
import { createChapterSection } from '../ui/chapterSection.js';
import { createCakeScene } from '../ui/cakeScene.js';
import { getState, subscribe } from '../state/storyState.js';

export function renderSection8(container) {
  const section = createChapterSection(8, 'A Special Moment');
  
  const content = document.createElement('div');
  content.className = 'max-w-4xl mx-auto text-center space-y-12';
  
  content.innerHTML = `
    <div data-reveal="slideUp" data-reveal-delay="200" class="cinematic-reveal cinematic-reveal-slideUp">
      <div class="framed-panel-highlight">
        <p class="text-lg md:text-xl text-amber-50/85 leading-relaxed py-2">
          Every birthday marks not just another year, but a celebration of growth,
          of memories made, and of the journey that continues to unfold.
        </p>
      </div>
    </div>
    
    <div id="cake-gift-container" data-reveal="scale" data-reveal-delay="800" class="cinematic-reveal cinematic-reveal-scale">
    </div>
  `;
  
  section.appendChild(content);
  container.appendChild(section);
  
  // Render cake or gift based on state
  const renderCakeOrGift = () => {
    const cakeContainer = document.getElementById('cake-gift-container');
    if (!cakeContainer) return;
    
    const state = getState();
    
    if (!state.flameBlownOut) {
      cakeContainer.innerHTML = `
        <div class="framed-panel">
          <div class="py-8">
            <div id="cake-scene"></div>
            <p class="text-amber-50/70 mt-8 text-lg">
              Move your cursor over the flame, then drag to blow it out...
            </p>
          </div>
        </div>
      `;
      
      const cakeScene = document.getElementById('cake-scene');
      createCakeScene(cakeScene);
    } else {
      cakeContainer.innerHTML = `
        <div class="framed-panel-highlight">
          <div class="py-8">
            <img src="/assets/generated/gift-box.dim_1024x1024.png" alt="Gift" class="gift-box-image mx-auto" />
          </div>
        </div>
      `;
    }
  };
  
  renderCakeOrGift();
  
  // Subscribe to state changes
  subscribe(renderCakeOrGift);
}
