module.exports = {
    id: 'business-breakeven',
    name: 'Break-Even Point',
    category: 'Business',
    description: 'Calculate units needed to cover costs.',
    fields: [
        { name: 'fixed', label: 'Fixed Costs', type: 'number', required: true, min: 0 },
        { name: 'price', label: 'Price per Unit', type: 'number', required: true, min: 0 },
        { name: 'variable', label: 'Variable Cost per Unit', type: 'number', required: true, min: 0 }
    ],
    calculate: (inputs) => {
        const fixed = parseFloat(inputs.fixed);
        const price = parseFloat(inputs.price);
        const variable = parseFloat(inputs.variable);

        if (price <= variable) throw new Error("Price must be greater than variable cost.");

        const contributionMargin = price - variable;
        const breakEvenUnits = fixed / contributionMargin;
        const breakEvenRevenue = breakEvenUnits * price;

        return {
            result: `${Math.ceil(breakEvenUnits)} Units`,
            steps: [
                `Contribution Margin = Price - Variable Cost`,
                `${price} - ${variable} = ${contributionMargin}`,
                `Break-Even Units = Fixed Costs / Contribution Margin`,
                `${fixed} / ${contributionMargin} = ${breakEvenUnits.toFixed(2)}`,
                `Break-Even Revenue: ${breakEvenRevenue.toFixed(2)}`
            ]
        };
    }
};
