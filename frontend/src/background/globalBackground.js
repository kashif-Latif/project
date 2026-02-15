// Animated canvas background
export function initBackground() {
  const canvas = document.getElementById('background-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let animationId;
  let time = 0;

  function animate() {
    time += 0.001;
    
    // Create animated gradient
    const gradient = ctx.createLinearGradient(
      0, 0,
      canvas.width * Math.cos(time),
      canvas.height * Math.sin(time)
    );
    
    gradient.addColorStop(0, '#080808');
    gradient.addColorStop(0.5, '#1a0a0f');
    gradient.addColorStop(1, '#4b0f1a');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    animationId = requestAnimationFrame(animate);
  }

  animate();

  function handleResize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', handleResize);

  return () => {
    cancelAnimationFrame(animationId);
    window.removeEventListener('resize', handleResize);
  };
}
