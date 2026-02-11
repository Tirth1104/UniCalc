const mongoose = require('mongoose');
const History = require('../models/History');

// @desc    Get user history
// @route   GET /api/history
// @access  Private
const getHistory = async (req, res) => {
    if (mongoose.connection.readyState !== 1) {
        return res.status(200).json([]);
    }
    try {
        const history = await History.find({ userId: req.user.id }).sort({ createdAt: -1 }).limit(50);
        res.status(200).json(history);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Save calculation history
// @route   POST /api/history
// @access  Private
const saveHistory = async (req, res) => {
    const { calculatorType, expression, result } = req.body;

    if (!calculatorType || !expression || !result) {
        return res.status(400).json({ message: 'Please add all fields' });
    }

    if (mongoose.connection.readyState !== 1) {
        return res.status(200).json({
            _id: Math.random().toString(36).substr(2, 9),
            calculatorType,
            expression,
            result,
            createdAt: new Date().toISOString()
        });
    }

    try {
        const history = await History.create({
            userId: req.user.id,
            calculatorType,
            expression,
            result,
        });
        res.status(200).json(history);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getHistory,
    saveHistory,
};
