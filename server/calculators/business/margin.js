module.exports = {
    id: 'business-margin',
    name: 'Profit Margin',
    category: 'Business',
    description: 'Calculate Gross and Net Profit Margins.',
    formula: `Gross Profit = Revenue - Cost
Margin (%) = (Gross Profit / Revenue) * 100
Markup (%) = (Gross Profit / Cost) * 100

Example:
If Cost = $50 and Revenue = $100:
Profit = $50
Margin = ($50 / $100) * 100 = 50%`,
    fields: [
        { name: 'cost', label: 'Cost of Goods Sold ($)', type: 'number', required: true },
        { name: 'revenue', label: 'Revenue / Selling Price ($)', type: 'number', required: true }
    ],
    calculate: (inputs) => {
        const cost = parseFloat(inputs.cost);
        const revenue = parseFloat(inputs.revenue);

        if (revenue === 0) throw new Error("Revenue cannot be zero.");

        const profit = revenue - cost;
        const margin = (profit / revenue) * 100;
        const markup = (profit / cost) * 100;

        return {
            result: `Margin: ${margin.toFixed(2)}%`,
            steps: [
                `Profit = Revenue - Cost = ${revenue} - ${cost} = ${profit}`,
                `Margin = (Profit / Revenue) * 100`,
                `Margin = (${profit} / ${revenue}) * 100 = ${margin.toFixed(2)}%`,
                `Markup = (Profit / Cost) * 100 = ${markup.toFixed(2)}%`
            ]
        };
    }
};
