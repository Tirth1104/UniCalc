module.exports = {
    id: 'physics-kinetic',
    name: 'Kinetic Energy',
    category: 'Physics',
    description: 'Calculate Kinetic Energy (KE = 0.5 * m * v²).',
    fields: [
        { name: 'm', label: 'Mass (kg)', type: 'number', required: true, min: 0 },
        { name: 'v', label: 'Velocity (m/s)', type: 'number', required: true }
    ],
    calculate: (inputs) => {
        const m = parseFloat(inputs.m);
        const v = parseFloat(inputs.v);

        const ke = 0.5 * m * v * v;

        return {
            result: `Energy: ${ke.toFixed(2)} Joules`,
            steps: [
                `Mass (m): ${m} kg`,
                `Velocity (v): ${v} m/s`,
                `KE = 0.5 * m * v²`,
                `KE = 0.5 * ${m} * ${v}²`,
                `KE = ${ke.toFixed(2)} J`
            ]
        };
    }
};
