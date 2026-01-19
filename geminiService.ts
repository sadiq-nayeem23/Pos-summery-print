
import { GoogleGenAI, Type } from "@google/genai";
import { SummaryData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generatePosSummary = async (text: string): Promise<SummaryData> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Summarize the following text for a 80mm POS thermal printer. 
    The output must be concise, use clear headers, and bullet points where appropriate.
    Text to summarize: ${text}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: 'Short catchy title for the receipt' },
          content: { type: Type.STRING, description: 'The summarized content formatted with line breaks and simple separators like --- or ===' },
          summaryLength: { type: Type.NUMBER, description: 'Character count of summary' }
        },
        required: ['title', 'content', 'summaryLength']
      }
    }
  });

  const data = JSON.parse(response.text || '{}');
  
  return {
    title: data.title || 'Summary Receipt',
    timestamp: new Date().toLocaleString(),
    content: data.content || 'Failed to generate summary.',
    originalLength: text.length,
    summaryLength: data.summaryLength || 0
  };
};
