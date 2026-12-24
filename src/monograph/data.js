// =====================================================================
// Editorial Monograph — Verified Case-Study Archive & Journey Data
// Strictly verified URLs, repositories, credentials, and real details
// =====================================================================

export const PROFILE = {
  name: 'Mitesh Yadav',
  email: 'ymitesh760@gmail.com',
  githubUrl: 'https://github.com/ymitesh760-star',
  linkedinUrl: 'https://www.linkedin.com/in/mitesh-yadav-b89192415',
  portfolioUrl: 'https://mitesh-s-portfolio-ebon.vercel.app/',
};

export const CREDENTIALS = [
  {
    title: 'SQL (Intermediate)',
    issuer: 'HackerRank',
    href: '/certificates/sql-intermediate.pdf',
  },
  {
    title: 'SQL (Basic)',
    issuer: 'HackerRank',
    href: '/certificates/sql-basic.pdf',
  },
  {
    title: 'Networking Basics',
    issuer: 'Cisco NetAcad',
    href: '/certificates/networking-basics.pdf',
  },
];

export const JOURNEY = [
  {
    stage: '01',
    phase: 'Foundations & Systems',
    meta: 'ITM SKILLS UNIVERSITY · 2025–2029',
    note: 'Building core computer science depth through B.Tech CSE coursework, relational databases (SQL Basic & Intermediate), and computer networking fundamentals (Cisco NetAcad).',
  },
  {
    stage: '02',
    phase: 'Web Products & Visual Craft',
    meta: 'FULL-STACK & FRONTEND',
    note: 'Shipping live browser experiences with attention to hierarchy, responsiveness, and tactile interaction — including DocuFlow, StyleNest, and DJMITESHHH_75.',
  },
  {
    stage: '03',
    phase: 'Applied AI/ML & Deployment',
    meta: 'MODELS IN PRODUCTION',
    note: 'Moving beyond static notebooks to deploy interactive, browser-testable ML and AI applications like SMS Shield and VOX AI.',
  },
  {
    stage: '04',
    phase: 'Cross-Platform Software & Automation',
    meta: 'CURRENT FOCUS',
    note: 'Designing multi-client utilities that combine Python inference backends, desktop apps, and mobile companions — led by Voice Flow.',
  },
];

