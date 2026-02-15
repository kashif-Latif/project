// Simple hash-based router
import { renderChapter } from './renderChapter.js';
import { setState } from '../state/storyState.js';

let currentChapter = 1;

export function initRouter() {
  // Listen for hash changes
  window.addEventListener('hashchange', handleRoute);
  
  // Handle initial route
  handleRoute();
}

function handleRoute() {
  const hash = window.location.hash.slice(1); // Remove #
  const match = hash.match(/^chapter\/(\d+)$/);
  
  if (match) {
    const chapter = parseInt(match[1], 10);
    if (chapter >= 1 && chapter <= 9) {
      navigateToChapter(chapter);
      return;
    }
  }
  
  // Default to chapter 1
  window.location.hash = '#chapter/1';
}

function navigateToChapter(chapter) {
  if (chapter === currentChapter) return;
  
  // Show transition overlay
  showTransition();
  
  // Scroll to top
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  
  // Update state
  currentChapter = chapter;
  setState({ currentSection: chapter });
  
  // Render chapter
  setTimeout(() => {
    renderChapter(chapter);
    hideTransition();
  }, 400);
}

export function goToChapter(chapter) {
  window.location.hash = `#chapter/${chapter}`;
}

export function goToNextChapter() {
  if (currentChapter < 9) {
    goToChapter(currentChapter + 1);
  }
}

export function getCurrentChapter() {
  return currentChapter;
}

function showTransition() {
  const overlay = document.getElementById('transition-overlay');
  if (overlay) {
    overlay.style.opacity = '1';
  }
}

function hideTransition() {
  const overlay = document.getElementById('transition-overlay');
  if (overlay) {
    overlay.style.opacity = '0';
  }
}
