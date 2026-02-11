module.exports = {
    id: 'physics-force',
    name: 'Newton\'s Second Law',
    category: 'Physics',
    description: 'Calculate Force, Mass, or Acceleration (F = ma).',
    fields: [
        { name: 'target', label: 'Calculate For', type: 'select', options: ['Force (F)', 'Mass (m)', 'Acceleration (a)'], required: true },
        { name: 'm', label: 'Mass (kg)', type: 'number', required: true, dependsOn: { field: 'target', values: ['Force (F)', 'Acceleration (a)'] } },
        { name: 'a', label: 'Acceleration (m/s²)', type: 'number', required: true, dependsOn: { field: 'target', values: ['Force (F)', 'Mass (m)'] } },
        { name: 'f', label: 'Force (N)', type: 'number', required: true, dependsOn: { field: 'target', values: ['Mass (m)', 'Acceleration (a)'] } }
    ],
    calculate: (inputs) => {
        const target = inputs.target;
        let result = 0;
        let steps = [];

        if (target === 'Force (F)') {
            const m = parseFloat(inputs.m);
            const a = parseFloat(inputs.a);
            result = m * a;
            steps = [`F = m * a`, `${m} * ${a} = ${result} N`];
            return { result: `Force: ${result.toFixed(2)} N`, steps };
        } else if (target === 'Mass (m)') {
            const f = parseFloat(inputs.f);
            const a = parseFloat(inputs.a);
            if (a === 0) throw new Error("Acceleration cannot be zero.");
            result = f / a;
            steps = [`m = F / a`, `${f} / ${a} = ${result} kg`];
            return { result: `Mass: ${result.toFixed(2)} kg`, steps };
        } else {
            const f = parseFloat(inputs.f);
            const m = parseFloat(inputs.m);
            if (m === 0) throw new Error("Mass cannot be zero.");
            result = f / m;
            steps = [`a = F / m`, `${f} / ${m} = ${result} m/s²`];
            return { result: `Acceleration: ${result.toFixed(2)} m/s²`, steps };
        }
    }
};