export const WORKS = [
  {
    id: 'voice-flow',
    index: '01',
    title: 'Voice Flow',
    discipline: 'Cross-Platform Utility',
    stackShort: 'FastAPI · mlx-whisper · Electron · Expo',
    image: '/assets/work/voice-flow.jpg',
    liveUrl: 'https://github.com/ymitesh760-star/voice-flow/releases/latest',
    liveLabel: 'Download Release ↗',
    githubUrl: 'https://github.com/ymitesh760-star/voice-flow',
    summary:
      'A cross-platform Wispr Flow-style voice dictation utility combining FastAPI, mlx-whisper, Electron, React, and an Expo Android companion app with a floating mic bubble.',
    problem:
      'Typing long messages, notes, and technical prompts across desktop and mobile apps breaks flow. Most built-in dictation tools struggle with mixed phrasing, technical terms, or silent background noise.',
    why:
      'I wanted a fast, self-controlled dictation utility that feels effortless to trigger anywhere — pairing local Whisper speed on Apple Silicon with reliable cloud fallback and a persistent Android floating bubble.',
    tech: ['FastAPI', 'mlx-whisper', 'Electron', 'React', 'Expo (Android)', 'VAD'],
    contribution:
      'Architected and built the full system across the Python FastAPI backend, Electron/React desktop client, and Expo Android companion app, including distribution via GitHub Releases.',
    decisions:
      'Trade-off: decoupled transcription inference behind a clean FastAPI contract so desktop and mobile share one API layer, and paired voice activity detection (VAD) with hallucination gating to suppress phantom transcripts during silence.',
    learned:
      'Shipping native-feeling cross-platform software is a different discipline from deploying a website — microphone permissions, window focus management, and release ergonomics matter just as much as transcription quality.',
  },
  {
    id: 'docuflow',
    index: '02',
    title: 'DocuFlow',
    discipline: 'Full-Stack Web App',
    stackShort: 'Web · Document Workflow',
    image: '/assets/work/docuflow.jpg',
    liveUrl: 'https://docu-flow-five.vercel.app',
    liveLabel: 'Open Live Site ↗',
    githubUrl: 'https://github.com/ymitesh760-star/DocuFlow-',
    summary:
      'A clean document workflow web application built for fast organization, previewing, and everyday productivity.',
    problem:
      'Managing documents across cluttered folders and scattered browser tabs creates unnecessary friction when reviewing, sorting, or referencing files quickly.',
    why:
      'I built DocuFlow to explore how calm layout hierarchy, fast client-side state updates, and clear visual cues can turn a routine document dashboard into a focused workspace.',
    tech: ['JavaScript', 'React', 'CSS', 'Vercel'],
    contribution:
      'Built the frontend architecture, workspace layout, filtering interactions, and production deployment pipeline on Vercel.',
    decisions:
      'Trade-off: prioritized legible typographic density and predictable navigation patterns over decorative widgets or heavy dashboards so the documents themselves remain the visual anchor.',
    learned:
      'Small spacing, status-badge contrast, and filter-state decisions have an outsized effect on whether a productivity interface feels trustworthy after extended use.',
  },
  {
    id: 'sms-shield',
    index: '03',
    title: 'SMS Shield',
    discipline: 'Machine Learning',
    stackShort: 'Python · NLP · Streamlit',
    image: '/assets/work/sms-shield.jpg',
    liveUrl: 'https://intelligent-sms-shield.streamlit.app/',
    liveLabel: 'Open Live App ↗',
    githubUrl:
      'https://github.com/ymitesh760-star/SMS-Shield-Telecom-Spam-Filter-ML-Major-Project-',
    summary:
      'A machine-learning telecom spam filter that classifies incoming SMS messages as legitimate or phishing/spam in real time.',
    problem:
      'Spam and phishing SMS messages rely on urgent language, shortened links, and subtle phrasing shifts that evade brittle keyword blocklists.',
    why:
      'I built SMS Shield as an applied ML project to move beyond notebooks and deploy a working, interactive classifier anyone can test immediately in a browser.',
    tech: ['Python', 'Machine Learning', 'NLP', 'Streamlit'],
    contribution:
      'Implemented the text preprocessing and classification pipeline, designed the interactive Streamlit interface, and deployed the live app.',
    decisions:
      'Trade-off: kept the inference interface direct and transparent — returning an immediate verdict so model behavior is easy to inspect and stress-test with custom real-world messages.',
    learned:
      'Evaluating false positives against false negatives matters deeply in spam filtering; deploying a model interactively reveals edge cases that static notebook metrics alone often hide.',
  },
  {
    id: 'vox-ai',
    index: '04',
    title: 'VOX AI',
    discipline: 'AI Web Application',
    stackShort: 'Web · Interactive AI',
    image: '/assets/work/vox-ai.jpg',
    liveUrl: 'https://vox-ai-olive.vercel.app/',
    liveLabel: 'Open Live Site ↗',
    githubUrl: 'https://github.com/ymitesh760-star/VOX-AI',
    summary:
      'An AI-powered interactive web experience combining responsive frontend engineering with smart, conversational automation.',
    problem:
      'Many AI web prototypes feel like bare text boxes with little feedback, making voice or prompt interactions feel disconnected and sluggish.',
    why:
      'I built VOX AI to experiment with cleaner conversational UI patterns, expressive visual feedback, and fast browser responsiveness for AI workflows.',
    tech: ['JavaScript', 'React', 'Web UI', 'Vercel'],
    contribution:
      'Designed the interface, implemented interactive prompt and state flows, and shipped the production build to Vercel.',
    decisions:
      'Trade-off: centered the viewport around a single clear interaction focus rather than multi-panel controls so visitors immediately understand how to engage without onboarding text.',
    learned:
      'Perceived responsiveness in AI interfaces comes from thoughtful micro-states, clean transitions, and predictable input handling.',
  },
  {
    id: 'stylenest',
    index: '05',
    title: 'StyleNest',
    discipline: 'E-Commerce Storefront',
    stackShort: 'Frontend · Commerce UI',
    image: '/assets/work/stylenest.jpg',
    liveUrl: 'https://www.stylenest.lifestyle/',
    liveLabel: 'Open Live Site ↗',
    githubUrl: 'https://github.com/ymitesh760-star/StyleNest-Ecommerce',
    summary:
      'A modern e-commerce fashion and lifestyle storefront built for seamless browsing and responsive shopping across devices.',
    problem:
      'Online fashion stores often overwhelm shoppers with loud popups and cramped grids, hurting product discovery on smaller screens.',
    why:
      'I built StyleNest to practice structuring an editorial, image-led commerce experience with smooth browsing flows and clean mobile adaptability.',
    tech: ['JavaScript', 'React', 'Responsive CSS', 'Vercel'],
    contribution:
      'Built the storefront layout, product browsing experience, responsive grids, and live deployment.',
    decisions:
      'Trade-off: gave product photography generous breathing room and consistent aspect ratios so the catalog feels curated rather than maximizing items above the fold.',
    learned:
      'Image aspect ratios, loading behavior, and clean visual rhythm are foundational to making e-commerce interfaces feel intentional.',
  },
  {
    id: 'djmiteshhh-75',
    index: '06',
    title: 'DJMITESHHH_75',
    discipline: 'Audio & Visual Lab',
    stackShort: 'Web · Audio Showcase',
    image: '/assets/work/djmiteshhh.jpg',
    liveUrl: 'https://djmiteshhh-75.vercel.app/',
    liveLabel: 'Open Live Site ↗',
    githubUrl: 'https://github.com/ymitesh760-star/DJMITESHHH_75',
    summary:
      'A custom music and remix showcase pairing bold dark visuals with responsive playback and audio-first presentation.',
    problem:
      'Generic link-in-bio pages flatten music and creative mixes into plain buttons with no sense of atmosphere or identity.',
    why:
      'I built DJMITESHHH_75 as a personal creative sandbox to blend music culture, dark editorial art direction, and responsive web interactions.',
    tech: ['HTML/CSS', 'JavaScript', 'Audio UI', 'Vercel'],
    contribution:
      'Directed the visual aesthetic, implemented the showcase layout and responsive controls, and deployed it live.',
    decisions:
      'Trade-off: used high-contrast dark framing and focused media elements to reinforce the mood of remixes and live sets while keeping the page lightweight.',
    learned:
      'Balancing expressive visual identity with clean performance keeps creative websites memorable without sacrificing usability.',
  },
];
