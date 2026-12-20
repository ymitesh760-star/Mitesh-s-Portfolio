// =====================================================================
// THE INK PORTFOLIO — Main Entry & Pen Physics Controller
// =====================================================================

import './styles.css';
import { createFountainPenSVG, createInkBottleSVG, createWaxSealSVG } from './props.js';
import { createHeroController } from './heroCalligraphy.js';
import { createScrollInkLayer } from './scrollInk.js';
import { createPenSound } from './penSound.js';

const INK_PALETTE = [
  { hex: '#1b2560', name: 'Deep Blue-Black' },
  { hex: '#2343c4', name: 'Royal Cobalt' },
  { hex: '#ff5a36', name: 'Vermilion Tomato' },
  { hex: '#1f6f54', name: 'Forest Emerald' },
];

const STORAGE_KEY = 'ink-portfolio-color-index';

function loadInkIndex() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const idx = Number.parseInt(raw, 10);
    if (Number.isFinite(idx) && idx >= 0 && idx < INK_PALETTE.length) return idx;
  } catch {
    // Ignore storage access errors
  }
  return 0;
}

function saveInkIndex(idx) {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(idx));
  } catch {
    // Ignore storage access errors
  }
}

function init() {
  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  // Core DOM refs
  const pageEl = document.getElementById('page');
  const svgEl = document.getElementById('inkOverlay');
  const siteNav = document.getElementById('siteNav');
  const heroEl = document.getElementById('top');
  const heroCanvas = document.getElementById('heroCanvas');
  const greetingEl = document.getElementById('heroGreeting');
  const doodleCanvas = document.getElementById('doodleCanvas');
  const clearDoodleBtn = document.getElementById('clearDoodleBtn');
  const inkBottleBtn = document.getElementById('inkBottleBtn');
  const inkBottleMount = document.getElementById('inkBottleMount');
  const inkRipple = document.getElementById('inkRipple');
  const inkSwatchLabel = document.getElementById('inkSwatchLabel');
  const waxSealEl = document.getElementById('waxSeal');
  const sealToastEl = document.getElementById('sealToast');
  const soundToggleBtn = document.getElementById('soundToggleBtn');
  const penLayer = document.getElementById('penLayer');
  const penRig = document.getElementById('penRig');
  const penMount = document.getElementById('penMount');
  const inkDropEl = document.getElementById('inkDrop');

  // State
  let inkIndex = loadInkIndex();
  const getInkColor = () => INK_PALETTE[inkIndex].hex;
  const penSound = createPenSound();

  function syncSoundButton() {
    const on = penSound.isEnabled();
    soundToggleBtn?.classList.toggle('is-on', on);
    soundToggleBtn?.setAttribute('aria-pressed', String(on));
  }
  syncSoundButton();

  soundToggleBtn?.addEventListener('click', async () => {
    await penSound.toggle();
    syncSoundButton();
  });

  // Unlock AudioContext cleanly on first user gesture if user previously opted in
  window.addEventListener('pointerdown', () => penSound.unlock(), { once: true });

  // Mount glossy inline SVG props
  penMount.innerHTML = createFountainPenSVG();
  inkBottleMount.innerHTML = createInkBottleSVG(getInkColor());
  waxSealEl.innerHTML = createWaxSealSVG();

  let heroController = null;
  let scrollInk = null;

  function applyInkColor(hex, label) {
    document.documentElement.style.setProperty('--ink', hex);
    inkSwatchLabel.textContent = label;
    document.querySelectorAll('[data-ink-surface]').forEach((el) => {
      el.setAttribute('fill', hex);
    });
    document.querySelectorAll('[data-nib-ink]').forEach((el) => {
      el.setAttribute('fill', hex);
    });
    inkDropEl.style.background = hex;
    heroController?.setInkColor(hex);
    scrollInk?.updateInkColor(hex);
  }

  applyInkColor(INK_PALETTE[inkIndex].hex, INK_PALETTE[inkIndex].name);

  // Apply polaroid tilt angles
  document.querySelectorAll('.polaroid').forEach((card) => {
    const tilt = card.getAttribute('data-tilt') || '0';
    card.style.setProperty('--tilt', `${tilt}deg`);
  });

  // ---------------- Pen Physics State ----------------
  const pen = {
    x: window.innerWidth * 0.5,
    y: window.innerHeight * 0.45,
    targetX: window.innerWidth * 0.5,
    targetY: window.innerHeight * 0.45,
    vx: 0,
    writing: false,
    visible: false,
    dipping: false,
    idleTimer: 0,
  };

  function setPenTarget(x, y, writing = false, forceShow = false) {
    if (prefersReduced) return;
    if (pen.dipping && !forceShow) return;
    pen.targetX = x;
    pen.targetY = y;
    pen.writing = writing;
    pen.visible = true;
    penLayer.classList.add('is-visible');
  }

  function startPenLoop() {
    if (prefersReduced) return;
    let lastTs = performance.now();

    const step = (ts) => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

      // Smoothly ease 55% toward target each frame (normalized around 60fps)
      const ease = 1 - Math.pow(1 - 0.55, dt * 60);
      const prevX = pen.x;
      pen.x += (pen.targetX - pen.x) * ease;
      pen.y += (pen.targetY - pen.y) * ease;
      pen.vx = pen.x - prevX;

      // Velocity-based tilt up to ±9deg around base ~32deg
      const tiltOffset = Math.max(-9, Math.min(9, pen.vx * 0.42));
      const angle = 32 + tiltOffset;
      const liftY = pen.writing ? 0 : -12;

      penRig.classList.toggle('is-lifted', !pen.writing);
      // Nib tip at (22, 300) sits at exact (pen.x, pen.y)
      penRig.style.transform = `translate3d(${(pen.x - 22).toFixed(2)}px, ${(pen.y - 300 + liftY).toFixed(2)}px, 0) rotate(${angle.toFixed(2)}deg)`;

      requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }

  // ---------------- Hero Controller ----------------
  heroController = createHeroController({
    heroEl,
    heroCanvas,
    greetingEl,
    doodleCanvas,
    clearBtn: clearDoodleBtn,
    getInkColor,
    onPenMove: (x, y, writing, force) => {
      setPenTarget(x, y, writing, force);
      if (writing && heroController?.isDoodling()) {
        penSound.triggerDrawScratch(6);
      } else if (!writing && heroController?.isDoodling()) {
        penSound.stop();
      }
    },
    onIntroComplete: () => {
      document.body.classList.add('intro-done');
      siteNav.classList.add('is-visible');
      pen.writing = false;
      // Rebuild scroll ink overlay now that hero swoosh position is settled
      if (scrollInk) {
        scrollInk.buildPaths(false);
        const r = scrollInk.getScrollRatio();
        scrollInk.update(r);
      }
    },
  });

  // ---------------- Scroll Ink Layer ----------------
  scrollInk = createScrollInkLayer({
    pageEl,
    svgEl,
    heroController,
    getInkColor,
    waxSealEl,
  });

  let lastScrollY = window.scrollY;

  function updateOnScroll() {
    const sy = window.scrollY;
    const deltaY = sy - lastScrollY;
    lastScrollY = sy;

    siteNav.classList.toggle('is-scrolled', sy > 36);

    // Trigger soft audible paper scratch on scroll
    if (Math.abs(deltaY) > 1) {
      penSound.triggerScrollScratch(deltaY);
    }

    // Scrolling immediately completes the intro
    if (!heroController.isIntroDone() && sy > 14) {
      heroController.finishIntroImmediately();
    }

    if (prefersReduced) return;

    const ratio = scrollInk.getScrollRatio();
    const { activeTip, isWriting } = scrollInk.update(ratio);

    if (heroController.isIntroDone() && !heroController.isDoodling() && !pen.dipping) {
      if (activeTip && sy > 20) {
        // Keep pen vertically inside safe viewport area below fixed navbar (76px)
        const safeY = Math.max(76, Math.min(window.innerHeight - 24, activeTip.y));
        setPenTarget(activeTip.x, safeY, isWriting);
      } else if (!activeTip && ratio >= 0.94 && waxSealEl) {
        // Gracefully rest lifted pen diagonally beside the red MHY wax seal,
        // well above the footer divider line on both desktop and mobile (390px)
        const sealRect = waxSealEl.getBoundingClientRect();
        const footerEl = document.querySelector('.site-footer');
        const footerTop = footerEl ? footerEl.getBoundingClientRect().top : window.innerHeight;
        const restX = Math.min(window.innerWidth - 36, sealRect.right + 18);
        const restY = Math.min(footerTop - 36, sealRect.top + sealRect.height * 0.44);
        setPenTarget(restX, Math.max(76, restY), false);
      } else if (sy <= 20) {
        pen.writing = false;
      }
    }
  }

  window.addEventListener('scroll', updateOnScroll, { passive: true });

  // ---------------- Ink Bottle Dip Interaction ----------------
  function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async function handleBottleDip() {
    if (pen.dipping) return;
    if (!heroController.isIntroDone()) {
      heroController.finishIntroImmediately();
    }

    const bottleRect = inkBottleBtn.getBoundingClientRect();
    const mouthX = bottleRect.left + bottleRect.width * 0.5;
    const mouthY = bottleRect.top + 18;

    const returnX = pen.targetX;
    const returnY = pen.targetY;

    // Cycle ink color
    inkIndex = (inkIndex + 1) % INK_PALETTE.length;
    saveInkIndex(inkIndex);
    const nextInk = INK_PALETTE[inkIndex];

    if (prefersReduced) {
      applyInkColor(nextInk.hex, nextInk.name);
      return;
    }

    pen.dipping = true;

    // 1. Fly lifted pen over bottle mouth
    setPenTarget(mouthX, mouthY - 22, false, true);
    await wait(290);

    // 2. Dip nib straight down into open ink pool
    setPenTarget(mouthX, mouthY + 4, true, true);
    inkRipple.classList.remove('is-active');
    void inkRipple.offsetWidth;
    inkRipple.classList.add('is-active');
    applyInkColor(nextInk.hex, nextInk.name);
    await wait(260);

    // 3. Lift with ink drop effect
    setPenTarget(mouthX, mouthY - 26, false, true);
    inkDropEl.style.left = `${mouthX}px`;
    inkDropEl.style.top = `${mouthY + 6}px`;
    inkDropEl.classList.remove('is-falling');
    void inkDropEl.offsetWidth;
    inkDropEl.classList.add('is-falling');
    await wait(250);

    // 4. Return pen to previous writing position
    setPenTarget(returnX, returnY, false, true);
    pen.dipping = false;
  }

  inkBottleBtn.addEventListener('click', handleBottleDip);

  // ---------------- Interactive Wax Seal (Stamp Bounce + Copy Email) ----------------
  let toastTimer = 0;

  async function copyEmailFromSeal() {
    waxSealEl.classList.remove('is-bouncing');
    void waxSealEl.offsetWidth;
    waxSealEl.classList.add('is-bouncing');

    const email = 'ymitesh760@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = email;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {
        // Ignore copy fallback failure
      }
      document.body.removeChild(ta);
    }

    if (sealToastEl) {
      sealToastEl.classList.add('is-visible');
      clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        sealToastEl.classList.remove('is-visible');
      }, 2200);
    }
  }

  waxSealEl?.addEventListener('click', copyEmailFromSeal);

  // ---------------- Footer Back-to-Top Rewind Button ----------------
  const backToTopBtn = document.getElementById('backToTopBtn');
  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ---------------- Debounced Resize (150ms) ----------------
  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      heroController.resize();
      scrollInk.buildPaths(true);
      if (prefersReduced) scrollInk.showAllImmediately();
    }, 150);
  });

  // Re-measure SVG paths after images/assets finish loading so coordinates never drift
  window.addEventListener('load', () => {
    heroController.resize();
    scrollInk.buildPaths(true);
    if (prefersReduced) scrollInk.showAllImmediately();
  });

  // ---------------- Boot ----------------
  document.fonts?.ready.then(() => {
    scrollInk.buildPaths(false);

    if (prefersReduced) {
      heroController.startIntro(true);
      document.body.classList.add('intro-done');
      siteNav.classList.add('is-visible');
      scrollInk.showAllImmediately();
    } else {
      startPenLoop();
      if (window.scrollY > 20) {
        heroController.startIntro(true);
        updateOnScroll();
      } else {
        heroController.startIntro(false);
      }
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
