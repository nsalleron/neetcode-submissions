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
                    q.push([r, c, 0, `${r}${c}`])
                }
            }
        }

        const visited = new Set()
        let front = 0
        while(q.length > front){
            const len = q.length - front

            for(let i = 0; i < len; i++){
                const [r, c, level, origine] = q[front++]
                const key = `${origine},${r},${c}`

                if(visited.has(key)){
                    continue
                }

                grid[r][c] = Math.min(level, grid[r][c]);
                visited.add(key)

                for (let [rP, cP] of directions) {
                    const newRow = r + rP;
                    const newCol = c + cP;
    
                    if (newRow >= 0 && newCol >= 0 && newRow < ROWS && newCol < COLS && grid[newRow][newCol] === 2147483647) {
                        q.push([newRow, newCol, level + 1, origine])
                    }
                }
            }
        }
    }
}
