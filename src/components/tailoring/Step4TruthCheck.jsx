import React from 'react';
import { ShieldCheck, CheckCircle2, XCircle, HelpCircle, ArrowRight, ArrowLeft, Info, MessageSquare } from 'lucide-react';

export default function Step4TruthCheck({ analysis, truthAnswers, onChangeTruthAnswer, onNext, onBack }) {
  if (!analysis) return null;

  const missing = analysis.missingKeywords;

  // Calculate summary counts
  let confirmedCount = 0;
  let omittedCount = 0;
  let pendingCount = 0;

  missing.forEach((kw) => {
    const ans = truthAnswers[kw.name]?.answer;
    if (ans === 'yes' || ans === 'some') confirmedCount++;
    else if (ans === 'no') omittedCount++;
    else pendingCount++;
  });

  return (
    <div className="space-y-6">

      {/* Header Info Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Step 4 of 5
            </span>
            <span className="text-xs text-slate-400">Truth Check Verification</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mt-1">Verify Potentially Relevant Missing Skills</h2>
          <p className="text-xs text-slate-500">
            Tailora will <strong>never</strong> invent skills you haven't explicitly confirmed. Please answer below.
          </p>
        </div>

        {/* Status Counter */}
        <div className="flex items-center gap-2 text-xs font-bold shrink-0">
          <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200">
            {confirmedCount} Confirmed
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-red-50 text-red-800 border border-red-200">
            {omittedCount} Omitted
          </span>
        </div>
      </div>

      {/* Anti-Hallucination Guarantee Banner */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 text-white border border-emerald-800/80 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center font-bold shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="text-xs">
            <span className="font-bold text-emerald-400 uppercase tracking-wider block">Strict Anti-Hallucination Guardrail</span>
            <span className="text-slate-300">If you select "No", this skill will be strictly omitted from your tailored resume.</span>
          </div>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-5">
        {missing.map((kw, idx) => {
          const currentAns = truthAnswers[kw.name] || { answer: null, context: '' };

          return (
            <div
              key={kw.name}
              className={`bg-white rounded-2xl p-6 border transition-all ${currentAns.answer === 'yes'
                ? 'border-emerald-300 shadow-md ring-2 ring-emerald-500/10'
                : currentAns.answer === 'some'
                  ? 'border-blue-300 shadow-md ring-2 ring-blue-500/10'
                  : currentAns.answer === 'no'
                    ? 'border-slate-300 bg-slate-50/50'
                    : 'border-slate-200/90 shadow-xs'
                }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">

                {/* Question Info */}
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-400">Q{idx + 1} • {kw.category}</span>
                    <span className="px-2 py-0.5 rounded text-[11px] font-extrabold bg-blue-50 text-blue-700 border border-blue-100">
                      {kw.name}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">{kw.question}</h4>
                </div>

                {/* Answer Options Radio Group */}
                <div className="flex items-center gap-2 shrink-0">

                  {/* Yes Option */}
                  <button
                    type="button"
                    onClick={() => onChangeTruthAnswer(kw.name, 'yes', currentAns.context)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${currentAns.answer === 'yes'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Yes</span>
                  </button>

                  {/* Some Option */}
                  <button
                    type="button"
                    onClick={() => onChangeTruthAnswer(kw.name, 'some', currentAns.context)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${currentAns.answer === 'some'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>Some / Coursework</span>
                  </button>

                  {/* No Option */}
                  <button
                    type="button"
                    onClick={() => onChangeTruthAnswer(kw.name, 'no', currentAns.context)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${currentAns.answer === 'no'
                      ? 'bg-slate-800 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>No</span>
                  </button>

                </div>

              </div>

              {/* Optional Context Field if Yes or Some selected */}
              {(currentAns.answer === 'yes' || currentAns.answer === 'some') && (
                <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
                  <label className="block text-[11px] font-bold text-slate-600 flex items-center gap-1">
                    <MessageSquare className="w-3 h-3 text-blue-600" /> Optional Context or Project Detail (Recommended):
                  </label>
                  <input
                    type="text"
                    value={currentAns.context || ''}
                    onChange={(e) => onChangeTruthAnswer(kw.name, currentAns.answer, e.target.value)}
                    placeholder={`e.g. Built a ${kw.name} feature during senior capstone project or side project.`}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 font-medium"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between pt-4">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Analysis</span>
        </button>

        <button
          onClick={onNext}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-xs font-bold text-white electric-gradient-bg electric-gradient-hover shadow-lg shadow-blue-500/25 transition-all cursor-pointer"
        >
          <span>Generate Verified Tailored Results</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
