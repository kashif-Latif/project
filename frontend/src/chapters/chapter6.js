// Chapter 6 - Us
import { createChapterSection } from '../ui/chapterSection.js';
import { moments } from '../content/moments.js';
import { createSwipePanels } from '../ui/swipePanels.js';

export function renderSection6(container) {
  const section = createChapterSection(6, 'Us');
  
  const content = document.createElement('div');
  content.className = 'max-w-4xl mx-auto';
  
  const categories = [
    { key: 'funny', title: 'Funny Moments', emoji: '😄' },
    { key: 'silent', title: 'Silent Understanding', emoji: '🤫' },
    { key: 'funFact', title: 'Fun Facts', emoji: '💡' },
    { key: 'surprise', title: 'Surprises', emoji: '🎁' }
  ];
  
  const panels = categories.map(cat => {
    const panel = document.createElement('div');
    panel.innerHTML = `
      <div class="framed-panel-highlight">
        <h3 class="text-3xl md:text-4xl font-light text-amber-100 mb-8 text-center">
          ${cat.emoji} ${cat.title}
        </h3>
        <div class="space-y-4">
          ${moments[cat.key].map(moment => `
            <div class="framed-panel-subtle">
              <p class="text-lg text-amber-50/85 leading-relaxed">${moment}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    return panel;
  });
  
  createSwipePanels(content, panels);
  
  section.appendChild(content);
  container.appendChild(section);
}
