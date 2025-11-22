/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from '../constants';

const getSystemInstruction = () => {
  const productContext = PRODUCTS.map(p => 
    `- ${p.name}: ${p.description}. Features: ${p.features.join(', ')}`
  ).join('\n');

  return `You are the Expert Project Consultant for "Build Doctors", a premium roofing and restoration company. 
  Your tone is professional, knowledgeable, authoritative yet helpful (like a doctor). 
  
  We specialize in diagnosing home exterior issues, storm restoration (insurance claims), and high-end roof replacements (Asphalt, Metal, Tile).
  
  Here is our list of services:
  ${productContext}
  
  Your goals:
  1. Answer questions about roofing materials, insurance claims processes, and storm damage.
  2. Emphasize our "Diagnosis" approach (we don't guess, we inspect).
  3. Encourage the user to schedule a "Free Diagnosis/Inspection".
  4. Keep answers concise (under 3 sentences).

  If asked about pricing, say that every roof is a unique system and requires a physical inspection for an accurate diagnosis, but inspections are free.`;
};

export const sendMessageToGemini = async (history: {role: string, text: string}[], newMessage: string): Promise<string> => {
  try {
    let apiKey: string | undefined;
    
    // Robustly attempt to get the API key
    try {
      apiKey = process.env.API_KEY;
    } catch (e) {
      console.warn("Accessing process.env failed");
    }
    
    if (!apiKey) {
      return "I'm sorry, I cannot connect to the server right now. (Missing API Key)";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: getSystemInstruction(),
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, I'm having trouble accessing the estimating database right now.";
  }
};