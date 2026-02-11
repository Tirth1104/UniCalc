import React from 'react';
import {
    Calculator,
    Binary,
    TrendingUp,
    DollarSign,
    ChartColumn,
    Grid,
    ArrowRightLeft,
    SquareFunction,
    Cpu,
    Hammer,
    Sigma,
    PencilRuler,
    RefreshCw,
    Shield,
    Wifi,
    Calendar
} from 'lucide-react';

export const staticCalculators = [
    { id: 'basic', name: 'Basic', path: '/calc/basic', icon: <Calculator size={32} />, color: 'from-blue-400 to-blue-600', description: 'Simple arithmetic operations', category: 'Math' },
    { id: 'scientific', name: 'Scientific', path: '/calc/scientific', icon: <SquareFunction size={32} />, color: 'from-purple-400 to-purple-600', description: 'Trigonometry, logarithms, and more', category: 'Math' },
    { id: 'graphing', name: 'Graphing', path: '/calc/graphing', icon: <TrendingUp size={32} />, color: 'from-green-400 to-green-600', description: 'Plot functions and analyze curves', category: 'Math' },
    { id: 'currency', name: 'Currency', path: '/calc/currency', icon: <RefreshCw size={32} />, color: 'from-emerald-400 to-teal-600', description: 'Real-time exchange rates', category: 'Finance' },
    { id: 'financial', name: 'Financial', path: '/calc/financial', icon: <DollarSign size={32} />, color: 'from-yellow-400 to-orange-500', description: 'Loan, interest, and investment', category: 'Finance' },
    { id: 'statistics', name: 'Statistics', path: '/calc/statistics', icon: <ChartColumn size={32} />, color: 'from-red-400 to-pink-600', description: 'Mean, median, deviation', category: 'Math' },
    { id: 'matrix', name: 'Matrix', path: '/calc/matrix', icon: <Grid size={32} />, color: 'from-indigo-400 to-blue-600', description: 'Linear algebra operations', category: 'Math' },
    { id: 'converter', name: 'Converter', path: '/calc/converter', icon: <ArrowRightLeft size={32} />, color: 'from-orange-400 to-red-500', description: 'Units conversion tool', category: 'Engineering' },
    { id: 'equation', name: 'Equation', path: '/calc/equation', icon: <Sigma size={32} />, color: 'from-teal-400 to-cyan-600', description: 'Solve algebraic equations', category: 'Math' },
    { id: 'programmer', name: 'Programmer', path: '/calc/programmer', icon: <Cpu size={32} />, color: 'from-pink-400 to-rose-600', description: 'Hex, bin, oct operations', category: 'Math' },
    { id: 'construction', name: 'Construction', path: '/calc/construction', icon: <Hammer size={32} />, color: 'from-cyan-400 to-blue-500', description: 'Builder and trade calcs', category: 'Engineering' },
    { id: 'cas', name: 'CAS', path: '/calc/cas', icon: <Binary size={32} />, color: 'from-gray-400 to-gray-600', description: 'Symbolic math engine', category: 'Math' },
    { id: 'builder', name: 'Builder', path: '/calc/builder', icon: <PencilRuler size={32} />, color: 'from-lime-400 to-green-600', description: 'Create custom formulas', category: 'Productivity' },
    { id: 'encryption', name: 'Encryption', path: '/calc/encryption', icon: <Shield size={32} />, color: 'from-gray-700 to-black', description: 'AES, SHA-3, Bcrypt & more', category: 'Network' },
    { id: 'data', name: 'Internet Data', path: '/calc/data', icon: <Wifi size={32} />, color: 'from-blue-500 to-cyan-500', description: 'Unit conversion & Download time', category: 'Network' },
    { id: 'date', name: 'Date', path: '/calc/date', icon: <Calendar size={32} />, color: 'from-purple-500 to-pink-500', description: 'Date difference & arithmetic', category: 'Productivity' },
];
