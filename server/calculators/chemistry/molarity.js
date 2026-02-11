module.exports = {
    id: 'chemistry-molarity',
    name: 'Molarity Calculator',
    category: 'Chemistry',
    description: 'Calculate Molarity, Moles, or Volume (M = n/V).',
    fields: [
        { name: 'target', label: 'Calculate For', type: 'select', options: ['Molarity (M)', 'Moles (n)', 'Volume (V)'], required: true },
        { name: 'n', label: 'Moles (mol)', type: 'number', required: true, dependsOn: { field: 'target', values: ['Molarity (M)', 'Volume (V)'] } },
        { name: 'v', label: 'Volume (L)', type: 'number', required: true, dependsOn: { field: 'target', values: ['Molarity (M)', 'Moles (n)'] } },
        { name: 'm', label: 'Molarity (mol/L)', type: 'number', required: true, dependsOn: { field: 'target', values: ['Moles (n)', 'Volume (V)'] } }
    ],
    calculate: (inputs) => {
        const target = inputs.target;
        let result = 0;
        let steps = [];

        if (target === 'Molarity (M)') {
            const n = parseFloat(inputs.n);
            const v = parseFloat(inputs.v);
            if (v === 0) throw new Error("Volume cannot be zero.");
            result = n / v;
            steps = [`M = n / V`, `${n} / ${v} = ${result.toFixed(4)} M`];
            return { result: `Molarity: ${result.toFixed(4)} M`, steps };
        } else if (target === 'Moles (n)') {
            const m = parseFloat(inputs.m);
            const v = parseFloat(inputs.v);
            result = m * v;
            steps = [`n = M * V`, `${m} * ${v} = ${result.toFixed(4)} mol`];
            return { result: `Moles: ${result.toFixed(4)} mol`, steps };
        } else {
            const n = parseFloat(inputs.n);
            const m = parseFloat(inputs.m);
            if (m === 0) throw new Error("Molarity cannot be zero.");
            result = n / m;
            steps = [`V = n / M`, `${n} / ${m} = ${result.toFixed(4)} L`];
            return { result: `Volume: ${result.toFixed(4)} L`, steps };
        }
    }
};
