// Memory modal
import { setState } from '../state/storyState.js';

export function createMemoryModal(memory) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  
  overlay.innerHTML = `
    <div class="modal-content relative">
      <button class="modal-close">×</button>
      <img src="${memory.image}" alt="Memory" />
      <p class="text-lg text-amber-50/85 leading-relaxed">${memory.text}</p>
    </div>
  `;
  
  document.body.appendChild(overlay);
  
  function close() {
    overlay.remove();
    setState({ selectedMemory: null });
  }
  
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });
  
  const closeBtn = overlay.querySelector('.modal-close');
  closeBtn.addEventListener('click', close);
  
  document.addEventListener('keydown', function escHandler(e) {
    if (e.key === 'Escape') {
      close();
      document.removeEventListener('keydown', escHandler);
    }
  });
}
