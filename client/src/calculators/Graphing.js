import { SCIENTIFIC_CALCULATOR } from './Scientific';

export const GRAPHING_CALCULATOR = {
  name: 'Graphing',
  showGraph: true,
  buttons: [
    // Row 1: Variables
    { label: 'x', value: 'x', type: 'variable', className: 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 font-bold' },
    { label: 'y', value: 'y', type: 'variable', className: 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 font-bold' },
    { label: 'z', value: 'z', type: 'variable', className: 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 font-bold' },
    { label: 'θ', value: 'theta', type: 'variable', className: 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 font-bold' },

    // Inherit most of scientific, but we'll manually reconstruct to insert nicely if needed
    // or just append/prepend. For consistent layout, let's redefine proper 4-col grid.

    // Row 2: Parameters (User requested mx + c)
    { label: 'a', value: 'a', type: 'variable', className: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 font-bold text-sm' },
    { label: 'b', value: 'b', type: 'variable', className: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 font-bold text-sm' },
    { label: 'c', value: 'c', type: 'variable', className: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 font-bold text-sm' },
    { label: 'm', value: 'm', type: 'variable', className: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 font-bold text-sm' },

    // Row 3 (Scientific Row 1)
    { label: 'AC', value: 'clear', type: 'action', className: 'bg-red-100 dark:bg-red-900/30 text-red-600 font-bold' },
    { label: 'DEL', value: 'delete', type: 'action', className: 'bg-red-100 dark:bg-red-900/30 text-red-600 font-bold' },
    { label: '(', value: '(', type: 'operator' },
    { label: ')', value: ')', type: 'operator' },

    // Row 4 (Scientific Row 2)
    { label: 'rad', value: 'deg', type: 'action', className: 'text-xs' },
    { label: 'deg', value: 'rad', type: 'action', className: 'text-xs' },
    { label: 'x!', value: 'factorial(', type: 'func' },
    { label: '%', value: '%', type: 'operator' },

    // Row 5
    { label: 'sin', value: 'sin(', type: 'func' },
    { label: 'cos', value: 'cos(', type: 'func' },
    { label: 'tan', value: 'tan(', type: 'func' },
    { label: 'inv', value: 'inv', type: 'action' },

    // Row 6
    { label: 'ln', value: 'log(', type: 'func' },
    { label: 'log', value: 'log10(', type: 'func' },
    { label: '√', value: 'sqrt(', type: 'func' },
    { label: '^', value: '^', type: 'operator' },

    // Row 7
    { label: 'π', value: 'pi', type: 'constant' },
    { label: 'e', value: 'e', type: 'constant' },
    { label: 'Ans', value: 'ans', type: 'action' },
    { label: '÷', value: '/', type: 'operator' },

    // Row 8
    { label: '7', value: '7' },
    { label: '8', value: '8' },
    { label: '9', value: '9' },
    { label: '×', value: '*', type: 'operator' },

    // Row 9
    { label: '4', value: '4' },
    { label: '5', value: '5' },
    { label: '6', value: '6' },
    { label: '-', value: '-', type: 'operator' },

    // Row 10
    { label: '1', value: '1' },
    { label: '2', value: '2' },
    { label: '3', value: '3' },
    { label: '+', value: '+', type: 'operator' },

    // Row 11
    { label: '0', value: '0' },
    { label: '.', value: '.' },
    { label: 'EXP', value: 'exp(', type: 'func' },
    { label: '=', value: '=', type: 'equals' },
  ]
};
