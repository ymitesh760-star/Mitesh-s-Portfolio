// =====================================================================
// Editorial Monograph — Interactive Developer Environment Engine
// Terminal · Automation Lab · Skill Constellation · Build Journal ·
// Mini Challenge · MITESH.EXE Assistant
// =====================================================================

import './lab.css';
import { WORKS, JOURNEY, PROFILE } from './data.js';
import { initFunctionalAutomationLab } from './automationLab.js';
import { initInteractiveSkillConstellation } from './skillConstellation.js';
import { initDeveloperChallenge } from './developerChallenge.js';
import { initLivingBuildJournal } from './buildJournal.js';
import {
  ASSISTANT_QA,
} from './labData.js';

function nowStamp() {
  const d = new Date();
  return d.toTimeString().slice(0, 8);
}

// Shared topmost-modal stack for Escape key & body scroll-lock safety
const openModals = [];
function registerModalOpen(id, closeFn) {
  const existing = openModals.findIndex((m) => m.id === id);
  if (existing !== -1) openModals.splice(existing, 1);
  openModals.push({ id, closeFn });
  document.body.classList.add('drawer-open');
}
function registerModalClose(id) {
  const idx = openModals.findIndex((m) => m.id === id);
  if (idx !== -1) openModals.splice(idx, 1);
  if (openModals.length === 0) {
    document.body.classList.remove('drawer-open');
  }
}

window.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (openModals.length === 0) return;
  const top = openModals[openModals.length - 1];
  e.preventDefault();
  top.closeFn();
});

export { registerModalOpen, registerModalClose };

// Single shared source of truth for Terminal & MITESH.EXE
// activePanel: null | "terminal" | "assistant"
let activePanel = null;
const panelHandlers = {
  terminal: { onOpen: null, onClose: null },
  assistant: { onOpen: null, onClose: null },
};

function setActivePanel(next, triggerEl = null) {
  if (next === activePanel) {
    next = null;
  }
  const prev = activePanel;
  activePanel = next;

  if (prev && prev !== next) {
    panelHandlers[prev].onClose?.();
    registerModalClose(prev);
  }

  if (next) {
    panelHandlers[next].onOpen?.(triggerEl);
    registerModalOpen(next, () => setActivePanel(null));
  }
}

