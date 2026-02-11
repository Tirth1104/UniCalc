const math = require('mathjs');

module.exports = {
    id: 'algebra-quadratic',
    name: 'Quadratic Formula',
    category: 'Algebra',
    description: 'Solve ax² + bx + c = 0',
    fields: [
        { name: 'a', label: 'Coefficient a', type: 'number', required: true },
        { name: 'b', label: 'Coefficient b', type: 'number', required: true },
        { name: 'c', label: 'Coefficient c', type: 'number', required: true }
    ],
    calculate: (inputs) => {
        const a = parseFloat(inputs.a);
        const b = parseFloat(inputs.b);
        const c = parseFloat(inputs.c);

        const discriminant = (b * b) - (4 * a * c);
        let steps = [
            `Discriminant (Δ) = b² - 4ac`,
            `Δ = (${b})² - 4(${a})(${c})`,
            `Δ = ${b * b} - ${4 * a * c}`,
            `Δ = ${discriminant}`
        ];

        let result;
        if (discriminant > 0) {
            const root1 = (-b + Math.sqrt(discriminant)) / (2 * a);
            const root2 = (-b - Math.sqrt(discriminant)) / (2 * a);
            result = `x1 = ${root1}, x2 = ${root2}`;
            steps.push(`Two real roots: (-b ± √Δ) / 2a`);
        } else if (discriminant === 0) {
            const root = -b / (2 * a);
            result = `x = ${root}`;
            steps.push(`One real root: -b / 2a`);
        } else {
            result = "Complex Roots";
            steps.push(`Negative discriminant means complex roots.`);
        }

        return {
            result: result,
            steps: steps
        };
    }
};
