import React from 'react';

const Display = ({ expression, result }) => {
    return (
        <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-xl mb-4 shadow-inner text-right">
            <div className="text-gray-500 dark:text-gray-400 text-lg min-h-[1.5rem] font-mono break-words">
                {expression || '0'}
            </div>
            <div className="text-gray-900 dark:text-white text-4xl font-bold mt-2 font-mono break-words">
                {result || (expression ? '' : '0')}
            </div>
        </div>
    );
};

export default Display;