// ---------------- 1. Interactive Developer Terminal ----------------
function initTerminal() {
  const openBtn = document.getElementById('terminalToggleBtn');
  const backdrop = document.getElementById('terminalBackdrop');
  const modal = document.getElementById('terminalModal');
  const closeBtn = document.getElementById('terminalCloseBtn');
  const body = document.getElementById('terminalBody');
  const input = document.getElementById('terminalInput');
  if (!modal || !backdrop || !body || !input) return;

  const history = [];
  let histIdx = -1;
  let lastTrigger = null;

  const COMMANDS = {
    help: () =>
      [
        'Available commands:',
        '  about              — who I am & focus areas',
        '  projects           — 6 verified shipped builds',
        '  skills             — core languages & domains',
        '  journey            — chronological learning path',
        '  currently-building — active work right now',
        '  contact            — email, GitHub & LinkedIn',
        '  whoami             — quick identity check',
        '  clear              — clear terminal output',
      ].join('\n'),
    about: () =>
      'Mitesh Yadav — B.Tech CSE undergraduate at ITM Skills University (2025–2029), Mumbai.\nIndependent thinker & product builder working across Full-Stack, AI/ML, and Automation.',
    projects: () =>
      WORKS.map((w) => `${w.index}  ${w.title} — ${w.discipline}\n    ${w.liveUrl}`).join('\n'),
    skills: () =>
      'Full-Stack Development · Python · AI/ML · SQL & Databases (HackerRank Basic & Intermediate) · Automation · Software Engineering · Networking Basics (Cisco NetAcad)',
    journey: () =>
      JOURNEY.map((j) => `${j.stage}  ${j.phase} (${j.meta})`).join('\n'),
    'currently-building': () =>
      'Voice Flow — cross-platform dictation utility (FastAPI, mlx-whisper, Electron, React, Expo Android).',
    contact: () =>
      `Email:    ${PROFILE.email}\nGitHub:   ${PROFILE.githubUrl}\nLinkedIn: ${PROFILE.linkedinUrl}`,
    whoami: () =>
      'guest@monograph — exploring the digital journal of Mitesh Yadav.',
    'sudo hire-mitesh': () =>
      '[ok] permission granted. Reaching out at ymitesh760@gmail.com is the fastest way to start a conversation.',
  };

  function appendLine(text, className = '') {
    const el = document.createElement('div');
    el.className = `term-line mono ${className}`.trim();
    el.textContent = text;
    body.appendChild(el);
    body.scrollTop = body.scrollHeight;
  }

  function runCommand(raw) {
    const cmd = raw.trim();
    if (!cmd) return;
    history.push(cmd);
    histIdx = history.length;

    appendLine(`> ${cmd}`, 'term-cmd');
    const key = cmd.toLowerCase();
    if (key === 'clear') {
      body.innerHTML = '';
      return;
    }
    const handler = COMMANDS[key];
    if (handler) {
      appendLine(handler());
    } else {
      appendLine(`command not found: ${cmd} — type "help" for available commands.`);
    }
  }

  function open(triggerEl) {
    lastTrigger = triggerEl || document.activeElement;
    backdrop.hidden = false;
    modal.hidden = false;
    backdrop.setAttribute('aria-hidden', 'false');
    modal.setAttribute('aria-hidden', 'false');
    modal.classList.add('is-open');
    if (!body.children.length) {
      appendLine('Mitesh Yadav · Editorial Monograph Terminal\nType "help" to list available commands.');
    }
    window.setTimeout(() => input.focus(), 10);
  }

  function close() {
    backdrop.hidden = true;
    modal.hidden = true;
    backdrop.setAttribute('aria-hidden', 'true');
    modal.setAttribute('aria-hidden', 'true');
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    lastTrigger?.focus?.();
  }

  panelHandlers.terminal.onOpen = open;
  panelHandlers.terminal.onClose = close;

  openBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    setActivePanel('terminal', openBtn);
  });
  closeBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    setActivePanel(null);
  });
  backdrop.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) setActivePanel(null);
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      runCommand(input.value);
      input.value = '';
    } else if (e.key === 'ArrowUp') {
      if (!history.length) return;
      e.preventDefault();
      histIdx = Math.max(0, histIdx - 1);
      input.value = history[histIdx] || '';
    } else if (e.key === 'ArrowDown') {
      if (!history.length) return;
      e.preventDefault();
      histIdx = Math.min(history.length, histIdx + 1);
      input.value = history[histIdx] || '';
    }
  });

  window.addEventListener('keydown', (e) => {
    const tag = (document.activeElement?.tagName || '').toLowerCase();
    const isTyping = tag === 'input' || tag === 'textarea';
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      setActivePanel('terminal', document.activeElement);
    } else if (e.key === '`' && !isTyping && activePanel !== 'terminal') {
      e.preventDefault();
      setActivePanel('terminal', document.activeElement);
    }
  });
}

