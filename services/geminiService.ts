
import { GoogleGenAI, Type } from "@google/genai";
import { UserPreferences, ItineraryItem } from "../types";

// Fixed initialization to follow guideline: const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateSmartItinerary = async (prefs: UserPreferences): Promise<ItineraryItem[]> => {
  const prompt = `
    System Role: National Tourism Intelligence Node (India).
    Objective: Create a ${prefs.days}-day itinerary for ${prefs.state} that maximizes "Cultural Equity" and "Crowd Decongestion".
    
    User Profile:
    - Language: ${prefs.language}
    - Crowd Tolerance: ${prefs.crowdTolerance}
    - Interests: ${prefs.interests.join(', ')}

    Constraints:
    1. For every "Famous" destination suggested, provide 2 "Hidden" or "Moderate" alternatives in the same district.
    2. Logic Explanation: Clearly state why a place was chosen (e.g., "Redirected from Amer Fort due to 95% density").
    3. Return valid JSON. All location names must be in ${prefs.language === 'en' ? 'English' : prefs.language === 'hi' ? 'Hindi' : 'Tamil'}.

    Structure:
    - id, time, location, activity, crowdLevel (0-100), type (Famous/Moderate/Hidden), logic.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              time: { type: Type.STRING },
              location: { type: Type.STRING },
              activity: { type: Type.STRING },
              crowdLevel: { type: Type.NUMBER },
              type: { type: Type.STRING },
              logic: { type: Type.STRING }
            },
            required: ["id", "time", "location", "activity", "crowdLevel", "type", "logic"]
          }
        }
      }
    });

    // Fixed: Use .text property instead of .text() method
    const text = response.text;
    return text ? JSON.parse(text) : [];
  } catch (error) {
    console.error("AI Generation Error", error);
    return [];
  }
};

/**
 * Fixed error: Added missing chatWithAssistant function.
 * Uses the history of the conversation to provide context-aware tourism advice.
 */
export const chatWithAssistant = async (message: string, history: { role: 'user' | 'model', text: string }[]): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: "You are the National Tourism Intelligence AI of India. Assist users with smart, sustainable, and decongested travel planning across the country. Provide responses in the user's preferred language.",
      }
    });

    // Extracting text directly from response property
    return response.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Assistant AI Error", error);
    return "The intelligence node is currently experiencing connectivity issues. Please try again later.";
  }
};
