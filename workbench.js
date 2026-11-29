'use strict';

// Keep exported screens readable without rebuilding the app inside the case study.
const screenDialog = document.querySelector('#screen-dialog');
document.querySelectorAll('[data-zoom]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const source = link.querySelector('img');
    const expanded = document.querySelector('#expanded-screen');
    expanded.src = link.href;
    expanded.alt = source.alt;
    expanded.classList.toggle('is-long', Number(source.getAttribute('height')) > 1100);
    document.querySelector('#screen-caption').textContent = link.dataset.caption;
    window.portfolioSite.openDialog(screenDialog, link);
  });
});

const sectionLinks = [...document.querySelectorAll('.case-sidebar nav a')];
if ('IntersectionObserver' in window) {
  const visible = new Set();
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.isIntersecting ? visible.add(entry.target.id) : visible.delete(entry.target.id));
    const current = sectionLinks.find(link => {
      const id = link.hash.slice(1);
      return visible.has(id) && document.getElementById(id).getBoundingClientRect().bottom > 124;
    });
    sectionLinks.forEach(link => {
      if (link === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-110px 0px -30% 0px' });
  document.querySelectorAll('.case-section').forEach(section => observer.observe(section));
}
