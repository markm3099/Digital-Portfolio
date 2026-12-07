'use strict';

const toolIcons = {
  Figma: 'images-originals/icon%20full%20color.png',
  Maze: 'assets/images/maze-icon.png',
  Squarespace: 'assets/images/squarespace-icon.png',
  'Adobe Illustrator': 'images-originals/illustrator-icon.png',
  'Adobe After Effects': 'images-originals/after-effects-icon.png',
};

// Facts from the supplied brief. Exact contributions and unsupported dates stay pending.
const projects = {
  workbench: {
    title: 'WorkBench', category: 'Product Design / UI/UX', className: 'cover-workbench',
    description: 'A skilled-trades platform with client and worker experiences, mobile and tablet interfaces, and a design system.',
    role: 'Research & UX collaborator · Job-posting flow', year: 'January–April 2026',
    tools: ['Figma', 'Maze'],
    caseStudyUrl: 'workbench.html', media: 'assets/workbench/tablet-home.png',
    mediaAlt: 'WorkBench tablet home with trade categories, featured workers, and My Profile in the sidebar',
  },
  'community-strides': {
    title: 'Community Strides', category: 'Client Website / UI/UX', className: 'cover-community',
    description: 'A website for an Ottawa walking community, with a program map, registration enquiries, and paths for walk leaders and community organizations.',
    role: 'Research and design contributor', year: 'September–December 2026',
    tools: ['Figma', 'Squarespace'],
    caseStudyUrl: 'community-strides.html', media: 'assets/community-strides/home-cover.webp',
    mediaAlt: 'Community Strides homepage with walkers on a trail and two ways to find or join a program',
  },
  belmont: {
    title: 'The Belmont', category: 'Website Redesign / UI/UX', className: 'cover-belmont',
    description: 'A restaurant website redesign that brings the dining room’s warmth online and makes menus and reservations easier to reach.',
    role: 'Lead visual designer and project administrator', year: '2026',
    tools: ['Figma'],
    caseStudyUrl: 'belmont.html', media: 'assets/belmont/home-cover.webp',
    mediaAlt: 'The Belmont desktop homepage with food photography, a dark header, and an orange booking button',
  },
  'second-cup': {
    title: 'Second Cup', category: 'Motion Design', className: 'cover-second-cup',
    description: 'The original storyboard and motion plan for a Second Cup Café holiday spot featuring Eggnog Latte and Candy Cane White Hot Chocolate.',
    role: 'Storyboarding and animation', year: '2026',
    tools: ['Adobe Illustrator', 'Adobe After Effects'],
    caseStudyUrl: 'second-cup.html', media: 'assets/second-cup/storyboard-1.webp',
    mediaAlt: 'The opening storyboard sheet for Second Cup, from the commuter’s walk to the clock-to-coffee match cut',
  },
};
const projectDialog = document.querySelector('#project-preview');
const previewTools = document.querySelector('#preview-tool-icons');
const motionPreference = window.matchMedia('(prefers-reduced-motion: no-preference)');

function initToolAnimation() {
  const stage = document.querySelector('#tool-stage');
  const motion = stage.querySelector('.tool-motion');
  const marks = [...motion.querySelectorAll('.tool-mark')];
  const name = document.querySelector('.tool-name');
  const announcement = document.querySelector('.tool-announcement');
  const playback = document.querySelector('.tool-playback');
  const next = document.querySelector('.tool-next');
  const stops = [[-1, -1], [1, 1], [0, 0], [1, -1], [-1, 1]];
  const edgeInset = 12;
  let activeTool = 0;
  let activeStop = 0;
  let inView = false;
  let userPaused = false;
  let timer;

  function travelLimits() {
    const mark = marks[activeTool];
    return {
      x: Math.max(0, (stage.clientWidth - mark.offsetWidth) / 2 - edgeInset),
      y: Math.max(0, (stage.clientHeight - mark.offsetHeight) / 2 - edgeInset),
    };
  }

  function moveTool(x, y) {
    motion.style.setProperty('--tool-x', `${x}px`);
    motion.style.setProperty('--tool-y', `${y}px`);
  }

  function moveToStop() {
    const [directionX, directionY] = stops[activeStop];
    const limit = travelLimits();
    moveTool(directionX * limit.x, directionY * limit.y);
  }

  function advanceTool() {
    stage.classList.remove('is-guided');
    marks[activeTool].classList.remove('is-current');
    activeTool = (activeTool + 1) % marks.length;
    activeStop = (activeStop + 1) % stops.length;
    const mark = marks[activeTool];
    mark.classList.add('is-current');
    name.textContent = mark.dataset.name;
    moveToStop();
  }

  function updatePlayback() {
    clearInterval(timer);
    playback.hidden = !motionPreference.matches;
    playback.classList.toggle('is-paused', userPaused);
    playback.setAttribute('aria-label', userPaused ? 'Play tool animation' : 'Pause tool animation');
    if (motionPreference.matches && inView && !userPaused && !document.hidden && !projectDialog.open && !stage.classList.contains('is-guided')) {
      timer = setInterval(advanceTool, 2600);
    }
  }

  function followPointer(event) {
    if (event.pointerType !== 'mouse' || !motionPreference.matches) return;
    if (!stage.classList.contains('is-guided')) {
      if (event.target !== marks[activeTool]) return;
      stage.classList.add('is-guided');
      updatePlayback();
    }

    const bounds = stage.getBoundingClientRect();
    const limit = travelLimits();
    const x = event.clientX - (bounds.left + bounds.width / 2);
    const y = event.clientY - (bounds.top + bounds.height / 2);
    moveTool(Math.max(-limit.x, Math.min(limit.x, x)), Math.max(-limit.y, Math.min(limit.y, y)));
  }

  function releasePointer() {
    stage.classList.remove('is-guided');
    moveToStop();
    updatePlayback();
  }

  moveToStop();
  motion.classList.add('is-active');
  const stageSize = new ResizeObserver(() => {
    if (stage.classList.contains('is-guided')) releasePointer();
    else moveToStop();
  });
  stageSize.observe(stage);

  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= 0.5;
    updatePlayback();
  }, { threshold: 0.5 });
  observer.observe(stage);
  stage.addEventListener('pointerover', followPointer);
  stage.addEventListener('pointermove', followPointer);
  stage.addEventListener('pointerleave', releasePointer);
  stage.addEventListener('pointercancel', releasePointer);
  stage.addEventListener('dragstart', event => event.preventDefault());
  playback.addEventListener('click', () => {
    userPaused = !userPaused;
    updatePlayback();
  });
  next.hidden = false;
  next.addEventListener('click', () => {
    advanceTool();
    announcement.textContent = name.textContent;
    updatePlayback();
  });
  motionPreference.addEventListener('change', releasePointer);
  document.addEventListener('visibilitychange', updatePlayback);
  document.addEventListener('portfolio:dialog-open', () => clearInterval(timer));
  projectDialog.addEventListener('close', updatePlayback);
}

