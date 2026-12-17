class Solution {
    /**
     * @param {number} amount
     * @param {number[]} coins
     * @return {number}
     */
    change(amount: number, coins: number[]): number {
        const memo = Array.from({ length: coins.length }, () => new Array(amount + 1).fill(-1))
        const dfs = (index: number, currentSum: number) => {
            if(index === coins.length){
                return currentSum === amount ? 1 : 0
            }
            if(currentSum >= amount){
                return currentSum === amount ? 1 : 0
            }
            if(memo[index][currentSum] !== -1){
                return memo[index][currentSum]
            }
          
            return memo[index][currentSum] = (dfs(index, currentSum + coins[index]) + dfs(index + 1, currentSum))
        }

        return dfs(0,0)
    }
}
