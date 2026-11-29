class Solution {
    /**
     * @param {number} n
     * @return {string[][]}
     */
    solveNQueens(n: number): string[][] {
        const grid = Array.from({ length: n }, () => Array.from({ length: n }, () => "."));

        const ROWS = n;
        const COLS = n;

        const col = new Set();
        const negDiag = new Set(); // r - c
        const posDiag = new Set(); // r + c

        const res = [];

        const dfs = (row) => {
            if (row === ROWS) {
                res.push([...grid.map((e) => [...e].join(""))]);

                return;
            }

            for (let c = 0; c < COLS; c++) {
                if (col.has(c) || negDiag.has(row - c) || posDiag.has(row + c)) {
                    continue;
                }

                col.add(c);
                negDiag.add(row - c);
                posDiag.add(row + c);

                grid[row][c] = "Q";

                dfs(row + 1);

                grid[row][c] = ".";
                col.delete(c);
                negDiag.delete(row - c);
                posDiag.delete(row + c);
            }
        };

        dfs(0);

        return res;
    }
}
