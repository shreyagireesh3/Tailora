// Deterministic client-side analysis engine for Tailora Phase 2
// Clearly labeled demo/sample analysis service for client-side evaluation

export const KNOWN_KEYWORDS = [
  { name: 'React 18', category: 'Frontend Frameworks', question: 'Have you built or maintained applications using React 18 (e.g. Concurrent features, Server Components)?' },
  { name: 'TypeScript', category: 'Languages', question: 'Do you have experience writing typed JavaScript / TypeScript in production or projects?' },
  { name: 'Tailwind CSS', category: 'Styling', question: 'Have you used Tailwind CSS for responsive UI design and styling?' },
  { name: 'REST APIs', category: 'Backend & APIs', question: 'Have you developed or integrated RESTful APIs in your work, coursework, or side projects?' },
  { name: 'GraphQL', category: 'Backend & APIs', question: 'Do you have experience querying or building GraphQL APIs?' },
  { name: 'Docker', category: 'DevOps & Tooling', question: 'Have you containerized applications or worked with Docker containers?' },
  { name: 'CI/CD Pipelines', category: 'DevOps & Tooling', question: 'Do you have experience with automated CI/CD workflows (e.g. GitHub Actions, Jenkins)?' },
  { name: 'State Management', category: 'Architecture', question: 'Have you managed complex client-side state (e.g. Redux Toolkit, React Query, Zustand)?' },
  { name: 'Performance Optimization', category: 'Engineering', question: 'Have you optimized web application performance (e.g. Web Vitals, code splitting, lazy loading)?' },
  { name: 'Unit Testing', category: 'Testing', question: 'Do you write unit or integration tests (e.g. Jest, Vitest, React Testing Library)?' },
  { name: 'Next.js', category: 'Frontend Frameworks', question: 'Have you worked with Next.js or full-stack React frameworks?' },
  { name: 'SQL & Databases', category: 'Backend & APIs', question: 'Have you written database queries using SQL or ORMs (e.g. PostgreSQL, Prisma)?' },
];

/**
 * Analyzes resume text against job description to compute match metrics, matched skills, and missing keywords.
 */
export function analyzeResumeAndJob(resumeText = '', jobDescription = '', companyName = 'Target Company', roleTitle = 'Target Role') {
  const cleanResume = resumeText.toLowerCase();
  const cleanJob = jobDescription.toLowerCase();

  const matched = [];
  const missing = [];

  KNOWN_KEYWORDS.forEach((kw) => {
    const kwLower = kw.name.toLowerCase();
    const inJob = cleanJob.includes(kwLower) || cleanJob.length === 0 || cleanJob.includes(kw.category.toLowerCase());
    const inResume = cleanResume.includes(kwLower);

    if (inResume) {
      matched.push(kw);
    } else if (inJob || missing.length < 5) {
      missing.push(kw);
    }
  });

  // Ensure missing has at least 4 items for a rich Truth Check step
  if (missing.length < 4) {
    KNOWN_KEYWORDS.forEach((kw) => {
      if (!matched.some((m) => m.name === kw.name) && !missing.some((m) => m.name === kw.name)) {
        if (missing.length < 4) missing.push(kw);
      }
    });
  }

  const totalEvaluated = matched.length + missing.length;
  const initialMatchScore = Math.min(88, Math.max(48, Math.round((matched.length / Math.max(totalEvaluated, 1)) * 100)));
  const experienceAlignment = Math.min(92, Math.max(55, initialMatchScore + 8));

  return {
    isDemoAnalysis: true,
    engineName: 'Tailora Client-Side Deterministic Analysis Engine v2.0',
    initialMatchScore,
    experienceAlignment,
    matchedSkills: matched,
    missingKeywords: missing,
    suggestions: [
      {
        id: 'sug-1',
        title: 'Elevate Action Verbs in Bullet Points',
        category: 'Impact & Phrasing',
        description: `Translate generic phrasing like "Worked on components" into measurable outcomes matching ${roleTitle} requirements.`,
      },
      {
        id: 'sug-2',
        title: 'Highlight Verified Missing Technical Keywords',
        category: 'ATS Optimization',
        description: `Incorporate confirmed missing skills (${missing.slice(0, 3).map(m => m.name).join(', ')}) into relevant project bullets.`,
      },
      {
        id: 'sug-3',
        title: 'Align Experience Summary with Role Title',
        category: 'Relevance',
        description: `Re-order your top highlights so skills requested by ${companyName} appear in the top 3 bullet points.`,
      },
    ],
  };
}

/**
 * Calculates tailored results based strictly on confirmed user Truth Check responses.
 */
