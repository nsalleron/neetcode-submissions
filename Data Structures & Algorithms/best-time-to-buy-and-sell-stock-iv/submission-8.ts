class Solution {
    /**
     * @param {number} k
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(k: number, prices: number[]): number {
        const dp = Array.from({ length: prices.length + 1 }, () =>
            Array.from({ length: k + 1 }, () => [0, 0]),
        );

        for (let index = prices.length - 1; index >= 0; index--) {
            for (let nk = 1; nk <= k; nk++) {
                dp[index][nk][0] = Math.max(
                    dp[index + 1][nk][0],
                    dp[index + 1][nk][1] - prices[index],
                );
                dp[index][nk][1] = Math.max(
                    dp[index + 1][nk][1],
                    dp[index + 1][nk - 1][0] + prices[index],
                );
            }
        }

        return dp[0][k][0];

        // const memo = Array.from({ length: prices.length + 1 }, () =>
        //     Array.from({ length: k + 1 }, () => [-1, -1]),
        // );

        // const dfs = (index: number, k: number, hold: boolean) => {
        //     if (index >= prices.length || k === 0) {
        //         return 0;
        //     }
        //     if(memo[index][k][hold ? 1 : 0] !== -1){
        //         return memo[index][k][hold ? 1 : 0]
        //     }

        //     let res = dfs(index + 1, k, hold);
        //     if (hold) {
        //         res = Math.max(res, dfs(index + 1, k - 1, false) + prices[index]);
        //     } else {
        //         res = Math.max(res, dfs(index + 1, k, true) - prices[index]);
        //     }

        //     return memo[index][k][hold ? 1 : 0] = res;
        // };

        // return dfs(0, k, false);
    }
}