if ('IntersectionObserver' in window) {
  initToolAnimation();
  document.querySelectorAll('.project-playback').forEach(playback => {
    const cover = document.getElementById(playback.getAttribute('aria-controls'));
    const { title } = projects[cover.closest('[data-project]').dataset.project];
    const images = cover.querySelectorAll('img');
    const video = cover.querySelector('video');
    Promise.allSettled(Array.from(images, image => image.decode())).then(results => {
      if (results.some(result => result.status === 'rejected')) return;
      let inView = false;
      let userPaused = false;

      function updatePlayback() {
        const motionAllowed = motionPreference.matches;
        const shouldPause = !motionAllowed || !inView || userPaused || document.hidden || document.body.classList.contains('dialog-open');
        const action = video?.ended ? 'Replay' : userPaused ? 'Play' : 'Pause';
        cover.classList.toggle('is-paused', shouldPause);
        cover.classList.toggle('project-autoplay', motionAllowed);
        playback.hidden = !motionAllowed || Boolean(video?.error);
        playback.classList.toggle('is-paused', action !== 'Pause');
        playback.setAttribute('aria-label', `${action} ${title} animation`);

        if (!video || video.error) return;
        if (shouldPause) {
          video.pause();
          if (!motionAllowed && video.currentTime > 0) video.currentTime = 0;
        } else if (video.paused && !video.ended) {
          video.play().catch(error => {
            if (error.name === 'AbortError') return;
            userPaused = true;
            updatePlayback();
          });
        }
      }

      const observer = new IntersectionObserver(([entry]) => {
        inView = video ? entry.isIntersecting : entry.intersectionRatio >= 0.5;
        updatePlayback();
      }, { threshold: video ? 0 : 0.5 });
      observer.observe(cover);
      motionPreference.addEventListener('change', updatePlayback);
      document.addEventListener('visibilitychange', updatePlayback);
      if (video) {
        document.addEventListener('portfolio:dialog-open', () => video.pause());
        projectDialog.addEventListener('close', updatePlayback);
        video.addEventListener('ended', updatePlayback);
        video.addEventListener('error', updatePlayback);
      }
      playback.addEventListener('click', () => {
        if (video?.ended) {
          video.currentTime = 0;
          userPaused = false;
        } else {
          userPaused = !userPaused;
        }
        updatePlayback();
      });
      updatePlayback();
    });
  });
}
document.querySelectorAll('[data-project]').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const project = projects[trigger.dataset.project];
    document.querySelector('#preview-title').textContent = project.title;
    document.querySelector('#preview-category').textContent = project.category;
    document.querySelector('#preview-description').textContent = project.description;
    previewTools.replaceChildren(...project.tools.map(tool => {
      const item = document.createElement('li');
      item.title = tool;
      const icon = document.createElement('img');
      icon.src = toolIcons[tool];
      icon.alt = tool;
      icon.width = 24;
      icon.height = 24;
      if (tool === 'Figma') icon.className = 'project-tool-icon-figma';
      item.append(icon);
      return item;
    }));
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
