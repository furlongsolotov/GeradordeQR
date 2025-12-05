import { GoogleGenAI, Type, Schema } from "@google/genai";
import { QRType, AIResponseEmail } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAIContent = async (
  prompt: string, 
  type: QRType
): Promise<string | AIResponseEmail> => {
  
  const modelId = "gemini-2.5-flash";

  try {
    if (type === QRType.EMAIL) {
        // Structured JSON for email
        const schema: Schema = {
            type: Type.OBJECT,
            properties: {
                subject: { type: Type.STRING, description: "The email subject line" },
                body: { type: Type.STRING, description: "The email body text" }
            },
            required: ["subject", "body"]
        };

        const response = await ai.models.generateContent({
            model: modelId,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: schema
            }
        });

        const text = response.text;
        if (!text) throw new Error("No response from AI");
        return JSON.parse(text) as AIResponseEmail;

    } else {
        // Plain text for others
        const response = await ai.models.generateContent({
            model: modelId,
            contents: prompt,
        });
        
        const text = response.text;
        if (!text) throw new Error("No response from AI");
        // Remove quotes if the model adds them aggressively, or simple trim
        return text.trim().replace(/^"|"$/g, '');
    }

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};