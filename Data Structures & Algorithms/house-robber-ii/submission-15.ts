class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums: number[]): number {

        // const dfs = (index: number, nums: number[], memo) => {
        //     if(index >= nums.length) {
        //         return 0
        //     }

        //     if(memo[index] !== undefined){
        //         return memo[index]
        //     }

          
        //     return memo[index] = Math.max(dfs(index + 1, nums, memo), nums[index] + dfs(index + 2, nums, memo))
        // }

        return Math.max(this.helper(nums.slice(0, nums.length - 1)), this.helper(nums.slice(1)), nums[0])
    }

    helper(nums: number[]) {
        const n = nums.length
        const dp = Array.from({length: n + 2}, () => 0) //represente mon max pour l'index i

        for(let i = nums.length - 1; i >= 0 ; i--){

            dp[i] = Math.max(dp[i + 1], nums[i] + dp[i + 2])            
        }

        return dp[0]
    }
}
