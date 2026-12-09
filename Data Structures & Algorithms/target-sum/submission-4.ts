class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    findTargetSumWays(nums: number[], target: number): number {
        const n = nums.length;
        let dp: Record<number, number> = {};
        dp[0] = 1;

        for (let i = 0; i < n; i++) {
            let nextDp = {}
            for (let key in dp) {
                const total = Number(key);
                let count = dp[total];
                nextDp[total + nums[i]] = (nextDp[total + nums[i]] || 0) + count;
                nextDp[total - nums[i]] = (nextDp[total - nums[i]] || 0) + count;
            }
            dp = nextDp
        }
        return dp[target] || 0;
    }
}
