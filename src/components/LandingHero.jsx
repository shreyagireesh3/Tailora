import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, CheckCircle2, TrendingUp, Zap, FileText, Split } from 'lucide-react';
import { SAMPLE_MATCH_METRICS } from '../data/sampleData';


export default function LandingHero({ onNavigate }) {
  return (
    <section
      className="relative overflow-hidden min-h-[720px] bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/tailora-bg.png')" }}
    >
      <div className="absolute inset-0 bg-white/20 pointer-events-none"></div>
      {/* Background Decorative Accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-blue-400/10 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-glow" />
      <div className="absolute top-10 right-10 w-72 h-72 bg-indigo-300/10 rounded-full blur-2xl pointer-events-none -z-10" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">

            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-100/80 text-blue-800 border border-blue-200/80 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-spin-slow" />
              <span>100% TRUTHFUL RESUME OPTIMIZATION</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight text-[#4A3B38]">
              Craft your resume.
              <span className="block text-[#F26478]">
                Fit the opportunity.
              </span>
            </h1>

            {/* Subhead */}
            <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Compare your base resume against any target job description. Get truthful, personalized bullet point optimizations and visual diffs without fake claims or AI hallucinations.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => onNavigate('dashboard', 'new-tailoring')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl text-base font-bold text-white electric-gradient-bg electric-gradient-hover shadow-xl shadow-blue-600/30 hover:shadow-blue-600/40 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <Zap className="w-5 h-5 fill-current" />
                <span>Tailor My Resume</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <a
                href="#how-it-works"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-base font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200/90 shadow-sm transition-all"
              >
                <span>See How It Works</span>
              </a>
            </div>

            {/* Social Trust Highlights */}
            <div className="pt-6 border-t border-slate-200/60 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 text-left">
              <div>
                <div className="text-2xl font-extrabold text-slate-900">0%</div>
                <div className="text-xs text-slate-500 font-medium">Fake Hallucinations</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-blue-600">+30%</div>
                <div className="text-xs text-slate-500 font-medium">Avg Match Score Boost</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-slate-900">Instant</div>
                <div className="text-xs text-slate-500 font-medium">Visual Diff Highlights</div>
              </div>
            </div>

          </div>

          {/* Right Hero Visual Mockup */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">

              {/* Glass Card Backdrop */}
              <div className="rounded-2xl bg-white/35 backdrop-blur-xl p-6 sm:p-7 shadow-2xl shadow-[#8C3D4F]/10 border border-white/50 relative">
                {/* Mock Card Header */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Target Application</div>
                      <div className="text-sm font-bold text-slate-900">Senior React Engineer @ Stripe</div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> 100% Verified
                  </span>
                </div>

                {/* Score Comparison Meter */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-600">Resume Match Score</span>
                    <span className="text-emerald-600 font-bold flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5" /> +{SAMPLE_MATCH_METRICS.tailoredScore - SAMPLE_MATCH_METRICS.initialScore}% Boost
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-center px-3 py-1.5 bg-white rounded-lg border border-slate-200">
                      <div className="text-xs text-slate-400 font-medium">Base</div>
                      <div className="text-lg font-bold text-slate-600">{SAMPLE_MATCH_METRICS.initialScore}%</div>
                    </div>

                    <div className="flex-1 h-3 bg-slate-200 rounded-full overflow-hidden relative">
                      <div
                        className="h-full electric-gradient-bg rounded-full transition-all duration-1000"
                        style={{ width: `${SAMPLE_MATCH_METRICS.tailoredScore}%` }}
                      />
                    </div>

                    <div className="text-center px-3 py-1.5 bg-blue-600 text-white rounded-lg shadow-sm">
                      <div className="text-[10px] text-blue-100 font-medium">Tailored</div>
                      <div className="text-lg font-extrabold">{SAMPLE_MATCH_METRICS.tailoredScore}%</div>
                    </div>
                  </div>
                </div>

                {/* Diff View Preview Card */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                    <span className="flex items-center gap-1.5">
                      <Split className="w-3.5 h-3.5 text-blue-600" /> Smart Bullet Point Diff
                    </span>
                    <span className="text-slate-400 font-normal">Original vs Tailored</span>
                  </div>

                  <div className="p-3 bg-red-50/60 border border-red-200/80 rounded-lg text-xs text-red-900 font-mono line-through">
                    - Built React components for client portal dashboard.
                  </div>

                  <div className="p-3 bg-emerald-50/80 border border-emerald-200 rounded-lg text-xs text-emerald-950 font-sans font-medium space-y-1">
                    <div className="flex items-center gap-1 text-[10px] text-emerald-700 font-bold uppercase tracking-wider">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Tailora Optimized
                    </div>
                    <p>
                      + Engineered 20+ responsive <strong className="bg-emerald-200/80 px-1 rounded text-emerald-900">React 18</strong> & <strong className="bg-emerald-200/80 px-1 rounded text-emerald-900">TypeScript</strong> components for client portal, improving <strong className="bg-emerald-200/80 px-1 rounded text-emerald-900">Web Vitals</strong> by 35%.
                    </p>
                  </div>
                </div>

                {/* Keywords Matched Pills */}
                <div className="pt-1 flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-semibold text-slate-500 mr-1">Matched Keywords:</span>
                  {['React 18', 'TypeScript', 'Web Vitals', 'Design Systems'].map((kw) => (
                    <span key={kw} className="px-2 py-0.5 rounded text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-100">
                      ✓ {kw}
                    </span>
                  ))}
                </div>

              </div>

              {/* Decorative Glow */}
              <div className="absolute -bottom-4 -right-4 w-full h-full electric-gradient-bg rounded-2xl -z-10 opacity-20 blur-lg" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
