// Chapter 1 - Welcome
import { goToChapter } from '../router/router.js';
import { createParticlesOverlay } from '../ui/particlesOverlay.js';
import { createTypewriter } from '../ui/typewriter.js';

export function renderSection1(container) {
  const section = document.createElement('section');
  section.id = 'section-1';
  section.className = 'relative min-h-screen flex items-center justify-center overflow-hidden';
  
  // Add particles overlay
  const particlesCanvas = createParticlesOverlay();
  section.appendChild(particlesCanvas);
  
  const content = document.createElement('div');
  content.className = 'relative z-10 w-full max-w-6xl mx-auto px-6';
  content.innerHTML = `
    <div class="flex flex-col items-center justify-center space-y-16 min-h-[80vh]">
      <div data-reveal="fade" data-reveal-delay="300" class="cinematic-reveal cinematic-reveal-fade">
        <div id="typewriter-container" class="text-2xl md:text-4xl font-light text-amber-50 leading-relaxed text-center max-w-4xl"></div>
      </div>
      
      <div data-reveal="slideUp" data-reveal-delay="2500" class="cinematic-reveal cinematic-reveal-slideUp">
        <div class="text-center space-y-8">
          <p class="text-xl md:text-2xl text-amber-50/70 font-light">
            A journey through moments, memories, and meaning
          </p>
          <button id="begin-btn" class="px-12 py-6 bg-amber-100/10 hover:bg-amber-100/20 text-amber-50 border border-amber-100/30 backdrop-blur-sm text-lg rounded-lg transition-all duration-500">
            Begin the Story
          </button>
        </div>
      </div>
    </div>
  `;
  
  section.appendChild(content);
  container.appendChild(section);
  
  // Initialize typewriter
  const typewriterContainer = document.getElementById('typewriter-container');
  createTypewriter(
    typewriterContainer,
    "In the quiet spaces between words, we find the stories that matter most..."
  );
  
  // Add begin button handler
  const beginBtn = document.getElementById('begin-btn');
  beginBtn.addEventListener('click', () => {
    goToChapter(2);
  });
}
