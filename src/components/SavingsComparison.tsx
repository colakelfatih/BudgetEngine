import React from 'react';
import { formatCurrency } from '../utils/budgetCalculations';

interface SavingsComparisonProps {
    monthlyTarget: number;
    monthlyActual: number;
    gap: number;
}

export const SavingsComparison: React.FC<SavingsComparisonProps> = ({ monthlyTarget, monthlyActual, gap }) => {
    const maxVal = Math.max(monthlyTarget, monthlyActual, 1);
    const targetPercent = (monthlyTarget / maxVal) * 100;
    const actualPercent = Math.max(0, (monthlyActual / maxVal) * 100); // Ensure no negative width

    const isOnTrack = monthlyActual >= monthlyTarget;
    const gapMessage = isOnTrack
        ? `Hedefin ${formatCurrency(gap)} üzerindesiniz!`
        : `Hedefe ulaşmak için ${formatCurrency(Math.abs(gap))} daha gerekli.`;

    return (
        <div className="rounded-xl border border-zinc-100 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Aylık Tasarruf Takibi</h3>

            <div className="space-y-6">
                {/* Target Bar */}
                <div>
                    <div className="mb-2 flex justify-between text-sm">
                        <span className="font-medium text-zinc-600 dark:text-zinc-400">Planlanan Hedef</span>
                        <span className="font-bold text-zinc-900 dark:text-zinc-100">{formatCurrency(monthlyTarget)}</span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                        <div
                            className="h-full rounded-full bg-blue-500"
                            style={{ width: `${targetPercent}%` }}
                        ></div>
                    </div>
                </div>

                {/* Actual Bar */}
                <div>
                    <div className="mb-2 flex justify-between text-sm">
                        <span className="font-medium text-zinc-600 dark:text-zinc-400">Gerçekleşen</span>
                        <span className={`font-bold ${monthlyActual >= 0 ? 'text-zinc-900 dark:text-zinc-100' : 'text-rose-600'}`}>
                            {formatCurrency(monthlyActual)}
                        </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                        <div
                            className={`h-full rounded-full transition-all duration-500 ${isOnTrack ? 'bg-emerald-500' : 'bg-amber-500'}`}
                            style={{ width: `${actualPercent}%` }}
                        ></div>
                    </div>
                </div>

                {/* Status Message */}
                <div className={`mt-4 rounded-lg p-3 text-sm font-medium ${isOnTrack
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400'
                        : 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400'
                    }`}>
                    {gapMessage}
                </div>
            </div>
        </div>
    );
};
