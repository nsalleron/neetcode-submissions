class Solution {
    /**
     * @param {number[][]} grid
     */
    islandsAndTreasure(grid: number[][]): void {
        const ROWS = grid.length;
        const COLS = grid[0].length;
        const directions = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
        ];

        const q = []

        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (grid[r][c] === 0) {
                    q.push([r, c])
                }
            }
        }

        let front = 0
        let path = 1
        while(q.length > front){
            const len = q.length - front

            for(let i = 0; i < len; i++){
                const [r, c] = q[front++]
                for (let [rP, cP] of directions) {
                    const newRow = r + rP;
                    const newCol = c + cP;
    
                    if (newRow >= 0 && newCol >= 0 && newRow < ROWS && newCol < COLS && grid[newRow][newCol] === 2147483647) {
                        grid[newRow][newCol] = path
                        q.push([newRow, newCol])
                    }
                }
            }
            path ++
        }
    }
}
