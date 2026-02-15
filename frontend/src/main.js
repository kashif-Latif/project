// Main application entry point
import { initBackground } from './background/globalBackground.js';
import { initRouter } from './router/router.js';
import { initStoryState } from './state/storyState.js';
import { initMusicController } from './audio/musicController.js';

// Initialize the application
function init() {
  // Set current year in footer
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Initialize global state
  initStoryState();
  
  // Initialize music controller
  initMusicController();
  
  // Initialize animated background
  initBackground();
  
  // Initialize router (this will render the first chapter)
  initRouter();
}

// Start the app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
