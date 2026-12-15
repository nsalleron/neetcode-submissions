class Solution {
    /**
     * @param {number[][]} matrix
     * @return {void}
     */
    setZeroes(matrix: number[][]): void {
        const ROWS = matrix.length;
        const COLS = matrix[0].length;

        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (matrix[r][c] === 0) {
                    matrix[r][c] = Infinity;
                }
            }
        }

        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (matrix[r][c] === Infinity) {
                    matrix[r][c] = 0
                    let i = 0;
                    while (i < ROWS) {
                        matrix[i][c] = matrix[i][c] === Infinity ? Infinity : 0;
                        i++;
                    }
                    i = 0;
                    while (i < COLS) {
                        matrix[r][i] = matrix[r][i] === Infinity ? Infinity : 0;
                        i++;
                    }
                }
            }
        }
    }
}
