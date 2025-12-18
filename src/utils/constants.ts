import type { SecurityTopic, NavItem, LearningPath } from '../types';

// Navigation items
export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Roadmap', path: '/roadmap' },
  { label: 'Topics', path: '/browser-security' },
  { label: 'Exercises', path: '/exercises' },
  { label: 'Coming Soon', path: '/interactive' },
  { label: 'About', path: '/about' },
];

// Security topics data
export const SECURITY_TOPICS: SecurityTopic[] = [
  {
    name: 'Browser Security Model',
    path: '/browser-security',
    covers: [
      'Same-Origin Policy',
      'cookies, storage, and origin boundaries',
      'trusted vs untrusted input',
    ],
    riskLevel: 'high',
    status: 'complete',
  },
  {
    name: 'Cross-Site Scripting (XSS)',
    path: '/xss',
    covers: [
      'Reflected XSS',
      'Stored XSS',
      'DOM-based XSS',
      'input vs output encoding',
      'real-world attack flow',
    ],
    visuals: [
      'request → response injection flow',
      'DOM mutation diagram',
      'script execution timeline',
    ],
    riskLevel: 'high',
    status: 'complete',
  },
  {
    name: 'Cross-Site Request Forgery (CSRF)',
    path: '/csrf',
    covers: [
      'how cookies are automatically sent',
      'forged requests',
      'CSRF tokens',
      'SameSite cookies',
    ],
    visuals: [
      'attacker site → victim browser → target site flow',
      'cookie attachment diagram',
    ],
    riskLevel: 'medium',
    status: 'complete',
  },
  {
    name: 'Content Security Policy (CSP)',
    path: '/csp',
    covers: [
      'script-src, style-src, img-src',
      'inline script blocking',
      'nonce and hash-based CSP',
    ],
    visuals: [
      'resource loading decision tree',
      'blocked vs allowed scripts diagram',
    ],
    riskLevel: 'low',
    status: 'complete',
  },
  {
    name: 'Cross-Origin Resource Sharing (CORS)',
    path: '/cors',
    covers: [
      'same-origin vs cross-origin requests',
      'simple vs preflight requests',
      'Access-Control-Allow-* headers',
    ],
    visuals: [
      'preflight OPTIONS request flow',
      'browser enforcement boundary',
    ],
    riskLevel: 'medium',
    status: 'complete',
  },
];

// Learning paths
export const LEARNING_PATHS: LearningPath[] = [
  {
    id: 'foundation',
    title: 'Foundation: Browser Security Model',
    description: 'Start here to understand how browsers enforce security boundaries',
    prerequisites: [],
    difficulty: 'beginner',
    topics: [SECURITY_TOPICS[0]],
  },
  {
    id: 'attacks',
    title: 'Common Web Attacks',
    description: 'Learn about XSS and CSRF - two of the most common vulnerabilities',
    prerequisites: ['foundation'],
    difficulty: 'intermediate',
    topics: [SECURITY_TOPICS[1], SECURITY_TOPICS[2]],
  },
  {
    id: 'defenses',
    title: 'Defense Mechanisms',
    description: 'Understand CSP and CORS - modern browser security features',
    prerequisites: ['foundation', 'attacks'],
    difficulty: 'intermediate',
    topics: [SECURITY_TOPICS[3], SECURITY_TOPICS[4]],
  },
];

// Exercise examples
export const EXERCISES = [
  {
    id: 'flow-1',
    type: 'visual' as const,
    question: 'In the diagram below, where is the security boundary being crossed?',
    explanation: 'Understanding where trust boundaries exist is crucial for identifying vulnerabilities.',
  },
  {
    id: 'match-1',
    type: 'matching' as const,
    question: 'Match the attack type to its primary defense mechanism:',
    options: ['XSS', 'CSRF', 'CORS', 'CSP'],
    answer: 'XSS → Output Encoding, CSRF → CSRF Tokens, CORS → Access-Control Headers, CSP → Policy Directives',
    explanation: 'Each vulnerability has specific defense mechanisms designed to prevent exploitation.',
  },
  {
    id: 'concept-1',
    type: 'conceptual' as const,
    question: 'Why does the Same-Origin Policy block JavaScript from reading cross-origin responses?',
    explanation: 'The browser enforces origin boundaries to prevent malicious sites from stealing data from other sites.',
  },
];

// Coming soon features
export const COMING_SOON = [
  'Interactive attack simulations',
  'Live vulnerable app playground',
  'Defensive configuration challenges',
  'Real-time feedback on security configurations',
  'Progress tracking and achievements',
];

// About page content
export const ABOUT_CONTENT = {
  purpose: 'This educational platform is designed to help developers and security enthusiasts understand web security concepts through visual learning and clear explanations.',
  disclaimer: [
    'This site is for educational purposes only',
    'All content focuses on understanding and preventing vulnerabilities',
    'No actual exploitation techniques are provided',
    'Responsible security learning is our priority',
  ],
  openSource: 'This project is intended to be open-source to benefit the security education community.',
  goals: [
    'Demystify complex security concepts',
    'Provide visual learning aids',
    'Build strong security intuition',
    'Prepare learners for hands-on labs',
  ],
};
