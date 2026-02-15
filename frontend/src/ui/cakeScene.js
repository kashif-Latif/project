// Cake scene with interactive flame
import { setState } from '../state/storyState.js';

export function createCakeScene(container) {
  container.innerHTML = `
    <div class="cake-container mx-auto">
      <img src="/assets/generated/birthday-cake.dim_1024x1024.png" alt="Birthday Cake" class="cake-image" />
      <div id="flame" class="flame flickering" style="top: 15%; left: 50%; transform: translate(-50%, -50%);">
        🕯️
      </div>
    </div>
  `;
  
  const flame = document.getElementById('flame');
  const cake = container.querySelector('.cake-container');
  
  let isDragging = false;
  let startX = 0;
  let startY = 0;
  
  // Cursor follow
  cake.addEventListener('mousemove', (e) => {
    if (isDragging) return;
    
    const rect = cake.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height * 0.15;
    
    const deltaX = (e.clientX - rect.left - centerX) * 0.1;
    const deltaY = (e.clientY - rect.top - centerY) * 0.1;
    
    flame.style.transform = `translate(calc(-50% + ${deltaX}px), calc(-50% + ${deltaY}px))`;
  });
  
  // Drag to blow out
  flame.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
    flame.classList.remove('flickering');
  });
  
  flame.addEventListener('touchstart', (e) => {
    isDragging = true;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    flame.classList.remove('flickering');
  });
  
  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    
    const deltaX = e.clientX - startX;
    const deltaY = e.clientY - startY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    
    if (distance > 50) {
      blowOut();
    }
  });
  
  window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    
    const deltaX = e.touches[0].clientX - startX;
    const deltaY = e.touches[0].clientY - startY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    
    if (distance > 50) {
      blowOut();
    }
  });
  
  window.addEventListener('mouseup', () => {
    if (isDragging) {
      isDragging = false;
      flame.classList.add('flickering');
    }
  });
  
  window.addEventListener('touchend', () => {
    if (isDragging) {
      isDragging = false;
      flame.classList.add('flickering');
    }
  });
  
  function blowOut() {
    isDragging = false;
    flame.classList.remove('flickering');
    flame.classList.add('blowing-out');
    
    setTimeout(() => {
      setState({ flameBlownOut: true });
    }, 800);
  }
}
