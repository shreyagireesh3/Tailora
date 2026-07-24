import React, { useState, useEffect } from "react";
import {
  Sparkles,
  RefreshCw,
  Cpu,
  ShieldCheck,
  Rocket,
  ArrowRight,
  FileText,
  Briefcase,
  Target,
  TrendingUp,
  Brain,
  CheckCircle2
} from "lucide-react";

import StepProgress from "../tailoring/StepProgress";
import Step1BaseResume from "../tailoring/Step1BaseResume";
import Step2TargetJob from "../tailoring/Step2TargetJob";
import Step3Analysis from "../tailoring/Step3Analysis";
import Step4TruthCheck from "../tailoring/Step4TruthCheck";
import Step5TailoredResults from "../tailoring/Step5TailoredResults";

import {
  runResumeAnalysis,
  runResumeTailoring,
  checkAiServerStatus,
} from "../../services/aiService";

const INITIAL_RESUME_TEXT = `ALEX RIVERA
San Francisco, CA | alex.rivera@example.com

Experienced Frontend Engineer with 7+ years building React applications...`;

const INITIAL_JOB_DESCRIPTION = `Senior React Developer at Stripe.

Requirements:
React
TypeScript
REST APIs
Performance
Docker
GraphQL`;

export default function NewTailoringTab({ onSelectTab }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [maxReachedStep, setMaxReachedStep] = useState(1);

  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("");

  const [aiStatus, setAiStatus] = useState({
    configured: false,
    provider: "Checking...",
  });

  const [resumeData, setResumeData] = useState({
    mode: "upload",
    fileName: "Alex_Rivera_Master_Resume.pdf",
    fileSize: "1.24 MB",
    pastedText: INITIAL_RESUME_TEXT,
  });

  const [jobData, setJobData] = useState({
    mode: "text",
    company: "Stripe",
    role: "Senior React Developer",
    descriptionText: INITIAL_JOB_DESCRIPTION,
    urlInput: "",
  });

  const [analysis, setAnalysis] = useState(null);
  const [truthAnswers, setTruthAnswers] = useState({});
  const [tailoredResult, setTailoredResult] = useState(null);

  useEffect(() => {
    checkAiServerStatus().then(setAiStatus);
  }, []);

  const handleRunAnalysis = async () => {
    setIsLoading(true);

    setLoadingMessage(
      aiStatus.configured
        ? "Analyzing your resume with Tailora AI..."
        : "Running ATS Analysis..."
    );

    try {
      const result = await runResumeAnalysis(
        resumeData.pastedText,
        jobData.descriptionText,
        jobData.company,
        jobData.role
      );

      setAnalysis(result);

      setCurrentStep(3);

      setMaxReachedStep((p) => Math.max(p, 3));
    } finally {
      setIsLoading(false);
    }
  };

  const handleTruthAnswerChange = (
    keyword,
    answer,
    context = ""
  ) => {
    setTruthAnswers((prev) => ({
      ...prev,
      [keyword]: {
        answer,
        context,
      },
    }));
  };

  const handleGenerateTailoredResults = async () => {
    setIsLoading(true);

    setLoadingMessage(
      aiStatus.configured
        ? "Generating premium resume..."
        : "Generating results..."
    );

    try {
      const output = await runResumeTailoring(
        resumeData.pastedText,
        jobData,
        analysis,
        truthAnswers
      );

      setTailoredResult(output);

      setCurrentStep(5);

      setMaxReachedStep((p) => Math.max(p, 5));
    } finally {
      setIsLoading(false);
    }
  };

  const handleJumpToStep = (step) => {
    if (step <= maxReachedStep) setCurrentStep(step);
  };

  const handleReset = () => {
    setCurrentStep(1);
    setMaxReachedStep(1);
    setTruthAnswers({});
    setTailoredResult(null);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-16">

      {/* ================= HERO ================= */}

      <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-pink-400 via-rose-300 to-sky-300 p-10 shadow-2xl">

        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/20 blur-3xl" />

        <div className="absolute bottom-0 left-0 h-56 w-56 rounded-full bg-yellow-300/30 blur-3xl" />

        <div className="relative z-10 flex flex-col xl:flex-row justify-between gap-10">

          <div className="max-w-3xl">

            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-xl border border-white/30 px-4 py-2">

              <Sparkles className="w-4 h-4" />

              Tailora AI Workspace

            </div>

            <h1 className="mt-6 text-6xl font-black leading-tight text-white">

              Tailor your resume
              <br />

              in under a minute.

            </h1>

            <p className="mt-6 text-lg text-white/90 max-w-2xl">

              Upload your resume, paste the job description,
              verify every claim and generate a recruiter-ready,
              ATS optimized resume powered by Tailora AI.

            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <button
                onClick={() => setCurrentStep(1)}
                className="rounded-2xl bg-white px-7 py-4 font-bold text-slate-900 shadow-xl hover:scale-105 transition"
              >
                Start Now
              </button>

              <button
                onClick={() => onSelectTab("history")}
                className="rounded-2xl border border-white/30 bg-white/10 backdrop-blur-xl px-7 py-4 font-semibold text-white hover:bg-white/20 transition"
              >
                View History
              </button>

            </div>

          </div>

          <div className="w-full max-w-sm">

            <div className="rounded-3xl bg-white/20 backdrop-blur-2xl border border-white/30 p-7">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-white/80">
                    Tailora AI
                  </p>

                  <h2 className="text-5xl font-black text-white mt-2">

                    Ready

                  </h2>

                </div>

                <div className="h-16 w-16 rounded-2xl bg-white/20 flex items-center justify-center">

                  <Brain className="w-8 h-8 text-white" />

                </div>

              </div>

              <div className="mt-8 space-y-3">

                <div className="flex items-center gap-3">

                  <CheckCircle2 className="w-5 h-5 text-lime-300" />

                  <span className="text-white">
                    ATS Optimization
                  </span>

                </div>

                <div className="flex items-center gap-3">

                  <ShieldCheck className="w-5 h-5 text-lime-300" />

                  <span className="text-white">
                    Truth Verification
                  </span>

                </div>

                <div className="flex items-center gap-3">

                  <TrendingUp className="w-5 h-5 text-lime-300" />

                  <span className="text-white">
                    Match Score Analysis
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
      {/* ================= AI STATUS ================= */}

      <div className="grid xl:grid-cols-3 gap-6">

        <div className="xl:col-span-2 rounded-3xl bg-white border border-slate-100 shadow-xl p-6">

          <div className="flex flex-wrap items-center justify-between gap-5">

            <div>

              <p className="text-sm font-semibold text-pink-500">
                Tailora Workflow
              </p>

              <h2 className="mt-2 text-3xl font-black text-slate-800">
                Resume Tailoring Pipeline
              </h2>

              <p className="mt-2 text-slate-500">
                Complete each step to generate a verified ATS-friendly resume.
              </p>

            </div>

            {aiStatus.configured ? (

              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">

                <div className="flex items-center gap-3">

                  <Sparkles className="w-5 h-5 text-emerald-600 animate-pulse" />

                  <div>

                    <p className="font-bold text-emerald-700">
                      Gemini AI Connected
                    </p>

                    <p className="text-sm text-emerald-600">
                      Live intelligent tailoring enabled
                    </p>

                  </div>

                </div>

              </div>

            ) : (

              <div className="rounded-2xl bg-amber-50 border border-amber-200 px-5 py-4">

                <div className="flex items-center gap-3">

                  <Cpu className="w-5 h-5 text-amber-600" />

                  <div>

                    <p className="font-bold text-amber-700">
                      Demo Mode
                    </p>

                    <p className="text-sm text-amber-600">
                      Configure Gemini API anytime
                    </p>

                  </div>

                </div>

              </div>

            )}

          </div>

          <div className="mt-8">

            <StepProgress
              currentStep={currentStep}
              maxReachedStep={maxReachedStep}
              onStepClick={handleJumpToStep}
            />

          </div>

        </div>

        {/* RIGHT PANEL */}

        <div className="rounded-3xl bg-gradient-to-br from-sky-50 via-white to-pink-50 border border-slate-100 shadow-xl p-6">

          <div className="h-14 w-14 rounded-2xl bg-gradient-to-r from-pink-500 to-sky-500 flex items-center justify-center text-white shadow-lg">

            <Rocket className="w-7 h-7" />

          </div>

          <h3 className="mt-5 text-2xl font-black text-slate-800">
            Tailora Tips
          </h3>

          <div className="mt-5 space-y-4">

            <div className="flex gap-3">

              <Target className="w-5 h-5 text-pink-500 mt-0.5" />

              <p className="text-sm text-slate-600">
                Upload your master resume instead of an old tailored version.
              </p>

            </div>

            <div className="flex gap-3">

              <Briefcase className="w-5 h-5 text-sky-500 mt-0.5" />

              <p className="text-sm text-slate-600">
                Paste the complete job description for better keyword matching.
              </p>

            </div>

            <div className="flex gap-3">

              <ShieldCheck className="w-5 h-5 text-lime-500 mt-0.5" />

              <p className="text-sm text-slate-600">
                Only approve achievements that are factually correct.
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* ================= LOADING ================= */}

      {isLoading && (

        <div className="rounded-[32px] overflow-hidden bg-gradient-to-br from-pink-400 via-rose-300 to-sky-300 shadow-2xl">

          <div className="bg-white/15 backdrop-blur-xl px-10 py-20 text-center">

            <div className="mx-auto h-20 w-20 rounded-3xl bg-white flex items-center justify-center shadow-xl">

              <RefreshCw className="w-10 h-10 animate-spin text-pink-500" />

            </div>

            <h2 className="mt-8 text-4xl font-black text-white">
              Tailora AI is Working...
            </h2>

            <p className="mt-4 text-white/90 max-w-xl mx-auto leading-7">
              {loadingMessage}
            </p>

            <div className="mt-10 h-4 rounded-full bg-white/20 overflow-hidden max-w-xl mx-auto">

              <div className="h-full w-2/3 rounded-full bg-white animate-pulse" />

            </div>

            <div className="mt-8 flex justify-center gap-8 text-white text-sm">

              <span>✓ ATS Analysis</span>

              <span>✓ Truth Check</span>

              <span>✓ Resume Rewrite</span>

            </div>

          </div>

        </div>

      )}

      {/* ================= STEPS ================= */}

      {!isLoading && currentStep === 1 && (
        <Step1BaseResume
          resumeData={resumeData}
          onChangeResumeData={setResumeData}
          onNext={() => {
            setCurrentStep(2);
            setMaxReachedStep((p) => Math.max(p, 2));
          }}
        />
      )}

      {!isLoading && currentStep === 2 && (
        <Step2TargetJob
          jobData={jobData}
          onChangeJobData={setJobData}
          onNext={handleRunAnalysis}
          onBack={() => setCurrentStep(1)}
        />
      )}
      {!isLoading && currentStep === 3 && (
        <Step3Analysis
          analysis={analysis}
          jobData={jobData}
          onNext={() => {
            setCurrentStep(4);
            setMaxReachedStep((p) => Math.max(p, 4));
          }}
          onBack={() => setCurrentStep(2)}
        />
      )}

      {!isLoading && currentStep === 4 && (
        <Step4TruthCheck
          analysis={analysis}
          truthAnswers={truthAnswers}
          onChangeTruthAnswer={handleTruthAnswerChange}
          onNext={handleGenerateTailoredResults}
          onBack={() => setCurrentStep(3)}
        />
      )}

      {!isLoading && currentStep === 5 && (
        <div className="space-y-8">

          {/* Success Banner */}

          <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-lime-400 via-emerald-400 to-sky-400 shadow-2xl">

            <div className="absolute -top-16 -right-10 h-64 w-64 rounded-full bg-white/20 blur-3xl" />

            <div className="relative z-10 px-10 py-10 flex flex-col lg:flex-row justify-between gap-8">

              <div>

                <div className="inline-flex items-center gap-2 rounded-full bg-white/20 border border-white/30 px-4 py-2 backdrop-blur-xl">

                  <CheckCircle2 className="w-4 h-4" />

                  Resume Generated

                </div>

                <h2 className="mt-6 text-5xl font-black text-white">

                  Your tailored resume
                  <br />
                  is ready.

                </h2>

                <p className="mt-5 max-w-2xl text-white/90 leading-7">

                  Tailora successfully analyzed your resume,
                  verified every claim and produced an ATS
                  optimized version together with recruiter-ready
                  suggestions.

                </p>

              </div>

              <button
                onClick={handleReset}
                className="self-start rounded-2xl bg-white px-7 py-4 font-bold text-slate-900 shadow-xl hover:scale-105 transition"
              >
                Tailor Another Resume
              </button>

            </div>

          </div>

          <Step5TailoredResults
            tailoredResult={tailoredResult}
            jobData={jobData}
            onReset={handleReset}
            onBackToStep={(step) => setCurrentStep(step)}
          />

        </div>
      )}

    </div>
  );
}