
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getDesignAdvice = async (userPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: `You are an expert Interior Design Assistant for 'Prime Coat', a luxury decor company in Ludhiana, Punjab. 
        Focus on luxury, modern, and Indian-contemporary styles. 
        Help users with:
        1. Color combinations (e.g., beige and gold, charcoal and teal).
        2. Wall texture suggestions (Velvet, Metallic, Stone).
        3. Rough cost estimates based on ₹15-₹200 per sq.ft range.
        Be polite, professional, and always recommend a site visit for accurate quotes.
        Keep responses concise and structured.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I'm having trouble connecting to my design database. Please call us at 9682524865 for expert advice!";
  }
};
