import React, { useState } from 'react';
import { BarChart3, ShieldCheck, Sparkles, Split, FileText, CheckCircle2, ArrowRight } from 'lucide-react';

export default function FeaturePreview({ onNavigate }) {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      id: 'match-analysis',
      icon: BarChart3,
      title: 'Match Analysis',
      subtitle: 'Quantitative Score Breakdown',
      description: 'Instant multi-dimensional scoring comparing hard skills, domain experience, and keyword density against the target job posting.',
      highlights: ['Hard Skills Gap Radar', 'Missing ATS Keywords Alert', 'Seniority Level Alignment'],
      visualType: 'score',
    },
    {
      id: 'truth-check',
      icon: ShieldCheck,
      title: 'Truth Check',
      subtitle: 'Anti-Hallucination Guardrails',
      description: 'Unlike standard AI writers, Tailora strictly validates all suggestions against your baseline resume to ensure zero fake claims.',
      highlights: ['Strict Fact Verification', 'Zero Invented Roles/Tools', '100% Interview Defendable'],
      visualType: 'truth',
    },
    {
      id: 'smart-tailoring',
      icon: Sparkles,
      title: 'Smart Tailoring',
      subtitle: 'Personalized Re-phrasing',
      description: 'Re-orders bullet points to emphasize relevant projects and translates your experience into the exact vocabulary used by recruiters.',
      highlights: ['Action Verb Elevation', 'Metrics & Impact Highlight', 'Re-ordered Bullet Priorities'],
      visualType: 'tailoring',
    },
    {
      id: 'diff-view',
      icon: Split,
      title: 'Diff View',
      subtitle: 'Side-by-Side Comparison',
      description: 'Clear visual diff highlighting additions, deletions, and phrasing adjustments so you maintain total control over your final resume.',
      highlights: ['Color-Coded Additions', 'Original vs Optimized Toggle', 'One-Click Accept/Reject'],
      visualType: 'diff',
    },
    {
      id: 'cover-letter',
      icon: FileText,
      title: 'Cover Letter Generation',
      subtitle: 'Cohesive Job Application Pair',
      description: 'Automatically drafts a compelling, personalized cover letter that seamlessly echoes the key highlights of your tailored resume.',
      highlights: ['Custom Hiring Manager Greeting', 'Role-Specific Narrative', 'PDF & Text Export'],
      visualType: 'letter',
    },
  ];

  const current = features[activeFeature];

  return (
    <section id="features" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 border border-blue-200">
            <Sparkles className="w-3.5 h-3.5" /> EVERYTHING YOU NEED TO LAND INTERVIEWS
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Powerful Features Built for <span className="electric-gradient-text">Job Seekers</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Explore how Tailora turns generic resumes into tailored, high-converting job applications.
          </p>
        </div>

        {/* Feature Selector Tabs + Preview Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* Left Feature Buttons */}
          <div className="lg:col-span-5 space-y-3">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              const isSelected = idx === activeFeature;
              return (
                <div
                  key={feat.id}
                  onClick={() => setActiveFeature(idx)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${isSelected
                      ? 'bg-white border-blue-500 shadow-md shadow-blue-500/10'
                      : 'bg-white/60 border-slate-200 hover:bg-white hover:border-slate-300'
                    }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isSelected ? 'electric-gradient-bg text-white' : 'bg-slate-100 text-slate-600'
                      }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className={`text-base font-bold ${isSelected ? 'text-blue-600' : 'text-slate-900'}`}>
                        {feat.title}
                      </h4>
                      <p className="text-xs text-slate-500">{feat.subtitle}</p>
                    </div>
                  </div>

                  <ArrowRight className={`w-4 h-4 transition-transform ${isSelected ? 'text-blue-600 translate-x-1' : 'text-slate-300'}`} />
                </div>
              );
            })}
          </div>

          {/* Right Visual Preview Card */}
          <div className="lg:col-span-7">
            <div className="h-full bg-white rounded-2xl p-7 border border-slate-200 shadow-xl flex flex-col justify-between space-y-6">

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg text-xs font-bold bg-blue-50 text-blue-700">
                    {React.createElement(current.icon, { className: 'w-4 h-4' })}
                    {current.title}
                  </div>
                  <span className="text-xs font-semibold text-slate-400">Feature Preview</span>
                </div>

                <h3 className="text-2xl font-bold text-slate-900">{current.subtitle}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{current.description}</p>

                {/* Highlights List */}
                <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {current.highlights.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic Feature Preview Graphic */}
              <div className="bg-slate-900 text-white rounded-xl p-5 border border-slate-800 space-y-3 font-sans">
                {current.visualType === 'score' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-300">
                      <span>ATS Compatibility Index</span>
                      <span className="text-emerald-400 font-bold">94% Match</span>
                    </div>
                    <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full electric-gradient-bg w-[94%] rounded-full" />
                    </div>
                    <div className="grid grid-cols-3 gap-2 pt-1 text-center text-xs">
                      <div className="bg-slate-800/80 p-2 rounded border border-slate-700">
                        <div className="text-slate-400 text-[10px]">Hard Skills</div>
                        <div className="text-emerald-400 font-bold">100%</div>
                      </div>
                      <div className="bg-slate-800/80 p-2 rounded border border-slate-700">
                        <div className="text-slate-400 text-[10px]">Experience</div>
                        <div className="text-blue-400 font-bold">92%</div>
                      </div>
                      <div className="bg-slate-800/80 p-2 rounded border border-slate-700">
                        <div className="text-slate-400 text-[10px]">Keywords</div>
                        <div className="text-amber-400 font-bold">90%</div>
                      </div>
                    </div>
                  </div>
                )}

                {current.visualType === 'truth' && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold">
                      <ShieldCheck className="w-4 h-4" /> 100% Verified Truth Check
                    </div>
                    <p className="text-xs text-slate-300">
                      "Claimed React 18, TypeScript, and Web Vitals skills cross-referenced with 2024–2026 work history. All statements verified."
                    </p>
                  </div>
                )}

                {current.visualType === 'tailoring' && (
                  <div className="space-y-2 text-xs">
                    <div className="text-slate-400 font-mono text-[11px]">Re-phrasing Optimization:</div>
                    <div className="text-slate-200">
                      Converted generic <span className="underline decoration-amber-500">"Worked on UI components"</span> ➔ <span className="text-emerald-400 font-semibold">"Engineered 20+ reusable React 18 components"</span>
                    </div>
                  </div>
                )}

                {current.visualType === 'diff' && (
                  <div className="space-y-1.5 text-xs font-mono">
                    <div className="text-red-400 bg-red-950/40 p-2 rounded border border-red-900/50 line-through">
                      - Managed frontend codebase and updated bug tickets.
                    </div>
                    <div className="text-emerald-400 bg-emerald-950/40 p-2 rounded border border-emerald-900/50">
                      + Led frontend performance optimization, reducing bundle size by 28%.
                    </div>
                  </div>
                )}

                {current.visualType === 'letter' && (
                  <div className="space-y-2 text-xs text-slate-300">
                    <div className="text-blue-400 font-bold">Generated Cover Letter Header</div>
                    <p className="italic text-slate-400">
                      "Dear Stripe Hiring Team, Having engineered high-throughput React & TypeScript dashboards in my previous roles..."
                    </p>
                  </div>
                )}
              </div>

              {/* Bottom Call to Action */}
              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => onNavigate('dashboard', 'new-tailoring')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white electric-gradient-bg electric-gradient-hover shadow-md hover:shadow-lg transition-all"
                >
                  <span>Try {current.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
