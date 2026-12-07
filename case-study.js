'use strict';

const caseSections = Array.from(document.querySelectorAll('.case-sidebar nav a[href^="#"]'), link => ({
  link,
  section: document.getElementById(link.hash.slice(1)),
})).filter(item => item.section);

if (caseSections.length) {
  const root = document.documentElement;
  let pendingFrame = 0;
  let currentLink;

  function updateCurrentSection() {
    pendingFrame = 0;
    if (document.body.classList.contains('dialog-open')) return;

    const readingLine = parseFloat(getComputedStyle(root).scrollPaddingTop) + 24;
    let current = caseSections[0];
    for (const item of caseSections) {
      if (item.section.getBoundingClientRect().top > readingLine) break;
      current = item;
    }

    // A short final section may reach the bottom before it crosses the reading line.
    if (window.scrollY > 0 && root.scrollHeight - window.innerHeight - window.scrollY <= 1) {
      current = caseSections.at(-1);
    }

    if (current.link !== currentLink) {
      currentLink?.removeAttribute('aria-current');
      current.link.setAttribute('aria-current', 'location');
      currentLink = current.link;
    }
  }

  function scheduleSectionUpdate() {
    if (!pendingFrame) pendingFrame = requestAnimationFrame(updateCurrentSection);
  }

  window.addEventListener('scroll', scheduleSectionUpdate, { passive: true });
  window.addEventListener('resize', scheduleSectionUpdate);
  window.addEventListener('pageshow', scheduleSectionUpdate);
  updateCurrentSection();
}
