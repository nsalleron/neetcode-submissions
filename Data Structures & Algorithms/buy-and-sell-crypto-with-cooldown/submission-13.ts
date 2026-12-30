class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        const memo = Array.from({length: prices.length + 1}, () => Array.from({length: 2}, () => undefined))

        const dfs = (idx: number, isHold: number) => {
            if(idx >= prices.length){
                return 0
            }
            if(memo[idx][isHold] !== undefined){
                return memo[idx][isHold]
            }

            let res = dfs(idx + 1, isHold)
            if(isHold){
                res = Math.max(res, dfs(idx + 2, 0) + prices[idx])
            } else {
                res = Math.max(res, dfs(idx + 1, 1) - prices[idx])
            }

            return memo[idx][isHold] = res
        }

        return dfs(0, 0)
    }
}
