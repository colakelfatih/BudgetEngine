export interface BudgetInput {
    // Income
    yearlySalary: number;
    yearlyExtra: number;

    // Expenses (Granular)
    monthlyHousing: number;      // Rent/Mortgage
    monthlyUtilities: number;    // Bills, Internet
    monthlySubscriptions: number;// Netflix, Spotify, Gym (New)
    monthlyFood: number;         // Groceries, Dining
    monthlyChild: number;        // Child/Education (New)
    monthlyTransport: number;    // Car, Fuel, Public Transport
    monthlyEntertainment: number;// Hobbies, Outings
    monthlyHealth: number;       // Insurance, Meds
    monthlyOther: number;        // Miscellaneous

    oneTimeExpense: number;

    // Savings & Debt
    currentSavings: number;
    totalDebt: number;
    monthlyDebtPayment: number;

    // Goals & Risk
    targetYearlySavings: number;
    householdSize: number;
    riskTolerance: number; // 1-5
    currentMonth: number; // 1-12 (New)
    primaryAssetPercentage: number; // 0-100 (New)
    monthlyInvestments: number; // New
}

export interface ExpenseItem {
    category: string;
    amount: number;
    percentage: number;
    color: string;
}

export interface ProjectionPoint {
    year: number;
    amount: number;
}

export interface RiskAlert {
    type: 'warning' | 'danger';
    message: string;
}

export interface BudgetSummary {
    // Basic Totals
    totalYearlyIncome: number;
    totalYearlyExpenses: number;
    netResult: number; // Surplus or Deficit
    savingsTargetReachable: boolean;
    savingsTargetMessage: string;

    // Key Metrics
    savingsRate: number;
    investmentRate: number;
    emergencyFundRatio: number;

    // Detailed Analysis
    expenseBreakdown: ExpenseItem[];
    savingsProjection: ProjectionPoint[];

    // Monthly Savings Tracking
    monthlySavingsTarget: number;
    monthlyActualSavings: number;
    monthlySavingsGap: number;

    // Risk Alerts
    alerts: RiskAlert[];

    // Emergency Fund
    averageMonthlyExpenses: number;
    emergencyFundMin: number; // 3 months
    emergencyFundMax: number; // 6 months
    emergencyFundStatus: 'gap' | 'surplus' | 'adequate';
    emergencyFundGapOrSurplus: number;

    // Debt Analysis
    debtToIncomeRatio: number; // (Annual Debt Payments / Annual Income) * 100
    monthlyDebtToIncomeRatio: number; // (Monthly Debt / Monthly Income) * 100
    debtLoadLabel: 'Low' | 'Medium' | 'High';

    // Health Score
    healthScore: 'A' | 'B' | 'C' | 'D';
    healthScoreExplanation: string;
    healthScoreSuggestions: string[];
}
