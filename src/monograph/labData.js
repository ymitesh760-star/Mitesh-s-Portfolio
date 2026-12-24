// =====================================================================
// Editorial Monograph — Developer Environment Data
// Single source of truth for Terminal, Automation Lab, Skill Constellation,
// Build Journal, Mini Challenge, and MITESH.EXE assistant
// =====================================================================

export const AUTOMATION_WORKFLOWS = [
  {
    id: 'voice-pipeline',
    label: '01 · Audio / Voice Pipeline',
    note: 'Simulated workflow inspired by Voice Flow (local/cloud ASR architecture).',
    steps: [
      {
        stage: 'TRIGGER',
        title: 'Mic Input',
        detail: 'Capture spoken phrase from hotkey or Android floating bubble.',
        log: 'buffer received (simulated audio frame · 16 kHz mono)',
      },
      {
        stage: 'PROCESS',
        title: 'VAD & Hallucination Gate',
        detail: 'Filter silence frames and discard low-confidence phantom outputs.',
        log: 'speech detected · silence trimmed · transcription verified',
      },
      {
        stage: 'OUTPUT',
        title: 'Clean Transcript',
        detail: 'Insert punctuated text directly into the active cursor field.',
        log: 'output ready → inserted clean transcript (simulation complete)',
      },
    ],
  },
  {
    id: 'sms-filter',
    label: '02 · SMS Threat Filter',
    note: 'Simulated workflow inspired by SMS Shield (Python NLP classifier).',
    steps: [
      {
        stage: 'TRIGGER',
        title: 'Incoming SMS',
        detail: 'Receive raw message body with potential phishing cues or links.',
        log: 'message queued for inspection (simulated text input)',
      },
      {
        stage: 'PROCESS',
        title: 'Feature Extraction & ML Classifier',
        detail: 'Normalize tokens, vectorize phrasing, and score spam probability.',
        log: 'tokens extracted · classifier evaluated pattern features',
      },
      {
        stage: 'OUTPUT',
        title: 'Spam / Safe Tag',
        detail: 'Return a clear verdict so the user can inspect or dismiss safely.',
        log: 'classification emitted → tagged message (simulation complete)',
      },
    ],
  },
  {
    id: 'doc-routing',
    label: '03 · Document Routing',
    note: 'Simulated workflow inspired by DocuFlow workspace organization.',
    steps: [
      {
        stage: 'TRIGGER',
        title: 'File Upload',
        detail: 'Accept a PDF or document dropped into the workspace inbox.',
        log: 'document received (simulated workspace file event)',
      },
      {
        stage: 'PROCESS',
        title: 'Metadata Parse & Categorize',
        detail: 'Extract title, type, and status tag for clean filtering.',
        log: 'metadata parsed · status & folder rule matched',
      },
      {
        stage: 'OUTPUT',
        title: 'Indexed Workspace',
        detail: 'Surface the file inside the searchable document ledger.',
        log: 'index updated → available in workspace view (simulation complete)',
      },
    ],
  },
];

export const SKILL_NODES = [
  {
    id: 'fullstack',
    label: 'Full-Stack Development',
    x: 24,
    y: 28,
    links: ['python', 'sql', 'swe', 'automation'],
    tech: ['JavaScript', 'React', 'HTML/CSS', 'Vite', 'Electron', 'Vercel'],
    projects: ['DocuFlow', 'StyleNest', 'VOX AI', 'DJMITESHHH_75', 'Voice Flow'],
    detail: 'Designing clean browser interfaces, responsive layouts, and shared client-backend contracts that ship reliably.',
  },
  {
    id: 'python',
    label: 'Python',
    x: 52,
    y: 18,
    links: ['fullstack', 'aiml', 'automation', 'swe'],
    tech: ['Python', 'FastAPI', 'mlx-whisper', 'Streamlit'],
    projects: ['Voice Flow', 'SMS Shield'],
    detail: 'Primary language for inference APIs, NLP preprocessing, machine learning deployment, and utility scripting.',
  },
  {
    id: 'aiml',
    label: 'AI / ML',
    x: 78,
    y: 34,
    links: ['python', 'automation', 'swe'],
    tech: ['NLP', 'VAD', 'Whisper ASR', 'Classification Pipelines'],
    projects: ['SMS Shield', 'Voice Flow', 'VOX AI'],
    detail: 'Focused on applied ML and trustworthy AI workflows — from spam classification to hallucination-gated dictation.',
  },
  {
    id: 'sql',
    label: 'SQL & Databases',
    x: 22,
    y: 72,
    links: ['fullstack', 'swe'],
    tech: ['SQL (HackerRank Basic & Intermediate)', 'Relational Modeling'],
    projects: ['DocuFlow'],
    detail: 'Structured querying, joins, aggregations, and clean data modeling backed by verified HackerRank certifications.',
  },
  {
    id: 'automation',
    label: 'Automation',
    x: 54,
    y: 76,
    links: ['python', 'aiml', 'fullstack'],
    tech: ['FastAPI Pipelines', 'GitHub Releases', 'Cross-Platform Triggers'],
    projects: ['Voice Flow', 'DocuFlow'],
    detail: 'Building small, practical tools that reduce repetitive friction across desktop, mobile, and web workflows.',
  },
  {
    id: 'swe',
    label: 'Software Engineering',
    x: 80,
    y: 70,
    links: ['fullstack', 'python', 'sql', 'aiml'],
    tech: ['Git', 'Networking Basics (Cisco NetAcad)', 'Architecture & Trade-offs'],
    projects: ['Voice Flow', 'DocuFlow', 'SMS Shield', 'VOX AI', 'StyleNest', 'DJMITESHHH_75'],
    detail: 'Thinking through constraints, modular boundaries, edge cases, and maintainability before scaling complexity.',
  },
];

