export const CONVERTER_CALCULATOR = {
    name: 'Converter',
    buttons: [
        { label: 'Length', value: 'length', type: 'action' },
        { label: 'Mass', value: 'mass', type: 'action' },
        { label: 'Temp', value: 'temp', type: 'action' },
        { label: 'Time', value: 'time', type: 'action' },

        { label: 'in -> cm', value: ' in to cm', type: 'func' },
        { label: 'lb -> kg', value: ' lb to kg', type: 'func' },
        { label: 'F -> C', value: ' fahrenheit to celsius', type: 'func' },
        { label: 'km -> mi', value: ' km to mi', type: 'func' },

        { label: 'AC', value: 'clear', type: 'action', className: 'bg-red-100 dark:bg-red-900/30 text-red-600' },
        { label: 'DEL', value: 'delete', type: 'action', className: 'bg-red-100 dark:bg-red-900/30 text-red-600' },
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
