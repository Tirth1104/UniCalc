const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, 'calculators', 'math');
const calculators = [];

function loadCalculators(dir) {
    if (!fs.existsSync(dir)) {
        console.error(`Directory not found: ${dir}`);
        return;
    }
    const items = fs.readdirSync(dir);

    for (const item of items) {
        const fullPath = path.join(dir, item);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
            loadCalculators(fullPath);
        } else if (item.endsWith('.js') && item !== 'index.js') {
            console.log(`Attempting to load: ${item}`);
            try {
                const calc = require(fullPath);
                if (calc.id && calc.name && calc.calculate) {
                    console.log(`SUCCESS: Loaded ${calc.id} (${calc.name})`);
                    calculators.push(calc);
                } else {
                    console.warn(`WARNING: Invalid calculator export in ${item}`);
                }
            } catch (err) {
                console.error(`ERROR loading ${item}:`, err.message);
                if (err.code === 'MODULE_NOT_FOUND') {
                    console.error(`Make sure all dependencies are installed. Missing module: ${err.message}`);
                }
            }
        }
    }
}

console.log(`Scanning directory: ${targetDir}`);
loadCalculators(targetDir);
console.log(`Total loaded from math: ${calculators.length}`);
