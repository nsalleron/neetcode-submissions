class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    findTargetSumWays(nums: number[], target: number): number {
        const total = nums.reduce((a, b) => a + b, 0);

        const memo = Array.from({ length: nums.length + 1 }, () =>
            Array.from({ length: total * 2 }, () => undefined),
        );

        const dfs = (idx: number, currentSum: number) => {
            if (idx === nums.length && currentSum === target) {
                return 1;
            }
            if (idx === nums.length) {
                return 0;
            }
            if (memo[idx][currentSum] !== undefined) {
                return memo[idx][currentSum];
            }

            return (memo[idx][currentSum] =
                dfs(idx + 1, currentSum - nums[idx]) + dfs(idx + 1, currentSum + nums[idx]));
        };

        return dfs(0, 0);
    }
}
