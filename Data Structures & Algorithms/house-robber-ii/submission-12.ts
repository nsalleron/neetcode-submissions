class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums: number[]): number {
        if (nums.length === 0) return 0;
        if (nums.length === 1) return nums[0];

        return Math.max(
            this.helper(nums.slice(0, nums.length - 1)), 
            this.helper(nums.slice(1))
        );
    }

    helper(nums) {
        if(nums.length === 0) return 0
        if(nums.length === 1) return nums[0]

        const dp = Array.from({length: nums.length}, () => 0)

        dp[0] = nums[0]
        dp[1] = Math.max(dp[0], nums[1])
        for(let i = 2; i < nums.length; i++){
            dp[i] = Math.max(dp[i - 1], nums[i] + dp[i - 2])
        }

        return dp[nums.length - 1]
    }
}
