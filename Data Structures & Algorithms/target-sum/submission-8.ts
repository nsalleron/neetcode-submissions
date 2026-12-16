class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    findTargetSumWays(nums: number[], target: number): number {
        const offset = nums.length;
        const memo = Array.from({ length: nums.length }, () =>
            new Array(offset + nums.length).fill(undefined),
        );

        const dfs = (index: number, sum: number) => {
            if (index === nums.length && sum === target) {
                return 1;
            }
            if (index === nums.length) {
                return 0;
            }

            if (memo[index][offset + sum] !== undefined) {
                return memo[index][offset + sum];
            }

            return (memo[index][offset + sum] =
                dfs(index + 1, sum - nums[index]) + dfs(index + 1, sum + nums[index]));
        };
        return dfs(0, 0);
    }
}
