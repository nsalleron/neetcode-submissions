class Solution {
    /**
     * @param {number} amount
     * @param {number[]} coins
     * @return {number}
     */
    change(amount: number, coins: number[]): number {
           const dp = Array.from({ length: coins.length + 1 }, () => 
            new Array(amount + 1).fill(0)
        );

        for (let i = 0; i <= coins.length; i++) {
            dp[i][0] = 1;
        }

        for (let i = coins.length - 1; i >= 0; i--) {
            for (let j = 1; j <= amount; j++) {
                dp[i][j] = dp[i + 1][j];

                if (j - coins[i] >= 0) {
                    dp[i][j] += dp[i][j - coins[i]];
                }
            }
        }

        return dp[0][amount];
    }
}
