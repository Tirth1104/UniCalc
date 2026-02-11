const mongoose = require('mongoose');
const Formula = require('../models/Formula');

// @desc    Get user formulas
// @route   GET /api/formulas
// @access  Private
const getFormulas = async (req, res) => {
    if (mongoose.connection.readyState !== 1) {
        return res.status(200).json([]);
    }
    try {
        const formulas = await Formula.find({ userId: req.user.id });
        res.status(200).json(formulas);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Save custom formula
// @route   POST /api/formulas
// @access  Private
const saveFormula = async (req, res) => {
    const { name, formula, variables } = req.body;

    if (!name || !formula) {
        return res.status(400).json({ message: 'Please add name and formula' });
    }

    if (mongoose.connection.readyState !== 1) {
        return res.status(200).json({
            _id: Math.random().toString(36).substr(2, 9),
            name,
            formula,
            variables,
            createdAt: new Date().toISOString()
        });
    }

    try {
        const newFormula = await Formula.create({
            userId: req.user.id,
            name,
            formula,
            variables,
        });
        res.status(200).json(newFormula);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getFormulas,
    saveFormula,
};
