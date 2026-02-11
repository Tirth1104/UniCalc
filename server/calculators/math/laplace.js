module.exports = {
    id: 'math-laplace',
    name: 'Laplace Transform',
    category: 'Advanced Math',
    description: 'Find Symbolic Laplace Transform F(s) for common functions.',
    fields: [
        { name: 'func', label: 'Function f(t) (e.g., sin(at), e^at, t^n)', type: 'text', required: true }
    ],
    calculate: (inputs) => {
        let f = inputs.func.toLowerCase().replace(/\s+/g, '');
        let result = "";
        let steps = [`Input: f(t) = ${inputs.func}`];

        // Basic Pattern Matching
        // 1. Constant: c -> c/s
        if (!isNaN(parseFloat(f))) {
            result = `${f}/s`;
            steps.push(`Rule: L{c} = c/s`);
        }
        // 2. Exponential: e^(at) -> 1/(s-a)
        else if (f.startsWith('e^')) {
            // Extract 'a' from e^(at) or e^t
            // Simplified regex for e^(at)
            const match = f.match(/e\^\(?(-?\d*\.?\d*)?t\)?/);
            if (match) {
                let a = match[1];
                if (a === undefined || a === '') a = '1';
                if (a === '-') a = '-1';
                result = `1 / (s - (${a}))`;
                steps.push(`Rule: L{e^(at)} = 1/(s-a)`);
            }
        }
        // 3. Sine: sin(at) -> a/(s^2 + a^2)
        else if (f.startsWith('sin(')) {
            const match = f.match(/sin\((-?\d*\.?\d*)?t\)/);
            if (match) {
                let a = match[1];
                if (a === undefined || a === '') a = '1';
                if (a === '-') a = '-1';
                const aVal = parseFloat(a);
                const aSq = isNaN(aVal) ? `${a}^2` : aVal * aVal;
                result = `${a} / (s^2 + ${aSq})`;
                steps.push(`Rule: L{sin(at)} = a/(s^2 + a^2)`);
            }
        }
        // 4. Cosine: cos(at) -> s/(s^2 + a^2)
        else if (f.startsWith('cos(')) {
            const match = f.match(/cos\((-?\d*\.?\d*)?t\)/);
            if (match) {
                let a = match[1];
                if (a === undefined || a === '') a = '1';
                if (a === '-') a = '-1';
                const aVal = parseFloat(a);
                const aSq = isNaN(aVal) ? `${a}^2` : aVal * aVal;
                result = `s / (s^2 + ${aSq})`;
                steps.push(`Rule: L{cos(at)} = s/(s^2 + a^2)`);
            }
        }
        // 5. Power: t^n -> n! / s^(n+1)
        else if (f.match(/^t\^(\d+)$/)) {
            const match = f.match(/^t\^(\d+)$/);
            const n = parseInt(match[1]);

            // Factorial function
            const factorial = (n) => n <= 1 ? 1 : n * factorial(n - 1);
            const fact = factorial(n);

            result = `${fact} / s^${n + 1}`;
            steps.push(`Rule: L{t^n} = n! / s^(n+1)`);
        }
        // 6. Just t -> 1/s^2
        else if (f === 't') {
            result = `1 / s^2`;
            steps.push(`Rule: L{t} = 1/s^2`);
        }
        else {
            result = "No match found in basic table.";
            steps.push("Function too complex for this basic symbolic solver.");
            steps.push("Supported formats: constant, t, t^n, e^(at), sin(at), cos(at).");
        }

        return {
            result: `F(s) = ${result}`,
            steps: steps
        };
    }
};
