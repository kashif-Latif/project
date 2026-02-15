// Chapter 7 - Reflection & Understanding
import { createChapterSection } from '../ui/chapterSection.js';
import { reflection } from '../content/reflection.js';

export function renderSection7(container) {
  const section = createChapterSection(7, 'Reflection & Understanding');
  
  const content = document.createElement('div');
  content.className = 'max-w-4xl mx-auto space-y-16';
  
  reflection.paragraphs.forEach((para, index) => {
    const delay = 200 + (index * 400);
    const paraDiv = document.createElement('div');
    paraDiv.setAttribute('data-reveal', 'slideUp');
    paraDiv.setAttribute('data-reveal-delay', delay.toString());
    paraDiv.className = 'cinematic-reveal cinematic-reveal-slideUp';
    
    paraDiv.innerHTML = `
      <div class="framed-panel">
        <p class="text-lg md:text-xl text-amber-50/85 leading-relaxed">${para}</p>
      </div>
    `;
    
    content.appendChild(paraDiv);
  });
  
  // Add bullets section
  const bulletsDelay = 200 + (reflection.paragraphs.length * 400);
  const bulletsDiv = document.createElement('div');
  bulletsDiv.setAttribute('data-reveal', 'slideUp');
  bulletsDiv.setAttribute('data-reveal-delay', bulletsDelay.toString());
  bulletsDiv.className = 'cinematic-reveal cinematic-reveal-slideUp';
  
  bulletsDiv.innerHTML = `
    <div class="framed-panel-highlight">
      <h3 class="text-2xl md:text-3xl font-light text-amber-100 mb-8 text-center">Key Lessons</h3>
      <div class="space-y-4">
        ${reflection.bullets.map(bullet => `
          <div class="flex items-start space-x-4">
            <span class="text-amber-100 text-xl mt-1">•</span>
            <p class="text-lg text-amber-50/85 leading-relaxed flex-1">${bullet}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `;
  
  content.appendChild(bulletsDiv);
  section.appendChild(content);
  container.appendChild(section);
}
