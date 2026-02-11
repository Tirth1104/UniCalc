module.exports = {
    id: 'ai-confusion',
    name: 'Confusion Matrix Metrics',
    category: 'AI',
    description: 'Calculate Accuracy, Precision, Recall, F1.',
    fields: [
        { name: 'tp', label: 'True Positives (TP)', type: 'number', required: true, min: 0 },
        { name: 'tn', label: 'True Negatives (TN)', type: 'number', required: true, min: 0 },
        { name: 'fp', label: 'False Positives (FP)', type: 'number', required: true, min: 0 },
        { name: 'fn', label: 'False Negatives (FN)', type: 'number', required: true, min: 0 }
    ],
    calculate: (inputs) => {
        const tp = parseFloat(inputs.tp);
        const tn = parseFloat(inputs.tn);
        const fp = parseFloat(inputs.fp);
        const fn = parseFloat(inputs.fn);

        const total = tp + tn + fp + fn;

        if (total === 0) throw new Error("Total samples cannot be zero.");

        const accuracy = (tp + tn) / total;
        const precision = (tp + fp) > 0 ? tp / (tp + fp) : 0;
        const recall = (tp + fn) > 0 ? tp / (tp + fn) : 0; // Sensitivity
        const f1 = (precision + recall) > 0 ? 2 * ((precision * recall) / (precision + recall)) : 0;

        return {
            result: `F1 Score: ${f1.toFixed(3)}`,
            steps: [
                `Accuracy = (TP + TN) / Total = ${accuracy.toFixed(3)}`,
                `Precision = TP / (TP + FP) = ${precision.toFixed(3)}`,
                `Recall = TP / (TP + FN) = ${recall.toFixed(3)}`,
                `F1 Score = 2 * (Precision * Recall) / (Precision + Recall) = ${f1.toFixed(3)}`
            ]
        };
    }
};