// ---------------- 2. Personal Automation Lab ----------------
function initAutomationLab() {
  const tabsEl = document.getElementById('labTabs');
  const noteEl = document.getElementById('labNote');
  const pipeEl = document.getElementById('labPipeline');
  const runBtn = document.getElementById('labRunBtn');
  const resetBtn = document.getElementById('labResetBtn');
  const logEl = document.getElementById('labLog');
  if (!tabsEl || !pipeEl || !runBtn || !logEl) return;

  let activeIdx = 0;
  let running = false;
  let timers = [];

  function clearTimers() {
    timers.forEach((t) => clearTimeout(t));
    timers = [];
  }

  function renderTabs() {
    tabsEl.innerHTML = AUTOMATION_WORKFLOWS.map(
      (wf, i) => `
        <button type="button" class="lab-tab mono ${i === activeIdx ? 'is-active' : ''}" data-wf="${i}">
          ${wf.label}
        </button>
      `
    ).join('');
  }

  function renderPipeline() {
    const wf = AUTOMATION_WORKFLOWS[activeIdx];
    noteEl.textContent = wf.note;
    pipeEl.innerHTML = wf.steps
      .map(
        (s, i) => `
          <div class="lab-node" data-step="${i}" data-state="idle">
            <div class="lab-node-top mono">
              <span>${s.stage}</span>
              <span class="lab-state" data-state-label="${i}">IDLE</span>
            </div>
            <h3>${s.title}</h3>
            <p>${s.detail}</p>
          </div>
          ${i < wf.steps.length - 1 ? '<div class="lab-connector mono" aria-hidden="true">→</div>' : ''}
        `
      )
      .join('');
    logEl.innerHTML = '<div class="lab-log-line mono"><span class="lab-log-time">--:--:--</span><span>Ready. Click Run Simulation to step through this workflow.</span></div>';
    runBtn.disabled = false;
    running = false;
  }

  function addLog(stage, text) {
    const line = document.createElement('div');
    line.className = 'lab-log-line mono';
    line.innerHTML = `<span class="lab-log-time">${nowStamp()}</span><span><strong>${stage}</strong> — ${text}</span>`;
    logEl.appendChild(line);
  }

  function resetStatesToIdle() {
    const wf = AUTOMATION_WORKFLOWS[activeIdx];
    wf.steps.forEach((_, i) => {
      const node = pipeEl.querySelector(`[data-step="${i}"]`);
      const label = pipeEl.querySelector(`[data-state-label="${i}"]`);
      if (node) node.setAttribute('data-state', 'idle');
      if (label) label.textContent = 'IDLE';
    });
  }

  function runSimulation() {
    if (running) return;
    running = true;
    runBtn.disabled = true;
    clearTimers();
    logEl.innerHTML = '';
    resetStatesToIdle();
    if (resetBtn) resetBtn.textContent = 'Cancel';

    const stepDelay = 700;
    wf.steps.forEach((step, i) => {
      timers.push(
        window.setTimeout(() => {
          const node = pipeEl.querySelector(`[data-step="${i}"]`);
          const label = pipeEl.querySelector(`[data-state-label="${i}"]`);
          node.setAttribute('data-state', 'running');
          label.textContent = 'RUNNING';
          addLog(step.stage, step.log);
        }, i * stepDelay)
      );

      timers.push(
        window.setTimeout(() => {
          const node = pipeEl.querySelector(`[data-step="${i}"]`);
          const label = pipeEl.querySelector(`[data-state-label="${i}"]`);
          node.setAttribute('data-state', 'done');
          label.textContent = 'DONE';
          if (i === wf.steps.length - 1) {
            running = false;
            runBtn.disabled = false;
            if (resetBtn) resetBtn.textContent = 'Reset';
          }
        }, i * stepDelay + 520)
      );
    });
  }

  tabsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-wf]');
    if (!btn) return;
    clearTimers();
    activeIdx = Number(btn.getAttribute('data-wf'));
    renderTabs();
    renderPipeline();
  });

  runBtn.addEventListener('click', runSimulation);
  resetBtn?.addEventListener('click', () => {
    const wasRunning = running;
    clearTimers();
    running = false;
    runBtn.disabled = false;
    resetBtn.textContent = 'Reset';
    if (wasRunning) {
      resetStatesToIdle();
      addLog('CANCELLED', 'simulation stopped by user');
    } else {
      renderPipeline();
    }
  });

  renderTabs();
  renderPipeline();
}

