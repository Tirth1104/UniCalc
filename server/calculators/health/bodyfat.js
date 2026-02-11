module.exports = {
    id: 'health-bodyfat',
    name: 'Body Fat %',
    category: 'Health',
    description: 'Estimate body fat percentage (US Navy Method).',
    fields: [
        { name: 'gender', label: 'Gender', type: 'select', options: ['Male', 'Female'], required: true },
        { name: 'waist', label: 'Waist (cm)', type: 'number', required: true },
        { name: 'neck', label: 'Neck (cm)', type: 'number', required: true },
        { name: 'height', label: 'Height (cm)', type: 'number', required: true },
        { name: 'hip', label: 'Hip (cm) [Female only]', type: 'number', required: false, dependsOn: { field: 'gender', values: ['Female'] } }
    ],
    calculate: (inputs) => {
        const waist = parseFloat(inputs.waist);
        const neck = parseFloat(inputs.neck);
        const height = parseFloat(inputs.height);

        let bodyFat = 0;

        if (inputs.gender === 'Male') {
            // 495 / (1.0324 - 0.19077 * log10(waist - neck) + 0.15456 * log10(height)) - 450
            bodyFat = 495 / (1.0324 - 0.19077 * Math.log10(waist - neck) + 0.15456 * Math.log10(height)) - 450;
        } else {
            const hip = parseFloat(inputs.hip);
            // 495 / (1.29579 - 0.35004 * log10(waist + hip - neck) + 0.22100 * log10(height)) - 450
            bodyFat = 495 / (1.29579 - 0.35004 * Math.log10(waist + hip - neck) + 0.22100 * Math.log10(height)) - 450;
        }

        return {
            result: `${bodyFat.toFixed(1)}% Body Fat`,
            steps: [
                `Gender: ${inputs.gender}`,
                `Method: US Navy Circumference Method`,
                `Body Fat: ${bodyFat.toFixed(2)}%`
            ]
        };
    }
};
