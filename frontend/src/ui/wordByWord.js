// Word-by-word birthday message
export function createWordByWordText(container) {
  const text = "Happy 21st Birthday 🎉";
  const blessing = "May this year bring you endless joy, growth, and beautiful moments.";
  
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (prefersReducedMotion) {
    container.innerHTML = `
      <h2 class="text-3xl md:text-4xl font-light text-amber-100 mb-6">${text}</h2>
      <p class="text-xl text-amber-50/80">${blessing}</p>
    `;
    return;
  }
  
  const titleDiv = document.createElement('h2');
  titleDiv.className = 'text-3xl md:text-4xl font-light text-amber-100 mb-6';
  
  const blessingDiv = document.createElement('p');
  blessingDiv.className = 'text-xl text-amber-50/80';
  
  container.appendChild(titleDiv);
  container.appendChild(blessingDiv);
  
  const words = text.split(' ');
  let wordIndex = 0;
  
  function showNextWord() {
    if (wordIndex < words.length) {
      const span = document.createElement('span');
      span.textContent = words[wordIndex] + ' ';
      span.style.opacity = '0';
      span.style.display = 'inline-block';
      span.style.animation = 'fade-in 0.5s ease-out forwards';
      span.style.animationDelay = `${wordIndex * 0.3}s`;
      titleDiv.appendChild(span);
      wordIndex++;
      setTimeout(showNextWord, 300);
    } else {
      setTimeout(() => {
        blessingDiv.textContent = blessing;
        blessingDiv.style.animation = 'fade-in-up 1s ease-out forwards';
      }, 500);
    }
  }
  
  showNextWord();
}
