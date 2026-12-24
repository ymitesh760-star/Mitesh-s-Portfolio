// =====================================================================
// THE SIGNAL & BUILD LAB — Main Entry
// Live reactive waveform canvas, theme toggle, copy email toast, reveals
// =====================================================================

import './styles.css';

const THEME_KEY = 'signal-lab-theme';

function loadTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'dark';
}

function saveTheme(theme) {
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage access errors
  }
}

function initTheme() {
  const html = document.documentElement;
  const toggleBtn = document.getElementById('themeToggle');
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  function apply(theme) {
    html.setAttribute('data-theme', theme);
    metaTheme?.setAttribute('content', theme === 'dark' ? '#090a0e' : '#f8f7f4');
  }

  apply(loadTheme());

  toggleBtn?.addEventListener('click', () => {
    const current = html.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    apply(next);
    saveTheme(next);
  });
}

// ---------------- Live Reactive Waveform / FFT Signal Line ----------------
function initSignalCanvas() {
  const canvas = document.getElementById('signalCanvas');
  const readout = document.getElementById('signalReadout');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  let width = 0;
  let height = 0;
  let pointerX = 0.5;
  let pointerEnergy = 0;
  let scrollEnergy = 0;
  let lastScrollY = window.scrollY;
  let phase = 0;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();
  window.addEventListener('resize', resize);

  window.addEventListener(
    'pointermove',
    (e) => {
      pointerX = Math.max(0.05, Math.min(0.95, e.clientX / Math.max(1, window.innerWidth)));
      pointerEnergy = Math.min(1, pointerEnergy + 0.14);
    },
    { passive: true }
  );

  window.addEventListener(
    'scroll',
    () => {
      const sy = window.scrollY;
      const delta = Math.abs(sy - lastScrollY);
      lastScrollY = sy;
      if (delta > 0) {
        scrollEnergy = Math.min(1, scrollEnergy + delta / 140);
      }
    },
    { passive: true }
  );

  function render() {
    if (!width || !height) {
      requestAnimationFrame(render);
      return;
    }

    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const accentColor = isLight ? '79, 70, 229' : '99, 102, 241';
    const signalColor = isLight ? '5, 150, 105' : '16, 185, 129';

    ctx.clearRect(0, 0, width, height);

    // Subtle baseline grid rule
    const midY = height * 0.5;
    ctx.strokeStyle = isLight ? 'rgba(17, 24, 39, 0.08)' : 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, midY);
    ctx.lineTo(width, midY);
    ctx.stroke();

    // Smooth energy decay
    pointerEnergy *= 0.94;
    scrollEnergy *= 0.92;
    const totalEnergy = Math.min(1, 0.14 + pointerEnergy * 0.55 + scrollEnergy * 0.65);

    if (readout) {
      if (totalEnergy > 0.36) {
        readout.textContent = `ACTIVE · ${(totalEnergy * 100).toFixed(0)}% MOD`;
      } else {
        readout.textContent = 'IDLE · 48.0 kHz';
      }
    }

    // Draw subtle vertical FFT bars
    const barCount = Math.max(40, Math.floor(width / 14));
    const step = width / barCount;
    for (let i = 0; i <= barCount; i++) {
      const t = i / barCount;
      const dist = Math.abs(t - pointerX);
      const focus = Math.exp(-(dist * dist) * 18);
      const edgeFade = Math.sin(t * Math.PI);
      const amp =
        (0.18 + 0.82 * totalEnergy) *
        (0.45 + focus * 0.75) *
        edgeFade *
        (Math.sin(t * 14 + phase * 1.3) * 0.5 + 0.5);
      const bh = Math.max(2, amp * height * 0.42);
      ctx.fillStyle = `rgba(${accentColor}, ${(0.12 + amp * 0.25).toFixed(2)})`;
      ctx.fillRect(i * step - 1, midY - bh, 2, bh * 2);
    }

    // Draw primary smooth signal waveform line
    ctx.lineWidth = 2;
    ctx.strokeStyle = `rgba(${accentColor}, 0.92)`;
    ctx.beginPath();
    for (let x = 0; x <= width; x += 3) {
      const t = x / width;
      const dist = Math.abs(t - pointerX);
      const focus = Math.exp(-(dist * dist) * 14);
      const edgeFade = Math.sin(t * Math.PI);
      const y =
        midY +
        Math.sin(t * 11 + phase) *
          Math.cos(t * 5 - phase * 0.6) *
          edgeFade *
          (height * 0.34) *
          (0.28 + totalEnergy * 0.72) *
          (0.75 + focus * 0.6);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Secondary emerald harmonic trace
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = `rgba(${signalColor}, 0.55)`;
    ctx.beginPath();
    for (let x = 0; x <= width; x += 4) {
      const t = x / width;
      const edgeFade = Math.sin(t * Math.PI);
      const y =
        midY +
        Math.sin(t * 16 - phase * 0.9) *
          edgeFade *
          (height * 0.2) *
          (0.22 + totalEnergy * 0.65);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    if (!prefersReduced) {
      phase += 0.032 + totalEnergy * 0.045;
      requestAnimationFrame(render);
    }
  }

  render();
}

// ---------------- Copy Email Button + Toast ----------------
function initCopyEmail() {
  const btn = document.getElementById('copyEmailBtn');
  const toast = document.getElementById('copyToast');
  if (!btn || !toast) return;

  let timer = 0;

  btn.addEventListener('click', async () => {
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
        // Ignore copy fallback error
      }
      document.body.removeChild(ta);
    }

    toast.classList.add('is-visible');
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2200);
  });
}

// ---------------- Smooth Back to Top ----------------
function initBackToTop() {
  const btn = document.getElementById('backToTopBtn');
  btn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ---------------- Subtle Scroll Reveals ----------------
function initReveals() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-in'));
    return;
  }

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  els.forEach((el) => obs.observe(el));
}

function init() {
  initTheme();
  initSignalCanvas();
  initCopyEmail();
  initBackToTop();
  initReveals();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
