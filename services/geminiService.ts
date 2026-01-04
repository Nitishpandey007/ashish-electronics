
import { GoogleGenAI } from "@google/genai";

export const getProductRecommendation = async (userNeeds: string) => {
  try {
    // Initialize Gemini AI client right before making an API call
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a helpful electronics expert at 'Ashish Electronics & Electricals'. 
      A customer says: "${userNeeds}". 
      Based on this, recommend what type of products they might need (TVs, Home Appliances, Lighting, etc.) and give them 3 quick tips for choosing quality electrical goods. Keep it brief and professional.`,
      config: {
        temperature: 0.7,
      },
    });
    // Access the .text property of the GenerateContentResponse object directly
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I'm having trouble connecting to my knowledge base right now. Please feel free to call us at +91 9709268339 for direct assistance!";
  }
};
