module.exports = {
    id: 'physics-work',
    name: 'Work & Power',
    category: 'Physics',
    description: 'Calculate Work (W=Fd) and Power (P=W/t).',
    fields: [
        { name: 'target', label: 'Calculate For', type: 'select', options: ['Work (J)', 'Power (W)'], required: true },
        { name: 'force', label: 'Force (N)', type: 'number', dependsOn: { field: 'target', values: ['Work (J)'] } },
        { name: 'distance', label: 'Distance (m)', type: 'number', dependsOn: { field: 'target', values: ['Work (J)'] } },
        { name: 'angle', label: 'Angle (degrees)', type: 'number', required: false, default: 0, dependsOn: { field: 'target', values: ['Work (J)'] } },
        { name: 'work', label: 'Work (J)', type: 'number', dependsOn: { field: 'target', values: ['Power (W)'] } },
        { name: 'time', label: 'Time (s)', type: 'number', dependsOn: { field: 'target', values: ['Power (W)'] } }
    ],
    calculate: (inputs) => {
        const target = inputs.target;

        if (target === 'Work (J)') {
            const F = parseFloat(inputs.force);
            const d = parseFloat(inputs.distance);
            const theta = parseFloat(inputs.angle || 0);

            const work = F * d * Math.cos(theta * Math.PI / 180);

            return {
                result: `Work: ${work.toFixed(2)} J`,
                steps: [
                    `W = F * d * cos(θ)`,
                    `W = ${F} * ${d} * cos(${theta}°) = ${work.toFixed(2)} Joules`
                ]
            };
        } else {
            const W = parseFloat(inputs.work);
            const t = parseFloat(inputs.time);

            if (t === 0) throw new Error("Time cannot be zero.");

            const power = W / t;

            return {
                result: `Power: ${power.toFixed(2)} W`,
                steps: [
                    `P = W / t`,
                    `P = ${W} / ${t} = ${power.toFixed(2)} Watts`
                ]
            };
        }
    }
};
