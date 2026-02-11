module.exports = {
    id: 'math-area',
    name: 'Area Calculator',
    category: 'Geometry',
    description: 'Calculate the area of various shapes.',
    fields: [
        {
            name: 'shape',
            label: 'Shape',
            type: 'select',
            options: ['Rectangle', 'Circle', 'Triangle'],
            required: true
        },
        {
            name: 'width',
            label: 'Width/Base',
            type: 'number',
            required: false, // Conditional requirements handled in validation/frontend if complex
            dependsOn: { field: 'shape', values: ['Rectangle', 'Triangle'] }
        },
        {
            name: 'height',
            label: 'Height',
            type: 'number',
            required: false,
            dependsOn: { field: 'shape', values: ['Rectangle', 'Triangle'] }
        },
        {
            name: 'radius',
            label: 'Radius',
            type: 'number',
            required: false,
            dependsOn: { field: 'shape', values: ['Circle'] }
        }
    ],
    calculate: (inputs) => {
        const { shape } = inputs;
        let result = 0;
        let steps = [];

        if (shape === 'Rectangle') {
            const width = parseFloat(inputs.width);
            const height = parseFloat(inputs.height);
            result = width * height;
            steps.push(`Area = Width * Height`);
            steps.push(`${width} * ${height} = ${result}`);
        } else if (shape === 'Circle') {
            const radius = parseFloat(inputs.radius);
            result = Math.PI * radius * radius;
            steps.push(`Area = π * Radius²`);
            steps.push(`3.14159 * ${radius}^2 = ${result.toFixed(2)}`);
        } else if (shape === 'Triangle') {
            const width = parseFloat(inputs.width);
            const height = parseFloat(inputs.height);
            result = 0.5 * width * height;
            steps.push(`Area = 0.5 * Base * Height`);
            steps.push(`0.5 * ${width} * ${height} = ${result}`);
        }

        return {
            result: result,
            steps: steps
        };
    }
};
