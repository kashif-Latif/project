// Global story state management
const state = {
  currentSection: 1,
  musicStarted: false,
  musicMuted: false,
  selectedMemory: null,
  flameBlownOut: false,
  giftOpened: false,
  feedbackSubmitted: false,
};

const listeners = new Set();

export function getState() {
  return state;
}

export function setState(updates) {
  Object.assign(state, updates);
  notifyListeners();
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function notifyListeners() {
  listeners.forEach(listener => listener(state));
}

// Load persisted state from localStorage
export function initStoryState() {
  try {
    const saved = localStorage.getItem('storyState');
    if (saved) {
      const parsed = JSON.parse(saved);
      Object.assign(state, {
        flameBlownOut: parsed.flameBlownOut || false,
        giftOpened: parsed.giftOpened || false,
        feedbackSubmitted: parsed.feedbackSubmitted || false,
      });
    }
  } catch (e) {
    console.warn('Failed to load saved state:', e);
  }
}

// Persist certain state to localStorage
export function persistState() {
  try {
    localStorage.setItem('storyState', JSON.stringify({
      flameBlownOut: state.flameBlownOut,
      giftOpened: state.giftOpened,
      feedbackSubmitted: state.feedbackSubmitted,
    }));
  } catch (e) {
    console.warn('Failed to save state:', e);
  }
}

// Subscribe to state changes to persist
subscribe(() => {
  persistState();
});
