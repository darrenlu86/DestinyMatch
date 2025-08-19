import { type User, type InsertUser, type MarriageAnalysis, type InsertMarriageAnalysis } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getMarriageAnalysis(id: string): Promise<MarriageAnalysis | undefined>;
  createMarriageAnalysis(analysis: InsertMarriageAnalysis): Promise<MarriageAnalysis>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private marriageAnalyses: Map<string, MarriageAnalysis>;

  constructor() {
    this.users = new Map();
    this.marriageAnalyses = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getMarriageAnalysis(id: string): Promise<MarriageAnalysis | undefined> {
    return this.marriageAnalyses.get(id);
  }

  async createMarriageAnalysis(insertAnalysis: InsertMarriageAnalysis): Promise<MarriageAnalysis> {
    const id = randomUUID();
    const analysis: MarriageAnalysis = {
      ...insertAnalysis,
      id,
      createdAt: new Date()
    };
    this.marriageAnalyses.set(id, analysis);
    return analysis;
  }
}

export const storage = new MemStorage();
