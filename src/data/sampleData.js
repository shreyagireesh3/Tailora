export const SAMPLE_MATCH_METRICS = {
  initialScore: 64,
  tailoredScore: 94,
  skillsMatched: 14,
  skillsTotal: 16,
  missingKeywords: ['TypeScript', 'GraphQL', 'CI/CD Pipelines', 'Performance Optimization'],
  truthCheckIntegrity: '100% Verified',
};

export const SAMPLE_REMOTES_AND_ROLES = [
  {
    id: 'role-1',
    company: 'Stripe',
    logo: '💳',
    role: 'Senior React Engineer',
    location: 'San Francisco, CA (Remote)',
    salary: '$180,000 - $220,000',
    posted: '2 days ago',
    initialScore: 62,
    optimizedScore: 95,
    keyMatches: ['React 18', 'TypeScript', 'State Management', 'Design Systems'],
    missingGap: 'GraphQL & Web Vitals tuning',
    sampleDiffs: [
      {
        type: 'enhanced',
        original: 'Built React components for client portal dashboard.',
        suggested: 'Engineered 20+ responsive React 18 & TypeScript components for enterprise client portal, boosting Web Vitals performance score by 35%.',
      },
      {
        type: 'added',
        original: '',
        suggested: 'Optimized state hydration and client-side caching using React Query and GraphQL, decreasing load time by 400ms.',
      }
    ]
  },
  {
    id: 'role-2',
    company: 'Airbnb',
    logo: '🏠',
    role: 'Lead Frontend Developer',
    location: 'Seattle, WA (Hybrid)',
    salary: '$195,000 - $240,000',
    posted: '1 day ago',
    initialScore: 68,
    optimizedScore: 92,
    keyMatches: ['Next.js', 'Tailwind CSS', 'A/B Testing', 'UI Architecture'],
    missingGap: 'Micro-frontend architecture',
    sampleDiffs: [
      {
        type: 'enhanced',
        original: 'Designed landing pages and styled components with Tailwind.',
        suggested: 'Architected scalable design system with Tailwind CSS & React, standardizing UI primitives across 4 core product teams.',
      }
    ]
  },
  {
    id: 'role-3',
    company: 'Vercel',
    logo: '▲',
    role: 'Staff Product Engineer',
    location: 'Remote',
    salary: '$210,000 - $260,000',
    posted: '3 days ago',
    initialScore: 58,
    optimizedScore: 94,
    keyMatches: ['Vite', 'React', 'DX Tools', 'Performance Tuning'],
    missingGap: 'Server Actions & Edge Functions',
    sampleDiffs: [
      {
        type: 'enhanced',
        original: 'Worked on build tools and web application performance.',
        suggested: 'Spearheaded frontend developer experience (DX) initiatives, reducing Vite hot-module reload times by 60% across 50+ microservices.',
      }
    ]
  }
];

export const HISTORY_ITEMS = [
  {
    id: 'hist-101',
    company: 'Stripe',
    logo: '💳',
    role: 'Senior React Developer',
    date: 'July 20, 2026',
    scoreBefore: 64,
    scoreAfter: 95,
    status: 'Optimized & Downloaded',
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    matchIntegrity: '100% Truth Verified',
  },
  {
    id: 'hist-102',
    company: 'Linear',
    logo: '📐',
    role: 'Product Engineer',
    date: 'July 18, 2026',
    scoreBefore: 59,
    scoreAfter: 91,
    status: 'Applied',
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
    matchIntegrity: '100% Truth Verified',
  },
  {
    id: 'hist-103',
    company: 'Figma',
    logo: '🎨',
    role: 'Frontend Systems Architect',
    date: 'July 15, 2026',
    scoreBefore: 71,
    scoreAfter: 96,
    status: 'Interview Scheduled',
    badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
    matchIntegrity: '100% Truth Verified',
  },
  {
    id: 'hist-104',
    company: 'Vercel',
    logo: '▲',
    role: 'Design Engineer',
    date: 'July 10, 2026',
    scoreBefore: 62,
    scoreAfter: 93,
    status: 'Saved Draft',
    badgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
    matchIntegrity: '100% Truth Verified',
  }
];

export const USER_PROFILE = {
  name: 'Alex Rivera',
  title: 'Senior Frontend Engineer',
  email: 'alex.rivera@example.com',
  location: 'San Francisco, CA',
  experienceYears: 7,
  baseResumeName: 'Alex_Rivera_Master_Resume_2026.pdf',
  lastUpdated: 'July 19, 2026',
  targetRoles: ['Senior Frontend Engineer', 'Staff React Engineer', 'Product Engineer'],
  truthStrictness: 'Strict (Zero Hallucination)',
  primarySkills: ['React 18', 'TypeScript', 'Tailwind CSS', 'Vite', 'Next.js', 'State Management', 'REST/GraphQL', 'Jest/Cypress']
};
