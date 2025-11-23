import React from 'react';
import { ExpenseItem } from '../types/budget';
import { formatPercentage } from '../utils/budgetCalculations';

interface ExpensePieChartProps {
    items: ExpenseItem[];
}

export const ExpensePieChart: React.FC<ExpensePieChartProps> = ({ items }) => {
    // Calculate conic gradient segments
    let currentAngle = 0;
    const gradientSegments = items.map((item) => {
        const start = currentAngle;
        const end = currentAngle + (item.percentage / 100) * 360;
        currentAngle = end;
        return `${item.color} ${start}deg ${end}deg`;
    });

    const gradient = `conic-gradient(${gradientSegments.join(', ')})`;

    return (
        <div className="rounded-xl border border-zinc-100 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="mb-6 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Gider Dağılımı</h3>

            <div className="flex flex-col items-center sm:flex-row sm:justify-around">
                {/* Pie Chart */}
                <div
                    className="relative h-48 w-48 rounded-full shadow-inner"
                    style={{ background: items.length > 0 ? gradient : '#e5e7eb' }}
                >
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="h-32 w-32 rounded-full bg-white dark:bg-zinc-900"></div>
                    </div>
                </div>

                {/* Legend */}
                <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-2 sm:mt-0">
                    {items.map((item) => (
                        <div key={item.category} className="flex items-center gap-2">
                            <div
                                className="h-3 w-3 rounded-full"
                                style={{ backgroundColor: item.color }}
                            ></div>
                            <div className="text-sm text-zinc-600 dark:text-zinc-400">
                                <span className="font-medium text-zinc-900 dark:text-zinc-100">{item.category}</span>
                                <span className="ml-1 text-xs opacity-75">({formatPercentage(item.percentage)})</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
