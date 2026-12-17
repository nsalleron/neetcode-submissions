class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        enum Actions {
            HOLD, 
            SOLD
        }

        const memo = Array.from({length: prices.length}, () => new Array(2).fill(-1))

        const dfs = (index: number, action: Actions) => {
            if(index >= prices.length){
                return 0
            }

            if(memo[index][action] !== -1 ){
                return memo[index][action]
            }

            let res = dfs(index + 1, action)
            if(action === Actions.SOLD){
                res = Math.max(res, (dfs(index + 1, Actions.HOLD) - prices[index]))
            } 
            
            if (action === Actions.HOLD){
                res = Math.max(res, dfs(index + 2, Actions.SOLD) + prices[index])
            }

            return memo[index][action] = res
        }

        return dfs(0, Actions.SOLD)
    }
}
