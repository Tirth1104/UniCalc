const mongoose = require('mongoose');

const formulaSchema = mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    formula: { type: String, required: true },
    variables: { type: [String], default: [] }
}, { timestamps: true });

module.exports = mongoose.model('Formula', formulaSchema);
