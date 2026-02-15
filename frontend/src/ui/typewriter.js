// Typewriter effect
export function createTypewriter(container, text) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (prefersReducedMotion) {
    container.textContent = text;
    return;
  }
  
  let index = 0;
  const speed = 50;
  
  function type() {
    if (index < text.length) {
      container.textContent += text.charAt(index);
      index++;
      setTimeout(type, speed);
    }
  }
  
  type();
}
