import React from 'react';
import { RiskAlert } from '../types/budget';

interface RiskAlertsProps {
    alerts: RiskAlert[];
}

export const RiskAlerts: React.FC<RiskAlertsProps> = ({ alerts }) => {
    if (alerts.length === 0) return null;

    return (
        <div className="mb-6 space-y-3">
            {alerts.map((alert, index) => (
                <div
                    key={index}
                    className={`flex items-start gap-3 rounded-xl p-4 border ${alert.type === 'danger'
                            ? 'bg-rose-50 border-rose-100 text-rose-800 dark:bg-rose-900/20 dark:border-rose-800/30 dark:text-rose-300'
                            : 'bg-amber-50 border-amber-100 text-amber-800 dark:bg-amber-900/20 dark:border-amber-800/30 dark:text-amber-300'
                        }`}
                >
                    <div className="mt-0.5">
                        {alert.type === 'danger' ? (
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
                            </svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                                <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                            </svg>
                        )}
                    </div>
                    <div className="text-sm font-medium">{alert.message}</div>
                </div>
            ))}
        </div>
    );
};