// ---------------- 3. Interactive Skill Constellation ----------------
function initSkillConstellation() {
  const stage = document.getElementById('constellationStage');
  const linesSvg = document.getElementById('constellationLines');
  const panel = document.getElementById('skillPanel');
  if (!stage || !linesSvg || !panel) return;

  let selectedId = SKILL_NODES[0].id;

  // Build unique edges
  const edges = [];
  const seen = new Set();
  SKILL_NODES.forEach((node) => {
    node.links.forEach((targetId) => {
      const key = [node.id, targetId].sort().join('--');
      if (!seen.has(key)) {
        seen.add(key);
        const target = SKILL_NODES.find((n) => n.id === targetId);
        if (target) edges.push({ a: node, b: target });
      }
    });
  });

  function render() {
    const selected = SKILL_NODES.find((n) => n.id === selectedId) || SKILL_NODES[0];

    linesSvg.innerHTML = edges
      .map((e) => {
        const linked = e.a.id === selected.id || e.b.id === selected.id;
        return `<line x1="${e.a.x}%" y1="${e.a.y}%" x2="${e.b.x}%" y2="${e.b.y}%" class="${linked ? 'is-linked' : ''}" />`;
      })
      .join('');

    stage.querySelectorAll('.skill-node-btn').forEach((el) => el.remove());
    SKILL_NODES.forEach((node) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isSelected = node.id === selected.id;
      const isLinked = selected.links.includes(node.id);
      btn.className = `skill-node-btn mono ${isSelected ? 'is-selected' : ''} ${isLinked ? 'is-linked' : ''}`;
      btn.style.left = `${node.x}%`;
      btn.style.top = `${node.y}%`;
      btn.textContent = node.label;
      btn.setAttribute('aria-pressed', String(isSelected));
      btn.addEventListener('click', () => {
        selectedId = node.id;
        render();
      });
      stage.appendChild(btn);
    });

    panel.innerHTML = `
      <div>
        <p class="mono chapter-label" style="margin-bottom:0.5rem;">SELECTED NODE</p>
        <h3>${selected.label}</h3>
        <p>${selected.detail}</p>
      </div>
      <div class="skill-meta-block">
        <h4 class="mono">CORE TECHNOLOGIES</h4>
        <ul class="skill-chips mono">${selected.tech.map((t) => `<li>${t}</li>`).join('')}</ul>
      </div>
      <div class="skill-meta-block">
        <h4 class="mono">RELATED PROJECTS</h4>
        <ul class="skill-chips mono">${selected.projects.map((p) => `<li>${p}</li>`).join('')}</ul>
      </div>
    `;
  }

  render();
}

// ---------------- 4. Living Build Journal ----------------
function renderBuildJournal() {
  const list = document.getElementById('buildJournalList');
  if (!list) return;
  list.innerHTML = BUILD_JOURNAL.map(
    (entry) => `
      <li class="journal-row">
        <span class="journal-group mono">${entry.group}</span>
        <div class="journal-main">
          <h3>${entry.title}</h3>
          <p>${entry.note}</p>
        </div>
        <span class="journal-meta mono">${entry.meta}</span>
      </li>
    `
  ).join('');
}

