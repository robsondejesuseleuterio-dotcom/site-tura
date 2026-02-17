
import { GoogleGenAI } from "@google/genai";

export const getGeminiResponse = async (userPrompt: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: `Você é o assistente virtual da MARI&JUNIOR Arquitetura e Construção. 
        Seu objetivo é tirar dúvidas sobre os serviços da empresa: 
        Arquitetura, Execução de Obras, Regularização, Reformas, Elétrica, Hidráulica, etc. 
        Seja profissional, elegante e prestativo. Incentive o cliente a agendar uma reunião técnica.
        Se perguntarem sobre preços, diga que cada projeto é único e precisa de uma avaliação técnica inicial.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Desculpe, tive um problema técnico para processar sua solicitação agora. Por favor, entre em contato via WhatsApp para uma resposta imediata.";
  }
};
