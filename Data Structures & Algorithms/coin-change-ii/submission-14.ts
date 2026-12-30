class Solution {
    /**
     * @param {number} amount
     * @param {number[]} coins
     * @return {number}
     */
    change(amount: number, coins: number[]): number {
        const memo = Array.from({length: coins.length + 1}, () => Array.from({length: amount}, () => undefined))
        const dfs = (idx: number, currentAmount: number) => {
            if (currentAmount === amount) {
                return 1;
            }
            if (idx === coins.length || currentAmount > amount) {
                return 0;
            }
            if(memo[idx][currentAmount] !== undefined){
                return memo[idx][currentAmount]
            }

            return memo[idx][currentAmount] = dfs(idx, currentAmount + coins[idx]) + dfs(idx + 1, currentAmount)
        };

        return dfs(0, 0);
    }
}
