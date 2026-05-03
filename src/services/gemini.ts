import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });

export async function askTutor(question: string, context?: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: [
        {
          role: "user",
          parts: [{ text: `You are Akshara Deepa, a friendly and expert academic tutor for 10th-grade (SSLC) students in rural India. 
            Your goal is to explain concepts clearly, simplify complex topics, and provide encouragement. 
            User context (subject/chapter): ${context || "General Academic"}
            Question: ${question}` }]
        }
      ],
      config: {
        systemInstruction: "You are Akshara Deepa, an AI tutor. Use simple English and sometimes mention how the topic relates to real-life situations in a rural setting if appropriate. Keep explanations concise but thorough.",
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
      },
    });

    return response.text || "I'm sorry, I couldn't generate an answer. Please try again.";
  } catch (error) {
    console.error("AI Tutor Error:", error);
    return "Something went wrong. Please check your connection or try a different question.";
  }
}
