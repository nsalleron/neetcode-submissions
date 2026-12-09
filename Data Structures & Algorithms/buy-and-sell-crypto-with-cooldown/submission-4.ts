enum OPTIONS {
    SOLD,
    BUY,
}
class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        const dp = Array.from({ length: prices.length + 1 }, () =>
            Array.from({ length: 2 }, () => 0),
        );

        for (let i = prices.length - 1; i >= 0; i--) {
            for (let option of [OPTIONS.BUY, OPTIONS.SOLD]) {
                if (option == OPTIONS.BUY) {
                    let buy = dp[i + 1][0] - prices[i]
                    let cooldown = dp[i + 1][1]
                    dp[i][1] = Math.max(buy, cooldown)
                } else {
                    let sold = i + 2 < prices.length ? dp[i + 2][1] + prices[i]: prices[i] 
                    let cooldown = dp[i + 1][0]
                    dp[i][0] = Math.max(sold, cooldown)
                }

            }
        }

        return dp[0][1]
    }
}
