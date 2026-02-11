const { evaluate } = require('mathjs');

module.exports = {
    id: 'math-ode',
    name: 'Differential Equations (ODE)',
    category: 'Advanced Math',
    description: 'Solve first-order ODEs using Runge-Kutta (RK4) method.',
    fields: [
        { name: 'func', label: "Function y' = f(x, y) (e.g., x + y)", type: 'text', required: true },
        { name: 'x0', label: 'Initial X (x0)', type: 'number', required: true },
        { name: 'y0', label: 'Initial Y (y0)', type: 'number', required: true },
        { name: 'target', label: 'Target X', type: 'number', required: true },
        { name: 'step', label: 'Step Size (h)', type: 'number', required: true, default: 0.1 }
    ],
    calculate: (inputs) => {
        const fStr = inputs.func;
        let x = parseFloat(inputs.x0);
        let y = parseFloat(inputs.y0);
        const targetX = parseFloat(inputs.target);
        const h = parseFloat(inputs.step);

        if (h <= 0) throw new Error("Step size must be positive.");
        if (targetX < x) throw new Error("Target X must be greater than Initial X (for this simple solver).");

        const steps = [`Solving y' = ${fStr}`, `Initial Condition: y(${x}) = ${y}`, `Step size h = ${h}`];
        const f = (valX, valY) => evaluate(fStr, { x: valX, y: valY });

        // Safety limit
        const maxSteps = 1000;
        let iter = 0;

        while (x < targetX && iter < maxSteps) {
            // Check if next step overshoots
            let currentH = h;
            if (x + h > targetX) {
                currentH = targetX - x;
            }

            // RK4
            let k1 = f(x, y);
            let k2 = f(x + 0.5 * currentH, y + 0.5 * currentH * k1);
            let k3 = f(x + 0.5 * currentH, y + 0.5 * currentH * k2);
            let k4 = f(x + currentH, y + currentH * k3);

            let nextY = y + (currentH / 6) * (k1 + 2 * k2 + 2 * k3 + k4);

            // Only log some steps to avoid huge output
            if (iter < 5 || x + currentH >= targetX) {
                steps.push(`x=${x.toFixed(4)}, y=${y.toFixed(4)} => y_next=${nextY.toFixed(4)}`);
            } else if (iter === 5) {
                steps.push(`... (skipping intermediate steps) ...`);
            }

            x += currentH;
            y = nextY;
            iter++;
        }

        return {
            result: `y(${targetX}) ≈ ${y.toFixed(6)}`,
            steps: [...steps, `Final value at x=${x.toFixed(4)} is ${y.toFixed(6)}`]
        };
    }
};
