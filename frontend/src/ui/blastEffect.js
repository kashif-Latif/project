// Blast effect for gift opening
export function createBlastEffect() {
  const container = document.createElement('div');
  container.className = 'blast-container';
  
  // Central glow
  const glow = document.createElement('div');
  glow.className = 'blast-glow';
  container.appendChild(glow);
  
  // Particles
  const particleCount = 24;
  for (let i = 0; i < particleCount; i++) {
    const angle = (i / particleCount) * Math.PI * 2;
    const distance = 150;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;
    
    const particle = document.createElement('div');
    particle.className = 'blast-particle';
    particle.style.setProperty('--blast-x', `${x}px`);
    particle.style.setProperty('--blast-y', `${y}px`);
    container.appendChild(particle);
  }
  
  document.body.appendChild(container);
  
  setTimeout(() => {
    container.remove();
  }, 1500);
}
