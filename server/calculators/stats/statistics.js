const math = require('mathjs');

module.exports = {
    id: 'stats-basic',
    name: 'Basic Statistics',
    category: 'Statistics',
    description: 'Calculate Mean, Median, Mode, and Range.',
    fields: [
        { name: 'dataset', label: 'Dataset (comma separated)', type: 'text', placeholder: '1, 2, 3, 4, 5', required: true }
    ],
    calculate: (inputs) => {
        const data = inputs.dataset.split(',').map(x => parseFloat(x.trim())).filter(x => !isNaN(x));

        if (data.length === 0) throw new Error('Invalid dataset');

        const mean = math.mean(data);
        const median = math.median(data);
        const mode = math.mode(data);
        const range = math.max(data) - math.min(data);

        return {
            result: `Mean: ${mean.toFixed(2)}, Median: ${median}, Mode: ${mode}, Range: ${range}`,
            steps: [
                `Sorted Data: ${data.sort((a, b) => a - b).join(', ')}`,
                `Count (n): ${data.length}`,
                `Mean (Average): ${mean.toFixed(2)}`,
                `Median (Middle): ${median}`,
                `Range (Max - Min): ${range}`
            ]
        };
    }
};
