// =====================================================================
// Phase 4: Developer Challenge — Local Question Bank
// 3 modes × 2 questions = 6 balanced Python & JavaScript checks
// =====================================================================

export const CHALLENGE_MODES = [
  { id: 'all', label: 'All Modes' },
  { id: 'debug', label: 'Debug the Code' },
  { id: 'output', label: 'Predict the Output' },
  { id: 'logic', label: 'Logic Challenge' },
];

export const CHALLENGE_QUESTIONS = [
  // A. Debug the Code
  {
    id: 'debug-js-eq',
    mode: 'debug',
    difficulty: 'Easy',
    language: 'JavaScript',
    prompt: 'Spot the bug in this snippet meant to return only even numbers:',
    code: 'const nums = [1, 2, 3, 4];\nconst evens = nums.filter(n => n % 2 = 0);',
    options: [
      'Use === instead of = for comparison',
      'Replace filter with map',
      'Change % to /',
      'Wrap nums in Object.values()',
    ],
    correctIndex: 0,
    explanation:
      'Single "=" is assignment (throws a SyntaxError here). Strict equality "===" checks whether n % 2 equals 0.',
  },
  {
    id: 'debug-py-default',
    mode: 'debug',
    difficulty: 'Medium',
    language: 'Python',
    prompt: 'Why does calling add_item() twice keep items from the previous call?',
    code: 'def add_item(x, items=[]):\n    items.append(x)\n    return items\n\nadd_item("a")\nadd_item("b")  # returns ["a", "b"]',
    options: [
      'Lists cannot be returned from functions',
      'Mutable default argument [] is shared across calls',
      'append() creates a global variable',
      'x is shadowed by items',
    ],
    correctIndex: 1,
    explanation:
      'In Python, default argument expressions are evaluated once when the function is defined. Use items=None and initialize [] inside the function.',
  },

  // B. Predict the Output
  {
    id: 'output-js-slice',
    mode: 'output',
    difficulty: 'Easy',
    language: 'JavaScript',
    prompt: 'What does this snippet print?',
    code: 'const a = [1, 2, 3];\nconst b = a;\nb.push(4);\nconsole.log(a.length);',
    options: ['3', '4', 'undefined', 'Throws TypeError'],
    correctIndex: 1,
    explanation:
      'Assigning b = a copies the array reference, not the array itself. Pushing to b mutates the same array, so a.length is 4.',
  },
  {
    id: 'output-py-bool',
    mode: 'output',
    difficulty: 'Medium',
    language: 'Python',
    prompt: 'What does this Python expression print?',
    code: 'values = [0, "", None, "ok", 42]\nresult = [v for v in values if v]\nprint(len(result))',
    options: ['5', '3', '2', '1'],
    correctIndex: 2,
    explanation:
      '0, "", and None are falsy in Python. Only "ok" and 42 are truthy, so len(result) is 2.',
  },

  // C. Logic Challenge
  {
    id: 'logic-state-guard',
    mode: 'logic',
    difficulty: 'Easy',
    language: null,
    prompt:
      'A workflow pipeline has 3 states: IDLE → RUNNING → DONE. Which guard prevents duplicate concurrent executions?',
    code: null,
    options: [
      'Allow clicks in every state',
      'Ignore Run clicks while state === "RUNNING"',
      'Start every workflow at DONE',
      'Clear logs only after completion',
    ],
    correctIndex: 1,
    explanation:
      'Guarding the trigger while state === "RUNNING" avoids overlapping runs and conflicting state updates.',
  },
  {
    id: 'logic-doubling',
    mode: 'logic',
    difficulty: 'Medium',
    language: null,
    prompt:
      'A build step doubles its check time on each retry: Retry 1 takes 1s, Retry 2 takes 2s, Retry 3 takes 4s. How long does Retry 6 take?',
    code: null,
    options: ['12s', '16s', '32s', '64s'],
    correctIndex: 2,
    explanation:
      'Following powers of two: 1 → 2 → 4 → 8 → 16 → 32 seconds on Retry 6.',
  },
];
