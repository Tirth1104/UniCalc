module.exports = {
    id: 'chemistry-gas',
    name: 'Ideal Gas Law',
    category: 'Chemistry',
    description: 'Calculate Pressure, Volume, Moles, or Temperature (PV = nRT).',
    fields: [
        { name: 'target', label: 'Calculate For', type: 'select', options: ['Pressure (P)', 'Volume (V)', 'Moles (n)', 'Temperature (T)'], required: true },
        { name: 'p', label: 'Pressure (atm)', type: 'number', required: true, dependsOn: { field: 'target', values: ['Volume (V)', 'Moles (n)', 'Temperature (T)'] } },
        { name: 'v', label: 'Volume (L)', type: 'number', required: true, dependsOn: { field: 'target', values: ['Pressure (P)', 'Moles (n)', 'Temperature (T)'] } },
        { name: 'n', label: 'Moles (mol)', type: 'number', required: true, dependsOn: { field: 'target', values: ['Pressure (P)', 'Volume (V)', 'Temperature (T)'] } },
        { name: 't', label: 'Temperature (K)', type: 'number', required: true, dependsOn: { field: 'target', values: ['Pressure (P)', 'Volume (V)', 'Moles (n)'] } }
    ],
    calculate: (inputs) => {
        const R = 0.0821; // L⋅atm⋅K⁻¹⋅mol⁻¹
        const target = inputs.target;
        let result = 0;
        let steps = [`Ideal Gas Constant R = ${R} L⋅atm/(mol⋅K)`];

        if (target === 'Pressure (P)') {
            const v = parseFloat(inputs.v);
            const n = parseFloat(inputs.n);
            const t = parseFloat(inputs.t);
            if (v === 0) throw new Error("Volume cannot be zero.");
            result = (n * R * t) / v;
            steps.push(`P = (nRT) / V`, `P = (${n} * ${R} * ${t}) / ${v}`, `P = ${result.toFixed(4)} atm`);
            return { result: `Pressure: ${result.toFixed(4)} atm`, steps };
        } else if (target === 'Volume (V)') {
            const p = parseFloat(inputs.p);
            const n = parseFloat(inputs.n);
            const t = parseFloat(inputs.t);
            if (p === 0) throw new Error("Pressure cannot be zero.");
            result = (n * R * t) / p;
            steps.push(`V = (nRT) / P`, `V = (${n} * ${R} * ${t}) / ${p}`, `V = ${result.toFixed(4)} L`);
            return { result: `Volume: ${result.toFixed(4)} L`, steps };
        } else if (target === 'Moles (n)') {
            const p = parseFloat(inputs.p);
            const v = parseFloat(inputs.v);
            const t = parseFloat(inputs.t);
            if (t === 0) throw new Error("Temperature cannot be zero.");
            result = (p * v) / (R * t);
            steps.push(`n = (PV) / (RT)`, `n = (${p} * ${v}) / (${R} * ${t})`, `n = ${result.toFixed(4)} mol`);
            return { result: `Moles: ${result.toFixed(4)} mol`, steps };
        } else {
            const p = parseFloat(inputs.p);
            const v = parseFloat(inputs.v);
            const n = parseFloat(inputs.n);
            if (n === 0) throw new Error("Moles cannot be zero.");
            result = (p * v) / (n * R);
            steps.push(`T = (PV) / (nR)`, `T = (${p} * ${v}) / (${n} * ${R})`, `T = ${result.toFixed(2)} K`);
            return { result: `Temperature: ${result.toFixed(2)} K`, steps };
        }
    }
};
