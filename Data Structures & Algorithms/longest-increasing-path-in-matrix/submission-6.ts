class Solution {
    /**
     * @param {number[][]} matrix
     * @return {number}
     */
    longestIncreasingPath(matrix: number[][]): number {
        const ROWS = matrix.length
        const COLS = matrix[0].length

        const directions = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
        ]

        const memo = Array.from({length: ROWS}, () => Array.from({length: COLS}, () => -1))


        const dfs = (r: number, c: number) => {
            if(memo[r][c] !== -1){
                return memo[r][c]
            }
            let currentRes = 0
            for(let [rP, cP] of directions){
                const newR = rP + r
                const newC = cP + c
                if(newR >= 0 && newC >= 0 && newR < ROWS && newC < COLS && matrix[newR][newC] > matrix[r][c]){
                    currentRes = Math.max(currentRes, dfs(newR, newC) + 1)
                }
            }

            return memo[r][c] = currentRes
        }

        let res = 0
        for(let r = 0; r < ROWS; r++){
            for(let c = 0; c < COLS; c++){
                res = Math.max(res, dfs(r, c) + 1)
            }
        }

        return res
    }
}
