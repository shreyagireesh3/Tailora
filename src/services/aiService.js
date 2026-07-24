import { analyzeResumeAndJob as fallbackAnalyze, generateTailoredOutput as fallbackTailor } from '../utils/tailoringEngine';

/**
 * Checks if the backend server has GEMINI_API_KEY configured.
 */
export async function checkAiServerStatus() {
  try {
    const res = await fetch('/api/status');
    if (!res.ok) return { configured: false, provider: 'Demo Fallback' };
    const data = await res.json();
    return data;
  } catch (err) {
    console.warn('Backend API server offline or unreachable. Falling back to client-side engine.');
    return { configured: false, provider: 'Demo Fallback' };
  }
}

/**
 * Runs multi-stage analysis: attempts Gemini API first, falls back to deterministic engine if unconfigured.
 */
export async function runResumeAnalysis(resumeText, jobDescription, companyName, roleTitle) {
  try {
    const status = await checkAiServerStatus();

    if (status.configured) {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText, jobDescription, companyName, roleTitle }),
      });

      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          return {
            ...json.data,
            isDemoMode: false,
            providerName: 'Google Gemini 2.5 Flash',
          };
        }
      }
    }
  } catch (err) {
    console.error('Gemini API analysis failed, using fallback engine:', err);
  }

  // Graceful Fallback
  const fallback = fallbackAnalyze(resumeText, jobDescription, companyName, roleTitle);
  return {
    ...fallback,
    isDemoMode: true,
    providerName: 'Tailora Client Engine (Fallback)',
  };
}

/**
 * Generates tailored results and visual diff: attempts Gemini API first, falls back to client engine.
 */
export async function runResumeTailoring(resumeText, jobData, initialAnalysis, truthAnswers) {
  try {
    const status = await checkAiServerStatus();

    if (status.configured && !initialAnalysis.isDemoMode) {
      const res = await fetch('/api/tailor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText, jobData, initialAnalysis, truthAnswers }),
      });

      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          return {
            ...json.data,
            isDemoMode: false,
            providerName: 'Google Gemini 2.5 Flash',
          };
        }
      }
    }
  } catch (err) {
    console.error('Gemini API tailoring failed, using fallback engine:', err);
  }

  // Graceful Fallback
  const fallback = fallbackTailor(resumeText, jobData, initialAnalysis, truthAnswers);
  return {
    ...fallback,
    isDemoMode: true,
    providerName: 'Tailora Client Engine (Fallback)',
  };
}
