class Solution {
    /**
     * @param {number} m
     * @param {number} n
     * @return {number}
     */
    uniquePaths(m: number, n: number): number {
        const dp = Array.from({length: m + 1}, () => Array.from({length: n + 1}, () => 0))

        dp[m - 1][n - 1] = 1

        for(let i = m - 1; i >= 0; i--){
            for(let j = n - 1; j >= 0; j--){
                if(i === m-1 && j === n - 1) continue
                dp[i][j] = dp[i + 1][j] + dp[i][j + 1]
            }
        }

        return dp[0][0]

        // const memo = Array.from({length: m + 1}, () => Array.from({length: n + 1}, () => -1))
        // const dfs = (r: number, c: number) => {
        //     if(r === (m - 1) && c === (n - 1)){
        //         return 1
        //     }
        //     if(r > m || c > n){
        //         return 0
        //     }

        //     if(memo[r][c] !== -1){
        //         return memo[r][c]
        //     }

        //     return memo[r][c] = (dfs(r + 1, c) + dfs(r, c + 1))
        // }

        // return dfs(0,0)
    }
}
