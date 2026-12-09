class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        const memo = Array.from({length: prices.length}, () => new Object())

        const dfs = (index: number, current: number) => {
            if (index >= prices.length) {
                return 0;
            }

            if(memo[index][current] !== undefined){
                return memo[index][current]
            }

            let profit = 0;
            if (current === -Infinity) {
                profit = Math.max(dfs(index + 1, -prices[index]), dfs(index + 1, current));
            } else {
                profit = Math.max(
                    dfs(index + 2, -Infinity) + (current + prices[index]),
                    dfs(index + 1, current),
                );
            }

            return memo[index][current] = profit;
        };

        return dfs(0, -Infinity);
    }
}
