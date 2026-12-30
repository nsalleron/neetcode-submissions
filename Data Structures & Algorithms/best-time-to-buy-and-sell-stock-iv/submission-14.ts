class Solution {
    /**
     * @param {number} k
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(k: number, prices: number[]): number {
        const memo = Array.from({ length: prices.length + 1 }, () =>
            Array.from({ length: k + 1 }, () => [undefined, undefined]),
        );

        const dfs = (idx: number, k: number, isHold: number) => {
            if (idx === prices.length || k === 0) {
                return 0;
            }
            if (memo[idx][k][isHold] !== undefined) {
                return memo[idx][k][isHold];
            }

            let res = dfs(idx + 1, k, isHold);
            if (isHold) {
                res = Math.max(res, dfs(idx + 1, k - 1, 0) + prices[idx]);
            } else {
                res = Math.max(res, dfs(idx + 1, k, 1) - prices[idx]);
            }

            return (memo[idx][k][isHold] = res);
        };

        return dfs(0, k, 0);
    }
}
