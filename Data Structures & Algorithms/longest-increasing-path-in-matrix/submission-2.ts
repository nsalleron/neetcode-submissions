class Solution {
    /**
     * @param {number[][]} matrix
     * @return {number}
     */
    longestIncreasingPath(matrix: number[][]): number {
        const ROWS = matrix.length;
        const COLS = matrix[0].length;
        const directions = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
        ];

        const memo = Array.from({length: ROWS}, () => Array.from({length: COLS}, () => undefined))

        const dfs = (r: number, c: number) => {
            let res = 0

            if(memo[r][c] !== undefined){
                return memo[r][c]
            }

            for (let [rP, cP] of directions) {
                const newRow = r + rP;
                const newCol = c + cP;

                if (
                    newRow >= 0 &&
                    newCol >= 0 &&
                    newRow < ROWS &&
                    newCol < COLS &&
                    matrix[r][c] < matrix[newRow][newCol]
                ) {
                    res = Math.max(res, dfs(newRow, newCol) + 1)
                }
            }
            return memo[r][c] = res
        };

        let res = 0;
        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                res = Math.max(res, dfs(r, c) + 1);
            }
        }

        return res;
    }
}
