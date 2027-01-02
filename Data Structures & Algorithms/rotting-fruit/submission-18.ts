class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid: number[][]): number {
        let fresh = 0
        let ROWS = grid.length
        let COLS = grid[0].length
        let directions = [
            [1,0],
            [-1,0],
            [0,1],
            [0,-1]
        ]
        let q = []
        for(let r = 0; r < ROWS; r++){
            for(let c = 0; c < COLS; c++){
                if(grid[r][c] === 1){
                    fresh++
                } else if (grid[r][c] === 2){
                    q.push([r, c])
                }
            }
        }

        let front = 0
        let minutes = 0
        while(q.length > front && fresh > 0){
            const qLen = q.length - front

            for(let i = 0; i < qLen; i++){
                let [r, c] = q[front++]

                for(let [rP, cP] of directions){
                    const newR = r + rP
                    const newC = c + cP

                    if(newR >= 0 && newC >= 0 && newR < ROWS && newC < COLS && grid[newR][newC] === 1){
                        q.push([newR, newC])
                        grid[newR][newC] = 2
                        fresh--
                    } 
                }

            }

            minutes++
        }

        return fresh === 0 ? minutes : -1


    }
}
