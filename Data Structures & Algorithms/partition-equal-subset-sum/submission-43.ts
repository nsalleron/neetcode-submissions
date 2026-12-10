class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canPartition(nums: number[]): boolean {
        const total = nums.reduce((a,b) => a + b, 0)
        if(total % 2 !== 0) return false
        const target = total / 2

        const memo: (boolean | undefined)[][] = Array.from(
            { length: nums.length },
            () => new Array<boolean | undefined>(target + 1)
        );
        const dfs = (index: number, target: number) => {
            if(target === 0) return true
            if(index >= nums.length || target < 0) return false
            
            const cached = memo[index][target];
            if (cached !== undefined) return cached;

            return memo[index][target] = (dfs(index + 1, target) || dfs(index + 1, target - nums[index]))
        }

        return dfs(0, target)
    }
}
