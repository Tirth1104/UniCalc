module.exports = {
    id: 'math-percentage',
    name: 'Percentage Calculator',
    category: 'Math',
    description: 'Calculate the percentage of a number.',
    fields: [
        { name: 'value', label: 'Value', type: 'number', required: true, placeholder: 'e.g. 200' },
        { name: 'percentage', label: 'Percentage (%)', type: 'number', required: true, placeholder: 'e.g. 15' }
    ],
    calculate: (inputs) => {
        const value = parseFloat(inputs.value);
        const percentage = parseFloat(inputs.percentage);

        if (isNaN(value) || isNaN(percentage)) {
            throw new Error('Invalid input values');
        }

        const result = (value * percentage) / 100;

        return {
            result: result,
            steps: [
                `Formula: (Value * Percentage) / 100`,
                `(${value} * ${percentage}) / 100`,
                `${value * percentage} / 100`,
                `= ${result}`
            ]
        };
    }
};
