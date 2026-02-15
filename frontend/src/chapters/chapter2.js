// Chapter 2 - Taking Flight
import { createChapterSection } from '../ui/chapterSection.js';

export function renderSection2(container) {
  const section = createChapterSection(2, 'Taking Flight');
  
  section.innerHTML += `
    <div class="max-w-4xl mx-auto space-y-16">
      <div data-reveal="slideUp" data-reveal-delay="200" class="cinematic-reveal cinematic-reveal-slideUp">
        <div class="framed-panel">
          <p class="text-lg md:text-xl text-amber-50/85 leading-relaxed">
            Every journey begins with a single step, a leap of faith into the unknown.
            Like a bird taking flight for the first time, we spread our wings and trust
            the wind beneath us.
          </p>
        </div>
      </div>
      
      <div data-reveal="scale" data-reveal-delay="800" class="cinematic-reveal cinematic-reveal-scale">
        <div class="framed-panel-highlight text-center py-12">
          <img src="/assets/generated/bird-silhouette.dim_1024x512.png" alt="Bird in flight" class="w-full max-w-2xl mx-auto opacity-80" style="filter: drop-shadow(0 10px 30px rgba(0,0,0,0.5));" />
        </div>
      </div>
      
      <div data-reveal="slideUp" data-reveal-delay="1400" class="cinematic-reveal cinematic-reveal-slideUp">
        <div class="framed-panel">
          <p class="text-lg md:text-xl text-amber-50/85 leading-relaxed">
            The sky is vast, the possibilities endless. Together, we soar higher than
            we ever could alone, carried by the strength of our bond and the courage
            in our hearts.
          </p>
        </div>
      </div>
    </div>
  `;
  
  container.appendChild(section);
}
