'use client';

import React, { useState, useMemo } from 'react';
import { BudgetInput } from '../types/budget';
import { calculateBudget, formatCurrency, formatPercentage } from '../utils/budgetCalculations';
import { InputSection, NumberInput } from './InputSection';
import { SummaryCard } from './SummaryCard';
import { HealthScore } from './HealthScore';
import { ComparisonChart } from './ComparisonChart';
import { ExpensePieChart } from './ExpensePieChart';
import { ProjectionLineChart } from './ProjectionLineChart';
import { SavingsComparison } from './SavingsComparison';
import { RiskAlerts } from './RiskAlerts';
import { KeyMetrics } from './KeyMetrics';

const initialInput: BudgetInput = {
    yearlySalary: 60000,
    yearlyExtra: 0,

    // Detailed Expenses
    monthlyHousing: 1500,
    monthlyUtilities: 300,
    monthlySubscriptions: 50,
    monthlyFood: 800,
    monthlyChild: 0,
    monthlyTransport: 200,
    monthlyEntertainment: 150,
    monthlyHealth: 100,
    monthlyOther: 150,

    oneTimeExpense: 2000,
    currentSavings: 5000,
    totalDebt: 10000,
    monthlyDebtPayment: 300,
    targetYearlySavings: 10000,
    householdSize: 1,
    riskTolerance: 3,
    currentMonth: 1,
    primaryAssetPercentage: 50,
    monthlyInvestments: 500,
};

