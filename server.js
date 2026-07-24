import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config({ path: '.env' });

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Helper to get GoogleGenAI client if API key exists
function getAiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.trim() === '' || apiKey === 'your_gemini_api_key_here') {
    return null;
  }
  return new GoogleGenAI({ apiKey });
}

// 1. Status Check Endpoint
app.get('/api/status', (req, res) => {
  const ai = getAiClient();
  res.json({
    configured: Boolean(ai),
    model: 'gemini-2.5-flash',
    provider: 'Google GenAI SDK (@google/genai)',
  });
});

// 2. Structured Analysis Endpoint
app.post('/api/analyze', async (req, res) => {
  try {
    const ai = getAiClient();
    if (!ai) {
      return res.status(400).json({
        error: 'GEMINI_API_KEY is not configured on the server.',
        isConfigured: false,
      });
    }

    const { resumeText = '', jobDescription = '', companyName = 'Target Company', roleTitle = 'Target Role' } = req.body;

    const analysisSchema = {
      type: Type.OBJECT,
      properties: {
        initialMatchScore: { type: Type.INTEGER },
        experienceAlignment: { type: Type.INTEGER },
        matchedSkills: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              category: { type: Type.STRING },
            },
            required: ['name', 'category'],
          },
        },
        missingKeywords: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              category: { type: Type.STRING },
              question: { type: Type.STRING },
            },
            required: ['name', 'category', 'question'],
          },
        },
        suggestions: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              category: { type: Type.STRING },
              description: { type: Type.STRING },
            },
            required: ['id', 'title', 'category', 'description'],
          },
        },
      },
      required: ['initialMatchScore', 'experienceAlignment', 'matchedSkills', 'missingKeywords', 'suggestions'],
    };

    const prompt = `You are Tailora AI, an expert ATS resume analyst. 
Analyze the provided user baseline resume against the target job posting for "${roleTitle}" at "${companyName}".

Target Job Description:
"""
${jobDescription}
"""

User Baseline Resume:
"""
${resumeText}
"""

Instructions:
1. Extract matched skills present in BOTH the resume and job posting.
2. Extract required skills/ATS keywords in the job description that are MISSING or NOT EXPLICITLY CONFIRMED in the user resume.
3. For each missing keyword, generate a polite Truth Check clarification question asking if the user has used or studied this skill in coursework, side projects, or prior roles.
4. Calculate an explainable initial match score (0 to 100) based strictly on evidence in the resume text.

Return your response strictly matching the specified JSON schema.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: analysisSchema,
        temperature: 0.2,
      },
    });

    const parsedData = JSON.parse(response.text);
    return res.json({
      success: true,
      data: parsedData,
    });
  } catch (error) {
    console.error('Gemini Analyze API Error:', error);
    return res.status(500).json({
      error: 'Failed to analyze resume with Gemini AI',
      details: error.message,
    });
  }
});

// 3. Tailored Resume & Visual Diff Endpoint
app.post('/api/tailor', async (req, res) => {
  try {
    const ai = getAiClient();
    if (!ai) {
      return res.status(400).json({
        error: 'GEMINI_API_KEY is not configured on the server.',
        isConfigured: false,
      });
    }

    const { resumeText = '', jobData = {}, initialAnalysis = {}, truthAnswers = {} } = req.body;

    // Filter confirmed vs rejected skills from truth check answers
    const confirmedSkills = [];
    const rejectedSkills = [];

    (initialAnalysis.missingKeywords || []).forEach((kw) => {
      const ans = truthAnswers[kw.name] || { answer: 'no', context: '' };
      if (ans.answer === 'yes' || ans.answer === 'some') {
        confirmedSkills.push({
          name: kw.name,
          context: ans.context || '',
          answerType: ans.answer,
        });
      } else {
        rejectedSkills.push(kw.name);
      }
    });

    const tailorSchema = {
      type: Type.OBJECT,
      properties: {
        finalScore: { type: Type.INTEGER },
        diffs: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              section: { type: Type.STRING },
              type: { type: Type.STRING },
              originalText: { type: Type.STRING },
              suggestedText: { type: Type.STRING },
              reason: { type: Type.STRING },
            },
            required: ['id', 'section', 'type', 'suggestedText', 'reason'],
          },
        },
        tailoredResumeText: { type: Type.STRING },
        coverLetterText: { type: Type.STRING },
      },
      required: ['finalScore', 'diffs', 'tailoredResumeText', 'coverLetterText'],
    };

    const prompt = `You are Tailora AI, an anti-hallucination resume tailoring engine.

CRITICAL ANTI-HALLUCINATION RULES:
1. You MUST ONLY use facts from the user's original baseline resume AND confirmed skills from the Truth Check responses.
2. DO NOT invent fake dates, job titles, companies, metrics, or technologies that the user answered "No" to or did not provide.
3. If the user answered "No" to a skill (${rejectedSkills.join(', ')}), strictly OMIT it from the tailored output and add an omitted item in the diff list explaining that it was omitted due to Truth Check anti-hallucination guardrails.
4. For confirmed skills (${confirmedSkills.map(c => `${c.name} (${c.context || c.answerType})`).join(', ')}), incorporate them into relevant experience or skills sections with clear rationale.

Target Application: ${jobData.role || 'Target Role'} at ${jobData.company || 'Target Company'}

User Baseline Resume:
"""
${resumeText}
"""

Confirmed Skills from User:
${JSON.stringify(confirmedSkills, null, 2)}

Rejected Skills from User (MUST OMIT):
${JSON.stringify(rejectedSkills, null, 2)}

Instructions:
1. Calculate the final boosted match score (0 to 100).
2. Generate structured diff items showing modified or added bullet points with clear "reason" explaining why each edit was made.
3. Provide the full tailored resume text formatted cleanly.
4. Generate a professional cover letter grounded ONLY in verified facts.

Return your response strictly matching the specified JSON schema.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: tailorSchema,
        temperature: 0.3,
      },
    });

    const parsedData = JSON.parse(response.text);
    return res.json({
      success: true,
      data: parsedData,
    });
  } catch (error) {
    console.error('Gemini Tailor API Error:', error);
    return res.status(500).json({
      error: 'Failed to generate tailored resume with Gemini AI',
      details: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`⚡ Tailora Gemini API Backend running on http://localhost:${PORT}`);
});
