import React from 'react';

interface HealthScoreProps {
    score: 'A' | 'B' | 'C' | 'D';
    explanation: string;
    suggestions: string[];
}

export const HealthScore: React.FC<HealthScoreProps> = ({ score, explanation, suggestions }) => {
    const scoreColors = {
        A: 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800',
        B: 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800',
        C: 'bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-800',
        D: 'bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-900/30 dark:text-rose-400 dark:border-rose-800',
    };

    return (
        <div className="rounded-2xl bg-white p-6 shadow-sm border border-zinc-100 dark:bg-zinc-900 dark:border-zinc-800">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Financial Health Score</h3>
                <div className={`flex h-12 w-12 items-center justify-center rounded-full border-2 text-xl font-bold ${scoreColors[score]}`}>
                    {score}
                </div>
            </div>

            <p className="mb-4 text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {explanation}
            </p>

            <div className="space-y-2">
                <h4 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Suggestions:</h4>
                <ul className="list-inside list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                    {suggestions.map((suggestion, index) => (
                        <li key={index}>{suggestion}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
};
