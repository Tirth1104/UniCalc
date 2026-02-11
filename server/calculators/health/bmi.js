module.exports = {
    id: 'health-bmi',
    name: 'BMI Calculator',
    category: 'Health',
    description: 'Calculate Body Mass Index.',
    fields: [
        { name: 'weight', label: 'Weight (kg)', type: 'number', required: true, min: 1 },
        { name: 'height', label: 'Height (cm)', type: 'number', required: true, min: 1 }
    ],
    calculate: (inputs) => {
        const weight = parseFloat(inputs.weight);
        const heightCm = parseFloat(inputs.height);
        const heightM = heightCm / 100;

        const bmi = weight / (heightM * heightM);
        let category = '';

        if (bmi < 18.5) category = 'Underweight';
        else if (bmi < 25) category = 'Normal weight';
        else if (bmi < 30) category = 'Overweight';
        else category = 'Obesity';

        return {
            result: `BMI: ${bmi.toFixed(1)} (${category})`,
            steps: [
                `Weight: ${weight} kg`,
                `Height: ${heightM} m`,
                `BMI = weight / (height * height)`,
                `${weight} / (${heightM} * ${heightM}) = ${bmi.toFixed(2)}`,
                `Category: ${category}`
            ]
        };
    }
};
