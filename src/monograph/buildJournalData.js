// =====================================================================
// Phase 5: Living Build Journal — Single Easy-to-Update Data File
// Verified entries only · Clear status tags: IN PROGRESS | SHIPPED | LEARNING | PLANNED
// =====================================================================

export const JOURNAL_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'projects', label: 'Projects' },
  { id: 'learning', label: 'Learning' },
  { id: 'experiments', label: 'Experiments' },
];

export const JOURNAL_ENTRIES = [
  // A. CURRENTLY BUILDING
  {
    id: 'voice-flow-build',
    group: 'Currently Building',
    filter: 'projects',
    status: 'IN PROGRESS',
    title: 'Voice Flow',
    updated: 'Dec 2026',
    summary: 'Cross-platform voice-to-text dictation utility (cross-platform polish & release readiness).',
    notes:
      'Refining transcription flow, VAD / hallucination gating, and ergonomics across the FastAPI backend, Electron + React + Vite desktop app, and Expo Android companion app with a floating mic bubble.',
    stack: ['FastAPI', 'mlx-whisper / Groq', 'Electron', 'React', 'Vite', 'Expo Android'],
    liveUrl: 'https://github.com/ymitesh760-star/voice-flow/releases/latest',
    liveLabel: 'Releases ↗',
    githubUrl: 'https://github.com/ymitesh760-star/voice-flow',
  },
  {
    id: 'portfolio-monograph',
    group: 'Currently Building',
    filter: 'projects',
    status: 'IN PROGRESS',
    title: 'Portfolio (Editorial Monograph)',
    updated: 'Dec 2026',
    summary: 'Evolving the personal developer environment with interactive engineering modules.',
    notes:
      'Incrementally building monochrome interactive modules — Developer Terminal, MITESH.EXE, local Automation Lab, Skill Constellation, Developer Challenge, and this Living Build Journal.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Vite'],
    liveUrl: 'https://mitesh-s-portfolio-ebon.vercel.app/',
    liveLabel: 'Live Site ↗',
    githubUrl: null,
  },

  // B. RECENTLY SHIPPED
  {
    id: 'docuflow-shipped',
    group: 'Recently Shipped',
    filter: 'projects',
    status: 'SHIPPED',
    title: 'DocuFlow',
    updated: 'Verified',
    summary: 'Document workflow web app solving cluttered file organization and quick previewing.',
    notes:
      'Built to bring calm layout hierarchy, fast client-side filtering, and clear status cues to everyday document review and workspace productivity.',
    stack: ['JavaScript', 'React', 'CSS', 'Vercel'],
    liveUrl: 'https://docu-flow-five.vercel.app',
    liveLabel: 'Live Site ↗',
    githubUrl: 'https://github.com/ymitesh760-star/DocuFlow-',
  },
  {
    id: 'sms-shield-shipped',
    group: 'Recently Shipped',
    filter: 'projects',
    status: 'SHIPPED',
    title: 'SMS Shield',
    updated: 'Verified',
    summary: 'ML telecom spam filter identifying phishing and unwanted SMS messages in real time.',
    notes:
      'Deployed beyond static notebooks so anyone can paste a message in the browser and inspect the classification verdict immediately.',
    stack: ['Python', 'Machine Learning', 'NLP', 'Streamlit'],
    liveUrl: 'https://intelligent-sms-shield.streamlit.app/',
    liveLabel: 'Live App ↗',
    githubUrl: 'https://github.com/ymitesh760-star/SMS-Shield-Telecom-Spam-Filter-ML-Major-Project-',
  },
  {
    id: 'vox-ai-shipped',
    group: 'Recently Shipped',
    filter: 'projects',
    status: 'SHIPPED',
    title: 'VOX AI',
    updated: 'Verified',
    summary: 'AI-powered interactive web experience combining clean UI feedback with automation.',
    notes:
      'Explores focused conversational UI patterns, expressive state transitions, and fast browser responsiveness for AI workflows.',
    stack: ['JavaScript', 'React', 'Web UI', 'Vercel'],
    liveUrl: 'https://vox-ai-olive.vercel.app/',
    liveLabel: 'Live Site ↗',
    githubUrl: 'https://github.com/ymitesh760-star/VOX-AI',
  },
  {
    id: 'stylenest-shipped',
    group: 'Recently Shipped',
    filter: 'projects',
    status: 'SHIPPED',
    title: 'StyleNest',
    updated: 'Verified',
    summary: 'Modern e-commerce fashion and lifestyle storefront for clean mobile-first browsing.',
    notes:
      'Structures an image-led catalog with consistent aspect ratios and generous spacing so product discovery stays calm across screen sizes.',
    stack: ['JavaScript', 'React', 'Responsive CSS', 'Vercel'],
    liveUrl: 'https://www.stylenest.lifestyle/',
    liveLabel: 'Live Site ↗',
    githubUrl: 'https://github.com/ymitesh760-star/StyleNest-Ecommerce',
  },
  {
    id: 'djmiteshhh-shipped',
    group: 'Recently Shipped',
    filter: 'projects',
    status: 'SHIPPED',
    title: 'DJMITESHHH_75',
    updated: 'Verified',
    summary: 'Custom dark music and remix showcase built for atmosphere and responsive playback.',
    notes:
      'Creative sandbox pairing high-contrast visual identity with lightweight audio presentation instead of a generic link page.',
    stack: ['HTML/CSS', 'JavaScript', 'Audio UI', 'Vercel'],
    liveUrl: 'https://djmiteshhh-75.vercel.app/',
    liveLabel: 'Live Site ↗',
    githubUrl: 'https://github.com/ymitesh760-star/DJMITESHHH_75',
  },

  // C. LEARNING NOW
  {
    id: 'learning-core',
    group: 'Learning Now',
    filter: 'learning',
    status: 'LEARNING',
    title: 'Core Engineering & CS Fundamentals',
    updated: 'Ongoing',
    summary: 'Software engineering, full-stack development, AI / ML, automation, and DSA.',
    notes:
      'Strengthening practical architecture habits, end-to-end full-stack delivery, applied AI/ML evaluation, workflow automation, and data structures and algorithms alongside B.Tech CSE coursework.',
    stack: ['Software Engineering', 'Full-Stack', 'AI / ML', 'Automation', 'DSA'],
    liveUrl: null,
    liveLabel: null,
    githubUrl: null,
  },

  // D. NEXT EXPERIMENTS
  {
    id: 'exp-hallucination',
    group: 'Next Experiments',
    filter: 'experiments',
    status: 'PLANNED',
    title: 'Reliable AI/LLM Pipelines & Hallucination Detection',
    updated: 'Planned',
    summary: 'Evaluating claim extraction, evidence retrieval, and output verification.',
    notes:
      'Upcoming experiment focused on practical guardrails that reduce unsupported LLM outputs before presenting answers to users.',
    stack: ['LLM Evaluation', 'Python', 'Automation'],
    liveUrl: null,
    liveLabel: null,
    githubUrl: null,
  },
  {
    id: 'exp-automation',
    group: 'Next Experiments',
    filter: 'experiments',
    status: 'PLANNED',
    title: 'Keyboard-First Automation Workflows',
    updated: 'Planned',
    summary: 'Small single-purpose utilities connecting local scripts and clean interfaces.',
    notes:
      'Planned prototypes exploring fast, predictable developer tools that cut down repetitive daily friction.',
    stack: ['Automation', 'FastAPI', 'Electron'],
    liveUrl: null,
    liveLabel: null,
    githubUrl: null,
  },
];

