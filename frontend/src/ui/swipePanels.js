// Swipeable panels component
export function createSwipePanels(container, panels) {
  let currentIndex = 0;
  let startX = 0;
  let isDragging = false;
  
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  const wrapper = document.createElement('div');
  wrapper.className = 'relative';
  
  const panelContainer = document.createElement('div');
  panelContainer.className = 'relative min-h-[400px]';
  
  const controls = document.createElement('div');
  controls.className = 'swipe-controls';
  controls.innerHTML = `
    <button id="prev-btn" class="swipe-btn">← Previous</button>
    <button id="next-btn" class="swipe-btn">Next →</button>
  `;
  
  const progress = document.createElement('div');
  progress.className = 'progress-dots';
  
  wrapper.appendChild(panelContainer);
  wrapper.appendChild(controls);
  wrapper.appendChild(progress);
  container.appendChild(wrapper);
  
  function render() {
    panelContainer.innerHTML = '';
    const panel = panels[currentIndex].cloneNode(true);
    
    if (prefersReducedMotion) {
      panel.className += ' swipe-panel-reduced-motion';
    } else {
      panel.className += ' swipe-panel';
    }
    
    panelContainer.appendChild(panel);
    
    // Update progress dots
    progress.innerHTML = panels.map((_, i) => 
      `<div class="progress-dot ${i === currentIndex ? 'active' : ''}"></div>`
    ).join('');
    
    // Update buttons
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex === panels.length - 1;
  }
  
  function goToPrev() {
    if (currentIndex > 0) {
      currentIndex--;
      render();
    }
  }
  
  function goToNext() {
    if (currentIndex < panels.length - 1) {
      currentIndex++;
      render();
    }
  }
  
  // Event listeners
  setTimeout(() => {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    if (prevBtn) prevBtn.addEventListener('click', goToPrev);
    if (nextBtn) nextBtn.addEventListener('click', goToNext);
  }, 100);
  
  // Touch/mouse swipe
  panelContainer.addEventListener('mousedown', (e) => {
    startX = e.clientX;
    isDragging = true;
  });
  
  panelContainer.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    isDragging = true;
  });
  
  window.addEventListener('mouseup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    
    const deltaX = e.clientX - startX;
    if (Math.abs(deltaX) > 50) {
      if (deltaX > 0) goToPrev();
      else goToNext();
    }
  });
  
  window.addEventListener('touchend', (e) => {
    if (!isDragging) return;
    isDragging = false;
    
    const deltaX = e.changedTouches[0].clientX - startX;
    if (Math.abs(deltaX) > 50) {
      if (deltaX > 0) goToPrev();
      else goToNext();
    }
  });
  
  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') goToPrev();
    if (e.key === 'ArrowRight') goToNext();
  });
  
  render();
}
