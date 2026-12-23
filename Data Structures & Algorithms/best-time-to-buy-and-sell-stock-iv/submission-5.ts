class Solution {
    /**
     * @param {number} k
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(k: number, prices: number[]): number {
        const n = prices.length;
        if (n === 0 || k === 0) return 0;

        if (k >= Math.floor(n / 2)) {
            let profit = 0;
            for (let i = 1; i < n; i++) {
                if (prices[i] > prices[i - 1]) {
                    profit += prices[i] - prices[i - 1];
                }
            }
            return profit;
        }

        const memo = Array.from({ length: prices.length + 1 }, () =>
            Array.from({ length: k + 1 }, () => Array.from({ length: 2 }, () => -1)),
        );

        const dfs = (index: number, k: number, hold: boolean) => {
            if (index === prices.length || k === 0) {
                return 0;
            }
            if (memo[index][k][hold ? 1 : 0] !== -1) {
                return memo[index][k][hold ? 1 : 0];
            }

            let res = dfs(index + 1, k, hold);
            if (hold) {
                res = Math.max(res, dfs(index + 1, k - 1, false) + prices[index]);
            } else {
                res = Math.max(res, dfs(index + 1, k, true) - prices[index]);
            }

            return (memo[index][k][hold ? 1 : 0] = res);
        };

        let res = dfs(0, k, false);
        return res < 0 ? 0 : res;
    }
}
