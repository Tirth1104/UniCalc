module.exports = {
    id: 'finance-investment',
    name: 'Investment Growth',
    category: 'Finance',
    description: 'Calculate compound interest growth.',
    fields: [
        { name: 'principal', label: 'Initial Investment', type: 'number', required: true },
        { name: 'monthly', label: 'Monthly Contribution', type: 'number', required: true },
        { name: 'rate', label: 'Annual Interest Rate (%)', type: 'number', required: true },
        { name: 'years', label: 'Time Period (Years)', type: 'number', required: true }
    ],
    calculate: (inputs) => {
        const p = parseFloat(inputs.principal);
        const pmt = parseFloat(inputs.monthly);
        const r = parseFloat(inputs.rate) / 100;
        const n = 12; // monthly types
        const t = parseFloat(inputs.years);

        // Future Value of Principal: P * (1 + r/n)^(nt)
        const fvPrincipal = p * Math.pow(1 + r / n, n * t);

        // Future Value of Series: PMT * (((1 + r/n)^(nt) - 1) / (r/n))
        const fvSeries = pmt * ((Math.pow(1 + r / n, n * t) - 1) / (r / n));

        const totalValue = fvPrincipal + fvSeries;
        const totalInvested = p + (pmt * 12 * t);
        const totalInterest = totalValue - totalInvested;

        return {
            result: `Total Value: ${totalValue.toFixed(2)}`,
            steps: [
                `Initial Principal: ${p}`,
                `Total Contributions: ${pmt * 12 * t}`,
                `Total Invested: ${totalInvested}`,
                `Interest Earned: ${totalInterest.toFixed(2)}`,
                `Final Amount: ${totalValue.toFixed(2)}`
            ]
        };
    }
};
