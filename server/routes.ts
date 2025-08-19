import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { marriageAnalysisSchema } from "@shared/schema";
import { BaZiCalculator } from "./services/bazi-calculator";
import { OpenAIService } from "./services/openai-service";

export async function registerRoutes(app: Express): Promise<Server> {
  // 合八字分析 API
  app.post("/api/marriage-analysis", async (req, res) => {
    try {
      // 驗證請求數據
      const validatedData = marriageAnalysisSchema.parse(req.body);
      const { maleData, femaleData } = validatedData;

      // 計算男方八字
      const maleBaZi = BaZiCalculator.calculateBaZi(maleData);
      
      // 計算女方八字
      const femaleBaZi = BaZiCalculator.calculateBaZi(femaleData);

      // 計算相配度分數
      const compatibilityScore = BaZiCalculator.calculateCompatibilityScore(maleBaZi, femaleBaZi);
      const compatibilityLevel = BaZiCalculator.getCompatibilityLevel(compatibilityScore);

      // 計算五行分析
      const maleStrength = BaZiCalculator.calculateFiveElementsStrength(maleBaZi);
      const femaleStrength = BaZiCalculator.calculateFiveElementsStrength(femaleBaZi);
      
      const fiveElementsAnalysis = {
        elements: ["金", "木", "水", "火", "土"].map(element => {
          // 計算該五行的相配度
          const maleElementStrength = maleStrength[element] || 0;
          const femaleElementStrength = femaleStrength[element] || 0;
          
          // 根據雙方該五行的強度差異來判斷相配度
          let compatibility = "中和";
          const strengthDifference = Math.abs(maleElementStrength - femaleElementStrength);
          
          if (strengthDifference <= 10) {
            compatibility = "相生"; // 強度相近，互補性佳
          } else if (strengthDifference <= 25) {
            compatibility = "中和"; // 強度差異中等
          } else {
            compatibility = "相剋"; // 強度差異過大，需要調和
          }
          
          // 如果某一方完全沒有該五行，另一方很強，也算相生（互補）
          if ((maleElementStrength === 0 && femaleElementStrength > 30) || 
              (femaleElementStrength === 0 && maleElementStrength > 30)) {
            compatibility = "相生";
          }
          
          return {
            name: element,
            maleStrength: maleElementStrength,
            femaleStrength: femaleElementStrength,
            compatibility
          };
        })
      };

      // 生成AI分析
      const aiAnalysis = await OpenAIService.generateMarriageAnalysis(
        maleData.name,
        femaleData.name,
        maleBaZi,
        femaleBaZi,
        compatibilityScore,
        fiveElementsAnalysis
      );

      // 保存分析結果
      const analysisResult = await storage.createMarriageAnalysis({
        maleName: maleData.name,
        femaleName: femaleData.name,
        maleBirthData: maleData,
        femaleBirthData: femaleData,
        maleBaZi,
        femaleBaZi,
        compatibilityScore: compatibilityScore.toString(),
        aiAnalysis,
        fiveElementsAnalysis
      });

      // 返回分析結果
      res.json({
        id: analysisResult.id,
        compatibilityScore,
        compatibilityLevel,
        maleBaZi,
        femaleBaZi,
        fiveElementsAnalysis,
        aiAnalysis
      });

    } catch (error: any) {
      console.error("Marriage analysis error:", error);
      
      if (error.name === "ZodError") {
        return res.status(400).json({ 
          message: "輸入資料格式錯誤",
          errors: error.errors 
        });
      }
      
      res.status(500).json({ 
        message: error.message || "分析過程發生錯誤，請稍後重試" 
      });
    }
  });

  // 獲取分析結果
  app.get("/api/marriage-analysis/:id", async (req, res) => {
    try {
      const analysis = await storage.getMarriageAnalysis(req.params.id);
      
      if (!analysis) {
        return res.status(404).json({ message: "分析結果不存在" });
      }

      res.json(analysis);
    } catch (error: any) {
      console.error("Get analysis error:", error);
      res.status(500).json({ message: "獲取分析結果失敗" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
