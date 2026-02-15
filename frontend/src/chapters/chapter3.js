// Chapter 3 - Moments We Keep
import { createChapterSection } from '../ui/chapterSection.js';
import { memories } from '../content/memories.js';
import { createSwipePanels } from '../ui/swipePanels.js';
import { createMemoryModal } from '../ui/memoryModal.js';
import { setState } from '../state/storyState.js';

export function renderSection3(container) {
  const section = createChapterSection(3, 'Moments We Keep');
  
  const content = document.createElement('div');
  content.className = 'max-w-4xl mx-auto space-y-16';
  
  content.innerHTML = `
    <div data-reveal="slideUp" data-reveal-delay="200" class="cinematic-reveal cinematic-reveal-slideUp">
      <div class="framed-panel">
        <p class="text-lg md:text-xl text-amber-50/85 leading-relaxed text-center">
          Some moments are too precious to let fade. We capture them, hold them close,
          and revisit them when we need to remember what truly matters.
        </p>
      </div>
    </div>
    
    <div id="memories-swipe-container" data-reveal="scale" data-reveal-delay="800" class="cinematic-reveal cinematic-reveal-scale">
    </div>
    
    <div data-reveal="slideUp" data-reveal-delay="1400" class="cinematic-reveal cinematic-reveal-slideUp">
      <div class="framed-panel">
        <p class="text-lg md:text-xl text-amber-50/85 leading-relaxed text-center">
          Each memory a treasure, each moment a gift that time cannot diminish.
        </p>
      </div>
    </div>
  `;
  
  section.appendChild(content);
  container.appendChild(section);
  
  // Create memory panels
  const memoriesContainer = document.getElementById('memories-swipe-container');
  const memoryPanels = memories.map((memory, index) => {
    const panel = document.createElement('div');
    panel.className = 'flex justify-center';
    panel.innerHTML = `
      <div class="polaroid-card" data-memory-index="${index}">
        <img src="${memory.image}" alt="Memory ${index + 1}" />
      </div>
    `;
    return panel;
  });
  
  createSwipePanels(memoriesContainer, memoryPanels);
  
  // Add click handlers for memory cards
  setTimeout(() => {
    document.querySelectorAll('.polaroid-card').forEach(card => {
      card.addEventListener('click', () => {
        const index = parseInt(card.dataset.memoryIndex, 10);
        setState({ selectedMemory: index });
        createMemoryModal(memories[index]);
      });
    });
  }, 100);
}
