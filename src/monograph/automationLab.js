// =====================================================================
// Phase 2: Personal Automation Lab (100% Local Simulated JS Workflows)
// Zero external APIs · Deterministic logic · Real Cancel/Reset & Validation
// =====================================================================

const WORKFLOWS = [
  {
    id: 'text-processing',
    tab: 'A · Text Processing',
    note: 'Local simulated demo — trims whitespace, normalizes spacing, and extracts word/character counts.',
    placeholder: 'Paste or type messy text here (e.g.   hello   world   from   mumbai  )...',
    defaultExample: '  Building   practical   software   with   clarity   and   steady   iteration.  ',
    triggerTitle: 'Text Input',
    triggerDetail: 'Validate non-empty text buffer from the minimal editor.',
    processTitle: 'Normalize & Analyze',
    processDetail: 'Trim edges, collapse extra spaces/newlines, and compute exact stats.',
    outputTitle: 'Cleaned Output',
    outputDetail: 'Display word count, character count, and formatted text.',
    run(raw) {
      const cleaned = raw
        .replace(/\r\n/g, '\n')
        .replace(/[ \t]+/g, ' ')
        .replace(/\n{3,}/g, '\n\n')
        .split('\n')
        .map((line) => line.trim())
        .join('\n')
        .trim();
      const words = cleaned ? cleaned.split(/\s+/).length : 0;
      const chars = cleaned.length;
      return {
        summary: `${words} words · ${chars} characters`,
        body: cleaned,
        log: `normalized ${raw.length} → ${chars} chars (${words} words)`,
      };
    },
  },
  {
    id: 'smart-task-organizer',
    tab: 'B · Smart Task Organizer',
    note: 'Local simulated demo — deterministic keyword rules assign a category and show the exact matched rule.',
    placeholder: 'Enter a task (e.g. Fix React state bug before Friday deploy)...',
    defaultExample: 'Fix React state bug before Friday deploy',
    triggerTitle: 'Task Entry',
    triggerDetail: 'Validate the incoming task description.',
    processTitle: 'Rule Engine',
    processDetail: 'Evaluate deterministic keyword rules in priority order.',
    outputTitle: 'Category & Reason',
    outputDetail: 'Return matched category and transparent reasoning.',
    run(raw) {
      const text = raw.toLowerCase();
      const rules = [
        {
          category: 'Engineering / Debugging',
          keywords: ['bug', 'fix', 'error', 'debug', 'deploy', 'react', 'api', 'git', 'test', 'crash'],
        },
        {
          category: 'AI & ML',
          keywords: ['ml', 'model', 'ai', 'llm', 'whisper', 'nlp', 'train', 'dataset', 'vad', 'spam'],
        },
        {
          category: 'Academic / Presentation',
          keywords: ['slide', 'presentation', 'exam', 'lecture', 'assignment', 'report', 'viva', 'study'],
        },
        {
          category: 'Design / UI',
          keywords: ['css', 'ui', 'ux', 'layout', 'font', 'typography', 'responsive', 'mobile', 'design'],
        },
      ];

      for (const rule of rules) {
        const hit = rule.keywords.find((kw) => text.includes(kw));
        if (hit) {
          return {
            summary: `Category: ${rule.category}`,
            body: `Matched rule: keyword "${hit}" triggered ${rule.category}.`,
            log: `rule matched "${hit}" → ${rule.category}`,
          };
        }
      }

      return {
        summary: 'Category: General',
        body: 'No specific domain keyword matched; defaulted cleanly to General.',
        log: 'no specialized keyword matched → General',
      };
    },
  },
  {
    id: 'developer-assistant',
    tab: 'C · Developer Assistant',
    note: 'Local simulated demo — matches predefined local knowledge rules (no external AI API or API key).',
    placeholder: 'Ask about React state, Git main branch, Python/FastAPI, async/await, or CSS display: none...',
    defaultExample: 'Why did CSS display: flex override hidden?',
    triggerTitle: 'Question Input',
    triggerDetail: 'Validate and normalize the technical question.',
    processTitle: 'Local Rule Match',
    processDetail: 'Match against predefined technical Q&A knowledge rules.',
    outputTitle: 'Simulated Answer',
    outputDetail: 'Render a clearly labeled local technical response.',
    run(raw) {
      const q = raw.toLowerCase();
      const kb = [
        {
          match: ['display: none', 'hidden', 'display: flex', 'override'],
          answer:
            'Author CSS rules like `display: flex` or `display: grid` override the browser default `[hidden] { display: none; }`. Fix it by adding `[hidden] { display: none !important; }` or toggling a class explicitly.',
          topic: 'CSS visibility / [hidden]',
        },
        {
          match: ['react', 'state', 'usestate', 'rerender'],
          answer:
            'Keep one single source of truth for mutually exclusive UI states (e.g., `activePanel: null | "terminal" | "assistant"`) instead of separate booleans that can fall out of sync.',
          topic: 'React state management',
        },
        {
          match: ['git', 'main', 'branch', 'commit', 'merge'],
          answer:
            'Keep `main` deployable, work on short feature branches, run `git status` and `git diff` before committing, and verify your build before pushing.',
          topic: 'Git workflow',
        },
        {
          match: ['python', 'fastapi', 'uvicorn', 'endpoint'],
          answer:
            'FastAPI validates inputs automatically using Pydantic models and exposes interactive OpenAPI docs at `/docs`. Separate inference logic from route handlers for cleaner testing.',
          topic: 'Python / FastAPI',
        },
        {
          match: ['async', 'await', 'promise', 'timeout'],
          answer:
            '`async/await` is syntactic sugar over Promises. Always wrap network or clipboard calls in `try/catch`, and use `AbortController` or cleared timers to cancel pending work cleanly.',
          topic: 'JavaScript async/await',
        },
      ];

      const found = kb.find((entry) => entry.match.some((kw) => q.includes(kw)));
      if (found) {
        return {
          summary: `[SIMULATED LOCAL RESPONSE] · ${found.topic}`,
          body: found.answer,
          log: `matched local KB rule: ${found.topic}`,
        };
      }

      return {
        summary: '[SIMULATED LOCAL RESPONSE] · No Exact Match',
        body: 'This is a local rule-based demo. Try asking about React state, Git main branch, Python/FastAPI, async/await, or CSS display: none.',
        log: 'no local rule matched → fallback response emitted',
      };
    },
  },
];

