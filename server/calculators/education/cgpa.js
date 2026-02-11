module.exports = {
    id: 'academic-cgpa',
    name: 'CGPA Calculator',
    category: 'Academic',
    description: 'Calculate Cumulative Grade Point Average.',
    fields: [
        { name: 'semesters', label: 'Number of Semesters', type: 'select', options: ['1', '2', '3', '4', '5', '6', '7', '8'], required: true },
        // Dynamic fields for each semester
        { name: 'gpa1', label: 'Semester 1 GPA', type: 'number', required: true, min: 0, max: 10, dependsOn: { field: 'semesters', values: ['1', '2', '3', '4', '5', '6', '7', '8'] } },
        { name: 'credits1', label: 'Semester 1 Credits', type: 'number', required: true, min: 1, dependsOn: { field: 'semesters', values: ['1', '2', '3', '4', '5', '6', '7', '8'] } },

        { name: 'gpa2', label: 'Semester 2 GPA', type: 'number', required: false, min: 0, max: 10, dependsOn: { field: 'semesters', values: ['2', '3', '4', '5', '6', '7', '8'] } },
        { name: 'credits2', label: 'Semester 2 Credits', type: 'number', required: false, min: 1, dependsOn: { field: 'semesters', values: ['2', '3', '4', '5', '6', '7', '8'] } },

        { name: 'gpa3', label: 'Semester 3 GPA', type: 'number', required: false, min: 0, max: 10, dependsOn: { field: 'semesters', values: ['3', '4', '5', '6', '7', '8'] } },
        { name: 'credits3', label: 'Semester 3 Credits', type: 'number', required: false, min: 1, dependsOn: { field: 'semesters', values: ['3', '4', '5', '6', '7', '8'] } },

        { name: 'gpa4', label: 'Semester 4 GPA', type: 'number', required: false, min: 0, max: 10, dependsOn: { field: 'semesters', values: ['4', '5', '6', '7', '8'] } },
        { name: 'credits4', label: 'Semester 4 Credits', type: 'number', required: false, min: 1, dependsOn: { field: 'semesters', values: ['4', '5', '6', '7', '8'] } },

        { name: 'gpa5', label: 'Semester 5 GPA', type: 'number', required: false, min: 0, max: 10, dependsOn: { field: 'semesters', values: ['5', '6', '7', '8'] } },
        { name: 'credits5', label: 'Semester 5 Credits', type: 'number', required: false, min: 1, dependsOn: { field: 'semesters', values: ['5', '6', '7', '8'] } },

        { name: 'gpa6', label: 'Semester 6 GPA', type: 'number', required: false, min: 0, max: 10, dependsOn: { field: 'semesters', values: ['6', '7', '8'] } },
        { name: 'credits6', label: 'Semester 6 Credits', type: 'number', required: false, min: 1, dependsOn: { field: 'semesters', values: ['6', '7', '8'] } },

        { name: 'gpa7', label: 'Semester 7 GPA', type: 'number', required: false, min: 0, max: 10, dependsOn: { field: 'semesters', values: ['7', '8'] } },
        { name: 'credits7', label: 'Semester 7 Credits', type: 'number', required: false, min: 1, dependsOn: { field: 'semesters', values: ['7', '8'] } },

        { name: 'gpa8', label: 'Semester 8 GPA', type: 'number', required: false, min: 0, max: 10, dependsOn: { field: 'semesters', values: ['8'] } },
        { name: 'credits8', label: 'Semester 8 Credits', type: 'number', required: false, min: 1, dependsOn: { field: 'semesters', values: ['8'] } },
    ],
    calculate: (inputs) => {
        let totalPoints = 0;
        let totalCredits = 0;
        const count = parseInt(inputs.semesters);
        const steps = [];

        for (let i = 1; i <= count; i++) {
            const gpa = parseFloat(inputs[`gpa${i}`]);
            const credits = parseFloat(inputs[`creditscredits${i}`] || inputs[`credits${i}`]); // typo check

            if (!isNaN(gpa) && !isNaN(credits)) {
                const points = gpa * credits;
                totalPoints += points;
                totalCredits += credits;
                steps.push(`Semester ${i}: ${gpa} * ${credits} credits = ${points.toFixed(2)} points`);
            }
        }

        const cgpa = totalCredits > 0 ? (totalPoints / totalCredits) : 0;

        return {
            result: `CGPA: ${cgpa.toFixed(2)}`,
            steps: [
                ...steps,
                `Total Points: ${totalPoints.toFixed(2)}`,
                `Total Credits: ${totalCredits}`,
                `CGPA = Total Points / Total Credits = ${cgpa.toFixed(2)}`
            ]
        };
    }
};
