// Chapter 4 - Words from the Heart
import { createChapterSection } from '../ui/chapterSection.js';
import { poems } from '../content/poems.js';

export function renderSection4(container) {
  const section = createChapterSection(4, 'Words from the Heart');
  
  const content = document.createElement('div');
  content.className = 'max-w-4xl mx-auto space-y-16';
  
  content.innerHTML = `
    <div data-reveal="slideUp" data-reveal-delay="200" class="cinematic-reveal cinematic-reveal-slideUp">
      <div class="framed-panel">
        <p class="text-lg md:text-xl text-amber-50/85 leading-relaxed text-center">
          Words have power—to heal, to inspire, to connect. Here are verses written
          from the heart, each one a reflection of what you mean to me.
        </p>
      </div>
    </div>
  `;
  
  poems.forEach((poem, index) => {
    const delay = 800 + (index * 600);
    const poemDiv = document.createElement('div');
    poemDiv.setAttribute('data-reveal', 'slideUp');
    poemDiv.setAttribute('data-reveal-delay', delay.toString());
    poemDiv.className = 'cinematic-reveal cinematic-reveal-slideUp';
    
    poemDiv.innerHTML = `
      <div class="framed-panel-highlight">
        <h3 class="text-2xl md:text-3xl font-light text-amber-100 mb-6 text-center">${poem.title}</h3>
        <div class="space-y-3">
          ${poem.lines.map((line, lineIndex) => `
            <p class="text-lg text-amber-50/80 leading-relaxed text-center" style="animation-delay: ${lineIndex * 0.2}s;">${line}</p>
          `).join('')}
        </div>
      </div>
    `;
    
    content.appendChild(poemDiv);
  });
  
  section.appendChild(content);
  container.appendChild(section);
}
