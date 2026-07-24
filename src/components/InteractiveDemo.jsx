import React, { useState } from 'react';
import { SAMPLE_REMOTES_AND_ROLES } from '../data/sampleData';
import { Sparkles, ArrowRight, CheckCircle2, AlertCircle, FileText, Zap } from 'lucide-react';

export default function InteractiveDemo({ onNavigate }) {
  const [selectedRole, setSelectedRole] = useState(SAMPLE_REMOTES_AND_ROLES[0]);

  return (
    <section id="live-demo" className="py-20 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
            <Zap className="w-3.5 h-3.5" /> INTERACTIVE LANDING PREVIEW
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            See Tailora in <span className="electric-gradient-text">Action</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Select a target job below to see how Tailora detects keyword gaps and transforms resume bullet points.
          </p>
        </div>

        {/* Interactive Selector Card */}
        <div className="bg-slate-50 rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-xl max-w-5xl mx-auto">

          {/* Target Role Options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {SAMPLE_REMOTES_AND_ROLES.map((item) => {
              const isSelected = item.id === selectedRole.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedRole(item)}
                  className={`p-4 rounded-xl border text-left transition-all ${isSelected
                      ? 'bg-white border-blue-600 shadow-md ring-2 ring-blue-600/20'
                      : 'bg-white/80 border-slate-200 hover:bg-white hover:border-slate-300'
                    }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{item.logo}</span>
                    <div>
                      <div className="text-sm font-bold text-slate-900">{item.company}</div>
                      <div className="text-xs text-slate-500">{item.role}</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100">
                    <span className="text-slate-500">Initial Match: <strong className="text-slate-700">{item.initialScore}%</strong></span>
                    <span className="text-emerald-600 font-bold">Optimized: {item.optimizedScore}%</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detailed Demo Display Box */}
          <div className="bg-white rounded-xl p-6 border border-slate-200/80 shadow-sm space-y-6">

            {/* Header Info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{selectedRole.logo}</span>
                  <h3 className="text-xl font-bold text-slate-900">{selectedRole.role}</h3>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                    {selectedRole.company}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">{selectedRole.location} • {selectedRole.salary}</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-center px-3 py-1.5 bg-slate-100 rounded-lg">
                  <div className="text-[10px] text-slate-500 font-medium uppercase">Base Match</div>
                  <div className="text-base font-bold text-slate-700">{selectedRole.initialScore}%</div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400" />
                <div className="text-center px-4 py-1.5 electric-gradient-bg text-white rounded-lg shadow-sm">
                  <div className="text-[10px] text-blue-100 font-medium uppercase">Tailored Fit</div>
                  <div className="text-base font-extrabold">{selectedRole.optimizedScore}%</div>
                </div>
              </div>
            </div>

            {/* Keyword Analysis Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Matched Keywords */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Key Required Qualifications Matched
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedRole.keyMatches.map((skill) => (
                    <span key={skill} className="px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                      ✓ {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Identified Gap */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 text-amber-500" /> Identified Gap Addressed
                </div>
                <div className="p-2.5 rounded-lg text-xs font-medium bg-amber-50 text-amber-900 border border-amber-200/80">
                  Target requirement missing in base resume: <strong>{selectedRole.missingGap}</strong>. Tailora re-phrased existing project metrics to highlight matching experience.
                </div>
              </div>

            </div>

            {/* Live Sample Bullet Point Diffs */}
            <div className="space-y-3 pt-2 border-t border-slate-100">
              <div className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-600" /> Live Resume Bullet Point Transformation
              </div>

              {selectedRole.sampleDiffs.map((diff, idx) => (
                <div key={idx} className="space-y-2">
                  {diff.original && (
                    <div className="p-3 bg-red-50/70 border border-red-200 rounded-lg text-xs font-mono text-red-800 line-through">
                      - {diff.original}
                    </div>
                  )}
                  <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-lg text-xs font-sans text-emerald-950 font-medium">
                    <span className="font-bold text-emerald-700 mr-1">+ Tailored:</span>
                    {diff.suggested}
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Call to Action */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100">
              <span className="text-xs text-slate-500">Ready to tailor your resume for {selectedRole.company}?</span>
              <button
                onClick={() => onNavigate('dashboard', 'new-tailoring')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white electric-gradient-bg electric-gradient-hover shadow-md hover:shadow-lg transition-all"
              >
                <span>Launch New Tailoring Session</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
