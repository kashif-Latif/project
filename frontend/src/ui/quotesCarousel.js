// Quotes carousel
export function createQuotesCarousel(container, quotes, onReachEnd) {
  let currentIndex = 0;
  let hasReachedEnd = false;
  
  const wrapper = document.createElement('div');
  wrapper.className = 'framed-panel-highlight';
  
  wrapper.innerHTML = `
    <div id="quote-display" class="text-center py-12 min-h-[300px] flex items-center justify-center">
      <p class="text-xl md:text-2xl text-amber-50/90 leading-relaxed px-8"></p>
    </div>
    <div class="swipe-controls">
      <button id="quote-prev-btn" class="swipe-btn">← Previous</button>
      <button id="quote-next-btn" class="swipe-btn">Next →</button>
    </div>
    <div id="quote-progress" class="progress-dots"></div>
  `;
  
  container.appendChild(wrapper);
  
  function render() {
    const display = document.getElementById('quote-display');
    const progress = document.getElementById('quote-progress');
    const prevBtn = document.getElementById('quote-prev-btn');
    const nextBtn = document.getElementById('quote-next-btn');
    
    if (display) {
      display.querySelector('p').textContent = quotes[currentIndex];
    }
    
    if (progress) {
      progress.innerHTML = quotes.map((_, i) => 
        `<div class="progress-dot ${i === currentIndex ? 'active' : ''}"></div>`
      ).join('');
    }
    
    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex === quotes.length - 1;
    
    if (currentIndex === quotes.length - 1 && !hasReachedEnd) {
      hasReachedEnd = true;
      if (onReachEnd) onReachEnd();
    }
  }
  
  setTimeout(() => {
    const prevBtn = document.getElementById('quote-prev-btn');
    const nextBtn = document.getElementById('quote-next-btn');
    
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
          currentIndex--;
          render();
        }
      });
    }
    
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (currentIndex < quotes.length - 1) {
          currentIndex++;
          render();
        }
      });
    }
    
    render();
  }, 100);
}
