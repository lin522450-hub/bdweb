
import { GoogleGenAI, Type } from "@google/genai";
import { InsightsData } from "../types";

// 確保 API Key 從環境變數獲取，不進行硬編碼
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getCompanyInsights = async (companyName: string): Promise<InsightsData> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `分析「${companyName}」目前的企業概況與 104 人力銀行的職缺動態。請特別尋找其最近三個月的招募重點。
      
      請以繁體中文回答，並輸出為 JSON 格式，包含：
      1. summary: 簡短的招募動向摘要 (約 100 字)。
      2. vacancies: 具體的職缺列表，每項需包含職稱(title)、薪資(salary)、地點(location)、連結(link)。`,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            vacancies: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  salary: { type: Type.STRING },
                  location: { type: Type.STRING },
                  link: { type: Type.STRING }
                },
                required: ["title", "salary", "link"]
              }
            }
          },
          required: ["summary", "vacancies"]
        }
      }
    });

    // 根據 SDK 指導方針，使用 .text 屬性獲取字串
    const text = response.text || "{}";
    const result = JSON.parse(text);
    
    // 提取 Grounding 元數據中的來源 URL
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = groundingChunks
      .filter(chunk => chunk.web)
      .map(chunk => ({
        title: chunk.web?.title || '外部來源',
        web: { uri: chunk.web?.uri || '#' }
      }));

    return {
      summary: result.summary || "目前無法獲取摘要。",
      vacancies: result.vacancies || [],
      sources: sources
    };
  } catch (error) {
    console.error("Gemini Insights Fetch Error:", error);
    throw new Error("無法從 Gemini 獲取實時職缺數據，請檢查 API Key 或網路狀態。");
  }
};
