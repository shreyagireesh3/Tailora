import React, { useState } from 'react';
import {
  FileText,
  Split,
  Mail,
  Copy,
  Check,
  ShieldCheck,
  Download,
  ArrowLeft,
  TrendingUp,
  CheckCircle2,
  Info,
  Sparkles
} from 'lucide-react';

export default function Step5TailoredResults({ tailoredResult, jobData, onReset, onBackToStep }) {
  const [activeResultTab, setActiveResultTab] = useState('diff'); // 'diff' | 'resume' | 'letter'
  const [copiedTab, setCopiedTab] = useState(null);

  if (!tailoredResult) return null;

  const handleCopy = (text, tabName) => {
    navigator.clipboard.writeText(text);
    setCopiedTab(tabName);
    setTimeout(() => setCopiedTab(null), 2500);
  };

  return (
    <div className="space-y-6">

      {/* Top Banner & Match Score Boost */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> 100% Truth Verified
            </span>
            <span className="text-xs text-slate-400">Target: {jobData.company} — {jobData.role}</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white">Your Tailored Job Application</h2>
          <p className="text-xs text-slate-300">
            Tailora optimized your resume to fit target requirements based strictly on your confirmed experience.
          </p>
        </div>

        {/* Score Meter Banner */}
        <div className="flex items-center gap-4 shrink-0 bg-slate-800/80 p-4 rounded-xl border border-slate-700">
          <div className="text-center">
            <div className="text-[10px] text-slate-400 font-bold uppercase">Initial Fit</div>
            <div className="text-xl font-bold text-slate-400 line-through">62%</div>
          </div>

          <div className="text-emerald-400 text-xl font-black">➔</div>

          <div className="text-center">
            <div className="text-[10px] text-emerald-400 font-bold uppercase">Verified Tailored Fit</div>
            <div className="text-3xl font-black text-emerald-400">{tailoredResult.finalScore}%</div>
          </div>
        </div>

      </div>

      {/* Tabs Navigation Header */}
      <div className="bg-white rounded-2xl p-3 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => setActiveResultTab('diff')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${activeResultTab === 'diff'
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-slate-600 hover:bg-slate-100'
              }`}
          >
            <Split className="w-4 h-4" />
            <span>Changes & Visual Diff</span>
          </button>

          <button
            onClick={() => setActiveResultTab('resume')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${activeResultTab === 'resume'
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-slate-600 hover:bg-slate-100'
              }`}
          >
            <FileText className="w-4 h-4" />
            <span>Tailored Resume</span>
          </button>

          <button
            onClick={() => setActiveResultTab('letter')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${activeResultTab === 'letter'
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-slate-600 hover:bg-slate-100'
              }`}
          >
            <Mail className="w-4 h-4" />
            <span>Tailored Cover Letter</span>
          </button>
        </div>

        {/* Global Action CTAs */}
        <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end">

          {/* Copy Button */}
          <button
            onClick={() => {
              const textToCopy = activeResultTab === 'letter'
                ? tailoredResult.coverLetterText
                : activeResultTab === 'resume'
                  ? tailoredResult.tailoredResumeText
                  : JSON.stringify(tailoredResult.diffs, null, 2);
              handleCopy(textToCopy, activeResultTab);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors shadow-xs"
          >
            {copiedTab === activeResultTab ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-700">Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-blue-600" />
                <span>Copy {activeResultTab === 'letter' ? 'Cover Letter' : activeResultTab === 'resume' ? 'Resume' : 'Diff'}</span>
              </>
            )}
          </button>

          {/* PDF Export (Marked Phase 3) */}
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white electric-gradient-bg opacity-90 hover:opacity-100 transition-opacity shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>Export PDF</span>
            <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-blue-400/30 text-white">Phase 3</span>
          </button>

        </div>

      </div>

      {/* TAB 1: VISUAL DIFF VIEW */}
      {activeResultTab === 'diff' && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">

          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Split className="w-5 h-5 text-blue-600" /> Visual Diff & Optimization Rationale
              </h3>
              <p className="text-xs text-slate-500">Every change below includes the rationale and Truth Check verification status.</p>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              {tailoredResult.diffs.length} Modifications Analyzed
            </span>
          </div>

          <div className="space-y-4">
            {tailoredResult.diffs.map((diff) => (
              <div
                key={diff.id}
                className={`p-5 rounded-2xl border space-y-3 ${diff.type === 'added'
                  ? 'bg-emerald-50/40 border-emerald-200'
                  : diff.type === 'enhanced'
                    ? 'bg-blue-50/40 border-blue-200'
                    : 'bg-slate-50 border-slate-200'
                  }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Section: {diff.section}</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${diff.type === 'added'
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                    : diff.type === 'enhanced'
                      ? 'bg-blue-100 text-blue-800 border border-blue-300'
                      : 'bg-slate-200 text-slate-700'
                    }`}>
                    {diff.type.toUpperCase()}
                  </span>
                </div>

                {/* Original Text if present */}
                {diff.originalText && (
                  <div className="p-3 bg-red-50/80 border border-red-200 rounded-xl text-xs font-mono text-red-900 line-through">
                    - Original: {diff.originalText}
                  </div>
                )}

                {/* Suggested Text */}
                <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-sans text-emerald-950 font-medium leading-relaxed">
                  <span className="font-bold text-emerald-800 mr-1">+ Tailora Tailored:</span>
                  {diff.suggestedText}
                </div>

                {/* Rationale Explanation Box */}
                <div className="p-3 bg-white rounded-xl border border-slate-200/90 text-xs text-slate-600 flex items-start gap-2">
                  <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-bold text-slate-900">Why this change was suggested: </strong>
                    {diff.reason}
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      )}

      {/* TAB 2: TAILORED RESUME */}
      {activeResultTab === 'resume' && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" /> Complete Tailored Resume Content
            </h3>
            <span className="text-xs font-semibold text-slate-400">Plain Text / Markdown Format</span>
          </div>

          <textarea
            readOnly
            rows={18}
            value={tailoredResult.tailoredResumeText}
            className="w-full p-5 text-xs font-mono bg-slate-900 text-slate-100 rounded-2xl focus:outline-none leading-relaxed"
          />
        </div>
      )}

      {/* TAB 3: COVER LETTER */}
      {activeResultTab === 'letter' && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Mail className="w-5 h-5 text-blue-600" /> Tailored Cover Letter
            </h3>
            <span className="text-xs font-semibold text-slate-400">Aligned with Verified Skills</span>
          </div>

          <textarea
            readOnly
            rows={16}
            value={tailoredResult.coverLetterText}
            className="w-full p-5 text-xs font-sans bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none leading-relaxed text-slate-800"
          />
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-200">
        <button
          onClick={() => onBackToStep(4)}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Truth Check</span>
        </button>

        <button
          onClick={onReset}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors"
        >
          <Sparkles className="w-4 h-4" />
          <span>Start Another Tailoring Session</span>
        </button>
      </div>

    </div>
  );
}
