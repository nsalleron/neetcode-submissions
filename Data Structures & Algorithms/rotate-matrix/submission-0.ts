class Solution {
    /**
     * @param {number[][]} matrix
     * @return {void}
     */
    rotate(matrix: number[][]): void {
        for (let r = 0; r < Math.floor(matrix.length / 2); r++) {
            let tmp = matrix[r];
            matrix[r] = matrix[(matrix.length - 1) - r];
            matrix[(matrix.length - 1) - r] = tmp;
        }

        for (let r = 0; r < matrix.length; r++) {
            for (let c = r + 1; c < matrix[0].length; c++) {
                let tmp = matrix[r][c]
                matrix[r][c] = matrix[c][r]
                matrix[c][r] = tmp
            }
        }
    }
}
