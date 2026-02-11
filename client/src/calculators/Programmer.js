export const PROGRAMMER_CALCULATOR = {
    name: 'Programmer',
    buttons: [
        { label: 'AC', value: 'clear', type: 'action', className: 'bg-red-100 dark:bg-red-900/30 text-red-600 font-bold' },
        { label: 'DEL', value: 'delete', type: 'action', className: 'bg-red-100 dark:bg-red-900/30 text-red-600 font-bold' },
        { label: '(', value: '(', type: 'operator' },
        { label: ')', value: ')', type: 'operator' },

        { label: 'HEX', value: 'hex(', type: 'func' },
        { label: 'DEC', value: 'dec(', type: 'func' },
        { label: 'BIN', value: 'bin(', type: 'func' },
        { label: 'OCT', value: 'oct(', type: 'func' },

        { label: 'AND', value: ' and ', type: 'operator' },
        { label: 'OR', value: ' or ', type: 'operator' },
        { label: 'XOR', value: ' xor ', type: 'operator' },
        { label: 'NOT', value: 'not(', type: 'func' },

        { label: 'A', value: 'A' },
        { label: 'B', value: 'B' },
        { label: '7', value: '7' },
        { label: '8', value: '8' },
        { label: '9', value: '9' },

        { label: 'C', value: 'C' },
        { label: 'D', value: 'D' },
        { label: '4', value: '4' },
        { label: '5', value: '5' },
        { label: '6', value: '6' },

        { label: 'E', value: 'E' },
        { label: 'F', value: 'F' },
        { label: '1', value: '1' },
        { label: '2', value: '2' },
        { label: '3', value: '3' },

        { label: '0', value: '0', className: 'col-span-2' },
        { label: '=', value: '=', type: 'equals' },
    ]
};
