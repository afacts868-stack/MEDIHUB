import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const chatWithSymptomChecker = async (
  message: string,
  history: { role: string; parts: { text: string }[] }[]
): Promise<string> => {
  try {
    // We use the lower level generateContent for simple text turns, 
    // but managing history manually for statelessness in this service wrapper 
    // or using the chat API. Here we use the chat API for conversation continuity.
    
    // Construct the chat model
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: `You are "MediBot", an advanced AI assistant for an E-Health platform called MediConnect. 
        Your goal is to perform initial symptom checking and triage.
        
        Guidelines:
        1. Be empathetic, professional, and calm.
        2. Ask clarifying questions one by one to understand the user's condition.
        3. DO NOT provide definitive medical diagnoses. Always use language like "This suggests...", "It could be related to...".
        4. ALWAYS include a disclaimer that you are an AI and this is not professional medical advice.
        5. If the user describes severe symptoms (chest pain, trouble breathing, severe bleeding, etc.), immediately advise them to contact emergency services.
        6. Keep responses concise (under 150 words) unless explaining a complex concept.
        
        You also know about MediConnect's services: 24/7 remote consults, medication delivery, and chronic monitoring. Recommend these services where appropriate.`,
        temperature: 0.7,
      },
      history: history.map(h => ({
        role: h.role,
        parts: h.parts
      })) 
    });

    const result = await chat.sendMessage({ message });
    return result.text || "I'm having trouble understanding. Could you rephrase?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, but I'm currently experiencing a connection issue. Please try again later or contact support if this persists.";
  }
};

export const generateWellnessTip = async (): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: "Generate a short, single-sentence, inspiring health or wellness tip for a dashboard. It should be about one of: hydration, sleep, stress, or movement.",
    });
    return response.text || "Drink water and stay hydrated!";
  } catch (error) {
    return "Take a deep breath and relax.";
  }
};