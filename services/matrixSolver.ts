
import { Matrix, Vector, Solution } from '../types';

// Function to calculate the determinant of a matrix
const getDeterminant = (matrix: Matrix): number => {
    const n = matrix.length;
    if (n === 1) {
        return matrix[0][0];
    }
    if (n === 2) {
        return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
    }

    let det = 0;
    for (let j = 0; j < n; j++) {
        const sign = j % 2 === 0 ? 1 : -1;
        const subMatrix: Matrix = matrix
            .slice(1)
            .map(row => row.filter((_, colIndex) => colIndex !== j));
        det += sign * matrix[0][j] * getDeterminant(subMatrix);
    }
    return det;
};


export const solveLinearSystem = (coefficients: Matrix, constants: Vector): Solution | string => {
    const n = coefficients.length;
    
    // Basic validation
    if (n === 0 || coefficients.some(row => row.length !== n) || constants.length !== n) {
        return "Input matriks atau vektor tidak valid.";
    }

    const detA = getDeterminant(coefficients);

    // Using a small epsilon for floating point comparison
    if (Math.abs(detA) < 1e-9) {
        return "Sistem tidak memiliki solusi unik (determinan matriks koefisien adalah nol).";
    }

    const solution: Solution = {};
    const variables = n === 3 ? ['x', 'y', 'z'] : ['x', 'y', 'z', 'w'];

    for (let i = 0; i < n; i++) {
        const tempMatrix = coefficients.map(row => [...row]);
        for (let j = 0; j < n; j++) {
            tempMatrix[j][i] = constants[j];
        }
        const detTemp = getDeterminant(tempMatrix);
        solution[variables[i]] = detTemp / detA;
    }

    return solution;
};
