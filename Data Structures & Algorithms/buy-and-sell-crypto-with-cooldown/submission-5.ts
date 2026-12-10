enum Actions {
    NONE,
    BUY,
    SOLD,
}

class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        
        const memo = Array.from({length: prices.length}, () => Array.from({length: 3}, () => undefined))

        const dfs = (index: number, action: Actions) => {
            if (index >= prices.length) {
                return 0;
            }

            if(memo[index][action] !== undefined) return memo[index][action]

            let res = dfs(index + 1, action);

            if (action === Actions.NONE) {
                res = Math.max(res, dfs(index + 1, Actions.BUY) - prices[index]);
            } else if (action === Actions.BUY) {
                res = Math.max(res, dfs(index + 2, Actions.SOLD) + prices[index]);
            } else if (action === Actions.SOLD) {
                res = Math.max(
                    dfs(index + 1, Actions.BUY) - prices[index],
                    dfs(index + 1, Actions.NONE),
                );
            }

            return memo[index][action] = res;
        };

        return dfs(0, Actions.NONE);
    }
}
