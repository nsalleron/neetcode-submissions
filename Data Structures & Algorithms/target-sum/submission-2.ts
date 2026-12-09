class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    findTargetSumWays(nums: number[], target: number): number {
        const total = nums.reduce((a, b) => a + b, 0);
        if (Math.abs(target) > total) return 0;
        const memo = Array.from({ length: nums.length + 1 }, () =>
            Array.from({ length: total * 2 + 1 }, () => 0),
        );

        memo[0][total] = 1;

        for (let i = 0; i < nums.length; i++) {
            for (let s = -total; s <= total; s++) {
                if (memo[i][s + total] > 0) {
                    const count = memo[i][s + total];
                    memo[i + 1][s + nums[i] + total] += count;
                    memo[i + 1][s - nums[i] + total] += count;
                }
            }
        }
        return memo[nums.length][target + total];
    }
}
