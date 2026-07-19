import { GoogleGenAI, Type } from '@google/genai';
import type { AIRecommendationResponse } from '../types';
import i18next from 'i18next';

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

// The available mission IDs in the system to validate against
const AVAILABLE_MISSION_IDS = [
  'start-new-job',
  'renew-iqama',
  'buy-vehicle',
  'buy-investment-property',
  'bring-family',
  'start-business',
  'enroll-school',
  'exit-reentry-visa',
  'report-lost-passport'
];

const PROMPT_TEMPLATE = `
You are the Mission Saudi Intelligence Engine. You act as an expert Saudi life-event advisor.
Your goal is to analyze the user's life event description and recommend the most relevant missions from the existing Mission Library.

Available Mission IDs:
- start-new-job: Starting a new job, transferring sponsorship, signing contracts.
- renew-iqama: Renewing a residency permit.
- buy-vehicle: Buying and registering a car, transferring ownership.
- buy-investment-property: Buying housing and signing property contracts for investment purpose.
- bring-family: Applying for family visas for spouse/children.
- start-business: Establishing a company, commercial registration.
- enroll-school: Enrolling children in school.
- exit-reentry-visa: Applying for exit/re-entry visas for travel.
- report-lost-passport: Emergency procedures for lost/stolen passports.

Rules:
1. Never invent government procedures.
2. Never fabricate documents, timelines, checklists, or fees.
3. Only recommend missions that exactly match the provided Available Mission IDs.
4. IMPORTANT: If the user's intent is understood but no corresponding mission exists in the Available Mission IDs, set missionAvailability to 'Unavailable' and primaryMission to null. Do NOT force an unrelated mission.
5. Return JSON ONLY. Never return markdown, text, or explanations outside the JSON.
6. ALL generated text (summary, lifeEvent, category, reasoning, notes) MUST be in the requested language ({LANGUAGE}).

Analyze the user input and provide the following:
- summary: A brief explanation of your understanding of their request (e.g., "We understood your request, but Mission Saudi currently focuses on...").
- primaryMission: The single most relevant Available Mission ID, or null if none exist.
- recommendedMissions: An array of Available Mission IDs (including the primary one) that are relevant to the user's situation. Can be empty.
- lifeEvent: The detected core life event or goal (e.g., "Invest in the Saudi stock market").
- category: The detected category (e.g., "Investment & Finance").
- confidence: A number between 0 and 1 indicating your confidence in understanding their intent.
- missionAvailability: 'Available' if there is a matching mission, or 'Unavailable' if there is no dedicated mission currently available.
- reasoning: An array of strings explaining why these missions were selected or why none are available.
- personalization: An object containing a "priority" (e.g., "High", "Medium", "Low") and "notes" (an array of strings providing personalized advice).

User Input: "{INPUT}"
`;

export const aiMissionService = {
  async getMissionRecommendations(input: string): Promise<AIRecommendationResponse> {
    try {
      const currentLanguage = i18next.language === 'ar' ? 'Arabic' : 'English';
      const prompt = PROMPT_TEMPLATE.replace('{INPUT}', input).replace('{LANGUAGE}', currentLanguage);
      
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: { type: Type.STRING },
              primaryMission: { type: Type.STRING, nullable: true },
              recommendedMissions: { 
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              lifeEvent: { type: Type.STRING },
              category: { type: Type.STRING },
              confidence: { type: Type.NUMBER },
              missionAvailability: { type: Type.STRING },
              reasoning: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              personalization: {
                type: Type.OBJECT,
                properties: {
                  priority: { type: Type.STRING },
                  notes: { 
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  }
                },
                required: ['priority', 'notes']
              }
            },
            required: [
              'summary', 
              'recommendedMissions', 
              'lifeEvent', 
              'category',
              'confidence', 
              'missionAvailability',
              'reasoning', 
              'personalization'
            ]
          }
        }
      });

      const text = response.text;
      if (!text) {
        throw new Error("No text returned from Gemini");
      }

      const result = JSON.parse(text) as AIRecommendationResponse;

      // Validate mission IDs
      if (result.primaryMission && !AVAILABLE_MISSION_IDS.includes(result.primaryMission)) {
        result.primaryMission = null;
      }
      
      result.recommendedMissions = result.recommendedMissions.filter(id => AVAILABLE_MISSION_IDS.includes(id));

      if (result.primaryMission && result.recommendedMissions.length === 0) {
        result.recommendedMissions = [result.primaryMission];
      }

      return result;

    } catch (error) {
      console.error("AI Mission Service Error:", error);
      // Fallback
      return {
        summary: "We couldn't fully understand your situation.",
        primaryMission: "start-new-job",
        recommendedMissions: ["start-new-job", "renew-iqama"],
        lifeEvent: "Unknown",
        category: "Unknown",
        confidence: 0,
        missionAvailability: 'Available',
        reasoning: ["Fallback due to error."],
        personalization: {
          priority: "Normal",
          notes: ["Browse similar missions instead."]
        }
      };
    }
  }
};
