class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid: string[][]): number {
        const ROWS = grid.length
        const COLS = grid[0].length

        const directions = [
            [1,0],
            [-1,0],
            [0,1],
            [0,-1]
        ]

        const dfs = (r: number, c: number) => {
            if(r < 0 || c < 0 || r >= ROWS || c >= COLS || grid[r][c] === '#' || grid[r][c] === '0'){
                return 
            }

            grid[r][c] = '#'

            for(let [rP, cP] of directions){
                const newR = r + rP
                const newC = c + cP
                
                dfs(newR, newC)
            }
        

        }

        let res = 0

        for(let r= 0; r < ROWS; r++){
            for(let c = 0; c < COLS; c++){
                if(grid[r][c] === '1'){
                    res ++
                    dfs(r, c)
                    
                }
            }
        }


        return res



    }


}
