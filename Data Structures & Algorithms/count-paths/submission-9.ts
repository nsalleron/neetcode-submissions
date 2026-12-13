class Solution {
    /**
     * @param {number} m
     * @param {number} n
     * @return {number}
     */
    uniquePaths(m: number, n: number): number {
        const dp = Array.from({ length: m + 1 }, () => Array.from({ length: n + 1}, () => 0));
        dp[m - 1][n - 1] = 1

        console.log({dp})
        for (let i = m - 1; i >= 0; i --) {
            for (let j = n - 1; j >= 0; j--) {
                dp[i][j] += dp[i + 1][j] + dp[i][j + 1]
            }
        }

        return dp[0][0]

    }
}
