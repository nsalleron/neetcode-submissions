class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    numEnclaves(grid: number[][]): number {
        const ROWS = grid.length;
        const COLS = grid[0].length;

        const directions = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
        ];

        const dfs = (r: number, c: number) => {
            grid[r][c] = -1;

            for (let [rP, cP] of directions) {
                const newR = r + rP;
                const newC = c + cP;
                if (newR >= 0 && newC >= 0 && newR < ROWS && newC < COLS && grid[newR][newC] === 1) {
                    dfs(newR, newC);
                }
            }
        };

        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if ((r === 0 || c === 0 || r === ROWS - 1 || c === COLS - 1) && grid[r][c] === 1) {
                    dfs(r, c);
                }
            }
        }

        let numberOfEnclaves = 0
        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (grid[r][c] === 1) {
                    numberOfEnclaves += 1
                }
            }
        }

        return numberOfEnclaves;
    }
}
