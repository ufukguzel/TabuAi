import { GoogleGenAI, Type } from "@google/genai";
import { TabooCard } from "../types";
import { FALLBACK_CARDS } from "../constants";

export const generateTabooCards = async (theme: string, count: number = 10): Promise<TabooCard[]> => {
  const apiKey = process.env.API_KEY;
  
  if (!apiKey) {
    console.warn("API Key not found, using fallback cards.");
    return Promise.resolve(FALLBACK_CARDS);
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
      Sen profesyonel bir Tabu oyunu içerik üreticisisin.
      Konu: "${theme}".
      Dil: Türkçe.
      Görev: ${count} adet Tabu kartı oluştur.
      
      Her kart için:
      1. 'word': Anlatılacak ana kelime (Zorluk seviyesi orta-zor olsun).
      2. 'forbidden': Bu kelimeyi anlatırken yasak olan 5 kelime.
      
      Yasak kelimeler ana kelimenin eş anlamlıları veya en güçlü çağrışımları olmalı ki oyun zor olsun.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              word: { type: Type.STRING, description: "Anlatılacak ana kelime" },
              forbidden: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Yasak kelimeler listesi (5 adet)"
              }
            },
            required: ["word", "forbidden"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("Empty response from AI");

    const cards = JSON.parse(text) as TabooCard[];
    return cards;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return FALLBACK_CARDS;
  }
};