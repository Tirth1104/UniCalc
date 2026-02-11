module.exports = {
    id: 'physics-ohms',
    name: 'Ohm\'s Law',
    category: 'Physics',
    description: 'Calculate Voltage, Current, or Resistance (V = IR).',
    fields: [
        { name: 'target', label: 'Calculate For', type: 'select', options: ['Voltage (V)', 'Current (I)', 'Resistance (R)'], required: true },
        { name: 'i', label: 'Current (A)', type: 'number', required: true, dependsOn: { field: 'target', values: ['Voltage (V)', 'Resistance (R)'] } },
        { name: 'r', label: 'Resistance (Ω)', type: 'number', required: true, dependsOn: { field: 'target', values: ['Voltage (V)', 'Current (I)'] } },
        { name: 'v', label: 'Voltage (V)', type: 'number', required: true, dependsOn: { field: 'target', values: ['Current (I)', 'Resistance (R)'] } }
    ],
    calculate: (inputs) => {
        const target = inputs.target;
        let result = 0;
        let steps = [];

        if (target === 'Voltage (V)') {
            const i = parseFloat(inputs.i);
            const r = parseFloat(inputs.r);
            result = i * r;
            steps = [`V = I * R`, `${i} * ${r} = ${result} V`];
            return { result: `Voltage: ${result.toFixed(2)} V`, steps };
        } else if (target === 'Current (I)') {
            const v = parseFloat(inputs.v);
            const r = parseFloat(inputs.r);
            if (r === 0) throw new Error("Resistance cannot be zero.");
            result = v / r;
            steps = [`I = V / R`, `${v} / ${r} = ${result} A`];
            return { result: `Current: ${result.toFixed(2)} A`, steps };
        } else {
            const v = parseFloat(inputs.v);
            const i = parseFloat(inputs.i);
            if (i === 0) throw new Error("Current cannot be zero.");
            result = v / i;
            steps = [`R = V / I`, `${v} / ${i} = ${result} Ω`];
            return { result: `Resistance: ${result.toFixed(2)} Ω`, steps };
        }
    }
};
