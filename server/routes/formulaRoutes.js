const express = require('express');
const router = express.Router();
const { getFormulas, saveFormula } = require('../controllers/formulaController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getFormulas).post(protect, saveFormula);

module.exports = router;
