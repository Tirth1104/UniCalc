module.exports = {
    id: 'math-volume',
    name: 'Volume Calculator',
    category: 'Geometry',
    description: 'Calculate the volume of 3D shapes.',
    fields: [
        {
            name: 'shape',
            label: 'Shape',
            type: 'select',
            options: ['Cube', 'Sphere', 'Cylinder'],
            required: true
        },
        {
            name: 'side',
            label: 'Side Length',
            type: 'number',
            required: false,
            dependsOn: { field: 'shape', values: ['Cube'] }
        },
        {
            name: 'radius',
            label: 'Radius',
            type: 'number',
            required: false,
            dependsOn: { field: 'shape', values: ['Sphere', 'Cylinder'] }
        },
        {
            name: 'height',
            label: 'Height',
            type: 'number',
            required: false,
            dependsOn: { field: 'shape', values: ['Cylinder'] }
        }
    ],
    calculate: (inputs) => {
        const { shape } = inputs;
        let result = 0;
        let steps = [];

        if (shape === 'Cube') {
            const side = parseFloat(inputs.side);
            result = Math.pow(side, 3);
            steps.push(`Volume = Side³`);
            steps.push(`${side}³ = ${result}`);
        } else if (shape === 'Sphere') {
            const radius = parseFloat(inputs.radius);
            result = (4 / 3) * Math.PI * Math.pow(radius, 3);
            steps.push(`Volume = (4/3) * π * Radius³`);
            steps.push(`(4/3) * 3.14159 * ${radius}³ = ${result.toFixed(2)}`);
        } else if (shape === 'Cylinder') {
            const radius = parseFloat(inputs.radius);
            const height = parseFloat(inputs.height);
            result = Math.PI * Math.pow(radius, 2) * height;
            steps.push(`Volume = π * Radius² * Height`);
            steps.push(`3.14159 * ${radius}² * ${height} = ${result.toFixed(2)}`);
        }

        return {
            result: result,
            steps: steps
        };
    }
};
