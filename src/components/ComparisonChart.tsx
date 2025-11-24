import React from 'react';
import { formatCurrency } from '../utils/budgetCalculations';

interface ComparisonChartProps {
    income: number;
    expenses: number;
}

export const ComparisonChart: React.FC<ComparisonChartProps> = ({ income, expenses }) => {
    const safeIncome = Number(income) || 0;
    const safeExpenses = Number(expenses) || 0;
    const max = Math.max(safeIncome, safeExpenses, 1);

    const incomeWidth = (safeIncome / max) * 100;
    const expensesWidth = (safeExpenses / max) * 100;

    return (
        <div className="rounded-xl border border-zinc-100 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="mb-6 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Gelir vs Gider Karşılaştırması</h3>

            <div className="space-y-6">
                {/* Income Bar */}
                <div>
                    <div className="mb-2 flex justify-between text-sm">
                        <span className="font-medium text-zinc-600 dark:text-zinc-400">Toplam Gelir</span>
                        <span className="font-bold text-blue-600 dark:text-blue-400">{formatCurrency(safeIncome)}</span>
                    </div>
                    <div className="h-4 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                        <div
                            className="h-full rounded-full bg-blue-500 transition-all duration-500"
                            style={{ width: `${Math.max(incomeWidth, 1)}%` }}
                        ></div>
                    </div>
                </div>

                {/* Expenses Bar */}
                <div>
                    <div className="mb-2 flex justify-between text-sm">
                        <span className="font-medium text-zinc-600 dark:text-zinc-400">Toplam Gider</span>
                        <span className="font-bold text-rose-600 dark:text-rose-400">{formatCurrency(safeExpenses)}</span>
                    </div>
                    <div className="h-4 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                        <div
                            className="h-full rounded-full bg-rose-500 transition-all duration-500"
                            style={{ width: `${Math.max(expensesWidth, 1)}%` }}
                        ></div>
                    </div>
                </div>
            </div>
        </div>
    );
};
