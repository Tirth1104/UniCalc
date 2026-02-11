export const FINANCIAL_CALCULATOR = {
    name: 'Financial',
    buttons: [
        { label: 'AC', value: 'clear', type: 'action', className: 'bg-red-100 dark:bg-red-900/30 text-red-600 font-bold' },
        { label: 'DEL', value: 'delete', type: 'action', className: 'bg-red-100 dark:bg-red-900/30 text-red-600 font-bold' },
        { label: '(', value: '(', type: 'operator' },
        { label: ')', value: ')', type: 'operator' },

        { label: 'PV', value: 'pv(', type: 'func' },
        { label: 'FV', value: 'fv(', type: 'func' },
        { label: 'NPV', value: 'npv(', type: 'func' },
        { label: 'IRR', value: 'irr(', type: 'func' },

        { label: 'PMT', value: 'pmt(', type: 'func' },
        { label: 'Int', value: 'interest(', type: 'func' },
        { label: '%', value: '%', type: 'operator' },
        { label: '÷', value: '/', type: 'operator' },

        { label: '7', value: '7' },
        { label: '8', value: '8' },
        { label: '9', value: '9' },
        { label: '×', value: '*', type: 'operator' },

        { label: '4', value: '4' },
        { label: '5', value: '5' },
        { label: '6', value: '6' },
        { label: '-', value: '-', type: 'operator' },

        { label: '1', value: '1' },
        { label: '2', value: '2' },
        { label: '3', value: '3' },
        { label: '+', value: '+', type: 'operator' },

        { label: '0', value: '0', className: 'col-span-2' },
        { label: '.', value: '.' },
        { label: '=', value: '=', type: 'equals' },
    ]
};
