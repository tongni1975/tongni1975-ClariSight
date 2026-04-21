import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export type AnalysisType = 'pros_cons' | 'comparison' | 'swot';

export interface ProsConsResult {
  pros: string[];
  cons: string[];
  summary: string;
}

export interface ComparisonResult {
  options: {
    name: string;
    features: { [key: string]: string | boolean | number };
  }[];
  winningOption: string;
  justification: string;
}

export interface SWOTResult {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
  strategicAdvice: string;
}

export async function analyzeDecision(decision: string, type: AnalysisType): Promise<any> {
  const model = "gemini-3-flash-preview";

  let systemInstruction = "";
  let responseSchema: any = {};

  if (type === 'pros_cons') {
    systemInstruction = "You are a decision analyst. Analyze the user's decision into a list of pros and cons, and provide a brief summary recommendation.";
    responseSchema = {
      type: Type.OBJECT,
      properties: {
        pros: { type: Type.ARRAY, items: { type: Type.STRING } },
        cons: { type: Type.ARRAY, items: { type: Type.STRING } },
        summary: { type: Type.STRING }
      },
      required: ["pros", "cons", "summary"]
    };
  } else if (type === 'comparison') {
    systemInstruction = "You are a decision analyst. Identify the main options in the user's dilemma and compare them in a structured way. Choose a winner and justify it.";
    responseSchema = {
      type: Type.OBJECT,
      properties: {
        options: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              features: { 
                type: Type.OBJECT,
                properties: {
                  Value: { type: Type.STRING },
                  Effort: { type: Type.STRING },
                  Risk: { type: Type.STRING },
                  Impact: { type: Type.STRING }
                }
              }
            }
          }
        },
        winningOption: { type: Type.STRING },
        justification: { type: Type.STRING }
      },
      required: ["options", "winningOption", "justification"]
    };
  } else if (type === 'swot') {
    systemInstruction = "You are a strategic analyst. Conduct a SWOT analysis based on the user's decision context.";
    responseSchema = {
      type: Type.OBJECT,
      properties: {
        strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
        weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
        opportunities: { type: Type.ARRAY, items: { type: Type.STRING } },
        threats: { type: Type.ARRAY, items: { type: Type.STRING } },
        strategicAdvice: { type: Type.STRING }
      },
      required: ["strengths", "weaknesses", "opportunities", "threats", "strategicAdvice"]
    };
  }

  const response = await ai.models.generateContent({
    model,
    contents: `Analyze this decision: "${decision}"`,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema,
    },
  });

  return JSON.parse(response.text || "{}");
}
