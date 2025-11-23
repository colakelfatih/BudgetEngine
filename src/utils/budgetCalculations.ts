import { BudgetInput, BudgetSummary, ExpenseItem, ProjectionPoint } from '../types/budget';

export const calculateBudget = (input: BudgetInput): BudgetSummary => {
    // 1. Annualize Income & Expenses
    const totalYearlyIncome = input.yearlySalary + input.yearlyExtra;

    const monthlyTotal =
        input.monthlyHousing +
        input.monthlyUtilities +
        input.monthlySubscriptions +
        input.monthlyFood +
        input.monthlyChild +
        input.monthlyTransport +
        input.monthlyEntertainment +
        input.monthlyHealth +
        input.monthlyOther;

    const annualFixedExpenses = monthlyTotal * 12;
    const totalYearlyExpenses = annualFixedExpenses + input.oneTimeExpense;

    const netResult = totalYearlyIncome - totalYearlyExpenses;

    // 2. Expense Breakdown
    const expenseBreakdown: ExpenseItem[] = [
        { category: 'Konut', amount: input.monthlyHousing, percentage: 0, color: '#3b82f6' }, // blue-500
        { category: 'Faturalar', amount: input.monthlyUtilities, percentage: 0, color: '#0ea5e9' }, // sky-500
        { category: 'Abonelikler', amount: input.monthlySubscriptions, percentage: 0, color: '#6366f1' }, // indigo-500
        { category: 'Gıda', amount: input.monthlyFood, percentage: 0, color: '#22c55e' }, // green-500
        { category: 'Çocuk/Eğitim', amount: input.monthlyChild, percentage: 0, color: '#ec4899' }, // pink-500
        { category: 'Ulaşım', amount: input.monthlyTransport, percentage: 0, color: '#eab308' }, // yellow-500
        { category: 'Eğlence', amount: input.monthlyEntertainment, percentage: 0, color: '#f97316' }, // orange-500
        { category: 'Sağlık', amount: input.monthlyHealth, percentage: 0, color: '#ef4444' }, // red-500
        { category: 'Diğer', amount: input.monthlyOther, percentage: 0, color: '#a855f7' }, // purple-500
    ].filter(item => item.amount > 0);

    // Calculate percentages
    const totalMonthly = expenseBreakdown.reduce((sum, item) => sum + item.amount, 0);
    if (totalMonthly > 0) {
        expenseBreakdown.forEach(item => {
            item.percentage = (item.amount / totalMonthly) * 100;
        });
    }

    // 3. Savings Projection (10 Years)
    // Simple compound interest: Current Savings + (Net Result * Year) * (1 + Rate)^Year
    // Assuming a conservative 5% return on savings
    const projectionRate = 0.05;
    const savingsProjection: ProjectionPoint[] = [];
    let currentBalance = input.currentSavings;

    for (let i = 0; i <= 10; i++) {
        savingsProjection.push({
            year: new Date().getFullYear() + i,
            amount: currentBalance
        });
        // Add yearly surplus and apply growth
        currentBalance = (currentBalance + netResult) * (1 + projectionRate);
    }

    // 4. Savings Target Analysis
    const savingsTargetReachable = netResult >= input.targetYearlySavings;
    let savingsTargetMessage = '';
    if (savingsTargetReachable) {
        savingsTargetMessage = 'Harika! Hedefine ulaşma yolundasın.';
    } else {
        const gap = input.targetYearlySavings - netResult;
        savingsTargetMessage = `Hedefine ulaşmak için ${formatCurrency(gap)} daha gerekiyor.`;
    }

    // 5. Monthly Savings Tracking
    const monthlySavingsTarget = input.targetYearlySavings / 12;
    const monthlyActualSavings = netResult / 12;
    const monthlySavingsGap = monthlyActualSavings - monthlySavingsTarget;

    // 6. Emergency Fund Analysis
    const averageMonthlyExpenses = totalYearlyExpenses / 12;
    const emergencyFundMin = averageMonthlyExpenses * 3;
    const emergencyFundMax = averageMonthlyExpenses * 6;

    let emergencyFundStatus: 'gap' | 'surplus' | 'adequate' = 'adequate';
    let emergencyFundGapOrSurplus = 0;

    if (input.currentSavings < emergencyFundMin) {
        emergencyFundStatus = 'gap';
        emergencyFundGapOrSurplus = emergencyFundMin - input.currentSavings;
    } else if (input.currentSavings > emergencyFundMax) {
        emergencyFundStatus = 'surplus';
        emergencyFundGapOrSurplus = input.currentSavings - emergencyFundMax;
    }

    // 6. Debt Analysis
    const annualDebtPayments = input.monthlyDebtPayment * 12;
    const debtToIncomeRatio = totalYearlyIncome > 0 ? (annualDebtPayments / totalYearlyIncome) * 100 : 0;

    const monthlyIncome = totalYearlyIncome / 12;
    const monthlyDebtToIncomeRatio = monthlyIncome > 0 ? (input.monthlyDebtPayment / monthlyIncome) * 100 : 0;

    let debtLoadLabel: 'Low' | 'Medium' | 'High' = 'Low';
    if (monthlyDebtToIncomeRatio > 40) {
        debtLoadLabel = 'High';
    } else if (monthlyDebtToIncomeRatio > 20) {
        debtLoadLabel = 'Medium';
    }

    // 7. Health Score Calculation
    let scorePoints = 0;

    // Key Metrics Calculations
    const annualInvestments = input.monthlyInvestments * 12;
    // Savings Rate = (Net Result + Investments) / Total Income
    // Note: netResult is (Income - Expenses). If Investments are NOT in expenses, then Net Result is "Cash Flow".
    // If Investments ARE in expenses (which they shouldn't be for this calculation), we'd add them back.
    // Here, 'monthlyInvestments' is a separate input, not in 'monthlyTotal' expenses.
    // So Net Result is "Cash Surplus". Total Savings = Cash Surplus + Investments.
    const totalAnnualSavings = netResult + annualInvestments;
    const savingsRate = totalYearlyIncome > 0 ? (totalAnnualSavings / totalYearlyIncome) * 100 : 0;

    const investmentRate = totalYearlyIncome > 0 ? (annualInvestments / totalYearlyIncome) * 100 : 0;
    const emergencyFundRatio = averageMonthlyExpenses > 0 ? input.currentSavings / averageMonthlyExpenses : 0;

    // Risk Alerts Logic
    const alerts: { type: 'warning' | 'danger'; message: string }[] = [];

    // Rule 1: Low Savings Rate (< 10%)
    if (savingsRate < 10) {
        alerts.push({
            type: 'warning',
            message: `Tasarruf oranınız %${savingsRate.toFixed(1)} ile %10'un altında.`,
        });
    }

    // Rule 2: High Expense (Living on the edge)
    // If expenses are > 90% of income
    if (totalYearlyExpenses > totalYearlyIncome * 0.9) {
        alerts.push({
            type: 'danger',
            message: 'Giderleriniz gelirinizin %90\'ından fazla. Riskli bölgedesiniz.',
        });
    }

    // Rule 3: YTD Target Miss
    const expectedYTD = (input.targetYearlySavings / 12) * input.currentMonth;
    // Assuming currentSavings includes accumulated savings from previous years + this year's contribution so far.
    // However, input.currentSavings is "Total Current Savings".
    // The rule "Yıl ortasında hedeflerin gerisinde kalma" usually implies tracking THIS year's progress.
    // Since we don't have "Savings started at beginning of year", we will assume
    // we are comparing "Monthly Actual * Current Month" vs "Monthly Target * Current Month"
    // OR simply checking if the run rate is sufficient.
    // Let's use the "Monthly Actual" run rate.
    const actualYTD = monthlyActualSavings * input.currentMonth;
    if (actualYTD < expectedYTD) {
        alerts.push({
            type: 'warning',
            message: `${input.currentMonth}. ay itibariyle yıllık hedefin gerisindesiniz.`,
        });
    }

    // Rule 4: Concentration Risk
    if (input.primaryAssetPercentage > 70) {
        alerts.push({
            type: 'danger',
            message: 'Varlıklarınızın %70\'inden fazlası tek bir yerde. Çeşitlendirme yapmalısınız.',
        });
    }

    // Savings Rate Points (0-4)
    if (savingsRate >= 20) scorePoints += 4;
    else if (savingsRate >= 10) scorePoints += 3;
    else if (savingsRate > 0) scorePoints += 2;
    else scorePoints += 0;

    // Emergency Fund Points (0-3)
    if (input.currentSavings >= emergencyFundMax) scorePoints += 3;
    else if (input.currentSavings >= emergencyFundMin) scorePoints += 2;
    else if (input.currentSavings > 0) scorePoints += 1;

    // Debt Points (0-3)
    if (debtLoadLabel === 'Low') scorePoints += 3;
    else if (debtLoadLabel === 'Medium') scorePoints += 1;
    else scorePoints += 0;

    // Total Max Points = 10
    let healthScore: 'A' | 'B' | 'C' | 'D' = 'D';
    if (scorePoints >= 9) healthScore = 'A';
    else if (scorePoints >= 6) healthScore = 'B';
    else if (scorePoints >= 3) healthScore = 'C';
    else healthScore = 'D';

    let healthScoreExplanation = '';
    const healthScoreSuggestions: string[] = [];

    switch (healthScore) {
        case 'A':
            healthScoreExplanation = "Mükemmel! Finansal durumun harika görünüyor. Güçlü bir birikim oranın, yönetilebilir borcun ve sağlam bir acil durum fonun var.";
            healthScoreSuggestions.push("Fazla birikimlerini uzun vadeli yatırımlarda değerlendirmeyi düşün.");
            healthScoreSuggestions.push("Varlığını korumak için sigorta kapsamlarını gözden geçir.");
            break;
        case 'B':
            healthScoreExplanation = "İyi iş. Durumun iyi ama iyileştirme fırsatları var. Temel ihtiyaçların karşılanmış, ancak daha fazla birikim yapabilir veya borçlarını azaltabilirsin.";
            healthScoreSuggestions.push("Küçük değişken giderleri kısarak birikim oranını artırmayı dene.");
            healthScoreSuggestions.push("Eğer borcun varsa, daha hızlı kapatmak için ek ödemeler yapmayı düşün.");
            break;
        case 'C':
            healthScoreExplanation = "Orta. İdare ediyorsun ama finansal şoklara karşı savunmasız olabilirsin. Birikimlerin düşük olabilir veya borçlar gelirini yiyor olabilir.";
            healthScoreSuggestions.push("Acil durum fonunu en az 3 aylık gider seviyesine çıkarmaya öncelik ver.");
            healthScoreSuggestions.push("Sabit giderlerini gözden geçir ve aboneliklerini azaltıp azaltamayacağına bak.");
            break;
        case 'D':
            healthScoreExplanation = "Dikkat Gerekiyor. Finansal sağlığın risk altında. Kazandığından fazlasını harcıyor veya ağır bir borç yükü taşıyor olabilirsin.";
            healthScoreSuggestions.push("Sıkı bir aylık bütçe oluştur ve her harcamayı takip et.");
            healthScoreSuggestions.push("Yüksek faizli borçları ödemeye agresif bir şekilde odaklan.");
            healthScoreSuggestions.push("Gelirini artırmanın yollarını hemen ara.");
            break;
    }

    return {
        totalYearlyIncome,
        totalYearlyExpenses,
        netResult,
        savingsTargetReachable,
        savingsTargetMessage,
        savingsRate,
        investmentRate,
        emergencyFundRatio,
        expenseBreakdown,
        savingsProjection,
        monthlySavingsTarget,
        monthlyActualSavings,
        monthlySavingsGap,
        alerts,
        averageMonthlyExpenses,
        emergencyFundMin,
        emergencyFundMax,
        emergencyFundStatus,
        emergencyFundGapOrSurplus,
        debtToIncomeRatio,
        monthlyDebtToIncomeRatio,
        debtLoadLabel,
        healthScore,
        healthScoreExplanation,
        healthScoreSuggestions,
    };
};

export const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('tr-TR', {
        style: 'currency',
        currency: 'TRY',
        maximumFractionDigits: 0,
    }).format(amount);
};

export const formatPercentage = (amount: number): string => {
    return new Intl.NumberFormat('tr-TR', {
        style: 'percent',
        maximumFractionDigits: 1,
    }).format(amount / 100);
};
