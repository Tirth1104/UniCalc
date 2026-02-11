const mongoose = require('mongoose');

const historySchema = mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    calculatorType: { type: String, required: true },
    expression: { type: String, required: true },
    result: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model('History', historySchema);