function stamp() {
  return new Date().toTimeString().slice(0, 8);
}

export function initFunctionalAutomationLab() {
  const tabsEl = document.getElementById('labTabs');
  const noteEl = document.getElementById('labNote');
  const inputEl = document.getElementById('labInput');
  const pipeEl = document.getElementById('labPipeline');
  const runBtn = document.getElementById('labRunBtn');
  const cancelBtn = document.getElementById('labCancelBtn');
  const resetBtn = document.getElementById('labResetBtn');
  const outputEl = document.getElementById('labOutput');
  const logEl = document.getElementById('labLog');

  if (!tabsEl || !pipeEl || !runBtn || !logEl || !inputEl || !outputEl) return;

  let activeIdx = 0;
  let running = false;
  let runToken = 0;
  let timers = [];

  function clearTimers() {
    timers.forEach((t) => clearTimeout(t));
    timers = [];
  }

  function appendLog(tag, message) {
    const line = document.createElement('div');
    line.className = 'lab-log-line mono';
    const timeSpan = document.createElement('span');
    timeSpan.className = 'lab-log-time';
    timeSpan.textContent = stamp();
    const msgSpan = document.createElement('span');
    const strong = document.createElement('strong');
    strong.textContent = tag;
    msgSpan.appendChild(strong);
    msgSpan.appendChild(document.createTextNode(` — ${message}`));
    line.appendChild(timeSpan);
    line.appendChild(msgSpan);
    logEl.appendChild(line);
    logEl.scrollTop = logEl.scrollHeight;
  }

  function setStageState(idx, state) {
    const node = pipeEl.querySelector(`[data-step="${idx}"]`);
    const label = pipeEl.querySelector(`[data-state-label="${idx}"]`);
    if (node) node.setAttribute('data-state', state);
    if (label) label.textContent = state.toUpperCase();
  }

  function setAllIdle() {
    setStageState(0, 'idle');
    setStageState(1, 'idle');
    setStageState(2, 'idle');
  }

  function setControlsRunning(isRunning) {
    running = isRunning;
    runBtn.disabled = isRunning;
    if (cancelBtn) cancelBtn.disabled = !isRunning;
  }

  function renderTabs() {
    tabsEl.innerHTML = WORKFLOWS.map(
      (wf, i) => `
        <button type="button" class="lab-tab mono ${i === activeIdx ? 'is-active' : ''}" data-wf="${i}">
          ${wf.tab}
        </button>
      `
    ).join('');
  }

  function renderPipeline() {
    const wf = WORKFLOWS[activeIdx];
    noteEl.textContent = wf.note;
    inputEl.placeholder = wf.placeholder;
    inputEl.value = wf.defaultExample;

    const stages = [
      { code: 'TRIGGER', title: wf.triggerTitle, detail: wf.triggerDetail },
      { code: 'PROCESS', title: wf.processTitle, detail: wf.processDetail },
      { code: 'OUTPUT', title: wf.outputTitle, detail: wf.outputDetail },
    ];

    pipeEl.innerHTML = stages
      .map(
        (s, i) => `
          <div class="lab-node" data-step="${i}" data-state="idle">
            <div class="lab-node-top mono">
              <span>${s.code}</span>
              <span class="lab-state" data-state-label="${i}">IDLE</span>
            </div>
            <h3>${s.title}</h3>
            <p>${s.detail}</p>
          </div>
          ${i < 2 ? '<div class="lab-connector mono" aria-hidden="true">→</div>' : ''}
        `
      )
      .join('');

    outputEl.innerHTML = '';
    outputEl.hidden = true;
    logEl.innerHTML = '';
    appendLog('READY', 'Enter input above and click Run Workflow.');
    setControlsRunning(false);
  }

  function cancelRun() {
    if (!running) return;
    runToken += 1;
    clearTimers();
    setControlsRunning(false);
    setAllIdle();
    appendLog('CANCELLED', 'Workflow execution aborted by user.');
  }

  function resetAll() {
    runToken += 1;
    clearTimers();
    setControlsRunning(false);
    setAllIdle();
    inputEl.value = '';
    outputEl.innerHTML = '';
    outputEl.hidden = true;
    logEl.innerHTML = '';
    appendLog('RESET', 'Input, output, and stages cleared back to IDLE.');
  }

  function runWorkflow() {
    if (running) return; // Concurrency guard
    const wf = WORKFLOWS[activeIdx];
    const raw = inputEl.value;

    runToken += 1;
    const token = runToken;
    clearTimers();
    outputEl.innerHTML = '';
    outputEl.hidden = true;
    logEl.innerHTML = '';
    setAllIdle();

    // Validation check for empty input
    if (!raw.trim()) {
      setStageState(0, 'error');
      outputEl.hidden = false;
      outputEl.innerHTML = `<div class="lab-out-head mono">VALIDATION ERROR</div><p>Input cannot be empty. Enter text and click Run Workflow.</p>`;
      appendLog('ERROR', 'TRIGGER validation failed — input is empty.');
      return;
    }

    setControlsRunning(true);

    // Stage 1: TRIGGER
    setStageState(0, 'running');
    appendLog('TRIGGER', `Received ${raw.trim().length} character input.`);

    timers.push(
      window.setTimeout(() => {
        if (token !== runToken) return;
        setStageState(0, 'done');
        setStageState(1, 'running');
        appendLog('PROCESS', `Executing local rule engine for ${wf.tab}...`);
      }, 420)
    );

    timers.push(
      window.setTimeout(() => {
        if (token !== runToken) return;
        const result = wf.run(raw);
        setStageState(1, 'done');
        setStageState(2, 'running');
        appendLog('PROCESS', result.log);

        timers.push(
          window.setTimeout(() => {
            if (token !== runToken) return;
            setStageState(2, 'done');
            outputEl.hidden = false;
            outputEl.innerHTML = `
              <div class="lab-out-head mono">${result.summary}</div>
              <pre class="lab-out-body mono"></pre>
            `;
            outputEl.querySelector('.lab-out-body').textContent = result.body;
            appendLog('DONE', 'Workflow completed successfully.');
            setControlsRunning(false);
          }, 420)
        );
      }, 920)
    );
  }

  tabsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-wf]');
    if (!btn) return;
    runToken += 1;
    clearTimers();
    activeIdx = Number(btn.getAttribute('data-wf'));
    renderTabs();
    renderPipeline();
  });

  runBtn.addEventListener('click', (e) => {
    e.preventDefault();
    runWorkflow();
  });
  cancelBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    cancelRun();
  });
  resetBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    resetAll();
  });

  renderTabs();
  renderPipeline();
}
