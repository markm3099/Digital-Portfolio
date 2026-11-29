'use strict';

// Facts from the supplied brief. Exact contributions and unsupported dates stay pending.
const projects = {
  workbench: {
    title: 'WorkBench', category: 'Product Design / UI/UX', className: 'cover-workbench',
    description: 'A skilled-trades platform with client and worker experiences, mobile and tablet interfaces, and a design system.',
    role: 'Research & UX collaborator · Job-posting flow', year: 'January–April 2026',
    caseStudyUrl: 'workbench.html', media: 'assets/workbench/tablet-home.png',
    mediaAlt: 'WorkBench tablet client home with trade categories and worker discovery',
  },
  'community-strides': {
    title: 'Community Strides', category: 'Client Website / UI/UX', className: 'cover-community',
    description: 'A community walking website covering programs, locations, registration, partnerships, and Nordic walking.',
    role: 'Exact contribution to be confirmed', mediaStatus: 'Approved website previews pending',
  },
  belmont: {
    title: 'Belmont', category: 'Website Redesign / UI/UX', className: 'cover-belmont',
    description: 'A restaurant website redesign across desktop and mobile. Original design materials will be added in the project’s own visual identity.',
    role: 'Exact contribution to be confirmed', mediaStatus: 'Approved desktop and mobile exports pending',
  },
  'second-cup': {
    title: 'Second Cup', category: 'Motion Design', className: 'cover-second-cup',
    description: 'A holiday promotional animation featuring Eggnog Latte and Candy Cane White Hot Chocolate.',
    role: 'Exact contribution to be confirmed', mediaStatus: 'Original animation excerpt pending',
  },
};
const projectDialog = document.querySelector('#project-preview');
document.querySelectorAll('[data-project]').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const project = projects[trigger.dataset.project];
    document.querySelector('#preview-title').textContent = project.title;
    document.querySelector('#preview-category').textContent = project.category;
    document.querySelector('#preview-description').textContent = project.description;
    document.querySelector('#preview-role').textContent = project.role;
    document.querySelector('#preview-year').textContent = project.year || '';
    document.querySelector('#preview-year-row').hidden = !project.year;
    const media = document.querySelector('#preview-media');
    media.className = `modal-media ${project.className}`;
    media.replaceChildren();
    if (project.media) {
      media.classList.add('has-media');
      const image = document.createElement('img');
      image.src = project.media;
      image.alt = project.mediaAlt;
      media.append(image);
    } else {
    const name = document.createElement('span');
    name.id = 'preview-media-name';
    name.textContent = project.title;
    const status = document.createElement('span');
    status.className = 'modal-media-status';
    status.textContent = project.mediaStatus;
    media.append(name, status);
    }
    const caseStudy = document.querySelector('#case-study-link');
    caseStudy.hidden = !project.caseStudyUrl;
    if (project.caseStudyUrl) caseStudy.href = project.caseStudyUrl;
    else caseStudy.removeAttribute('href');
    document.querySelector('#case-study-pending').hidden = Boolean(project.caseStudyUrl);
    document.querySelector('#case-study-note').hidden = Boolean(project.caseStudyUrl);
    window.portfolioSite.openDialog(projectDialog, trigger);
  });
});
