module.exports = {
    id: 'health-bmr',
    name: 'BMR Calculator',
    category: 'Health',
    description: 'Calculate Basal Metabolic Rate (Mifflin-St Jeor).',
    fields: [
        { name: 'gender', label: 'Gender', type: 'select', options: ['Male', 'Female'], required: true },
        { name: 'weight', label: 'Weight (kg)', type: 'number', required: true },
        { name: 'height', label: 'Height (cm)', type: 'number', required: true },
        { name: 'age', label: 'Age (years)', type: 'number', required: true },
        { name: 'activity', label: 'Activity Level', type: 'select', options: ['Sedentary', 'Lightly active', 'Moderately active', 'Very active', 'Extra active'], required: true }
    ],
    calculate: (inputs) => {
        const weight = parseFloat(inputs.weight);
        const height = parseFloat(inputs.height);
        const age = parseFloat(inputs.age);

        // Mifflin-St Jeor Equation
        let bmr = (10 * weight) + (6.25 * height) - (5 * age);
        if (inputs.gender === 'Male') bmr += 5;
        else bmr -= 161;

        const activityMultipliers = {
            'Sedentary': 1.2,
            'Lightly active': 1.375,
            'Moderately active': 1.55,
            'Very active': 1.725,
            'Extra active': 1.9
        };

        const tdee = bmr * activityMultipliers[inputs.activity];

        return {
            result: `BMR: ${Math.round(bmr)} kcal/day`,
            steps: [
                `Gender: ${inputs.gender}`,
                `BMR Base: ${Math.round(bmr)} kcal`,
                `Activity Multiplier: ${activityMultipliers[inputs.activity]} (${inputs.activity})`,
                `TDEE (Total Daily Energy Expenditure): ${Math.round(tdee)} kcal/day`
            ]
        };
    }
};
