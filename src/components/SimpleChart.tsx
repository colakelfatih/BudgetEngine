import React from 'react';
import { formatCurrency } from '../utils/budgetCalculations';

interface SimpleChartProps {
    income: number;
    expenses: number;
}

export const SimpleChart: React.FC<SimpleChartProps> = ({ income, expenses }) => {
    const safeIncome = Number(income) || 0;
    const safeExpenses = Number(expenses) || 0;
    const max = Math.max(safeIncome, safeExpenses, 1); // Avoid division by zero
    const incomeHeight = (safeIncome / max) * 100;
    const expensesHeight = (safeExpenses / max) * 100;

    return (
        <div className="rounded-xl border border-zinc-100 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="mb-6 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Gelir vs Gider</h3>
            <div className="flex h-48 items-end justify-center gap-8 sm:gap-16">
                {/* Income Bar */}
                <div className="group relative flex w-16 flex-col items-center justify-end sm:w-24">
                    <div className="mb-2 text-sm font-bold text-blue-600 dark:text-blue-400">
                        {formatCurrency(safeIncome)}
                    </div>
                    <div
                        className="w-full rounded-t-lg bg-blue-500 transition-all duration-500 dark:bg-blue-600"
                        style={{ height: `${Math.max(incomeHeight, 1)}%` }}
                    ></div>
                    <div className="mt-2 text-sm font-medium text-zinc-600 dark:text-zinc-400">Gelir</div>
                </div>

                {/* Expenses Bar */}
                <div className="group relative flex w-16 flex-col items-center justify-end sm:w-24">
                    <div className="mb-2 text-sm font-bold text-rose-600 dark:text-rose-400">
                        {formatCurrency(safeExpenses)}
                    </div>
                    <div
                        className="w-full rounded-t-lg bg-rose-500 transition-all duration-500 dark:bg-rose-600"
                        style={{ height: `${Math.max(expensesHeight, 1)}%` }}
                    ></div>
                    <div className="mt-2 text-sm font-medium text-zinc-600 dark:text-zinc-400">Gider</div>
                </div>
            </div>
        </div>
    );
};
