import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Display from '../components/Display';
import Keypad from '../components/Keypad';
import HistoryTape from '../components/HistoryTape';
import Graph from '../components/Graph';
import CurrencyConverter from '../components/CurrencyConverter';
import MatrixCalculator from '../components/MatrixCalculator';
import EncryptionCalculator from '../components/EncryptionCalculator';
import DataCalculator from '../components/DataCalculator';
import DateCalculator from '../components/DateCalculator';
import useCalculatorStore from '../store/useCalculatorStore';
import DynamicCalculator from '../components/DynamicCalculator';
import { getCalculatorConfig } from '../calculators';

const STATIC_TYPES = [
    'basic', 'scientific', 'graphing', 'financial', 'statistics',
    'matrix', 'programmer', 'converter', 'equation', 'construction',
    'cas', 'currency', 'date', 'encryption', 'data'
];

const CalculatorPage = () => {
    const { type } = useParams();

    // If it's a dynamic calculator (plugin), render the dynamic component
    if (!STATIC_TYPES.includes(type)) {
        return <DynamicCalculator calculatorId={type} />;
    }

    const config = getCalculatorConfig(type);

    const {
        expression,
        result,
        append,
        clear,
        deleteLast,
        calculate,
        setMode,
        saveHistory
    } = useCalculatorStore();

    useEffect(() => {
        setMode(type);
        clear();
    }, [type, setMode, clear]);

    // Keyboard support
    useEffect(() => {
        const handleKeyDown = (e) => {
            // Disable global calculator shortcuts for specialized calculators that have their own inputs
            if (config.name === 'Currency' || config.name === 'Matrix' || type === 'encryption' || type === 'data' || type === 'date') return;

            const key = e.key;

            // Numbers, basic operators, and variables
            if (/^[0-9+\-*/.()a-zA-Z]$/.test(key)) {
                e.preventDefault();
                append(key);
            }
            // Enter or = to calculate
            else if (key === 'Enter' || key === '=') {
                e.preventDefault();
                calculate();
            }
            // Backspace to delete last
            else if (key === 'Backspace') {
                e.preventDefault(); // Prevent browser back
                deleteLast();
            }
            // Escape to clear
            else if (key === 'Escape') {
                e.preventDefault();
                clear();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [append, calculate, deleteLast, clear, config.name, type]);

    const handleButtonClick = (value) => {
        if (value === 'clear') {
            clear();
        } else if (value === 'delete') {
            deleteLast();
        } else if (value === '=') {
            calculate();
        } else {
            append(value);
        }
    };

    // Specialized Calculators
    if (type === 'encryption') {
        return (
            <div className="max-w-4xl mx-auto p-4">
                <EncryptionCalculator />
            </div>
        );
    }

    if (type === 'data') {
        return (
            <div className="max-w-4xl mx-auto p-4">
                <DataCalculator />
            </div>
        );
    }

    if (type === 'date') {
        return (
            <div className="max-w-4xl mx-auto p-4">
                <DateCalculator />
            </div>
        );
    }

    if (config.name === 'Currency') {
        return (
            <div className="max-w-4xl mx-auto p-4">
                <CurrencyConverter />
            </div>
        );
    }

    if (config.name === 'Matrix') {
        return (
            <div className="max-w-5xl mx-auto p-4">
                <MatrixCalculator />
            </div>
        );
    }

    // Generic Calculator Layout (Basic, Scientific, Graphing, etc.)
    return (
        <div className="flex gap-6 max-w-6xl mx-auto p-4">
            <div className="flex-1 max-w-2xl mx-auto transition-all duration-300">
                <h2 className="text-3xl font-bold mb-6 capitalize bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-teal-400">{type} Calculator</h2>
                <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/50">
                    <Display expression={expression} result={result} />

                    <div className="flex justify-end mb-4 space-x-3">
                        <button
                            onClick={() => {
                                navigator.clipboard.writeText(result);
                            }}
                            className="px-4 py-2 text-sm font-medium bg-gray-100 dark:bg-gray-700/50 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300 transition-colors"
                        >
                            Copy
                        </button>
                        <button
                            onClick={saveHistory}
                            className="px-4 py-2 text-sm font-medium bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-500/20 transition-colors"
                        >
                            Save Result
                        </button>
                    </div>

                    {config.showGraph && (
                        <div className="mb-6 rounded-xl overflow-hidden shadow-inner border border-gray-100 dark:border-gray-700">
                            <Graph expression={expression} />
                        </div>
                    )}

                    <Keypad buttons={config.buttons || []} onButtonClick={handleButtonClick} />
                </div>
            </div>
            <HistoryTape />
        </div>
    );
};

export default CalculatorPage;
