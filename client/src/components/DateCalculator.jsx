import React, { useState, useEffect } from 'react';
import { Calendar, Clock, ArrowRight, RotateCcw } from 'lucide-react';

const DateCalculator = () => {
    const [mode, setMode] = useState('difference'); // 'difference' or 'add'

    // Difference Mode State
    const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
    const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
    const [diffResult, setDiffResult] = useState({ years: 0, months: 0, days: 0 });

    // Add/Subtract Mode State
    const [baseDate, setBaseDate] = useState(new Date().toISOString().split('T')[0]);
    const [operation, setOperation] = useState('add'); // 'add' or 'subtract'
    const [yearsToAdd, setYearsToAdd] = useState(0);
    const [monthsToAdd, setMonthsToAdd] = useState(0);
    const [daysToAdd, setDaysToAdd] = useState(0);
    const [resultDate, setResultDate] = useState('');

    // Calculate Difference
    useEffect(() => {
        const start = new Date(startDate);
        const end = new Date(endDate);

        // Simple difference in time
        const diffTime = Math.abs(end - start);
        const diffDaysTotal = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        // More detailed Y/M/D calculation
        let years = end.getFullYear() - start.getFullYear();
        let months = end.getMonth() - start.getMonth();
        let days = end.getDate() - start.getDate();

        // Adjust if end month/day is before start
        if (days < 0) {
            months--;
            // Get days in previous month
            const prevMonth = new Date(end.getFullYear(), end.getMonth(), 0);
            days += prevMonth.getDate();
        }
        if (months < 0) {
            years--;
            months += 12;
        }

        setDiffResult({ years: Math.abs(years), months: Math.abs(months), days: Math.abs(days), totalDays: diffDaysTotal });
    }, [startDate, endDate]);

    // Calculate addition/subtraction
    useEffect(() => {
        const date = new Date(baseDate);
        const multiplier = operation === 'add' ? 1 : -1;

        date.setFullYear(date.getFullYear() + (yearsToAdd * multiplier));
        date.setMonth(date.getMonth() + (monthsToAdd * multiplier));
        date.setDate(date.getDate() + (daysToAdd * multiplier));

        setResultDate(date.toDateString());
    }, [baseDate, operation, yearsToAdd, monthsToAdd, daysToAdd]);

    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in custom-scrollbar">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/50">
                <div className="flex items-center gap-3 mb-8">
                    <Calendar className="text-purple-500" size={32} />
                    <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Date Calculator</h2>
                </div>

                {/* Mode Tabs */}
                <div className="flex p-1 bg-gray-100 dark:bg-gray-700/50 rounded-xl mb-8">
                    <button
                        onClick={() => setMode('difference')}
                        className={`flex-1 py-2 px-4 rounded-lg font-bold transition-all flex justify-center items-center gap-2 ${mode === 'difference' ? 'bg-white dark:bg-gray-600 shadow-md text-purple-600 dark:text-purple-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
                    >
                        <ArrowRight size={18} /> Date Difference
                    </button>
                    <button
                        onClick={() => setMode('add')}
                        className={`flex-1 py-2 px-4 rounded-lg font-bold transition-all flex justify-center items-center gap-2 ${mode === 'add' ? 'bg-white dark:bg-gray-600 shadow-md text-purple-600 dark:text-purple-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
                    >
                        <Clock size={18} /> Add / Subtract
                    </button>
                </div>

                {mode === 'difference' ? (
                    <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Start Date</label>
                                <div className="relative group">
                                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-purple-500 transition-colors pointer-events-none" size={20} />
                                    <input
                                        type="date"
                                        value={startDate}
                                        onChange={(e) => setStartDate(e.target.value)}
                                        className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-lg font-bold outline-none focus:ring-2 focus:ring-purple-500 transition-all shadow-sm hover:border-purple-300 dark:hover:border-purple-700 cursor-pointer"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-500 dark:text-gray-400">End Date</label>
                                <div className="relative group">
                                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-purple-500 transition-colors pointer-events-none" size={20} />
                                    <input
                                        type="date"
                                        value={endDate}
                                        onChange={(e) => setEndDate(e.target.value)}
                                        className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-lg font-bold outline-none focus:ring-2 focus:ring-purple-500 transition-all shadow-sm hover:border-purple-300 dark:hover:border-purple-700 cursor-pointer"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl p-8 text-white text-center shadow-lg">
                            <div className="text-sm opacity-80 mb-2 uppercase tracking-wide font-semibold">Time Duration</div>
                            <div className="text-4xl font-extrabold tracking-tight mb-2">
                                {diffResult.years}y {diffResult.months}m {diffResult.days}d
                            </div>
                            <div className="text-lg opacity-90">
                                or {diffResult.totalDays} total days
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Start Date</label>
                            <div className="relative group">
                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-purple-500 transition-colors pointer-events-none" size={20} />
                                <input
                                    type="date"
                                    value={baseDate}
                                    onChange={(e) => setBaseDate(e.target.value)}
                                    className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-lg font-bold outline-none focus:ring-2 focus:ring-purple-500 transition-all shadow-sm hover:border-purple-300 dark:hover:border-purple-700 cursor-pointer"
                                />
                            </div>
                        </div>

                        <div className="flex gap-4 p-1 bg-gray-100 dark:bg-gray-700/50 rounded-xl">
                            <button
                                onClick={() => setOperation('add')}
                                className={`flex-1 py-2 rounded-lg font-bold transition-all ${operation === 'add' ? 'bg-white dark:bg-gray-600 shadow text-green-600' : 'text-gray-500'}`}
                            >
                                Add
                            </button>
                            <button
                                onClick={() => setOperation('subtract')}
                                className={`flex-1 py-2 rounded-lg font-bold transition-all ${operation === 'subtract' ? 'bg-white dark:bg-gray-600 shadow text-red-600' : 'text-gray-500'}`}
                            >
                                Subtract
                            </button>
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-gray-500 uppercase">Years</label>
                                <input
                                    type="number"
                                    min="0"
                                    value={yearsToAdd}
                                    onChange={(e) => setYearsToAdd(parseInt(e.target.value) || 0)}
                                    className="w-full p-3 text-center rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 font-bold"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-gray-500 uppercase">Months</label>
                                <input
                                    type="number"
                                    min="0"
                                    value={monthsToAdd}
                                    onChange={(e) => setMonthsToAdd(parseInt(e.target.value) || 0)}
                                    className="w-full p-3 text-center rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 font-bold"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-gray-500 uppercase">Days</label>
                                <input
                                    type="number"
                                    min="0"
                                    value={daysToAdd}
                                    onChange={(e) => setDaysToAdd(parseInt(e.target.value) || 0)}
                                    className="w-full p-3 text-center rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 font-bold"
                                />
                            </div>
                        </div>

                        <div className="bg-gray-100 dark:bg-gray-700/50 rounded-2xl p-6 text-center border border-gray-200 dark:border-gray-600">
                            <div className="text-sm text-gray-500 dark:text-gray-400 mb-1 uppercase tracking-wide font-semibold">Result Date</div>
                            <div className="text-3xl font-bold text-gray-800 dark:text-white">
                                {resultDate}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DateCalculator;
