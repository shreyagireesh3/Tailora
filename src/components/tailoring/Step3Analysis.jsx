import React from 'react';
import {
  BarChart3,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Cpu,
  Sparkles
} from 'lucide-react';

export default function Step3Analysis({ analysis, jobData, onNext, onBack }) {
  if (!analysis) return null;

  return (
    <div className="space-y-6">

      {/* Engine Source Badge Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600/30 text-blue-400 border border-blue-500/40 flex items-center justify-center font-bold shrink-0">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">Analysis Engine</span>
              <span className={`px-2.5 py-0.5 rounded text-[10px] font-extrabold border ${analysis.isDemoMode
                  ? 'bg-amber-500/20 text-amber-300 border-amber-400/30'
                  : 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30'
                }`}>
                {analysis.providerName || (analysis.isDemoMode ? 'Demo Fallback Engine' : 'Google Gemini 2.5 Flash')}
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              Analyzed resume against target role requirements for <strong>{jobData.role || 'Target Role'}</strong> at <strong>{jobData.company || 'Target Company'}</strong>.
            </p>
          </div>
        </div>

        <span className="text-xs font-semibold text-slate-400 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
          {analysis.isDemoMode ? 'Demo Mode Active' : '✨ Live Gemini AI'}
        </span>
      </div>

      {/* Score Overview Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

        {/* Main Match Score Meter */}
        <div className="md:col-span-5 bg-white rounded-2xl p-7 border border-slate-200/80 shadow-xs flex flex-col items-center justify-center text-center space-y-4">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Initial Match Score</div>

          <div className="relative w-36 h-36 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-100"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-blue-600 transition-all duration-1000"
                strokeDasharray={`${analysis.initialMatchScore}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-4xl font-extrabold text-slate-900">{analysis.initialMatchScore}%</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase">Initial Fit</span>
            </div>
          </div>

          <div className="p-3 bg-blue-50/70 border border-blue-100 rounded-xl text-xs text-blue-900 font-medium">
            💡 Completing Step 4 Truth Check can boost your score up to <strong className="text-blue-700 font-bold">95%+</strong> by verifying your experience!
          </div>
        </div>

        {/* Breakdown Meters */}
        <div className="md:col-span-7 bg-white rounded-2xl p-7 border border-slate-200/80 shadow-xs space-y-5">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            Requirement Breakdown
          </h3>

          <div className="space-y-4 text-xs">
            <div>
              <div className="flex justify-between font-bold text-slate-700 mb-1.5">
                <span>Matched Skills Coverage</span>
                <span className="text-blue-600 font-extrabold">{analysis.matchedSkills.length} Matched</span>
              </div>
              <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full electric-gradient-bg rounded-full"
                  style={{ width: `${(analysis.matchedSkills.length / Math.max(analysis.matchedSkills.length + analysis.missingKeywords.length, 1)) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between font-bold text-slate-700 mb-1.5">
                <span>Experience Alignment Index</span>
                <span className="text-emerald-600 font-extrabold">{analysis.experienceAlignment}%</span>
              </div>
              <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full"
                  style={{ width: `${analysis.experienceAlignment}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between font-bold text-slate-700 mb-1.5">
                <span>Missing Key Requirements</span>
                <span className="text-amber-600 font-extrabold">{analysis.missingKeywords.length} Detected</span>
              </div>
              <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-500 rounded-full"
                  style={{ width: `${(analysis.missingKeywords.length / Math.max(analysis.matchedSkills.length + analysis.missingKeywords.length, 1)) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Matched vs Missing Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Matched Skills Card */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Matched Skills Found in Resume
            </h4>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              {analysis.matchedSkills.length} Verified
            </span>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {analysis.matchedSkills.map((sk) => (
              <span key={sk.name} className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-50 text-emerald-900 border border-emerald-200 flex items-center gap-1">
                ✓ {sk.name}
              </span>
            ))}
          </div>
        </div>

        {/* Missing Keywords Card */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-500" /> Missing Keywords Detected in Job Description
            </h4>
            <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
              {analysis.missingKeywords.length} Gaps
            </span>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {analysis.missingKeywords.map((kw) => (
              <span key={kw.name} className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-amber-50 text-amber-900 border border-amber-200 flex items-center gap-1">
                ⚠️ {kw.name}
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between pt-4">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Target Job</span>
        </button>

        <button
          onClick={onNext}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-xs font-bold text-white electric-gradient-bg electric-gradient-hover shadow-lg shadow-blue-500/25 transition-all cursor-pointer"
        >
          <span>Proceed to Step 4 Truth Check</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
