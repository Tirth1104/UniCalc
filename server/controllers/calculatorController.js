const { calculators, categories } = require('../calculators'); // Load from registry

// @desc    List all available calculators (grouped by category optional)
// @route   GET /api/calc/list
// @access  Public
const listCalculators = (req, res) => {
    // Return list of calculator metadata (excluding logic)
    const list = Object.values(calculators).map(calc => ({
        id: calc.id,
        name: calc.name,
        category: calc.category,
        description: calc.description,
        formula: calc.formula,
        fields: calc.fields
    }));
    res.status(200).json(list);
};

// @desc    Get calculator details by ID
// @route   GET /api/calc/:id
// @access  Public
const getCalculator = (req, res) => {
    const { id } = req.params;
    const calc = calculators[id];

    if (!calc) {
        return res.status(404).json({ message: 'Calculator not found' });
    }

    res.status(200).json({
        id: calc.id,
        name: calc.name,
        category: calc.category,
        description: calc.description,
        formula: calc.formula,
        fields: calc.fields
    });
};

// @desc    Run a specific calculator
// @route   POST /api/calc/:id
// @access  Public
const runCalculator = async (req, res) => {
    const { id } = req.params;
    const inputs = req.body;

    const calc = calculators[id];

    if (!calc) {
        return res.status(404).json({ message: 'Calculator not found' });
    }

    try {
        const output = await calc.calculate(inputs);
        res.status(200).json(output);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Evaluate expression (Legacy support)
// @route   POST /api/calc/evaluate
const evaluateExpression = require('./calculatorController').evaluateExpression; // Wait, circular? No.

// We should keep the old 'evaluateExpression' if needed, or reimplement it here.
// The old one used mathjs directly. I'll just include it here to avoid breaking changes if client uses it.
const math = require('mathjs');
const legacyEvaluate = async (req, res) => {
    const { expression, precision } = req.body;
    if (!expression) return res.status(400).json({ message: 'Please provide an expression' });
    try {
        let result = math.evaluate(expression);
        if (precision && typeof result === 'number') {
            result = math.format(result, { precision: parseInt(precision) });
        }
        res.status(200).json({ result });
    } catch (error) {
        res.status(400).json({ message: 'Invalid expression', error: error.message });
    }
};

module.exports = {
    listCalculators,
    getCalculator,
    runCalculator,
    evaluateExpression: legacyEvaluate
};
