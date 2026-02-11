const express = require('express');
const router = express.Router();
const {
    listCalculators,
    getCalculator,
    runCalculator,
    evaluateExpression
} = require('../controllers/calculatorController');

// Legacy route
router.post('/evaluate', evaluateExpression);

// New Dynamic Routes
router.get('/list', listCalculators);
router.get('/:id', getCalculator);
router.post('/:id', runCalculator);

module.exports = router;
