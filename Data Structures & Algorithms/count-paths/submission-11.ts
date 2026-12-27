class Solution {
    /**
     * @param {number} m
     * @param {number} n
     * @return {number}
     */
    uniquePaths(m: number, n: number): number {
        const dp = Array.from({length: n}, () => 1)

        for(let i = m - 2; i >= 0; i--){
            for(let j = n - 2; j >= 0; j--){
                dp[j] = dp[j] + dp[j + 1]
            }
        }

        return dp[0]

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
