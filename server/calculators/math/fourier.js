const { evaluate, pi, cos, sin } = require('mathjs');

module.exports = {
    id: 'math-fourier',
    name: 'Fourier Series Coefficients',
    category: 'Advanced Math',
    description: 'Calculate Fourier coefficients a0, an, bn for f(t).',
    fields: [
        { name: 'func', label: 'Function f(t) (e.g., t^2)', type: 'text', required: true },
        { name: 'L', label: 'Period Limit (L) [-L, L]', type: 'number', required: true },
        { name: 'n', label: 'Number of Terms', type: 'number', required: true, default: 3 }
    ],
    calculate: (inputs) => {
        const funcStr = inputs.func;
        const L = parseFloat(inputs.L);
        const terms = parseInt(inputs.n);

        if (L <= 0) throw new Error("L must be positive.");

        const steps = [`Function: f(t) = ${funcStr}`, `Interval: [-${L}, ${L}]`];

        // Numerical Integration (Simpson's 1/3 Rule)
        const integrate = (g, a, b, n = 100) => {
            const h = (b - a) / n;
            let sum = g(a) + g(b);
            for (let i = 1; i < n; i += 2) sum += 4 * g(a + i * h);
            for (let i = 2; i < n - 1; i += 2) sum += 2 * g(a + i * h);
            return (h / 3) * sum;
        };

        const f = (t) => evaluate(funcStr, { t });

        // Calculate a0
        const a0 = (1 / L) * integrate(f, -L, L);
        steps.push(`a0 = (1/L) * int(f(t)) = ${a0.toFixed(4)}`);

        let seriesStr = `${(a0 / 2).toFixed(4)}`;
        const kValues = [];

        for (let n = 1; n <= terms; n++) {
            const cosTerm = (t) => f(t) * Math.cos((n * Math.PI * t) / L);
            const sinTerm = (t) => f(t) * Math.sin((n * Math.PI * t) / L);

            const an = (1 / L) * integrate(cosTerm, -L, L);
            const bn = (1 / L) * integrate(sinTerm, -L, L);

            kValues.push({ n, an, bn });
            steps.push(`n=${n}: an=${an.toFixed(4)}, bn=${bn.toFixed(4)}`);

            if (Math.abs(an) > 0.001) seriesStr += ` + (${an.toFixed(4)})cos(${n}πt/${L})`;
            if (Math.abs(bn) > 0.001) seriesStr += ` + (${bn.toFixed(4)})sin(${n}πt/${L})`;
        }

        return {
            result: `f(t) ≈ ${seriesStr}`,
            steps: [...steps, `Series approx with ${terms} terms.`]
        };
    }
};
