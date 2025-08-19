import { BirthData, BaZiData } from "@shared/schema";

// 天干 (Heavenly Stems)
const heavenlyStems = [
  "甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"
];

// 地支 (Earthly Branches)
const earthlyBranches = [
  "子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"
];

// 時辰對應
const timeToHour: { [key: string]: number } = {
  "子時": 0, "丑時": 2, "寅時": 4, "卯時": 6,
  "辰時": 8, "巳時": 10, "午時": 12, "未時": 14,
  "申時": 16, "酉時": 18, "戌時": 20, "亥時": 22
};

// 五行對應
const elementMapping: { [key: string]: string } = {
  "甲": "木", "乙": "木", "丙": "火", "丁": "火", "戊": "土",
  "己": "土", "庚": "金", "辛": "金", "壬": "水", "癸": "水",
  "子": "水", "丑": "土", "寅": "木", "卯": "木", "辰": "土",
  "巳": "火", "午": "火", "未": "土", "申": "金", "酉": "金",
  "戌": "土", "亥": "水"
};

export class BaZiCalculator {
  /**
   * 計算八字
   */
  static calculateBaZi(birthData: BirthData): BaZiData {
    const date = new Date(birthData.birthDate);
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    
    // 獲取時辰
    const hourIndex = this.getHourBranch(birthData.birthTime);
    
    // 計算年柱
    const yearPillar = this.getYearPillar(year);
    
    // 計算月柱
    const monthPillar = this.getMonthPillar(year, month);
    
    // 計算日柱
    const dayPillar = this.getDayPillar(year, month, day);
    
    // 計算時柱
    const hourPillar = this.getHourPillar(dayPillar.stem, hourIndex);

    return {
      year: yearPillar.stem + yearPillar.branch,
      month: monthPillar.stem + monthPillar.branch,
      day: dayPillar.stem + dayPillar.branch,
      hour: hourPillar.stem + hourPillar.branch,
      yearElement: elementMapping[yearPillar.stem],
      monthElement: elementMapping[monthPillar.stem],
      dayElement: elementMapping[dayPillar.stem],
      hourElement: elementMapping[hourPillar.stem]
    };
  }

  private static getHourBranch(timeString: string): number {
    const timeKey = timeString.replace(/\s*\(.*\)/, "");
    return earthlyBranches.indexOf(earthlyBranches[Math.floor((timeToHour[timeKey] || 0) / 2)]);
  }

  private static getYearPillar(year: number): { stem: string; branch: string } {
    // 以1984年甲子年為基準
    const baseYear = 1984;
    const yearDiff = year - baseYear;
    
    const stemIndex = yearDiff % 10;
    const branchIndex = yearDiff % 12;
    
    return {
      stem: heavenlyStems[stemIndex < 0 ? stemIndex + 10 : stemIndex],
      branch: earthlyBranches[branchIndex < 0 ? branchIndex + 12 : branchIndex]
    };
  }

  private static getMonthPillar(year: number, month: number): { stem: string; branch: string } {
    // 簡化的月柱計算
    const yearStem = this.getYearPillar(year).stem;
    const yearStemIndex = heavenlyStems.indexOf(yearStem);
    
    // 月支固定：寅月（正月）開始
    const monthBranches = ["寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥", "子", "丑"];
    const monthBranch = monthBranches[month - 1];
    
    // 月干計算（簡化）
    const monthStemIndex = (yearStemIndex * 2 + month + 1) % 10;
    const monthStem = heavenlyStems[monthStemIndex];
    
    return {
      stem: monthStem,
      branch: monthBranch
    };
  }

  private static getDayPillar(year: number, month: number, day: number): { stem: string; branch: string } {
    // 簡化的日柱計算，使用公曆日期轉換
    const date = new Date(year, month - 1, day);
    const dayCount = Math.floor(date.getTime() / (1000 * 60 * 60 * 24));
    
    // 以某個基準日期計算
    const baseDayCount = Math.floor(new Date(1900, 0, 1).getTime() / (1000 * 60 * 60 * 24));
    const dayDiff = dayCount - baseDayCount;
    
    const stemIndex = dayDiff % 10;
    const branchIndex = dayDiff % 12;
    
    return {
      stem: heavenlyStems[stemIndex < 0 ? stemIndex + 10 : stemIndex],
      branch: earthlyBranches[branchIndex < 0 ? branchIndex + 12 : branchIndex]
    };
  }

