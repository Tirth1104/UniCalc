import React from 'react';
import useCalculatorStore from '../store/useCalculatorStore';

const HistoryTape = () => {
    const { history, setExpression } = useCalculatorStore();

    return (
        <div className="bg-gray-50 dark:bg-gray-900 border-l border-gray-200 dark:border-gray-700 w-64 p-4 hidden lg:block overflow-y-auto h-[500px]">
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-4 uppercase tracking-wider">History</h3>
            {history.length === 0 ? (
                <p className="text-gray-400 text-sm">No history yet</p>
            ) : (
                <div className="space-y-4">
                    {history.map((item, index) => (
                        <div
                            key={index}
                            className="p-3 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                            onClick={() => setExpression(item.result)}
                            title="Click to use result"
                        >
                            <div className="text-gray-500 text-xs mb-1 font-mono break-all">{item.expression} =</div>
                            <div className="text-gray-900 dark:text-white font-bold text-lg font-mono break-all">{item.result}</div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default HistoryTape;
