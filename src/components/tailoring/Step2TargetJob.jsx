import React, { useState } from 'react';
import {
  FileText,
  Link2,
  Building2,
  Briefcase,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { SAMPLE_REMOTES_AND_ROLES } from '../../data/sampleData';

export default function Step2TargetJob({ jobData, onChangeJobData, onNext, onBack }) {
  const [activeTab, setActiveTab] = useState(jobData.mode || 'text');

  const wordCount = (jobData.descriptionText || '').trim().split(/\s+/).filter(Boolean).length;
  const isValid = jobData.company.trim() && jobData.role.trim() && (activeTab === 'text' ? jobData.descriptionText.trim().length > 30 : jobData.urlInput.trim().length > 5);

  const handleSelectPreset = (preset) => {
    onChangeJobData({
      ...jobData,
      company: preset.company,
      role: preset.role,
      descriptionText: `Role: ${preset.role} at ${preset.company} (${preset.location}). Salary: ${preset.salary}.\n\nResponsibilities & Key Requirements:\n• Strong proficiency in React 18, TypeScript, and modern CSS design systems.\n• Experience with state management (React Query/Redux), performance optimization, Web Vitals, and REST APIs.\n• Familiarity with Docker containerization, CI/CD pipelines, and GraphQL is highly preferred.`,
    });
  };

  return (
    <div className="space-y-6">

      {/* Header Info */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-100 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Step 2 of 5
            </span>
            <span className="text-xs text-slate-400">Target Job Description</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mt-1">Specify Target Job & Role</h2>
          <p className="text-xs text-slate-500">Provide the job posting text so Tailora can analyze skill gaps and keyword alignment.</p>
        </div>

        {/* Presets Chips */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[11px] font-bold text-slate-400">Quick fill:</span>
          {SAMPLE_REMOTES_AND_ROLES.map((p) => (
            <button
              key={p.id}
              onClick={() => handleSelectPreset(p)}
              className="px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 transition-colors"
            >
              {p.logo} {p.company}
            </button>
          ))}
        </div>
      </div>

      {/* Input Mode Selector Tabs */}
      <div className="flex items-center gap-3 border-b border-slate-200 pb-2">
        <button
          onClick={() => {
            setActiveTab('text');
            onChangeJobData({ ...jobData, mode: 'text' });
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${activeTab === 'text'
            ? 'bg-blue-600 text-white shadow-md'
            : 'text-slate-600 hover:bg-slate-100'
            }`}
        >
          <FileText className="w-4 h-4" />
          <span>Paste Job Description Text</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('url');
            onChangeJobData({ ...jobData, mode: 'url' });
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${activeTab === 'url'
            ? 'bg-blue-600 text-white shadow-md'
            : 'text-slate-600 hover:bg-slate-100'
            }`}
        >
          <Link2 className="w-4 h-4" />
          <span>Paste Job Listing URL</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-200 ml-1">
            Phase 3
          </span>
        </button>
      </div>

      {/* Form Details */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">

        {/* Company & Role Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-blue-600" /> Target Company Name
            </label>
            <input
              type="text"
              value={jobData.company}
              onChange={(e) => onChangeJobData({ ...jobData, company: e.target.value })}
              className="w-full px-4 py-3 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 font-semibold"
              placeholder="e.g. Stripe, Airbnb, Linear, Vercel"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-blue-600" /> Target Role Title
            </label>
            <input
              type="text"
              value={jobData.role}
              onChange={(e) => onChangeJobData({ ...jobData, role: e.target.value })}
              className="w-full px-4 py-3 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 font-semibold"
              placeholder="e.g. Senior React Developer, Frontend Engineer"
            />
          </div>
        </div>

        {/* Text Mode Input */}
        {activeTab === 'text' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span>Job Description Requirements & Responsibilities</span>
              <span className="text-slate-400 font-normal">{wordCount} words</span>
            </div>
            <textarea
              rows={9}
              value={jobData.descriptionText}
              onChange={(e) => onChangeJobData({ ...jobData, descriptionText: e.target.value })}
              className="w-full p-4 text-xs font-sans bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 leading-relaxed"
              placeholder="Paste job posting description, key responsibilities, required skills, and qualifications here..."
            />
          </div>
        )}

        {/* URL Mode Input (Clearly marked Phase 3) */}
        {activeTab === 'url' && (
          <div className="space-y-4">

            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-amber-900 text-xs">
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong className="font-bold">Phase 3 Feature Notice: Live URL Web Scraper</strong>
                <p className="mt-0.5 text-amber-800">
                  Automatic URL scraping and JS rendering will be integrated in Phase 3. For current Phase 2 analysis, please paste the job description text or use the quick fill options above.
                </p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Job Posting URL Link</label>
              <input
                type="url"
                value={jobData.urlInput}
                onChange={(e) => onChangeJobData({ ...jobData, urlInput: e.target.value })}
                className="w-full px-4 py-3 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 font-mono"
                placeholder="https://linkedin.com/jobs/view/123456789 or https://stripe.jobs/..."
              />
            </div>

          </div>
        )}

      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between pt-4">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Base Resume</span>
        </button>

        <button
          onClick={onNext}
          disabled={!isValid}
          className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-xs font-bold text-white transition-all ${isValid
            ? 'electric-gradient-bg electric-gradient-hover shadow-lg shadow-blue-500/25 cursor-pointer'
            : 'bg-slate-300 cursor-not-allowed opacity-60'
            }`}
        >
          <span>Run Match Analysis</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
