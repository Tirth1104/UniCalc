const fs = require('fs');
const path = require('path');

const calculators = {};
const categories = {};

const loadCalculators = (dir) => {
    const files = fs.readdirSync(dir);

    for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
            if (file !== 'utils') { // Skip utils
                loadCalculators(fullPath);
            }
        } else if (file.endsWith('.js') && file !== 'index.js') {
            try {
                const calc = require(fullPath);
                if (calc.id && calc.name && calc.calculate) {
                    calculators[calc.id] = calc;

                    if (!categories[calc.category]) {
                        categories[calc.category] = [];
                    }
                    categories[calc.category].push({
                        id: calc.id,
                        name: calc.name,
                        description: calc.description,
                        path: `/calc/${calc.id}`
                    });
                    console.log(`Loaded calculator: ${calc.id}`);
                }
            } catch (err) {
                console.error(`Failed to load calculator from ${fullPath}:`, err);
            }
        }
    }
};

// Initial load
loadCalculators(__dirname);

module.exports = {
    calculators,
    categories
};
