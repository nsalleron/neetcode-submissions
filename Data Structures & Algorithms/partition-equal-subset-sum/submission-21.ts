class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canPartition(nums: number[]): boolean {
        const total = nums.reduce((a, b) => a + b, 0);

        if (total % 2 !== 0) return false;

        const dp = Array.from({ length: total / 2 + 1 }, () => false);
        dp[0] = true;

        for (const num of nums) {
            for (let s = (total / 2); s >= num; s--) {
                dp[s] = dp[s] || dp[s - num];
            }
        }

        return dp[dp.length - 1];
    }
}
