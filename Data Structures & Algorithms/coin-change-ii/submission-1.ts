class Solution {
    change(amount: number, coins: number[]): number {
        coins.sort((a, b) => a - b);
        let memo = Array.from({ length: coins.length }, () =>
            Array.from({ length: amount + 1 }, () => -1),
        );

        const dfs = (index: number, amount: number): number => {
            if(amount === 0) return 1
            if(index >= coins.length) return 0
            if(memo[index][amount] !== -1) return memo[index][amount]

            let res = dfs(index + 1, amount);
            if(amount >= coins[index]){
                res += dfs(index, amount - coins[index])
            }

            return memo[index][amount] = res
        }

        return dfs(0, amount)
    }
}
