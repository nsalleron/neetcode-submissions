class Solution {
    /**
     * @param {number} m
     * @param {number} n
     * @return {number}
     */
    uniquePaths(m: number, n: number): number {
        const memo = Array.from({length: m}, () => Array.from({length: n}, () => -1))

        const dfs = (row: number, col: number) => {
            if(row < 0 || col < 0 || row === m || col === n){
                return 0
            }
            if(row === (m - 1) && col === (n - 1)){
                return 1
            }

            if(memo[row][col] !== -1){
                return memo[row][col]
            }

            return memo[row][col] = (dfs(row + 1, col) + dfs(row, col + 1))
        }

        return dfs(0,0)
    }
}
