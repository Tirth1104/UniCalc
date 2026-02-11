module.exports = {
    id: 'engineering-voltagedrop',
    name: 'Voltage Drop',
    category: 'Engineering',
    description: 'Calculate voltage drop in a wire.',
    fields: [
        { name: 'voltage', label: 'Source Voltage (V)', type: 'number', required: true },
        { name: 'current', label: 'Load Current (Amps)', type: 'number', required: true },
        { name: 'distance', label: 'Distance (Meters)', type: 'number', required: true },
        { name: 'gauge', label: 'Wire Gauge (AWG)', type: 'select', options: ['10', '12', '14', '16'], required: true },
        { name: 'material', label: 'Material', type: 'select', options: ['Copper', 'Aluminum'], required: true }
    ],
    calculate: (inputs) => {
        const I = parseFloat(inputs.current);
        const L = parseFloat(inputs.distance);
        const V = parseFloat(inputs.voltage);

        // Resistance Ohms per 1000m approx (Standard tables)
        const resistanceMap = {
            '10': 3.28,
            '12': 5.21,
            '14': 8.29,
            '16': 13.17
        };

        let R = resistanceMap[inputs.gauge] || 0;
        if (inputs.material === 'Aluminum') R *= 1.6;

        // One-way distance or Two-way? Usually standard calc assumes 2-wire circuit for DC/Single Phase
        // Formula: VD = (2 * L * R * I) / 1000
        const VD = (2 * L * R * I) / 1000;
        const percent = (VD / V) * 100;

        return {
            result: `${VD.toFixed(2)} V (${percent.toFixed(2)}%)`,
            steps: [
                `Distance (L): ${L} m`,
                `Current (I): ${I} A`,
                `Resistance (R): ${R.toFixed(2)} Ω/km for ${inputs.gauge} AWG ${inputs.material}`,
                `Voltage Drop Formula (2-wire): (2 * L * R * I) / 1000`,
                `(${VD.toFixed(2)} / ${V}) * 100 = ${percent.toFixed(2)}% drop`
            ]
        };
    }
};
