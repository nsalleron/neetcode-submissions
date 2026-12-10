class Solution {
    /**
     * @param {number[]} cost
     * @return {number}
     */
    minCostClimbingStairs(cost: number[]): number {
        const dp = Array.from({length: cost.length + 1}, () => 0)
        dp[cost.length - 1] = cost[cost.length - 1]

        for(let i = cost.length - 2; i >= 0; i--){
            dp[i] = cost[i] + Math.min(dp[i + 1], dp[i + 2])
        }

        return Math.min(dp[0], dp[1])




        // const memo = Array.from({length: cost.length}, () => undefined)

        // const dfs = (index: number) => {
        //     if(index >= cost.length){
        //         return 0
        //     }

        //     if(memo[index] !== undefined){
        //         return memo[index]
        //     }

        //     return (memo[index] =  cost[index] + Math.min(dfs(index + 1), dfs(index + 2)))
        // }

        // return Math.min(dfs(0), dfs(1))
    }

}
