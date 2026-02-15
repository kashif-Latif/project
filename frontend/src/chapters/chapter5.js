// Chapter 5 - The Art of Nourishment
import { createChapterSection } from '../ui/chapterSection.js';
import { quotes } from '../content/quotes.js';
import { createQuotesCarousel } from '../ui/quotesCarousel.js';
import { goToChapter } from '../router/router.js';

export function renderSection5(container) {
  const section = createChapterSection(5, 'The Art of Nourishment');
  
  const content = document.createElement('div');
  content.className = 'max-w-4xl mx-auto space-y-16';
  
  content.innerHTML = `
    <div data-reveal="slideUp" data-reveal-delay="200" class="cinematic-reveal cinematic-reveal-slideUp">
      <div class="framed-panel text-center">
        <img src="/assets/generated/cooking-icons.dim_1024x1024.png" alt="Cooking" class="w-48 h-48 mx-auto mb-6 opacity-80" />
        <p class="text-lg md:text-xl text-amber-50/85 leading-relaxed">
          Cooking is an act of love, a way to nourish not just the body but the soul.
          Each meal prepared with care is a gift, a moment of connection.
        </p>
      </div>
    </div>
    
    <div id="quotes-carousel-container" data-reveal="scale" data-reveal-delay="800" class="cinematic-reveal cinematic-reveal-scale">
    </div>
    
    <div id="continue-btn-container" style="display: none;" class="text-center">
      <button id="continue-btn" class="px-12 py-6 bg-amber-100/10 hover:bg-amber-100/20 text-amber-50 border border-amber-100/30 backdrop-blur-sm text-lg rounded-lg transition-all duration-500">
        Continue →
      </button>
    </div>
  `;
  
  section.appendChild(content);
  container.appendChild(section);
  
  // Create quotes carousel
  const carouselContainer = document.getElementById('quotes-carousel-container');
  createQuotesCarousel(carouselContainer, quotes, () => {
    // Show continue button when last quote is reached
    const continueContainer = document.getElementById('continue-btn-container');
    continueContainer.style.display = 'block';
    continueContainer.classList.add('animate-fade-in-up');
  });
  
  // Add continue button handler
  setTimeout(() => {
    const continueBtn = document.getElementById('continue-btn');
    if (continueBtn) {
      continueBtn.addEventListener('click', () => {
        goToChapter(6);
      });
    }
  }, 100);
}
