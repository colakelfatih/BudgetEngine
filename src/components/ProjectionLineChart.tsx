import React from 'react';
import { ProjectionPoint } from '../types/budget';
import { formatCurrency } from '../utils/budgetCalculations';

interface ProjectionLineChartProps {
    points: ProjectionPoint[];
}

export const ProjectionLineChart: React.FC<ProjectionLineChartProps> = ({ points }) => {
    if (points.length === 0) return null;

    const maxAmount = Math.max(...points.map(p => p.amount));
    const minAmount = Math.min(...points.map(p => p.amount));
    const range = maxAmount - minAmount || 1;

    // SVG dimensions
    const width = 100;
    const height = 50;
    const padding = 5;

    // Generate path data
    const pathData = points.map((point, index) => {
        const x = (index / (points.length - 1)) * (width - padding * 2) + padding;
        const normalizedY = (point.amount - minAmount) / range;
        const y = height - padding - (normalizedY * (height - padding * 2));
        return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');

    return (
        <div className="rounded-xl border border-zinc-100 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Gelecek 10 Yıl Projeksiyonu</h3>
            <p className="mb-6 text-sm text-zinc-500">Mevcut birikim ve yıllık net sonuç ile tahmini büyüme (%5 getiri).</p>

            <div className="relative w-full aspect-[2/1]">
                <svg viewBox={`0 0 ${width} ${height}`} className="h-full w-full overflow-visible">
                    {/* Grid lines */}
                    <line x1="0" y1={height - padding} x2={width} y2={height - padding} stroke="currentColor" className="text-zinc-200 dark:text-zinc-700" strokeWidth="0.5" />

                    {/* Line */}
                    <path
                        d={pathData}
                        fill="none"
                        stroke="#3b82f6"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="drop-shadow-md"
                    />

                    {/* Points */}
                    {points.map((point, index) => {
                        const x = (index / (points.length - 1)) * (width - padding * 2) + padding;
                        const normalizedY = (point.amount - minAmount) / range;
                        const y = height - padding - (normalizedY * (height - padding * 2));

                        // Only show first, middle and last points to avoid clutter
                        if (index === 0 || index === points.length - 1 || index === Math.floor(points.length / 2)) {
                            return (
                                <g key={index} className="group">
                                    <circle cx={x} cy={y} r="1.5" className="fill-blue-500 stroke-white dark:stroke-zinc-900" strokeWidth="0.5" />
                                    <text
                                        x={x}
                                        y={y - 3}
                                        fontSize="3"
                                        textAnchor="middle"
                                        className="fill-zinc-600 dark:fill-zinc-400 font-medium"
                                    >
                                        {formatCurrency(point.amount)}
                                    </text>
                                    <text
                                        x={x}
                                        y={height + 3}
                                        fontSize="2.5"
                                        textAnchor="middle"
                                        className="fill-zinc-400 dark:fill-zinc-500"
                                    >
                                        {point.year}
                                    </text>
                                </g>
                            );
                        }
                        return null;
                    })}
                </svg>
            </div>
        </div>
    );
};
