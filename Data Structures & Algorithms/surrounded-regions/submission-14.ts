class Solution {
    /**
     * @param {character[][]} board
     * @return {void} Do not return anything, modify board in-place instead.
     */
    solve(board: string[][]): void {
        if (!board.length || !board[0].length) return;
        const ROWS = board.length;
        const COLS = board[0].length;

        const directions = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
        ];
        const start = []
        

        const dfs = (r: number, c: number) => {
            board[r][c] = "#";

            for (const [rP, cP] of directions) {
                const newRow = r + rP
                const newCol = c + cP
                if (newRow >= 0 && newCol >= 0 && newRow < ROWS && newCol < COLS) {
                    if (board[newRow][newCol] === "O") {
                        dfs(newRow, newCol);
                    }
                }
            }
        };

        for (let r = 0; r < ROWS; r++) {
            if (board[r][0] === "O") {
                board[r][0] = "#";
                dfs(r, 0)
            }
            if (board[r][COLS - 1] === "O") {
                board[r][COLS - 1] = "#";
                dfs(r, COLS - 1)
            }
        }

        for (let c = 0; c < COLS; c++) {
            if (board[0][c] === "O") {
                board[0][c] = "#";
                dfs(0, c)
            }
            if (board[ROWS - 1][c] === "O") {
                board[ROWS - 1][c] = "#";
                dfs(ROWS - 1, c)
            }
        }


        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (board[r][c] === "O") {
                    board[r][c] = "X";
                }
                if (board[r][c] === "#") {
                    board[r][c] = "O";
                }
            }
        }
    }
}
