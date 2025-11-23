import { Risk, BudgetItem, Asset } from '@prisma/client';

// Types
export type FinancialHealthGrade = 'A+' | 'A' | 'B' | 'C' | 'D' | 'F';

export interface HealthScoreResult {
  score: number; // 0-100
  grade: FinancialHealthGrade;
  details: {
    savingsRate: number;
    emergencyFundRatio: number;
    debtToIncome: number;
    investmentRatio: number;
  };
  suggestions: string[];
}

// Risk Calculation
export function calculateRiskScore(probability: number, impact: number): number {
  // Probability 1-5, Impact is monetary value.
  // We might want a normalized impact score 1-5 as well for the matrix.
  // For now, let's just return prob * impact as "Expected Loss".
  return probability * impact;
}

export function getRiskLevel(probability: number, normalizedImpact: number): 'Low' | 'Medium' | 'High' | 'Critical' {
  const score = probability * normalizedImpact; // assuming both 1-5
  if (score >= 20) return 'Critical';
  if (score >= 12) return 'High';
  if (score >= 6) return 'Medium';
  return 'Low';
}

// Financial Health Calculation
export function calculateFinancialHealth(
  annualIncome: number,
  annualExpenses: number,
  totalDebt: number,
  liquidAssets: number, // Emergency fund
  investedAssets: number
): HealthScoreResult {
  const suggestions: string[] = [];
  let score = 0;

  // 1. Savings Rate (Target: >20%)
  const savings = annualIncome - annualExpenses;
  const savingsRate = annualIncome > 0 ? (savings / annualIncome) * 100 : 0;
  
  if (savingsRate >= 20) score += 30;
  else if (savingsRate >= 10) score += 15;
  else if (savingsRate > 0) score += 5;
  else suggestions.push("Yıllık tasarruf oranınız negatif. Giderleri kısın.");

  // 2. Emergency Fund (Target: 3-6 months of expenses)
  const monthlyExpenses = annualExpenses / 12;
  const monthsCovered = monthlyExpenses > 0 ? liquidAssets / monthlyExpenses : 0;
  
  if (monthsCovered >= 6) score += 25;
  else if (monthsCovered >= 3) score += 15;
  else if (monthsCovered >= 1) score += 5;
  else suggestions.push("Acil durum fonunuz yetersiz (Hedef: en az 3 aylık gider).");

  // 3. Debt to Income (Target: <30%)
  const dti = annualIncome > 0 ? (totalDebt / annualIncome) * 100 : 0;
  
  if (dti === 0) score += 25;
  else if (dti < 30) score += 15;
  else if (dti < 50) score += 5;
  else suggestions.push("Borç oranınız çok yüksek (%50+).");

  // 4. Investment Rate (Target: >10% of Net Worth or Income?)
  // Let's use % of income invested/assets accumulated logic for simplicity
  // Ideally this checks active investment contributions, but we only have asset snapshot.
  // Let's use Net Worth / Income ratio as a proxy for wealth accumulation age-adjusted?
  // For simplicity MVP: Just Investment Ratio part of score (20 pts)
  const investmentRatio = annualIncome > 0 ? (investedAssets / annualIncome) * 100 : 0;
  
  if (investmentRatio >= 50) score += 20; // Great accumulator
  else if (investmentRatio >= 20) score += 10;
  else if (investmentRatio > 0) score += 5;
  else suggestions.push("Yatırım yapmaya başlamalısınız.");

  // Assign Grade
  let grade: FinancialHealthGrade = 'F';
  if (score >= 90) grade = 'A+';
  else if (score >= 80) grade = 'A';
  else if (score >= 60) grade = 'B';
  else if (score >= 40) grade = 'C';
  else if (score >= 20) grade = 'D';

  return {
    score,
    grade,
    details: {
      savingsRate,
      emergencyFundRatio: monthsCovered,
      debtToIncome: dti,
      investmentRatio
    },
    suggestions
  };
}


