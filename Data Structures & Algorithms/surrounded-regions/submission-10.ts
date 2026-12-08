class Solution {
    /**
     * @param {character[][]} board
     * @return {void} Do not return anything, modify board in-place instead.
     */
    solve(board: string[][]): void {
        const ROWS = board.length;
        const COLS = board[0].length;

        const directions = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
        ];
        const start = []
        for (let r = 0; r < ROWS; r++) {
            if (board[r][0] === "O") {
                board[r][0] = "#";
                start.push([r, 0])
            }
            if (board[r][COLS - 1] === "O") {
                board[r][COLS - 1] = "#";
                start.push([r, COLS - 1])
            }
        }

        for (let c = 0; c < COLS; c++) {
            if (board[0][c] === "O") {
                board[0][c] = "#";
                start.push([0, c])
            }
            if (board[ROWS - 1][c] === "O") {
                board[ROWS - 1][c] = "#";
                start.push([ROWS - 1, c])
            }
        }

        const visited = new Set();

        const dfs = (r: number, c: number) => {
            board[r][c] = "#";
            visited.add(`${r},${c}`);

            for (const [rP, cP] of directions) {
                const newRow = r + rP
                const newCol = c + cP
                if (newRow >= 0 && newCol >= 0 && newRow < ROWS && newCol < COLS && !visited.has(`${newRow},${newCol}`)) {
                    if (board[newRow][newCol] === "O") {
                        dfs(newRow, newCol);
                    }
                }
            }
        };

        for(let [r,c] of start){
            dfs(r, c);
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
