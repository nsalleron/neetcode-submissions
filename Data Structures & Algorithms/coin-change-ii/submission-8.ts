class Solution {
    /**
     * @param {number} amount
     * @param {number[]} coins
     * @return {number}
     */
    change(amount: number, coins: number[]): number {
        coins.sort((a, b) => a - b);
        const memo = Array.from({length: coins.length}, () => Array.from({length: amount + 1}, () => -1))

        const dfs = (index: number, currentAmount: number) => {
            if(currentAmount === amount){
                return 1
            }
            if(index === coins.length || currentAmount > amount){
                return 0
            }

            if(memo[index][currentAmount] !== -1){
                return memo[index][currentAmount]
            }

            let res = 0
            for(let i = index; i < coins.length; i++){
                res += dfs(i, currentAmount + coins[i])
            }

            return memo[index][currentAmount] = res
        }

        return dfs(0, 0)
    }
}