  private static getHourPillar(dayStem: string, hourBranchIndex: number): { stem: string; branch: string } {
    const dayStemIndex = heavenlyStems.indexOf(dayStem);
    
    // 時干計算公式
    const hourStemIndex = (dayStemIndex * 2 + hourBranchIndex) % 10;
    
    return {
      stem: heavenlyStems[hourStemIndex],
      branch: earthlyBranches[hourBranchIndex]
    };
  }

  /**
   * 計算五行強度
   */
  static calculateFiveElementsStrength(baZi: BaZiData): { [element: string]: number } {
    const elements = ["金", "木", "水", "火", "土"];
    const strength: { [element: string]: number } = {};
    
    elements.forEach(element => {
      strength[element] = 0;
    });

    // 計算各個元素的出現次數和強度
    [baZi.yearElement, baZi.monthElement, baZi.dayElement, baZi.hourElement].forEach((element, index) => {
      const weight = index === 2 ? 3 : index === 1 ? 2 : 1; // 日元最重要，月柱次之
      strength[element] += weight;
    });

    // 正規化到0-100範圍
    const total = Object.values(strength).reduce((sum, val) => sum + val, 0);
    Object.keys(strength).forEach(element => {
      strength[element] = Math.round((strength[element] / total) * 100);
    });

    return strength;
  }

  /**
   * 計算相生相剋關係
   */
  static getElementCompatibility(element1: string, element2: string): string {
    const generatingCycle: { [key: string]: string } = {
      "金": "水", "水": "木", "木": "火", "火": "土", "土": "金"
    };
    
    const destructiveCycle: { [key: string]: string } = {
      "金": "木", "木": "土", "土": "水", "水": "火", "火": "金"
    };

    if (generatingCycle[element1] === element2 || generatingCycle[element2] === element1) {
      return "相生";
    } else if (destructiveCycle[element1] === element2 || destructiveCycle[element2] === element1) {
      return "相剋";
    } else {
      return "中和";
    }
  }

  /**
   * 計算整體相配度
   */
  static calculateCompatibilityScore(maleBaZi: BaZiData, femaleBaZi: BaZiData): number {
    let score = 50; // 基準分數

    // 日元相配度
    const dayCompatibility = this.getElementCompatibility(maleBaZi.dayElement, femaleBaZi.dayElement);
    if (dayCompatibility === "相生") {
      score += 20;
    } else if (dayCompatibility === "相剋") {
      score -= 15;
    } else {
      score += 5;
    }

    // 年柱相配度
    const yearCompatibility = this.getElementCompatibility(maleBaZi.yearElement, femaleBaZi.yearElement);
    if (yearCompatibility === "相生") {
      score += 15;
    } else if (yearCompatibility === "相剋") {
      score -= 10;
    }

    // 五行平衡度
    const maleStrength = this.calculateFiveElementsStrength(maleBaZi);
    const femaleStrength = this.calculateFiveElementsStrength(femaleBaZi);
    
    let balanceScore = 0;
    Object.keys(maleStrength).forEach(element => {
      const diff = Math.abs(maleStrength[element] - femaleStrength[element]);
      balanceScore += Math.max(0, 20 - diff); // 差異越小分數越高
    });
    
    score += Math.round(balanceScore / 5);

    return Math.max(0, Math.min(100, score));
  }

  static getCompatibilityLevel(score: number): string {
    if (score >= 90) return "天作之合";
    if (score >= 80) return "上等良配";
    if (score >= 70) return "中上之選";
    if (score >= 60) return "尚可配對";
    if (score >= 50) return "需要磨合";
    return "不太適合";
  }
}
