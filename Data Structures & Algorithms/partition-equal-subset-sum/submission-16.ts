class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canPartition(nums: number[]): boolean {
        const total = nums.reduce((a, b) => a + b, 0);
        if (total % 2 !== 0) return false;

        const memo = Array.from({ length: nums.length + 1 }, () =>
            Array.from({ length: total / 2 + 1 }, () => null),
        );

        const dfs = (index: number, total: number) => {
            if (index === nums.length) {
                return total === 0;
            }
            if (total < 0) {
                return false;
            }

            if (memo[index][total] !== null) {
                return memo[index][total];
            }

            memo[index][total] = dfs(index + 1, total) || dfs(index + 1, total - nums[index]);

            return memo[index][total];
        };

        return dfs(0, total / 2);
    }
}
