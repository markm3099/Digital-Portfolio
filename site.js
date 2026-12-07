'use strict';

// Shared page chrome and dialog lifecycle. Homepage-specific interactions live separately.
(() => {
  document.documentElement.classList.add('js');
  const header = document.querySelector('.site-header');
  const brand = header.querySelector('.brand');
  const menuButton = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('#nav-links');
  const navActions = header.querySelector('.nav-actions');
  const mobileNav = window.matchMedia('(max-width: 760px)');
  let collapsed = false;
  let lastScrollY = window.scrollY;
  let scrollDirection = 0;
  let scrollTravel = 0;
  let scrollFrame = false;
  menuButton.hidden = false;

  const menuIsOpen = () => menuButton.getAttribute('aria-expanded') === 'true';
  function updateNavigationAvailability() {
    const hideLinks = mobileNav.matches ? !menuIsOpen() : collapsed;
    navLinks.inert = hideLinks;
    navLinks.setAttribute('aria-hidden', String(hideLinks));
    navActions.inert = mobileNav.matches || collapsed;
    navActions.setAttribute('aria-hidden', String(mobileNav.matches || collapsed));
    const hideMenuButton = !mobileNav.matches || collapsed;
    menuButton.inert = hideMenuButton;
    menuButton.setAttribute('aria-hidden', String(hideMenuButton));
  }
  function resetScrollTracking() {
    lastScrollY = window.scrollY;
    scrollDirection = 0;
    scrollTravel = 0;
  }
  function setCollapsed(next) {
    if (next && menuIsOpen()) return;
    collapsed = next;
    header.classList.toggle('is-collapsed', next);
    updateNavigationAvailability();
  }
  function closeMenu(restoreFocus = false) {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navLinks.classList.remove('is-open');
    updateNavigationAvailability();
    if (restoreFocus) menuButton.focus();
  }
  menuButton.addEventListener('click', event => {
    const open = !menuIsOpen();
    setCollapsed(false);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    navLinks.classList.toggle('is-open', open);
    updateNavigationAvailability();
    resetScrollTracking();
    if (open && event.detail === 0) navLinks.querySelector('a').focus({ preventScroll: true });
  });
  navLinks.addEventListener('click', event => {
    if (event.target.closest('a, button') && mobileNav.matches) closeMenu();
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.navigation') && menuIsOpen()) closeMenu(navLinks.contains(document.activeElement));
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuIsOpen()) closeMenu(true);
  });
  // Reveal controls before keyboard focus can reach a collapsed header.
  document.addEventListener('keydown', event => {
    if (event.key === 'Tab' && !document.querySelector('dialog[open]')) {
      setCollapsed(false);
      resetScrollTracking();
    }
  }, true);
  header.addEventListener('focusin', () => {
    setCollapsed(false);
    resetScrollTracking();
  });
  header.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' && collapsed) {
      setCollapsed(false);
      resetScrollTracking();
    }
  });
  mobileNav.addEventListener('change', () => {
    const focusedMenu = document.activeElement === menuButton;
    const focusedLink = navLinks.contains(document.activeElement);
    setCollapsed(false);
    closeMenu(mobileNav.matches && focusedLink);
    if (!mobileNav.matches && focusedMenu) brand.focus({ preventScroll: true });
    resetScrollTracking();
  });
  function updateScrollNavigation() {
    scrollFrame = false;
    if (document.body.classList.contains('dialog-open')) { resetScrollTracking(); return; }
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const currentY = Math.max(0, Math.min(window.scrollY, maxScroll));
    const delta = currentY - lastScrollY;
    lastScrollY = currentY;
    if (currentY < 80) { setCollapsed(false); scrollTravel = 0; return; }
    if (Math.abs(delta) < 1) return;
    const direction = Math.sign(delta);
    if (direction !== scrollDirection) { scrollDirection = direction; scrollTravel = 0; }
    scrollTravel += Math.abs(delta);
    const keyboardFocusInHeader = header.contains(document.activeElement) && document.activeElement.matches(':focus-visible');
    if (menuIsOpen() || keyboardFocusInHeader) {
      setCollapsed(false);
      scrollTravel = 0;
      return;
    }
    if (direction > 0 && currentY > 140 && scrollTravel >= 16) {
      setCollapsed(true);
      scrollTravel = 0;
    } else if (direction < 0 && scrollTravel >= 8) {
      setCollapsed(false);
      scrollTravel = 0;
    }
  }
  window.addEventListener('scroll', () => {
    if (!scrollFrame) { scrollFrame = true; window.requestAnimationFrame(updateScrollNavigation); }
  }, { passive: true });
  window.addEventListener('pageshow', resetScrollTracking);
  updateNavigationAvailability();

  let previousFocus;
  let savedScrollY = 0;
  function openDialog(dialog, trigger) {
    if (!dialog || document.querySelector('dialog[open]')) return;
    document.dispatchEvent(new Event('portfolio:dialog-open'));
    previousFocus = trigger;
    savedScrollY = window.scrollY;
    document.body.style.top = `-${savedScrollY}px`;
    document.body.classList.add('dialog-open');
    try { dialog.showModal(); }
    catch (error) {
      document.body.classList.remove('dialog-open');
      document.body.style.top = '';
      throw error;
    }
    dialog.scrollTop = 0;
    dialog.querySelector('[data-dialog-close]').focus({ preventScroll: true });
  }
  document.querySelectorAll('dialog').forEach(dialog => {
    let backdropPointerDown = false;
    dialog.querySelector('[data-dialog-close]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('keydown', event => {
      if (event.key !== 'Tab') return;
      const controls = [...dialog.querySelectorAll('a[href], button:not([disabled]), [tabindex="0"]')].filter(control => control.getClientRects().length > 0);
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (!first) { event.preventDefault(); return; }
      if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
    });
    dialog.addEventListener('pointerdown', event => {
      const rect = dialog.getBoundingClientRect();
      backdropPointerDown = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
    });
    dialog.addEventListener('click', event => {
      const rect = dialog.getBoundingClientRect();
      const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
      if (backdropPointerDown && outside) dialog.close();
      backdropPointerDown = false;
    });
    dialog.addEventListener('close', () => {
      dialog.querySelectorAll('video').forEach(video => video.pause());
      document.body.classList.remove('dialog-open');
      document.body.style.top = '';
      const root = document.documentElement;
      const originalBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      window.scrollTo(0, savedScrollY);
      if (previousFocus?.isConnected) {
        if (mobileNav.matches && navLinks.contains(previousFocus)) menuButton.focus({ preventScroll: true });
        else previousFocus.focus({ preventScroll: true });
      }
      root.style.scrollBehavior = originalBehavior;
      resetScrollTracking();
    });
  });
  const screenDialog = document.querySelector('#screen-dialog');
  if (screenDialog) {
    const expanded = screenDialog.querySelector('#expanded-screen');
    const caption = screenDialog.querySelector('#screen-caption');
    document.querySelectorAll('a[data-zoom]').forEach(link => {
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        const source = link.querySelector('img');
        expanded.src = link.href;
        expanded.alt = source.alt;
        expanded.classList.toggle('is-long', Number(source.getAttribute('height')) > 1100);
        caption.textContent = link.dataset.caption;
        openDialog(screenDialog, link);
        screenDialog.querySelector('[data-screen-scroll]')?.scrollTo(0, 0);
      });
    });
  }
  // Preserve links to the former homepage About section.
  if (window.location.hash === '#about' && !window.location.pathname.endsWith('/about.html')) window.location.replace('about.html');
  document.querySelectorAll('[data-year]').forEach(element => { element.textContent = new Date().getFullYear(); });
  window.portfolioSite = { openDialog };
})();
