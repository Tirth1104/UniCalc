import React, { useState, useEffect } from 'react';
import * as math from 'mathjs';
import { Grid, ArrowRight, Trash2, Copy } from 'lucide-react';
import useCalculatorStore from '../store/useCalculatorStore';

const MatrixCalculator = () => {
    const [rows, setRows] = useState(3);
    const [cols, setCols] = useState(3);
    const [matrixA, setMatrixA] = useState(Array(3).fill().map(() => Array(3).fill('')));
    const [matrixB, setMatrixB] = useState(Array(3).fill().map(() => Array(3).fill('')));
    const [result, setResult] = useState('');
    const [error, setError] = useState('');

    // Handle dimension changes
    useEffect(() => {
        const newMatrix = Array(rows).fill().map(() => Array(cols).fill(''));
        // Preserve existing values where possible
        for (let i = 0; i < Math.min(rows, matrixA.length); i++) {
            for (let j = 0; j < Math.min(cols, matrixA[0].length); j++) {
                newMatrix[i][j] = matrixA[i][j];
            }
        }
        setMatrixA(newMatrix);

        // Reset B to match dimensions for simplicity in operations like A+B
        const newMatrixB = Array(rows).fill().map(() => Array(cols).fill(''));
        for (let i = 0; i < Math.min(rows, matrixB.length); i++) {
            for (let j = 0; j < Math.min(cols, matrixB[0].length); j++) {
                newMatrixB[i][j] = matrixB[i][j];
            }
        }
        setMatrixB(newMatrixB);
    }, [rows, cols]);

    const handleCellChange = (matrixType, r, c, value) => {
        const newMatrix = matrixType === 'A' ? [...matrixA] : [...matrixB];
        const newRow = [...newMatrix[r]];
        newRow[c] = value;
        newMatrix[r] = newRow;
        if (matrixType === 'A') setMatrixA(newMatrix);
        else setMatrixB(newMatrix);
    };

    const getMatrixValues = (matrix) => {
        try {
            return matrix.map(row => row.map(cell => {
                const val = cell === '' ? 0 : math.evaluate(cell);
                return val;
            }));
        } catch (e) {
            throw new Error("Invalid input in matrix cells");
        }
    };

    const calculate = (operation) => {
        setError('');
        setResult('');
        try {
            const matA = getMatrixValues(matrixA);
            const matB = getMatrixValues(matrixB);
            let res;

            switch (operation) {
                case 'det':
                    if (rows !== cols) throw new Error("Matrix must be square");
                    res = math.det(matA);
                    setResult(`Determinant(A) = ${math.format(res, { precision: 4 })}`);
                    break;
                case 'inv':
                    if (rows !== cols) throw new Error("Matrix must be square");
                    res = math.inv(matA);
                    setResult(formatMatrixResult(res));
                    break;
                case 'transpose':
                    res = math.transpose(matA);
                    setResult(formatMatrixResult(res));
                    break;
                case 'add':
                    res = math.add(matA, matB);
                    setResult(formatMatrixResult(res));
                    break;
                case 'subtract':
                    res = math.subtract(matA, matB);
                    setResult(formatMatrixResult(res));
                    break;
                case 'multiply':
                    // For multiplication, A cols must allow B rows. 
                    // Currently UI forces same dim for A and B. 
                    // A (nxm) * B (mxp) -> result (nxp)
                    // For simplified UI, we might restrict A*B to square or matching dims
                    res = math.multiply(matA, matB);
                    setResult(formatMatrixResult(res));
                    break;
                case 'trace':
                    res = math.trace(matA);
                    setResult(`Trace(A) = ${res}`);
                    break;
                case 'rank':
                    // math.rank might not be directly available in all versions, checking compatibility
                    // If not, we can skip or use row reduction
                    // Assuming standard mathjs
                    if (math.rank) {
                        res = math.rank(matA);
                        setResult(`Rank(A) = ${res}`);
                    } else {
                        setResult("Rank not supported in this version");
                    }
                    break;
                // Matrix B Operations
                case 'detB':
                    if (rows !== cols) throw new Error("Matrix must be square");
                    res = math.det(matB);
                    setResult(`Determinant(B) = ${math.format(res, { precision: 4 })}`);
                    break;
                case 'invB':
                    if (rows !== cols) throw new Error("Matrix must be square");
                    res = math.inv(matB);
                    setResult(formatMatrixResult(res));
                    break;
                case 'transposeB':
                    res = math.transpose(matB);
                    setResult(formatMatrixResult(res));
                    break;
                case 'rankB':
                    if (math.rank) {
                        res = math.rank(matB);
                        setResult(`Rank(B) = ${res}`);
                    } else {
                        setResult("Rank not supported in this version");
                    }
                    break;
                default:
                    break;
            }


            if (res) {
                // Format result for history (simplified string representation)
                let historyResult = '';
                if (typeof res === 'number') {
                    historyResult = res.toString();
                } else if (Array.isArray(res)) {
                    historyResult = 'Matrix Result'; // Simplified for now, or could stringify
                } else {
                    historyResult = res.toString();
                }

                useCalculatorStore.getState().addToHistory({
                    expression: `${operation.toUpperCase()} (Matrix)`,
                    result: historyResult
                });
            }

        } catch (err) {
            setError(err.message || "Calculation Error");
        }
    };

    const formatMatrixResult = (mat) => {
        // mat is 2D array
        return (
            <div className="flex flex-col gap-2 items-center font-mono overflow-x-auto p-4">
                {mat.map((row, i) => (
                    <div key={i} className="flex gap-4">
                        {row.map((val, j) => (
                            <span key={j} className="min-w-[5rem] px-2 py-1 text-center bg-gray-100 dark:bg-gray-700/50 rounded text-blue-600 dark:text-blue-400 font-bold whitespace-nowrap">
                                {math.format(val, { precision: 4 })}
                            </span>
                        ))}
                    </div>
                ))}
            </div>
        );
    };

    const clearAll = () => {
        setMatrixA(Array(rows).fill().map(() => Array(cols).fill('')));
        setMatrixB(Array(rows).fill().map(() => Array(cols).fill('')));
        setResult('');
        setError('');
    };

    return (
        <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/50 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-blue-500 flex items-center justify-center gap-2">
                <Grid size={32} /> Matrix Calculator
            </h2>

            {/* Dimensions Controls */}
            <div className="flex justify-center items-center gap-6 mb-8 bg-gray-100 dark:bg-gray-700/50 p-4 rounded-xl">
                <div className="flex items-center gap-2">
                    <label className="font-semibold text-gray-700 dark:text-gray-300">Rows:</label>
                    <input
                        type="number" min="1" max="10"
                        value={rows} onChange={(e) => setRows(parseInt(e.target.value) || 1)}
                        className="w-16 p-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-center font-bold"
                    />
                </div>
                <span className="text-gray-400">×</span>
                <div className="flex items-center gap-2">
                    <label className="font-semibold text-gray-700 dark:text-gray-300">Cols:</label>
                    <input
                        type="number" min="1" max="10"
                        value={cols} onChange={(e) => setCols(parseInt(e.target.value) || 1)}
                        className="w-16 p-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-center font-bold"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {/* Matrix A */}
                <div className="flex flex-col items-center">
                    <h3 className="text-xl font-bold mb-4 text-indigo-600 dark:text-indigo-400">Matrix A</h3>
                    <div className="relative p-4 border-l-4 border-r-4 border-gray-800 dark:border-gray-400 rounded-lg">
                        {matrixA.map((row, i) => (
                            <div key={i} className="flex gap-2 mb-2">
                                {row.map((cell, j) => (
                                    <input
                                        key={`${i}-${j}`}
                                        value={cell}
                                        onChange={(e) => handleCellChange('A', i, j, e.target.value)}
                                        className="w-14 h-14 text-center rounded-md border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-indigo-500 outline-none text-lg font-bold"
                                        placeholder="0"
                                    />
                                ))}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Matrix B */}
                <div className="flex flex-col items-center">
                    <h3 className="text-xl font-bold mb-4 text-blue-600 dark:text-blue-400">Matrix B</h3>
                    <div className="relative p-4 border-l-4 border-r-4 border-gray-800 dark:border-gray-400 rounded-lg">
                        {matrixB.map((row, i) => (
                            <div key={i} className="flex gap-2 mb-2">
                                {row.map((cell, j) => (
                                    <input
                                        key={`${i}-${j}`}
                                        value={cell}
                                        onChange={(e) => handleCellChange('B', i, j, e.target.value)}
                                        className="w-14 h-14 text-center rounded-md border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 outline-none text-lg font-bold"
                                        placeholder="0"
                                    />
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Operations */}
            <div className="flex flex-col gap-4 mb-8">
                {/* Matrix A Ops */}
                <div className="flex flex-wrap justify-center gap-3">
                    <span className="text-sm font-bold text-indigo-500 uppercase tracking-wider self-center mr-2">Matrix A:</span>
                    <button onClick={() => calculate('det')} className="px-4 py-2 bg-indigo-100 hover:bg-indigo-200 dark:bg-indigo-900/50 dark:hover:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-lg font-semibold transition">Det(A)</button>
                    <button onClick={() => calculate('inv')} className="px-4 py-2 bg-indigo-100 hover:bg-indigo-200 dark:bg-indigo-900/50 dark:hover:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-lg font-semibold transition">Inv(A)</button>
                    <button onClick={() => calculate('transpose')} className="px-4 py-2 bg-indigo-100 hover:bg-indigo-200 dark:bg-indigo-900/50 dark:hover:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-lg font-semibold transition">Trans(A)</button>
                    <button onClick={() => calculate('rank')} className="px-4 py-2 bg-indigo-100 hover:bg-indigo-200 dark:bg-indigo-900/50 dark:hover:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-lg font-semibold transition">Rank(A)</button>
                </div>

                {/* Matrix B Ops */}
                <div className="flex flex-wrap justify-center gap-3">
                    <span className="text-sm font-bold text-blue-500 uppercase tracking-wider self-center mr-2">Matrix B:</span>
                    <button onClick={() => calculate('detB')} className="px-4 py-2 bg-blue-100 hover:bg-blue-200 dark:bg-blue-900/50 dark:hover:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-lg font-semibold transition">Det(B)</button>
                    <button onClick={() => calculate('invB')} className="px-4 py-2 bg-blue-100 hover:bg-blue-200 dark:bg-blue-900/50 dark:hover:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-lg font-semibold transition">Inv(B)</button>
                    <button onClick={() => calculate('transposeB')} className="px-4 py-2 bg-blue-100 hover:bg-blue-200 dark:bg-blue-900/50 dark:hover:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-lg font-semibold transition">Trans(B)</button>
                    <button onClick={() => calculate('rankB')} className="px-4 py-2 bg-blue-100 hover:bg-blue-200 dark:bg-blue-900/50 dark:hover:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-lg font-semibold transition">Rank(B)</button>
                </div>

                {/* Combined Ops */}
                <div className="flex flex-wrap justify-center gap-3 border-t border-gray-200 dark:border-gray-700 pt-4">
                    <button onClick={() => calculate('add')} className="px-4 py-2 bg-purple-100 hover:bg-purple-200 dark:bg-purple-900/50 dark:hover:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-lg font-semibold transition">A + B</button>
                    <button onClick={() => calculate('subtract')} className="px-4 py-2 bg-purple-100 hover:bg-purple-200 dark:bg-purple-900/50 dark:hover:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-lg font-semibold transition">A - B</button>
                    <button onClick={() => calculate('multiply')} className="px-4 py-2 bg-purple-100 hover:bg-purple-200 dark:bg-purple-900/50 dark:hover:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-lg font-semibold transition">A × B</button>

                    <button onClick={clearAll} className="ml-auto px-4 py-2 bg-red-100 hover:bg-red-200 dark:bg-red-900/50 dark:hover:bg-red-900 text-red-700 dark:text-red-300 rounded-lg font-semibold transition flex items-center gap-2">
                        <Trash2 size={18} /> Clear
                    </button>
                </div>
            </div>

            {/* Result Display */}
            {(result || error) && (
                <div className={`p-6 rounded-2xl text-center animate-fade-in ${error ? 'bg-red-50 dark:bg-red-900/20 text-red-600' : 'bg-gray-50 dark:bg-gray-900/50 text-gray-800 dark:text-white'}`}>
                    <h4 className="text-lg font-medium mb-2 opacity-50 uppercase tracking-widest">{error ? 'Error' : 'Result'}</h4>
                    <div className="text-2xl font-bold overflow-auto flex justify-center">
                        {result || error}
                    </div>
                </div>
            )}

        </div>
    );
};

export default MatrixCalculator;
