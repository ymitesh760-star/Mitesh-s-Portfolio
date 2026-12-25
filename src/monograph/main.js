// =====================================================================
// Editorial Monograph — Interactive Archive, Hover Preview & Case-Study Drawer
// =====================================================================

import './styles.css';
import { WORKS, CREDENTIALS, JOURNEY, PROFILE } from './data.js';
import { initDeveloperEnv, registerModalOpen, registerModalClose } from './lab.js';

function initNav() {
  const nav = document.getElementById('indexNav');
  const menuBtn = document.getElementById('mobileMenuBtn');
  const menu = document.getElementById('mobileMenu');
  if (nav) {
    const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }
  if (menuBtn && menu) {
    const closeMenu = () => {
      menu.hidden = true;
      menuBtn.setAttribute('aria-expanded', 'false');
    };
    menuBtn.addEventListener('click', () => {
      const opening = menu.hidden;
      menu.hidden = !opening;
      menuBtn.setAttribute('aria-expanded', String(opening));
    });
    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 780) closeMenu();
    });
  }
}

function renderJourney() {
  const list = document.getElementById('journeyList');
  if (!list) return;
  list.innerHTML = JOURNEY.map(
    (item) => `
      <li class="journey-row">
        <span class="mono journey-stage">${item.stage}</span>
        <div class="journey-content">
          <div class="journey-head">
            <h3 class="journey-phase">${item.phase}</h3>
            <span class="mono journey-meta">${item.meta}</span>
          </div>
          <p class="journey-note">${item.note}</p>
        </div>
      </li>
    `
  ).join('');
}

function renderCredentials() {
  const list = document.getElementById('credentialsList');
  if (!list) return;
  list.innerHTML = CREDENTIALS.map(
    (item) => `
      <li>
        <a href="${item.href}" target="_blank" rel="noopener noreferrer">
          <span class="cred-title">${item.title}</span>
          <span class="cred-meta mono">${item.issuer} ↗</span>
        </a>
      </li>
    `
  ).join('');
}

