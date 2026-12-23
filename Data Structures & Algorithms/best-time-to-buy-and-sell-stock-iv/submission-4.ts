class Solution {
    /**
     * @param {number} k
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(k: number, prices: number[]): number {
        const dp = Array.from({ length: prices.length + 1 }, () =>
            Array.from({ length: k + 1 }, () => [0,0]),
        );

        for (let i = prices.length - 1; i >= 0; i--) {
            for (let t = 1; t <= k; t++) {
                dp[i][t][1] = Math.max(dp[i + 1][t][1], dp[i + 1][t - 1][0] + prices[i])
                dp[i][t][0] = Math.max(dp[i + 1][t][0], dp[i + 1][t][1] - prices[i])
            }
        }

        return dp[0][k][0]

       
    }
}
