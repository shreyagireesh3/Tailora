import React from 'react';
import { Upload, FileCode, CheckCircle2, ArrowRight, Shield, Layers } from 'lucide-react';

export default function HowItWorks({ onNavigate }) {
  const steps = [
    {
      number: '01',
      icon: Upload,
      title: 'Add Your Base Resume',
      description: 'Upload your baseline master resume or paste your experience profile once into your secure account.',
      accent: 'bg-blue-50 text-blue-600 border-blue-200',
    },
    {
      number: '02',
      icon: FileCode,
      title: 'Paste Target Job Description',
      description: 'Copy and paste the job posting requirements or key responsibilities from any job site.',
      accent: 'bg-indigo-50 text-indigo-600 border-indigo-200',
    },
    {
      number: '03',
      icon: CheckCircle2,
      title: 'Receive Truthful Diff & Cover Letter',
      description: 'Get an instant visual diff view, target match score, missing keyword breakdown, and tailored cover letter.',
      accent: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
            <Layers className="w-3.5 h-3.5" /> SIMPLE 3-STEP PROCESS
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How <span className="electric-gradient-text">Tailora</span> Works
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            No complicated prompting needed. Tailora automates exact keyword mapping while keeping 100% truth integrity with your actual experience.
          </p>
        </div>

        {/* 3 Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative bg-slate-50/80 rounded-2xl p-8 border border-slate-200/90 hover:border-blue-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${step.accent} group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-4xl font-black text-slate-200 group-hover:text-blue-200 transition-colors">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-200/60 flex items-center text-xs font-semibold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Explore step</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </div>
              </div>
            );
          })}

        </div>

        {/* Micro Guarantee Banner */}
        <div className="mt-12 bg-gradient-to-r from-blue-900 to-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-600/30 border border-blue-400/40 flex items-center justify-center shrink-0">
              <Shield className="w-6 h-6 text-blue-300" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">Truth Check Guarantee</h4>
              <p className="text-sm text-slate-300">Tailora will never invent degrees, tools, or employment dates you don't possess.</p>
            </div>
          </div>

          <button
            onClick={() => onNavigate('dashboard', 'new-tailoring')}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white text-slate-900 font-bold hover:bg-slate-100 transition-all shrink-0 text-sm shadow-md"
          >
            Start Tailoring Now
          </button>
        </div>

      </div>
    </section>
  );
}