function initArchiveAndDrawer() {
  const list = document.getElementById('archiveList');
  const preview = document.getElementById('hoverPreview');
  const previewImg = document.getElementById('hoverPreviewImg');
  const backdrop = document.getElementById('drawerBackdrop');
  const drawer = document.getElementById('caseDrawer');
  const drawerScroll = document.getElementById('drawerScroll');
  const closeBtn = document.getElementById('drawerCloseBtn');
  const prevBtn = document.getElementById('drawerPrevBtn');
  const nextBtn = document.getElementById('drawerNextBtn');

  if (!list || !drawer || !backdrop) return;

  // Render numbered archive rows
  list.innerHTML = WORKS.map(
    (work, idx) => `
      <button
        type="button"
        class="archive-row reveal"
        data-idx="${idx}"
        role="listitem"
        aria-label="Open case study: ${work.title}"
      >
        <span class="archive-index mono">${work.index}</span>
        <span class="archive-title">${work.title}</span>
        <span class="archive-discipline mono">${work.discipline}</span>
        <span class="archive-stack mono">${work.stackShort}</span>
        <span class="archive-cta mono">Read →</span>
      </button>
    `
  ).join('');

  // Smooth desktop cursor-following hover preview
  const isTouch = window.matchMedia?.('(pointer: coarse)').matches;
  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  let targetX = 0;
  let targetY = 0;
  let curX = 0;
  let curY = 0;
  let previewActive = false;
  let rafId = 0;

  function animatePreview() {
    if (!previewActive) {
      rafId = 0;
      return;
    }
    curX += (targetX - curX) * 0.16;
    curY += (targetY - curY) * 0.16;
    preview.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) scale(1)`;
    rafId = requestAnimationFrame(animatePreview);
  }

  if (!isTouch && !prefersReduced && preview && previewImg) {
    list.addEventListener('pointermove', (e) => {
      targetX = Math.min(window.innerWidth - 340, e.clientX + 26);
      targetY = Math.max(80, Math.min(window.innerHeight - 220, e.clientY - 95));
      if (!rafId && previewActive) rafId = requestAnimationFrame(animatePreview);
    });

    list.querySelectorAll('.archive-row').forEach((row) => {
      row.addEventListener('pointerenter', (e) => {
        const idx = Number(row.getAttribute('data-idx'));
        const work = WORKS[idx];
        if (!work) return;
        previewImg.src = work.image;
        previewImg.alt = `${work.title} preview`;
        targetX = Math.min(window.innerWidth - 340, e.clientX + 26);
        targetY = Math.max(80, Math.min(window.innerHeight - 220, e.clientY - 95));
        if (!previewActive) {
          curX = targetX;
          curY = targetY;
        }
        previewActive = true;
        preview.classList.add('is-visible');
        if (!rafId) rafId = requestAnimationFrame(animatePreview);
      });

      row.addEventListener('pointerleave', () => {
        previewActive = false;
        preview.classList.remove('is-visible');
      });
    });
  }

  // Case-study slide-over drawer
  let activeIndex = 0;
  let lastTrigger = null;

  function populateDrawer(idx) {
    const work = WORKS[idx];
    if (!work) return;
    activeIndex = idx;

    document.getElementById('drawerIndex').textContent = `CASE STUDY · ${work.index} / 0${WORKS.length}`;
    const img = document.getElementById('drawerImg');
    img.src = work.image;
    img.alt = `${work.title} screenshot`;
    document.getElementById('drawerDiscipline').textContent = work.discipline;
    document.getElementById('drawerTitle').textContent = work.title;
    document.getElementById('drawerSummary').textContent = work.summary;

    const liveLink = document.getElementById('drawerLiveLink');
    liveLink.href = work.liveUrl;
    liveLink.textContent = work.liveLabel;

    document.getElementById('drawerGithubLink').href = work.githubUrl;
    document.getElementById('drawerProblem').textContent = work.problem;
    document.getElementById('drawerWhy').textContent = work.why;
    document.getElementById('drawerContribution').textContent = work.contribution;
    document.getElementById('drawerDecisions').textContent = work.decisions;
    document.getElementById('drawerLearned').textContent = work.learned;

    document.getElementById('drawerTech').innerHTML = work.tech
      .map((t) => `<li>${t}</li>`)
      .join('');

    drawerScroll.scrollTop = 0;
  }

  function openDrawer(idx, triggerEl) {
    lastTrigger = triggerEl || document.activeElement;
    previewActive = false;
    preview?.classList.remove('is-visible');
    populateDrawer(idx);

    backdrop.hidden = false;
    drawer.hidden = false;
    registerModalOpen('case-drawer', closeDrawer);
    requestAnimationFrame(() => {
      backdrop.classList.add('is-open');
      drawer.classList.add('is-open');
      closeBtn.focus();
    });
  }

  function closeDrawer() {
    if (drawer.hidden) return;
    backdrop.classList.remove('is-open');
    drawer.classList.remove('is-open');
    registerModalClose('case-drawer');
    window.setTimeout(() => {
      backdrop.hidden = true;
      drawer.hidden = true;
      lastTrigger?.focus?.();
    }, prefersReduced ? 0 : 320);
  }

  list.addEventListener('click', (e) => {
    const row = e.target.closest('.archive-row');
    if (!row) return;
    openDrawer(Number(row.getAttribute('data-idx')), row);
  });

  closeBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeDrawer();
  });

  prevBtn.addEventListener('click', () => {
    populateDrawer((activeIndex - 1 + WORKS.length) % WORKS.length);
  });

  nextBtn.addEventListener('click', () => {
    populateDrawer((activeIndex + 1) % WORKS.length);
  });

  window.addEventListener('open-case-study', (e) => {
    const id = e.detail?.id;
    const idx = WORKS.findIndex((w) => w.id === id);
    if (idx !== -1) openDrawer(idx, document.activeElement);
  });

  window.addEventListener('keydown', (e) => {
    if (drawer.hidden) return;
    if (e.key === 'ArrowLeft') populateDrawer((activeIndex - 1 + WORKS.length) % WORKS.length);
    if (e.key === 'ArrowRight') populateDrawer((activeIndex + 1) % WORKS.length);
  });
}

function initCopyEmail() {
  const btn = document.getElementById('copyEmailBtn');
  const status = document.getElementById('copyStatus');
  if (!btn || !status) return;

  let timer = 0;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = PROFILE.email;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch {}
      document.body.removeChild(ta);
    }
    status.textContent = 'COPIED ✓';
    status.classList.add('is-copied');
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      status.textContent = 'COPY ⧉';
      status.classList.remove('is-copied');
    }, 2200);
  });
}

function initBackToTop() {
  document.getElementById('backToTopBtn')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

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
    { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
  );
  els.forEach((el) => obs.observe(el));
}

function init() {
  initNav();
  renderJourney();
  renderCredentials();
  initArchiveAndDrawer();
  initCopyEmail();
  initBackToTop();
  initDeveloperEnv();
  initReveals();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
