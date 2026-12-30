class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        const dp = Array.from({length: 3}, () => [0, 0])

        for(let idx = prices.length - 1; idx >= 0; idx--){
            for(let isHold = 0; isHold < 2; isHold++){
                let res = dp[(idx + 1) % 3][isHold]
                if(isHold){
                    res = Math.max(res, dp[(idx + 2) % 3][0] + prices[idx])
                } else {
                    res = Math.max(res, dp[(idx + 1) % 3][1] - prices[idx])
                }
                dp[idx% 3][isHold] = res
            }
        }

        return dp[0][0]
    }
}
