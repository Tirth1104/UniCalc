import { BASIC_CALCULATOR } from './Basic';
import { SCIENTIFIC_CALCULATOR } from './Scientific';
import { GRAPHING_CALCULATOR } from './Graphing';
import { FINANCIAL_CALCULATOR } from './Financial';
import { STATISTICS_CALCULATOR } from './Statistics';
import { MATRIX_CALCULATOR } from './Matrix';
import { PROGRAMMER_CALCULATOR } from './Programmer';
import { CONVERTER_CALCULATOR } from './Converter';
import { EQUATION_CALCULATOR } from './Equation';
import { CONSTRUCTION_CALCULATOR } from './Construction';
import { CAS_CALCULATOR } from './CAS';
import { CURRENCY_CALCULATOR } from './Currency';

export const getCalculatorConfig = (type) => {
    switch (type) {
        case 'basic': return BASIC_CALCULATOR;
        case 'scientific': return SCIENTIFIC_CALCULATOR;
        case 'graphing': return GRAPHING_CALCULATOR;
        case 'financial': return FINANCIAL_CALCULATOR;
        case 'statistics': return STATISTICS_CALCULATOR;
        case 'matrix': return MATRIX_CALCULATOR;
        case 'programmer': return PROGRAMMER_CALCULATOR;
        case 'converter': return CONVERTER_CALCULATOR;
        case 'equation': return EQUATION_CALCULATOR;
        case 'construction': return CONSTRUCTION_CALCULATOR;
        case 'cas': return CAS_CALCULATOR;
        case 'currency': return CURRENCY_CALCULATOR;
        case 'date': return DATE_CALCULATOR;
        default: return BASIC_CALCULATOR;
    }
};

export const DATE_CALCULATOR = {
    name: 'Date',
    path: '/calc/date',
    description: 'Date difference and arithmetic',
    showGraph: false,
    buttons: []
};
