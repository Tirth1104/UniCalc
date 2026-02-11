module.exports = {
    id: 'education-grade',
    name: 'Grade Calculator',
    category: 'Academic',
    description: 'Calculate percentage and letter grade.',
                fields: [
                    { name: 'earned', label: 'Points Earned', type: 'number', required: true },
                    { name: 'total', label: 'Total Points', type: 'number', required: true }
                ],
                    calculate: (inputs) => {
                        const earned = parseFloat(inputs.earned);
                        const total = parseFloat(inputs.total);

                        if (total === 0) throw new Error('Total points cannot be zero');

                        const percentage = (earned / total) * 100;
                        let letter = 'F';

                        if (percentage >= 90) letter = 'A';
                        else if (percentage >= 80) letter = 'B';
                        else if (percentage >= 70) letter = 'C';
                        else if (percentage >= 60) letter = 'D';

                        return {
                            result: `${percentage.toFixed(2)}% (${letter})`,
                            steps: [
                                `Percentage = (Earned / Total) * 100`,
                                `(${earned} / ${total}) * 100 = ${percentage.toFixed(2)}%`,
                                `Letter Grade Scale: 90=A, 80=B, 70=C, 60=D, <60=F`,
                                `Grade: ${letter}`
                            ]
                        };
                    }
};
