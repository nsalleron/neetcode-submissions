class Solution {
    /**
     * @param {number[]} coins
     * @param {number} amount
     * @return {number}
     */
    coinChange(coins: number[], amount: number): number {
        if(amount === 0) return 0

        const memo = {}
        const dfs = (index: number, amount: number) => {
            if(index > coins.length){
                return +Infinity
            }

            if(amount < 0){
                return +Infinity
            }

            if(amount === 0) {
                return 0
            }

            let key = `${index},${amount}`

            if(memo[key] !== undefined){
                return memo[key] 
            }

            let res = +Infinity
            for(let i = index; i < coins.length; i++){
                res = Math.min(res, dfs(i, amount - coins[i]) + 1)
            }

            return memo[key] = res
        }

        let res = dfs(0, amount)

        return res === +Infinity ? -1 : res
    }
}