// Single easy-to-edit array for the Living Build Journal
export const BUILD_JOURNAL = [
  {
    group: 'Currently Building',
    title: 'Voice Flow cross-platform polish',
    meta: 'ONGOING',
    note: 'Refining the dictation pipeline across macOS Electron, FastAPI + mlx-whisper, and the Expo Android companion app with a floating mic bubble.',
  },
  {
    group: 'Recently Completed',
    title: 'DocuFlow, SMS Shield, VOX AI, StyleNest, DJMITESHHH_75',
    meta: 'SHIPPED',
    note: 'Five live web and ML projects deployed to Vercel and Streamlit, each documented as a case study in the archive above.',
  },
  {
    group: "What I'm Learning",
    title: 'LLM hallucination detection & reliable ASR pipelines',
    meta: 'STUDY',
    note: 'Exploring claim verification, silence/VAD gating, and practical evaluation habits for real-world language and audio systems.',
  },
  {
    group: 'Upcoming Experiments',
    title: 'Lightweight developer automation utilities',
    meta: 'PLANNED',
    note: 'Small single-purpose tools that connect local scripts, clean keyboard-first interfaces, and dependable APIs.',
  },
];

export const MINI_CHALLENGES = [
  {
    id: 'logic-1',
    type: 'LOGIC 01',
    prompt: 'A build script doubles the bundle check time after each step. Step 1 takes 1s, Step 2 takes 2s, Step 3 takes 4s. How long does Step 6 take?',
    options: ['16s', '32s', '64s', '12s'],
    answer: 1,
    explanation: 'Each step doubles the previous one: 1 → 2 → 4 → 8 → 16 → 32 seconds.',
  },
  {
    id: 'logic-2',
    type: 'LOGIC 02',
    prompt: 'You have 3 states in a workflow pipeline: IDLE → RUNNING → DONE. Which transition keeps repeated clicks from triggering duplicate runs?',
    options: [
      'Allow clicks in every state',
      'Ignore Run clicks while state === RUNNING',
      'Skip IDLE and start at DONE',
      'Reset to RUNNING on error',
    ],
    answer: 1,
    explanation: 'Guarding the trigger while state === RUNNING prevents overlapping executions and race conditions.',
  },
  {
    id: 'debug-1',
    type: 'DEBUG',
    prompt: 'Spot the bug in this snippet meant to return only even numbers:',
    code: 'const nums = [1, 2, 3, 4];\nconst evens = nums.filter(n => n % 2 = 0);',
    options: [
      'Use === instead of = for comparison',
      'Replace filter with map',
      'Change % to /',
      'No bug exists',
    ],
    answer: 0,
    explanation: 'Single "=" is assignment (SyntaxError here). Strict equality "===" checks whether n % 2 equals 0.',
  },
];

export const ASSISTANT_QA = [
  {
    id: 'background',
    label: 'Background',
    answer:
      "I'm Mitesh Yadav, a B.Tech CSE undergraduate at ITM Skills University (2025–2029) based in Mumbai. I build full-stack web apps, applied AI/ML tools, and cross-platform utilities.",
  },
  {
    id: 'projects',
    label: 'Projects',
    answer:
      'Six verified builds live in the archive: Voice Flow (cross-platform dictation), DocuFlow (document workflow), SMS Shield (ML spam filter), VOX AI (interactive AI web app), StyleNest (e-commerce storefront), and DJMITESHHH_75 (audio showcase).',
  },
  {
    id: 'skills',
    label: 'Skills',
    answer:
      'Core areas: Full-Stack Development (JavaScript, React, Vite, Electron), Python (FastAPI, mlx-whisper, Streamlit), AI/ML & NLP, SQL (HackerRank Basic & Intermediate), Networking Basics (Cisco NetAcad), and Automation.',
  },
  {
    id: 'journey',
    label: 'Journey',
    answer:
      'Started with CS foundations, SQL, and networking credentials → shipped live web products → deployed interactive ML/AI apps → now building cross-platform utilities like Voice Flow.',
  },
  {
    id: 'contact',
    label: 'Contact',
    answer:
      'Email: ymitesh760@gmail.com · GitHub: github.com/ymitesh760-star · LinkedIn: linkedin.com/in/mitesh-yadav-b89192415',
  },
];
