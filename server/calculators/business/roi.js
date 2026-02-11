module.exports = {
    id: 'business-roi',
    name: 'Return on Investment (ROI)',
    category: 'Business',
    description: 'Calculate the percentage return on an investment.',
    fields: [
        { name: 'invested', label: 'Amount Invested ($)', type: 'number', required: true },
        { name: 'returned', label: 'Amount Returned ($)', type: 'number', required: true },
        { name: 'time', label: 'Time Period (Years)', type: 'number', required: false, default: 1 }
    ],
    calculate: (inputs) => {
        const invested = parseFloat(inputs.invested);
        const returned = parseFloat(inputs.returned);
        const years = parseFloat(inputs.time || 1);

        if (invested === 0) throw new Error("Investment cannot be zero.");

        const profit = returned - invested;
        const roi = (profit / invested) * 100;
        const annualizedRoi = (Math.pow((returned / invested), (1 / years)) - 1) * 100;

        let steps = [
            `Net Profit = Returned - Invested = ${returned} - ${invested} = ${profit}`,
            `ROI = (Net Profit / Invested) * 100`,
            `ROI = (${profit} / ${invested}) * 100 = ${roi.toFixed(2)}%`
        ];

        if (years > 1) {
            steps.push(`Annualized ROI = ((Returned / Invested)^(1/n) - 1) * 100`);
            steps.push(`Annualized = ((${returned}/${invested})^(1/${years}) - 1) * 100 = ${annualizedRoi.toFixed(2)}%`);
        }

        return {
            result: `ROI: ${roi.toFixed(2)}%`,
            steps: steps
        };
    }
};
