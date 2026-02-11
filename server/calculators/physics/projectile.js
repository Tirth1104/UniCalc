const { evaluate, pi, sin, cos, pow } = require('mathjs');

module.exports = {
    id: 'physics-projectile',
    name: 'Projectile Motion',
    category: 'Physics',
    description: 'Calculate Range, Max Height, and Time of Flight.',
    formula: `Range R = (v² * sin(2θ)) / g
Max Height H = (v² * sin²(θ)) / 2g
Time of Flight T = (2 * v * sin(θ)) / g

Where:
v = Initial Velocity
θ = Launch Angle (degrees)
g = Gravity (9.81 m/s²)`,
    fields: [
        { name: 'velocity', label: 'Initial Velocity (m/s)', type: 'number', required: true },
        { name: 'angle', label: 'Launch Angle (degrees)', type: 'number', required: true },
        { name: 'gravity', label: 'Gravity (m/s²)', type: 'number', required: false, default: 9.81 }
    ],
    calculate: (inputs) => {
        const v = parseFloat(inputs.velocity);
        const thetaDeg = parseFloat(inputs.angle);
        const g = parseFloat(inputs.gravity || 9.81);

        if (v < 0) throw new Error("Velocity cannot be negative.");
        if (g <= 0) throw new Error("Gravity must be positive.");

        const thetaRad = thetaDeg * (Math.PI / 180);
        const sinTheta = Math.sin(thetaRad);
        const cosTheta = Math.cos(thetaRad);
        const sin2Theta = Math.sin(2 * thetaRad);

        // Formulas
        // Range R = (v^2 * sin(2*theta)) / g
        const range = (Math.pow(v, 2) * sin2Theta) / g;

        // Max Height H = (v^2 * sin^2(theta)) / (2*g)
        const height = (Math.pow(v, 2) * Math.pow(sinTheta, 2)) / (2 * g);

        // Time of Flight T = (2 * v * sin(theta)) / g
        const time = (2 * v * sinTheta) / g;

        return {
            result: `Range: ${range.toFixed(2)} m`,
            steps: [
                `Angle in radians: ${thetaDeg}° * (π/180) ≈ ${thetaRad.toFixed(4)} rad`,
                `Range R = (v² * sin(2θ)) / g`,
                `R = (${v}² * sin(${2 * thetaDeg}°)) / ${g} = ${range.toFixed(2)} m`,
                `Max Height H = (v² * sin²(θ)) / 2g`,
                `H = (${v}² * ${sinTheta.toFixed(4)}²) / (2*${g}) = ${height.toFixed(2)} m`,
                `Time T = (2 * v * sin(θ)) / g`,
                `T = (2 * ${v} * ${sinTheta.toFixed(4)}) / ${g} = ${time.toFixed(2)} s`
            ]
        };
    }
};
