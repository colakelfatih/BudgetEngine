import React from 'react';

interface InputSectionProps {
    title: string;
    children: React.ReactNode;
}

export const InputSection: React.FC<InputSectionProps> = ({ title, children }) => {
    return (
        <div className="mb-8 rounded-2xl bg-white p-6 shadow-sm border border-zinc-100 dark:bg-zinc-900 dark:border-zinc-800">
            <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">{title}</h3>
            <div className="space-y-4">
                {children}
            </div>
        </div>
    );
};

interface NumberInputProps {
    label: string;
    value: number;
    onChange: (value: number) => void;
    prefix?: string;
    suffix?: string;
}

import { formatCurrency } from '../utils/budgetCalculations';

// ... InputSection component remains same ...

export const NumberInput: React.FC<NumberInputProps> = ({ label, value, onChange, prefix, suffix }) => {
    const [isFocused, setIsFocused] = React.useState(false);
    const [localValue, setLocalValue] = React.useState('');

    React.useEffect(() => {
        if (!isFocused) {
            // Format with dots for thousands, no currency symbol if prefix is present
            // We use formatCurrency but strip the symbol if needed, or just use Intl directly
            // Actually formatCurrency adds '₺' or '$'. We just want the number formatting.
            // Let's use a custom formatter here for just the number part.
            const formatted = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 0 }).format(value);
            setLocalValue(formatted);
        }
    }, [value, isFocused]);

    const handleFocus = () => {
        setIsFocused(true);
        setLocalValue(value.toString());
    };

    const handleBlur = () => {
        setIsFocused(false);
        // useEffect will handle re-formatting
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value;
        setLocalValue(raw);

        // Remove non-digits (and keep minus if needed, but usually positive here)
        const numberString = raw.replace(/[^0-9]/g, '');
        const parsed = parseFloat(numberString);

        if (!isNaN(parsed)) {
            onChange(parsed);
        } else if (numberString === '') {
            onChange(0);
        }
    };

    return (
        <div className="flex flex-col">
            <label className="mb-1 text-sm font-medium text-zinc-600 dark:text-zinc-400">{label}</label>
            <div className="relative">
                {prefix && (
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400">
                        {prefix}
                    </span>
                )}
                <input
                    type="text"
                    inputMode="numeric"
                    value={localValue}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    onChange={handleChange}
                    className={`w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-zinc-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 ${prefix ? 'pl-8' : ''
                        } ${suffix ? 'pr-8' : ''}`}
                />
                {suffix && (
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400">
                        {suffix}
                    </span>
                )}
            </div>
        </div>
    );
};