export const BudgetEngine: React.FC = () => {
    const [input, setInput] = useState<BudgetInput>(initialInput);

    const summary = useMemo(() => calculateBudget(input), [input]);

    const updateInput = (key: keyof BudgetInput, value: number) => {
        setInput((prev) => ({ ...prev, [key]: value }));
    };

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-black p-4 md:p-8 font-sans">
            <div className="mx-auto max-w-7xl">
                <header className="mb-8 text-center md:text-left">
                    <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">BütçeMotoru</h1>
                    <p className="mt-2 text-zinc-600 dark:text-zinc-400">Kişisel finansal sağlık panonuz.</p>
                </header>

                <div className="grid gap-8 lg:grid-cols-12">
                    {/* Left Column: Inputs */}
                    <div className="lg:col-span-5 space-y-6">
                        <InputSection title="Gelir (Yıllık)">
                            <NumberInput
                                label="Yıllık Net Maaş (Toplam)"
                                value={input.yearlySalary}
                                onChange={(v) => updateInput('yearlySalary', v)}
                                prefix="₺"
                            />
                            <div className="text-xs text-zinc-500 text-right -mt-3 mb-3">
                                Aylık Ortalama: {formatCurrency(input.yearlySalary / 12)}
                            </div>
                            <NumberInput
                                label="Ek Gelir (Prim, Serbest Çalışma)"
                                value={input.yearlyExtra}
                                onChange={(v) => updateInput('yearlyExtra', v)}
                                prefix="₺"
                            />
                            <div className="text-xs text-zinc-500 text-right -mt-3 mb-3">
                                Aylık Ortalama: {formatCurrency(input.yearlyExtra / 12)}
                            </div>
                        </InputSection>

                        <InputSection title="Sabit Giderler (Aylık)">
                            <NumberInput
                                label="Konut (Kira/Kredi)"
                                value={input.monthlyHousing}
                                onChange={(v) => updateInput('monthlyHousing', v)}
                                prefix="₺"
                            />
                            <NumberInput
                                label="Faturalar (Elektrik, Su, İnternet)"
                                value={input.monthlyUtilities}
                                onChange={(v) => updateInput('monthlyUtilities', v)}
                                prefix="₺"
                            />
                            <NumberInput
                                label="Sağlık & Sigorta"
                                value={input.monthlyHealth}
                                onChange={(v) => updateInput('monthlyHealth', v)}
                                prefix="₺"
                            />
                            <NumberInput
                                label="Abonelikler (Netflix, Spotify vb.)"
                                value={input.monthlySubscriptions}
                                onChange={(v) => updateInput('monthlySubscriptions', v)}
                                prefix="₺"
                            />
                        </InputSection>

                        <InputSection title="Değişken Giderler (Aylık)">
                            <NumberInput
                                label="Gıda & Market"
                                value={input.monthlyFood}
                                onChange={(v) => updateInput('monthlyFood', v)}
                                prefix="₺"
                            />
                            <NumberInput
                                label="Çocuk & Eğitim"
                                value={input.monthlyChild}
                                onChange={(v) => updateInput('monthlyChild', v)}
                                prefix="₺"
                            />
                            <NumberInput
                                label="Ulaşım (Benzin, Toplu Taşıma)"
                                value={input.monthlyTransport}
                                onChange={(v) => updateInput('monthlyTransport', v)}
                                prefix="₺"
                            />
                            <NumberInput
                                label="Eğlence & Hobi"
                                value={input.monthlyEntertainment}
                                onChange={(v) => updateInput('monthlyEntertainment', v)}
                                prefix="₺"
                            />
                            <NumberInput
                                label="Diğer"
                                value={input.monthlyOther}
                                onChange={(v) => updateInput('monthlyOther', v)}
                                prefix="₺"
                            />
                            <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800">
                                <NumberInput
                                    label="Planlanan Tek Seferlik Harcama (Yıllık)"
                                    value={input.oneTimeExpense}
                                    onChange={(v) => updateInput('oneTimeExpense', v)}
                                    prefix="₺"
                                />
                            </div>
                        </InputSection>

                        <InputSection title="Birikim & Borç">
                            <NumberInput
                                label="Aylık Düzenli Yatırım (BES, Altın vb.)"
                                value={input.monthlyInvestments}
                                onChange={(v) => updateInput('monthlyInvestments', v)}
                                prefix="₺"
                            />
                            <NumberInput
                                label="Mevcut Toplam Birikim"
                                value={input.currentSavings}
                                onChange={(v) => updateInput('currentSavings', v)}
                                prefix="₺"
                            />
                            <NumberInput
                                label="Toplam Borç Tutarı"
                                value={input.totalDebt}
                                onChange={(v) => updateInput('totalDebt', v)}
                                prefix="₺"
                            />
                            <NumberInput
                                label="Aylık Borç Ödemesi"
                                value={input.monthlyDebtPayment}
                                onChange={(v) => updateInput('monthlyDebtPayment', v)}
                                prefix="₺"
                            />
                        </InputSection>

                        <InputSection title="Hedefler & Risk">
                            <NumberInput
                                label="Hedeflenen Yıllık Birikim"
                                value={input.targetYearlySavings}
                                onChange={(v) => updateInput('targetYearlySavings', v)}
                                prefix="₺"
                            />
                            <NumberInput
                                label="Hane Halkı Büyüklüğü"
                                value={input.householdSize}
                                onChange={(v) => updateInput('householdSize', v)}
                            />
                            <NumberInput
                                label="Bulunduğumuz Ay (1-12)"
                                value={input.currentMonth}
                                onChange={(v) => updateInput('currentMonth', Math.min(12, Math.max(1, v)))}
                            />
                            <NumberInput
                                label="En Büyük Varlık Oranı (%)"
                                value={input.primaryAssetPercentage}
                                onChange={(v) => updateInput('primaryAssetPercentage', Math.min(100, Math.max(0, v)))}
                                suffix="%"
                            />

                            <div className="flex flex-col pt-2">
                                <label className="mb-2 text-sm font-medium text-zinc-600 dark:text-zinc-400">
                                    Risk Toleransı (1-5): {input.riskTolerance}
                                </label>
                                <input
                                    type="range"
                                    min="1"
                                    max="5"
                                    step="1"
                                    value={input.riskTolerance}
                                    onChange={(e) => updateInput('riskTolerance', parseInt(e.target.value))}
                                    className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-zinc-200 dark:bg-zinc-700 accent-blue-600"
                                />
                                <div className="mt-1 flex justify-between text-xs text-zinc-500">
                                    <span>Düşük</span>
                                    <span>Yüksek</span>
                                </div>
                            </div>
                        </InputSection>
                    </div>

                    {/* Right Column: Summary */}
                    <div className="lg:col-span-7 space-y-6">
                        <RiskAlerts alerts={summary.alerts} />

                        {/* Top Summary Cards */}
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            <SummaryCard
                                title="Toplam Gelir"
                                value={formatCurrency(summary.totalYearlyIncome)}
                                color="blue"
                            />
                            <SummaryCard
                                title="Toplam Gider"
                                value={formatCurrency(summary.totalYearlyExpenses)}
                                color="red"
                            />
                            <SummaryCard
                                title="Net Sonuç"
                                value={formatCurrency(summary.netResult)}
                                color={summary.netResult >= 0 ? 'green' : 'red'}
                                subtitle={summary.netResult >= 0 ? 'Fazla' : 'Açık'}
                            />
                        </div>

                        {/* Key Financial Metrics */}
                        <KeyMetrics
                            savingsRate={summary.savingsRate}
                            debtToIncomeRatio={summary.debtToIncomeRatio}
                            emergencyFundRatio={summary.emergencyFundRatio}
                            investmentRate={summary.investmentRate}
                        />

                        {/* Savings Goal Status */}
                        <div className={`rounded-xl border p-5 ${summary.savingsTargetReachable ? 'bg-emerald-50 border-emerald-100 dark:bg-emerald-900/20 dark:border-emerald-800/30' : 'bg-orange-50 border-orange-100 dark:bg-orange-900/20 dark:border-orange-800/30'}`}>
                            <h4 className={`font-medium ${summary.savingsTargetReachable ? 'text-emerald-800 dark:text-emerald-300' : 'text-orange-800 dark:text-orange-300'}`}>
                                Birikim Hedefi: {summary.savingsTargetMessage}
                            </h4>
                        </div>

                        {/* Charts Section */}
                        <div className="space-y-6">
                            <ComparisonChart income={summary.totalYearlyIncome} expenses={summary.totalYearlyExpenses} />
                            <ExpensePieChart items={summary.expenseBreakdown} />
                        </div>

                        {/* Monthly Savings Comparison */}
                        <SavingsComparison
                            monthlyTarget={summary.monthlySavingsTarget}
                            monthlyActual={summary.monthlyActualSavings}
                            gap={summary.monthlySavingsGap}
                        />

                        <ProjectionLineChart points={summary.savingsProjection} />

                        {/* Health Score */}
                        <HealthScore
                            score={summary.healthScore}
                            explanation={summary.healthScoreExplanation}
                            suggestions={summary.healthScoreSuggestions}
                        />

                        {/* Detailed Analysis Grid */}
                        <div className="grid gap-6 md:grid-cols-2">
                            {/* Emergency Fund Analysis */}
                            <div className="rounded-2xl bg-white p-6 shadow-sm border border-zinc-100 dark:bg-zinc-900 dark:border-zinc-800">
                                <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Acil Durum Fonu</h3>
                                <div className="space-y-4">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-zinc-500">Önerilen (3-6 ay)</span>
                                        <span className="font-medium text-zinc-900 dark:text-zinc-100">
                                            {formatCurrency(summary.emergencyFundMin)} - {formatCurrency(summary.emergencyFundMax)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-zinc-500">Mevcut Birikim</span>
                                        <span className="font-medium text-zinc-900 dark:text-zinc-100">
                                            {formatCurrency(input.currentSavings)}
                                        </span>
                                    </div>
                                    <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800">
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Durum</span>
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${summary.emergencyFundStatus === 'adequate'
                                                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                                                : summary.emergencyFundStatus === 'surplus'
                                                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                                                    : 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400'
                                                }`}>
                                                {summary.emergencyFundStatus === 'adequate' ? 'YETERLİ' : summary.emergencyFundStatus === 'surplus' ? 'FAZLA' : 'EKSİK'}
                                            </span>
                                        </div>
                                        {summary.emergencyFundStatus === 'gap' && (
                                            <p className="mt-2 text-xs text-rose-600 dark:text-rose-400">
                                                {formatCurrency(summary.emergencyFundGapOrSurplus)} kadar eksiğiniz var.
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Debt Analysis */}
                            <div className="rounded-2xl bg-white p-6 shadow-sm border border-zinc-100 dark:bg-zinc-900 dark:border-zinc-800">
                                <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Borç Analizi</h3>
                                <div className="space-y-4">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-zinc-500">Borç/Gelir (Yıllık)</span>
                                        <span className="font-medium text-zinc-900 dark:text-zinc-100">
                                            {formatPercentage(summary.debtToIncomeRatio)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-zinc-500">Aylık Ödeme Yükü</span>
                                        <span className="font-medium text-zinc-900 dark:text-zinc-100">
                                            {formatPercentage(summary.monthlyDebtToIncomeRatio)}
                                        </span>
                                    </div>
                                    <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800">
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Borç Yükü</span>
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${summary.debtLoadLabel === 'Low'
                                                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                                                : summary.debtLoadLabel === 'Medium'
                                                    ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                                                    : 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400'
                                                }`}>
                                                {summary.debtLoadLabel === 'Low' ? 'DÜŞÜK' : summary.debtLoadLabel === 'Medium' ? 'ORTA' : 'YÜKSEK'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