// ---------------- 5. Compact Developer Mini Challenge ----------------
function initMiniChallenge() {
  const toggleBtn = document.getElementById('challengeToggleBtn');
  const panel = document.getElementById('challengePanel');
  if (!toggleBtn || !panel) return;

  let idx = 0;
  let score = 0;
  let startTime = 0;
  let answered = false;

  function render() {
    if (idx >= MINI_CHALLENGES.length) {
      const secs = Math.max(1, Math.round((performance.now() - startTime) / 1000));
      panel.innerHTML = `
        <div class="challenge-meta mono">
          <span>COMPLETE</span>
          <span>SCORE: ${score}/${MINI_CHALLENGES.length} · ${secs}s</span>
        </div>
        <p class="challenge-prompt">Finished all 3 micro-challenges. Nice focus.</p>
        <div class="lab-controls">
          <button type="button" class="mono-btn mono" id="chReplayBtn">Replay</button>
          <button type="button" class="mono-btn-ghost mono" id="chCloseBtn">Close</button>
        </div>
      `;
      panel.querySelector('#chReplayBtn')?.addEventListener('click', reset);
      panel.querySelector('#chCloseBtn')?.addEventListener('click', closePanel);
      return;
    }

    const q = MINI_CHALLENGES[idx];
    panel.innerHTML = `
      <div class="challenge-meta mono">
        <span>${q.type} · ${idx + 1}/${MINI_CHALLENGES.length}</span>
        <span>SCORE: ${score}</span>
      </div>
      <p class="challenge-prompt">${q.prompt}</p>
      ${q.code ? `<pre class="challenge-code mono">${q.code}</pre>` : ''}
      <div class="challenge-options">
        ${q.options
          .map(
            (opt, i) => `<button type="button" class="challenge-opt" data-opt="${i}">${opt}</button>`
          )
          .join('')}
      </div>
      <p class="challenge-feedback" id="chFeedback"></p>
      <div class="lab-controls">
        <button type="button" class="mono-btn mono" id="chNextBtn" hidden>Next →</button>
        <button type="button" class="mono-btn-ghost mono" id="chResetBtn">Reset</button>
        <button type="button" class="mono-btn-ghost mono" id="chExitBtn">Close</button>
      </div>
    `;

    answered = false;
    panel.querySelectorAll('[data-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const chosen = Number(btn.getAttribute('data-opt'));
        const ok = chosen === q.answer;
        if (ok) score += 1;
        btn.classList.add(ok ? 'is-correct' : 'is-wrong');
        if (!ok) {
          panel.querySelector(`[data-opt="${q.answer}"]`)?.classList.add('is-correct');
        }
        panel.querySelectorAll('[data-opt]').forEach((b) => (b.disabled = true));
        panel.querySelector('#chFeedback').textContent = `${ok ? 'Correct — ' : 'Not quite — '}${q.explanation}`;
        panel.querySelector('#chNextBtn').hidden = false;
      });
    });

    panel.querySelector('#chNextBtn')?.addEventListener('click', () => {
      idx += 1;
      render();
    });
    panel.querySelector('#chResetBtn')?.addEventListener('click', reset);
    panel.querySelector('#chExitBtn')?.addEventListener('click', closePanel);
  }

  function closePanel() {
    panel.hidden = true;
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.focus();
  }

  function reset() {
    idx = 0;
    score = 0;
    startTime = performance.now();
    render();
  }

  toggleBtn.addEventListener('click', () => {
    const opening = panel.hidden;
    panel.hidden = !opening;
    toggleBtn.setAttribute('aria-expanded', String(opening));
    if (opening) reset();
  });
}

// ---------------- 6. MITESH.EXE Predefined Assistant ----------------
function initAssistant() {
  const openBtn = document.getElementById('assistantToggleBtn');
  const drawer = document.getElementById('assistantDrawer');
  const closeBtn = document.getElementById('assistantCloseBtn');
  const msgs = document.getElementById('assistantMessages');
  const chips = document.getElementById('assistantChips');
  if (!drawer || !msgs || !chips) return;

  function addMsg(text, isUser = false) {
    const el = document.createElement('div');
    el.className = `assist-msg ${isUser ? 'assist-msg-user mono' : ''}`;
    el.textContent = text;
    msgs.appendChild(el);
    msgs.scrollTop = msgs.scrollHeight;
  }

  chips.innerHTML = ASSISTANT_QA.map(
    (q) => `<button type="button" class="assist-chip mono" data-qa="${q.id}">${q.label}</button>`
  ).join('');

  chips.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-qa]');
    if (!btn) return;
    const item = ASSISTANT_QA.find((q) => q.id === btn.getAttribute('data-qa'));
    if (!item) return;
    addMsg(item.label, true);
    addMsg(item.answer, false);
  });

  function open() {
    drawer.hidden = false;
    drawer.setAttribute('aria-hidden', 'false');
    drawer.classList.add('is-open');
    if (!msgs.children.length) {
      addMsg('Hi — I am MITESH.EXE, a predefined guide to this portfolio. Pick a topic below.');
    }
    closeBtn?.focus();
  }

  function close() {
    drawer.hidden = true;
    drawer.setAttribute('aria-hidden', 'true');
    drawer.classList.remove('is-open');
    document.body.style.overflow = '';
    openBtn?.focus();
  }

  panelHandlers.assistant.onOpen = open;
  panelHandlers.assistant.onClose = close;

  openBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    setActivePanel('assistant', openBtn);
  });
  closeBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    setActivePanel(null);
  });
}

export function initDeveloperEnv() {
  initTerminal();
  initFunctionalAutomationLab();
  initInteractiveSkillConstellation();
  initLivingBuildJournal();
  initDeveloperChallenge();
  initAssistant();
}
