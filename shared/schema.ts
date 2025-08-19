import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const marriageAnalyses = pgTable("marriage_analyses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  maleName: text("male_name").notNull(),
  femaleName: text("female_name").notNull(),
  maleBirthData: jsonb("male_birth_data").notNull(),
  femaleBirthData: jsonb("female_birth_data").notNull(),
  maleBaZi: jsonb("male_ba_zi").notNull(),
  femaleBaZi: jsonb("female_ba_zi").notNull(),
  compatibilityScore: text("compatibility_score").notNull(),
  aiAnalysis: text("ai_analysis").notNull(),
  fiveElementsAnalysis: jsonb("five_elements_analysis").notNull(),
  createdAt: timestamp("created_at").default(sql`now()`).notNull(),
});

export const birthDataSchema = z.object({
  name: z.string().min(1, "姓名為必填項目"),
  birthDate: z.string().min(1, "出生日期為必填項目"),
  birthTime: z.string().min(1, "出生時辰為必填項目"),
  birthPlace: z.string().min(1, "出生地點為必填項目"),
  calendarType: z.enum(["solar", "lunar"]).default("solar"),
});

export const marriageAnalysisSchema = z.object({
  maleData: birthDataSchema,
  femaleData: birthDataSchema,
});

export const insertMarriageAnalysisSchema = createInsertSchema(marriageAnalyses).omit({
  id: true,
  createdAt: true,
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type BirthData = z.infer<typeof birthDataSchema>;
export type MarriageAnalysisRequest = z.infer<typeof marriageAnalysisSchema>;
export type InsertMarriageAnalysis = z.infer<typeof insertMarriageAnalysisSchema>;
export type MarriageAnalysis = typeof marriageAnalyses.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export interface BaZiData {
  year: string;
  month: string;
  day: string;
  hour: string;
  yearElement: string;
  monthElement: string;
  dayElement: string;
  hourElement: string;
}

export interface FiveElementsAnalysis {
  elements: Array<{
    name: string;
    maleStrength: number;
    femaleStrength: number;
    compatibility: string;
  }>;
}

export interface AnalysisResult {
  compatibilityScore: number;
  compatibilityLevel: string;
  maleBaZi: BaZiData;
  femaleBaZi: BaZiData;
  fiveElementsAnalysis: FiveElementsAnalysis;
  aiAnalysis: string;
}
