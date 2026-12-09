class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    findTargetSumWays(nums: number[], target: number): number {
        const n = nums.length;
        let dp: { [key: number]: number }[] = Array.from({ length: n + 1 }, () => ({}));
        dp[0][0] = 1;

        for (let i = 0; i < n; i++) {
            for (let key in dp[i]) {
                const total = Number(key);
                let count = dp[i][total];
                dp[i + 1][total + nums[i]] = (dp[i + 1][total + nums[i]] || 0) + count;
                dp[i + 1][total - nums[i]] = (dp[i + 1][total - nums[i]] || 0) + count;
            }
        }
        return dp[n][target] || 0;
    }
}
