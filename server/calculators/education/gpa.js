module.exports = {
    id: 'education-gpa',
    name: 'GPA Calculator',
    category: 'Academic',
    description: 'Calculate Semester GPA (SGPA) based on course grades and credits.',
    fields: [
        {
            name: 'numCourses',
            label: 'Number of Courses',
            type: 'select',
            options: ['1', '2', '3', '4', '5', '6', '7', '8'],
            required: true
        },
        // Course 1
        { name: 'grade1', label: 'Course 1 Grade', type: 'number', required: true, min: 0, max: 10, dependsOn: { field: 'numCourses', values: ['1', '2', '3', '4', '5', '6', '7', '8'] } },
        { name: 'credit1', label: 'Course 1 Credits', type: 'number', required: true, min: 0, dependsOn: { field: 'numCourses', values: ['1', '2', '3', '4', '5', '6', '7', '8'] } },
        // Course 2
        { name: 'grade2', label: 'Course 2 Grade', type: 'number', required: true, min: 0, max: 10, dependsOn: { field: 'numCourses', values: ['2', '3', '4', '5', '6', '7', '8'] } },
        { name: 'credit2', label: 'Course 2 Credits', type: 'number', required: true, min: 0, dependsOn: { field: 'numCourses', values: ['2', '3', '4', '5', '6', '7', '8'] } },
        // Course 3
        { name: 'grade3', label: 'Course 3 Grade', type: 'number', required: true, min: 0, max: 10, dependsOn: { field: 'numCourses', values: ['3', '4', '5', '6', '7', '8'] } },
        { name: 'credit3', label: 'Course 3 Credits', type: 'number', required: true, min: 0, dependsOn: { field: 'numCourses', values: ['3', '4', '5', '6', '7', '8'] } },
        // Course 4
        { name: 'grade4', label: 'Course 4 Grade', type: 'number', required: true, min: 0, max: 10, dependsOn: { field: 'numCourses', values: ['4', '5', '6', '7', '8'] } },
        { name: 'credit4', label: 'Course 4 Credits', type: 'number', required: true, min: 0, dependsOn: { field: 'numCourses', values: ['4', '5', '6', '7', '8'] } },
        // Course 5
        { name: 'grade5', label: 'Course 5 Grade', type: 'number', required: true, min: 0, max: 10, dependsOn: { field: 'numCourses', values: ['5', '6', '7', '8'] } },
        { name: 'credit5', label: 'Course 5 Credits', type: 'number', required: true, min: 0, dependsOn: { field: 'numCourses', values: ['5', '6', '7', '8'] } },
        // Course 6
        { name: 'grade6', label: 'Course 6 Grade', type: 'number', required: true, min: 0, max: 10, dependsOn: { field: 'numCourses', values: ['6', '7', '8'] } },
        { name: 'credit6', label: 'Course 6 Credits', type: 'number', required: true, min: 0, dependsOn: { field: 'numCourses', values: ['6', '7', '8'] } },
        // Course 7
        { name: 'grade7', label: 'Course 7 Grade', type: 'number', required: true, min: 0, max: 10, dependsOn: { field: 'numCourses', values: ['7', '8'] } },
        { name: 'credit7', label: 'Course 7 Credits', type: 'number', required: true, min: 0, dependsOn: { field: 'numCourses', values: ['7', '8'] } },
        // Course 8
        { name: 'grade8', label: 'Course 8 Grade', type: 'number', required: true, min: 0, max: 10, dependsOn: { field: 'numCourses', values: ['8'] } },
        { name: 'credit8', label: 'Course 8 Credits', type: 'number', required: true, min: 0, dependsOn: { field: 'numCourses', values: ['8'] } }
    ],
    calculate: (inputs) => {
        let totalPoints = 0;
        let totalCredits = 0;
        let steps = [];
        const numCourses = parseInt(inputs.numCourses || '0');

        for (let i = 1; i <= numCourses; i++) {
            const gradeStr = inputs[`grade${i}`];
            const creditStr = inputs[`credit${i}`];

            if (gradeStr !== undefined && creditStr !== undefined) {
                const grade = parseFloat(gradeStr);
                const credit = parseFloat(creditStr);

                totalPoints += grade * credit;
                totalCredits += credit;
                steps.push(`Course ${i}: ${grade} * ${credit} = ${(grade * credit).toFixed(2)} points`);
            }
        }

        if (totalCredits === 0) throw new Error('Total credits cannot be zero');

        const gpa = totalPoints / totalCredits;

        return {
            result: `GPA: ${gpa.toFixed(2)} / 10.0`,
            steps: [
                ...steps,
                `Total Points: ${totalPoints.toFixed(2)}`,
                `Total Credits: ${totalCredits}`,
                `GPA = Total Points / Total Credits`,
                `${totalPoints.toFixed(2)} / ${totalCredits} = ${gpa.toFixed(2)}`
            ]
        };
    }
};
