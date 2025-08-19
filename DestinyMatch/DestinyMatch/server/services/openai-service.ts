import OpenAI from "openai";
import { BaZiData, FiveElementsAnalysis } from "@shared/schema";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key"
});

export class OpenAIService {
  static async generateMarriageAnalysis(
    maleName: string,
    femaleName: string,
    maleBaZi: BaZiData,
    femaleBaZi: BaZiData,
    compatibilityScore: number,
    fiveElementsAnalysis: FiveElementsAnalysis
  ): Promise<string> {
    const prompt = `
你是一位資深的中華傳統命理師，精通八字合婚分析。請根據以下資料，為這對新人提供專業的合婚分析報告：

新郎：${maleName}
八字：${maleBaZi.year} ${maleBaZi.month} ${maleBaZi.day} ${maleBaZi.hour}
五行：年柱${maleBaZi.yearElement}，月柱${maleBaZi.monthElement}，日元${maleBaZi.dayElement}，時柱${maleBaZi.hourElement}

新娘：${femaleName}
八字：${femaleBaZi.year} ${femaleBaZi.month} ${femaleBaZi.day} ${femaleBaZi.hour}
五行：年柱${femaleBaZi.yearElement}，月柱${femaleBaZi.monthElement}，日元${femaleBaZi.dayElement}，時柱${femaleBaZi.hourElement}

合婚評分：${compatibilityScore}分

五行分析：
${fiveElementsAnalysis.elements.map(e => `${e.name}：男方${e.maleStrength}%，女方${e.femaleStrength}%，關係${e.compatibility}`).join('\n')}

請提供一份詳細的合婚分析報告，包含以下內容：
1. 雙方性格特點分析
2. 五行相配情況說明
3. 婚姻生活預測
4. 事業財運影響
5. 具體的合婚建議
6. 適宜的結婚時機建議

請使用傳統命理術語，語調溫和專業，提供正面建設性的建議。字數控制在400-600字之間。

請以JSON格式回應：
{
  "analysis": "完整的分析內容"
}
`;

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "你是一位專業的中華傳統命理師，擅長八字合婚分析。請提供專業、準確、正面的命理見解。"
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        temperature: 0.7,
        max_tokens: 1500
      });

      const result = JSON.parse(response.choices[0].message.content || "{}");
      return result.analysis || "分析生成失敗，請重試。";
    } catch (error) {
      console.error("OpenAI API error:", error);
      throw new Error("AI分析服務暫時不可用，請稍後重試");
    }
  }
}
