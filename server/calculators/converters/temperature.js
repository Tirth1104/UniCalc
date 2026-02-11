module.exports = {
    id: 'converters-temperature',
    name: 'Temperature Converter',
    category: 'Converters',
    description: 'Convert between Celsius, Fahrenheit, and Kelvin.',
    fields: [
        { name: 'value', label: 'Value', type: 'number', required: true },
        { name: 'from', label: 'From', type: 'select', options: ['Celsius', 'Fahrenheit', 'Kelvin'], required: true },
        { name: 'to', label: 'To', type: 'select', options: ['Celsius', 'Fahrenheit', 'Kelvin'], required: true }
    ],
    calculate: (inputs) => {
        const val = parseFloat(inputs.value);
        let celsius;
        let result;
        let step1, step2;

        // Convert to Celsius first
        if (inputs.from === 'Celsius') {
            celsius = val;
            step1 = `Already Celsius`;
        } else if (inputs.from === 'Fahrenheit') {
            celsius = (val - 32) * 5 / 9;
            step1 = `(${val}°F - 32) × 5/9 = ${celsius.toFixed(2)}°C`;
        } else if (inputs.from === 'Kelvin') {
            celsius = val - 273.15;
            step1 = `${val}K - 273.15 = ${celsius.toFixed(2)}°C`;
        }

        // Convert from Celsius to Target
        if (inputs.to === 'Celsius') {
            result = celsius;
            step2 = `Target is Celsius`;
        } else if (inputs.to === 'Fahrenheit') {
            result = (celsius * 9 / 5) + 32;
            step2 = `(${celsius.toFixed(2)}°C × 9/5) + 32 = ${result.toFixed(2)}°F`;
        } else if (inputs.to === 'Kelvin') {
            result = celsius + 273.15;
            step2 = `${celsius.toFixed(2)}°C + 273.15 = ${result.toFixed(2)}K`;
        }

        return {
            result: result.toFixed(2),
            steps: [step1, step2]
        };
    }
};
