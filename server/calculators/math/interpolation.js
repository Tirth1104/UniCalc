module.exports = {
    id: 'math-interpolation',
    name: 'Interpolation (Lagrange)',
    category: 'Advanced Math',
    description: 'Estimate values using Lagrange Polynomial Interpolation.',
    fields: [
        { name: 'xValues', label: 'X Values (comma separated, e.g., 1, 2, 3)', type: 'text', required: true },
        { name: 'yValues', label: 'Y Values (comma separated, e.g., 1, 4, 9)', type: 'text', required: true },
        { name: 'target', label: 'Target X to Interpolate', type: 'number', required: true }
    ],
    calculate: (inputs) => {
        const xStr = inputs.xValues.split(',').map(v => parseFloat(v.trim()));
        const yStr = inputs.yValues.split(',').map(v => parseFloat(v.trim()));
        const xp = parseFloat(inputs.target);

        if (xStr.length !== yStr.length) {
            throw new Error("Number of X and Y values must match.");
        }
        if (xStr.length < 2) {
            throw new Error("Need at least 2 points.");
        }

        let yp = 0;
        let steps = [`Target X: ${xp}`];

        // Lagrange Algorithm
        for (let i = 0; i < xStr.length; i++) {
            let p = 1;
            let termSteps = [];
            for (let j = 0; j < xStr.length; j++) {
                if (i !== j) {
                    p = p * (xp - xStr[j]) / (xStr[i] - xStr[j]);
                    termSteps.push(`(${xp} - ${xStr[j]})/(${xStr[i]} - ${xStr[j]})`);
                }
            }
            yp += p * yStr[i];
            steps.push(`L${i}: y${i} * ${termSteps.join(' * ')} = ${p * yStr[i]}`);
        }

        return {
            result: `Estimated Y: ${yp.toFixed(6)}`,
            steps: [
                `Points: (${xStr.join(', ')}) -> (${yStr.join(', ')})`,
                ...steps,
                `Total Sum = ${yp.toFixed(6)}`
            ]
        };
    }
};
