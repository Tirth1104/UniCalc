export const CAS_CALCULATOR = {
    name: 'CAS',
    buttons: [
        { label: 'AC', value: 'clear', type: 'action', className: 'bg-red-100 dark:bg-red-900/30 text-red-600 font-bold' },
        { label: 'DEL', value: 'delete', type: 'action', className: 'bg-red-100 dark:bg-red-900/30 text-red-600 font-bold' },
        { label: '(', value: '(', type: 'operator' },
        { label: ')', value: ')', type: 'operator' },

        { label: 'diff', value: 'derivative(', type: 'func' },
        { label: 'int', value: 'integrate(', type: 'func' },
        { label: 'lim', value: 'limit(', type: 'func' },
        { label: 'sum', value: 'sum(', type: 'func' },

        { label: 'x', value: 'x', type: 'variable' },
        { label: 'y', value: 'y', type: 'variable' },
        { label: 'z', value: 'z', type: 'variable' },
        { label: 't', value: 't', type: 'variable' },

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
        { label: '=', value: '=', type: 'equals' },
        { label: '+', value: '+', type: 'operator' },
    ]
};
