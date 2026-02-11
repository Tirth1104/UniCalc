import React, { useState, useEffect } from 'react';
import { Network, ArrowRight, Download, Clock, HardDrive, Wifi, Plus, Minus } from 'lucide-react';
import useCalculatorStore from '../store/useCalculatorStore';

const NumberInput = ({ value, onChange, min = 0, className = "" }) => {
    const handleStep = (increment) => {
        const current = parseFloat(value) || 0;
        const newValue = Math.max(min, current + increment);
        onChange({ target: { value: newValue.toString() } });
    };

    return (
        <div className={`relative flex items-center ${className}`}>
            <button
                type="button"
                onClick={() => handleStep(-1)}
                className="absolute left-2 p-1 text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors z-10"
            >
                <Minus size={16} />
            </button>
            <input
                type="number"
                min={min}
                value={value}
                onChange={onChange}
                className="w-full pl-10 pr-10 py-3 text-center rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-lg font-bold focus:ring-2 focus:ring-blue-500 outline-none appearance-none"
            />
            <button
                type="button"
                onClick={() => handleStep(1)}
                className="absolute right-2 p-1 text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors z-10"
            >
                <Plus size={16} />
            </button>
        </div>
    );
};

const DataCalculator = () => {
    const [mode, setMode] = useState('converter'); // 'converter' or 'download'

    // Converter State
    const [amount, setAmount] = useState('1');
    const [fromUnit, setFromUnit] = useState('GB');
    const [toUnit, setToUnit] = useState('MB');
    const [convertedResult, setConvertedResult] = useState('');

    // Download Time State
    const [fileSize, setFileSize] = useState('10');
    const [itemSizeUnit, setItemSizeUnit] = useState('GB');
    const [speed, setSpeed] = useState('100');
    const [speedUnit, setSpeedUnit] = useState('Mbps');
    const [downloadTime, setDownloadTime] = useState('');

    const units = {
        'bit': 1 / 8,
        'Byte': 1,
        'KB': 1024,
        'MB': 1024 * 1024,
        'GB': 1024 * 1024 * 1024,
        'TB': 1024 * 1024 * 1024 * 1024,
        'PB': 1024 * 1024 * 1024 * 1024 * 1024
    };

    // Converter Logic
    useEffect(() => {
        const val = parseFloat(amount);
        if (isNaN(val)) {
            setConvertedResult('---');
            return;
        }

        const fromVal = units[fromUnit];
        const toVal = units[toUnit];
        const result = (val * fromVal) / toVal;

        let formatted = result;
        if (result < 0.0001 || result > 1000000) {
            formatted = result.toExponential(4);
        } else {
            formatted = parseFloat(result.toFixed(6));
        }
        setConvertedResult(formatted);
    }, [amount, fromUnit, toUnit]);

    // Download Time Logic
    useEffect(() => {
        const sizeVal = parseFloat(fileSize);
        const speedVal = parseFloat(speed);

        if (isNaN(sizeVal) || isNaN(speedVal)) {
            setDownloadTime('---');
            return;
        }

        // Convert everything to bits for calculation
        // File Size to bits
        const sizeInBytes = sizeVal * units[itemSizeUnit];
        const sizeInBits = sizeInBytes * 8;

        // Speed to bits per second
        let speedInBps = speedVal;
        if (speedUnit === 'Kbps') speedInBps = speedVal * 1000;
        if (speedUnit === 'Mbps') speedInBps = speedVal * 1000 * 1000;
        if (speedUnit === 'Gbps') speedInBps = speedVal * 1000 * 1000 * 1000;

        if (speedInBps > 0) {
            const seconds = sizeInBits / speedInBps;

            // Time constants in seconds
            const MINUTE = 60;
            const HOUR = MINUTE * 60;
            const DAY = HOUR * 24;
            const WEEK = DAY * 7;
            const MONTH = DAY * 30.44; // Approx
            const YEAR = DAY * 365.25;
            const DECADE = YEAR * 10;
            const CENTURY = YEAR * 100;
            const MILLENNIUM = YEAR * 1000;

            const units = [
                { label: 'millennium', val: MILLENNIUM },
                { label: 'century', val: CENTURY },
                { label: 'decade', val: DECADE },
                { label: 'year', val: YEAR },
                { label: 'month', val: MONTH },
                { label: 'week', val: WEEK },
                { label: 'day', val: DAY },
                { label: 'hour', val: HOUR },
                { label: 'minute', val: MINUTE },
                { label: 'second', val: 1 }
            ];

            const parts = [];
            let remaining = seconds;

            for (const unit of units) {
                if (remaining >= unit.val) {
                    const count = Math.floor(remaining / unit.val);
                    remaining %= unit.val;

                    let label = unit.label;
                    if (count > 1) {
                        if (label === 'millennium') label = 'millennia';
                        else if (label === 'century') label = 'centuries';
                        else label += 's';
                    }
                    parts.push(`${count} ${label}`);
                }
            }

            // Show top 2 most significant units to avoid "1 millennium ... 5 seconds" clutter
            // Unless it's just seconds/minutes where we might want precision
            const finalStr = parts.length > 0 ? parts.slice(0, 2).join(' ') : '0s';
            setDownloadTime(finalStr);
        } else {
            setDownloadTime('Infinite');
        }
    }, [fileSize, itemSizeUnit, speed, speedUnit]);

    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in custom-scrollbar">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/50">
                <div className="flex items-center gap-3 mb-8">
                    <Network className="text-blue-500" size={32} />
                    <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Data & Bandwidth</h2>
                </div>

                {/* Mode Tabs */}
                <div className="flex p-1 bg-gray-100 dark:bg-gray-700/50 rounded-xl mb-8">
                    <button
                        onClick={() => setMode('converter')}
                        className={`flex-1 py-2 px-4 rounded-lg font-bold transition-all flex justify-center items-center gap-2 ${mode === 'converter' ? 'bg-white dark:bg-gray-600 shadow-md text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
                    >
                        <HardDrive size={18} /> Unit Converter
                    </button>
                    <button
                        onClick={() => setMode('download')}
                        className={`flex-1 py-2 px-4 rounded-lg font-bold transition-all flex justify-center items-center gap-2 ${mode === 'download' ? 'bg-white dark:bg-gray-600 shadow-md text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
                    >
                        <Download size={18} /> Download Time
                    </button>
                </div>

                {mode === 'converter' ? (
                    <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                        <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] gap-4 items-center">
                            {/* FROM */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-500 dark:text-gray-400">From</label>
                                <div className="flex gap-2">
                                    <NumberInput
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        className="w-full"
                                    />
                                    <select
                                        value={fromUnit}
                                        onChange={(e) => setFromUnit(e.target.value)}
                                        className="p-3 rounded-xl bg-gray-100 dark:bg-gray-700 border-none font-semibold cursor-pointer outline-none"
                                    >
                                        {Object.keys(units).map(u => <option key={u} value={u}>{u}</option>)}
                                    </select>
                                </div>
                            </div>

                            <ArrowRight className="hidden md:block text-gray-400" size={24} />

                            {/* TO */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-500 dark:text-gray-400">To</label>
                                <div className="flex gap-2">
                                    <div className="w-full p-3 rounded-xl bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-lg font-bold text-blue-600 dark:text-blue-400 flex items-center justify-center overflow-hidden">
                                        {convertedResult}
                                    </div>
                                    <select
                                        value={toUnit}
                                        onChange={(e) => setToUnit(e.target.value)}
                                        className="p-3 rounded-xl bg-gray-100 dark:bg-gray-700 border-none font-semibold cursor-pointer outline-none"
                                    >
                                        {Object.keys(units).map(u => <option key={u} value={u}>{u}</option>)}
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* File Size */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-500 dark:text-gray-400">File Size</label>
                                <div className="flex gap-2">
                                    <NumberInput
                                        value={fileSize}
                                        onChange={(e) => setFileSize(e.target.value)}
                                        className="w-full"
                                    />
                                    <select
                                        value={itemSizeUnit}
                                        onChange={(e) => setItemSizeUnit(e.target.value)}
                                        className="p-3 rounded-xl bg-gray-100 dark:bg-gray-700 border-none font-semibold cursor-pointer outline-none"
                                    >
                                        {['Byte', 'KB', 'MB', 'GB', 'TB', 'PB'].map(u => <option key={u} value={u}>{u}</option>)}
                                    </select>
                                </div>
                            </div>

                            {/* Internet Speed */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Internet Speed</label>
                                <div className="flex gap-2">
                                    <NumberInput
                                        value={speed}
                                        onChange={(e) => setSpeed(e.target.value)}
                                        className="w-full"
                                    />
                                    <select
                                        value={speedUnit}
                                        onChange={(e) => setSpeedUnit(e.target.value)}
                                        className="p-3 rounded-xl bg-gray-100 dark:bg-gray-700 border-none font-semibold cursor-pointer outline-none"
                                    >
                                        {['Kbps', 'Mbps', 'Gbps'].map(u => <option key={u} value={u}>{u}</option>)}
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Result */}
                        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-6 text-white text-center shadow-lg">
                            <div className="flex items-center justify-center gap-2 mb-2 opacity-90">
                                <Clock size={20} />
                                <span className="font-medium">Estimated Time</span>
                            </div>
                            <div className="text-4xl font-extrabold tracking-tight">
                                {downloadTime}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DataCalculator;
