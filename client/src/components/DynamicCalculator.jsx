import React, { useState, useEffect } from 'react';
import { ArrowRight, RotateCcw, Copy, Loader, BookOpen, X } from 'lucide-react';

const DynamicCalculator = ({ calculatorId }) => {
    const [calcData, setCalcData] = useState(null);
    const [inputs, setInputs] = useState({});
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(true);
    const [calculating, setCalculating] = useState(false);
    const [error, setError] = useState(null);
    const [showFormula, setShowFormula] = useState(false);

    useEffect(() => {
        const fetchCalculator = async () => {
            setLoading(true);
            try {
                // Fetch calculator metadata
                const response = await fetch(`/api/calc/${calculatorId}`);
                if (!response.ok) throw new Error('Calculator not found');
                const data = await response.json();
                setCalcData(data);

                // Reset formula visibility when switching calculators
                setShowFormula(false);

                // Initialize inputs
                const initialInputs = {};
                data.fields.forEach(field => {
                    initialInputs[field.name] = '';
                    // Handle default values or types if needed
                });
                setInputs(initialInputs);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (calculatorId) {
            fetchCalculator();
            setResult(null);
            setError(null);
        }
    }, [calculatorId]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setInputs(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setCalculating(true);
        setError(null);

        try {
            const response = await fetch(`/api/calc/${calculatorId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(inputs)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Calculation failed');
            }

            setResult(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setCalculating(false);
        }
    };

    const handleReset = () => {
        const resetInputs = {};
        if (calcData) {
            calcData.fields.forEach(field => {
                resetInputs[field.name] = '';
            });
        }
        setInputs(resetInputs);
        setResult(null);
        setError(null);
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader className="animate-spin text-blue-500" size={48} />
            </div>
        );
    }

    if (error && !calcData) {
        return (
            <div className="text-center p-8 text-red-500 bg-red-50 dark:bg-red-900/20 rounded-xl">
                <h3 className="text-xl font-bold">Error</h3>
                <p>{error}</p>
            </div>
        );
    }

    if (!calcData) return null;

    return (
        <div className="max-w-4xl mx-auto p-4 md:p-8 relative">

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                <div>
                    <h2 className="text-3xl font-bold mb-2 capitalize bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
                        {calcData.name}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 max-w-2xl">{calcData.description}</p>
                </div>

                {calcData.formula && (
                    <button
                        onClick={() => setShowFormula(true)}
                        className="flex items-center px-4 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors self-start md:self-center"
                    >
                        <BookOpen size={18} className="mr-2" />
                        <span className="font-medium">View Formula</span>
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Input Form */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 border border-gray-100 dark:border-gray-700">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {calcData.fields.map((field) => {
                            // Visibility Logic
                            if (field.dependsOn) {
                                const dependentValue = inputs[field.dependsOn.field];
                                if (field.dependsOn.values) {
                                    if (!field.dependsOn.values.includes(dependentValue)) return null;
                                }
                            }

                            return (
                                <div key={field.name}>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        {field.label} {field.required && <span className="text-red-500">*</span>}
                                    </label>
                                    {field.type === 'select' ? (
                                        <select
                                            name={field.name}
                                            value={inputs[field.name] || ''}
                                            onChange={handleInputChange}
                                            required={field.required}
                                            className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                                        >
                                            <option value="">Select an option</option>
                                            {field.options && field.options.map(opt => (
                                                <option key={opt} value={opt}>{opt}</option>
                                            ))}
                                        </select>
                                    ) : (
                                        <input
                                            type={['number', 'date', 'password', 'email', 'color'].includes(field.type) ? field.type : 'text'}
                                            name={field.name}
                                            value={inputs[field.name] || ''}
                                            onChange={handleInputChange}
                                            placeholder={field.placeholder || ''}
                                            required={field.required}
                                            step={field.type === 'number' ? 'any' : undefined}
                                            min={field.min}
                                            max={field.max}
                                            className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none dark:text-white dark:[color-scheme:dark]"
                                        />
                                    )}
                                </div>
                            );
                        })}

                        <div className="flex space-x-4 pt-4">
                            <button
                                type="submit"
                                disabled={calculating}
                                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg transform transition-all hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
                            >
                                {calculating ? <Loader className="animate-spin mr-2" /> : 'Calculate'} <ArrowRight className="ml-2" size={18} />
                            </button>
                            <button
                                type="button"
                                onClick={handleReset}
                                className="px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-semibold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors flex items-center"
                            >
                                <RotateCcw size={20} />
                            </button>
                        </div>
                    </form>
                    {error && (
                        <div className="mt-4 p-4 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-lg">
                            {error}
                        </div>
                    )}
                </div>

                {/* Result Panel */}
                <div className="space-y-6">
                    {result ? (
                        <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-800 rounded-2xl shadow-xl p-6 border border-blue-100 dark:border-gray-700 h-full">
                            <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Result</h3>

                            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-inner mb-6 relative group border border-gray-100 dark:border-gray-700">
                                <div className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 break-words">
                                    {typeof result.result === 'number'
                                        ? Number(result.result).toLocaleString(undefined, { maximumFractionDigits: 6 })
                                        : result.result}
                                </div>
                                <button
                                    onClick={() => navigator.clipboard.writeText(result.result)}
                                    className="absolute top-4 right-4 p-2 text-gray-400 hover:text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-100 dark:bg-gray-800 rounded-lg"
                                    title="Copy result"
                                >
                                    <Copy size={18} />
                                </button>
                            </div>

                            {result.steps && result.steps.length > 0 && (
                                <div className="space-y-3">
                                    <h4 className="font-medium text-gray-700 dark:text-gray-300 text-sm uppercase tracking-wider">Steps</h4>
                                    <div className="space-y-2">
                                        {result.steps.map((step, idx) => (
                                            <div key={idx} className="flex items-start">
                                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">
                                                    {idx + 1}
                                                </div>
                                                <p className="text-gray-600 dark:text-gray-400 font-mono text-sm bg-white dark:bg-gray-900/50 px-3 py-1 rounded w-full">
                                                    {step}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-gray-400 dark:text-gray-600 p-8 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl bg-gray-50/50 dark:bg-gray-800/30">
                            <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-700/50 flex items-center justify-center mb-4">
                                <ArrowRight size={24} className="text-gray-400" />
                            </div>
                            <p className="text-lg">Enter values to see results</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Formula Modal */}
            {showFormula && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-lg w-full shadow-2xl relative border border-gray-100 dark:border-gray-700 animate-in zoom-in-95 duration-200">
                        <button
                            onClick={() => setShowFormula(false)}
                            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        >
                            <X size={20} />
                        </button>

                        <div className="flex items-center mb-4 text-blue-600 dark:text-blue-400">
                            <BookOpen size={24} className="mr-3" />
                            <h3 className="text-xl font-bold">Formula</h3>
                        </div>

                        <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
                            <pre className="whitespace-pre-wrap font-mono text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                                {calcData.formula}
                            </pre>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DynamicCalculator;
