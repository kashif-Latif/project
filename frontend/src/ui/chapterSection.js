// Chapter section wrapper
export function createChapterSection(chapterNumber, chapterTitle) {
  const section = document.createElement('section');
  section.id = `section-${chapterNumber}`;
  section.className = 'relative min-h-screen flex items-center justify-center py-20 px-6';
  
  const wrapper = document.createElement('div');
  wrapper.className = 'w-full';
  
  wrapper.innerHTML = `
    <div class="chapter-header">
      <div class="chapter-ornament">✦</div>
      <p class="chapter-number">Chapter ${chapterNumber}</p>
      <h2 class="chapter-title">${chapterTitle}</h2>
      <div class="chapter-divider"></div>
      <div class="chapter-ornament">✦</div>
    </div>
  `;
  
  section.appendChild(wrapper);
  return section;
}
