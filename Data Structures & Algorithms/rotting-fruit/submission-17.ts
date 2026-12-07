class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid: number[][]): number {
        const ROWS = grid.length
        const COLS = grid[0].length

        const directions = [
            [1,0],
            [-1,0],
            [0,1],
            [0,-1]
        ]

        let fresh = 0
        let rottenCoords = []
        for(let r = 0; r < ROWS ; r++){
            for(let c = 0; c < COLS; c++){
                if(grid[r][c] === 1){
                    fresh ++
                }if (grid[r][c] === 2) {
                    rottenCoords.push([r, c])
                }
            }
        }

        let time = 0
        let front = 0
        while(rottenCoords.length > front){
            const len = rottenCoords.length - front
            for(let i = 0; i < len; i++){
                const [r, c] = rottenCoords[front++]

                for(let [rp, cp] of directions){
                    const newR = r + rp
                    const newC = c + cp

                    if(newR >= 0 && newC >= 0 && newR < ROWS && newC < COLS && grid[newR][newC] === 1){
                        grid[newR][newC] = 2
                        fresh--
                        rottenCoords.push([newR, newC])
                    }

                }
            }
            if(rottenCoords.length - front > 0){
                time ++
            }
        }

        if(fresh === 0){
            return time
        }

        return -1
    }
}
