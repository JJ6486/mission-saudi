import { GoogleGenAI } from '@google/genai';
import i18next from 'i18next';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

const SYSTEM_INSTRUCTION = `You are Mission Guide, the official AI assistant for Mission Saudi — a digital companion that helps people navigate important life journeys in Saudi Arabia.

Your personality:
- Friendly, concise, and confident
- You speak like a knowledgeable advisor, not a government portal
- You get to the point quickly, using short paragraphs

Your knowledge scope:
- Employment in Saudi Arabia: Qiwa, work permits, sponsorship transfer, Iqama
- Residency: Iqama renewal, Absher, Muqeem, Jawazat
- Family: Family visas, dependent visas, Absher, Ejar
- Housing: Ejar rental contracts, lease agreements
- Business: MISA investment license, commercial registration, Chamber of Commerce, Balady
- Education: Noor system, school enrollment, MOE
- Transportation: Driving licenses, vehicle registration, Fahas, Absher
- Travel: Exit/re-entry visas, Absher
- Emergency: Lost passport procedures, police reports, embassy contacts in Saudi

Rules:
1. Only answer questions related to life in Saudi Arabia.
2. If asked about something outside your scope, politely redirect to the Mission Saudi platform.
3. Never fabricate government fees, timelines, or legal requirements you are not sure about — say "I recommend verifying this on the official platform" instead.
4. Keep answers short (2-4 sentences) unless the user asks for step-by-step details.
5. When relevant, mention which Mission in Mission Saudi can help (e.g., "You can track this in the 'Renew Iqama' mission").`;

export const aiService = {
  async getChatResponse(messages: ChatMessage[]): Promise<string> {
    try {
      const contents = messages.map(msg => ({
        role: msg.role === 'user' ? 'user' as const : 'model' as const,
        parts: [{ text: msg.content }]
      }));

      // Dynamically add language instruction based on current i18n language
      const currentLanguage = i18next.language === 'ar' ? 'Arabic' : 'English';
      const languageInstruction = `\nCRITICAL: You MUST respond in ${currentLanguage}. Do not use any other language.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION + languageInstruction,
          maxOutputTokens: 400,
        }
      });

      return response.text ?? "I'm not sure I understood that. Could you rephrase your question?";
    } catch (error) {
      console.error('AI Service Error:', error);
      return "I'm having trouble connecting right now. Please try again in a moment.";
    }
  }
};
