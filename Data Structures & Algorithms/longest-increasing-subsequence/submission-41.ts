class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    lengthOfLIS(nums: number[]): number {
        let lis = 0;

        const memo = {}

        const dfs = (index: number, prevIndex: number): number => {
            if (index >= nums.length) {
                return 0;
            }

            const key = `${prevIndex},${index}`;
            if (memo[key] !== undefined) {
                return memo[key];
            }

            // Option 1: skip current element
            let res = dfs(index + 1, prevIndex);

            // Option 2: take current element (if valid)
            if (prevIndex === -1 || nums[index] > nums[prevIndex]) {
                res = Math.max(res, 1 + dfs(index + 1, index));
            }

            return (memo[key] = res);
        };

        return dfs(0, -1);
    }
}
