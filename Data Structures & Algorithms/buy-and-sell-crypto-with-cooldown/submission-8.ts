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
        const memo = Array.from({ length: prices.length }, () =>
            Array.from({ length: 2 }, () => undefined),
        );

        const dfs = (index: number, buying: boolean) => {
            if (index >= prices.length) {
                return 0;
            }

            const state = buying ? 1 : 0;
            if (memo[index][state] !== undefined) return memo[index][state];

            let res = dfs(index + 1, buying);

            if (buying) {
                res = Math.max(res, dfs(index + 1, false) - prices[index]);
            } else {
                res = Math.max(res, dfs(index + 2, true) + prices[index]);
            }

            return (memo[index][state] = res);
        };

        return dfs(0, true);
    }
}
