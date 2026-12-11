class Solution {
    /**
     * @param {number[]} coins
     * @param {number} amount
     * @return {number}
     */
    coinChange(coins: number[], amount: number): number {
        if(amount === 0) return 0

        const memo = {}
        const dfs = (amount: number) => {
            if(amount < 0){
                return +Infinity
            }

            if(amount === 0) {
                return 0
            }

            if(memo[amount] !== undefined){
                return memo[amount] 
            }

            let res = +Infinity
            for(let i = 0; i < coins.length; i++){
                res = Math.min(res, dfs(amount - coins[i]) + 1)
            }

            return memo[amount] = res
        }

        let res = dfs(amount)

        return res === +Infinity ? -1 : res
    }
}
