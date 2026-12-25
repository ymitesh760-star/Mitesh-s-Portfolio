// =====================================================================
// Phase 4: Developer Challenge Engine
// Optional, calm editorial quiz with strict timer cleanup & no lock leaks
// =====================================================================

import { CHALLENGE_MODES, CHALLENGE_QUESTIONS } from './challengeData.js';

const SECONDS_PER_QUESTION = 45;

export function initDeveloperChallenge() {
  const toggleBtn = document.getElementById('challengeToggleBtn');
  const panel = document.getElementById('challengePanel');
  if (!toggleBtn || !panel) return;

  let activeMode = 'all';
  let timerEnabled = false;
  let sessionQuestions = [];
  let idx = 0;
  let score = 0;
  let answered = false;
  let view = 'entry'; // 'entry' | 'question' | 'summary'
  let timeLeft = SECONDS_PER_QUESTION;
  let timerId = null;

  function clearTimer() {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function startQuestionTimer() {
    clearTimer();
    if (!timerEnabled || view !== 'question') return;
    timeLeft = SECONDS_PER_QUESTION;

    timerId = window.setInterval(() => {
      timeLeft -= 1;
      const readout = panel.querySelector('#chTimerReadout');
      if (readout) readout.textContent = `${timeLeft}s`;
      if (timeLeft <= 0) {
        clearTimer();
        handleTimeout();
      }
    }, 1000);
  }

  function handleTimeout() {
    if (answered) return;
    answered = true;
    const q = sessionQuestions[idx];
    if (!q) return;
    panel.querySelectorAll('[data-opt]').forEach((b) => {
      b.disabled = true;
      if (Number(b.getAttribute('data-opt')) === q.correctIndex) {
        b.classList.add('is-correct');
      }
    });
    const fb = panel.querySelector('#chFeedback');
    if (fb) fb.textContent = `Time expired — ${q.explanation}`;
    const nextBtn = panel.querySelector('#chNextBtn');
    if (nextBtn) nextBtn.hidden = false;
  }

  function exitSession() {
    clearTimer();
    view = 'entry';
    answered = false;
    idx = 0;
    score = 0;
    render();
  }

  function closePanel() {
    exitSession();
    panel.hidden = true;
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.focus();
  }

  function startSession() {
    clearTimer();
    sessionQuestions =
      activeMode === 'all'
        ? CHALLENGE_QUESTIONS.slice()
        : CHALLENGE_QUESTIONS.filter((q) => q.mode === activeMode);
    idx = 0;
    score = 0;
    answered = false;
    view = 'question';
    render();
    startQuestionTimer();
  }

  function renderEntry() {
    panel.innerHTML = `
      <div class="challenge-meta mono">
        <span>DEVELOPER CHALLENGE · OPTIONAL</span>
        <span>${CHALLENGE_QUESTIONS.length} LOCAL QUESTIONS</span>
      </div>
      <p class="challenge-prompt">A calm set of quick debugging, output-prediction, and logic checks in Python and JavaScript.</p>
      <div class="lab-tabs" style="margin-bottom:1rem;">
        ${CHALLENGE_MODES.map(
          (m) => `
            <button type="button" class="lab-tab mono ${m.id === activeMode ? 'is-active' : ''}" data-mode="${m.id}">
              ${m.label}
            </button>
          `
        ).join('')}
      </div>
      <label class="ch-timer-toggle mono">
        <input type="checkbox" id="chTimerCheck" ${timerEnabled ? 'checked' : ''} />
        <span>Enable ${SECONDS_PER_QUESTION}s countdown timer per question</span>
      </label>
      <div class="lab-controls">
        <button type="button" class="mono-btn mono" id="chStartBtn">Start Challenge</button>
        <button type="button" class="mono-btn-ghost mono" id="chCloseEntryBtn">Close</button>
      </div>
    `;

    panel.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeMode = btn.getAttribute('data-mode');
        renderEntry();
      });
    });

    panel.querySelector('#chTimerCheck')?.addEventListener('change', (e) => {
      timerEnabled = Boolean(e.target.checked);
    });

    panel.querySelector('#chStartBtn')?.addEventListener('click', startSession);
    panel.querySelector('#chCloseEntryBtn')?.addEventListener('click', closePanel);
  }

  function renderQuestion() {
    const q = sessionQuestions[idx];
    const total = sessionQuestions.length;
    const isLast = idx === total - 1;
    const pad = (n) => String(n).padStart(2, '0');

    panel.innerHTML = `
      <div class="challenge-meta mono">
        <span>${pad(idx + 1)} / ${pad(total)} · ${q.difficulty.toUpperCase()}${q.language ? ` · ${q.language.toUpperCase()}` : ''}</span>
        <span>
          SCORE: ${score}
          ${timerEnabled ? ` · <strong id="chTimerReadout">${timeLeft}s</strong>` : ''}
        </span>
      </div>
      <p class="challenge-prompt">${q.prompt}</p>
      ${q.code ? `<pre class="challenge-code mono"></pre>` : ''}
      <div class="challenge-options">
        ${q.options
          .map(
            (opt, i) => `<button type="button" class="challenge-opt" data-opt="${i}"></button>`
          )
          .join('')}
      </div>
      <p class="challenge-feedback" id="chFeedback" aria-live="polite"></p>
      <div class="lab-controls">
        <button type="button" class="mono-btn mono" id="chNextBtn" hidden>${isLast ? 'Finish' : 'Next Question →'}</button>
        <button type="button" class="mono-btn-ghost mono" id="chRestartBtn">Restart</button>
        <button type="button" class="mono-btn-ghost mono" id="chExitBtn">Exit</button>
      </div>
    `;

    if (q.code) {
      panel.querySelector('.challenge-code').textContent = q.code;
    }

    panel.querySelectorAll('[data-opt]').forEach((btn) => {
      const i = Number(btn.getAttribute('data-opt'));
      btn.textContent = q.options[i];
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        clearTimer();
        const ok = i === q.correctIndex;
        if (ok) score += 1;
        btn.classList.add(ok ? 'is-correct' : 'is-wrong');
        if (!ok) {
          panel.querySelector(`[data-opt="${q.correctIndex}"]`)?.classList.add('is-correct');
        }
        panel.querySelectorAll('[data-opt]').forEach((b) => (b.disabled = true));
        panel.querySelector('#chFeedback').textContent = `${ok ? 'Correct — ' : 'Incorrect — '}${q.explanation}`;
        panel.querySelector('#chNextBtn').hidden = false;
      });
    });

    panel.querySelector('#chNextBtn')?.addEventListener('click', () => {
      clearTimer();
      if (isLast) {
        view = 'summary';
        render();
      } else {
        idx += 1;
        answered = false;
        timeLeft = SECONDS_PER_QUESTION;
        render();
        startQuestionTimer();
      }
    });

    panel.querySelector('#chRestartBtn')?.addEventListener('click', startSession);
    panel.querySelector('#chExitBtn')?.addEventListener('click', exitSession);
  }

  function renderSummary() {
    const total = sessionQuestions.length;
    const accuracy = total ? Math.round((score / total) * 100) : 0;
    const note =
      accuracy === 100
        ? 'Clean sweep — every check answered accurately.'
        : accuracy >= 60
        ? 'Solid run. Reviewing the explanations sharpens edge-case instincts.'
        : 'Good practice run. Re-try the missed patterns whenever you like.';

    panel.innerHTML = `
      <div class="challenge-meta mono">
        <span>SESSION COMPLETE</span>
        <span>${score} / ${total} · ${accuracy}%</span>
      </div>
      <p class="challenge-prompt">${note}</p>
      <div class="lab-controls">
        <button type="button" class="mono-btn mono" id="chReplayBtn">Restart</button>
        <button type="button" class="mono-btn-ghost mono" id="chExitSummaryBtn">Exit</button>
      </div>
    `;

    panel.querySelector('#chReplayBtn')?.addEventListener('click', startSession);
    panel.querySelector('#chExitSummaryBtn')?.addEventListener('click', exitSession);
  }

  function render() {
    if (view === 'entry') renderEntry();
    else if (view === 'question') renderQuestion();
    else renderSummary();
  }

  toggleBtn.addEventListener('click', () => {
    const opening = panel.hidden;
    if (opening) {
      panel.hidden = false;
      toggleBtn.setAttribute('aria-expanded', 'true');
      view = 'entry';
      render();
    } else {
      closePanel();
    }
  });

  panel.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      if (view === 'question' || view === 'summary') exitSession();
      else closePanel();
    }
  });
}
