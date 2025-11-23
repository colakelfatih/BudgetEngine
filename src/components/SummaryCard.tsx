import React from 'react';

interface SummaryCardProps {
    title: string;
    value: string;
    subtitle?: string;
    highlight?: boolean;
    color?: 'default' | 'green' | 'red' | 'blue';
}

export const SummaryCard: React.FC<SummaryCardProps> = ({ title, value, subtitle, highlight = false, color = 'default' }) => {
    const colorClasses = {
        default: 'bg-white dark:bg-zinc-900 border-zinc-100 dark:border-zinc-800',
        green: 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-100 dark:border-emerald-800/30',
        red: 'bg-rose-50 dark:bg-rose-900/20 border-rose-100 dark:border-rose-800/30',
        blue: 'bg-blue-50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-800/30',
    };

    const valueColorClasses = {
        default: 'text-zinc-900 dark:text-zinc-100',
        green: 'text-emerald-700 dark:text-emerald-400',
        red: 'text-rose-700 dark:text-rose-400',
        blue: 'text-blue-700 dark:text-blue-400',
    };

    return (
        <div className={`rounded-xl border p-5 shadow-sm ${colorClasses[color]}`}>
            <h4 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{title}</h4>
            <div className={`mt-2 text-2xl font-bold ${valueColorClasses[color]}`}>
                {value}
            </div>
            {subtitle && (
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                    {subtitle}
                </p>
            )}
        </div>
    );
};
