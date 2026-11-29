'use strict';

const filters = document.querySelectorAll('.archive-filter');
const projects = [...document.querySelectorAll('#archive-projects [data-category]')];
const results = document.querySelector('#archive-results');

function filterProjects(category) {
  for (const filter of filters) {
    filter.setAttribute('aria-pressed', String(filter.dataset.filter === category));
  }

  let count = 0;
  for (const project of projects) {
    const matches = category === 'all' || project.dataset.category === category;
    project.hidden = !matches;
    if (matches) count += 1;
  }
  results.textContent = `${count} projects shown.`;
}

for (const filter of filters) {
  filter.addEventListener('click', () => filterProjects(filter.dataset.filter));
  filter.hidden = false;
}

const imageDialog = document.querySelector('#archive-image-dialog');
const imageTitle = document.querySelector('#archive-image-title');
const fullImage = document.querySelector('#archive-full-image');
let dismissHoveredCard;

for (const project of projects) {
  const toggle = project.querySelector('.archive-card-toggle');
  const front = project.querySelector('.archive-card-front');
  const back = project.querySelector('.archive-card-back');
  const title = front.querySelector('h3').textContent;
  const action = back.querySelector('.archive-action');
  let hovered = false;
  let pinned = false;
  let dismissed = false;

  function setOpen(open) {
    project.classList.toggle('is-flipped', open);
    front.inert = open;
    back.inert = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', `${open ? 'Hide' : 'Show'} details for ${title}`);
    toggle.textContent = open ? 'Back' : 'Details';
  }

  function dismiss() {
    if (back.contains(document.activeElement)) toggle.focus({ preventScroll: true });
    pinned = false;
    dismissed = hovered;
    setOpen(false);
  }

  function closeWhenInactive() {
    if (!hovered && !pinned && !back.contains(document.activeElement) && !imageDialog.open) setOpen(false);
  }

  project.classList.add('is-flippable');
  toggle.hidden = false;
  setOpen(false);

  project.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse' || imageDialog.open) return;
    hovered = true;
    dismissHoveredCard = dismiss;
    if (!dismissed) setOpen(true);
  });
  project.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse') return;
    hovered = false;
    dismissed = false;
    if (dismissHoveredCard === dismiss) dismissHoveredCard = undefined;
    closeWhenInactive();
  });
  project.addEventListener('focusout', () => requestAnimationFrame(closeWhenInactive));
  toggle.addEventListener('click', () => {
    if (toggle.getAttribute('aria-expanded') === 'true') {
      dismiss();
    } else {
      pinned = true;
      setOpen(true);
      project.scrollIntoView({ block: 'nearest' });
    }
  });
  project.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      event.preventDefault();
      dismiss();
    }
  });

  if (project.dataset.category === 'graphic-design') {
    action.setAttribute('aria-haspopup', 'dialog');
    action.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      imageTitle.textContent = title;
      fullImage.alt = front.querySelector('img').alt;
      fullImage.src = action.href;
      pinned = true;
      window.portfolioSite.openDialog(imageDialog, action);
    });
  }
}

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !event.defaultPrevented && !imageDialog.open) dismissHoveredCard?.();
});
