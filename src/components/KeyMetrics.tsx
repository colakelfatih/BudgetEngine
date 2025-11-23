import React from 'react';
import { formatPercentage } from '../utils/budgetCalculations';

interface KeyMetricsProps {
    savingsRate: number;
    debtToIncomeRatio: number;
    emergencyFundRatio: number;
    investmentRate: number;
}

export const KeyMetrics: React.FC<KeyMetricsProps> = ({
    savingsRate,
    debtToIncomeRatio,
    emergencyFundRatio,
    investmentRate
}) => {

    const MetricCard = ({ title, value, subtext, colorClass }: { title: string, value: string, subtext: string, colorClass: string }) => (
        <div className="rounded-xl border border-zinc-100 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{title}</p>
            <p className={`mt-2 text-2xl font-bold ${colorClass}`}>{value}</p>
            <p className="mt-1 text-xs text-zinc-400">{subtext}</p>
        </div>
    );

    // Determine colors based on simple thresholds
    const savingsColor = savingsRate >= 20 ? 'text-emerald-600' : savingsRate >= 10 ? 'text-amber-600' : 'text-rose-600';
    const debtColor = debtToIncomeRatio <= 30 ? 'text-emerald-600' : debtToIncomeRatio <= 50 ? 'text-amber-600' : 'text-rose-600';
    const emergencyColor = emergencyFundRatio >= 6 ? 'text-emerald-600' : emergencyFundRatio >= 3 ? 'text-blue-600' : 'text-rose-600';
    const investmentColor = investmentRate >= 15 ? 'text-emerald-600' : investmentRate >= 5 ? 'text-blue-600' : 'text-zinc-600';

    return (
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
            <MetricCard
                title="Tasarruf Oranı"
                value={formatPercentage(savingsRate)}
                subtext="Hedef: >%20"
                colorClass={savingsColor}
            />
            <MetricCard
                title="Borç / Gelir"
                value={formatPercentage(debtToIncomeRatio)}
                subtext="Hedef: <%30"
                colorClass={debtColor}
            />
            <MetricCard
                title="Acil Durum Fonu"
                value={`${emergencyFundRatio.toFixed(1)} Ay`}
                subtext="Hedef: 3-6 Ay"
                colorClass={emergencyColor}
            />
            <MetricCard
                title="Yatırım Oranı"
                value={formatPercentage(investmentRate)}
                subtext="Hedef: >%15"
                colorClass={investmentColor}
            />
        </div>
    );
};
