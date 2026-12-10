class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    lengthOfLIS(nums: number[]): number {
        const memo = Array.from({ length: nums.length }, () => undefined);

        const dfs = (index: number) => {
            if (index >= nums.length) {
                return 0;
            }

            if (memo[index] !== undefined) {
                return memo[index];
            }

            let res = 1;
            for (let j = index + 1; j < nums.length; j++) {
                if (nums[j] > nums[index]) {
                    res = Math.max(res, dfs(j) + 1);
                }
            }

            return (memo[index] = res);
        };

        return Math.max(...nums.map((_, i) => dfs(i)));
    }
}
