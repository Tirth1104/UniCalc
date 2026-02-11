module.exports = {
    id: 'chemistry-ph',
    name: 'pH Calculator',
    category: 'Chemistry',
    description: 'Calculate pH from H+ concentration.',
    fields: [
        { name: 'concentration', label: 'H+ Concentration (mol/L)', type: 'number', required: true, min: 0 }
    ],
    calculate: (inputs) => {
        const h = parseFloat(inputs.concentration);

        if (h <= 0) throw new Error("Concentration must be positive.");

        const ph = -Math.log10(h);

        return {
            result: `pH: ${ph.toFixed(2)}`,
            steps: [
                `[H+] = ${h} M`,
                `pH = -log[H+]`,
                `pH = -log(${h})`,
                `pH = ${ph.toFixed(4)}`
            ]
        };
    }
};
