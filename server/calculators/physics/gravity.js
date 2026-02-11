module.exports = {
    id: 'physics-gravity',
    name: 'Gravitational Force',
    category: 'Physics',
    description: 'Calculate force between two masses (Newton\'s Law).',
    formula: `F = G * (m1 * m2) / r²

Where:
F = Gravitational Force (N)
G = Gravitational Constant (6.674×10⁻¹¹ N·m²/kg²)
m1, m2 = Masses of object 1 and 2 (kg)
r = Distance between centers (m)`,
    fields: [
        { name: 'm1', label: 'Mass 1 (kg)', type: 'number', required: true },
        { name: 'm2', label: 'Mass 2 (kg)', type: 'number', required: true },
        { name: 'r', label: 'Distance (m)', type: 'number', required: true },
        { name: 'G', label: 'Gravitational Constant (G)', type: 'number', required: false, default: 6.67430e-11 }
    ],
    calculate: (inputs) => {
        const m1 = parseFloat(inputs.m1);
        const m2 = parseFloat(inputs.m2);
        const r = parseFloat(inputs.r);
        const G = parseFloat(inputs.G || 6.67430e-11);

        if (r === 0) throw new Error("Distance cannot be zero.");
        if (m1 < 0 || m2 < 0) throw new Error("Mass cannot be negative.");

        const force = (G * m1 * m2) / (r * r);

        return {
            result: `Force: ${force.toExponential(4)} N`,
            steps: [
                `F = G * (m1 * m2) / r²`,
                `F = ${G} * (${m1} * ${m2}) / ${r}²`,
                `F = ${force.toExponential(4)} N`
            ]
        };
    }
};
