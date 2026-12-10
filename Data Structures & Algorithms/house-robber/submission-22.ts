class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums: number[]): number {
        const dp = Array.from({length: nums.length + 1}, () => 0)
        dp[nums.length - 1] = nums[nums.length - 1]
        for(let i = nums.length - 2; i >= 0; i--){
            dp[i] = Math.max(dp[i + 1], dp[i + 2] + nums[i])
        }

        return dp[0]


        const memo = Array.from({length: nums.length}, () => -1)

        const dfs = (index: number) => {
            if(index >= nums.length){
                return 0
            }

            if(memo[index] !== -1){
                return memo[index]
            }

            return memo[index] = Math.max(dfs(index + 1), dfs(index + 2) + nums[index])
        }

        return dfs(0)
    }
}