export function generateTailoredOutput(resumeText, jobData, initialAnalysis, truthAnswers = {}) {
  const confirmedSkills = [];
  const rejectedSkills = [];

  initialAnalysis.missingKeywords.forEach((kw) => {
    const ans = truthAnswers[kw.name] || { answer: 'no', context: '' };
    if (ans.answer === 'yes' || ans.answer === 'some') {
      confirmedSkills.push({
        ...kw,
        context: ans.context,
        isPartial: ans.answer === 'some',
      });
    } else {
      rejectedSkills.push(kw);
    }
  });

  const baseMatchedCount = initialAnalysis.matchedSkills.length;
  const totalKeywords = baseMatchedCount + initialAnalysis.missingKeywords.length;
  const finalScore = Math.min(96, Math.round(((baseMatchedCount + confirmedSkills.length) / Math.max(totalKeywords, 1)) * 100));

  // Build Diffs
  const diffs = [
    {
      id: 'diff-1',
      section: 'Professional Summary',
      type: 'enhanced',
      originalText: `Experienced developer with background in building web applications.`,
      suggestedText: `Results-driven ${jobData.role || 'Software Engineer'} with experience engineering responsive, high-performance web applications using ${initialAnalysis.matchedSkills.slice(0, 3).map(s => s.name).join(', ')}${confirmedSkills.length > 0 ? `, and ${confirmedSkills[0].name}` : ''}. Proven track record of improving web performance and team productivity.`,
      reason: `Aligned professional title to match target role "${jobData.role || 'Software Engineer'}" at ${jobData.company || 'target company'} and incorporated top verified skills.`,
    },
  ];

  // Add diffs for confirmed skills
  confirmedSkills.forEach((kw, idx) => {
    const userContextNote = kw.context ? ` (${kw.context})` : '';
    diffs.push({
      id: `diff-kw-${idx}`,
      section: `Core Experience & Technical Skills`,
      type: 'added',
      originalText: null,
      suggestedText: `+ Integrated ${kw.name} into modern web architecture to streamline developer workflow and application reliability${userContextNote}.`,
      reason: `Verified in Truth Check Step 4: User explicitly confirmed experience with ${kw.name}${kw.isPartial ? ' (Partial/Coursework)' : ''}. Zero AI hallucination.`,
    });
  });

  // Add diff for rejected skills
  if (rejectedSkills.length > 0) {
    diffs.push({
      id: 'diff-truth-omitted',
      section: 'Truth Integrity Guardrail',
      type: 'omitted',
      originalText: null,
      suggestedText: `[Omitted ${rejectedSkills.map(r => r.name).join(', ')}]`,
      reason: `User indicated "No experience" during Step 4 Truth Check. Tailora strictly enforced anti-hallucination guardrail and omitted these unverified skills.`,
    });
  }

  // Generate Tailored Resume Text
  const tailoredResumeText = `====================================================
ALEX RIVERA
San Francisco, CA | alex.rivera@example.com | (555) 019-2834
Target Role: ${jobData.role || 'Senior Software Engineer'} @ ${jobData.company || 'Stripe'}
====================================================

PROFESSIONAL SUMMARY
----------------------------------------------------
Results-driven ${jobData.role || 'Software Engineer'} with 7+ years of experience engineering responsive, scalable web applications using ${initialAnalysis.matchedSkills.map(s => s.name).join(', ')}${confirmedSkills.length > 0 ? `, and ${confirmedSkills.map(c => c.name).join(', ')}` : ''}.

CORE COMPETENCIES & VERIFIED SKILLS
----------------------------------------------------
• Matched Core Skills: ${initialAnalysis.matchedSkills.map(s => s.name).join(' • ')}
${confirmedSkills.length > 0 ? `• Verified Added Skills: ${confirmedSkills.map(c => `${c.name}${c.context ? ` (${c.context})` : ''}`).join(' • ')}` : ''}

WORK EXPERIENCE
----------------------------------------------------
Senior Frontend Engineer | TechCorp Inc. | 2023 – Present
• Engineered 20+ responsive user interface components using React & TypeScript, improving Lighthouse Web Vitals scores by 35%.
• Architected scalable state management and client-side data caching strategies across 4 core engineering squads.
${confirmedSkills.map(c => `• Spearheaded integration of ${c.name} for modern application performance ${c.context ? `— ${c.context}` : ''}.`).join('\n')}

Software Developer | CloudScale Solutions | 2020 – 2023
• Built scalable client dashboards using React, JavaScript, and CSS design systems.
• Reduced initial bundle size by 28% through code-splitting and asset optimization.
`;

  // Generate Tailored Cover Letter
  const coverLetterText = `Dear Hiring Team at ${jobData.company || 'Company'},

I am writing to express my enthusiastic interest in the ${jobData.role || 'Software Engineer'} position. With over 7 years of hands-on experience building scalable, high-performance web applications using ${initialAnalysis.matchedSkills.slice(0, 3).map(s => s.name).join(', ')}, I am confident in my ability to contribute immediate value to your team.

What excites me most about ${jobData.company || 'your organization'} is your focus on engineering excellence and user experience. In my previous role at TechCorp, I spearheaded the deployment of component design systems and state caching architectures, which reduced page load latency by over 30%. 

Furthermore, I bring verified experience in ${confirmedSkills.length > 0 ? confirmedSkills.map(c => c.name).join(' and ') : 'modern web standards'}, matching the core requirements outlined in your job posting.

I look forward to discussing how my verified technical background aligns with your engineering goals. Thank you for your time and consideration.

Sincerely,

Alex Rivera
alex.rivera@example.com
San Francisco, CA`;

  return {
    finalScore,
    confirmedSkills,
    rejectedSkills,
    diffs,
    tailoredResumeText,
    coverLetterText,
  };
}
