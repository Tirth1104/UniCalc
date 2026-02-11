export const EQUATION_CALCULATOR = {
    name: 'Equation',
    buttons: [
        { label: 'AC', value: 'clear', type: 'action', className: 'bg-red-100 dark:bg-red-900/30 text-red-600 font-bold' },
        { label: 'DEL', value: 'delete', type: 'action', className: 'bg-red-100 dark:bg-red-900/30 text-red-600 font-bold' },
        { label: '(', value: '(', type: 'operator' },
        { label: ')', value: ')', type: 'operator' },

        { label: 'x', value: 'x', type: 'variable' },
        { label: 'y', value: 'y', type: 'variable' },
        { label: 'z', value: 'z', type: 'variable' },
        { label: '=', value: '=', type: 'operator' }, // Used for equation definition

        { label: 'solve', value: 'solve(', type: 'func' },
        { label: 'simplify', value: 'simplify(', type: 'func' },
        { label: 'expand', value: 'expand(', type: 'func' },
        { label: 'factor', value: 'factor(', type: 'func' },

        { label: '7', value: '7' },
        { label: '8', value: '8' },
        { label: '9', value: '9' },
        { label: '÷', value: '/', type: 'operator' },

        { label: '4', value: '4' },
        { label: '5', value: '5' },
        { label: '6', value: '6' },
        { label: '×', value: '*', type: 'operator' },

        { label: '1', value: '1' },
        { label: '2', value: '2' },
        { label: '3', value: '3' },
        { label: '-', value: '-', type: 'operator' },

        { label: '0', value: '0', className: 'col-span-2' },
        { label: '.', value: '.' },
        { label: 'EXEC', value: 'evaluate', type: 'equals' }, // Special execute
        { label: '+', value: '+', type: 'operator' },
    ]
};
