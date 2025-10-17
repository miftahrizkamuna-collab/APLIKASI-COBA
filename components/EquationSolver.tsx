import React, { useState, useMemo } from 'react';
import { VariableCount, Matrix, Vector, Solution } from '../types';
import { solveLinearSystem } from '../services/matrixSolver';

const EquationSolver: React.FC = () => {
    const [numVariables, setNumVariables] = useState<VariableCount>(VariableCount.THREE);
    const [matrix, setMatrix] = useState<string[][]>(Array(3).fill(0).map(() => Array(3).fill('')));
    const [constants, setConstants] = useState<string[]>(Array(3).fill(''));
    const [result, setResult] = useState<Solution | string | null>(null);

    const variables = useMemo(() => {
        return numVariables === VariableCount.THREE ? ['x', 'y', 'z'] : ['x', 'y', 'z', 'w'];
    }, [numVariables]);

    const handleVariableChange = (num: VariableCount) => {
        setNumVariables(num);
        setMatrix(Array(num).fill(0).map(() => Array(num).fill('')));
        setConstants(Array(num).fill(''));
        setResult(null);
    };

    const handleMatrixChange = (val: string, row: number, col: number) => {
        const newMatrix = matrix.map(r => [...r]);
        newMatrix[row][col] = val;
        setMatrix(newMatrix);
    };

    const handleConstantChange = (val: string, index: number) => {
        const newConstants = [...constants];
        newConstants[index] = val;
        setConstants(newConstants);
    };

    const handleSolve = () => {
        const numericMatrix: Matrix = matrix.map(row => row.map(cell => parseFloat(cell) || 0));
        const numericConstants: Vector = constants.map(c => parseFloat(c) || 0);

        const solution = solveLinearSystem(numericMatrix, numericConstants);
        setResult(solution);
    };

    const handleClear = () => {
        setMatrix(Array(numVariables).fill(0).map(() => Array(numVariables).fill('')));
        setConstants(Array(numVariables).fill(''));
        setResult(null);
    };

    const renderInputGrid = () => (
        <div className="grid grid-cols-1 gap-4">
            {matrix.map((row, i) => (
                <div key={`row-${i}`} className="flex items-center justify-center gap-2 md:gap-3">
                    {row.map((cell, j) => (
                        <React.Fragment key={`cell-${i}-${j}`}>
                            <input
                                type="number"
                                value={cell}
                                onChange={(e) => handleMatrixChange(e.target.value, i, j)}
                                className="w-16 h-12 md:w-20 md:h-14 text-center text-lg bg-gray-200 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                                placeholder="0"
                            />
                            <span className="text-lg font-semibold text-gray-700 dark:text-gray-300">{variables[j]}</span>
                            {j < numVariables - 1 && <span className="text-xl font-light text-gray-500 dark:text-gray-400">+</span>}
                        </React.Fragment>
                    ))}
                    <span className="text-xl mx-2 font-light text-gray-500 dark:text-gray-400">=</span>
                    <input
                        type="number"
                        value={constants[i]}
                        onChange={(e) => handleConstantChange(e.target.value, i)}
                        className="w-16 h-12 md:w-20 md:h-14 text-center text-lg bg-gray-200 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        placeholder="0"
                    />
                </div>
            ))}
        </div>
    );

    const renderResult = () => {
        if (!result) return null;

        const isError = typeof result === 'string';

        return (
            <div className={`mt-8 p-6 rounded-lg shadow-lg animate-fade-in ${isError ? 'bg-red-100 dark:bg-red-900/50 border border-red-400' : 'bg-green-100 dark:bg-green-900/50 border border-green-400'}`}>
                <h3 className={`text-2xl font-bold mb-4 ${isError ? 'text-red-700 dark:text-red-300' : 'text-green-700 dark:text-green-300'}`}>
                    {isError ? 'Error' : 'Solusi Ditemukan'}
                </h3>
                {isError ? (
                    <p className="text-red-600 dark:text-red-200 font-medium">{result}</p>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        {Object.entries(result).map(([key, value]) => (
                            <div key={key} className="bg-white dark:bg-gray-800 p-4 rounded-md shadow">
                                <span className="block text-xl font-bold text-gray-800 dark:text-gray-200 uppercase">{key}</span>
                                <span className="block text-2xl font-mono text-blue-600 dark:text-blue-400 mt-1">
                                    {/* FIX: Cast value to number to fix TypeScript error where it was inferred as unknown. */}
                                    {Number.isInteger(value) ? value : (value as number).toFixed(4)}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="bg-white dark:bg-gray-800 p-6 md:p-8 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700">
            <div className="flex justify-center items-center mb-6 space-x-4">
                <span className="text-lg font-medium text-gray-700 dark:text-gray-300">Pilih Jumlah Variabel:</span>
                <div className="flex rounded-lg bg-gray-200 dark:bg-gray-700 p-1">
                    <button
                        onClick={() => handleVariableChange(VariableCount.THREE)}
                        className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-300 ${numVariables === VariableCount.THREE ? 'bg-blue-500 text-white shadow' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'}`}
                    >
                        3 Variabel
                    </button>
                    <button
                        onClick={() => handleVariableChange(VariableCount.FOUR)}
                        className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-300 ${numVariables === VariableCount.FOUR ? 'bg-blue-500 text-white shadow' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'}`}
                    >
                        4 Variabel
                    </button>
                </div>
            </div>

            <div className="my-8">
                {renderInputGrid()}
            </div>

            <div className="flex justify-center items-center gap-4 mt-6">
                <button
                    onClick={handleSolve}
                    className="px-8 py-3 bg-gradient-to-r from-blue-500 to-teal-400 text-white font-bold rounded-lg hover:opacity-90 transition-opacity shadow-lg transform hover:scale-105"
                >
                    Selesaikan
                </button>
                <button
                    onClick={handleClear}
                    className="px-8 py-3 bg-gray-600 text-white font-bold rounded-lg hover:bg-gray-700 transition-colors shadow-lg transform hover:scale-105"
                >
                    Hapus
                </button>
            </div>
            {renderResult()}
        </div>
    );
};

export default EquationSolver;
