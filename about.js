'use strict';

const connectSlider = document.querySelector('.connect-slider');
if (connectSlider) {
  const track = connectSlider.querySelector('.connect-slider-track');
  const sequence = track.firstElementChild;

  // The two identical halves meet at the animation restart.
  track.append(sequence.cloneNode(true));
  connectSlider.classList.add('is-animated');
}

(() => {
  if (!('IntersectionObserver' in window)) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const minimumVisible = 0.35;
  const clips = new Map();

  function updatePlayback(video, state) {
    if (!state.inView || document.hidden || reducedMotion.matches) {
      if (state.playingAutomatically && !video.paused) {
        state.pausingAutomatically = true;
        state.playingAutomatically = false;
        video.pause();
      }
      return;
    }

    if (!state.autoplay || !video.paused || video.ended) return;
    state.playingAutomatically = true;
    video.play().catch(() => {
      if (video.paused) state.playingAutomatically = false;
    });
  }

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const state = clips.get(entry.target);
      state.inView = entry.intersectionRatio >= minimumVisible;
      updatePlayback(entry.target, state);
    }
  }, { threshold: minimumVisible });

  for (const video of document.querySelectorAll('.personal-gallery video')) {
    const state = { inView: false, autoplay: true, playingAutomatically: false, pausingAutomatically: false };
    clips.set(video, state);
    video.addEventListener('pause', () => {
      if (state.pausingAutomatically) {
        state.pausingAutomatically = false;
        return;
      }
      state.autoplay = false;
      state.playingAutomatically = false;
    });
    observer.observe(video);
  }

  const updateAllClips = () => clips.forEach((state, video) => updatePlayback(video, state));
  document.addEventListener('visibilitychange', updateAllClips);
  reducedMotion.addEventListener('change', updateAllClips);
})();
