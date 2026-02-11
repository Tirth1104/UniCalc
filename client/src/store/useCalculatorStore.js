import { create } from 'zustand';
import * as math from 'mathjs';
import API from '../services/api';

const useCalculatorStore = create((set, get) => ({
    expression: '',
    result: '',
    history: [],
    mode: 'basic', // basic, scientific, graphing, etc.
    angleUnit: 'deg', // deg, rad

    setMode: (mode) => set({ mode }),

    append: (val) => set((state) => ({ expression: state.expression + val })),

    clear: () => set({ expression: '', result: '' }),

    deleteLast: () => set((state) => ({ expression: state.expression.slice(0, -1) })),

    clearHistory: () => set({ history: [] }),

    addToHistory: (item) => set((state) => ({ history: [...state.history, item] })),

    calculate: () => {
        const { expression, angleUnit } = get();
        try {
            // Configure mathjs based on angle unit if needed, 
            // but mathjs functions like sin/cos take args. 
            // We might need a parser wrapper to handle units or scope.

            // Basic evaluation for now
            // Replace symbols for usability (e.g. '×' -> '*', '÷' -> '/')
            let sanitized = expression
                .replace(/×/g, '*')
                .replace(/÷/g, '/');

            const ans = math.evaluate(sanitized);
            set((state) => ({
                result: ans.toString(),
                history: [...state.history, { expression, result: ans.toString() }]
            }));
        } catch (error) {
            set({ result: 'Error' });
        }
    },

    setExpression: (expr) => set({ expression: expr }),

    saveHistory: async () => {
        const { mode, expression, result } = get();
        if (!expression || !result) return;

        try {
            await API.post('/history', {
                calculatorType: mode,
                expression,
                result
            });
            // Optionally refresh history from backend or just local update
        } catch (error) {
            console.error("Failed to save history", error);
        }
    },

    fetchHistory: async () => {
        try {
            const response = await API.get('/history');
            // Map backend history to store history if needed, or store separate 'savedHistory'
            // For now we just use local history for the tape, but in real app we'd merge or use backend
        } catch (error) {
            console.error("Failed to fetch history", error);
        }
    }
}));

export default useCalculatorStore;
