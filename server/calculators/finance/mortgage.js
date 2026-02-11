module.exports = {
    id: 'finance-mortgage',
    name: 'Mortgage Calculator',
    category: 'Finance',
    description: 'Calculate monthly mortgage payments.',
    fields: [
        { name: 'principal', label: 'Loan Amount ($)', type: 'number', required: true },
        { name: 'rate', label: 'Annual Interest Rate (%)', type: 'number', required: true },
        { name: 'term', label: 'Loan Term (Years)', type: 'number', required: true }
    ],
    calculate: (inputs) => {
        const principal = parseFloat(inputs.principal);
        const calculatedInterest = parseFloat(inputs.rate) / 100 / 12;
        const calculatedPayments = parseFloat(inputs.term) * 12;

        const x = Math.pow(1 + calculatedInterest, calculatedPayments);
        const monthly = (principal * x * calculatedInterest) / (x - 1);

        if (!isFinite(monthly)) throw new Error('Check your inputs');

        return {
            result: `$${monthly.toFixed(2)} / month`,
            steps: [
                `Formula: M = P [ i(1 + i)^n ] / [ (1 + i)^n – 1 ]`,
                `P (Principal) = ${principal}`,
                `i (Monthly Rate) = ${calculatedInterest.toFixed(5)}`,
                `n (Months) = ${calculatedPayments}`,
                `Monthly Payment = ${monthly.toFixed(2)}`
            ]
        };
    }
};
