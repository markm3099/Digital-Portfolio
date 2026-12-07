'use strict';

// Shared by Work and About; keep both portrait experiences identical.
(() => {
// Replace this existing photograph when Mark's new portrait is ready.
const portraitImage = 'images/about-me.png';
const portraitWords = ['Curious', 'Thoughtful', 'Observant', 'Intentional', 'Adaptable', 'Precise', 'Inventive', 'Mindful', 'Creative', 'Focused', 'Open', 'Caring', 'Empathetic', 'Playful', 'Versatile', 'Reliable'];
// Fill every position in the rectangle, including all four corners.
const portraitCells = Array.from({ length: 16 }, (_, index) => [Math.floor(index / 4), index % 4]);
const portraitPuzzle = document.querySelector('#portrait-puzzle');
if (!portraitPuzzle) return;
const portraitTiles = [];
let activePortraitTile = null;
let portraitResetTimer;
let automaticFlipTimer;
let automaticPortraitTile = null;
let nextAutomaticTile = 0;
let portraitHovered = false;
let portraitFocused = false;
let portraitVisible = false;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function stopAutomaticFlips() {
  clearTimeout(automaticFlipTimer);
  if (automaticPortraitTile) setPortraitTile(automaticPortraitTile, false);
  automaticPortraitTile = null;
}

function startAutomaticFlips() {
  stopAutomaticFlips();
  if (reducedMotion.matches || document.hidden || !portraitVisible || portraitHovered || portraitFocused || document.querySelector('dialog[open]')) return;
  automaticFlipTimer = setTimeout(() => {
    automaticPortraitTile = portraitTiles[nextAutomaticTile];
    // Visit all 16 pieces, moving across the portrait between reveals.
    nextAutomaticTile = (nextAutomaticTile + 5) % portraitTiles.length;
    setPortraitTile(automaticPortraitTile, true);
    automaticFlipTimer = setTimeout(startAutomaticFlips, 2200);
  }, 1200);
}

function setPortraitTile(tile, flipped) {
  if (flipped && activePortraitTile && activePortraitTile !== tile) {
    activePortraitTile.classList.remove('is-flipped');
    activePortraitTile.setAttribute('aria-pressed', 'false');
  }
  tile.classList.toggle('is-flipped', flipped);
  tile.setAttribute('aria-pressed', String(flipped));
  activePortraitTile = flipped ? tile : activePortraitTile === tile ? null : activePortraitTile;
}
portraitCells.forEach(([row, column], index) => {
  const word = portraitWords[index];
  const tile = document.createElement('button');
  tile.type = 'button';
  tile.className = 'portrait-tile';
  tile.style.gridRow = row + 1;
  tile.style.gridColumn = column + 1;
  tile.style.setProperty('--image-left', `${-column * 100}%`);
  tile.style.setProperty('--image-top', `${-row * 100}%`);
  tile.setAttribute('aria-label', `Portrait piece: ${word}`);
  tile.setAttribute('aria-pressed', 'false');
  tile.tabIndex = index === 0 ? 0 : -1;
  tile.innerHTML = `<span class="tile-inner" aria-hidden="true"><span class="tile-front"><img src="${portraitImage}" width="1000" height="1500" alt="" draggable="false"></span><span class="tile-back">${word}</span></span>`;
  tile.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    clearTimeout(portraitResetTimer);
    setPortraitTile(tile, true);
  });
  tile.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse') return;
    portraitResetTimer = setTimeout(() => setPortraitTile(tile, false), 160);
  });
  tile.addEventListener('click', event => {
    clearTimeout(portraitResetTimer);
    if (event.detail > 0 && event.pointerType === 'mouse') return;
    setPortraitTile(tile, tile.getAttribute('aria-pressed') !== 'true');
  });
  tile.addEventListener('focus', () => {
    portraitTiles.forEach(piece => { piece.tabIndex = piece === tile ? 0 : -1; });
  });
  tile.addEventListener('blur', () => setPortraitTile(tile, false));
  tile.addEventListener('keydown', event => {
    if (event.key === 'Escape') { setPortraitTile(tile, false); return; }
    const offsets = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] };
    if (!offsets[event.key]) return;
    event.preventDefault();
    const [dy, dx] = offsets[event.key];
    let nextRow = row;
    let nextColumn = column;
    for (let step = 0; step < 4; step += 1) {
      nextRow = (nextRow + dy + 4) % 4;
      nextColumn = (nextColumn + dx + 4) % 4;
      const nextIndex = portraitCells.findIndex(([r, c]) => r === nextRow && c === nextColumn);
      if (nextIndex >= 0) { portraitTiles[nextIndex].focus(); break; }
    }
  });
  portraitTiles.push(tile);
  portraitPuzzle.append(tile);
});

portraitPuzzle.addEventListener('pointerenter', event => {
  if (event.pointerType !== 'mouse') return;
  portraitHovered = true;
  stopAutomaticFlips();
});
portraitPuzzle.addEventListener('pointerleave', event => {
  if (event.pointerType !== 'mouse') return;
  portraitHovered = false;
  startAutomaticFlips();
});
portraitPuzzle.addEventListener('focusin', () => {
  portraitFocused = true;
  stopAutomaticFlips();
});
portraitPuzzle.addEventListener('focusout', event => {
  if (portraitPuzzle.contains(event.relatedTarget)) return;
  portraitFocused = false;
  startAutomaticFlips();
});

const portraitObserver = new IntersectionObserver(entries => {
  portraitVisible = entries[0].isIntersecting;
  startAutomaticFlips();
}, { threshold: 0.2 });
portraitObserver.observe(portraitPuzzle);
document.addEventListener('visibilitychange', startAutomaticFlips);
reducedMotion.addEventListener('change', startAutomaticFlips);
document.addEventListener('close', startAutomaticFlips, true);

document.addEventListener('portfolio:dialog-open', () => {
  stopAutomaticFlips();
  clearTimeout(portraitResetTimer);
  if (activePortraitTile) setPortraitTile(activePortraitTile, false);
});
})();