export const JOURNAL_TIMELINE = [
  {
    date: 'Dec 2026',
    activity: 'Editorial Monograph Interactive Modules',
    area: 'Portfolio',
    status: 'IN PROGRESS',
    description: 'Added Terminal, MITESH.EXE, local Automation Lab, Skill Constellation, Developer Challenge, and Living Build Journal.',
  },
  {
    date: 'Dec 2026',
    activity: 'Voice Flow Cross-Platform Polish',
    area: 'Voice Flow',
    status: 'IN PROGRESS',
    description: 'Iterating on dictation reliability, VAD/hallucination gating, desktop UX, and Expo Android companion workflows.',
  },
  {
    date: 'Shipped',
    activity: 'Web & ML Deployments',
    area: 'DocuFlow · SMS Shield · VOX AI · StyleNest · DJMITESHHH_75',
    status: 'SHIPPED',
    description: 'Five verified applications deployed live on Vercel and Streamlit with public GitHub repositories.',
  },
  {
    date: 'Ongoing',
    activity: 'B.Tech CSE Foundations',
    area: 'ITM Skills University (2025–2029)',
    status: 'LEARNING',
    description: 'Deepening software engineering, full-stack systems, AI/ML, automation, and DSA alongside HackerRank SQL and Cisco NetAcad credentials.',
  },
  {
    date: 'Next',
    activity: 'Reliable AI & Automation Experiments',
    area: 'Research & Tooling',
    status: 'PLANNED',
    description: 'Exploring claim verification, hallucination detection pipelines, and lightweight developer automation utilities.',
  },
];
