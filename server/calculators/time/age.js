module.exports = {
    id: 'time-age',
    name: 'Age Calculator',
    category: 'Time',
    description: 'Calculate exact age from date of birth.',
    fields: [
        { name: 'dob', label: 'Date of Birth', type: 'date', required: true }
    ],
    calculate: (inputs) => {
        const birthDate = new Date(inputs.dob);
        const today = new Date();

        if (birthDate > today) {
            throw new Error('Date of birth cannot be in the future.');
        }

        let years = today.getFullYear() - birthDate.getFullYear();
        let months = today.getMonth() - birthDate.getMonth();
        let days = today.getDate() - birthDate.getDate();

        // Adjust for negative days
        if (days < 0) {
            months--;
            // Get days in the previous month
            const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            days += lastMonth.getDate();
        }

        // Adjust for negative months
        if (months < 0) {
            years--;
            months += 12;
        }

        const resultString = `${years} years, ${months} months, ${days} days old`;

        // Calculate total days for fun/extra info
        const totalTime = today.getTime() - birthDate.getTime();
        const totalDays = Math.floor(totalTime / (1000 * 3600 * 24));

        return {
            result: resultString,
            steps: [
                `Birth Date: ${birthDate.toDateString()}`,
                `Today: ${today.toDateString()}`,
                `Year difference: ${years}`,
                `Month difference: ${months}`,
                `Day difference: ${days}`,
                `Total days alive: ${totalDays.toLocaleString()}`
            ]
        };
    }
};
