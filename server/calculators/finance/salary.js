module.exports = {
    id: 'finance-salary',
    name: 'Salary / Take-home',
    category: 'Finance',
    description: 'Estimate yearly, monthly, and bi-weekly pay.',
    fields: [
        { name: 'amount', label: 'Salary amount', type: 'number', required: true },
        { name: 'period', label: 'Pay Period', type: 'select', options: ['Yearly', 'Monthly', 'Hourly'], required: true },
        { name: 'hoursPerWeek', label: 'Hours per week (if Hourly)', type: 'number', required: false, dependsOn: { field: 'period', values: ['Hourly'] } },
        { name: 'taxRate', label: 'Estimated Tax Rate (%)', type: 'number', required: true, min: 0, max: 100 }
    ],
    calculate: (inputs) => {
        const amount = parseFloat(inputs.amount);
        const taxRate = parseFloat(inputs.taxRate) / 100;

        let annualGross = 0;

        if (inputs.period === 'Yearly') {
            annualGross = amount;
        } else if (inputs.period === 'Monthly') {
            annualGross = amount * 12;
        } else if (inputs.period === 'Hourly') {
            const hours = parseFloat(inputs.hoursPerWeek || 40);
            annualGross = amount * hours * 52;
        }

        const annualTax = annualGross * taxRate;
        const annualNet = annualGross - annualTax;

        const monthlyNet = annualNet / 12;
        const biweeklyNet = annualNet / 26;
        const weeklyNet = annualNet / 52;

        return {
            result: `Net Monthly: ${monthlyNet.toFixed(2)}`,
            steps: [
                `Annual Gross: ${annualGross.toFixed(2)}`,
                `Tax (${(taxRate * 100).toFixed(1)}%): -${annualTax.toFixed(2)}`,
                `Annual Net: ${annualNet.toFixed(2)}`,
                `Monthly Net: ${monthlyNet.toFixed(2)}`,
                `Bi-weekly Net: ${biweeklyNet.toFixed(2)}`,
                `Weekly Net: ${weeklyNet.toFixed(2)}`
            ]
        };
    }
};
