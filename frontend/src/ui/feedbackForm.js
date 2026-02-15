// Feedback form
import { fadeOutMusic } from '../audio/musicController.js';
import { setState } from '../state/storyState.js';

function countWords(text) {
  const trimmed = text.trim();
  if (trimmed.length === 0) return 0;
  return trimmed.split(/\s+/).filter(word => word.length > 0).length;
}

export function createFeedbackForm(container) {
  let attemptCount = 0;
  
  container.innerHTML = `
    <div class="max-w-2xl mx-auto space-y-6">
      <div class="space-y-4">
        <h3 class="text-2xl md:text-3xl font-light text-amber-50 text-center">
          Before You Go...
        </h3>
        <p class="text-amber-50/70 text-center">
          Share your thoughts about this experience (150-170 words)
        </p>
      </div>

      <div class="space-y-4">
        <textarea
          id="feedback-textarea"
          placeholder="Your thoughts..."
          class="min-h-[200px] bg-black/30 border-amber-100/30 text-amber-50 placeholder:text-amber-50/40 focus:border-amber-100/60"
        ></textarea>
        
        <div class="flex justify-between items-center text-sm">
          <span id="word-count-display" class="text-amber-50/60">0 words</span>
          <span id="word-count-hint" class="text-amber-50/60">150 more needed</span>
        </div>

        <div id="error-container" style="display: none;"></div>

        <button
          id="submit-feedback-btn"
          class="w-full px-8 py-4 bg-amber-100/10 hover:bg-amber-100/20 text-amber-50 border border-amber-100/30 backdrop-blur-sm rounded-lg transition-all duration-500 text-lg"
        >
          Submit
        </button>
      </div>
    </div>
  `;
  
  const textarea = document.getElementById('feedback-textarea');
  const wordCountDisplay = document.getElementById('word-count-display');
  const wordCountHint = document.getElementById('word-count-hint');
  const errorContainer = document.getElementById('error-container');
  const submitBtn = document.getElementById('submit-feedback-btn');
  
  textarea.addEventListener('input', () => {
    const wordCount = countWords(textarea.value);
    
    if (wordCount >= 150 && wordCount <= 170) {
      wordCountDisplay.className = 'word-count success';
    } else {
      wordCountDisplay.className = 'word-count';
    }
    
    wordCountDisplay.textContent = `${wordCount} words`;
    
    if (150 - wordCount > 0) {
      wordCountHint.textContent = `${150 - wordCount} more needed`;
    } else if (wordCount > 170) {
      wordCountHint.textContent = `${wordCount - 170} too many`;
    } else {
      wordCountHint.textContent = 'Perfect!';
    }
    
    errorContainer.style.display = 'none';
  });
  
  submitBtn.addEventListener('click', async () => {
    const wordCount = countWords(textarea.value);
    
    if (wordCount < 150) {
      attemptCount++;
      errorContainer.style.display = 'block';
      errorContainer.className = 'error-message';
      
      if (attemptCount >= 2) {
        errorContainer.textContent = "You're just playing now 🙂\nPlease don't do this. Take your time and write at least 150 words.";
      } else {
        errorContainer.textContent = "Please write at least 150 words. Your thoughts matter.";
      }
      return;
    }
    
    if (wordCount > 170) {
      errorContainer.style.display = 'block';
      errorContainer.className = 'error-message';
      errorContainer.textContent = "Please keep your feedback between 150-170 words.";
      return;
    }
    
    // Submit (frontend-only)
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner"></span> Submitting...';
    
    // Save to localStorage
    try {
      localStorage.setItem('userFeedback', JSON.stringify({
        text: textarea.value,
        timestamp: Date.now()
      }));
    } catch (e) {
      console.warn('Failed to save feedback:', e);
    }
    
    // Fade out music
    fadeOutMusic();
    
    // Show closure overlay after delay
    setTimeout(() => {
      setState({ feedbackSubmitted: true });
      const closureOverlay = document.getElementById('closure-overlay');
      if (closureOverlay) {
        closureOverlay.style.display = 'flex';
      }
    }, 2000);
  });
}
