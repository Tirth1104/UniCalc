import React from 'react';

const Keypad = ({ buttons, onButtonClick }) => {
    return (
        <div className="grid grid-cols-4 gap-3">
            {buttons.map((btn, index) => (
                <button
                    key={index}
                    onClick={() => onButtonClick(btn.value || btn.label)}
                    className={`
            p-4 rounded-xl font-semibold text-lg transition-all duration-200 shadow-sm active:scale-95
            ${btn.type === 'operator'
                            ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-800'
                            : btn.type === 'action'
                                ? 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-300 hover:bg-red-200 dark:hover:bg-red-800'
                                : btn.type === 'equals'
                                    ? 'bg-green-500 text-white hover:bg-green-600 col-span-2' // Example special styling
                                    : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600'
                        }
            ${btn.className || ''}
          `}
                >
                    {btn.label}
                </button>
            ))}
        </div>
    );
};

export default Keypad;
