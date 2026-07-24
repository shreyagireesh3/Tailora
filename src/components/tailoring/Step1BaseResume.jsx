import React, { useState } from 'react';
import { Upload, FileText, CheckCircle2, Trash2, ArrowRight, ShieldCheck, RefreshCw, FileCode } from 'lucide-react';

const SAMPLE_RESUME_TEXT = `ALEX RIVERA
San Francisco, CA | alex.rivera@example.com | (555) 019-2834

PROFESSIONAL SUMMARY
Experienced Senior Frontend Engineer with 7+ years of expertise in building responsive, high-performance web applications using React, TypeScript, and modern CSS design systems. Proven track record of improving web performance scores by 35% and leading cross-functional frontend initiatives.

WORK EXPERIENCE
Senior Frontend Engineer | TechCorp Inc. | 2023 – Present
• Engineered 20+ responsive UI components using React 18 & TypeScript, boosting Lighthouse performance score by 35%.
• Architected scalable state management and client-side data caching strategies across 4 core engineering teams.
• Reduced page load latency by 400ms using modern build tools and code-splitting techniques.

Software Developer | CloudScale Solutions | 2020 – 2023
• Built scalable client dashboards using React, JavaScript, and Tailwind CSS design systems.
• Reduced initial bundle size by 28% through asset optimization and lazy loading.
• Collaborated with backend developers to integrate REST APIs and state hydration.

EDUCATION & SKILLS
B.S. in Computer Science | UC Berkeley
Skills: React, TypeScript, JavaScript, Tailwind CSS, HTML5, CSS3, State Management, Git, REST APIs`;

export default function Step1BaseResume({ resumeData, onChangeResumeData, onNext }) {
  const [activeTab, setActiveTab] = useState(resumeData.mode || 'upload');

  const wordCount = (resumeData.pastedText || '').trim().split(/\s+/).filter(Boolean).length;
  const charCount = (resumeData.pastedText || '').length;

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      onChangeResumeData({
        ...resumeData,
        mode: 'upload',
        fileName: file.name,
        fileSize: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
      });
    }
  };

  const handleRemoveFile = () => {
    onChangeResumeData({
      ...resumeData,
      fileName: null,
      fileSize: null,
    });
  };

  const handleLoadSample = () => {
    onChangeResumeData({
      ...resumeData,
      mode: 'text',
      pastedText: SAMPLE_RESUME_TEXT,
      fileName: 'Alex_Rivera_Master_Resume_2026.pdf',
    });
    setActiveTab('text');
  };

  const isValid = (activeTab === 'upload' && resumeData.fileName) || (activeTab === 'text' && resumeData.pastedText.trim().length > 30);

  return (
    <div className="space-y-6">

      {/* Header Info */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-100 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Step 1 of 5
            </span>
            <span className="text-xs text-slate-400">Base Resume Input</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mt-1">Provide Your Baseline Resume</h2>
          <p className="text-xs text-slate-500">Tailora uses your master resume as the sole source of truth to prevent fake claims.</p>
        </div>

        <button
          onClick={handleLoadSample}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors shrink-0"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Load Sample Resume</span>
        </button>
      </div>

      {/* Input Mode Selector Tabs */}
      <div className="flex items-center gap-3 border-b border-slate-200 pb-2">
        <button
          onClick={() => {
            setActiveTab('upload');
            onChangeResumeData({ ...resumeData, mode: 'upload' });
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${activeTab === 'upload'
            ? 'bg-blue-600 text-white shadow-md'
            : 'text-slate-600 hover:bg-slate-100'
            }`}
        >
          <Upload className="w-4 h-4" />
          <span>Upload Resume File (PDF / DOCX)</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('text');
            onChangeResumeData({ ...resumeData, mode: 'text' });
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${activeTab === 'text'
            ? 'bg-blue-600 text-white shadow-md'
            : 'text-slate-600 hover:bg-slate-100'
            }`}
        >
          <FileText className="w-4 h-4" />
          <span>Paste Resume Text Manually</span>
        </button>
      </div>

      {/* Upload File Mode Box */}
      {activeTab === 'upload' && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
          {resumeData.fileName ? (
            /* Uploaded File Display Card */
            <div className="p-5 rounded-2xl border-2 border-blue-600 bg-blue-50/40 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl electric-gradient-bg text-white font-extrabold flex items-center justify-center text-sm shadow-md">
                  PDF
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    {resumeData.fileName}
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                      Ready
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {resumeData.fileSize || '1.24 MB'} • Verified Baseline Profile
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <label className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 cursor-pointer shadow-xs">
                  Replace File
                  <input type="file" accept=".pdf,.docx,.doc,.txt" onChange={handleFileUpload} className="hidden" />
                </label>
                <button
                  onClick={handleRemoveFile}
                  className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                  title="Remove file"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            /* Drag and Drop Zone */
            <label className="border-2 border-dashed border-slate-300 hover:border-blue-500 bg-slate-50/70 hover:bg-blue-50/30 rounded-2xl p-10 flex flex-col items-center justify-center text-center cursor-pointer transition-all group">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-xs">
                <Upload className="w-7 h-7" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">Click or drag & drop resume file here</h3>
              <p className="text-xs text-slate-500 mb-4 max-w-sm">Supports PDF, DOCX, and TXT files up to 10MB.</p>
              <span className="px-4 py-2 rounded-xl text-xs font-bold text-white electric-gradient-bg shadow-sm">
                Browse File
              </span>
              <input type="file" accept=".pdf,.docx,.doc,.txt" onChange={handleFileUpload} className="hidden" />
            </label>
          )}

          {/* Backup Manual Text Area */}
          <div className="pt-4 border-t border-slate-100 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
              <span className="flex items-center gap-1.5">
                <FileCode className="w-4 h-4 text-blue-600" /> Resume Content Buffer
              </span>
              <span className="text-slate-400 font-normal">{wordCount} words | {charCount} characters</span>
            </div>
            <textarea
              rows={4}
              value={resumeData.pastedText}
              onChange={(e) => onChangeResumeData({ ...resumeData, pastedText: e.target.value })}
              className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 font-mono text-slate-700 leading-relaxed"
              placeholder="Resume text buffer (pre-populated or edit as needed)..."
            />
          </div>
        </div>
      )}

      {/* Manual Text Mode Box */}
      {activeTab === 'text' && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Paste Resume Plain Text</label>
            <span className="text-xs text-slate-500">{wordCount} words | {charCount} characters</span>
          </div>

          <textarea
            rows={12}
            value={resumeData.pastedText}
            onChange={(e) => onChangeResumeData({ ...resumeData, mode: 'text', pastedText: e.target.value })}
            className="w-full p-4 text-xs font-mono bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 leading-relaxed"
            placeholder="Paste your full master resume content here (Work experience, skills, education, projects)..."
          />
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between pt-4">
        <span className="text-xs text-slate-500 font-medium">
          {isValid ? '✓ Resume provided' : 'Please upload a file or paste resume text to continue.'}
        </span>

        <button
          onClick={onNext}
          disabled={!isValid}
          className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-xs font-bold text-white transition-all ${isValid
            ? 'electric-gradient-bg electric-gradient-hover shadow-lg shadow-blue-500/25 cursor-pointer'
            : 'bg-slate-300 cursor-not-allowed opacity-60'
            }`}
        >
          <span>Continue to Target Job</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
