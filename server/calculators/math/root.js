const { derivative, evaluate, parse } = require('mathjs');

module.exports = {
    id: 'math-root',
    name: 'Root Finding (Newton-Raphson)',
    category: 'Advanced Math',
    description: 'Find roots of a function using Newton-Raphson method.',
    fields: [
        { name: 'function', label: 'Function f(x) (e.g., x^2 - 4)', type: 'text', required: true },
        { name: 'guess', label: 'Initial Guess (x0)', type: 'number', required: true },
        { name: 'tolerance', label: 'Tolerance (e.g., 0.0001)', type: 'number', required: false, default: 0.0001 },
        { name: 'maxIter', label: 'Max Iterations', type: 'number', required: false, default: 100 }
    ],
    calculate: (inputs) => {
        const funcStr = inputs.function;
        let x = parseFloat(inputs.guess);
        const tol = parseFloat(inputs.tolerance || 0.0001);
        const maxIter = parseInt(inputs.maxIter || 100);

        let steps = [`Function: f(x) = ${funcStr}`, `Initial Guess: x0 = ${x}`];

        try {
            // Calculate derivative
            const deriv = derivative(funcStr, 'x');
            steps.push(`Derivative: f'(x) = ${deriv.toString()}`);

            const f = (val) => evaluate(funcStr, { x: val });
            const fPrime = (val) => deriv.evaluate({ x: val });

            for (let i = 0; i < maxIter; i++) {
                const y = f(x);
                const yPrime = fPrime(x);

                if (Math.abs(yPrime) < 1e-10) {
                    throw new Error('Derivative is too close to zero. Newton method failed.');
                }

                const xNew = x - (y / yPrime);
                steps.push(`Iter ${i + 1}: x = ${x.toFixed(6)} - (${y.toFixed(6)} / ${yPrime.toFixed(6)}) = ${xNew.toFixed(6)}`);

                if (Math.abs(xNew - x) < tol) {
                    return {
                        result: `Root found: x ≈ ${xNew.toFixed(6)}`,
                        steps: [...steps, `Converged in ${i + 1} iterations.`]
                    };
                }

                x = xNew;
            }

            return {
                result: `Approximation after ${maxIter} iterations: x ≈ ${x.toFixed(6)}`,
                steps: [...steps, `Did not converge within tolerance.`]
            };

        } catch (error) {
            throw new Error(`Calculation error: ${error.message}`);
        }
    }
};
